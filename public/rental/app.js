(() => {
  const $ = s => document.querySelector(s);
  const metaPixelId = $('meta[name="meta-pixel-id"]')?.content.trim();
  const trackedReceipts = new Set();
  const trackedConsultationReceipts = new Set();
  let metaInitialized = false;

  function trackConsultationSubmitSuccess(receipt, channel) {
    if (receipt?.success !== true ||
        receipt.alreadySubmitted || !Number.isSafeInteger(receipt.receiptId) ||
        receipt.receiptId <= 0 || trackedConsultationReceipts.has(receipt.receiptId)) return;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'consultation_submit_success',
      landing_type: 'window_rental',
      channel: channel || 'window_rental'
    });
    trackedConsultationReceipts.add(receipt.receiptId);
  }

  function trackStoredLead(receipt) {
    if (!/^\d+$/.test(metaPixelId) || receipt?.success !== true ||
        receipt.alreadySubmitted || !Number.isSafeInteger(receipt.receiptId) ||
        receipt.receiptId <= 0 || trackedReceipts.has(receipt.receiptId)) return;

    if (!window.fbq) {
      function fbq() {
        if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
        else fbq.queue.push(arguments);
      }
      fbq.queue = [];
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = '2.0';
      window.fbq = fbq;
      window._fbq = window._fbq || fbq;
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.appendChild(script);
    }
    if (!metaInitialized) {
      window.fbq('set', 'autoConfig', false, metaPixelId);
      window.fbq('init', metaPixelId);
      metaInitialized = true;
    }
    window.fbq('trackSingle', metaPixelId, 'Lead', {}, { eventID: `window-rental-lead-${receipt.receiptId}` });
    trackedReceipts.add(receipt.receiptId);
  }

  const dialog = $('#consult-dialog');
  const form = $('#consult-form');
  const result = $('#form-result');
  const submitError = $('#submit-error');
  const modeTag = $('#rental-mode-tag');
  const submitBtn = $('#submit-btn');
  const submitLabel = $('#submit-label');
  const defaultLabel = submitLabel.textContent;
  const resultDesc = $('#result-desc');
  const defaultDescription = resultDesc.textContent;
  const details = $('#form-result-details');

  // URL query & analytics tracking (persist within session)
  const urlParams = new URLSearchParams(window.location.search);
  const isPreviewMode = urlParams.get('preview') === '1';
  let storedAttr = {};
  try {
    storedAttr = JSON.parse(sessionStorage.getItem('kcc_window_rental_landing_attr') || '{}') || {};
  } catch {}

  const rawCh = urlParams.get('ch') || urlParams.get('link') || '';
  const rawPartner = urlParams.get('partner') || '';
  const rawUtmSource = urlParams.get('utm_source') || '';
  const rawUtmMedium = urlParams.get('utm_medium') || '';
  const rawUtmCampaign = urlParams.get('utm_campaign') || '';
  const hasExplicitQuery = Boolean(rawCh || rawPartner || rawUtmSource || rawUtmMedium || rawUtmCampaign);
  const currentCh = rawCh || (!hasExplicitQuery ? (storedAttr.ch || '') : '');
  const currentPartner = rawPartner || (!hasExplicitQuery ? (storedAttr.partner || '') : '');
  const currentUtmSource = rawUtmSource || (!hasExplicitQuery ? (storedAttr.utm_source || '') : '');
  const currentUtmMedium = rawUtmMedium || (!hasExplicitQuery ? (storedAttr.utm_medium || '') : '');
  const currentUtmCampaign = rawUtmCampaign || (!hasExplicitQuery ? (storedAttr.utm_campaign || '') : '');

  if (hasExplicitQuery) {
    try {
      sessionStorage.setItem('kcc_window_rental_landing_attr', JSON.stringify({
        ch: currentCh,
        partner: currentPartner,
        utm_source: currentUtmSource,
        utm_medium: currentUtmMedium,
        utm_campaign: currentUtmCampaign
      }));
    } catch {}
  }

  function detectLandingDevice() {
    try {
      const ua = navigator.userAgent || '';
      const isMobileUa = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|Tablet/i.test(ua);
      return (isMobileUa || window.innerWidth <= 760) ? '모바일' : 'PC';
    } catch {
      return 'PC';
    }
  }

  if (!isPreviewMode) {
    try {
      fetch('/api/landing/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event_type: 'page_view',
          product_name: 'KCC 홈씨씨 창호 렌탈',
          ch: currentCh || 'window_rental',
          partner: currentPartner,
          utm_source: currentUtmSource,
          utm_medium: currentUtmMedium,
          utm_campaign: currentUtmCampaign,
          device: detectLandingDevice()
        })
      }).catch(() => {});
    } catch {}
  }

  if (currentPartner || currentCh) {
    fetch(`/api/landing/info?ch=${encodeURIComponent(currentCh)}&partner=${encodeURIComponent(currentPartner)}`)
      .then(r => r.json())
      .then(data => {
        if (data?.partner?.name) {
          if (modeTag) modeTag.textContent = `${data.partner.name} 전용 접수 · 담당자가 순차적으로 연락드립니다.`;
        }
      }).catch(() => {});
  }

  function openConsult(type) {
    const sel = $('#consult-type');
    if (sel && type && submitError.hidden && !submitBtn.disabled) {
      sel.value = Array.from(sel.options).some(o => o.value === type) ? type : '창호 렌탈 월 납입금 상담';
    }
    form.hidden = false;
    result.hidden = true;
    dialog.showModal();
    document.body.classList.add('locked');
    if (submitError.hidden) dialog.scrollTop = 0;
    else submitBtn.scrollIntoView({ block: 'nearest' });
  }

  const mainCta = $('#ctaBtn');
  if (mainCta) {
    mainCta.addEventListener('click', () => openConsult('창호 렌탈 월 납입금 상담'));
    mainCta.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openConsult('창호 렌탈 월 납입금 상담');
      }
    });
  }

  document.querySelectorAll('[data-consult]').forEach(b =>
    b.addEventListener('click', () => openConsult(b.dataset.consult))
  );

  $('.close-dialog')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => document.body.classList.remove('locked'));
  dialog.addEventListener('click', e => {
    if (e.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
        dialog.close();
      }
    }
  });

  $('#customer-phone')?.addEventListener('input', e => {
    const n = e.target.value.replace(/\D/g, '').slice(0, 11);
    e.target.value = n.length > 7
      ? n.slice(0, 3) + '-' + n.slice(3, n.length - 4) + '-' + n.slice(-4)
      : n.length > 3 ? n.slice(0, 3) + '-' + n.slice(3) : n;
  });

  // The legacy API can return 201 and a temporary number even on a failed write.
  async function submitConsultation(payload) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch('/api/landing/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      if (!response.ok) return null;
      const receipt = await response.json();
      if (receipt?.success !== true || receipt.persisted !== true ||
          !Number.isSafeInteger(receipt.receiptId) || receipt.receiptId <= 0) return null;
      return receipt;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  const customerName = $('#customer-name');
  customerName.addEventListener('input', () => customerName.setCustomValidity(''));

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (submitBtn.disabled || form.hidden) return;
    customerName.setCustomValidity(customerName.value.trim().length < 2
      ? '성함을 두 글자 이상 입력해 주세요.' : '');
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const consultType = String(data.get('type') || '창호 렌탈 월 납입금 상담').trim();
    const payload = {
      name: String(data.get('name') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      region: String(data.get('region') || '').trim(),
      product: '창호',
      scope: `[KCC 홈씨씨 창호 렌탈] ${consultType}`,
      purpose: 'cost',
      ch: currentCh || 'window_rental',
      partner: currentPartner,
      utm_source: currentUtmSource,
      utm_medium: currentUtmMedium,
      utm_campaign: currentUtmCampaign
    };

    submitError.hidden = true;
    submitError.textContent = '';
    result.hidden = true;
    details.replaceChildren();
    submitBtn.disabled = true;
    submitLabel.textContent = '상담 접수 처리 중...';
    const fields = form.querySelectorAll('input, select');
    fields.forEach(field => { field.disabled = true; });
    try {
      const resData = await submitConsultation(payload);
      if (!resData) {
        modeTag.hidden = true;
        submitError.textContent = '접수 여부를 확인하지 못했습니다.\n잠시 후 아래 버튼으로 다시 시도해 주세요.';
        submitError.hidden = false;
        if (dialog.open) submitBtn.scrollIntoView({ block: 'nearest' });
        return;
      }

      modeTag.hidden = false;
      resultDesc.textContent = resData.message || defaultDescription;
      const rows = [
        ['접수 번호', `No. ${resData.receiptId}`],
        ['상담 내용', consultType],
        ['이름', resData.customerName || payload.name],
        ['연락처', resData.phone || payload.phone],
        ['설치 지역', payload.region]
      ];
      rows.forEach(([label, value]) => {
        const dt = document.createElement('dt');
        dt.textContent = label;
        const dd = document.createElement('dd');
        dd.textContent = value;
        details.append(dt, dd);
      });
      form.hidden = true;
      result.hidden = false;
      dialog.scrollTop = 0;
      if (dialog.open) details.scrollIntoView({ block: 'nearest' });
      if (!isPreviewMode) {
        try { trackStoredLead(resData); } catch (error) { console.warn('Meta Lead tracking failed', error); }
        try { trackConsultationSubmitSuccess(resData, currentCh); } catch (error) { console.warn('GTM consultation_submit_success tracking failed', error); }
      }
    } finally {
      fields.forEach(field => { field.disabled = false; });
      submitBtn.disabled = false;
      submitLabel.textContent = submitError.hidden ? defaultLabel : '다시 시도하기';
    }
  });

  $('#form-edit')?.addEventListener('click', () => {
    form.hidden = false;
    result.hidden = true;
    $('#customer-name')?.focus();
  });

  const privacy = $('#privacy-dialog');
  $('#privacy-open')?.addEventListener('click', () => {
    privacy.showModal();
    document.body.classList.add('locked');
  });
  privacy?.querySelectorAll('.close-privacy').forEach(b =>
    b.addEventListener('click', () => privacy.close())
  );
  privacy?.addEventListener('close', () => document.body.classList.remove('locked'));
})();
