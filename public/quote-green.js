const num = value => new Intl.NumberFormat('ko-KR').format(Math.round(Number(value) || 0));
const money = value => num(value) + '원';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const topics = [
  '총비용과 추가 비용',
  '결제 방식 비교',
  '제품이나 시공 범위 변경',
  '시공 일정과 소요 시간',
  '시공 후 A/S와 보증 범위',
  'LG 가전구독 할인 혜택'
];

const params = new URLSearchParams(location.search);
const urlToken = params.get('token') || '';
const isPreview = params.get('preview') === '1';
const isEmbed = params.get('embed') === '1';
const isDraftPreview = params.get('draft') === '1';
const previewProjectId = params.get('projectId') || '';
const previewTypeParam = params.get('type') || '';
const previewQuoteIdParam = params.get('quoteId') || '';
const initialView = params.get('view') || 'quote';
const initialDevice = params.get('device') || 'mobile';
let desiredPreviewView = initialView;

function setPreviewDevice(mode) {
  if (!isPreview) return;
  document.documentElement.dataset.previewDevice = mode === 'wide' ? 'wide' : 'mobile';
}

let currentQuote = null;
let rootQuoteBundle = null;
let activeVariantKey = '';
let configuredConsultPhone = '';
let configuredManagerName = '';
let viewerToken = '';
let csrfToken = '';
let selectedPlan = 'cash';
let activePaymentMethod = 'cash';
let activeDepositAmount = null;
let activeContext = '';
let focusBeforeDialog = null;
let isSubmittingConsult = false;

let plans = {
  cash: { name: '일시불 할인 결제', detail: '선금 50% / 잔금 50%', button: '일시불 결제 상담하기' },
  plan111: { name: '그린홈 60 · 월 111,000원 플랜', detail: '60개월 분납 (10% 지원 적용)', button: '그린홈 60 (월 111,000원) 상담하기' },
  plan222: { name: '그린홈 60 · 월 222,000원 플랜', detail: '60개월 분납 (10% 지원 적용)', button: '그린홈 60 (월 222,000원) 상담하기' },
  plan333: { name: '그린홈 60 · 월 333,000원 플랜', detail: '60개월 분납 (10% 지원 적용)', button: '그린홈 60 (월 333,000원) 상담하기' },
  lowupfront: { name: '그린홈 60 · 월 222,000원 플랜', detail: '60개월 분납 (10% 지원 적용)', button: '그린홈 60 (월 222,000원) 상담하기' },
  lowmonthly: { name: '그린홈 60 · 월 111,000원 플랜', detail: '60개월 분납 (10% 지원 적용)', button: '그린홈 60 (월 111,000원) 상담하기' }
};

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.__quoteToastTimer);
  window.__quoteToastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

function formatPhoneInput(raw) {
  const digits = String(raw || '').replace(/\D/g, '').slice(0, 11);
  if (digits.length < 4) return digits;
  if (digits.length < 8) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  if (digits.length === 10) return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

function formatDotDate(isoOrStr) {
  if (!isoOrStr) return '2026.11.12';
  const s = String(isoOrStr).slice(0, 10);
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s.replaceAll('-', '.');
  return s;
}

function windowIcon(panes) {
  const p = Number(panes) || 2;
  return `<svg viewBox="0 0 40 40" aria-hidden="true"><path class="glass-fill" d="M5 6h30v28H5z"/><path d="M4 5h32v30H4zM6 7h28v26H6z${p === 2 ? 'M20 5v30' : p === 3 ? 'M13 5v30M27 5v30' : ''}"/>${p > 1 ? '<path d="M10 18v5M30 18v5"/>' : ''}</svg>`;
}

// Render consultation topic checkboxes once
document.getElementById('topic-options').innerHTML = topics
  .map(t => `<label><input type="checkbox" name="topic" value="${esc(t)}"><span>${esc(t)}</span></label>`)
  .join('');

function setScreenView(mode) {
  const loginScreen = document.getElementById('login-screen');
  const quoteView = document.getElementById('quote-view');
  const consultBtn = document.getElementById('header-consult-btn');
  const logoutBtn = document.getElementById('logout-btn');
  const btnPrevQuote = document.getElementById('btn-prev-quote');
  const btnPrevLogin = document.getElementById('btn-prev-login');

  if (mode === 'login') {
    loginScreen.hidden = false;
    quoteView.hidden = true;
    consultBtn.hidden = true;
    logoutBtn.hidden = true;
    btnPrevQuote?.classList.remove('active');
    btnPrevLogin?.classList.add('active');
  } else {
    loginScreen.hidden = true;
    quoteView.hidden = false;
    consultBtn.hidden = false;
    logoutBtn.hidden = isPreview;
    btnPrevQuote?.classList.add('active');
    btnPrevLogin?.classList.remove('active');
    updateNav();
  }
}

function isPlanSelectable(key) {
  if (key === 'cash') return true;
  if (!plans[key]) return false;
  const card = document.querySelector(`[data-plan="${key}"]`);
  if (!card) return false;
  const optionWrap = card.closest('.rental-option');
  if (card.disabled || card.hidden || (optionWrap && optionWrap.hidden)) return false;
  if (Number(plans[key].upfront ?? 0) <= 0) return false;
  return true;
}

function choosePlan(key) {
  if (!isPlanSelectable(key)) key = 'cash';
  selectedPlan = key;
  document.querySelectorAll('[data-plan-actions]').forEach(el => {
    el.hidden = el.dataset.planActions !== key;
  });
  document.querySelectorAll('[data-plan]').forEach(card => {
    const selected = card.dataset.plan === key;
    card.classList.toggle('selected', selected);
    card.setAttribute('aria-checked', String(selected));
    card.tabIndex = selected ? 0 : -1;
  });
  const cta = document.getElementById('plan-cta');
  if (cta) {
    cta.hidden = key !== 'cash';
    cta.innerHTML = `${esc(plans[key].button)}<svg><use href="#i-arrow"/></svg>`;
  }
}

function buildVariantMergedQuote(baseQ, vKey) {
  if (!baseQ || !Array.isArray(baseQ.variants) || !baseQ.variants.length) return baseQ;
  const chosen = baseQ.variants.find(v => v.key === vKey) || baseQ.variants[0];
  if (!chosen) return baseQ;
  return {
    ...baseQ,
    title: chosen.title || baseQ.title,
    material_subtotal: chosen.material_subtotal,
    extra_subtotal: chosen.extra_subtotal,
    sale_price: chosen.sale_price,
    vat: chosen.vat,
    original_price: chosen.original_price,
    discount_amount: chosen.discount_amount,
    total_price: chosen.total_price,
    split_deposit: chosen.split_deposit,
    split_balance: chosen.split_balance,
    plans: chosen.plans || baseQ.plans,
    meta: chosen.meta || baseQ.meta,
    items: Array.isArray(chosen.items) ? chosen.items : baseQ.items,
    variant_key: chosen.key,
    variant_label: chosen.label || (chosen.key === 'value' ? '가성비 견적' : (chosen.key === 'partial' ? '부분견적' : '빌라즈 견적')),
    variant_sub_label: chosen.sub_label || (chosen.key === 'value' ? '합리적인 창호' : (chosen.key === 'partial' ? '부분 시공' : '프리미엄 창호'))
  };
}

function renderVariantBookmarkBar(baseQ, selectedKey) {
  const bar = document.getElementById('quote-variant-bar');
  const tabsWrap = document.getElementById('quote-bookmark-tabs');
  if (!bar || !tabsWrap) return;

  const variants = Array.isArray(baseQ?.variants) ? baseQ.variants : [];
  // 견적이 1개만 생성된 경우에는 기존 단일 화면 그대로 표시, 2개 생성된 경우에만 책갈피 탭 표시
  if (variants.length < 2) {
    bar.hidden = true;
    tabsWrap.innerHTML = '';
    return;
  }

  bar.hidden = false;
  tabsWrap.classList.toggle('has-three-tabs', variants.length >= 3);
  tabsWrap.innerHTML = variants.map(v => {
    const isActive = v.key === selectedKey;
    const isValue = v.key === 'value';
    const isPartial = v.key === 'partial';
    const toneClass = isValue ? 'is-value' : (isPartial ? 'is-partial' : 'is-villaz');
    const label = v.label || (isValue ? '가성비 견적' : (isPartial ? '부분견적' : '빌라즈 견적'));
    const subLabel = v.sub_label || (isValue ? '합리적인 창호' : (isPartial ? '부분 시공' : '프리미엄 창호'));
    return `<button type="button" role="tab" aria-selected="${isActive}" class="quote-bookmark-tab ${toneClass} ${isActive ? 'is-active' : ''}" data-variant-key="${esc(v.key)}">
      <span class="quote-bookmark-dot" aria-hidden="true"></span>
      <span class="quote-bookmark-copy">
        <strong>${esc(label)}</strong>
        <small>${esc(subLabel)}</small>
      </span>
    </button>`;
  }).join('');

  tabsWrap.querySelectorAll('[data-variant-key]').forEach(btn => {
    btn.addEventListener('click', () => {
      const nextKey = btn.dataset.variantKey;
      if (!nextKey || nextKey === activeVariantKey || !rootQuoteBundle) return;
      activeVariantKey = nextKey;
      const sheet = document.getElementById('quote-page-sheet');
      if (sheet) {
        sheet.classList.remove('is-switching');
        void sheet.offsetWidth;
        sheet.classList.add('is-switching');
      }
      renderVariantBookmarkBar(rootQuoteBundle, activeVariantKey);
      renderQuote(buildVariantMergedQuote(rootQuoteBundle, activeVariantKey), { fromVariantSwitch: true });
    });
  });
}

function renderQuote(q, opts = {}) {
  if (!opts.fromVariantSwitch) {
    rootQuoteBundle = q;
    const vars = Array.isArray(q?.variants) ? q.variants : [];
    if (vars.length >= 2) {
      const pref = opts.preferredVariant || q.active_variant || '';
      activeVariantKey = vars.some(v => v.key === pref) ? pref : vars[0].key;
      renderVariantBookmarkBar(q, activeVariantKey);
      q = buildVariantMergedQuote(q, activeVariantKey);
    } else {
      activeVariantKey = '';
      renderVariantBookmarkBar(null, '');
      // 단일 견적(1개만 작성된 경우)은 기존 화면 그대로 표시하되 해당 단일 탭 데이터 반영
      if (vars.length === 1) {
        const only = vars[0];
        q = {
          ...q,
          title: only.title || q.title,
          material_subtotal: only.material_subtotal,
          extra_subtotal: only.extra_subtotal,
          sale_price: only.sale_price,
          vat: only.vat,
          original_price: only.original_price,
          discount_amount: only.discount_amount,
          total_price: only.total_price,
          split_deposit: only.split_deposit,
          split_balance: only.split_balance,
          plans: only.plans || q.plans,
          meta: only.meta || q.meta,
          items: Array.isArray(only.items) ? only.items : q.items,
          variant_key: only.key === 'partial' ? 'partial' : '',
          variant_label: only.key === 'partial' ? (only.label || '부분견적') : '',
          variant_sub_label: only.key === 'partial' ? (only.sub_label || '') : ''
        };
      }
    }
  }
  currentQuote = q;
  const product = q.product || '창호';
  const items = Array.isArray(q.items) ? q.items : [];
  const windowItems = items.filter(i => i.category !== 'extra');
  const extraItems = items.filter(i => i.category === 'extra');
  const displayMainItems = windowItems.length > 0 ? windowItems : (extraItems.length === 0 ? items : []);

  const calcMatSub = windowItems.reduce((s, i) => s + (Number(i.sale_total) || 0), 0);
  const calcExtSub = extraItems.reduce((s, i) => s + (Number(i.sale_total) || 0), 0);
  const materialSubtotal = Number(q.material_subtotal) > 0 || (calcMatSub === 0 && Number(q.extra_subtotal) > 0)
    ? Number(q.material_subtotal) || 0
    : calcMatSub;
  const extraSubtotal = Number(q.extra_subtotal) > 0 || (calcExtSub === 0 && Number(q.material_subtotal) > 0)
    ? Number(q.extra_subtotal) || 0
    : calcExtSub;
  const salePrice = Number(q.sale_price) || (materialSubtotal + extraSubtotal);
  const vatAmount = Number(q.vat) || Math.round(salePrice * 0.1);

  const cashPrice = Number(q.total_price) || 0;
  const discountAmount = Math.max(0, Number(q.discount_amount) || 0);
  const originalPrice = Number(q.original_price) > 0 ? Number(q.original_price) : (cashPrice + discountAmount);
  const splitDeposit = Number(q.split_deposit) || Math.round(cashPrice / 2);
  const splitBalance = Number(q.split_balance) || (cashPrice - splitDeposit);
  const quoteNo = q.quote_no || String(q.project_id || q.id || 0).padStart(4, '0');
  const quoteType = q.quote_type || '가견적';
  const isFinal = quoteType === '최종견적';
  const customerName = q.customer_name || '고객';
  const meta = q.meta && typeof q.meta === 'object' ? q.meta : null;

  document.title = `KCC홈씨씨 · ${customerName} 고객님 ${product} ${quoteType}`;
  document.getElementById('header-product-label').textContent = `나의 ${product} ${quoteType}`;
  const heroBadge = document.getElementById('hero-badge');
  heroBadge.textContent = isFinal ? '최종견적 · 실측확정' : (quoteType === '가견적' ? '가견적 · 실측전' : quoteType);
  heroBadge.className = `quote-badge ${isFinal ? 'is-final' : 'is-rough'}`;
  const existingTierPill = document.getElementById('hero-tier-pill');
  if (existingTierPill) existingTierPill.remove();
  if (q.variant_label) {
    const pill = document.createElement('span');
    pill.id = 'hero-tier-pill';
    const pillTone = q.variant_key === 'value' ? 'is-value' : (q.variant_key === 'partial' ? 'is-partial' : 'is-villaz');
    pill.className = `quote-variant-tier-pill ${pillTone}`;
    pill.textContent = q.variant_sub_label ? `${q.variant_label} · ${q.variant_sub_label}` : q.variant_label;
    heroBadge.insertAdjacentElement('afterend', pill);
  }
  document.getElementById('hero-greeting').textContent = q.variant_label
    ? `${customerName} 고객님을 위한 ${q.variant_label} (${q.variant_sub_label || product})`
    : `${customerName} 고객님을 위한 ${quoteType} 제안`;
  document.getElementById('hero-heading').innerHTML = `우리 집 ${esc(product)} 교체,<br>비용과 결제 방법을<br><span>한눈에.</span>`;

  // Address & No.
  // Address & No. (앱 등록 고객 정보 우선)
  const displayAddress = q.customer_address || '';
  const addrParts = String(displayAddress).split('·').map(s => s.trim()).filter(Boolean);
  const locEl = document.getElementById('customer-location');
  if (addrParts.length >= 2) {
    locEl.innerHTML = `${esc(addrParts[0])} <i></i> ${esc(addrParts.slice(1).join(' · '))}`;
  } else {
    locEl.textContent = displayAddress || '맞춤 시공 현장';
  }
  document.getElementById('customer-no').textContent = meta?.kcc_quote_no ? `견적번호 ${meta.kcc_quote_no}` : `No. ${quoteNo}`;

  // Top Quote Card
  document.getElementById('quote-top-label').textContent = isFinal
    ? (discountAmount > 0 ? '일시불 할인 적용 최종 확정금액' : '방문 실측 반영 최종 확정금액 (절삭기준)')
    : (discountAmount > 0 ? '일시불 할인 적용 예상금액' : '고객 맞춤 예상금액 (절삭기준)');
  document.getElementById('quote-price').innerHTML = `${num(cashPrice)}<span>원</span>`;

  const discountBox = document.getElementById('quote-discount');
  if (discountAmount > 0) {
    discountBox.hidden = false;
    document.getElementById('quote-original-price').textContent = money(originalPrice);
    document.getElementById('quote-discount-badge').innerHTML = `<svg><use href="#i-down"/></svg> 일시불 ${money(discountAmount)} 할인`;
  } else {
    discountBox.hidden = true;
  }

  const topMatEl = document.getElementById('top-material-subtotal');
  const topExtEl = document.getElementById('top-extra-subtotal');
  const topOrigEl = document.getElementById('top-original-total');
  if (topMatEl) topMatEl.textContent = money(materialSubtotal);
  if (topExtEl) topExtEl.textContent = money(extraSubtotal);
  if (topOrigEl) topOrigEl.textContent = money(originalPrice);

  document.getElementById('split-pay-amount').textContent = splitDeposit === splitBalance
    ? `각 ${money(splitDeposit)}`
    : `${money(splitDeposit)} / ${money(splitBalance)}`;
  document.getElementById('quote-date').textContent = meta?.quote_date
    ? `최종견적일 ${meta.quote_date}${meta.valid_period ? ' · 유효기간 ' + meta.valid_period : ''}`
    : `${quoteType}일 ${formatDotDate(q.published_at)}`;

  // Render KCC Basic Info Card (우측 배지에 엑셀 창호견적번호, 본문에는 견적발행일·고객명·연락처·주소 표시)
  const metaCard = document.getElementById('kcc-meta-card');
  if (metaCard) {
    metaCard.hidden = false;
    const metaNoEl = document.getElementById('kcc-meta-no');
    const excelQuoteNo = meta?.kcc_quote_no || q.kcc_quote_no || (q.quote_no && q.quote_no.includes('-') ? q.quote_no : '900000-006428-017-001');
    if (metaNoEl) {
      metaNoEl.textContent = excelQuoteNo;
    }

    // 견적발행일은 생성한 날(당일/발행일자)
    const issueDate = formatDotDate(q.published_at) || meta?.quote_date || '2026.11.12';

    const appCustName = q.customer_name || customerName || '고객';
    const appCustPhone = q.customer_phone || '-';
    const appCustAddress = q.customer_address || '맞춤 시공 현장';

    const metaRows = [
      { k: '견적발행일', v: issueDate },
      { k: '고객명', v: appCustName },
      { k: '연락처', v: appCustPhone },
      { k: '공사 주소', v: appCustAddress, full: true }
    ];

    document.getElementById('kcc-meta-grid').innerHTML = metaRows
      .map(r => `<div class="${r.full ? 'full-span' : ''}"><dt>${esc(r.k)}</dt><dd><b>${esc(r.v)}</b></dd></div>`)
      .join('');

    const siteNotesEl = document.getElementById('kcc-site-notes');
    if (siteNotesEl) {
      if (meta?.site_notes) {
        siteNotesEl.hidden = false;
        siteNotesEl.innerHTML = `<strong>기타 현장 특이사항</strong>${esc(meta.site_notes).replace(/\n/g, '<br>')}`;
      } else {
        siteNotesEl.hidden = true;
      }
    }
  }

  const estNote = document.getElementById('estimate-note');
  if (estNote) {
    estNote.textContent = isFinal
      ? '현장 방문 실측이 반영된 최종 확정 견적서입니다. 원하시는 결제 조건으로 계약을 진행하실 수 있습니다.'
      : '방문 실측 전 산출된 예상 가견적이며, 현장 확인 및 최종 시공 사양에 따라 금액이 달라질 수 있습니다.';
  }
  const faqConfirmA = document.getElementById('faq-confirm-a');
  if (faqConfirmA) {
    faqConfirmA.textContent = isFinal
      ? '본 견적은 현장 방문 실측과 선택 사양이 반영된 최종 확정 견적입니다. 추가 사양 변경이 없는 한 안내된 금액으로 계약이 진행됩니다.'
      : '현재 견적은 실측 및 최종 사양 확정 전 가견적 기준입니다. 현장 확인, 최종 제품 사양, 작업 범위에 따라 금액이 달라질 수 있으니 변경되는 항목과 비용을 확인한 뒤 결정해주세요.';
  }

  const btnPrevRough = document.getElementById('btn-prev-rough');
  const btnPrevFinal = document.getElementById('btn-prev-final');
  if (btnPrevRough && btnPrevFinal) {
    btnPrevRough.classList.toggle('active', quoteType === '가견적');
    btnPrevFinal.classList.toggle('active', quoteType === '최종견적');
  }

  // Payment Plans
  if (q.plans) {
    plans = q.plans;
  }
  const pCash = plans.cash;
  const p111 = plans.plan111 || plans.lowmonthly || { mainAmount: 111000, upfront: Math.max(0, cashPrice - 5000000) };
  const p222 = plans.plan222 || plans.lowupfront || { mainAmount: 222000, upfront: Math.max(0, cashPrice - 10000000) };
  const p333 = plans.plan333 || { mainAmount: 333000, upfront: Math.max(0, cashPrice - 15000000) };

  const cashPayTag = document.getElementById('cash-pay-tag');
  if (cashPayTag) cashPayTag.textContent = discountAmount > 0 ? '일시불 특별할인' : '일시불';
  document.getElementById('cash-main-label').textContent = pCash.mainLabel || (discountAmount > 0 ? '일시불 할인 적용가' : '일시불 예상 금액');
  document.getElementById('cash-main-amount').innerHTML = `${num(pCash.mainAmount ?? cashPrice)}<small>원</small>`;

  const cashDiscBanner = document.getElementById('cash-discount-banner');
  if (cashDiscBanner) {
    if (discountAmount > 0) {
      cashDiscBanner.hidden = false;
      document.getElementById('cash-orig-amount').textContent = money(originalPrice);
      document.getElementById('cash-discount-amount').textContent = `-${money(discountAmount)} 일시불 할인`;
    } else {
      cashDiscBanner.hidden = true;
    }
  }

  document.getElementById('cash-deposit').textContent = money(pCash.deposit ?? splitDeposit);
  document.getElementById('cash-balance').textContent = money(pCash.balance ?? splitBalance);
  document.getElementById('cash-total').textContent = `총 ${money(pCash.total ?? cashPrice)}`;

  // -----------------------------------------------------------
  // [그린홈 60 프로그램 금액표 바인딩]
  // 1) 월 111,000원 플랜 (기본 122,000원 · 10% 지원, 500만원 초과분 - 선납금할인 = 선납금)
  // 2) 월 222,000원 플랜 (기본 244,000원 · 10% 지원, 1,000만원 초과분 - 선납금할인 = 선납금)
  // 3) 월 333,000원 플랜 (기본 366,000원 · 10% 지원, 1,500만원 초과분 - 선납금할인 = 선납금)
  // -----------------------------------------------------------
  const upfrontDiscount = Math.max(0, Number(q.upfront_discount || 0));
  const rentalPlanSpecs = [
    { key: 'plan111', data: p111, baseMo: 122000, defaultMo: 111000, threshold: 5000000, prefix: 'p111' },
    { key: 'plan222', data: p222, baseMo: 244000, defaultMo: 222000, threshold: 10000000, prefix: 'p222' },
    { key: 'plan333', data: p333, baseMo: 366000, defaultMo: 333000, threshold: 15000000, prefix: 'p333' }
  ];
  for (const spec of rentalPlanSpecs) {
    const baseMoVal = Number(spec.data?.baseMonthly || spec.baseMo);
    const moVal = Number(spec.data?.mainAmount || spec.defaultMo);
    const origUpVal = Number(spec.data?.originalUpfront ?? Math.max(0, originalPrice - spec.threshold));
    const upVal = Number(spec.data?.upfront ?? Math.max(0, origUpVal - upfrontDiscount));
    const appliedUpDisc = Math.max(0, origUpVal - upVal);
    const cardMoVal = Number(spec.data?.cardEffectiveMonthly ?? Math.max(0, moVal - 25000));

    const elBase = document.getElementById(`${spec.prefix}-base-monthly`);
    const elMo = document.getElementById(`${spec.prefix}-monthly`);
    const elUp = document.getElementById(`${spec.prefix}-upfront`);
    const elUpDiscRow = document.getElementById(`${spec.prefix}-upfront-disc-row`);
    const elOrigUp = document.getElementById(`${spec.prefix}-orig-upfront`);
    const elUpDisc = document.getElementById(`${spec.prefix}-upfront-disc`);
    const elFinalUp = document.getElementById(`${spec.prefix}-final-upfront`);
    const elCardMo = document.getElementById(`${spec.prefix}-card-monthly`);

    if (elBase) elBase.textContent = `월 ${money(baseMoVal)}`;
    if (elMo) elMo.innerHTML = `${num(moVal)}<small>원</small>`;
    if (elUp) elUp.textContent = money(upVal);
    if (elCardMo) elCardMo.textContent = `월 ${money(cardMoVal)}`;
    if (elUpDiscRow) {
      if (appliedUpDisc > 0) {
        elUpDiscRow.hidden = false;
        if (elOrigUp) elOrigUp.textContent = money(origUpVal);
        if (elUpDisc) elUpDisc.textContent = `-${money(appliedUpDisc)}`;
        if (elFinalUp) elFinalUp.textContent = money(upVal);
      } else {
        elUpDiscRow.hidden = true;
      }
    }

    const isAvailable = origUpVal > 0 || upVal > 0;
    const card = document.querySelector(`[data-plan="${spec.key}"]`);
    if (card) {
      card.disabled = !isAvailable;
      card.hidden = !isAvailable;
      const optionWrap = card.closest('.rental-option');
      if (optionWrap) optionWrap.hidden = !isAvailable;
    }
  }

  // 하위 호환 구형 엘리먼트가 있을 경우 대응 (총액 노출 제거)
  const elLowUpMo = document.getElementById('lowup-monthly');
  const elLowUpUp = document.getElementById('lowup-upfront');
  const elLowUpTot = document.getElementById('lowup-total');
  if (elLowUpMo) elLowUpMo.innerHTML = `${num(p222.mainAmount)}<small>원</small>`;
  if (elLowUpUp) elLowUpUp.textContent = money(p222.upfront);
  if (elLowUpTot) elLowUpTot.closest('.pay-footer')?.remove();

  const elLowMoMo = document.getElementById('lowmo-monthly');
  const elLowMoUp = document.getElementById('lowmo-upfront');
  const elLowMoTot = document.getElementById('lowmo-total');
  if (elLowMoMo) elLowMoMo.innerHTML = `${num(p111.mainAmount)}<small>원</small>`;
  if (elLowMoUp) elLowMoUp.textContent = money(p111.upfront);
  if (elLowMoTot) elLowMoTot.closest('.pay-footer')?.remove();

  choosePlan('cash');

  // Smart Subscription Calculator (if present)
  const depositInput = document.getElementById('deposit');
  if (depositInput) {
    const defaultDep = Math.floor((cashPrice / 2) / 10000) * 10000;
    depositInput.max = String(cashPrice);
    depositInput.value = String(defaultDep);
    const depErr = document.getElementById('deposit-error');
    if (depErr) depErr.textContent = `0원부터 ${money(cashPrice)} 사이로 입력해주세요.`;
    validateDeposit();
  }

  document.getElementById('included-product-name').textContent = product;
  document.getElementById('included-count').textContent = String(displayMainItems.length);
  const uniqueTypes = [...new Set(displayMainItems.map(w => w.detail?.type || w.spec || product).filter(Boolean))].slice(0, 4);
  document.getElementById('included-types').textContent = uniqueTypes.length
    ? uniqueTypes.join(' · ')
    : `${product} 맞춤 사양`;

  if (extraItems.length > 0) {
    document.getElementById('included-work-grid').innerHTML = extraItems.slice(0, 4).map(ex => {
      const sub = ex.detail?.sub ? `<small>${esc(ex.detail.sub)}</small>` : '';
      return `<div><svg><use href="#i-check"/></svg><strong>${esc(ex.name)}</strong>${sub}</div>`;
    }).join('');
  }

  // Section 03: Detailed Material (자재) Accordion — Per-item amounts are VAT-excluded & 10-won truncated
  document.getElementById('window-count-badge').textContent = `자재 ${displayMainItems.length} · 기타 ${extraItems.length}`;
  const matGroupSub = document.getElementById('material-group-subtotal');
  if (matGroupSub) matGroupSub.textContent = `자재 총액 ${money(materialSubtotal)}`;

  document.getElementById('window-list').innerHTML = displayMainItems.map(w => {
    const d = w.detail || {};
    const amountExcl = Number(w.sale_total) || 0;
    const qty = Number(w.quantity) || 1;
    const isInsulation = Boolean(d.is_insulation || d.insulation === '단열');

    const shapeWithDir = [d.shape, d.open_dir].filter(Boolean).join(' · ') || `${qty}식`;
    const sizeWithSub = [d.size || w.spec || '맞춤 규격', d.sub_size ? `(${d.sub_size})` : ''].filter(Boolean).join(' ');
    const meshWithDrain = [
      d.mesh || '현장 기준',
      d.drain && d.drain !== '미적용' ? `배수홀 ${d.drain}` : ''
    ].filter(Boolean).join(' · ');

    const glassIn = d.glass_in || (d.glass_type_in ? `${d.glass_thick_in ? d.glass_thick_in + 'T ' : ''}${d.glass_type_in}` : '');
    const glassOut = d.glass_out || (d.glass_type_out ? `${d.glass_thick_out ? d.glass_thick_out + 'T ' : ''}${d.glass_type_out}` : '');
    const glassFull = glassIn && glassOut
      ? `내창 ${glassIn} / 외창 ${glassOut}`
      : glassIn || glassOut || d.glass || '해당 없음';

    const wrapFull = [
      d.wrap_in ? `내부 ${d.wrap_in}` : '',
      d.wrap_out ? `외부 ${d.wrap_out}` : ''
    ].filter(Boolean).join(' / ') || d.wrap || '표준 WH';

    const subSizeFull = [
      d.w1 ? `W1 ${d.w1}mm` : '',
      d.w2 ? `W2 ${d.w2}mm` : '',
      d.h1 ? `H1 ${d.h1}mm` : '',
      d.h2 ? `H2 ${d.h2}mm` : ''
    ].filter(Boolean).join(' · ');

    const rows = [
      ['순번', `${d.seq ? `${d.seq}번` : '-'}`],
      ['설치위치', d.location || '맞춤 위치'],
      ['제품명', d.product_name || d.excel_product || d.type || product],
      ['모델명', d.model_name || d.model || 'KCC HOMECC 정품'],
      ['창형태', shapeWithDir],
      ['길이(W)', `${d.w ? `${d.w} mm` : '-'}${d.w1 || d.w2 ? ` (세부: ${[d.w1 ? `W1 ${d.w1}` : '', d.w2 ? `W2 ${d.w2}` : ''].filter(Boolean).join(' / ')})` : ''}`],
      ['높이(H)', `${d.h ? `${d.h} mm` : '-'}${d.h1 || d.h2 ? ` (세부: ${[d.h1 ? `H1 ${d.h1}` : '', d.h2 ? `H2 ${d.h2}` : ''].filter(Boolean).join(' / ')})` : ''}`],
      ['내·외부 랩핑', wrapFull],
      ['유리 두께', `${d.glass_thick_in ? `내창 ${d.glass_thick_in}T` : ''}${d.glass_thick_out ? ` / 외창 ${d.glass_thick_out}T` : ''}` || (d.glass && d.glass !== '해당 없음' ? '복층 24T~28T' : '해당 없음')],
      ['유리 종류', glassFull],
      ['수량', `${qty}개 (식)`],
      ['잠금장치', `${d.handle || '-'}${d.handle_height ? ` (핸들높이: ${d.handle_height})` : ''}`],
      ['옵션 1 / 2', `옵션1: ${d.opt1 || 'X'} · 옵션2: ${d.opt2 || 'X'}${d.options && d.options !== '미적용' ? ` (${d.options})` : ''}`],
      ['방충망', d.mesh || '미포함'],
      ['배수홀', d.drain || '미적용'],
      ['단열 성능', isInsulation ? '<b class="is-highlight">[단열] KCC 공인 단열 특화 사양 적용</b>' : (d.insulation || '일반 사양')],
      ['금액 (VAT별도)', `<b>${money(amountExcl)}</b> <small style="color:#7f90a6">(10원단위 절삭 적용)</small>`]
    ];
    if (d.calc_date) rows.push(['최종계산일', d.calc_date]);
    if (d.remark) rows.push(['비고', d.remark]);

    const subCaption = [
      d.product_name || d.excel_product || d.type || product,
      d.size && d.size !== '맞춤 규격' ? d.size : d.model,
      qty > 1 ? `${qty}개` : ''
    ].filter(Boolean).join(' · ');

    const insulationTag = isInsulation ? '<span class="badge-insulation" title="엑셀 K열 단열 인증">단열</span>' : '';

    return `<details class="window-item ${isInsulation ? 'is-insulation' : ''}">
      <summary>
        <div class="window-thumb">${windowIcon(d.panes || 2)}</div>
        <div class="window-name">
          <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap">
            <strong>${d.seq ? `${d.seq}. ` : ''}${esc(w.name)}</strong>
            ${insulationTag}
          </div>
          <small>${esc(subCaption)}</small>
        </div>
        <div class="window-amount-wrap">
          <strong class="window-amount">${money(amountExcl)}</strong>
          <small>부가세 별도</small>
        </div>
        <svg><use href="#i-down"/></svg>
      </summary>
      <div class="window-detail">
        ${isInsulation ? `
          <div class="window-insulation-banner">
            <svg style="width:16px;height:16px;flex-shrink:0"><use href="#i-check"/></svg>
            <span>엑셀 견적서 K열 공인 <strong>단열 우수 창호</strong> 사양이 적용된 품목입니다.</span>
          </div>` : ''}
        <table class="window-spec-table">
          <tbody>
            ${rows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${v}</td></tr>`).join('')}
          </tbody>
        </table>
        ${d.upgrade ? '<span class="tag">고단열 · 로이유리 사양 적용</span>' : ''}
        <button class="text-link" type="button" data-consult="${esc(w.name)} 사양 상담">이 항목에 대해 문의하기<svg><use href="#i-arrow"/></svg></button>
      </div>
    </details>`;
  }).join('');

  // Re-bind dynamic [data-consult] buttons inside #window-list
  document.querySelectorAll('#window-list [data-consult]').forEach(btn => {
    btn.addEventListener('click', () => openConsult(btn.dataset.consult));
  });

  // Extra Costs List (기타견적) — VAT-excluded & 10-won truncated
  const extraBox = document.getElementById('extra-costs-box');
  if (extraItems.length > 0) {
    extraBox.hidden = false;
    document.getElementById('extra-costs-count').textContent = `${extraItems.length}개 항목 · 부가세 별도`;
    const extGroupSub = document.getElementById('extra-group-subtotal');
    if (extGroupSub) extGroupSub.textContent = `기타견적 ${money(extraSubtotal)}`;
    document.getElementById('extra-costs-list').innerHTML = extraItems.map(ex => {
      const amountExcl = Number(ex.sale_total) || 0;
      const qty = Number(ex.quantity) || 1;
      const subParts = [ex.detail?.sub || '', qty > 1 ? `${qty}식` : ''].filter(Boolean).join(' · ');
      const sub = subParts ? ` <small>(${esc(subParts)})</small>` : '';
      return `<div><dt>${ex.detail?.seq ? `${ex.detail.seq}. ` : ''}${esc(ex.name)}${sub}</dt><dd>${money(amountExcl)}</dd></div>`;
    }).join('');
  } else {
    extraBox.hidden = true;
  }

  // Subtotals & VAT-Included Total & Lump-Sum Discount Breakdown Card
  const qbMat = document.getElementById('qb-material');
  const qbExt = document.getElementById('qb-extra');
  const qbSale = document.getElementById('qb-sale');
  const qbVat = document.getElementById('qb-vat');
  const qbDiscRow = document.getElementById('qb-discount-row');
  const qbDisc = document.getElementById('qb-discount');
  const qbFinalRow = document.getElementById('qb-final-row');
  const qbFinal = document.getElementById('qb-final');

  if (qbMat) qbMat.textContent = money(materialSubtotal);
  if (qbExt) qbExt.textContent = money(extraSubtotal);
  if (qbSale) qbSale.textContent = money(salePrice);
  if (qbVat) qbVat.textContent = money(vatAmount);
  document.getElementById('item-total-amount').textContent = money(originalPrice);

  if (qbDiscRow && qbFinalRow) {
    if (discountAmount > 0) {
      qbDiscRow.hidden = false;
      qbFinalRow.hidden = false;
      if (qbDisc) qbDisc.textContent = `-${money(discountAmount)}`;
      if (qbFinal) qbFinal.textContent = money(cashPrice);
    } else {
      qbDiscRow.hidden = true;
      qbFinalRow.hidden = true;
    }
  }
  document.getElementById('item-diff-note').hidden = false;

  // FAQ & Contact & Aside & Footer
  document.getElementById('faq-split-text').textContent =
    `현재 견적은 선금 50%와 잔금 50%로 나누어 납부하는 방식입니다. 일시불 기준 선금 ${money(splitDeposit)}, 잔금 ${money(splitBalance)}이며 납부 시점은 상담에서 안내해드립니다.`;
  document.getElementById('contact-heading').innerHTML = `${esc(customerName)} 고객님,<br>어떤 부분을 도와드릴까요?`;

  document.getElementById('aside-avatar').textContent = customerName.slice(0, 1);
  document.getElementById('aside-name').textContent = `${customerName} 고객님`;
  document.getElementById('aside-meta').textContent = `${quoteType} No. ${quoteNo}${addrParts[1] ? ' · ' + addrParts[1] : ''}`;
  document.getElementById('aside-price-label').textContent = discountAmount > 0 ? '일시불 할인 적용가' : '부가세 포함 총액';
  document.getElementById('aside-cash-price').textContent = money(cashPrice);
  document.getElementById('aside-item-label').textContent = `자재 · 기타 내역`;
  document.getElementById('aside-window-count').textContent = `자재 ${displayMainItems.length} · 기타 ${extraItems.length}`;

  document.getElementById('footer-partner-name').textContent = q.partner_name || '(주)라이프앤조이';
  const effectiveManager = configuredManagerName || q.manager_name || '전담 상담사';
  const effectivePhone = configuredConsultPhone || q.manager_phone || '1588-0000';
  document.getElementById('footer-manager-info').textContent = `${effectiveManager} · ${effectivePhone}`;
  document.getElementById('dialog-sub').textContent = `${customerName} 고객님의 견적을 기준으로 안내해드립니다.`;
  document.getElementById('dialog-masked-phone').textContent = q.customer_phone || '본인확인 완료';

  // Preview vs Live mode indicators
  document.getElementById('consult-preview-notice').hidden = !isPreview;
  document.getElementById('consult-submit-btn').innerHTML = isPreview
    ? `<span>상담 요청 화면 확인하기</span><svg><use href="#i-arrow"/></svg>`
    : `<span>상담 요청 접수하기</span><svg><use href="#i-arrow"/></svg>`;

  if (isPreview) {
    document.getElementById('footer-mode-note').innerHTML = `<span class="demo-dot"></span>관리자 미리보기 모드 · 상담 정보는 실제 접수되지 않습니다.`;
  }

  if (typeof renderProgressAndContract === 'function') {
    renderProgressAndContract(q);
  }

  window.dispatchEvent(new CustomEvent('kcc:quote-rendered', { detail: { quote: q, isPreview } }));
}

document.querySelectorAll('[data-green-apply]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const planKey = btn.dataset.greenApply || 'plan111';
    const p = plans[planKey] || plans.plan111;
    openConsult('그린홈 60 신청 상담', `${p.name} · ${p.detail}`, planKey, p.upfront ?? null);
  });
});

// Payment Card Events
document.querySelectorAll('[data-plan]').forEach((card) => {
  card.addEventListener('click', () => choosePlan(card.dataset.plan));
  card.addEventListener('keydown', e => {
    if (['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(e.key)) {
      e.preventDefault();
      const cards = [...document.querySelectorAll('[data-plan]')].filter(c => {
        const wrap = c.closest('.rental-option');
        return !c.disabled && !c.hidden && !(wrap && wrap.hidden);
      });
      const currentIdx = cards.indexOf(card);
      if (currentIdx === -1 || cards.length === 0) return;
      const next = (currentIdx + (['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : -1) + cards.length) % cards.length;
      choosePlan(cards[next].dataset.plan);
      cards[next].focus();
    }
  });
});

// Smart Subscription Validation (Optional)
const deposit = document.getElementById('deposit');
function validateDeposit() {
  if (!deposit) return true;
  const maxPrice = Number(currentQuote?.total_price) || 10500000;
  const value = Number(deposit.value);
  const valid = deposit.value.trim() !== '' && Number.isFinite(value) && value >= 0 && value <= maxPrice;
  const depErr = document.getElementById('deposit-error');
  if (depErr) depErr.hidden = valid;
  const balEl = document.getElementById('balance');
  if (balEl) balEl.textContent = valid ? money(maxPrice - value) : '금액을 확인해주세요';
  deposit.setAttribute('aria-invalid', String(!valid));
  return valid;
}
if (deposit) {
  deposit.addEventListener('input', validateDeposit);
}

// Consultation Dialog
const dialog = document.getElementById('consult-dialog');
function openConsult(topic, context = '', methodKey = 'undecided', depositAmt = null) {
  focusBeforeDialog = document.activeElement;
  activeContext = context;
  activePaymentMethod = methodKey;
  activeDepositAmount = depositAmt;

  document.getElementById('success-content').hidden = true;
  document.getElementById('consult-content').hidden = false;
  document.getElementById('consult-form').reset();

  document.querySelectorAll('[name=topic]').forEach(input => {
    input.checked = input.value === topic || (topic.includes('사양') && input.value === topics[2]);
  });

  const qNo = currentQuote?.quote_no || '0000';
  const variantTag = currentQuote?.variant_label
    ? `[${currentQuote.variant_label} · ${currentQuote.variant_sub_label || ''}] `
    : '';
  const baseText = context || (topics.includes(topic) || topic === '견적 상담' ? `견적 No. ${qNo} · ${topic}` : topic);
  activeContext = variantTag + baseText;
  const selected = document.getElementById('selected-plan');
  selected.textContent = activeContext;

  dialog.showModal();
  document.body.style.overflow = 'hidden';
  dialog.scrollTop = 0;
}

function closeDialog() {
  dialog.close();
}

dialog.addEventListener('close', () => {
  document.body.style.overflow = '';
  if (focusBeforeDialog) focusBeforeDialog.focus({ preventScroll: true });
});

document.querySelectorAll('[data-consult]').forEach(button => {
  button.addEventListener('click', () => {
    if (button.id === 'bottom-primary-btn' && currentQuote?.econtract?.isPending) {
      openContractDialog();
      return;
    }
    openConsult(button.dataset.consult);
  });
});
document.querySelectorAll('.close-dialog,.close-success').forEach(button => {
  button.addEventListener('click', closeDialog);
});

// LG Electronics Appliance Subscription Promo Dialog
const lgPromoDialog = document.getElementById('lg-promo-dialog');
const lgPromoOpenBtn = document.getElementById('lg-promo-open-btn');
const lgPromoApplyBtn = document.getElementById('lg-promo-apply-btn');

if (lgPromoDialog && lgPromoOpenBtn) {
  let focusBeforePromo = null;
  lgPromoOpenBtn.addEventListener('click', () => {
    focusBeforePromo = document.activeElement;
    lgPromoDialog.showModal();
    document.body.style.overflow = 'hidden';
    lgPromoDialog.scrollTop = 0;
  });

  lgPromoDialog.querySelectorAll('.close-lg-promo').forEach(btn => {
    btn.addEventListener('click', () => lgPromoDialog.close());
  });

  lgPromoDialog.addEventListener('close', () => {
    if (!dialog.open) document.body.style.overflow = '';
    if (focusBeforePromo) focusBeforePromo.focus({ preventScroll: true });
  });

  if (lgPromoApplyBtn) {
    lgPromoApplyBtn.addEventListener('click', () => {
      lgPromoDialog.close();
      openConsult(
        'LG 가전구독 할인 혜택',
        'KCC 창호 시공 고객 한정 · LG전자 가전구독료 매월 10% 할인 (최대 72개월 / 전제품)'
      );
    });
  }
}

document.getElementById('plan-cta').addEventListener('click', () => {
  const p = plans[selectedPlan];
  openConsult('결제 방식 비교', `${p.name} · ${p.detail}`, selectedPlan, null);
});

const subCtaBtn = document.getElementById('subscription-cta');
if (subCtaBtn) {
  subCtaBtn.addEventListener('click', () => {
    if (!validateDeposit()) {
      deposit?.focus();
      return;
    }
    const maxPrice = Number(currentQuote?.total_price) || 0;
    const depVal = Number(deposit?.value || 0);
    openConsult(
      '결제 방식 비교',
      `스마트 구독 · 선납금 ${money(depVal)} / 구독 전환 ${money(maxPrice - depVal)}`,
      'subscription',
      depVal
    );
  });
}

document.querySelectorAll('[data-scroll]').forEach(button => {
  button.addEventListener('click', () => {
    document.getElementById(button.dataset.scroll)?.scrollIntoView({ behavior: 'smooth' });
  });
});

document.getElementById('phone-btn').addEventListener('click', () => {
  const displayPhone = configuredConsultPhone || currentQuote?.manager_phone || '1588-0000';
  const tel = String(displayPhone).replace(/[^\d+]/g, '');
  if (isPreview) {
    showToast(`미리보기 모드 · 실제 화면에서는 담당자(${displayPhone})에게 전화 연결됩니다.`);
    return;
  }
  window.location.href = `tel:${tel}`;
});

// Load admin-configured consult phone & manager name so it applies across preview & live quotes
(async function loadConfiguredConsultPhone() {
  try {
    const res = await fetch('/api/settings/quote-phone', { credentials: 'same-origin' });
    if (!res.ok) return;
    const data = await res.json();
    const phone = String(data?.phone || '').trim();
    const managerName = String(data?.managerName || '').trim();
    if (phone) configuredConsultPhone = phone;
    if (managerName) configuredManagerName = managerName;
    if ((phone || managerName) && currentQuote) {
      const footerInfo = document.getElementById('footer-manager-info');
      if (footerInfo) {
        const effectiveManager = configuredManagerName || currentQuote.manager_name || '전담 상담사';
        const effectivePhone = configuredConsultPhone || currentQuote.manager_phone || '1588-0000';
        footerInfo.textContent = `${effectiveManager} · ${effectivePhone}`;
      }
    }
  } catch {}
})();

// Consultation Form Submit
document.getElementById('consult-form').addEventListener('submit', async event => {
  event.preventDefault();
  if (isSubmittingConsult) return;

  const selectedTopics = [...document.querySelectorAll('[name=topic]:checked')].map(el => el.value);
  const time = document.querySelector('[name=time]:checked')?.value || '상관없음';
  const memoVal = document.getElementById('memo').value.trim();
  const cName = currentQuote?.customer_name || '고객';
  const qNo = currentQuote?.quote_no || '0000';

  if (!isPreview) {
    isSubmittingConsult = true;
    const submitBtn = document.getElementById('consult-submit-btn');
    const origHtml = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>상담 접수 중...</span>`;

    try {
      const res = await fetch('/api/public/quotes/consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: currentQuote?.access_token || urlToken,
          viewerToken,
          paymentMethod: activePaymentMethod,
          planSummary: activeContext || `${cName} 고객님 · 견적 No. ${qNo}`,
          depositAmount: activeDepositAmount,
          topics: selectedTopics,
          preferredTime: time,
          memo: memoVal
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || '상담 요청 저장에 실패했습니다. 잠시 후 다시 시도해 주세요.');
      }
    } catch (err) {
      showToast(err.message || '네트워크 오류가 발생했습니다.');
      submitBtn.disabled = false;
      submitBtn.innerHTML = origHtml;
      isSubmittingConsult = false;
      return;
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = origHtml;
      isSubmittingConsult = false;
    }
  }

  const summary = document.getElementById('success-summary');
  summary.replaceChildren();
  const lines = [
    activeContext || `${cName} 고객님 · 견적 No. ${qNo}`,
    '문의: ' + (selectedTopics.join(', ') || '견적 전반 상담'),
    '희망 시간: ' + time,
    ...(memoVal ? ['남기신 메모: ' + memoVal] : [])
  ];
  for (const line of lines) {
    const p = document.createElement('p');
    p.textContent = line;
    summary.appendChild(p);
  }

  document.getElementById('success-eyebrow').textContent = isPreview ? 'PREVIEW COMPLETE' : 'CONSULTATION REQUESTED';
  document.getElementById('success-heading').innerHTML = isPreview
    ? '상담 요청 화면을<br>확인했어요.'
    : '상담 요청이<br>정상 접수되었어요.';
  document.getElementById('success-foot').textContent = isPreview
    ? '현재는 관리자 미리보기 화면으로 실제 상담이 저장되지 않았습니다.'
    : '담당 상담사에게 고객님의 문의 내역이 실시간으로 전달되었습니다.';

  document.getElementById('consult-content').hidden = true;
  document.getElementById('success-content').hidden = false;
  dialog.scrollTop = 0;
  document.querySelector('.close-success')?.focus({ preventScroll: true });
});

// Sticky Section Nav Observer
const navLinks = [...document.querySelectorAll('.section-nav a')];
const observedSections = navLinks.map(link => document.querySelector(link.getAttribute('href')));
let scrolling = false;
function updateNav() {
  if (document.getElementById('quote-view').hidden) {
    scrolling = false;
    return;
  }
  const pos = window.scrollY + 150;
  let active = 0;
  observedSections.forEach((section, i) => {
    if (section && section.offsetTop <= pos) active = i;
  });
  navLinks.forEach((link, i) => {
    link.classList.toggle('active', i === active);
    if (i === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  scrolling = false;
}
window.addEventListener('scroll', () => {
  if (!scrolling) {
    requestAnimationFrame(updateNav);
    scrolling = true;
  }
}, { passive: true });

// Customer Login Form Logic (이름 + 휴대폰 번호)
const phoneInput = document.getElementById('login-phone');
phoneInput.addEventListener('input', () => {
  phoneInput.value = formatPhoneInput(phoneInput.value);
});

document.getElementById('customer-login-form').addEventListener('submit', async e => {
  e.preventDefault();
  const errorBox = document.getElementById('login-error');
  errorBox.hidden = true;

  const name = document.getElementById('login-name').value.trim();
  const phone = document.getElementById('login-phone').value.trim();

  if (!name) {
    errorBox.textContent = '고객님의 성함을 입력해 주세요.';
    errorBox.hidden = false;
    document.getElementById('login-name').focus();
    return;
  }
  if (phone.replace(/\D/g, '').length < 10) {
    errorBox.textContent = '휴대폰 번호 10~11자리를 정확히 입력해 주세요.';
    errorBox.hidden = false;
    phoneInput.focus();
    return;
  }

  if (isPreview) {
    // In preview mode, allow testing login transition smoothly
    if (currentQuote) {
      showToast('미리보기 로그인 확인 완료 · 견적서 본문으로 전환합니다.');
      setScreenView('quote');
      return;
    }
  }

  const submitBtn = document.getElementById('login-submit-btn');
  submitBtn.disabled = true;
  submitBtn.querySelector('span').textContent = '본인 확인 중...';

  try {
    const res = await fetch('/api/public/quotes/login', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: urlToken, name, phone })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      errorBox.textContent = data.error || '본인 확인에 실패했습니다. 성함과 휴대폰 번호를 다시 확인해 주세요.';
      errorBox.hidden = false;
      return;
    }

    viewerToken = data.viewer_token || '';
    csrfToken = data.csrf_token || '';

    if (data.available_quotes && data.available_quotes.length > 1) {
      const greenPref = data.available_quotes.find(aq => aq.program_type === 'greenhome');
      if (greenPref && data.quote?.program_type !== 'greenhome' && !tokenParam) {
        const swRes = await fetch('/api/public/quotes/session/switch', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json', 'x-csrf-token': csrfToken },
          body: JSON.stringify({ accessToken: greenPref.access_token })
        });
        if (swRes.ok) {
          const swData = await swRes.json();
          if (swData.quote) {
            data.quote = swData.quote;
            if (swData.viewer_token) viewerToken = swData.viewer_token;
            if (swData.csrf_token) csrfToken = swData.csrf_token;
          }
        }
      }
      setupMultiQuoteSelector(data.available_quotes, data.quote.access_token);
    }

    renderQuote(data.quote);
    setScreenView('quote');
    window.scrollTo(0, 0);
    showToast(`${data.quote.customer_name} 고객님, 환영합니다.`);
  } catch {
    errorBox.textContent = '서버와 통신할 수 없습니다. 잠시 후 다시 시도해 주세요.';
    errorBox.hidden = false;
  } finally {
    submitBtn.disabled = false;
    submitBtn.querySelector('span').textContent = '내 견적서 확인하기';
  }
});

function setupMultiQuoteSelector(list, activeTok) {
  const bar = document.getElementById('multi-quote-bar');
  const sel = document.getElementById('quote-select');
  bar.hidden = false;
  sel.innerHTML = list.map(item =>
    `<option value="${esc(item.access_token)}" ${item.access_token === activeTok ? 'selected' : ''}>` +
    `[${esc(item.quote_type)}] ${esc(item.title)} · ${money(item.total_price)}</option>`
  ).join('');

  sel.onchange = async () => {
    const nextTok = sel.value;
    const res = await fetch('/api/public/quotes/session/switch', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: nextTok })
    });
    if (res.ok) {
      const d = await res.json();
      viewerToken = d.viewer_token || '';
      csrfToken = d.csrf_token || '';
      renderQuote(d.quote);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
}

document.getElementById('logout-btn').addEventListener('click', async () => {
  try {
    await fetch('/api/public/quotes/logout', { method: 'POST', credentials: 'same-origin' });
  } catch {}
  viewerToken = '';
  csrfToken = '';
  currentQuote = null;
  document.getElementById('customer-login-form').reset();
  setScreenView('login');
  window.scrollTo(0, 0);
});

async function fetchAdminPreviewQuote(typeFilter = '', quoteIdFilter = '', retried = false) {
  if (!previewProjectId) return null;
  let authToken = localStorage.getItem('kcc_auth_token') || '';
  const qs = new URLSearchParams();
  if (typeFilter) qs.set('type', typeFilter);
  if (quoteIdFilter) qs.set('quoteId', quoteIdFilter);
  const queryStr = qs.toString() ? `?${qs.toString()}` : '';
  const res = await fetch(`/api/quotes/by-project/${encodeURIComponent(previewProjectId)}/preview${queryStr}`, {
    headers: authToken ? { 'Authorization': `Bearer ${authToken}` } : {}
  });
  if (res.status === 401 && !retried) {
    try {
      const authRes = await fetch('/api/auth/switch-role', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roleName: '본사 관리자' })
      });
      if (authRes.ok) {
        const authData = await authRes.json();
        if (authData.token) {
          localStorage.setItem('kcc_auth_token', authData.token);
          return fetchAdminPreviewQuote(typeFilter, quoteIdFilter, true);
        }
      }
    } catch {}
  }
  if (!res.ok) return null;
  const data = await res.json();
  renderQuote(data.quote);
  const hint = document.getElementById('login-hint');
  hint.innerHTML = `<strong>${esc(data.quote.customer_name.slice(0, 1) + '*' + data.quote.customer_name.slice(-1))}</strong> 고객님 (${esc(data.quote.customer_phone)}) 전용 <b>${esc(data.quote.quote_type)}</b>이 도착했습니다.`;
  hint.hidden = false;
  return data;
}

// Preview Mode Top Bar Buttons & Parent PostMessage Bridge
document.getElementById('btn-prev-quote')?.addEventListener('click', () => setScreenView('quote'));
document.getElementById('btn-prev-login')?.addEventListener('click', () => setScreenView('login'));
document.getElementById('btn-prev-rough')?.addEventListener('click', async () => {
  if (isDraftPreview && (rootQuoteBundle || currentQuote)) {
    renderQuote({ ...(rootQuoteBundle || currentQuote), quote_type: '가견적' }, { preferredVariant: activeVariantKey });
  } else {
    await fetchAdminPreviewQuote('가견적');
  }
});
document.getElementById('btn-prev-final')?.addEventListener('click', async () => {
  if (isDraftPreview && (rootQuoteBundle || currentQuote)) {
    renderQuote({ ...(rootQuoteBundle || currentQuote), quote_type: '최종견적' }, { preferredVariant: activeVariantKey });
  } else {
    await fetchAdminPreviewQuote('최종견적');
  }
});

window.addEventListener('message', async event => {
  const msg = event.data;
  if (!msg || typeof msg !== 'object') return;
  if (msg.type === 'SET_PREVIEW_VIEW') {
    desiredPreviewView = msg.view === 'login' ? 'login' : 'quote';
    setScreenView(desiredPreviewView);
  } else if (msg.type === 'SET_PREVIEW_DEVICE') {
    setPreviewDevice(msg.device);
  } else if (msg.type === 'SET_PREVIEW_QUOTE_TYPE') {
    if (isDraftPreview && (rootQuoteBundle || currentQuote)) {
      renderQuote({ ...(rootQuoteBundle || currentQuote), quote_type: msg.quoteType || '가견적' }, { preferredVariant: activeVariantKey });
    } else if (previewProjectId) {
      await fetchAdminPreviewQuote(msg.quoteType || '', msg.quoteId || '');
    }
  } else if (msg.type === 'UPDATE_DRAFT_QUOTE' && msg.quote) {
    renderQuote(msg.quote);
  } else if (msg.type === 'LOAD_PREVIEW_QUOTE' && msg.quote) {
    renderQuote(msg.quote);
    if (msg.maskedHint) {
      const hint = document.getElementById('login-hint');
      hint.innerHTML = msg.maskedHint;
      hint.hidden = false;
    }
    desiredPreviewView = msg.view === 'login' ? 'login' : 'quote';
    setScreenView(desiredPreviewView);
  }
});

// Boot Logic
async function init() {
  // 1. Admin Preview Mode
  if (isPreview) {
    setPreviewDevice(initialDevice);
    if (!isEmbed) {
      document.getElementById('preview-bar').hidden = false;
      const bRough = document.getElementById('btn-prev-rough');
      const bFinal = document.getElementById('btn-prev-final');
      if (bRough && bFinal) {
        bRough.hidden = false;
        bFinal.hidden = false;
        bRough.classList.add('type-btn');
        bFinal.classList.add('type-btn');
      }
    }

    if (isDraftPreview) {
      try {
        const raw = sessionStorage.getItem('kcc_draft_quote_preview');
        if (raw) {
          const draftQuote = JSON.parse(raw);
          if (previewTypeParam) draftQuote.quote_type = previewTypeParam;
          renderQuote(draftQuote);
          const hint = document.getElementById('login-hint');
          hint.innerHTML = `<strong>${esc(draftQuote.customer_name)}</strong> 고객님 (${esc(draftQuote.customer_phone || '010-****-0000')}) 전용 <b>${esc(draftQuote.quote_type || '가견적')}</b>이 도착했습니다.<br>본인 성함과 휴대폰 번호를 입력해 로그인하세요.`;
          hint.hidden = false;
          setScreenView(desiredPreviewView === 'login' ? 'login' : 'quote');
          return;
        }
      } catch {}
    }

    if (previewProjectId) {
      try {
        const data = await fetchAdminPreviewQuote(previewTypeParam, previewQuoteIdParam);
        if (data) {
          setScreenView(desiredPreviewView === 'login' ? 'login' : 'quote');
          return;
        }
      } catch {}

      try {
        const fbRaw = sessionStorage.getItem('kcc_fallback_quote_preview');
        if (fbRaw) {
          const fbQuote = JSON.parse(fbRaw);
          if (previewTypeParam) fbQuote.quote_type = previewTypeParam;
          renderQuote(fbQuote);
          setScreenView(desiredPreviewView === 'login' ? 'login' : 'quote');
          return;
        }
      } catch {}
    }
  }

  // 2. Customer Mode: Restore active HttpOnly session cookie if valid for this token
  try {
    const sessUrl = urlToken
      ? `/api/public/quotes/session/current?token=${encodeURIComponent(urlToken)}`
      : '/api/public/quotes/session/current';
    const sessRes = await fetch(sessUrl, { credentials: 'same-origin' });
    if (sessRes.ok) {
      const sessData = await sessRes.json();
      if (sessData?.authenticated && sessData?.quote) {
        viewerToken = sessData.viewer_token || '';
        csrfToken = sessData.csrf_token || '';
        if (sessData.available_quotes && sessData.available_quotes.length > 1) {
          setupMultiQuoteSelector(sessData.available_quotes, sessData.quote.access_token);
        }
        renderQuote(sessData.quote);
        setScreenView('quote');
        return;
      }
    }
  } catch {}

  if (urlToken) {
    // Fetch masked info for token to display helpful customer login prompt
    try {
      const res = await fetch(`/api/public/quotes/${encodeURIComponent(urlToken)}`);
      const info = await res.json().catch(() => ({}));
      const hint = document.getElementById('login-hint');
      if (!res.ok) {
        const errBox = document.getElementById('login-error');
        errBox.textContent = info.error || '유효하지 않거나 만료된 견적서 링크입니다. 아래에서 성함과 휴대폰 번호로 직접 조회해보세요.';
        errBox.hidden = false;
      } else {
        hint.innerHTML = `<strong>${esc(info.masked_name)}</strong> 고객님 (${esc(info.masked_phone)}) 앞으로 발행된 <strong>${esc(info.quote_type || '맞춤')} 견적서</strong>입니다.<br>본인 성함과 휴대폰 번호를 입력하시면 바로 확인하실 수 있습니다.`;
        hint.hidden = false;
      }
    } catch {}
  } else {
    const hint = document.getElementById('login-hint');
    hint.innerHTML = `문자와 카카오톡으로 안내받으신 <strong>성함</strong>과 <strong>휴대폰 번호</strong>를 입력하시면 고객님의 모바일 견적서를 확인하실 수 있습니다.`;
    hint.hidden = false;
  }

  setScreenView('login');
}

window.KccQuoteApp = {
  getCurrentQuote: () => currentQuote,
  getViewerToken: () => viewerToken,
  getCsrfToken: () => csrfToken,
  isPreview: () => isPreview,
  getPlans: () => plans,
  openConsult: (topic, context, methodKey, depositAmt) => openConsult(topic, context, methodKey, depositAmt),
  showToast: msg => showToast(msg),
  requireReLogin: msg => {
    viewerToken = '';
    csrfToken = '';
    setScreenView('login');
    if (msg) {
      const errBox = document.getElementById('login-error');
      if (errBox) {
        errBox.textContent = msg;
        errBox.hidden = false;
      }
    }
  }
};

// ---------------------------------------------------------------------------
// Progress Stepper & Electronic Contract Signature Flow
// ---------------------------------------------------------------------------
let contractSignHasStroke = false;
let contractSignPadReady = false;
let autoOpenedContractOnce = false;

function clearContractSignCanvas() {
  const canvas = document.getElementById('cd-sign-canvas');
  const placeholder = document.getElementById('cd-canvas-placeholder');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  contractSignHasStroke = false;
  if (placeholder) placeholder.hidden = false;
}

function initContractSignPad() {
  if (contractSignPadReady) return;
  const canvas = document.getElementById('cd-sign-canvas');
  const placeholder = document.getElementById('cd-canvas-placeholder');
  if (!canvas) return;
  contractSignPadReady = true;

  const ctx = canvas.getContext('2d');
  let drawing = false;

  const getPos = e => {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const pt = e.touches && e.touches[0] ? e.touches[0] : e;
    return {
      x: (pt.clientX - rect.left) * scaleX,
      y: (pt.clientY - rect.top) * scaleY
    };
  };

  const startDraw = e => {
    e.preventDefault();
    drawing = true;
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#111827';
    if (placeholder) placeholder.hidden = true;
  };

  const moveDraw = e => {
    if (!drawing) return;
    e.preventDefault();
    const pos = getPos(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    contractSignHasStroke = true;
  };

  const endDraw = () => {
    drawing = false;
  };

  canvas.addEventListener('pointerdown', startDraw);
  canvas.addEventListener('pointermove', moveDraw);
  window.addEventListener('pointerup', endDraw);
  canvas.addEventListener('touchstart', startDraw, { passive: false });
  canvas.addEventListener('touchmove', moveDraw, { passive: false });
  canvas.addEventListener('touchend', endDraw);
}

function getContractTypeSummary(ec) {
  const cType = ec?.contractType || 'lump_sum';
  if (cType === 'rental') {
    const upf = money(ec.rentalUpfront ?? ec.depositAmount ?? 0);
    const mo = money(ec.rentalMonthly ?? 0);
    const mths = Number(ec.rentalMonths || 60);
    return {
      typeLabel: '렌탈',
      splitLabel: '렌탈 납부 조건',
      splitValue: `선납금 ${upf} · 월 ${mo} (${mths}개월)`,
      splitHtml: `<div style="line-height:1.45"><div>선납금 ${upf}</div><div>월렌탈료 ${mo} (${mths}개월)</div></div>`,
      bannerDesc: `총 공사금액 ${money(ec.totalAmount)} · 선납금 ${upf} / 월렌탈료 ${mo} (${mths}개월)`
    };
  }
  if (cType === 'green') {
    return {
      typeLabel: '그린리모델링',
      splitLabel: '고객 납부 조건',
      splitValue: '계약 시 납부금액 없음 (금융사 할부 상환)',
      splitHtml: `<div>계약 시 납부금액 없음</div>`,
      bannerDesc: `총 공사금액 ${money(ec.totalAmount)} · 그린리모델링 (계약 시 고객 납부 금액 없음)`
    };
  }
  return {
    typeLabel: '일시불',
    splitLabel: '선금 / 잔금',
    splitValue: `${money(ec.depositAmount)} / ${money(ec.balanceAmount)}`,
    splitHtml: `<div style="line-height:1.45"><div>선금 ${money(ec.depositAmount)}</div><div>잔금 ${money(ec.balanceAmount)}</div></div>`,
    bannerDesc: `총 공사금액 ${money(ec.totalAmount)} (선금 ${money(ec.depositAmount)} / 잔금 ${money(ec.balanceAmount)}) 확인 후 서명해 주세요.`
  };
}

function renderProgressAndContract(q) {
  const progCard = document.getElementById('progress-card');
  const progStepper = document.getElementById('progress-stepper');
  const progPill = document.getElementById('progress-current-pill');
  const progDesc = document.getElementById('progress-desc');

  const progress = q?.progress;
  if (progCard && progStepper && progress && Array.isArray(progress.steps)) {
    progCard.hidden = false;
    progPill.textContent = progress.isCancelled ? '취소' : (progress.currentLabel || progress.projectStatus || '진행중');
    progPill.className = 'progress-current-pill';
    progPill.style.background = '';
    progPill.style.color = '';
    progPill.style.borderColor = '';
    if (progress.isCancelled) {
      progPill.style.background = '#fee2e2';
      progPill.style.color = '#b91c1c';
      progPill.style.borderColor = '#fecaca';
    } else if (q?.econtract?.isPending) {
      progPill.classList.add('is-action');
    } else if (q?.econtract?.isSigned || progress.currentStepIndex >= 4) {
      progPill.classList.add('is-done');
    }
    progStepper.innerHTML = progress.steps.map((s, idx) => {
      const cls = s.state === 'done' ? 'is-done' : s.state === 'active' ? 'is-active' : 'is-pending';
      const mark = s.state === 'done' ? '✓' : String(idx + 1);
      return `<li class="progress-step ${cls}">
        <span class="progress-step-dot">${mark}</span>
        <span class="progress-step-label">${esc(s.label)}</span>
      </li>`;
    }).join('');
    if (progDesc) {
      progDesc.textContent = progress.description || '';
      progDesc.hidden = !progress.description;
    }

    // Also reflect progress status in hero badge when contract is pending/signed
    const heroBadge = document.getElementById('hero-badge');
    if (heroBadge && progress.currentLabel) {
      if (progress.isCancelled) {
        heroBadge.textContent = '취소';
        heroBadge.style.background = '#fee2e2';
        heroBadge.style.color = '#b91c1c';
      } else {
        heroBadge.style.background = '';
        heroBadge.style.color = '';
        if (progress.currentStepIndex >= 5) {
          heroBadge.textContent = '시공완료';
        } else if (q?.econtract?.isPending || progress.currentStepIndex === 3) {
          heroBadge.textContent = '전자계약 발송';
        } else if (q?.econtract?.isSigned || progress.currentStepIndex === 4) {
          heroBadge.textContent = '시공예정';
        }
      }
    }
  } else if (progCard) {
    progCard.hidden = true;
  }

  // E-Contract Banner, Nav Tab, Section, Bottom Bar
  const ec = q?.econtract;
  const banner = document.getElementById('contract-action-banner');
  const navLink = document.getElementById('nav-contract-link');
  const navDot = document.getElementById('nav-contract-dot');
  const sec = document.getElementById('contract');
  const bottomBtn = document.getElementById('bottom-primary-btn');
  const bottomLbl = document.getElementById('bottom-primary-label');

  if (ec && ec.exists) {
    const cSum = getContractTypeSummary(ec);
    if (banner) {
      banner.hidden = false;
      banner.classList.toggle('is-signed', Boolean(ec.isSigned));
      document.getElementById('cab-badge').textContent = ec.isSigned ? '계약 체결 완료' : '전자서명 필요';
      document.getElementById('cab-no').textContent = `${ec.contractNo || ''} · ${cSum.typeLabel}`;
      document.getElementById('cab-title').textContent = ec.isSigned
        ? '전자계약서 체결이 완료되었습니다'
        : '시공 전자계약서가 도착했습니다';
      document.getElementById('cab-desc').textContent = ec.isSigned
        ? `${ec.signedAt ? ec.signedAt.slice(0, 16) + ' 서명 완료 · ' : ''}총 공사금액 ${money(ec.totalAmount)}`
        : cSum.bannerDesc;
      document.getElementById('cab-btn-label').textContent = ec.isSigned
        ? '체결된 전자계약서 보기'
        : '계약서 확인 및 서명하기';
    }
    if (navLink) navLink.hidden = false;
    if (navDot) navDot.hidden = !ec.isPending;

    if (sec) {
      sec.hidden = false;
      const chip = document.getElementById('contract-sec-status');
      chip.textContent = ec.isSigned ? '서명 완료' : '서명 대기';
      chip.classList.toggle('is-signed', Boolean(ec.isSigned));
      document.getElementById('cs-contract-no').textContent = ec.contractNo || '-';
      const typeEl = document.getElementById('cs-contract-type');
      if (typeEl) typeEl.textContent = cSum.typeLabel;
      document.getElementById('cs-total-amount').textContent = money(ec.totalAmount);
      const splitLblEl = document.getElementById('cs-split-label');
      if (splitLblEl) splitLblEl.textContent = cSum.splitLabel;
      document.getElementById('cs-split-amount').textContent = cSum.splitValue;
      document.getElementById('cs-contract-date').textContent = ec.contractDate || '-';
      document.getElementById('cs-scheduled-date').textContent = ec.scheduledDate || '별도 협의';
      const signedRow = document.getElementById('cs-signed-row');
      if (ec.isSigned && ec.signedAt) {
        signedRow.hidden = false;
        document.getElementById('cs-signed-at').textContent = ec.signedAt;
      } else {
        signedRow.hidden = true;
      }
      document.getElementById('contract-sec-btn-label').textContent = ec.isSigned
        ? '체결된 전자계약서 보기'
        : '전자계약서 확인 및 서명하기';
    }

    if (bottomBtn && bottomLbl) {
      if (ec.isPending) {
        bottomBtn.classList.add('is-contract-cta');
        bottomLbl.textContent = '전자계약서 서명하기';
      } else {
        bottomBtn.classList.remove('is-contract-cta');
        bottomLbl.textContent = '내 견적 상담하기';
      }
    }

    // Deep-link or 1-time prompt when pending
    const params = new URLSearchParams(location.search);
    if (!autoOpenedContractOnce && (params.get('open') === 'contract' || location.hash === '#contract')) {
      autoOpenedContractOnce = true;
      setTimeout(() => openContractDialog(), 250);
    }
  } else {
    if (banner) banner.hidden = true;
    if (navLink) navLink.hidden = true;
    if (sec) sec.hidden = true;
    if (bottomBtn && bottomLbl) {
      bottomBtn.classList.remove('is-contract-cta');
      bottomLbl.textContent = '내 견적 상담하기';
    }
  }
}

function openContractDialog() {
  const ec = currentQuote?.econtract;
  if (!ec || !ec.exists) {
    showToast('아직 발행된 전자계약서가 없습니다.');
    return;
  }
  const cd = document.getElementById('contract-dialog');
  if (!cd) return;

  const cSum = getContractTypeSummary(ec);
  const cleanTitle = String(ec.templateName || '실내건축·창호 공사 표준계약서').replace(/\s*\(공정위\s*제10079호\)\s*/g, '').trim();
  document.getElementById('contract-dialog-title').textContent = cleanTitle || '실내건축·창호 공사 표준계약서';
  document.getElementById('cd-subtitle').textContent = ec.isSigned
    ? '체결 완료된 전자계약서 내역입니다.'
    : '계약 내용을 꼼꼼히 확인하신 후 하단에 전자서명을 진행해 주세요.';
  document.getElementById('cd-contract-no').textContent = `${ec.contractNo || '-'} (${cSum.typeLabel})`;
  document.getElementById('cd-total-amount').textContent = money(ec.totalAmount);
  const cdSplitLbl = document.getElementById('cd-split-label');
  if (cdSplitLbl) cdSplitLbl.textContent = cSum.splitLabel;
  document.getElementById('cd-split-amount').innerHTML = cSum.splitHtml || esc(cSum.splitValue);
  document.getElementById('cd-doc-body').innerHTML = ec.renderedBodyHtml || '<p>계약서 내용을 불러올 수 없습니다.</p>';

  const signWrap = document.getElementById('cd-sign-form-wrap');
  const signedWrap = document.getElementById('cd-signed-view');
  if (ec.isSigned) {
    signWrap.hidden = true;
    signedWrap.hidden = false;
    document.getElementById('cd-signed-meta').textContent =
      `${ec.signedByName || currentQuote?.customer_name || '고객'}님 · ${ec.signedAt || '-'}`;
    const sigImg = document.getElementById('cd-signed-sig-img');
    if (ec.signatureDataUrl) {
      sigImg.src = ec.signatureDataUrl;
      sigImg.hidden = false;
    } else {
      sigImg.hidden = true;
    }
  } else {
    signWrap.hidden = false;
    signedWrap.hidden = true;
    document.getElementById('cd-agree-check').checked = false;
    document.getElementById('cd-signer-name').value = currentQuote?.customer_name || '';
    document.getElementById('cd-preview-notice').hidden = !isPreview;
    clearContractSignCanvas();
    initContractSignPad();
  }

  cd.showModal();
  document.body.style.overflow = 'hidden';
  cd.scrollTop = 0;
}

function closeContractDialog() {
  const cd = document.getElementById('contract-dialog');
  if (cd && cd.open) cd.close();
}

async function submitContractSignature() {
  const ec = currentQuote?.econtract;
  if (!ec || !ec.exists) return;

  const agreed = document.getElementById('cd-agree-check')?.checked;
  const signerName = String(document.getElementById('cd-signer-name')?.value || '').trim();
  if (!agreed) {
    showToast('전자계약서 내용 확인 및 필수 동의에 체크해 주세요.');
    return;
  }
  if (!signerName) {
    showToast('계약자 성명을 입력해 주세요.');
    document.getElementById('cd-signer-name')?.focus();
    return;
  }
  if (!contractSignHasStroke) {
    showToast('서명란에 자필 전자서명을 작성해 주세요.');
    return;
  }

  const canvas = document.getElementById('cd-sign-canvas');
  const signatureDataUrl = canvas ? canvas.toDataURL('image/png') : '';

  if (isPreview) {
    showToast('관리자 미리보기 모드입니다. 실제 고객 화면에서는 전자서명이 저장됩니다.');
    closeContractDialog();
    return;
  }

  const submitBtn = document.getElementById('cd-sign-submit');
  if (submitBtn) submitBtn.disabled = true;

  try {
    const res = await fetch('/api/public/quotes/contract-sign', {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        ...(viewerToken ? { Authorization: `Bearer ${viewerToken}` } : {}),
        ...(csrfToken ? { 'X-CSRF-Token': csrfToken } : {})
      },
      body: JSON.stringify({
        contractNo: ec.contractNo,
        signerName,
        agreed: true,
        signatureDataUrl
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      showToast(data.error || '전자서명 처리 중 오류가 발생했습니다.');
      return;
    }

    if (currentQuote) {
      currentQuote.econtract = data.econtract;
      currentQuote.progress = data.progress;
      renderProgressAndContract(currentQuote);
    }
    closeContractDialog();
    showToast('전자계약서 서명이 완료되었습니다!');
  } catch {
    showToast('네트워크 오류가 발생했습니다. 다시 시도해 주세요.');
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

document.getElementById('cab-open-btn')?.addEventListener('click', openContractDialog);
document.getElementById('contract-sec-open-btn')?.addEventListener('click', openContractDialog);
document.querySelectorAll('.close-contract-dialog').forEach(btn => {
  btn.addEventListener('click', closeContractDialog);
});
document.getElementById('contract-dialog')?.addEventListener('close', () => {
  document.body.style.overflow = '';
});
document.getElementById('cd-sign-clear')?.addEventListener('click', clearContractSignCanvas);
document.getElementById('cd-sign-submit')?.addEventListener('click', submitContractSignature);
function openOfficialContractPdfWindow(ec) {
  if (!ec) return;
  const origin = window.location.origin;
  const sigHtml = ec.signatureDataUrl
    ? `<img src="${ec.signatureDataUrl}" alt="소비자 전자서명" style="max-height:54px;vertical-align:middle;margin-left:8px;border-bottom:1px solid #94a3b8">`
    : `<span style="margin-left:24px;color:#64748b">(인)</span>`;
  const signedDateText = ec.signedAt ? ec.signedAt.slice(0, 10) : (ec.contractDate || '');
  const cType = ec.contractType || 'lump_sum';
  const typeLabel = cType === 'rental' ? '렌탈 계약' : cType === 'green' ? '그린리모델링 (정부 이자지원)' : '일시불 계약';
  const payConditionHtml = cType === 'rental'
    ? `선납금 <b>${money(ec.rentalUpfront ?? ec.depositAmount ?? 0)}</b> · 월 렌탈료 <b>${money(ec.rentalMonthly ?? 0)}</b> · 렌탈기간 <b>${Number(ec.rentalMonths || 60)}개월</b>`
    : cType === 'green'
    ? `<div>• 공사 비용은 금융사로부터 (주)라이프앤조이가 수령함 (공사 완료 증빙 후)</div><div>• 고객은 금융사에 매달 공사 할부금 상환</div><div>• <b>계약 시 고객이 납부할 금액은 없음.</b></div>`
    : `선금 <b>${money(ec.depositAmount)}</b> / 잔금 <b>${money(ec.balanceAmount)}</b>`;
  const extraGuideHtml = ec.extraNotice
    ? `<div style="margin-top:3px">- ${esc(ec.extraNotice).replace(/\r?\n/g, '<br>- ')}</div>`
    : '';
  const html = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<title>실내건축·창호 공사 표준계약서 (${esc(ec.contractNo || '')})</title>
<style>
  @page { size: A4; margin: 15mm 17mm; }
  * { box-sizing: border-box; }
  body { font-family: 'Malgun Gothic', 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif; color: #1e293b; margin: 0; padding: 0; background: #e2e8f0; line-height: 1.78; font-size: 9.8pt; }
  .toolbar { position: sticky; top: 0; z-index: 20; background: #17243c; color: #fff; padding: 10px 20px; display: flex; justify-content: space-between; align-items: center; gap: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.15); }
  .toolbar button { border: 0; border-radius: 8px; padding: 8px 14px; font: inherit; font-size: 13px; font-weight: 700; cursor: pointer; }
  .btn-pdf { background: #e96c23; color: #fff; }
  .btn-close { background: rgba(255,255,255,0.16); color: #fff; }
  .sheet { width: 210mm; min-height: 297mm; margin: 16px auto; background: #fff; padding: 15mm 17mm; box-shadow: 0 8px 28px rgba(15,23,42,0.12); }
  .page-break { page-break-before: always; break-before: page; }
  .doc-head { display: flex; justify-content: space-between; align-items: center; border-bottom: 2.5px solid #17243c; padding-bottom: 12px; margin-bottom: 16px; gap: 12px; }
  .doc-brand-left { min-width: 115px; }
  .doc-brand-left img { height: 24px; width: auto; display: block; }
  .doc-title-wrap { flex: 1; text-align: center; }
  .doc-title-wrap h1 { margin: 0 0 8px; font-size: 17.5pt; font-weight: 800; color: #0f172a; letter-spacing: -0.02em; }
  .doc-title-wrap p { margin: 2px 0; font-size: 8.8pt; color: #475569; line-height: 1.6; }
  .doc-contract-no { font-weight: 700; color: #1e293b !important; margin-top: 4px !important; }
  .ftc-box { min-width: 115px; text-align: right; }
  .ftc-box img { height: 42px; width: auto; display: inline-block; }
  .article-block { margin-bottom: 16px; page-break-inside: avoid; break-inside: avoid; }
  .article-block h4 { margin: 0 0 6px; font-size: 10.2pt; font-weight: 800; color: #0f172a; }
  .article-block p, .article-block li { margin: 4px 0; font-size: 9.4pt; color: #334155; line-height: 1.75; }
  .article-block ol, .article-block ul { margin: 3px 0 5px; padding-left: 18px; }
  .contract-table { width: 100%; border-collapse: collapse; margin: 6px 0 8px; font-size: 9.2pt; }
  .contract-table th, .contract-table td { border: 1px solid #cbd5e1; padding: 7px 10px; text-align: left; vertical-align: top; }
  .contract-table th { width: 22%; background: #f8fafc; color: #0f172a; font-weight: 700; }
  .contract-table td { background: #fff; color: #1e293b; }
  .guide-box { background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 6px; padding: 8px 11px; margin-top: 6px; font-size: 9pt; color: #334155; }
  .notice-box { border: 1.5px solid #17243c; border-radius: 6px; padding: 10px 14px; margin: 14px 0; font-size: 9.1pt; background: #f8fafc; page-break-inside: avoid; break-inside: avoid; }
  .closing-line { margin: 14px 0 14px; font-size: 9.6pt; font-weight: 700; text-align: center; color: #0f172a; }
  .parties { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 8px; page-break-inside: avoid; break-inside: avoid; }
  .party-box { border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px 14px; background: #fcfcfd; font-size: 9.2pt; line-height: 1.7; }
  .party-box h5 { margin: 0 0 6px; padding-bottom: 5px; border-bottom: 1px solid #e2e8f0; font-size: 10.2pt; font-weight: 800; color: #17243c; }
  .seal-row { display: flex; align-items: center; gap: 8px; margin-top: 4px; }
  .seal-img { width: 52px; height: 52px; object-fit: contain; }
  .appendix-title { font-size: 13pt; font-weight: 800; border-bottom: 2px solid #17243c; padding-bottom: 6px; margin-bottom: 12px; display: flex; justify-content: space-between; align-items: center; color: #0f172a; }
  .appendix-title span { font-size: 9pt; font-weight: 500; color: #64748b; }
  .appendix-img { width: 100%; max-height: 245mm; object-fit: contain; border: 1px solid #e2e8f0; display: block; margin: 0 auto; }
  @media print {
    body { background: #fff; }
    .toolbar { display: none !important; }
    .sheet { width: auto; min-height: auto; margin: 0; padding: 0; box-shadow: none; }
  }
</style>
</head>
<body>
  <div class="toolbar no-print">
    <span>실내건축·창호 공사 표준계약서 (${esc(ec.contractNo || '')})</span>
    <div style="display:flex;gap:8px">
      <button type="button" class="btn-pdf" onclick="window.print()">PDF로 저장 / 인쇄</button>
      <button type="button" class="btn-close" onclick="window.close()">닫기</button>
    </div>
  </div>

  <div class="sheet">
    <div class="doc-head">
      <div class="doc-brand-left"><img src="${origin}/assets/econtract/kcc-homecc-logo.png" alt="KCC Homecc"></div>
      <div class="doc-title-wrap">
        <h1>실내건축·창호 공사 표준계약서</h1>
        <p>공정거래위원회 표준약관 제10079호 (2018. 3. 21. 제정)</p>
        <p class="doc-contract-no">계약번호 ${esc(ec.contractNo || '-')}</p>
      </div>
      <div class="ftc-box"><img src="${origin}/assets/econtract/ftc-logo.png" alt="공정거래위원회"></div>
    </div>

    <div class="article-block">
      <h4>제1조(목적)</h4>
      <p>이 계약서는 실내건축·창호 공사를 의뢰한 소비자와 시공업자 사이에 체결된 공사 계약상의 권리·의무 및 책임에 관한 사항을 규정함을 목적으로 한다.</p>
    </div>

    <div class="article-block">
      <h4>제2조(계약서 제공·설명 의무)</h4>
      <p>"시공업자"는 계약체결 시 소비자에게 상호 및 대표자 성명, 영업소재지 주소("소비자"의 불만을 처리할 수 있는 곳의 주소 포함)를 기재한 본 계약서, 공사면허 등을 소비자에게 제공하고 다음 각 호의 규정을 "소비자"가 이해할 수 있도록 설명하여야 한다.</p>
      <ol>
        <li>시공장소 및 공사일정</li>
        <li>공사비(계약금, 중도금, 잔금) 및 지급방법</li>
        <li>공사의 범위 및 공사의 내역</li>
        <li>연체료 및 지체보상금</li>
        <li>계약보증 및 해제, 위약금</li>
        <li>공사의 변경, 양도양수, 하자보수</li>
      </ol>
    </div>

    <div class="article-block">
      <h4>제3조(계약내용)</h4>
      <table class="contract-table">
        <tr><th>① 시공 장소</th><td><b>${esc(ec.siteAddress || '현장 확인 후 기재')}</b></td></tr>
        <tr><th>② 공사일정</th><td><b>${esc(ec.scheduledDate || '별도 협의')}</b><br><small style="color:#64748b">※ 단, 아파트 입주예정일 지연 등 부득이한 사정이 발생한 경우 "소비자"와 "시공업자"는 합의하여 공사 완공일자를 조정할 수 있다.</small></td></tr>
        <tr><th>③ 총 공사금액</th><td><b style="font-size:10.5pt;color:#0f172a">${money(ec.totalAmount)}</b> (부가가치세 포함) · ${esc(ec.productName || 'KCC 홈씨씨 창호')} (${esc(ec.quoteNo || '')})</td></tr>
        <tr><th>계약 방식</th><td><b>${typeLabel}</b></td></tr>
        <tr><th>결제 조건</th><td>${payConditionHtml}</td></tr>
        <tr><th>안내사항</th><td><div>- 납부계좌번호 : <b>(KB국민) 421701-04-286350 / (주)라이프앤조이</b></div>${extraGuideHtml}<div style="text-align:right;font-style:italic;color:#64748b;margin-top:2px">*현금영수증 발행 가능합니다.</div></td></tr>
      </table>
      <p>④ "시공업자"는 제3조 제3항의 공사금액을 원자재 가격 상승 등을 이유로 인상할 수 없다.<br>
      ⑤ 공사의 범위 및 공사의 내역 : "시공업자"는 "소비자"가 쉽게 이해할 수 있도록 소비자에게 공사의 범위와 물량, 시공자재의 제품, 규격 등을 기재한 별도의 내역서(모바일 최종견적서)를 제출하여야 한다.<br>
      ⑥ 창호 공사의 경우에는 시공자재의 제품명(제조사), 제품색상, 유리두께, 유리색상 등을 구체적으로 기재한다.</p>
    </div>

    <div class="article-block">
      <h4>제4조("시공업자"의 의무)</h4>
      <p>① "시공업자"는 제3조의 계약내용을 준수하여 공사를 완료하여야 한다.<br>② "시공업자"는 공사완료 후 당초 설계서에 의한 공사내용이 계약내용과 이상이 없음을 "소비자"에게 확인시켜야 한다.<br>③ "시공업자"는 제10조 규정에 따라 하자보수의 책임을 진다.</p>
    </div>

    <div class="article-block">
      <h4>제5조("소비자"의 의무)</h4>
      <p>① "소비자"는 제3조 제3항의 공사금액을 정해진 기일에 "시공업자"에게 지급하여야 한다.<br>② "소비자"는 공사금액을 지급함에 있어 하자가 발견되었을 경우 "소비자"는 하자의 보수나 하자보수에 갈음하는 금액을 "시공업자"에게 청구할 수 있으며, 이를 청구한 경우 "소비자"는 "시공업자"가 하자를 보수하거나 하자보수에 갈음하는 금액을 지급할 때까지 그에 상응하는 공사금액의 지급을 거절할 수 있다.</p>
    </div>

    <div class="article-block">
      <h4>제6조(지연배상)</h4>
      <p>① "소비자"가 공사금액의 지급을 지연한 경우 "소비자"는 연체일로부터 실제 지급일까지 (18)%의 연체이율을 적용한 지연손해금을 "시공업자"에게 지급하여야 한다. 다만, 연체이율은 시중은행 일반자금 대출의 연체이율 범위내에서 정하도록 한다.<br>② "시공업자"가 계약서에서 정한 공사완료 일자를 준수하지 않을 경우 "시공업자"는 "소비자"가 공사완료 이전까지 지급한 금액에 대하여 공사지연일로부터 최종 공사완공일까지 기간에 전항의 연체이율을 적용한 지연손해금을 "소비자"에게 지급하여야 한다.</p>
    </div>

    <div class="article-block">
      <h4>제7조(계약해제 및 위약금)</h4>
      <p>① "소비자" 또는 "시공업자"는 다음 각 호의 어느 하나에 해당하는 경우 상대방에게 서면으로 즉시 계약을 해제할 수 있다.<br>가) "시공업자"의 책임 있는 사유로 공사완료일 내에 공사를 완성할 가능성이 없음이 명백한 경우<br>나) "소비자" 또는 "시공업자"가 계약조건을 위반하여 그 위반으로 계약의 목적을 달성할 수 없을 경우<br>② "소비자"는 "시공업자"가 정당한 사유 없이 착공을 지연한 경우 상당한 기간을 정하여 서면으로 계약의 이행을 최고한 후 동 기간 내에 계약이 이행되지 아니한 때 계약을 해제할 수 있다.<br>③ "소비자" 또는 "시공업자"의 귀책사유로 계약이 해제된 경우 "소비자" 또는 "시공업자"는 다음 각 호의 규정에 의한 위약금을 상대방에게 지급하여야 한다.<br>가) 계약 또는 계약 후 실측만 한 경우 : 총 공사금액의 ( 5 )% (단, 총 공사금액의 10%를 초과할 수 없음)<br>나) 제작 또는 공사에 착수한 경우 : 실 손해액 배상</p>
    </div>

    <div class="article-block">
      <h4>제8조(공사변경)</h4>
      <p>① "시공업자"는 공사의 설계 및 자재변경 등으로 인하여 계약한 제품의 공급이 불가능할 경우 변경 시공할 내역을 "소비자"에게 통보하고, "소비자"와 협의한 후 동질·동가의 제품으로 시공할 수 있다. 다만, 이를 이유로 제3조 3항의 공사금액을 인상할 수 없다.<br>② "소비자"의 사정에 의하여 공사내용이 변경되는 경우 "소비자"와 "시공업자"는 협의하여 변경할 수 있고, 공사내용의 변경으로 발생하는 추가비용은 "소비자"가 지급한다.</p>
    </div>

    <div class="article-block">
      <h4>제9조(양도양수)</h4>
      <p>① "소비자"는 매매 등 계약의 이행에 영향을 미치는 사유가 발생하였을 때에는 "시공업자"에게 서면으로 통지하여야 한다.<br>② "소비자"의 건축물에 대한 매매 등 소유권 이전이 발생한 경우 "소비자"와 "시공업자"는 본 계약이 소유권을 이전받는 자에게 승계되도록 노력하여야 한다. 다만, 본 계약이 승계되지 아니한 경우 "소비자" 또는 "시공업자"는 계약을 해제할 수 있고 "소비자"는 제7조 제2항에 따른 위약금을 "시공업자"에게 지급하여야 한다.</p>
    </div>

    <div class="article-block">
      <h4>제10조(하자보수)</h4>
      <p>① "시공업자"는 공사완료 후, 균열, 누수, 파손 등의 하자가 발생하였을 때 다음 각 호에 해당하는 기간(이하 '무상 수리기간')에는 무상 수리를 해주어야 한다. 다만 무상 수리기간 중 "소비자"의 사용상 부주의로 하자가 발생하여 "소비자"가 "시공업자"에게 수리를 청구한 경우, "시공업자"는 수리에 응하되 그 비용은 "소비자"가 부담한다.<br>가) 실내건축 공사 : 공사 종료 후 1년 이내<br>나) 창호 공사 : 공사 종료 후 2년 이내(유리는 1년)<br>② "시공업자"는 무상 수리기간이 지난 후 발생한 하자에 대하여 "소비자"가 수리를 요청하는 경우 "소비자"의 비용 부담으로 유상수리 할 수 있다.<br>③ "시공업자"가 공사에 사용한 제품이 계약서상의 규격에 미달할 경우 "소비자"는 "시공업자"에게 교체시공이나 공사금액 차액 환급 등의 손해배상을 "시공업자"에게 청구할 수 있다.</p>
    </div>

    <div class="article-block">
      <h4>제11조(분쟁의 해결)</h4>
      <p>이 계약서에서 규정하지 않은 사항과 해석에 관하여는 건설산업기본법, 약관의 규제 등에 관한 법률, 공정거래위원회가 정하는 소비자 보호지침 및 관계법령 또는 상관례에 따른다.</p>
    </div>

    <div class="article-block">
      <h4>제12조(관할법원)</h4>
      <p>이 계약과 관련된 분쟁에 관한 소송은 민사소송법상의 관할법원에 제기하여야 한다.</p>
    </div>

    <div class="article-block">
      <h4>특약사항</h4>
      <div class="guide-box">${esc(ec.specialTerms || '별도 특약사항 없음').replace(/\r?\n/g, '<br>')}</div>
    </div>

    <div class="notice-box">
      <b>&lt;소비자 유의사항&gt;</b><br>
      공사예정금액이 1,500만원 이상인 경우에는 사업자가 「건설산업기본법」에 따라 전문건설업에 등록한 업체인지 확인(건설업등록증 및 건설업수첩)하는 것이 좋습니다.
    </div>

    <p class="closing-line">위 계약의 내용을 증명하기 위하여 계약서 2통을 작성하여 "소비자"와 "시공업자"는 각 1통씩 보관한다. <span style="white-space:nowrap">(${esc(signedDateText)})</span></p>

    <div class="parties">
      <div class="party-box">
        <h5>[소비자]</h5>
        <div>주 소 : ${esc(ec.siteAddress || '-')}</div>
        <div>연락처 : ${esc(ec.customerPhone || '-')}</div>
        <div class="seal-row">성 명 : <b>${esc(ec.signedByName || ec.customerName || '-')}</b> ${sigHtml}</div>
        ${ec.signedAt ? `<div style="font-size:8.5pt;color:#047857">전자서명 완료 : ${esc(ec.signedAt)}</div>` : ''}
      </div>
      <div class="party-box">
        <h5>[시공업자]</h5>
        <div>상 호 : 주식회사 라이프앤조이 (사업자번호 : 388-86-02921)</div>
        <div>주 소 : 경기도 하남시 덕풍동로 111-21, 10층 1001-1107호(덕풍동, 덕풍동 744 케이앤몰)</div>
        <div>연락처 : 1588-0883</div>
        <div class="seal-row">대표자 : <b>김 지 훈</b> <img src="${origin}/assets/econtract/lifenjoy-seal.png" alt="주식회사 라이프앤조이 법인인감" class="seal-img"></div>
      </div>
    </div>
  </div>

  <div class="sheet page-break">
    <div class="appendix-title">
      <div>첨부 1. 사업자등록증</div>
      <span>주식회사 라이프앤조이 (388-86-02921)</span>
    </div>
    <img src="${origin}/assets/econtract/biz-license.jpg" alt="주식회사 라이프앤조이 사업자등록증" class="appendix-img">
  </div>

  <div class="sheet page-break">
    <div class="appendix-title">
      <div>첨부 2. 법인 계좌개설확인서 (납부계좌)</div>
      <span>KB국민은행 421701-04-286350 · 주식회사 라이프앤조이</span>
    </div>
    <img src="${origin}/assets/econtract/bank-account.png" alt="주식회사 라이프앤조이 법인통장 계좌개설확인서" class="appendix-img">
  </div>
</body>
</html>`;

  const win = window.open('', '_blank');
  if (!win) {
    showToast('팝업이 차단되었습니다. 브라우저 팝업 허용 후 다시 눌러주세요.');
    return;
  }
  win.document.open();
  win.document.write(html);
  win.document.close();
  win.onload = () => {
    setTimeout(() => { try { win.print(); } catch {} }, 350);
  };
}

document.getElementById('cd-print-btn')?.addEventListener('click', () => {
  openOfficialContractPdfWindow(currentQuote?.econtract);
});

init();
