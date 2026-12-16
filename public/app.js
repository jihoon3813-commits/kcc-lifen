const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>[...el.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={users:'M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87M12 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',message:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM8 9h8M8 13h5',file:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5',contract:'M9 3H5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-4M9 2h6v4H9zM8 12l2 2 5-5M8 18h8',box:'M12 3 3 8l9 5 9-5-9-5zM3 8v10l9 5 9-5V8M12 13v10M7 5.8l9 5',building:'M3 21h18M5 21V3h14v18M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3',chart:'M3 3v18h18M7 14v3M12 9v8M17 5v12',settings:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M9 3l-1 2-2 1-2-1-2 4 2 2v2l-2 2 2 4 2-1 2 1 1 2h5l1-2 2-1 2 1 2-4-2-2v-2l2-2-2-4-2 1-2-1-1-2z',search:'m21 21-5-5M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0',plus:'M12 5v14M5 12h14',chevron:'m9 5 7 7-7 7',down:'m6 9 6 6 6-6',calendar:'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2',clock:'M12 8v4l3 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',bell:'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4',download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',upload:'M12 16V4m-5 5 5-5 5 5M4 16v5h16v-5',filter:'M4 5h16M7 12h10M10 19h4',refresh:'M20 7V3l-3 3a8 8 0 1 0 3 10M20 3h-5',pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',link:'m10 13 4-4M8 16l-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0M16 8l2-2a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0',external:'M15 3h6v6M10 14 21 3M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5',check:'m5 12 4 4L19 6',close:'M6 6l12 12M18 6 6 18',send:'m22 2-7 20-4-9-9-4 20-7zM22 2 11 13',history:'M3 11a9 9 0 1 1 2.6 6.4M3 4v7h7M12 7v5l3 2',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',phone:'M5 3h4l2 5-3 2a14 14 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2',copy:'M8 8h12v13H8zM16 8V3H3v13h5',shield:'m12 2 9 4v6c0 6-9 10-9 10S3 18 3 12V6l9-4zM8 12l3 3 5-6',credit:'M3 5h18v14H3zM3 9h18M7 15h3',home:'m3 10 9-8 9 8M5 8v13h14V8M10 21v-7h4v7',window:'M3 3h18v18H3zM12 3v18M3 12h18M9 9v6M15 9v6',leaf:'M20 3C8 1 2 8 6 15s16 4 14-12ZM4 21 16 9',kitchen:'M2 11h20v10H2zM10 11v10M2 15h8M14 15h4M4 3v8M4 3h5v4M13 4h7v4h-7z',bath:'M3 12h18v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-4zM5 12V5a3 3 0 0 1 6 0M5 20v2M19 20v2M9 5h4',arrow:'M4 12h16m-6-6 6 6-6 6',more:'M5 12h.01M12 12h.01M19 12h.01',info:'M12 11v6M12 7h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',edit:'m16 3 5 5-12 12-6 1 1-6L16 3zM13 6l5 5',trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7',menu:'M4 6h16M4 12h16M4 18h16',grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z'};
const icon=(name,extra='')=>`<svg class="icon ${extra}" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]||paths.file}"/></svg>`;
const parseNum=v=>Number(String(v??'').replace(/[^\d.-]/g,''))||0;
const num=n=>parseNum(n).toLocaleString('ko-KR'), won=n=>num(n)+'원';
function formatMoneyInput(el){const sel=el.selectionStart??el.value.length,digitsAfter=el.value.slice(sel).replace(/\D/g,'').length,raw=el.value.replace(/\D/g,''),formatted=raw?Number(raw).toLocaleString('ko-KR'):'';el.value=formatted;if(document.activeElement===el){let pos=formatted.length,rem=digitsAfter;while(pos>0&&rem>0){pos--;if(/\d/.test(formatted[pos]))rem--}if(pos>0&&formatted[pos-1]===',')pos--;try{el.setSelectionRange(pos,pos)}catch{}}}
function formatShortKstClient(isoStr) {
  if (!isoStr) return '';
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return String(isoStr);
  const kst = new Date(d.getTime() + 9 * 60 * 60 * 1000);
  const mm = String(kst.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(kst.getUTCDate()).padStart(2, '0');
  const hh = String(kst.getUTCHours()).padStart(2, '0');
  const mi = String(kst.getUTCMinutes()).padStart(2, '0');
  return `${mm}.${dd} ${hh}:${mi}`;
}
const now=()=>formatShortKstClient(new Date().toISOString());
const DEFAULT_STAGES = [
  { id: 1, name: '신규접수', color: 'blue', sort_order: 1 },
  { id: 2, name: '상담중', color: 'purple', sort_order: 2 },
  { id: 3, name: '가견적요청', color: 'orange', sort_order: 3 },
  { id: 4, name: '가견적 생성함', color: 'green', sort_order: 4 },
  { id: 5, name: '견적안내', color: 'blue', sort_order: 5 },
  { id: 6, name: '실측예정', color: 'green', sort_order: 6 },
  { id: 7, name: '최종견적', color: 'purple', sort_order: 7 },
  { id: 8, name: '최종견적 생성함', color: 'green', sort_order: 8 },
  { id: 9, name: '전자계약 발송', color: 'orange', sort_order: 9 },
  { id: 10, name: '계약진행', color: 'green', sort_order: 10 },
  { id: 11, name: '시공예정', color: 'blue', sort_order: 11 },
  { id: 12, name: '시공완료', color: 'gray', sort_order: 12 },
  { id: 13, name: '보류', color: 'gray', sort_order: 13 },
  { id: 14, name: '견적링크 등록', color: 'green', sort_order: 14 }
];

const DEFAULT_CONTRACT_STATUSES = [
  { id: 1, name: '계약체결', color: 'blue', sort_order: 1 },
  { id: 2, name: '미수납', color: 'orange', sort_order: 2 },
  { id: 3, name: '약정대기', color: 'orange', sort_order: 3 },
  { id: 4, name: '선금완료', color: 'blue', sort_order: 4 },
  { id: 5, name: '잔금대기', color: 'orange', sort_order: 5 },
  { id: 6, name: '수납완료', color: 'green', sort_order: 6 },
  { id: 7, name: '초기납입완료', color: 'green', sort_order: 7 },
  { id: 8, name: '정산완료', color: 'green', sort_order: 8 },
  { id: 9, name: '계약보류', color: 'gray', sort_order: 9 },
  { id: 10, name: '계약취소', color: 'red', sort_order: 10 }
];

const BADGE_COLOR_OPTIONS = [
  ['blue', '파랑', '#2e5fb8'],
  ['orange', '주황', '#b35c00'],
  ['green', '초록', '#1f6e58'],
  ['purple', '보라', '#6247aa'],
  ['red', '빨강', '#c92a2a'],
  ['gray', '회색', '#5c6b82'],
  ['dark', '진회색', '#1e293b']
];

const ALL_MENU_KEYS = ['customers', 'inquiries', 'quotes', 'greenQuotes', 'contracts', 'econtracts', 'products', 'partners', 'stats', 'settings'];
const MENU_META = {
  customers: { label: '고객관리', icon: 'users', desc: '고객 상담·진행구분·일정 통합 관리' },
  inquiries: { label: '문의관리', icon: 'message', desc: '010-2666-0883 문자 문의 수신·답장 및 고객 대화 관리' },
  quotes: { label: '견적관리', icon: 'file', desc: '원본 견적 분석 및 모바일 견적 발행' },
  greenQuotes: { label: '견적관리(그린홈)', icon: 'file', desc: '그린홈 60 프로그램 전용 견적 및 모바일 견적서 발행' },
  contracts: { label: '계약관리', icon: 'contract', desc: '현금·카드·렌탈 계약 및 수납 상태 관리' },
  econtracts: { label: '전자계약 관리', icon: 'edit', desc: '시공 전자계약서 양식 관리 및 서명 내역 확인' },
  payments: { label: '카드결제', icon: 'credit', desc: '카드 결제링크 발송·자동 수납확인·취소 관리' },
  products: { label: '상품관리', icon: 'box', desc: '상품별 랜딩페이지 및 파트너 전용 링크' },
  partners: { label: '파트너관리', icon: 'building', desc: '영업파트너 조직 및 귀속 성과 관리' },
  stats: { label: '통계관리', icon: 'chart', desc: '유입·전환율 및 채널별 성과 분석' },
  settings: { label: '설정', icon: 'settings', desc: '라벨·계약상태·양식·사용자 권한 설정' }
};
const ROLE_CODE_LABELS = {
  hq_admin: '최고관리자',
  consultant: '관리자',
  estimator: '견적 담당자',
  accountant: '회계·정산',
  partner: '파트너 관리자'
};

function normalizeRoleCodeClient(roleInput) {
  const map = {
    hq_admin: 'hq_admin', '최고관리자': 'hq_admin', '운영관리자': 'hq_admin', '본사 관리자': 'hq_admin',
    consultant: 'consultant', '관리자': 'consultant', '상담사': 'consultant',
    estimator: 'estimator', '견적 담당자': 'estimator',
    accountant: 'accountant', '회계·정산': 'accountant', '회계 담당자': 'accountant',
    partner: 'partner', '파트너 관리자': 'partner', '영업파트너': 'partner'
  };
  return map[String(roleInput || '').trim()] || 'consultant';
}

function getDefaultMenusByRole(roleInput) {
  const r = normalizeRoleCodeClient(roleInput);
  if (r === 'hq_admin') return [...ALL_MENU_KEYS];
  if (r === 'accountant') return ['customers', 'contracts', 'econtracts', 'stats'];
  if (r === 'partner') return ['customers', 'products', 'stats'];
  return ['customers', 'quotes', 'greenQuotes', 'contracts', 'econtracts', 'products'];
}

function normalizeUserRecord(raw, idx = 0) {
  if (!raw) return { id: idx + 1, username: 'admin', name: '김지훈', role: 'hq_admin', role_label: '최고관리자', org: '라이프앤조이', allowed_menus: [...ALL_MENU_KEYS], active: true };
  const roleCode = normalizeRoleCodeClient(raw.role);
  const fallbackUsernames = ['admin', 'youngjin', 'jeongyeon', 'jihee', 'partner_hanbit', 'partner_rium'];
  const username = raw.username || fallbackUsernames[idx] || ('user' + (raw.id || idx + 1));
  let menusArr = raw.allowed_menus;
  if (typeof menusArr === 'string') {
    try { menusArr = JSON.parse(menusArr); } catch { menusArr = menusArr.split(',').map(s => s.trim()); }
  }
  let validMenus = Array.isArray(menusArr) ? menusArr.filter(k => ALL_MENU_KEYS.includes(k)) : [];
  if (!validMenus.length) {
    validMenus = getDefaultMenusByRole(roleCode);
  }
  if ((validMenus.includes('quotes') || roleCode === 'hq_admin' || username === 'admin') && !validMenus.includes('greenQuotes')) {
    const qIdx = validMenus.indexOf('quotes');
    if (qIdx >= 0) validMenus.splice(qIdx + 1, 0, 'greenQuotes');
    else validMenus.push('greenQuotes');
  }

  const orgId = raw.org_id || raw.orgId;
  const hasSubPartners = Boolean(
    raw.has_sub_partners ||
    Number(raw.sub_partner_count || 0) > 0 ||
    (Array.isArray(window?.db?.partners) && window.db.partners.some(p => (p.parentId === orgId || p.parent_id === orgId) && p.orgId !== orgId))
  );

  // If role is partner: show partners menu only if they have sub-partners
  if (roleCode === 'partner') {
    if (hasSubPartners) {
      if (!validMenus.includes('partners')) validMenus.push('partners');
    } else {
      validMenus = validMenus.filter(k => k !== 'partners');
    }
  }

  const finalMenus = ALL_MENU_KEYS.filter(k =>
    validMenus.includes(k) ||
    (username === 'admin' && k === 'settings') ||
    ((roleCode === 'hq_admin' || username === 'admin') && k === 'inquiries')
  );
  return {
    id: raw.id ?? (idx + 1),
    username,
    name: raw.name || username,
    phone: raw.phone || '',
    email: raw.email || '',
    org: raw.org || raw.org_name || '라이프앤조이',
    org_id: orgId || 1,
    org_type: raw.org_type || (roleCode === 'partner' ? 'partner' : 'hq'),
    parent_id: raw.parent_id || null,
    level: raw.level || 1,
    sub_partner_count: raw.sub_partner_count || 0,
    has_sub_partners: hasSubPartners,
    role: roleCode,
    role_label: (raw.role_label && raw.role_label !== '상담사') ? raw.role_label : (ROLE_CODE_LABELS[roleCode] || '관리자'),
    allowed_menus: finalMenus,
    notify_prefs: parseNotifyPrefsClient(raw.notify_prefs ?? raw.notifyPrefs, roleCode),
    active: raw.active !== false && raw.active !== 0
  };
}

function parseNotifyPrefsClient(raw, roleCode = '') {
  const empty = {
    newCustomer: { sms: false, kakao: false },
    newQuote: { sms: false, kakao: false },
    roughQuoteRequest: { sms: false, discord: false },
    finalQuoteRequest: { sms: false, discord: false }
  };
  if (roleCode === 'partner') return empty;
  let obj = raw;
  if (typeof obj === 'string') {
    try { obj = JSON.parse(obj); } catch { obj = null; }
  }
  if (!obj || typeof obj !== 'object') return empty;
  return {
    newCustomer: {
      sms: Boolean(obj.newCustomer?.sms),
      kakao: Boolean(obj.newCustomer?.kakao)
    },
    newQuote: {
      sms: Boolean(obj.newQuote?.sms),
      kakao: Boolean(obj.newQuote?.kakao)
    },
    roughQuoteRequest: {
      sms: Boolean(obj.roughQuoteRequest?.sms),
      discord: Boolean(obj.roughQuoteRequest?.discord)
    },
    finalQuoteRequest: {
      sms: Boolean(obj.finalQuoteRequest?.sms),
      discord: Boolean(obj.finalQuoteRequest?.discord)
    }
  };
}

function getUserAllowedMenuKeys(u) {
  if (!u) return [...ALL_MENU_KEYS];
  const norm = normalizeUserRecord(u);
  return norm.allowed_menus;
}

// 전화번호 자동 하이픈 포맷팅 함수 (파트너 등록 및 전체 입력 폼 공용)
function formatPhoneNumber(val) {
  if (!val) return '';
  const num = String(val).replace(/\D/g, '');
  if (!num) return '';
  // 서울(02) 지역번호
  if (num.startsWith('02')) {
    if (num.length <= 2) return num;
    if (num.length <= 5) return `${num.slice(0, 2)}-${num.slice(2)}`;
    if (num.length <= 9) return `${num.slice(0, 2)}-${num.slice(2, 5)}-${num.slice(5)}`;
    return `${num.slice(0, 2)}-${num.slice(2, 6)}-${num.slice(6, 10)}`;
  }
  // 전국 대표번호 (1588, 1544, 1688 등 8자리)
  if (num.startsWith('15') || num.startsWith('16') || num.startsWith('18')) {
    if (num.length <= 4) return num;
    return `${num.slice(0, 4)}-${num.slice(4, 8)}`;
  }
  // 휴대폰(010, 011...) 및 일반 지역번호(031, 051...)
  if (num.length <= 3) return num;
  if (num.length <= 6) return `${num.slice(0, 3)}-${num.slice(3)}`;
  if (num.length <= 10) return `${num.slice(0, 3)}-${num.slice(3, 6)}-${num.slice(6)}`;
  return `${num.slice(0, 3)}-${num.slice(3, 7)}-${num.slice(7, 11)}`;
}

const STANDARD_FIELD_LABELS = {
  date: '날짜',
  name: '성명',
  signature: '서명',
  birthDate: '생년월일',
  phone: '연락처'
};

const DEFAULT_FIELD_TEMPLATES = {
  date: { key: 'date', label: '날짜', x: 58.0, y: 78.5, w: 32.0, h: 3.6, fontSize: 14, color: '#1a202c', align: 'center', format: 'YYYY년 MM월 DD일', enabled: true },
  name: { key: 'name', label: '성명', x: 62.0, y: 83.2, w: 16.0, h: 3.6, fontSize: 15, color: '#1a202c', align: 'center', fontWeight: 'bold', enabled: true },
  signature: { key: 'signature', label: '서명', x: 78.5, y: 81.2, w: 16.0, h: 6.8, color: '#1a202c', enabled: true },
  birthDate: { key: 'birthDate', label: '생년월일', x: 18.0, y: 83.2, w: 28.0, h: 3.6, fontSize: 14, color: '#1a202c', align: 'center', format: 'YYYY-MM-DD', enabled: true },
  phone: { key: 'phone', label: '연락처', x: 18.0, y: 87.5, w: 28.0, h: 3.6, fontSize: 14, color: '#1a202c', align: 'center', enabled: true }
};

function getSafeFieldLabel(key, f) {
  if (f && typeof f.label === 'string' && f.label.trim() && !f.label.includes('?')) {
    return f.label.trim();
  }
  return STANDARD_FIELD_LABELS[key] || key;
}

// 다중 페이지 필드 인스턴스 배열 정규화 함수
function normalizeFormFields(rawConfig) {
  if (Array.isArray(rawConfig)) {
    return rawConfig.map((it, idx) => {
      const key = ['date', 'name', 'signature', 'birthDate', 'phone'].includes(it.key) ? it.key : 'name';
      const label = STANDARD_FIELD_LABELS[key] || '성명';
      const page = Math.max(1, parseInt(it.page, 10) || 1);
      return {
        id: it.id || `f_${key}_p${page}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
        key,
        label,
        page,
        x: typeof it.x === 'number' ? it.x : 50.0,
        y: typeof it.y === 'number' ? it.y : 80.0,
        w: typeof it.w === 'number' ? it.w : (key === 'signature' ? 16.0 : 20.0),
        h: typeof it.h === 'number' ? it.h : (key === 'signature' ? 6.8 : 3.6),
        fontSize: parseInt(it.fontSize, 10) || (key === 'name' ? 15 : 14),
        fontWeight: it.fontWeight || (key === 'name' ? 'bold' : 'normal'),
        color: it.color || '#1a202c',
        align: it.align || 'center',
        format: (key === 'date' && (!it.format || it.format.includes('?')))
          ? 'YYYY년 MM월 DD일'
          : (it.format || (key === 'birthDate' ? 'YYYY-MM-DD' : undefined)),
        enabled: it.enabled !== false
      };
    });
  }

  // 레거시 맵 객체 { date: {...}, name: {...}, ... } 지원
  const list = [];
  const cfg = (rawConfig && typeof rawConfig === 'object') ? rawConfig : DEFAULT_FIELD_TEMPLATES;
  for (const k of ['date', 'name', 'signature', 'birthDate', 'phone']) {
    const item = cfg[k] || DEFAULT_FIELD_TEMPLATES[k];
    const page = Math.max(1, parseInt(item.page, 10) || 1);
    list.push({
      id: `f_${k}_p${page}_${Math.random().toString(36).slice(2, 6)}`,
      key: k,
      label: STANDARD_FIELD_LABELS[k] || k,
      page,
      x: typeof item.x === 'number' ? item.x : DEFAULT_FIELD_TEMPLATES[k].x,
      y: typeof item.y === 'number' ? item.y : DEFAULT_FIELD_TEMPLATES[k].y,
      w: typeof item.w === 'number' ? item.w : DEFAULT_FIELD_TEMPLATES[k].w,
      h: typeof item.h === 'number' ? item.h : DEFAULT_FIELD_TEMPLATES[k].h,
      fontSize: parseInt(item.fontSize, 10) || DEFAULT_FIELD_TEMPLATES[k].fontSize,
      fontWeight: item.fontWeight || DEFAULT_FIELD_TEMPLATES[k].fontWeight || 'normal',
      color: item.color || '#1a202c',
      align: item.align || 'center',
      format: (k === 'date' && (!item.format || item.format.includes('?')))
        ? 'YYYY년 MM월 DD일'
        : (item.format || DEFAULT_FIELD_TEMPLATES[k].format),
      enabled: item.enabled !== false
    });
  }
  return list;
}

const DEFAULT_FORM_FIELDS = normalizeFormFields(DEFAULT_FIELD_TEMPLATES);

const DEFAULT_RENTAL_PRIVACY_CONTENT = `[필수] 렌탈 개인정보 수집·이용 및 제공 동의서 (KCC홈씨씨)

1. 수집 및 이용 목적
- KCC 홈씨씨 창호·인테리어 렌탈 서비스 신청 접수, 적격 확인, 본인 확인
- 렌탈 계약 체결 및 유지 관리, 월 렌탈료 정산 및 청구
- 시공 현장 실측, 일정 조율 및 사후 품질보증(A/S) 제공

2. 수집하는 개인정보 항목
- 기본 식별정보: 고객 성명, 연락처(휴대전화번호), 생년월일, 시공 주소
- 계약 및 서명정보: 모바일 전자서명 이미지, 신청일자, 선택 렌탈 조건

3. 보유 및 이용 기간
- 렌탈 계약 성립 시: 상법 및 전자상거래법 등 관계 법령에 따른 5년간 보존 후 파기
- 미체결 또는 취소 시: 처리 완료일로부터 즉시 안전하게 영구 파기

4. 동의 거부 권리 및 불이익
- 귀하는 상기 개인정보 수집 및 이용에 대한 동의를 거부할 권리가 있습니다. 단, 필수 정보 수집에 동의하지 않으실 경우 렌탈 신청 및 계약 체결이 불가능합니다.`;

const STORAGE_KEY = 'homecc_crm_v3_prod_v1';
const PRESERVED_RENTAL_FORM_FIELDS = [
  {"id":"f_date_p1_ie2q","key":"date","label":"날짜","page":1,"x":16.9,"y":90.1,"w":18.5,"h":2.3,"fontSize":14,"fontWeight":"normal","color":"#1a202c","align":"center","format":"YYYY년 MM월 DD일","enabled":true},
  {"id":"f_name_p1_mxle","key":"name","label":"성명","page":1,"x":46.4,"y":90.3,"w":13.6,"h":1.7,"fontSize":15,"fontWeight":"bold","color":"#1a202c","align":"center","enabled":true},
  {"id":"f_signature_p1_4ury","key":"signature","label":"서명","page":1,"x":56.6,"y":89.9,"w":14.5,"h":2.7,"fontSize":14,"fontWeight":"normal","color":"#1a202c","align":"center","enabled":true},
  {"id":"f_birthDate_p1_ax34","key":"birthDate","label":"생년월일","page":1,"x":75.1,"y":90,"w":16.4,"h":2.5,"fontSize":14,"fontWeight":"normal","color":"#1a202c","align":"center","format":"YYYY-MM-DD","enabled":true},
  {"id":"f_phone_p1_kxkh","key":"phone","label":"연락처","page":1,"x":46.2,"y":92.3,"w":20.7,"h":2.1,"fontSize":14,"fontWeight":"normal","color":"#1a202c","align":"center","enabled":true},
  {"id":"f_name_p2_mwd9gsl8_m6d","key":"name","label":"성명","page":2,"x":62,"y":83.2,"w":16,"h":3.6,"fontSize":15,"fontWeight":"bold","color":"#1a202c","align":"center","enabled":true},
  {"id":"f_signature_p2_mwd9gtkp_cd4","key":"signature","label":"서명","page":2,"x":78.5,"y":81.2,"w":16,"h":6.8,"fontSize":14,"fontWeight":"normal","color":"#1a202c","align":"center","enabled":true},
  {"id":"f_name_p3_mwd9h1yq_v6u","key":"name","label":"성명","page":3,"x":62,"y":83.2,"w":16,"h":3.6,"fontSize":15,"fontWeight":"bold","color":"#1a202c","align":"center","enabled":true},
  {"id":"f_signature_p3_mwd9h2qx_bb8","key":"signature","label":"서명","page":3,"x":78.5,"y":81.2,"w":16,"h":6.8,"fontSize":14,"fontWeight":"normal","color":"#1a202c","align":"center","enabled":true},
  {"id":"f_date_p3_mwd9h3r9_z2i","key":"date","label":"날짜","page":3,"x":58,"y":78.5,"w":32,"h":3.6,"fontSize":14,"fontWeight":"normal","color":"#1a202c","align":"center","format":"YYYY년 MM월 DD일","enabled":true}
];

const DEFAULT_LANDING_LINKS = [];

const initial=()=>({customers:[],partners:[],users:[{id:1,username:'admin',name:'김지훈',phone:'010-1111-2222',role:'hq_admin',org:'라이프앤조이',email:'admin@example.com',allowed_menus:[...ALL_MENU_KEYS],active:true}],labels:[{name:'일반',color:'#7194dd'},{name:'긴급',color:'#e88485'},{name:'체크',color:'#c39b56'},{name:'완료',color:'#74b6a1'}],stages:DEFAULT_STAGES.map(x=>({...x})),contractStatuses:DEFAULT_CONTRACT_STATUSES.map(x=>({...x})),notes:{},history:{},quotes:[],applications:[],contracts:[],products:[{id:1,name:'KCC 홈씨씨 창호',code:'PROD_WINDOW',category:'창호',desc:'우리 집에 맞는 창호 교체, 상담부터 시공까지.',url:'/landing/',icon:'window',color:'#edf3f9',views:0,active:true},{id:2,name:'KCC 홈씨씨 키친',code:'PROD_KITCHEN',category:'주방',desc:'생활의 중심이 되는 주방, 맞춤 리모델링 상담.',url:'',icon:'kitchen',color:'#f4f1ec',views:0,active:true},{id:3,name:'KCC 홈씨씨 욕실',code:'PROD_BATH',category:'욕실',desc:'매일의 편안함을 만드는 욕실 리모델링.',url:'',icon:'bath',color:'#edf4f1',views:0,active:false},{id:4,name:'KCC 홈씨씨 그린리모델링',code:'PROD_GREEN',category:'그린리모델링',desc:'정부 이자지원 창호 교체, 조건 확인부터 상담까지.',url:'/green',icon:'leaf',color:'#e6f2ec',views:0,active:true},{id:5,name:'그린리모델링_bba',code:'PROD_GREEN_BBA',category:'그린리모델링',desc:'창호는 새롭게, 이자 부담은 가볍게 · 그린리모델링 이자지원 상세 상담.',url:'/green-bba',icon:'leaf',color:'#e6f2ec',views:0,active:true},{id:6,name:'KCC 홈씨씨 창호 렌탈',code:'PROD_WINDOW_RENTAL',category:'창호',desc:'초기 계약금 0원, 최대 60개월 분납 · 1일 거주 시공 KCC 홈씨씨 창호 렌탈 상세 상담.',url:'/rental',icon:'window',color:'#edf3f9',views:0,active:true}],
landingLinks:[],analytics:null,
forms:[{id:'rental_privacy',name:'(렌탈) 개인정보 동의서',version:7,pdfPath:'/uploads/forms/form_1794469868135_ctjfux.pdf',fileName:'BSON_제휴영업팀 신용정보동의서_에디터용.pdf',text:DEFAULT_RENTAL_PRIVACY_CONTENT,fieldsConfig:JSON.parse(JSON.stringify(PRESERVED_RENTAL_FORM_FIELDS))}]});
try{localStorage.removeItem('homecc_crm_v3_demo')}catch{}
let db;try{db=JSON.parse(localStorage.getItem(STORAGE_KEY))||initial()}catch{db=initial()}
if(Array.isArray(db.forms)){
  db.forms=db.forms.filter(f=>f.name.includes('렌탈')||f.id==='rental_privacy');
  if(!db.forms.length){
    db.forms=[{id:'rental_privacy',name:'(렌탈) 개인정보 동의서',version:7,pdfPath:'/uploads/forms/form_1794469868135_ctjfux.pdf',fileName:'BSON_제휴영업팀 신용정보동의서_에디터용.pdf',text:DEFAULT_RENTAL_PRIVACY_CONTENT,fieldsConfig:JSON.parse(JSON.stringify(PRESERVED_RENTAL_FORM_FIELDS))}];
  } else {
    // 저장된 양식의 fieldsConfig 정규화 (다중 페이지 지원)
    db.forms.forEach(f => {
      if (f.id === 'rental_privacy' && !f.pdfPath) {
        f.pdfPath = '/uploads/forms/form_1794469868135_ctjfux.pdf';
        f.fileName = f.fileName || 'BSON_제휴영업팀 신용정보동의서_에디터용.pdf';
      }
      f.fieldsConfig = normalizeFormFields(f.fieldsConfig);
    });
  }
}
if (!Array.isArray(db.stages) || !db.stages.length || typeof db.stages[0] !== 'object') {
  db.stages = DEFAULT_STAGES.map(x => ({ ...x }));
}
if (!Array.isArray(db.contractStatuses) || !db.contractStatuses.length) {
  db.contractStatuses = DEFAULT_CONTRACT_STATUSES.map(x => ({ ...x }));
}
if (!Array.isArray(db.landingLinks)) {
  db.landingLinks = [];
}

const AD_CHANNEL_PRESETS = [
  '네이버 검색광고',
  '네이버 브랜드검색',
  '네이버 블로그·카페',
  '당근마켓',
  '인스타그램',
  '카카오 광고',
  '페이스북(메타)',
  '유튜브',
  '구글 검색/GDN',
  '현수막·전단 QR',
  '파트너 전용링크'
];
const AD_MEDIUM_OPTIONS = [
  '검색광고',
  '배너·피드',
  '릴스·숏폼',
  '지역타겟 광고',
  '콘텐츠·리뷰',
  '오프라인·QR',
  '파트너추천',
  '기타'
];
function channelTone(ch) {
  const s = String(ch || '').trim();
  if (!s) return 'ch-default';
  if (s.includes('네이버')) return 'ch-naver';
  if (s.includes('당근')) return 'ch-daangn';
  if (s.includes('카카오')) return 'ch-kakao';
  if (s.includes('인스타') || s.includes('페이스북') || s.includes('메타')) return 'ch-social';
  if (s.includes('유튜브') || s.includes('구글')) return 'ch-video';
  if (s.includes('파트너') || s.includes('소개')) return 'ch-partner';
  if (s.includes('현수막') || s.includes('전단') || s.includes('QR') || s.includes('오프라인')) return 'ch-qr';
  return 'ch-default';
}
function findCustomerLandingLink(c) {
  if (!c) return null;
  const links = Array.isArray(db.landingLinks) ? db.landingLinks : [];
  if (!links.length) return null;
  if (c.landingLinkId) {
    const byId = links.find(ll => Number(ll.id || ll.linkId) === Number(c.landingLinkId));
    if (byId) return byId;
  }
  const codeCandidates = [c.landingLinkCode, c.source, c.adChannel]
    .map(v => String(v || '').trim())
    .filter(Boolean);
  if (!codeCandidates.length) return null;
  return links.find(ll => ll.code && codeCandidates.includes(String(ll.code).trim())) || null;
}
function getCustomerChannel(c) {
  if (!c) return '직접등록';
  const ll = findCustomerLandingLink(c);
  const rawAd = String(c.adChannel || '').trim();
  if (
    ll &&
    ll.channel &&
    (!rawAd ||
      rawAd === ll.code ||
      rawAd === '랜딩페이지' ||
      rawAd === '기본 랜딩(직접유입)' ||
      rawAd === '기본 랜딩(미분류)')
  ) {
    return ll.channel;
  }
  const raw = String(c.adChannel || c.source || '직접등록').trim();
  if (raw === '랜딩페이지') return '기본 랜딩(미분류)';
  if (ll && ll.channel && raw === ll.code) return ll.channel;
  return raw;
}
function buildTrackingUrl(link, origin = window.location.origin) {
  if (!link) return '';
  const rawBase = String(link.targetUrl || '/').trim();
  const base = (!rawBase || rawBase === '/landing' || rawBase === '/landing/') ? '/' : rawBase;
  try {
    const u = new URL(base, origin);
    if (link.code) u.searchParams.set('ch', link.code);
    return u.href;
  } catch {
    const sep = base.includes('?') ? '&' : '?';
    return origin + (base.startsWith('/') ? base : '/' + base) + (link.code ? `${sep}ch=${encodeURIComponent(link.code)}` : '');
  }
}

const urlParams = new URLSearchParams(window.location.search);
const switchUserParam = urlParams.get('switch_user') || urlParams.get('as_user');
if (switchUserParam) {
  try {
    sessionStorage.setItem('kcc_isolated', '1');
    sessionStorage.setItem('kcc_active_username', switchUserParam);
    sessionStorage.removeItem('kcc_auth_token');
  } catch {}
}

const isSessionIsolated = (function() {
  try { return sessionStorage.getItem('kcc_isolated') === '1'; } catch { return false; }
})();

let authToken = (function() {
  try {
    return sessionStorage.getItem('kcc_auth_token') || (!isSessionIsolated ? localStorage.getItem('kcc_auth_token') : '') || '';
  } catch { return ''; }
})();

let activeUsername = (function() {
  try {
    return sessionStorage.getItem('kcc_active_username') || (!isSessionIsolated ? localStorage.getItem('kcc_active_username') : '') || 'admin';
  } catch { return 'admin'; }
})();

let userRoster = (db.users || []).map((u, i) => normalizeUserRecord(u, i));
if (!userRoster.some(u => u.username === activeUsername && u.active !== false)) {
  if (!isSessionIsolated) {
    activeUsername = userRoster[0]?.username || 'admin';
    authToken = '';
    try {
      localStorage.setItem('kcc_active_username', activeUsername);
      localStorage.removeItem('kcc_auth_token');
    } catch {}
  }
}
let previewViewMode = 'quote';
let previewDeviceWidth = 'mobile';
let previewQuoteType = '가견적';
let previewQuoteId = null;
let activeDraftPreview = null;
let sendState = null;
let mobileNavOpen = false;

function getRosterUsers() {
  const merged = new Map();
  for (const u of (userRoster || [])) {
    const norm = normalizeUserRecord(u);
    merged.set(norm.username, norm);
  }
  for (const u of (db.users || [])) {
    const norm = normalizeUserRecord(u);
    merged.set(norm.username, norm);
  }
  return [...merged.values()].filter(u => u.active);
}

function getActiveUser() {
  const roster = getRosterUsers();
  const found = roster.find(u => u.username === activeUsername);
  if (found) return found;
  if (typeof role !== 'undefined' && role === '파트너 관리자') {
    const pUser = roster.find(u => isPartnerUser(u));
    if (pUser) return pUser;
  }
  return roster[0] || normalizeUserRecord({ id: 1, username: 'admin', name: '김지훈', role: 'hq_admin', org: '라이프앤조이', org_type: 'hq' }, 0);
}

function getHqOwnerOptions(currentOwner = '') {
  const names = getRosterUsers().filter(u => !isPartnerUser(u)).map(u => u.name).filter(Boolean);
  const list = ['미배정', ...new Set(names.length ? names : ['김지훈'])];
  if (currentOwner && !list.includes(currentOwner)) list.push(currentOwner);
  return list;
}

function isPartnerUser(u = getActiveUser()) {
  return Boolean(u && (u.role === 'partner' || u.org_type === 'partner'));
}

function isHqAdminUser(u = getActiveUser()) {
  return Boolean(u && !isPartnerUser(u) && (u.role === 'hq_admin' || u.username === 'admin'));
}

function canManageQuotes(u = getActiveUser()) {
  if (isPartnerUser(u)) return false;
  const allowed = getUserAllowedMenuKeys(u);
  return allowed.includes('quotes') || allowed.includes('greenQuotes');
}

function setMobileNav(open) {
  mobileNavOpen = Boolean(open);
  document.body.classList.toggle('nav-open', mobileNavOpen);
  const sb = $('.sidebar');
  const bd = $('.sidebar-backdrop');
  if (sb) sb.classList.toggle('open', mobileNavOpen);
  if (bd) bd.classList.toggle('open', mobileNavOpen);
  $$('[data-action="toggle-nav"]').forEach(b => {
    b.classList.toggle('active-open', mobileNavOpen);
    b.setAttribute('aria-expanded', String(mobileNavOpen));
  });
  if (!$('.overlay')) {
    document.body.style.overflow = mobileNavOpen ? 'hidden' : '';
  }
}

const ADMIN_LOGO_URL = 'https://res.cloudinary.com/lyjyvy54/image/upload/v1794544823/01_full_color_homecc_BI2_1_mmapgw.png';

function logoutSession(silent = false) {
  authToken = '';
  try {
    sessionStorage.removeItem('kcc_auth_token');
    sessionStorage.removeItem('kcc_active_username');
    sessionStorage.removeItem('kcc_isolated');
    if (!isSessionIsolated) {
      localStorage.removeItem('kcc_auth_token');
      localStorage.removeItem('kcc_active_username');
    }
  } catch {}
  if (typeof closeDialog === 'function') closeDialog();
  if (typeof render === 'function') render();
  if (!silent) toast('로그아웃되었습니다.');
}

async function apiFetch(url, options = {}) {
  const { _retried, ...fetchOpts } = options;
  const headers = { ...fetchOpts.headers };
  if (authToken) headers['Authorization'] = 'Bearer ' + authToken;
  let body = fetchOpts.body;
  if (body && !(body instanceof FormData) && typeof body === 'object') {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(body);
  }
  const res = await fetch(url, { ...fetchOpts, headers, body });
  if (res.status === 401 && !_retried) {
    if (isSessionIsolated && switchUserParam) {
      await apiSwitchRole(switchUserParam, { isolated: true });
      return apiFetch(url, { ...options, _retried: true });
    }
    logoutSession(true);
    toast('로그인이 필요하거나 세션이 만료되었습니다.');
  }
  return res;
}

async function apiSwitchRole(target, options = {}) {
  const isIsolated = options.isolated || (function() {
    try { return sessionStorage.getItem('kcc_isolated') === '1'; } catch { return false; }
  })();
  const applyLocalSwitch = () => {
    const val = String(target || '').trim();
    const roster = getRosterUsers();
    const found = roster.find(u => u.username === val || u.role_label === val || u.name === val) || roster[0];
    if (found) {
      activeUsername = found.username;
      try { sessionStorage.setItem('kcc_active_username', activeUsername); } catch {}
      if (!isIsolated) {
        try { localStorage.setItem('kcc_active_username', activeUsername); } catch {}
      }
      if (typeof role !== 'undefined') {
        role = isPartnerUser(found) ? '파트너 관리자' : '본사 관리자';
      }
    }
  };
  try {
    const val = String(target || '').trim();
    const payload = ['본사 관리자', '파트너 관리자', '최고관리자', '관리자', '상담사', '견적 담당자', '회계·정산'].includes(val)
      ? { roleName: val }
      : { username: val, roleName: val };
    const res = await fetch('/api/auth/switch-role', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      const data = await res.json();
      authToken = data.token;
      try { sessionStorage.setItem('kcc_auth_token', authToken); } catch {}
      if (!isIsolated) {
        try { localStorage.setItem('kcc_auth_token', authToken); } catch {}
      }
      if (data.user) {
        const norm = normalizeUserRecord(data.user);
        activeUsername = norm.username;
        try { sessionStorage.setItem('kcc_active_username', activeUsername); } catch {}
        if (!isIsolated) {
          try { localStorage.setItem('kcc_active_username', activeUsername); } catch {}
        }
        const rIdx = userRoster.findIndex(x => x.username === norm.username || Number(x.id) === Number(norm.id));
        if (rIdx !== -1) userRoster[rIdx] = norm;
        else userRoster.push(norm);
        if (typeof role !== 'undefined') {
          role = isPartnerUser(norm) ? '파트너 관리자' : '본사 관리자';
        }
      }
      return;
    }
    applyLocalSwitch();
  } catch (err) {
    applyLocalSwitch();
    console.error('Role switch failed:', err);
  }
}

function applyCustomersFromServer(list) {
  if (!Array.isArray(list)) return;
  db.customers = list.map(c => {
    if (Array.isArray(c.notes)) {
      db.notes[c.id] = c.notes;
      return c;
    }
    const existingNotes = Array.isArray(db.notes[c.id]) ? db.notes[c.id] : null;
    if (existingNotes && existingNotes.length) {
      const latestNote = existingNotes.find(n => n.type !== 'feedback' && String(n.text || '').trim());
      const latestFb = existingNotes.find(n => n.type === 'feedback' && String(n.text || '').trim());
      return {
        ...c,
        note: latestNote ? latestNote.text : (c.note || ''),
        noteMeta: latestNote ? { date: latestNote.date, by: latestNote.by } : c.noteMeta,
        feedback: latestFb ? latestFb.text : (c.feedback || ''),
        feedbackMeta: latestFb ? { date: latestFb.date, by: latestFb.by } : c.feedbackMeta
      };
    }
    return c;
  });
}

const PRE_CONTRACT_STAGES = new Set(['신규접수', '상담중', '가견적요청', '가견적 생성함', '견적링크 등록', '견적안내', '실측예정', '최종견적', '최종견적 생성함']);
const _autoPromotedContractCustomerIds = new Set();

function syncContractLinkedCustomerStatuses() {
  if (!Array.isArray(db.customers) || !db.customers.length) return;
  const activeContractCids = new Set();
  for (const k of db.contracts || []) {
    const cid = Number(k?.cid || k?.project_id);
    if (cid) activeContractCids.add(cid);
  }
  for (const a of db.applications || []) {
    const st = String(a?.statusCode || a?.status || '').toLowerCase();
    if (['반려', '부결', 'cancelled', 'rejected'].includes(st)) continue;
    const cid = Number(a?.cid || a?.project_id);
    if (cid) activeContractCids.add(cid);
  }
  for (const c of db.customers) {
    const cid = Number(c?.id);
    if (!cid || !activeContractCids.has(cid)) continue;
    if (!PRE_CONTRACT_STAGES.has(c.status)) continue;
    c.status = '계약진행';
    if (authToken && !_autoPromotedContractCustomerIds.has(cid)) {
      _autoPromotedContractCustomerIds.add(cid);
      apiFetch('/api/customers/' + cid, { method: 'PATCH', body: { status: '계약진행' } }).catch(() => {});
    }
  }
}

async function syncFromServer() {
  try {
    if (!authToken) {
      if (isSessionIsolated && switchUserParam) {
        await apiSwitchRole(switchUserParam, { isolated: true });
      } else {
        return;
      }
    }
    const [cRes, pRes, kRes, aRes, prRes, lRes, stRes, csRes, uRes, rRes, fRes, anRes, qpRes, payRes, msgRes, ecRes] = await Promise.all([
      apiFetch('/api/customers'),
      apiFetch('/api/partners'),
      apiFetch('/api/contracts'),
      apiFetch('/api/rentals'),
      apiFetch('/api/products'),
      apiFetch('/api/settings/labels'),
      apiFetch('/api/settings/stages'),
      apiFetch('/api/settings/contract-statuses'),
      apiFetch('/api/auth/users'),
      apiFetch('/api/auth/roster'),
      apiFetch('/api/settings/forms'),
      apiFetch('/api/analytics/overview?period=' + encodeURIComponent(typeof statsPeriod !== 'undefined' ? statsPeriod : '30')),
      apiFetch('/api/settings/quote-phone'),
      apiFetch('/api/payments').catch(() => ({ ok: false })),
      apiFetch('/api/settings/integrations').catch(() => ({ ok: false })),
      apiFetch('/api/contracts/econtracts').catch(() => ({ ok: false }))
    ]);

    if (cRes.ok) {
      const data = await cRes.json();
      applyCustomersFromServer(data.customers);
    }
    if (pRes.ok) {
      const data = await pRes.json();
      db.partners = data.partners;
    }
    if (kRes.ok) {
      const data = await kRes.json();
      db.contracts = data.contracts;
    }
    if (ecRes && ecRes.ok) {
      const ecData = await ecRes.json().catch(() => ({}));
      if (Array.isArray(ecData.econtracts)) econtractList = ecData.econtracts;
      if (Array.isArray(ecData.templates)) econtractTemplates = ecData.templates;
    }
    if (payRes && payRes.ok) {
      const payData = await payRes.json().catch(() => ({}));
      db.paymentOrders = Array.isArray(payData.orders) ? payData.orders : [];
      db.pgConfig = payData.pgConfig || { liveReady: false };
    }
    if (msgRes && msgRes.ok) {
      const msgData = await msgRes.json().catch(() => ({}));
      const msg = msgData.configs?.messaging || msgData.messaging || {};
      if (msg.status) messagingStatusCache = msg.status;
    }
    if (aRes.ok) {
      const data = await aRes.json();
      db.applications = data.applications;
    }
    syncContractLinkedCustomerStatuses();
    if (getUserAllowedMenuKeys(getActiveUser()).includes('inquiries')) {
      loadInquiryThreads({ silent: true });
    }
    if (prRes.ok) {
      const data = await prRes.json();
      db.products = data.products;
      if (Array.isArray(data.landingLinks)) {
        db.landingLinks = data.landingLinks;
      }
    }
    if (lRes.ok) {
      const data = await lRes.json();
      if (Array.isArray(data.labels) && data.labels.length > 0) {
        db.labels = data.labels;
      }
    }
    if (stRes && stRes.ok) {
      const data = await stRes.json();
      if (Array.isArray(data.stages) && data.stages.length) {
        db.stages = data.stages.map((s, idx) =>
          typeof s === 'string'
            ? { id: idx + 1, name: s, color: DEFAULT_STAGES.find(d => d.name === s)?.color || 'blue', sort_order: idx + 1 }
            : { ...s, id: s.id ?? (idx + 1), color: s.color || DEFAULT_STAGES.find(d => d.name === s.name)?.color || 'blue', sort_order: s.sort_order ?? s.sortOrder ?? (idx + 1) }
        );
      }
    }
    if (csRes.ok) {
      const data = await csRes.json();
      if (Array.isArray(data.contractStatuses) && data.contractStatuses.length) {
        db.contractStatuses = data.contractStatuses;
      }
    }
    if (rRes.ok) {
      const data = await rRes.json();
      if (Array.isArray(data.users) && data.users.length) {
        userRoster = data.users.map((u, i) => normalizeUserRecord(u, i));
      }
    }
    if (uRes.ok) {
      const data = await uRes.json();
      db.users = (data.users || []).map((u, i) => normalizeUserRecord(u, i));
      if (!rRes.ok) userRoster = [...db.users];
    }
    if (fRes.ok) {
      const data = await fRes.json();
      if (Array.isArray(data.forms) && data.forms.length > 0) {
        data.forms.forEach(f => {
          f.fieldsConfig = normalizeFormFields(f.fieldsConfig);
        });
        db.forms = data.forms;
      }
    }
    if (anRes && anRes.ok) {
      db.analytics = await anRes.json();
    }
    if (qpRes && qpRes.ok) {
      const qpData = await qpRes.json();
      quoteConsultPhone = String(qpData?.phone || '').trim();
      quoteConsultManagerName = String(qpData?.managerName || '').trim();
      try {
        localStorage.setItem('kcc_quote_consult_phone', quoteConsultPhone);
        localStorage.setItem('kcc_quote_consult_manager', quoteConsultManagerName);
      } catch {}
    }
    save();
    render();
    triggerBackgroundDaangnSheetSync();
  } catch (err) {
    console.warn('API sync warning:', err);
  }
}

let _lastDaangnAutoSyncAt = 0;
function isProdOriginForAutoSync() {
  const host = String(window.location.hostname || '').toLowerCase();
  if (!host || host === 'localhost' || host === '127.0.0.1' || host === '::1' || host.endsWith('.local')) return false;
  if (/^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(host)) return false;
  if (host.endsWith('.vercel.app') && host !== 'kcc-lifen.vercel.app') return false;
  return true;
}
async function triggerBackgroundDaangnSheetSync() {
  if (!isProdOriginForAutoSync()) return;
  const now = Date.now();
  if (now - _lastDaangnAutoSyncAt < 60000) return;
  _lastDaangnAutoSyncAt = now;
  try {
    const res = await apiFetch('/api/landing/daangn-lead', { method: 'GET' });
    if (!res.ok) return;
    const data = await res.json();
    if (data && data.insertedCount > 0) {
      const cRes = await apiFetch('/api/customers');
      if (cRes.ok) {
        const cData = await cRes.json();
        applyCustomersFromServer(cData.customers);
        save();
        render();
        toast(`당근마켓 > 상담리드 신규 고객 ${data.insertedCount}명이 자동 등록되었습니다.`);
      }
    }
  } catch {}
}

async function refreshAnalytics(period = statsPeriod) {
  try {
    const res = await apiFetch('/api/analytics/overview?period=' + encodeURIComponent(period));
    if (res.ok) {
      db.analytics = await res.json();
      save();
      if (page === 'stats') render();
    }
  } catch {}
}

let realtimeSyncInFlight = false;
let realtimeTimerStarted = false;
let pendingRealtimeRender = false;

function isUserInteractingWithForm() {
  if ($('.overlay')) return true;
  const active = document.activeElement;
  return Boolean(active && active.matches && active.matches('input, textarea, select'));
}

async function syncCustomersRealtime() {
  if (!authToken || document.visibilityState !== 'visible' || realtimeSyncInFlight) return;
  realtimeSyncInFlight = true;
  try {
    const cRes = await apiFetch('/api/customers');
    if (cRes.ok) {
      const data = await cRes.json();
      if (Array.isArray(data.customers)) {
        const prevSnap = JSON.stringify(db.customers || []);
        const nextSnap = JSON.stringify(data.customers);
        if (prevSnap !== nextSnap) {
          applyCustomersFromServer(data.customers);
          save();
          if (isUserInteractingWithForm()) {
            pendingRealtimeRender = true;
          } else {
            pendingRealtimeRender = false;
            render();
          }
        }
      }
    }
    if (page === 'econtracts') {
      await loadEcontractsData(false);
    }
    if (page === 'contracts' || page === 'payments') {
      const [kRes, payRes] = await Promise.all([
        apiFetch('/api/contracts').catch(() => ({ ok: false })),
        apiFetch('/api/payments').catch(() => ({ ok: false }))
      ]);
      let changed = false;
      if (kRes.ok) {
        const kData = await kRes.json().catch(() => ({}));
        if (Array.isArray(kData.contracts)) {
          if (JSON.stringify(db.contracts || []) !== JSON.stringify(kData.contracts)) {
            db.contracts = kData.contracts;
            changed = true;
          }
        }
      }
      if (payRes.ok) {
        const pData = await payRes.json().catch(() => ({}));
        if (Array.isArray(pData.orders)) {
          if (JSON.stringify(db.paymentOrders || []) !== JSON.stringify(pData.orders)) {
            db.paymentOrders = pData.orders;
            db.pgConfig = pData.pgConfig || db.pgConfig;
            changed = true;
          }
        }
      }
      if (changed) {
        save();
        if (isUserInteractingWithForm()) {
          pendingRealtimeRender = true;
        } else {
          pendingRealtimeRender = false;
          render();
        }
      }
    }
      if (page === 'stats') {
        await refreshAnalytics(typeof statsPeriod !== 'undefined' ? statsPeriod : '30');
      }
      if (page === 'inquiries') {
        await loadInquiryThreads({ silent: true });
        if (inquirySelectedPhone && !inquiryNewPhoneMode) {
          await loadInquiryMessages(inquirySelectedPhone, { silent: true, markRead: true });
        }
      } else if (getUserAllowedMenuKeys(getActiveUser()).includes('inquiries')) {
        if (!inquiryLastBgSyncAt || Date.now() - inquiryLastBgSyncAt > 16000) {
          inquiryLastBgSyncAt = Date.now();
          loadInquiryThreads({ silent: true });
        }
      }
  } catch {
    // ignore background polling errors
  } finally {
    realtimeSyncInFlight = false;
  }
}

function startRealtimeSync() {
  if (realtimeTimerStarted) return;
  realtimeTimerStarted = true;
  setInterval(() => {
    syncCustomersRealtime();
  }, 4000);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') syncCustomersRealtime();
  });
  window.addEventListener('focus', () => {
    syncCustomersRealtime();
  });
  document.addEventListener('focusout', () => {
    if (pendingRealtimeRender && !isUserInteractingWithForm()) {
      pendingRealtimeRender = false;
      render();
    }
  });
}

function trunc10(val) {
  const n = Number(val) || 0;
  if (n <= 0) return 0;
  return Math.floor((n + 1e-6) / 100) * 100;
}

function isExtraQuoteItem(it) {
  if (it?.category === 'extra') return true;
  if (it?.category === 'window') return false;
  const prod = String(it?.detail?.excel_product || it?.detail?.product || '').replace(/\s+/g, '');
  if (prod === '기타견적' || prod === '기타') return true;
  if (prod) return false;
  return /(철거|사다리|양중|보양|몰딩|마감|기타견적|폐기물|실리콘|부자재)/.test(it?.name || '') &&
    !/(창호|이중창|단창|발코니|분합|거실|안방|침실|방\d|주방|터닝|픽스|프로젝트|루바|통바|공틀)/.test(it?.name || '');
}

function calcEditorItemRow(it, fallbackMargin = 100) {
  const qty = Math.max(1, parseNum(it.qty) || 1);
  const rawCostTotal = it.cost_total !== undefined && it.cost_total !== null
    ? Math.max(0, Number(it.cost_total) || 0)
    : Math.max(0, (Number(it.price) || 0) * qty);
  const mRate = (it.margin_rate !== undefined && it.margin_rate !== null && String(it.margin_rate) !== '')
    ? Math.max(0, Number(it.margin_rate))
    : Math.max(0, Number(fallbackMargin ?? 100));
  const rawMargined = rawCostTotal * (mRate / 100);
  const saleTotal = trunc10(rawMargined);
  const saleUnit = qty > 0 ? Math.round(saleTotal / qty) : saleTotal;
  const isExtra = isExtraQuoteItem(it);
  return { qty, rawCostTotal, mRate, saleTotal, saleUnit, isExtra };
}

function sanitizeDraftMeta(meta) {
  if (!meta || typeof meta !== 'object') return null;
  const safe = {
    doc_title: meta.doc_title || '',
    kcc_quote_no: meta.kcc_quote_no || meta.quote_no || '',
    quote_date: meta.quote_date || '',
    valid_period: meta.valid_period || '',
    build_scheduled_date: meta.build_scheduled_date || '',
    recipient: meta.recipient || meta.customer_name || '',
    site_address: meta.site_address || '',
    construction_included: meta.construction_included || '',
    supplier_name: meta.supplier_name || meta.agency_name || '',
    supplier_biz_no: meta.supplier_biz_no || '',
    supplier_ceo: meta.supplier_ceo || meta.rep_name || '',
    supplier_address: meta.supplier_address || '',
    supplier_manager: meta.supplier_manager || meta.author_name || '',
    supplier_phone: meta.supplier_phone || meta.agency_tel || '',
    site_notes: meta.site_notes || ''
  };
  return Object.values(safe).some(v => String(v || '').trim() !== '') ? safe : null;
}

function buildGreenHomePlansClient(vCash, vDisc, vOrig, vUpfrontDisc = 0) {
  const vDep = Math.round(vCash / 2);
  const vBal = vCash - vDep;
  const ufDisc = Math.max(0, Math.round(Number(vUpfrontDisc) || 0));
  const mkGreen = (key, baseMonthly, discountedMonthly, threshold, heading) => {
    const originalUpfront = Math.max(0, vOrig - threshold);
    const finalUpfront = Math.max(0, originalUpfront - ufDisc);
    const appliedUfDisc = Math.max(0, originalUpfront - finalUpfront);
    return {
      key,
      programType: 'greenhome',
      tag: '월 ' + num(discountedMonthly) + '원',
      heading,
      mainLabel: '월 납부금 (10% 지원)',
      baseMonthly,
      mainAmount: discountedMonthly,
      cardMaxDiscount: 25000,
      cardEffectiveMonthly: Math.max(0, discountedMonthly - 25000),
      originalUpfront,
      upfrontDiscount: appliedUfDisc,
      upfront: finalUpfront,
      months: 60,
      total: finalUpfront + discountedMonthly * 60,
      name: '그린홈 60 · 월 ' + num(discountedMonthly) + '원 플랜',
      detail: '선납금 ' + num(finalUpfront) + '원 + 월 ' + num(discountedMonthly) + '원 (60개월 분납)',
      button: '그린홈 60 (월 ' + num(discountedMonthly) + '원) 상담하기'
    };
  };
  const g111 = mkGreen('plan111', 122000, 111000, 5000000, '월 부담을 최소화하고 싶다면');
  const g222 = mkGreen('plan222', 244000, 222000, 10000000, '초기비용과 월납부의 균형을 원한다면');
  const g333 = mkGreen('plan333', 366000, 333000, 15000000, '처음 내는 목돈을 최소화하고 싶다면');
  return {
    cash: {
      key: 'cash',
      mainLabel: vDisc > 0 ? '일시불 할인 적용 금액' : '일시불 예상 금액',
      mainAmount: vCash,
      deposit: vDep,
      balance: vBal,
      total: vCash,
      name: vDisc > 0 ? '일시불 특별 할인 결제' : '일시불 결제',
      detail: (vDisc > 0 ? ('일시불 ' + num(vDisc) + '원 할인 적용 · ') : '') + '총 ' + num(vCash) + '원 (선금 50% / 잔금 50%)',
      button: '일시불 결제 상담하기'
    },
    plan111: g111,
    plan222: g222,
    plan333: g333,
    lowmonthly: { ...g111, key: 'lowmonthly' },
    lowupfront: { ...g222, key: 'lowupfront' }
  };
}

function buildDraftVariantSafeObj(c, vState, fallbackTitle, programType = 'standard') {
  const vTotals = calcVariantStateTotal(vState);
  const vCash = Number(vTotals.total) || 0;
  const vDisc = Math.max(0, parseNum(vState.discount || 0));
  const vOrig = Number(vTotals.originalPrice) > 0 ? Number(vTotals.originalPrice) : (vCash + vDisc);
  const vUpfrontDisc = Math.max(0, parseNum(vState.upfrontDiscount || 0));
  const vDep = Math.round(vCash / 2);
  const vBal = vCash - vDep;
  const isGreen = programType === 'greenhome';
  const up111 = Math.max(0, vCash - 5000000);
  const up222 = Math.max(0, vCash - 10000000);
  const up333 = Math.max(0, vCash - 15000000);
  const p111 = { key: 'plan111', tag: '월 111,000원', heading: '월 부담을 최소화하고 싶다면', mainLabel: '월 렌탈료', mainAmount: 111000, upfront: up111, months: 60, total: up111 + 111000 * 60, name: '월 111,000원 렌탈 플랜', detail: '초회납입금 ' + num(up111) + '원 + 월 111,000원 (60개월)', button: '월 111,000원 조건 상담하기' };
  const p222 = { key: 'plan222', tag: '월 222,000원', heading: '초기비용과 월납부의 균형을 원한다면', mainLabel: '월 렌탈료', mainAmount: 222000, upfront: up222, months: 60, total: up222 + 222000 * 60, name: '월 222,000원 렌탈 플랜', detail: '초회납입금 ' + num(up222) + '원 + 월 222,000원 (60개월)', button: '월 222,000원 조건 상담하기' };
  const p333 = { key: 'plan333', tag: '월 333,000원', heading: '처음 내는 목돈을 최소화하고 싶다면', mainLabel: '월 렌탈료', mainAmount: 333000, upfront: up333, months: 60, total: up333 + 333000 * 60, name: '월 333,000원 렌탈 플랜', detail: '초회납입금 ' + num(up333) + '원 + 월 333,000원 (60개월)', button: '월 333,000원 조건 상담하기' };
  const vItems = (vState.items || []).map((it, idx) => {
    const r = calcEditorItemRow(it, vState.margin ?? 100);
    const amountVatInc = r.saleTotal + Math.round(r.saleTotal * 0.1);
    return {
      sort_order: idx + 1,
      name: it.name || '품목',
      spec: it.spec || '맞춤 규격',
      category: r.isExtra ? 'extra' : 'window',
      detail: it.detail || {
        type: r.isExtra ? '기타견적 · 부대공사' : ((c.product || '창호') + ' 맞춤 사양'),
        product: r.isExtra ? '기타견적' : (c.product || '창호'),
        size: it.spec || '현장 실측 규격',
        shape: r.qty + '식',
        model: r.isExtra ? '현장 시공 및 장비' : 'KCC HOMECC 정품',
        glass: r.isExtra ? '-' : '로이 복층유리',
        handle: r.isExtra ? '-' : '표준 핸들',
        mesh: r.isExtra ? '-' : '현장 기준',
        panes: 2,
        upgrade: false
      },
      quantity: r.qty,
      sale_unit_price: r.saleUnit,
      sale_total: r.saleTotal,
      amount_vat_inc: amountVatInc
    };
  });
  return {
    key: vState.key,
    label: vState.label,
    sub_label: vState.subLabel,
    title: fallbackTitle || `${vState.label} (${vState.subLabel})`,
    program_type: isGreen ? 'greenhome' : 'standard',
    upfront_discount: vUpfrontDisc,
    material_subtotal: Number(vTotals.materialSubtotal) || 0,
    extra_subtotal: Number(vTotals.extraSubtotal) || 0,
    sale_price: Number(vTotals.sale) || 0,
    vat: Number(vTotals.vat) || 0,
    original_price: vOrig,
    discount_amount: vDisc,
    total_price: vCash,
    split_deposit: vDep,
    split_balance: vBal,
    plans: isGreen
      ? buildGreenHomePlansClient(vCash, vDisc, vOrig, vUpfrontDisc)
      : {
          cash: {
            key: 'cash',
            mainLabel: vDisc > 0 ? '일시불 할인 적용 금액' : '일시불 예상 금액',
            mainAmount: vCash,
            deposit: vDep,
            balance: vBal,
            total: vCash,
            name: vDisc > 0 ? '일시불 특별 할인 결제' : '일시불 결제',
            detail: (vDisc > 0 ? ('일시불 ' + num(vDisc) + '원 할인 적용 · ') : '') + '총 ' + num(vCash) + '원 (선금 50% / 잔금 50%)',
            button: '일시불 결제 상담하기'
          },
          plan111: p111,
          plan222: p222,
          plan333: p333,
          lowmonthly: { ...p111, key: 'lowmonthly' },
          lowupfront: { ...p222, key: 'lowupfront' }
        },
    meta: sanitizeDraftMeta(vState.meta),
    items: vItems
  };
}

function buildDraftMobileQuote(c, ed, totals) {
  const programType = ed.programType === 'greenhome' ? 'greenhome' : 'standard';
  const upfrontDiscount = Math.max(0, parseNum(ed.upfrontDiscount || 0));
  const cashPrice = Number(totals.total) || 0;
  const discountAmount = Math.max(0, parseNum(ed.discount || 0));
  const originalPrice = Number(totals.originalPrice) > 0 ? Number(totals.originalPrice) : (cashPrice + discountAmount);
  const splitDeposit = Math.round(cashPrice / 2);
  const splitBalance = cashPrice - splitDeposit;

  // -------------------------------------------------------------
  // [렌탈금액 산정기준] (할인된 일시불 금액 기준)
  // 1) 월 111,000원: 할인 일시불금액 - 5,000,000원 = 초회납입금
  // 2) 월 222,000원: 할인 일시불금액 - 10,000,000원 = 초회납입금
  // 3) 월 333,000원: 할인 일시불금액 - 15,000,000원 = 초회납입금
  // ※ 총액은 고객 부담 완화를 위해 모바일 견적서 렌탈금액표에 미표시
  // -------------------------------------------------------------
  const upfront111 = Math.max(0, cashPrice - 5000000);
  const monthly111 = 111000;
  const upfront222 = Math.max(0, cashPrice - 10000000);
  const monthly222 = 222000;
  const upfront333 = Math.max(0, cashPrice - 15000000);
  const monthly333 = 333000;

  const plan111Obj = {
    key: 'plan111',
    tag: '월 111,000원',
    heading: '월 부담을 최소화하고 싶다면',
    mainLabel: '월 렌탈료',
    mainAmount: monthly111,
    upfront: upfront111,
    months: 60,
    total: upfront111 + monthly111 * 60,
    name: '월 111,000원 렌탈 플랜',
    detail: '초회납입금 ' + num(upfront111) + '원 + 월 111,000원 (60개월)',
    button: '월 111,000원 조건 상담하기'
  };

  const plan222Obj = {
    key: 'plan222',
    tag: '월 222,000원',
    heading: '초기비용과 월납부의 균형을 원한다면',
    mainLabel: '월 렌탈료',
    mainAmount: monthly222,
    upfront: upfront222,
    months: 60,
    total: upfront222 + monthly222 * 60,
    name: '월 222,000원 렌탈 플랜',
    detail: '초회납입금 ' + num(upfront222) + '원 + 월 222,000원 (60개월)',
    button: '월 222,000원 조건 상담하기'
  };

  const plan333Obj = {
    key: 'plan333',
    tag: '월 333,000원',
    heading: '처음 내는 목돈을 최소화하고 싶다면',
    mainLabel: '월 렌탈료',
    mainAmount: monthly333,
    upfront: upfront333,
    months: 60,
    total: upfront333 + monthly333 * 60,
    name: '월 333,000원 렌탈 플랜',
    detail: '초회납입금 ' + num(upfront333) + '원 + 월 333,000원 (60개월)',
    button: '월 333,000원 조건 상담하기'
  };

  const items = (ed.items || []).map((it, idx) => {
    const r = calcEditorItemRow(it, ed.margin ?? 100);
    const amountVatInc = r.saleTotal + Math.round(r.saleTotal * 0.1);
    return {
      sort_order: idx + 1,
      name: it.name || '품목',
      spec: it.spec || '맞춤 규격',
      category: r.isExtra ? 'extra' : 'window',
      detail: it.detail || {
        type: r.isExtra ? '기타견적 · 부대공사' : ((c.product || '창호') + ' 맞춤 사양'),
        product: r.isExtra ? '기타견적' : (c.product || '창호'),
        size: it.spec || '현장 실측 규격',
        shape: r.qty + '식',
        model: r.isExtra ? '현장 시공 및 장비' : 'KCC HOMECC 정품',
        glass: r.isExtra ? '-' : '로이 복층유리',
        handle: r.isExtra ? '-' : '표준 핸들',
        mesh: r.isExtra ? '-' : '현장 기준',
        panes: 2,
        upgrade: false
      },
      quantity: r.qty,
      sale_unit_price: r.saleUnit,
      sale_total: r.saleTotal,
      amount_vat_inc: amountVatInc
    };
  });

  const rawPhone = String(c.phone || '').trim();
  const safeMeta = sanitizeDraftMeta(ed.meta);
  const excelQuoteNo = safeMeta?.kcc_quote_no || '900000-006428-017-001';
  const todayDateStr = new Date().toISOString().slice(0, 10).replaceAll('-', '.');

  return {
    id: 0,
    project_id: c.id,
    kcc_quote_no: excelQuoteNo,
    quote_no: excelQuoteNo,
    published_at: todayDateStr,
    version: 1,
    title: ed.title || ((c.product || '창호') + ' 교체 견적서'),
    quote_type: ed.type || '가견적',
    program_type: programType,
    upfront_discount: upfrontDiscount,
    customer_name: c.name || '고객',
    customer_phone: rawPhone,
    customer_address: c.address || '',
    product: c.product || '창호',
    material_subtotal: Number(totals.materialSubtotal) || 0,
    extra_subtotal: Number(totals.extraSubtotal) || 0,
    sale_price: Number(totals.sale) || 0,
    vat: Number(totals.vat) || 0,
    total_price: cashPrice,
    discount_amount: discountAmount,
    original_price: originalPrice,
    meta: safeMeta,
    split_deposit: splitDeposit,
    split_balance: splitBalance,
    plans: programType === 'greenhome'
      ? buildGreenHomePlansClient(cashPrice, discountAmount, originalPrice, upfrontDiscount)
      : {
          cash: {
            key: 'cash',
            mainLabel: discountAmount > 0 ? '일시불 할인 적용 금액' : '일시불 예상 금액',
            mainAmount: cashPrice,
            deposit: splitDeposit,
            balance: splitBalance,
            total: cashPrice,
            name: discountAmount > 0 ? '일시불 특별 할인 결제' : '일시불 결제',
            detail: (discountAmount > 0 ? ('일시불 ' + num(discountAmount) + '원 할인 적용 · ') : '') + '총 ' + num(cashPrice) + '원 (선금 50% / 잔금 50%)',
            button: '일시불 결제 상담하기'
          },
          plan111: plan111Obj,
          plan222: plan222Obj,
          plan333: plan333Obj,
          lowmonthly: { ...plan111Obj, key: 'lowmonthly' },
          lowupfront: { ...plan222Obj, key: 'lowupfront' }
        },
    manager_name: quoteConsultManagerName || safeMeta?.supplier_manager || (c.owner && c.owner !== '미배정' ? c.owner : '전담 상담사'),
    manager_phone: quoteConsultPhone || safeMeta?.supplier_phone || '1588-0000',
    partner_name: safeMeta?.supplier_name || (c.partner === '직영' ? '(주)라이프앤조이' : c.partner),
    published_at: safeMeta?.quote_date || new Date().toISOString().slice(0, 10),
    items,
    ...(() => {
      if (!ed || !ed.variants) return {};
      stashActiveEditorVariant();
      const draftVars = ['villaz', 'value', 'partial']
        .map(k => ed.variants[k])
        .filter(v => v && Array.isArray(v.items) && v.items.length > 0)
        .map(v => buildDraftVariantSafeObj(c, v, ed.title, programType));
      if (!draftVars.length) return {};
      return {
        variants: draftVars,
        active_variant: draftVars.some(v => v.key === ed.activeVariant) ? ed.activeVariant : draftVars[0].key
      };
    })()
  };
}

const DEFAULT_QUOTE_MESSAGE_TEMPLATES = {
  basic:
    '[KCC홈씨씨] #{고객명} 고객님, 우리 집 맞춤 모바일 견적서가 도착했습니다.\n\n' +
    '■ 견적 구분: #{견적구분}\n' +
    '■ 예상 금액: #{예상금액} (부가세 포함)\n' +
    '■ 결제 비교: 일시불 할인,60개월 렌탈,그린리모델링 비교 가능\n\n' +
    '■ 시공 시 혜택(1): LG가전 구독료 10% 할인 지원(최대 72개월 간 매월 10% 할인, 전 제품 대상)\n' +
    '■ 시공 시 혜택(2): KCC홈씨씨 주방 시공 시 10% 할인 지원(최종 견적 금액에서 10% 할인 적용)\n\n' +
    '▼ 나의 모바일 견적서 바로가기\n#{견적링크}\n\n' +
    '※ 열람 시 고객님 본인 성함(#{고객명})과 휴대폰 번호로 로그인해 주세요.',
  final:
    '[KCC홈씨씨] #{고객명} 고객님, 현장 실측이 반영된 최종 모바일 견적서가 발행되었습니다.\n\n' +
    '■ 견적 구분: #{견적구분}\n' +
    '■ 확정 견적가: #{예상금액} (부가세 포함)\n' +
    '■ 결제 비교: 일시불 할인,60개월 렌탈,그린리모델링 비교 가능\n\n' +
    '■ 시공 시 혜택(1): LG가전 구독료 10% 할인 지원(최대 72개월 간 매월 10% 할인, 전 제품 대상)\n' +
    '■ 시공 시 혜택(2): KCC홈씨씨 주방 시공 시 10% 할인 지원(최종 견적 금액에서 10% 할인 적용)\n\n' +
    '▼ 나의 모바일 견적서 바로가기\n#{견적링크}\n\n' +
    '※ 열람 시 고객님 본인 성함(#{고객명})과 휴대폰 번호로 로그인해 주세요.'
};

const DEFAULT_CUSTOMER_RECEIPT_TEMPLATE =
  '[KCC홈씨씨] #{고객명} 고객님, 상담 신청이 정상 접수되었습니다.\n\n' +
  '■ 접수번호: ##{접수번호}\n' +
  '■ 관심상품: #{관심상품}\n' +
  '■ 설치지역: #{설치지역}\n\n' +
  '담당 전문 상담사가 접수 내용을 확인한 뒤, 영업시간 기준 순차적으로 연락드리겠습니다.\n' +
  '빠른 상담이 필요하시면 아래 대표번호로 연락 부탁드립니다.\n\n' +
  '■ 대표문의: #{대표번호}\n' +
  '감사합니다.';

const DEFAULT_ECONTRACT_MSG_TEMPLATE =
  '[KCC홈씨씨] #{고객명} 고객님, 시공 전자계약서가 발행되었습니다.\n\n' +
  '■ 계약번호: #{계약번호}\n' +
  '■ 계약방식: #{계약방식}\n' +
  '■ 총 공사금액: #{계약금액} (부가세 포함)\n' +
  '■ 시공예정일: #{시공예정일}\n\n' +
  '아래 링크에서 표준계약서 내용을 확인하시고 간편하게 전자서명을 진행해 주세요.\n' +
  '(서명 완료 후 사업자등록증·법인통장이 첨부된 계약서 PDF를 바로 내려받으실 수 있습니다.)\n\n' +
  '▼ 전자계약서 확인 및 서명하기\n' +
  '#{계약링크}\n\n' +
  '※ 열람 시 고객님 본인 성함(#{고객명})과 휴대폰 번호로 로그인해 주세요.\n' +
  '■ 대표문의: #{대표번호}';

function renderQuoteMessageTemplate(template, vars = {}) {
  const tpl = String(template || '').trim();
  if (!tpl) return '';
  return tpl
    .replace(/#\{고객명\}/g, String(vars.customerName ?? '고객'))
    .replace(/#\{견적구분\}/g, String(vars.quoteType ?? '가견적'))
    .replace(/#\{예상금액\}/g, String(vars.priceStr ?? '0원'))
    .replace(/#\{견적링크\}/g, String(vars.quoteUrl ?? ''))
    .replace(/#\{상품명\}/g, String(vars.product ?? '창호'));
}

function makeSendTemplate(tplKey, cName, product, quoteType, totalPrice, quoteUrl) {
  const priceStr = num(totalPrice) + '원';
  const customTpls = sendState?.messagingStatus?.templates || messagingStatusCache?.templates || {};
  if (tplKey === 'measure') {
    return '[KCC홈씨씨] ' + cName + ' 고객님, 요청하신 ' + product + ' 가견적서와 방문실측 안내드립니다.\n\n' +
      '■ 견적 구분: ' + quoteType + '\n' +
      '■ 예상 견적가: ' + priceStr + ' (부가세 포함)\n\n' +
      '▼ 모바일 견적서 및 결제조건 확인하기\n' + quoteUrl + '\n\n' +
      '※ 본인 확인을 위해 성함(' + cName + ')과 휴대폰 번호로 로그인해 주세요.\n' +
      '견적서 내 [상담 요청하기]로 희망 실측 일정을 남겨주시면 빠르게 안내드리겠습니다.';
  }
  const tplSource = tplKey === 'final'
    ? (customTpls.final || DEFAULT_QUOTE_MESSAGE_TEMPLATES.final)
    : (customTpls.basic || DEFAULT_QUOTE_MESSAGE_TEMPLATES.basic);
  return renderQuoteMessageTemplate(tplSource, {
    customerName: cName,
    quoteType: tplKey === 'final' ? (quoteType || '최종견적') : (quoteType || '가견적'),
    priceStr,
    quoteUrl,
    product: product || '창호'
  });
}

function parseExternalQuoteLinks(raw) {
  const s = String(raw || '').trim();
  if (!s || s.startsWith('/quote.html?token=')) return [];
  if (s.startsWith('[')) {
    try {
      const arr = JSON.parse(s);
      if (Array.isArray(arr)) {
        return arr
          .map((item) => ({
            url: String(item?.url || '').trim(),
            memo: String(item?.memo || '').trim(),
          }))
          .filter((item) => item.url && !item.url.startsWith('/quote.html?token='));
      }
    } catch {}
  }
  return [{ url: s, memo: '' }];
}

function serializeExternalQuoteLinks(items) {
  const clean = (Array.isArray(items) ? items : [])
    .map((item) => ({
      url: String(item?.url || '').trim(),
      memo: String(item?.memo || '').trim(),
    }))
    .filter((item) => item.url);
  if (!clean.length) return '';
  if (clean.length === 1 && !clean[0].memo) return clean[0].url;
  return JSON.stringify(clean);
}

function getExternalQuoteUrl(url) {
  const links = parseExternalQuoteLinks(url);
  return links[0]?.url || '';
}

function quoteLinkSideRow(label, url, editAction, id, canEditLink = true) {
  const links = parseExternalQuoteLinks(url);
  if (links.length > 0) {
    const rowsHtml = links.map((item, idx) => {
      const titleLabel = links.length > 1 ? `${label} 링크 ${idx + 1}` : `${label} 링크보기`;
      return '<div style="display:flex;flex-direction:column;gap:3px">' +
        '<div style="display:flex;gap:6px">' +
          '<a class="btn soft sm" href="' + esc(item.url) + '" target="_blank" rel="noopener noreferrer" style="flex:1">' + icon('external') + titleLabel + '</a>' +
          (idx === 0 && canEditLink ? '<button class="btn sm" type="button" data-action="' + editAction + '" data-id="' + id + '" title="' + label + ' 링크 관리" style="padding:6px 9px">' + icon('edit') + '</button>' : '') +
        '</div>' +
        (item.memo ? '<small style="color:var(--muted);font-size:11px;padding-left:4px;line-height:1.35">· ' + esc(item.memo) + '</small>' : '') +
      '</div>';
    }).join('');
    return '<div style="display:flex;flex-direction:column;gap:6px">' + rowsHtml + '</div>';
  }
  if (canEditLink) {
    return '<button class="btn sm block" type="button" data-action="' + editAction + '" data-id="' + id + '" title="' + label + ' 외부 링크 직접 등록">' +
      icon('link') + label + ' 링크 등록' +
    '</button>';
  }
  return '<div style="display:flex;align-items:center;gap:5px">' +
    '<span class="btn sm" style="flex:1;opacity:0.5;cursor:default;pointer-events:none;background:#f8fafc;color:#94a3b8;border-color:#e2e8f0">' + label + ' 링크 미등록</span>' +
  '</div>';
}

function mobileQuoteSideRow(label, qType, qMeta, id) {
  if (qMeta) {
    const isGreen = qMeta.programType === 'greenhome' || qMeta.program_type === 'greenhome';
    const displayLabel = isGreen ? `${label}(G)` : label;
    const qIdAttr = qMeta.id ? ' data-quote-id="' + qMeta.id + '"' : '';
    return '<div style="display:flex;align-items:center;gap:4px;width:100%;min-width:0">' +
      '<button class="btn soft sm" type="button" data-action="open-customer-window" data-id="' + id + '" data-type="' + esc(qType) + '"' + qIdAttr + ' style="flex:1;min-width:0;gap:4px;padding:6px 5px;font-size:10.5px;letter-spacing:-0.4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + icon('external', 'sm') + '모바일 ' + displayLabel + ' 바로가기</button>' +
      '<button class="btn sm" type="button" data-action="preview" data-id="' + id + '" data-type="' + esc(qType) + '"' + qIdAttr + ' title="모바일 ' + displayLabel + ' 미리보기" style="flex-shrink:0;padding:6px 7px">' + icon('eye', 'sm') + '</button>' +
    '</div>';
  }
  return '<div style="display:flex;align-items:center;gap:4px;width:100%;min-width:0">' +
    '<span class="btn sm" style="flex:1;min-width:0;padding:6px 5px;font-size:10.5px;letter-spacing:-0.4px;opacity:0.5;cursor:default;pointer-events:none;background:#f8fafc;color:#94a3b8;border-color:#e2e8f0">모바일 ' + label + ' 미발행</span>' +
  '</div>';
}

function buildPreviewBannerHtml(c, qDraft, selectedType) {
  if (qDraft) {
    return '<div id="preview-type-banner" class="preview-type-banner">' +
      '<span><b>● [' + esc(selectedType) + ' · 작성 초안 미리보기]</b> 현재 입력된 금액(' + won(qDraft.total || 0) + ')으로 렌더링된 화면입니다.</span>' +
      badge('발행 전 초안', 'orange') +
    '</div>';
  }
  const targetMeta = selectedType === '최종견적' ? c.finalQuote : c.roughQuote;
  if (targetMeta) {
    return '<div id="preview-type-banner" class="preview-type-banner">' +
      '<span><b>● [' + esc(selectedType) + ' v' + targetMeta.version + ' · 정식 발행본]</b> 총 <b>' + won(targetMeta.totalPrice) + '</b> · 발행일 ' + esc(targetMeta.date || '-') + (targetMeta.viewed ? ' · 고객 열람완료' : ' · 고객 미열람') + '</span>' +
      '<div style="display:flex;gap:6px;align-items:center">' +
        badge('정식 발행본', selectedType === '최종견적' ? 'green' : '') +
      '</div>' +
    '</div>';
  }
  return '<div id="preview-type-banner" class="preview-type-banner is-sim">' +
    '<span><b>○ [' + esc(selectedType) + ' · 화면 예시 미리보기]</b> 아직 정식 ' + esc(selectedType) + '이 발행되지 않아 기존 견적 데이터를 기준으로 ' + esc(selectedType) + ' 화면 구성을 미리 보여드립니다.</span>' +
  '</div>';
}

function renderSendRightPreview() {
  const box = $('#send-right-stage');
  if (!box || !sendState) return;

  if (sendState.previewTab === 'rough' || sendState.previewTab === 'final' || sendState.previewTab === 'quote' || sendState.previewTab === 'login') {
    const viewParam = sendState.previewTab === 'login' ? 'login' : 'quote';
    const typeParam = sendState.previewTab === 'final' ? '최종견적' : (sendState.previewTab === 'rough' ? '가견적' : (sendState.quoteType || '가견적'));
    const targetMeta = typeParam === '최종견적' ? sendState.finalQuote : sendState.roughQuote;
    const subNote = viewParam === 'login'
      ? '고객 본인 이름 + 휴대폰 번호 입력 화면'
      : (targetMeta ? (typeParam + ' 정식 발행본 (v' + targetMeta.version + ' · ' + won(targetMeta.totalPrice) + ')') : (typeParam + ' 화면 예시 미리보기 (미발행)'));
    box.innerHTML = '<div style="text-align:center;font-size:11px;color:#52637a;margin-bottom:6px;font-weight:600">' + esc(subNote) + '</div>' +
      '<div style="display:flex;justify-content:center"><div class="mobile-iframe-frame" style="width:100%;max-width:368px;height:min(600px,66dvh);min-height:430px;border-width:5px"><iframe title="고객 모바일 견적서 미리보기" src="/quote.html?preview=1&embed=1&projectId=' + sendState.cid + '&type=' + encodeURIComponent(typeParam) + '&view=' + viewParam + '"></iframe></div></div>';
    return;
  }

  const msgText = esc(sendState.message || '');
  const quoteLink = esc(sendState.quoteUrl || '');
  if (sendState.channel === 'kakao') {
    box.innerHTML = '<div class="kakao-room">' +
      '<div class="kakao-date-chip"><span>카카오 알림톡 발송 화면 미리보기 · ' + esc(sendState.quoteType) + '</span></div>' +
      '<div class="kakao-msg-row">' +
        '<div class="kakao-avatar">KCC</div>' +
        '<div class="kakao-bubble-col">' +
          '<div class="kakao-sender">KCC홈씨씨 파트너 · 라이프앤조이</div>' +
          '<div class="kakao-card">' +
            '<div class="kakao-card-top"><b>알림톡 도착 (' + esc(sendState.quoteType) + ')</b><span>kakao</span></div>' +
            '<div class="kakao-card-body"><pre id="live-msg-preview">' + msgText + '</pre></div>' +
            '<a class="kakao-card-btn" href="' + quoteLink + '" target="_blank" rel="noopener noreferrer">나의 모바일 ' + esc(sendState.quoteType) + ' 확인하기 ↗</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  } else {
    box.innerHTML = '<div class="sms-room">' +
      '<div class="sms-room-head"><b>문자 메시지 (LMS) 미리보기 · ' + esc(sendState.quoteType) + '</b><small>수신: ' + esc(sendState.recipientName) + ' (' + esc(sendState.recipientPhone) + ')</small></div>' +
      '<div class="sms-room-body">' +
        '<div class="sms-bubble"><pre id="live-msg-preview">[Web발신]\n' + msgText + '</pre></div>' +
        '<div style="margin-top:12px;text-align:right"><a class="btn sm soft" href="' + quoteLink + '" target="_blank" rel="noopener noreferrer">' + icon('external') + '고객 로그인 화면 직접 열어보기</a></div>' +
      '</div>' +
    '</div>';
  }
}

async function openSendQuote(id, preferredType = '', quoteId = null, programType = '') {
  const c = accessibleC(id);
  if (!c) return;
  if (!c.quote && !(Array.isArray(c.publishedQuotes) && c.publishedQuotes.length > 0)) {
    toast('발행된 견적이 없습니다. 먼저 견적서를 작성·발행해 주세요.');
    return;
  }

  let previewData = null;
  try {
    const params = new URLSearchParams();
    if (preferredType) params.set('type', preferredType);
    if (quoteId) params.set('quoteId', String(quoteId));
    const qs = params.toString() ? ('?' + params.toString()) : '';
    const res = await apiFetch('/api/quotes/by-project/' + c.id + '/preview' + qs);
    if (res.ok) previewData = await res.json();
  } catch {}

  const availList = Array.isArray(previewData?.available_quotes) ? previewData.available_quotes : [];
  const exactById = quoteId
    ? (availList.find(q => Number(q.id) === Number(quoteId) || Number(q.version) === Number(quoteId))
      || (Array.isArray(c.publishedQuotes) ? c.publishedQuotes.find(pq => Number(pq.id) === Number(quoteId) || Number(pq.version) === Number(quoteId)) : null))
    : null;

  const roughQuote = previewData?.rough_quote || (c.roughQuote ? { id: c.roughQuote.id, version: c.roughQuote.version, quote_type: '가견적', total_price: c.roughQuote.totalPrice, access_token: c.roughQuote.token } : null);
  const finalQuote = previewData?.final_quote || (c.finalQuote ? { id: c.finalQuote.id, version: c.finalQuote.version, quote_type: '최종견적', total_price: c.finalQuote.totalPrice, access_token: c.finalQuote.token } : null);

  let chosenMeta = null;
  if (exactById) {
    chosenMeta = {
      id: exactById.id || exactById.version,
      version: exactById.version || exactById.id,
      quote_type: exactById.quote_type || exactById.quoteType || preferredType || '가견적',
      total_price: exactById.total_price ?? exactById.totalPrice ?? c.quote,
      access_token: exactById.access_token || exactById.token || '',
    };
  } else if (preferredType === '최종견적' && finalQuote) chosenMeta = finalQuote;
  else if (preferredType === '가견적' && roughQuote) chosenMeta = roughQuote;
  else chosenMeta = finalQuote || roughQuote;

  const qType = chosenMeta?.quote_type || previewData?.quote?.quote_type || c.quoteType || '가견적';
  const resolvedProg = programType || exactById?.program_type || exactById?.programType || previewData?.quote?.program_type || 'standard';
  const quoteUrl = location.origin + (resolvedProg === 'greenhome' ? '/quote-green.html' : '/quote.html');
  const totalPrice = chosenMeta?.total_price || previewData?.quote?.total_price || c.quote;
  const rawPhone = previewData?.customer_phone_raw || c.phone || '';
  const dispatches = previewData?.dispatches || [];
  const isLiveApi = Boolean(previewData?.messaging_live);
  const messagingStatus = previewData?.messaging_status || {
    live: isLiveApi,
    smsReady: isLiveApi,
    kakaoReady: false,
    provider: isLiveApi ? 'webhook' : 'simulation'
  };
  const defaultTpl = qType === '최종견적' ? 'final' : 'basic';

  sendState = {
    cid: c.id,
    channel: 'sms',
    tpl: defaultTpl,
    previewTab: 'message',
    recipientName: c.name,
    recipientPhone: rawPhone,
    quoteId: chosenMeta?.id || null,
    quoteType: qType,
    totalPrice,
    product: c.product || '창호',
    quoteUrl,
    roughQuote,
    finalQuote,
    dispatches,
    isLiveApi,
    messagingStatus,
    message: makeSendTemplate(defaultTpl, c.name, c.product || '창호', qType, totalPrice, quoteUrl)
  };

  renderSendDialog();
}

function getMessagingProviderLabel(provider) {
  if (provider === 'barobill') return '바로빌(Barobill)';
  if (provider === 'aligo') return '알리고(Aligo)';
  if (provider === 'phone_bridge') return '폰 브릿지(휴대폰)';
  if (provider === 'webhook' || provider === 'kakao_webhook' || provider === 'sms_webhook') return '웹훅 API';
  return '미연결';
}

function renderSendDialog() {
  if (!sendState) return;
  const s = sendState;
  const ms = s.messagingStatus || {};
  const smsHref = 'sms:' + encodeURIComponent(s.recipientPhone.replace(/[^\d+]/g, '')) + '?body=' + encodeURIComponent(s.message);

  const logsHtml = s.dispatches.length
    ? s.dispatches.slice(0, 5).map(d =>
        '<div class="dispatch-log-item">' +
          badge(d.channel === 'kakao' ? '알림톡' : '문자', d.channel === 'kakao' ? 'orange' : '') +
          '<div class="grow"><b>' + esc(d.recipient_name) + ' (' + esc(d.recipient_phone) + ')</b><small style="display:block;color:#8a97ab">' + esc(d.sent_at) + ' · 발송자 ' + esc(d.sent_by) + '</small></div>' +
          (d.status === 'failed'
            ? badge('발송실패', 'red')
            : badge(d.provider === 'simulation' ? '발송기록됨' : '실발송완료', d.provider === 'simulation' ? 'gray' : 'green')) +
        '</div>'
      ).join('')
    : '<div class="notice-text">아직 발송한 내역이 없습니다. 위에서 채널을 선택해 첫 견적 안내를 발송해보세요.</div>';

  const displayVer = (qObj) => qObj ? (qObj.type_version || qObj.typeVersion || qObj.version || 1) : 1;
  const roughCardHtml = '<button type="button" class="quote-type-card rough ' + (s.quoteType === '가견적' ? 'active' : '') + '" data-action="switch-send-quote-type" data-value="가견적">' +
    '<div class="qt-top"><b>가견적 (실측 전)</b>' + (s.roughQuote ? badge('v' + displayVer(s.roughQuote) + ' 발행됨', 'orange') : badge('미발행', 'gray')) + '</div>' +
    '<strong>' + (s.roughQuote ? won(s.roughQuote.total_price) : '발행 전 · 예시 미리보기') + '</strong>' +
    '<small>' + (s.roughQuote ? '클릭 시 가견적 링크·문구로 전환' : '클릭 시 우측에 가견적 예시 화면 표시') + '</small>' +
  '</button>';

  const finalCardHtml = '<button type="button" class="quote-type-card final ' + (s.quoteType === '최종견적' ? 'active' : '') + '" data-action="switch-send-quote-type" data-value="최종견적">' +
    '<div class="qt-top"><b>최종견적 (실측 확정)</b>' + (s.finalQuote ? badge('v' + displayVer(s.finalQuote) + ' 발행됨', 'green') : badge('미발행', 'gray')) + '</div>' +
    '<strong>' + (s.finalQuote ? won(s.finalQuote.total_price) : '발행 전 · 예시 미리보기') + '</strong>' +
    '<small>' + (s.finalQuote ? '클릭 시 최종견적 링크·문구로 전환' : '클릭 시 우측에 최종견적 예시 화면 표시') + '</small>' +
  '</button>';

  const kakaoStateBadge = ms.kakaoReady ? badge('실발송 연결됨', 'green') : badge('연동 필요', 'gray');
  const smsStateBadge = ms.smsReady ? badge('실발송 연결됨', 'green') : badge('연동 필요', 'gray');

  const body = '<div class="dialog-body"><div class="send-layout">' +
    '<section>' +
      '<div class="field"><label>1. 발송할 견적 구분 선택 (가견적 / 최종견적)</label>' +
        '<div class="quote-type-cards">' + roughCardHtml + finalCardHtml + '</div>' +
      '</div>' +
      '<div class="field"><label>2. 발송 수단 선택</label>' +
        '<div class="channel-cards">' +
          '<button type="button" class="channel-card sms ' + (s.channel === 'sms' ? 'active' : '') + '" data-action="switch-send-ch" data-value="sms">' +
            '<span class="ch-badge sms">LMS</span><div style="flex:1"><b>문자 메시지 (LMS)</b><small>장문 안내 문자 및 전용 링크 발송</small></div>' + smsStateBadge +
          '</button>' +
          '<button type="button" class="channel-card kakao ' + (s.channel === 'kakao' ? 'active' : '') + '" data-action="switch-send-ch" data-value="kakao">' +
            '<span class="ch-badge kakao">TALK</span><div style="flex:1"><b>카카오 알림톡 · 카톡</b><small>버튼형 모바일 견적 링크 발송</small></div>' + kakaoStateBadge +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div class="field-grid">' +
        '<div class="field"><label>고객 성함 (로그인 본인확인 기준)</label><input class="input" id="send-name" value="' + esc(s.recipientName) + '" readonly style="background:#f6f8fb"></div>' +
        '<div class="field"><label>수신 휴대폰 번호 <span>*</span></label><input class="input" id="send-phone" type="tel" value="' + esc(s.recipientPhone) + '" placeholder="010-0000-0000"></div>' +
      '</div>' +
      '<div class="field"><label>3. 안내 문구 템플릿 및 내용 편집</label>' +
        '<div class="tpl-chips">' +
          [['basic', '기본 견적 안내'], ['measure', '가견적 · 방문실측 안내'], ['final', '최종견적 확정 안내']].map(([k, l]) =>
            '<button type="button" class="tpl-chip ' + (s.tpl === k ? 'active' : '') + '" data-action="apply-send-tpl" data-value="' + k + '">' + l + '</button>'
          ).join('') +
        '</div>' +
        '<textarea class="input" id="send-message" style="min-height:165px;line-height:1.65;font-size:12px">' + esc(s.message) + '</textarea>' +
        '<p class="field-hint">고객은 링크 접속 후 <b>본인 이름(' + esc(s.recipientName) + ') + 휴대폰 번호</b>로 로그인해야 견적서를 볼 수 있습니다.</p>' +
      '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px">' +
        '<button type="button" class="btn ' + (s.channel === 'kakao' ? 'kakao-btn' : 'primary') + '" style="flex:1;min-height:42px" data-action="submit-send-quote">' +
          icon('send') + '[' + esc(s.quoteType) + '] ' + (s.channel === 'kakao' ? '카카오 알림톡 발송' : '문자 메시지 발송') +
        '</button>' +
        '<button type="button" class="btn soft" data-action="copy-send-msg">' + icon('copy') + '문구+링크 복사</button>' +
        '<a class="btn" href="' + smsHref + '">' + icon('phone') + '기기 문자앱</a>' +
      '</div>' +
      '<div class="divider"></div>' +
      '<h4 style="margin:0 0 10px;font-size:12px">최근 발송 이력 (' + s.dispatches.length + '건)</h4>' +
      logsHtml +
    '</section>' +
    '<aside class="send-preview-panel">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px;flex-wrap:wrap">' +
        '<b style="font-size:12px">실시간 미리보기</b>' +
        '<div class="seg-group">' +
          '<button type="button" class="seg-btn ' + (s.previewTab === 'message' ? 'active' : '') + '" data-action="send-preview-tab" data-value="message">' + (s.channel === 'kakao' ? '카톡 말풍선' : '문자 화면') + '</button>' +
          '<button type="button" class="seg-btn ' + (s.previewTab === 'rough' ? 'rough-active active' : '') + '" data-action="send-preview-tab" data-value="rough">가견적</button>' +
          '<button type="button" class="seg-btn ' + (s.previewTab === 'final' ? 'final-active active' : '') + '" data-action="send-preview-tab" data-value="final">최종견적</button>' +
          '<button type="button" class="seg-btn ' + (s.previewTab === 'login' ? 'active' : '') + '" data-action="send-preview-tab" data-value="login">로그인창</button>' +
        '</div>' +
      '</div>' +
      '<div id="send-right-stage"></div>' +
    '</aside>' +
  '</div></div>';

  const activeChReady = s.channel === 'kakao' ? ms.kakaoReady : ms.smsReady;
  const activeChProvider = s.channel === 'kakao' ? (ms.kakaoProvider || 'barobill') : (ms.smsProvider || 'aligo');
  const statusText = activeChReady
    ? ('● 실시간 발송 연결됨 (' + getMessagingProviderLabel(activeChProvider) + ')')
    : (s.isLiveApi
        ? '● 현재 채널 설정 미완료 (' + getMessagingProviderLabel(activeChProvider) + ' · 설정 확인 필요)'
        : '● 발송 API 미연결 (이력기록·복사 모드 · 설정>외부연동에서 바로빌/알리고 키 등록)');

  const footer = '<small>' + esc(statusText) + '</small>' +
    (isHqAdminUser() ? btn('카톡·문자 연동 설정', 'open-messaging-config', 'settings', 'soft') : '') +
    btn('가견적 크게 보기', 'preview', 'eye', 'soft', 'data-id="' + s.cid + '" data-type="가견적"') +
    btn('최종견적 크게 보기', 'preview', 'eye', 'soft', 'data-id="' + s.cid + '" data-type="최종견적"') +
    btn('닫기', 'close');

  openDialog('고객 모바일 견적서 발송 (문자 · 카카오톡)', body, footer, 'send-drawer', esc(s.recipientName) + ' 고객 · ' + esc(s.product) + ' [' + esc(s.quoteType) + ' ' + won(s.totalPrice) + ']', true);
  renderSendRightPreview();
}

let messagingStatusCache = null;

async function refreshMessagingStatus(shouldRender = false) {
  try {
    const res = await apiFetch('/api/settings/integrations');
    if (res.ok) {
      const data = await res.json();
      const msg = data.configs?.messaging || data.messaging || {};
      messagingStatusCache = msg.status || null;
      if (shouldRender && page === 'settings' && settingsTab === 'integrations') {
        render();
      }
      return msg;
    }
  } catch {}
  return null;
}

function syncMessagingProviderFields() {
  const form = $('#edit-form[data-submit="messaging-config"]');
  if (!form) return;
  const kakaoProv = form.querySelector('[name="kakaoProvider"]')?.value || 'barobill';
  const smsProv = form.querySelector('[name="smsProvider"]')?.value || 'aligo';
  form.querySelectorAll('[data-kakao-provider]').forEach(el => {
    const allowed = String(el.dataset.kakaoProvider || '').split(',').map(x => x.trim());
    el.style.display = allowed.includes(kakaoProv) ? '' : 'none';
  });
  form.querySelectorAll('[data-sms-provider]').forEach(el => {
    const allowed = String(el.dataset.smsProvider || '').split(',').map(x => x.trim());
    el.style.display = allowed.includes(smsProv) ? '' : 'none';
  });
  const smsOpt = $('#test-msg-channel option[value="sms"]');
  if (smsOpt) {
    smsOpt.textContent = smsProv === 'phone_bridge' ? '문자 (폰 브릿지)' : smsProv === 'webhook' ? '문자 (웹훅)' : '문자 (알리고)';
  }
}

async function openMessagingIntegrationDialog() {
  let cfg = {
    enabled: false,
    kakaoProvider: 'barobill',
    smsProvider: 'aligo',
    senderPhone: '1588-0000',
    barobillCertKey: '',
    barobillCorpNum: '',
    barobillUserId: '',
    barobillYellowId: '',
    barobillTestMode: false,
    kakaoTemplateName: '',
    kakaoTemplateNameMeasure: '',
    kakaoTemplateNameFinal: '',
    kakaoButtonName: '',
    kakaoFailoverSms: true,
    aligoApiKey: '',
    aligoUserId: '',
    aligoTestMode: false,
    bridgeSecret: '',
    hasBridgeSecret: false,
    bridgeStatus: null,
    smsWebhookUrl: '',
    kakaoWebhookUrl: '',
    webhookApiKey: '',
    msgTemplateBasic: '',
    msgTemplateFinal: '',
    customerReceiptSmsEnabled: false,
    customerReceiptKakaoEnabled: false,
    kakaoTemplateNameReceipt: '',
    msgTemplateCustomerReceipt: '',
    econtractAutoSmsEnabled: false,
    msgTemplateEcontract: '',
    status: null
  };
  try {
    const res = await apiFetch('/api/settings/integrations');
    if (res.ok) {
      const data = await res.json();
      const loaded = data.configs?.messaging || data.messaging;
      if (loaded) {
        cfg = { ...cfg, ...loaded };
        messagingStatusCache = loaded.status || null;
      }
    }
  } catch {}

  const st = cfg.status || {};
  const statusLine = st.live
    ? `<div class="notice-text" style="margin-bottom:12px;background:#ecfdf5;border-color:#a7f3d0;color:#065f46"><b>실발송 연결 상태:</b> 카카오(${esc(getMessagingProviderLabel(cfg.kakaoProvider))}) ${st.kakaoReady ? '준비됨' : '미완성'} · 문자(${esc(getMessagingProviderLabel(cfg.smsProvider))}) ${st.smsReady ? '준비됨' : '미완성'}</div>`
    : '<div class="notice-text" style="margin-bottom:12px">카카오 알림톡은 <b>바로빌(Barobill)</b>, 문자(SMS/LMS)는 <b>알리고(Aligo)</b> 기준으로 각각 인증 정보를 입력하고 <b>실시간 외부 API 발송 활성화</b>를 체크하세요.</div>';

  const bs = cfg.bridgeStatus || {};
  const hb = bs.heartbeat || null;
  const hbAlive = hb?.lastPollAt && (Date.now() - hb.lastPollAt < 30000);
  const hbLine = hb?.lastPollAt
    ? (hbAlive
        ? `연결됨 (${esc(hb.deviceName || '휴대폰')} · 방금 전 폴링)`
        : `마지막 연결: ${esc(hb.deviceName || '휴대폰')} (${new Date(hb.lastPollAt).toLocaleTimeString('ko-KR')})`)
    : '아직 휴대폰 브릿지 앱 연결 이력이 없습니다.';
  const bridgeOrigin = (typeof location !== 'undefined' && (location.hostname === 'localhost' || location.hostname === '127.0.0.1'))
    ? 'https://pleasant-grouse-295.convex.site'
    : 'https://savory-hedgehog-927.convex.site';

  openDialog(
    '문자(폰 브릿지·알리고) · 카카오 알림톡(바로빌) 연동 설정',
    '<form id="edit-form" data-submit="messaging-config"><div class="dialog-body">' +
      statusLine +
      '<label class="checkline" style="margin-bottom:14px"><input type="checkbox" name="enabled" ' + (cfg.enabled ? 'checked' : '') + '> <b>실시간 외부 API 발송 활성화 (해제 시 발송 이력만 기록)</b></label>' +
      '<div class="field-grid">' +
        field('사전 등록 발신 대표번호 (문자/대체문자 공용)', 'senderPhone', cfg.senderPhone || '1588-0000', 'tel') +
        '<div class="field"><label for="kakaoProvider">카카오 알림톡 대행사</label><select class="input" id="kakaoProvider" name="kakaoProvider" onchange="syncMessagingProviderFields()">' +
          '<option value="barobill"' + (cfg.kakaoProvider === 'barobill' ? ' selected' : '') + '>바로빌 (Barobill)</option>' +
          '<option value="aligo"' + (cfg.kakaoProvider === 'aligo' ? ' selected' : '') + '>알리고 (Aligo)</option>' +
          '<option value="webhook"' + (cfg.kakaoProvider === 'webhook' ? ' selected' : '') + '>커스텀 웹훅 (Webhook)</option>' +
        '</select></div>' +
      '</div>' +

      '<div style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:12px;margin-bottom:14px">' +
        '<b style="font-size:12.5px;color:#92400e;display:block;margin-bottom:10px">1. 카카오 알림톡 연동 (바로빌 기준)</b>' +
        '<div data-kakao-provider="barobill">' +
          '<div class="field-grid">' +
            field('바로빌 연동인증키 (CERTKEY)' + (cfg.hasBarobillCertKey ? ' · 등록됨' : ''), 'barobillCertKey', cfg.barobillCertKey || '', 'password') +
            field('사업자등록번호 (숫자 10자리 · CorpNum)', 'barobillCorpNum', cfg.barobillCorpNum || '') +
          '</div>' +
          '<div class="field-grid">' +
            field('바로빌 회원 아이디 (SenderID)', 'barobillUserId', cfg.barobillUserId || '') +
            field('카카오톡 채널 아이디 (YellowId · 예: @채널명)', 'barobillYellowId', cfg.barobillYellowId || '') +
          '</div>' +
          '<label class="checkline" style="margin:2px 0 10px"><input type="checkbox" name="barobillTestMode" ' + (cfg.barobillTestMode ? 'checked' : '') + '> <span>바로빌 테스트 서버(testws.baroservice.com) 사용</span></label>' +
        '</div>' +
        '<div data-kakao-provider="aligo">' +
          field('카카오 발신프로필키 (SenderKey)', 'barobillYellowId', cfg.barobillYellowId || '') +
        '</div>' +
        '<div data-kakao-provider="barobill,aligo">' +
          '<div class="field-grid">' +
            field('승인 알림톡 템플릿명 (기본·가견적)', 'kakaoTemplateName', cfg.kakaoTemplateName || '') +
            field('방문실측 안내 템플릿명 (선택)', 'kakaoTemplateNameMeasure', cfg.kakaoTemplateNameMeasure || '') +
          '</div>' +
          '<div class="field-grid">' +
            field('최종견적 확정 템플릿명 (선택)', 'kakaoTemplateNameFinal', cfg.kakaoTemplateNameFinal || '') +
            field('알림톡 웹링크 버튼명 (버튼 있을 때만 입력)', 'kakaoButtonName', cfg.kakaoButtonName || '') +
          '</div>' +
          '<label class="checkline" style="margin:4px 0 0"><input type="checkbox" name="kakaoFailoverSms" ' + (cfg.kakaoFailoverSms !== false ? 'checked' : '') + '> <span>알림톡 실패 시 문자(LMS) 자동 대체발송</span></label>' +
        '</div>' +
        '<div data-kakao-provider="webhook">' +
          field('카카오 알림톡 발송 Webhook URL', 'kakaoWebhookUrl', cfg.kakaoWebhookUrl || '', 'url') +
        '</div>' +
      '</div>' +

      '<div style="background:#f8fafc;border:1px solid var(--line);border-radius:10px;padding:12px;margin-bottom:14px">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px">' +
          '<b style="font-size:12.5px;color:var(--navy)">2. 문자 메시지 (SMS/LMS) 연동</b>' +
          '<select class="input" name="smsProvider" onchange="syncMessagingProviderFields()" style="width:195px;height:32px;padding:0 8px">' +
            '<option value="phone_bridge"' + (cfg.smsProvider === 'phone_bridge' ? ' selected' : '') + '>폰 브릿지 (내 휴대폰 연결)</option>' +
            '<option value="aligo"' + (cfg.smsProvider === 'aligo' ? ' selected' : '') + '>알리고 (Aligo)</option>' +
            '<option value="webhook"' + (cfg.smsProvider === 'webhook' ? ' selected' : '') + '>커스텀 웹훅</option>' +
          '</select>' +
        '</div>' +
        '<div data-sms-provider="phone_bridge">' +
          '<div style="display:flex;gap:8px;align-items:flex-end;margin-bottom:8px">' +
            '<div style="flex:1">' + field('브릿지 시크릿 키 (Bridge Secret)' + (cfg.hasBridgeSecret ? ' · 등록됨' : ''), 'bridgeSecret', cfg.bridgeSecret || '', 'text') + '</div>' +
            '<button type="button" class="btn soft" style="height:40px;margin-bottom:12px" data-action="gen-bridge-secret">자동 생성</button>' +
          '</div>' +
          '<div class="notice-text" style="margin:0;font-size:12px;line-height:1.55">' +
            '<b>연결 상태:</b> ' + hbLine + (bs.pendingCount ? ` · 대기 ${bs.pendingCount}건` : '') + '<br>' +
            '<b>휴대폰 브릿지 앱(KCC 문자연동) 설정값</b> ' +
            '<a class="link-chip" href="https://github.com/jihoon3813-commits/kcc-lifen/releases/latest/download/kcc-sms-bridge.apk" target="_blank" rel="noopener">APK 다운로드</a><br>' +
            '• 서버 URL: <code>' + esc(bridgeOrigin) + '</code> <button type="button" class="link-chip" data-action="copy-bridge-url" data-url="' + esc(bridgeOrigin) + '">복사</button><br>' +
            '• 시크릿 키: 위 입력란에 설정 후 <b>연동 설정 저장</b>을 눌러 주세요. (알리고 키/IP 설정 없이 폰 유심으로 바로 발송됩니다.)' +
          '</div>' +
        '</div>' +
        '<div data-sms-provider="aligo">' +
          '<div class="field-grid">' +
            field('알리고 API Key' + (cfg.hasAligoApiKey ? ' · 등록됨' : ''), 'aligoApiKey', cfg.aligoApiKey || '', 'password') +
            field('알리고 사용자 ID (user_id)', 'aligoUserId', cfg.aligoUserId || '') +
          '</div>' +
          '<label class="checkline" style="margin:2px 0 0"><input type="checkbox" name="aligoTestMode" ' + (cfg.aligoTestMode ? 'checked' : '') + '> <span>알리고 테스트 모드(testmode_yn=Y · 실제 과금/수신 없음)</span></label>' +
        '</div>' +
        '<div data-sms-provider="webhook">' +
          field('문자(LMS/SMS) 발송 Webhook URL', 'smsWebhookUrl', cfg.smsWebhookUrl || '', 'url') +
          field('웹훅 Bearer 인증키 (선택)', 'webhookApiKey', cfg.webhookApiKey || '', 'password') +
        '</div>' +
      '</div>' +

      '<div style="background:#f8fafc;border:1px solid var(--line);border-radius:10px;padding:12px;margin-bottom:14px">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap">' +
          '<b style="font-size:12.5px;color:var(--navy)">3. 문자 · 카카오 알림톡 공통 발송 문구</b>' +
          '<button type="button" class="btn sm soft" data-action="reset-msg-templates">기본 문구 복원</button>' +
        '</div>' +
        '<div class="notice-text" style="margin:0 0 10px;font-size:11.5px;line-height:1.55">' +
          '견적 발송 모달의 <b>문자·카톡 기본 문구</b>에 공통 적용됩니다. ' +
          '사용 가능한 치환 변수: <code>#{고객명}</code> <code>#{견적구분}</code> <code>#{예상금액}</code> <code>#{견적링크}</code> <code>#{상품명}</code>' +
        '</div>' +
        '<div class="field" style="margin-bottom:10px">' +
          '<label for="msgTemplateBasic">가견적 공통 문구 (문자 · 카톡)</label>' +
          '<textarea class="input" id="msgTemplateBasic" name="msgTemplateBasic" style="min-height:145px;line-height:1.6;font-size:12px">' + esc(cfg.msgTemplateBasic || DEFAULT_QUOTE_MESSAGE_TEMPLATES.basic) + '</textarea>' +
        '</div>' +
        '<div class="field" style="margin-bottom:0">' +
          '<label for="msgTemplateFinal">최종견적 공통 문구 (문자 · 카톡)</label>' +
          '<textarea class="input" id="msgTemplateFinal" name="msgTemplateFinal" style="min-height:145px;line-height:1.6;font-size:12px">' + esc(cfg.msgTemplateFinal || DEFAULT_QUOTE_MESSAGE_TEMPLATES.final) + '</textarea>' +
        '</div>' +
      '</div>' +

      '<div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:12px;margin-bottom:14px">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap">' +
          '<b style="font-size:12.5px;color:#166534">4. 고객 상담신청 자동 접수 안내 (문자 · 카톡)</b>' +
          '<button type="button" class="btn sm soft" data-action="reset-customer-receipt-template">기본 문구 복원</button>' +
        '</div>' +
        '<div style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:10px">' +
          '<label class="checkline"><input type="checkbox" name="customerReceiptSmsEnabled" ' + (cfg.customerReceiptSmsEnabled ? 'checked' : '') + '> <b>접수 시 고객에게 문자(LMS) 자동 발송</b></label>' +
          '<label class="checkline"><input type="checkbox" name="customerReceiptKakaoEnabled" ' + (cfg.customerReceiptKakaoEnabled ? 'checked' : '') + '> <b>접수 시 고객에게 카카오 알림톡 자동 발송</b></label>' +
        '</div>' +
        field('접수 안내 알림톡 템플릿명 (카톡 발송 시 선택)', 'kakaoTemplateNameReceipt', cfg.kakaoTemplateNameReceipt || '') +
        '<div class="notice-text" style="margin:0 0 10px;font-size:11.5px;line-height:1.55">' +
          '랜딩페이지에서 고객이 상담을 신청하면 고객 휴대폰으로 자동 발송됩니다. ' +
          '사용 가능한 치환 변수: <code>#{고객명}</code> <code>#{접수번호}</code> <code>#{관심상품}</code> <code>#{설치지역}</code> <code>#{대표번호}</code>' +
        '</div>' +
        '<div class="field" style="margin-bottom:0">' +
          '<label for="msgTemplateCustomerReceipt">상담신청 접수 완료 안내 문구 (수정 가능)</label>' +
          '<textarea class="input" id="msgTemplateCustomerReceipt" name="msgTemplateCustomerReceipt" style="min-height:165px;line-height:1.6;font-size:12px">' + esc(cfg.msgTemplateCustomerReceipt || DEFAULT_CUSTOMER_RECEIPT_TEMPLATE) + '</textarea>' +
        '</div>' +
      '</div>' +

      '<div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:12px;margin-bottom:14px">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap">' +
          '<b style="font-size:12.5px;color:#1e3a8a">5. 시공 전자계약서(전자서명) 고객 안내 (문자 · 카톡)</b>' +
          '<button type="button" class="btn sm soft" data-action="reset-econtract-template">기본 문구 복원</button>' +
        '</div>' +
        '<div style="display:flex;gap:14px;flex-wrap:wrap;margin-bottom:10px">' +
          '<label class="checkline"><input type="checkbox" name="econtractAutoSmsEnabled" ' + (cfg.econtractAutoSmsEnabled ? 'checked' : '') + '> <b>전자계약서 발행 시 고객에게 문자(LMS) 자동 발송</b></label>' +
        '</div>' +
        '<div class="notice-text" style="margin:0 0 10px;font-size:11.5px;line-height:1.55">' +
          '시공 전자계약서 발행 시 고객에게 전자서명 안내 문자를 발송할 때 사용됩니다. ' +
          '사용 가능한 치환 변수: <code>#{고객명}</code> <code>#{계약번호}</code> <code>#{계약방식}</code> <code>#{계약금액}</code> <code>#{시공예정일}</code> <code>#{계약링크}</code> <code>#{대표번호}</code>' +
        '</div>' +
        '<div class="field" style="margin-bottom:0">' +
          '<label for="msgTemplateEcontract">시공 전자계약서(전자서명) 안내 문구 (수정 가능)</label>' +
          '<textarea class="input" id="msgTemplateEcontract" name="msgTemplateEcontract" style="min-height:190px;line-height:1.6;font-size:12px">' + esc(cfg.msgTemplateEcontract || DEFAULT_ECONTRACT_MSG_TEMPLATE) + '</textarea>' +
        '</div>' +
      '</div>' +

      '<div style="background:#f1f5f9;border:1px solid var(--line);border-radius:10px;padding:12px">' +
        '<b style="font-size:12px;display:block;margin-bottom:8px">연동 테스트 발송 (선택)</b>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">' +
          '<select class="input" id="test-msg-channel" style="width:150px"><option value="sms">문자 (알리고)</option><option value="kakao">알림톡 (바로빌)</option></select>' +
          '<input class="input" id="test-msg-phone" type="tel" placeholder="수신 테스트 번호 (010-0000-0000)" style="flex:1;min-width:170px">' +
          '<button type="button" class="btn soft" data-action="test-messaging-send">' + icon('send') + '테스트 발송</button>' +
        '</div>' +
      '</div>' +
    '</div><div class="dialog-footer">' + btn('닫기', 'close') + '<button type="submit" class="btn primary">연동 설정 저장</button></div></form>',
    '', '', '고객 모바일 견적서 발송 채널 관리'
  );
  syncMessagingProviderFields();
}

let page='customers', navSyncing=false, navSyncSeq=0, customerTab='all', quoteTab='all', greenQuoteTab='all', contractTab='all', paymentTab='all', paymentQuery='', settingsTab='labels', role='본사 관리자', query='', stageFilter='', productFilter='', partnerFilter='', sourceFilter='', linkFilter='', periodFilter='all', sortOrder='new', productLinkCatFilter='all', productLinkQuery='', selected=new Set(), selectedQuotes=new Set(), selectedGreenQuotes=new Set(), expandedQuoteInquiries=new Set(), detailId=null, detailTab='notes', editor=null, statsPeriod='30', restoreFocus=null, quotePreviewId=null;
let quoteConsultPhone = (()=>{try{return localStorage.getItem('kcc_quote_consult_phone')||'';}catch{return '';}})();
let quoteConsultManagerName = (()=>{try{return localStorage.getItem('kcc_quote_consult_manager')||'';}catch{return '';}})();
const menus=[['customers','고객관리','users'],['inquiries','문의관리','message'],['quotes','견적관리','file'],['greenQuotes','견적관리(그린홈)','file'],['contracts','계약관리','contract'],['econtracts','전자계약 관리','edit'],['products','상품관리','box'],['partners','파트너관리','building'],['stats','통계관리','chart'],['settings','설정','settings']];
let econtractTab = 'list';
let econtractFilter = 'all';
let econtractList = [];
let econtractTemplates = [];
let econtractLoading = false;
let selectedEcontracts = new Set();

document.addEventListener('change', e => {
  const t = e.target;
  if (!(t instanceof HTMLInputElement)) return;
  if (t.dataset.ecSelect !== undefined) {
    const no = String(t.dataset.ecSelect || '').trim();
    if (no) {
      if (t.checked) selectedEcontracts.add(no);
      else selectedEcontracts.delete(no);
      if (page === 'econtracts') render();
    }
  } else if (t.dataset.ecSelectAll !== undefined) {
    const cs = visibleCustomers();
    const visibleIds = new Set(cs.map(c => Number(c.id)));
    const shown = (econtractList || []).filter(ec => {
      if (!visibleIds.has(Number(ec.projectId))) return false;
      if (econtractFilter === 'pending') return ec.status === 'pending';
      if (econtractFilter === 'signed') return ec.status === 'signed' || ec.status === 'completed';
      return true;
    });
    if (t.checked) shown.forEach(ec => selectedEcontracts.add(ec.contractNo));
    else shown.forEach(ec => selectedEcontracts.delete(ec.contractNo));
    if (page === 'econtracts') render();
  }
});
let inquiryThreads = [];
let inquiryTotalUnread = 0;
let inquiryHeartbeat = null;
let inquirySelectedPhone = '';
let inquiryMessages = [];
let inquiryFilter = 'all';
let inquiryQuery = '';
let inquiryDraft = '';
let inquiryLoadingThreads = false;
let inquiryLoadingMessages = false;
let inquirySending = false;
let inquiryNewPhoneMode = false;
let inquiryNewPhoneInput = '';
let inquiryLastBgSyncAt = 0;
function getStages() {
  if (Array.isArray(db.stages) && db.stages.length) {
    return db.stages
      .map((s, idx) =>
        typeof s === 'string'
          ? { id: idx + 1, name: s, color: DEFAULT_STAGES.find(d => d.name === s)?.color || 'blue', sort_order: idx + 1 }
          : { ...s, id: s.id ?? (idx + 1), color: s.color || DEFAULT_STAGES.find(d => d.name === s.name)?.color || 'blue', sort_order: s.sort_order ?? s.sortOrder ?? (idx + 1) }
      )
      .sort((a, b) => (Number(a.sort_order) || 0) - (Number(b.sort_order) || 0) || (Number(a.id) || 0) - (Number(b.id) || 0));
  }
  return DEFAULT_STAGES.map(x => ({ ...x }));
}
function getStageNames() {
  return getStages().map(s => s.name);
}
function getContractStatuses() {
  if (Array.isArray(db.contractStatuses) && db.contractStatuses.length) {
    return [...db.contractStatuses].sort((a, b) => (Number(a.sort_order) || 0) - (Number(b.sort_order) || 0) || (Number(a.id) || 0) - (Number(b.id) || 0));
  }
  return DEFAULT_CONTRACT_STATUSES.map(x => ({ ...x }));
}
function getContractStatusNames() {
  return getContractStatuses().map(s => s.name);
}
const stageColor = s => {
  const customStage = getStages().find(st => st.name === s);
  if (customStage) return customStage.color === 'blue' ? '' : (customStage.color || '');
  const custom = getContractStatuses().find(st => st.name === s);
  if (custom) return custom.color === 'blue' ? '' : (custom.color || '');
  return ({'신규접수':'','상담중':'purple','가견적요청':'orange','가견적 생성함':'','견적링크 등록':'green','견적안내':'','실측예정':'green','최종견적':'purple','최종견적 생성함':'purple','계약진행':'green','계약완료':'green','시공완료':'gray','보류':'gray','접수완료':'','서류검토':'orange','서류보완':'red','보완요청':'red','심사중':'purple','승인':'green','약정완료':'green','반려':'gray','부결':'red','약정대기':'orange','은행정산대기':'orange','정산완료':'green','선금완료':'','수납완료':'green','초기납입완료':'green','결제완료':'green','결제대기':'orange','취소됨':'gray'}[s]||'');
};
const badge=(text,color=stageColor(text))=>`<span class="badge ${color}">${esc(text)}</span>`;
const btn=(label,action,ic='',kind='',data='')=>`<button class="btn ${kind}" data-action="${action}" ${data}>${ic?icon(ic):''}${label}</button>`;
const save=()=>localStorage.setItem(STORAGE_KEY,JSON.stringify(db));
const isCashContract=k=>Boolean(k&&k.type!=='렌탈');
function parseItemTimeMs(item) {
  if (!item) return NaN;
  const raw = item.createdAt || item.created_at || '';
  if (raw) {
    const s = String(raw).trim();
    const iso = (s.includes('T') && (s.endsWith('Z') || /[+-]\d{2}:?\d{2}$/.test(s)))
      ? s
      : (/^\d{4}-\d{2}-\d{2}$/.test(s) ? `${s}T09:00:00+09:00` : `${s.replace(' ', 'T')}+09:00`);
    const ms = Date.parse(iso);
    if (!Number.isNaN(ms)) return ms;
  }
  if (item.date && /^\d{4}-\d{2}-\d{2}$/.test(String(item.date).trim())) {
    const todayKst = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
    if (String(item.date).trim() === todayKst) return Date.now() - 60 * 1000;
  }
  return NaN;
}
function isNewWithin24h(item) {
  const ms = parseItemTimeMs(item);
  if (Number.isNaN(ms)) return false;
  const diff = Date.now() - ms;
  return diff >= -300000 && diff <= 24 * 60 * 60 * 1000;
}
function newLabelHtml(item) {
  return isNewWithin24h(item) ? '<span class="new-label" title="최근 24시간 이내 신규 신청">NEW</span>' : '';
}
function getNewContractSummary() {
  const cs = visibleCustomers();
  const visIds = new Set(cs.map(c => c.id));
  const visContracts = (db.contracts || []).filter(k => visIds.has(k.cid));
  const visApps = (db.applications || []).filter(a => visIds.has(a.cid));

  const cashNew = visContracts.filter(k => isCashContract(k) && isNewWithin24h(k)).length;
  const rentalContractNew = visContracts.filter(k => k.type === '렌탈' && isNewWithin24h(k)).length;
  const rentalAppNew = visApps.filter(a => isNewWithin24h(a)).length;
  const allContractNew = cashNew + rentalContractNew;

  const rentalNewKeys = new Set();
  visContracts.filter(k => k.type === '렌탈' && isNewWithin24h(k)).forEach(k => rentalNewKeys.add('cid:' + k.cid));
  visApps.filter(a => isNewWithin24h(a)).forEach(a => rentalNewKeys.add(a.cid ? ('cid:' + a.cid) : ('app:' + a.id)));
  const rentalUniqueNew = rentalNewKeys.size;

  return {
    cashNew,
    rentalContractNew,
    rentalAppNew,
    rentalUniqueNew,
    allContractNew,
    totalNew: cashNew + rentalUniqueNew
  };
}
const visibleCustomers=()=>{const u=getActiveUser();return isPartnerUser(u)?db.customers.filter(c=>c.partner===(u.org||'')):db.customers};
const findC=id=>db.customers.find(c=>c.id===Number(id));
const accessibleC=id=>visibleCustomers().find(c=>c.id===Number(id));
function toast(t){$('#toast').textContent=t;$('#toast').classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3200)}
function audit(id,text){(db.history[id]??=[]).unshift({date:now(),text,by:getActiveUser().name});save()}
function options(arr,value,placeholder=''){return (placeholder?`<option value="">${placeholder}</option>`:'')+arr.map(s=>`<option value="${esc(s)}" ${s===value?'selected':''}>${esc(s)}</option>`).join('')}
function field(label,name,value='',type='text',required=false){const isMoney=type==='money';return `<div class="field"><label for="${name}">${label}${required?' <span>*</span>':''}</label><input class="input${isMoney?' money':''}" id="${name}" name="${name}" type="${isMoney?'text':type}" ${isMoney?'inputmode="numeric" data-money="1"':''} value="${esc(isMoney?num(value):value)}" ${required?'required':''}></div>`}
function selectField(label,name,arr,value=''){return `<div class="field"><label for="${name}">${label}</label><select class="input" id="${name}" name="${name}">${options(arr,value)}</select></div>`}
const symbol=()=>'<span class="brand-symbol"><i></i><i></i><i></i><i></i></span>';
function renderLoginScreen(){
    document.body.classList.add('login-view');
    $('#app').innerHTML=`<div class="crm-login-wrap">
      <div class="crm-login-bg" aria-hidden="true"></div>
      <section class="crm-login-card" aria-label="관리자 로그인">
        <div class="crm-login-head">
          <div class="crm-login-logo">
            <img src="${ADMIN_LOGO_URL}" alt="KCC 홈씨씨">
          </div>
          <span class="crm-login-badge">CRM WORKSPACE 3.0</span>
          <h1>어드민 접속 로그인</h1>
          <p>본사 관리자, 등록 사용자 및 파트너 계정으로 로그인하세요.</p>
        </div>
        <form id="crm-login-form" class="crm-login-form" autocomplete="on">
          <div class="field">
            <label for="login-username">아이디 <span>*</span></label>
            <input class="input" id="login-username" name="username" type="text" placeholder="아이디를 입력하세요" autocomplete="username" required autofocus>
          </div>
          <div class="field">
            <label for="login-password">비밀번호 <span>*</span></label>
            <input class="input" id="login-password" name="password" type="password" placeholder="비밀번호를 입력하세요" autocomplete="current-password" required>
          </div>
          <div id="crm-login-error" class="crm-login-error" role="alert" hidden></div>
          <button type="submit" class="btn primary block crm-login-submit" id="crm-login-submit">로그인</button>
        </form>
        <div class="crm-login-foot">
          <div class="crm-login-notice">
            ${icon('shield','sm')}
            <span>등록된 <strong>본사 사용자</strong> 또는 <strong>파트너 계정</strong>만 접속할 수 있습니다.</span>
          </div>
          <small>© LIFE &amp; JOY · KCC HOMECC CRM 3.0</small>
        </div>
      </section>
    </div>`;
    const form=$('#crm-login-form');
    if(form){
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const usernameEl = $('#login-username');
        const passwordEl = $('#login-password');
        const errEl = $('#crm-login-error');
        const btnEl = $('#crm-login-submit');
        const username = (usernameEl?.value || '').trim();
        const password = (passwordEl?.value || '').trim();
        if (!username || !password) {
          if (errEl) { errEl.textContent = '아이디와 비밀번호를 모두 입력해 주세요.'; errEl.hidden = false; }
          return;
        }
        if (errEl) errEl.hidden = true;
        if (btnEl) { btnEl.disabled = true; btnEl.textContent = '로그인 중...'; }
        try {
          const res = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.token) {
            if (errEl) {
              errEl.textContent = data.error || '아이디 또는 비밀번호가 일치하지 않습니다.';
              errEl.hidden = false;
            }
            if (btnEl) { btnEl.disabled = false; btnEl.textContent = '로그인'; }
            return;
          }
          authToken = data.token;
          try { sessionStorage.setItem('kcc_auth_token', authToken); } catch {}
          if (!isSessionIsolated) {
            try { localStorage.setItem('kcc_auth_token', authToken); } catch {}
          }
          if (data.user) {
            const norm = normalizeUserRecord(data.user);
            activeUsername = norm.username;
            try { sessionStorage.setItem('kcc_active_username', activeUsername); } catch {}
            if (!isSessionIsolated) {
              try { localStorage.setItem('kcc_active_username', activeUsername); } catch {}
            }
            const rIdx = userRoster.findIndex(x => x.username === norm.username || Number(x.id) === Number(norm.id));
            if (rIdx !== -1) userRoster[rIdx] = norm;
            else userRoster.push(norm);
            role = isPartnerUser(norm) ? '파트너 관리자' : '본사 관리자';
          }
          await syncFromServer();
          document.body.classList.remove('login-view');
          render();
          startRealtimeSync();
          const activeU = getActiveUser();
          toast(`${activeU.name} (${activeU.org})님으로 로그인되었습니다.`);
        } catch (err) {
          if (errEl) {
            errEl.textContent = '서버 연결 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.';
            errEl.hidden = false;
          }
          if (btnEl) { btnEl.disabled = false; btnEl.textContent = '로그인'; }
        }
      });
    }
}
function render(){
    if(!authToken && !(isSessionIsolated && switchUserParam)){
      renderLoginScreen();
      return;
    }
    document.body.classList.remove('login-view');
    const activeU=getActiveUser();
    role=isPartnerUser(activeU)?'파트너 관리자':'본사 관리자';
    const allowedKeys=getUserAllowedMenuKeys(activeU);
    const allowedMenus=menus.filter(m=>allowedKeys.includes(m[0]));
    if(!allowedMenus.some(m=>m[0]===page))page=allowedMenus[0]?.[0]||'customers';
    const current=menus.find(m=>m[0]===page)||menus[0];
    const quickTabs=allowedMenus.slice(0,3);
    const isSecondaryPage=!quickTabs.some(t=>t[0]===page);
    const newSummary=getNewContractSummary();
    const pendingPayCount=(db.paymentOrders||[]).filter(o=>o.status==='pending').length;
    const isHqAdmin=activeU.role==='hq_admin';
    const rosterList=(userRoster.length?userRoster:(db.users||[]).map((u,i)=>normalizeUserRecord(u,i))).filter(u=>u.active!==false);
    $('#app').innerHTML=`<div class="app"><div class="sidebar-backdrop ${mobileNavOpen?'open':''}" data-action="close-nav" aria-hidden="true"></div><aside class="sidebar ${mobileNavOpen?'open':''}" id="app-sidebar" aria-label="전체 좌측 메뉴"><div class="brand"><div class="brand-top"><div class="brand-logo-card" style="background:#ffffff;padding:5px 9px;border-radius:6px;display:inline-flex;align-items:center;box-shadow:0 1px 4px rgba(0,0,0,0.18)"><img src="${ADMIN_LOGO_URL}" alt="KCC 홈씨씨" style="height:22px;width:auto;display:block;object-fit:contain"></div><button type="button" class="sidebar-close-btn" data-action="close-nav" aria-label="메뉴 닫기">${icon('close')}</button></div><small style="margin-left:0;margin-top:7px;display:block">CRM WORKSPACE</small></div><div class="workspace"><span>운영 파트너</span><strong>${esc(activeU.org==='라이프앤조이'?'(주)라이프앤조이':activeU.org)}</strong></div><div class="nav-label">WORKSPACE</div><nav>${allowedMenus.map(m=>`<button class="nav-btn ${page===m[0]?'active':''}" data-action="nav" data-page="${m[0]}" title="${m[1]}" aria-label="${m[1]}" ${page===m[0]?'aria-current="page"':''}>${icon(m[2])}<span>${m[1]}</span>${m[0]==='customers'?`<em>${visibleCustomers().length}</em>`:''}${m[0]==='inquiries'&&inquiryTotalUnread>0?`<em class="nav-red-count" title="미확인 문자 문의 ${inquiryTotalUnread}건">${inquiryTotalUnread}</em>`:''}${m[0]==='contracts'&&newSummary.totalNew>0?`<em class="nav-red-count" title="24시간 이내 신규신청 ${newSummary.totalNew}건">${newSummary.totalNew}</em>`:''}${m[0]==='payments'&&pendingPayCount>0?`<em title="결제대기 ${pendingPayCount}건">${pendingPayCount}</em>`:''}</button>`).join('')}</nav><div class="sidebar-bottom"><a class="nav-btn sidebar-home-link" href="/" target="_blank" rel="noopener noreferrer" title="메인페이지 바로가기 (새 창)" aria-label="메인페이지 바로가기">${icon('home')}<span>메인페이지 바로가기</span><em class="sidebar-ext-tag" aria-hidden="true">↗</em></a><div class="sidebar-mobile-user" data-action="my-profile" style="cursor:pointer" title="내 정보 / 비밀번호 수정"><div class="avatar">${esc((activeU.name||'관리').slice(-2))}</div><div><strong>${esc(activeU.name)}</strong><small>${esc(activeU.role_label)} · ${esc(activeU.org)}</small></div></div><div class="sidebar-note"><b><span class="dot"></span>운영 시스템</b>실시간 DB 및 권한 연동 중</div><div class="version"><span>KCC HOMECC</span><span>Ver. 3.0</span></div></div></aside><div class="shell"><header class="topbar"><div class="topbar-left"><button type="button" class="mobile-more-btn ${mobileNavOpen?'active-open':''}" data-action="toggle-nav" aria-controls="app-sidebar" aria-expanded="${mobileNavOpen}" aria-label="좌측 메뉴 더보기">${icon('menu')}<span>더보기</span></button><div class="breadcrumb"><span>${esc(activeU.org)}</span>${icon('chevron')}<b>${current[1]}</b></div>${navSyncing?`<span class="nav-refresh-pill" aria-live="polite">${icon('refresh','sm')}<span>새로고침 중...</span></span>`:''}</div><div class="top-actions">${isHqAdmin?`<select class="role-select" id="role-switch" aria-label="사용자 화면 전환">${rosterList.map(u=>`<option value="${esc(u.username)}" ${u.username===activeU.username?'selected':''}>${esc(u.name)} (${esc(u.role_label)})</option>`).join('')}</select>`:`<div class="header-partner-pill" title="현재 소속 파트너 계정">${icon('building','sm')}<strong>${esc(activeU.org)}</strong><small>(${esc(activeU.role_label)})</small></div>`}<button class="bell" data-action="notifications" aria-label="업무 알림">${icon('bell')}</button><a class="btn sm soft topbar-home-link" href="/" target="_blank" rel="noopener noreferrer" title="메인페이지 새 창에서 열기" style="padding:6px 10px;font-size:12px;gap:4px">${icon('home','sm')}<span>메인페이지</span></a><button type="button" class="btn sm soft ${navSyncing?'is-refreshing':''}" data-action="refresh-data" title="최신 데이터 새로고침" style="padding:6px 10px;font-size:12px;gap:4px">${icon('refresh','sm')}<span>${navSyncing?'새로고침 중':'새로고침'}</span></button><button type="button" class="btn sm soft" data-action="my-profile" title="내 정보 / 비밀번호 수정" style="padding:6px 10px;font-size:12px;gap:4px">${icon('edit','sm')}<span>내 정보</span></button><div class="user" data-action="my-profile" style="cursor:pointer" title="클릭하여 내 정보/비밀번호 수정"><div class="avatar">${esc((activeU.name||'관리').slice(-2))}</div><div><strong>${esc(activeU.name)}</strong><small>${esc(activeU.role_label)}</small></div></div><button type="button" class="btn sm" data-action="logout" title="로그아웃" style="padding:6px 10px;font-size:12px">로그아웃</button></div>${navSyncing?'<div class="nav-refresh-bar" aria-hidden="true"></div>':''}</header><main id="main">${({customers:customersPage,inquiries:inquiriesPage,quotes:quotesPage,greenQuotes:greenQuotesPage,contracts:contractsPage,econtracts:econtractsPage,payments:paymentsPage,products:productsPage,partners:partnersPage,stats:statsPage,settings:settingsPage}[page])()}<div class="page-footer"><span>© LIFE & JOY · KCC HOMECC CRM 3.0</span><span>실운영 데이터 연동 시스템</span></div></main><nav class="mobile-bottom-nav" aria-label="모바일 빠른 메뉴" style="grid-template-columns:repeat(${quickTabs.length+1},1fr)">${quickTabs.map(t=>`<button type="button" class="m-tab ${!mobileNavOpen&&page===t[0]?'active':''}" data-action="nav" data-page="${t[0]}" ${page===t[0]?'aria-current="page"':''}>${icon(t[2])}<span>${t[1]}</span>${t[0]==='inquiries'&&inquiryTotalUnread>0?`<span class="m-red-count">${inquiryTotalUnread}</span>`:''}${t[0]==='contracts'&&newSummary.totalNew>0?`<span class="m-red-count">${newSummary.totalNew}</span>`:''}</button>`).join('')}<button type="button" class="m-tab more-trigger ${mobileNavOpen||isSecondaryPage?'active':''} ${mobileNavOpen?'active-open':''}" data-action="toggle-nav" aria-controls="app-sidebar" aria-expanded="${mobileNavOpen}">${icon('grid')}<span>더보기</span></button></nav></div></div>`}
function pageHead(title,sub,actions='',eyebrow='WORKSPACE'){const todayLabel=new Date().toLocaleDateString('ko-KR',{year:'numeric',month:'2-digit',day:'2-digit',weekday:'long',timeZone:'Asia/Seoul'});return `<div class="page-head"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p>${sub}</p></div><div class="head-actions"><span class="date-label">${todayLabel}</span>${actions}</div></div>`}
function metric(label,value,unit,foot,ic,color='',action='',data=''){return `<${action?'button':'div'} class="metric ${color}" ${action?`data-action="${action}" ${data}`:''}><span class="metric-label">${label}</span><span class="metric-icon">${icon(ic)}</span><strong>${value}<small>${unit}</small></strong><span class="metric-foot">${foot}</span></${action?'button':'div'}>`}
function getChannelFilterOptions() {
  const set = new Set();
  visibleCustomers().forEach(c => {
    const ch = getCustomerChannel(c);
    if (ch) set.add(ch);
  });
  (db.landingLinks || []).forEach(ll => {
    if (ll.channel) set.add(ll.channel);
  });
  return [...set];
}
function getActivityState(item) {
  if (!item) return { kind: 'none', ts: 0 };
  const nowMs = Date.now();
  const DAY_MS = 24 * 60 * 60 * 1000;
  const rawC = item.createdAt || item.created_at || '';
  const rawU = item.updatedAt || item.updated_at || '';
  const cMs = rawC ? parseItemTimeMs({ createdAt: rawC }) : NaN;
  const uMs = rawU ? parseItemTimeMs({ createdAt: rawU }) : NaN;
  const maxTs = Math.max(Number.isNaN(cMs) ? 0 : cMs, Number.isNaN(uMs) ? 0 : uMs);
  const isUpdated24h = !Number.isNaN(uMs) && (nowMs - uMs >= -300000) && (nowMs - uMs <= DAY_MS) &&
    (Number.isNaN(cMs) || uMs - cMs > 2000);
  if (isUpdated24h) return { kind: 'updated', ts: uMs };
  const isNew24h = !Number.isNaN(cMs) && (nowMs - cMs >= -300000) && (nowMs - cMs <= DAY_MS);
  if (isNew24h) return { kind: 'new', ts: cMs };
  return { kind: 'none', ts: maxTs };
}
function getCustomerActivityState(c) {
  return getActivityState(c);
}
function getQuoteRowActivityState(c) {
  const latestQ = (c.publishedQuotes && c.publishedQuotes[0]) || c.finalQuote || c.roughQuote || null;
  const latestInq = Array.isArray(c.quoteInquiries) && c.quoteInquiries.length ? c.quoteInquiries[0] : null;
  const candidates = [getActivityState(c), getActivityState(latestQ), getActivityState(latestInq)];
  return candidates.reduce((best, cur) => {
    const bestActive = best.kind !== 'none';
    const curActive = cur.kind !== 'none';
    if (curActive !== bestActive) return curActive ? cur : best;
    return cur.ts > best.ts ? cur : best;
  }, { kind: 'none', ts: 0 });
}
function sortByActivityState(list, getStateFn, fallbackCmp) {
  return [...list].sort((a, b) => {
    const actA = getStateFn(a);
    const actB = getStateFn(b);
    const activeA = actA.kind !== 'none' ? 1 : 0;
    const activeB = actB.kind !== 'none' ? 1 : 0;
    if (activeA !== activeB) return activeB - activeA;
    if (actA.ts !== actB.ts) return actB.ts - actA.ts;
    return fallbackCmp ? fallbackCmp(a, b) : 0;
  });
}
function activityStripInfo(act, newTitle = '최근 24시간 이내 신규 등록') {
  if (!act || act.kind === 'none') return { cls: '', badge: '' };
  if (act.kind === 'updated') {
    return {
      cls: ' is-updated-24h',
      badge: ''
    };
  }
  return {
    cls: ' is-new-24h',
    badge: `<span class="cust-strip-badge is-new" title="${esc(newTitle)}">신규</span>`
  };
}
function filteredCustomers() {
  const qLow = query.trim().toLowerCase();
  const todayKst = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
  const weekAgoMs = Date.now() - 6 * 86400000;
  const weekAgoKst = new Date(weekAgoMs).toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
  return visibleCustomers().filter(c => {
    const ch = getCustomerChannel(c);
    if (qLow) {
      const hay = [c.name, c.phone, c.address, c.id, ch, c.source, c.adCampaign, c.partner].join(' ').toLowerCase();
      if (!hay.includes(qLow)) return false;
    }
    if (stageFilter && c.status !== stageFilter) return false;
    if (productFilter && c.product !== productFilter) return false;
    if (partnerFilter && c.partner !== partnerFilter) return false;
    if (sourceFilter && ch !== sourceFilter) return false;
    if (linkFilter && Number(c.landingLinkId) !== Number(linkFilter)) return false;
    if (periodFilter === 'today' && c.date !== todayKst) return false;
    if (periodFilter === '7' && c.date < weekAgoKst) return false;
    if (customerTab === 'mine' && c.owner !== getActiveUser().name) return false;
    if (customerTab === 'unassigned' && c.owner !== '미배정') return false;
    if (customerTab === 'unread' && !(c.quote > 0 && !c.viewed)) return false;
    if (customerTab === 'inquiries' && !(Array.isArray(c.quoteInquiries) && c.quoteInquiries.length > 0)) return false;
    return true;
  }).sort((a, b) => {
    if (sortOrder === 'old') return a.id - b.id;
    const actA = getCustomerActivityState(a);
    const actB = getCustomerActivityState(b);
    const activeA = actA.kind !== 'none' ? 1 : 0;
    const activeB = actB.kind !== 'none' ? 1 : 0;
    if (activeA !== activeB) return activeB - activeA;
    if (actA.ts !== actB.ts) return actB.ts - actA.ts;
    return b.date.localeCompare(a.date) || b.id - a.id;
  });
}
function displayQuoteVer(pq, list = null) {
  if (!pq) return 1;
  const tv = Number(pq.typeVersion || pq.type_version);
  if (tv > 0) return tv;
  if (Array.isArray(list) && list.length) {
    const t = pq.quoteType || '가견적';
    const sameType = list
      .filter(q => (q.quoteType || '가견적') === t)
      .slice()
      .sort((a, b) => (Number(a.version) || 0) - (Number(b.version) || 0));
    const idx = sameType.findIndex(q => (pq.id && q.id === pq.id) || Number(q.version) === Number(pq.version));
    if (idx >= 0) return idx + 1;
  }
  return Number(pq.version) || 1;
}
function renderCustomerRowQuoteChips(c) {
  if (!c || !c.quote) return '';
  const list = Array.isArray(c.publishedQuotes) && c.publishedQuotes.length ? c.publishedQuotes : [];
  if (list.length > 1) {
    const latestByType = {};
    list.forEach(pq => {
      const t = pq.quoteType || '가견적';
      if (!latestByType[t] || (Number(pq.version) || 0) > latestByType[t]) {
        latestByType[t] = Number(pq.version) || 0;
      }
    });
    const visible = list.slice(0, 4);
    const chips = visible.map(pq => {
      const t = pq.quoteType || '가견적';
      const v = displayQuoteVer(pq, list);
      const isGreen = pq.programType === 'greenhome' || pq.program_type === 'greenhome';
      const gTag = isGreen ? '(G)' : '';
      const isFinal = t === '최종견적';
      const isLatest = (Number(pq.version) || 0) === latestByType[t];
      const style = isFinal
        ? (isLatest ? 'background:#eef8f4;border-color:#a8dac6;color:#1f6853' : 'background:#f8fafc;border-color:#cbd5e1;color:#475569')
        : (isLatest ? '' : 'background:#f8fafc;border-color:#cbd5e1;color:#475569');
      return `<button class="link-chip"${style ? ` style="${style}"` : ''} data-action="preview" data-id="${c.id}" data-type="${esc(t)}" data-quote-id="${pq.id}">${esc(t)}${gTag} v${v} ↗</button>`;
    }).join('');
    const more = list.length > 4 ? `<button class="link-chip" data-action="customer" data-id="${c.id}">+${list.length - 4}건</button>` : '';
    return chips + more;
  }
  if (c.roughQuote && c.finalQuote) {
    const rgTag = (c.roughQuote.programType === 'greenhome' || c.roughQuote.program_type === 'greenhome') ? '(G)' : '';
    const fgTag = (c.finalQuote.programType === 'greenhome' || c.finalQuote.program_type === 'greenhome') ? '(G)' : '';
    return `<button class="link-chip" data-action="preview" data-id="${c.id}" data-type="가견적" data-quote-id="${c.roughQuote.id}">가견적${rgTag} ↗</button><button class="link-chip" style="background:#eef8f4;border-color:#a8dac6;color:#1f6853" data-action="preview" data-id="${c.id}" data-type="최종견적" data-quote-id="${c.finalQuote.id}">최종견적${fgTag} ↗</button>`;
  }
  const singleQ = list[0] || c.finalQuote || c.roughQuote;
  const qType = singleQ?.quoteType || c.quoteType || '가견적';
  const gTag = (singleQ?.programType === 'greenhome' || singleQ?.program_type === 'greenhome') ? '(G)' : '';
  const qIdAttr = singleQ?.id ? ` data-quote-id="${singleQ.id}"` : '';
  return `<button class="link-chip" data-action="preview" data-id="${c.id}" data-type="${esc(qType)}"${qIdAttr}>${esc(qType)}${gTag} ↗</button>`;
}
function customerRows(){const list=filteredCustomers();return list.length?list.map(c=>{const ll=findCustomerLandingLink(c);const ch=getCustomerChannel(c);const camp=c.adCampaign||ll?.name||'';const act=getCustomerActivityState(c);const stripCls=act.kind==='updated'?' is-updated-24h':(act.kind==='new'?' is-new-24h':'');const inqList=Array.isArray(c.quoteInquiries)?c.quoteInquiries:[];const latestInq=inqList[0]||null;const inqLineHtml=latestInq?`<div class="line"><span class="tag" style="background:#fff7ed;color:#c2410c;border-color:#fdba74">견적문의</span><div><p>${esc((latestInq.topics||[]).join(', ')||'견적 상담')}${latestInq.memo?` · "${esc(latestInq.memo)}"`:''}</p><small>${esc(latestInq.createdAtText||'')} · 희망시간: ${esc(latestInq.preferredTime||'상관없음')}</small></div></div>`:'';return `<article class="customer-row${stripCls}" data-action="customer" data-id="${c.id}" tabindex="0" aria-label="${esc(c.name)} 고객 상세"><input type="checkbox" data-select="${c.id}" ${selected.has(c.id)?'checked':''} aria-label="${c.name} 선택"><div><div class="row-top">${badge(c.status)}${badge(c.product,c.product==='주방'?'purple':(c.product==='욕실'||c.product==='그린홈60')?'green':'')}${c.label!=='일반'?badge(c.label,c.label==='긴급'?'red':c.label==='완료'?'green':'orange'):''}${inqList.length?`<span class="quote-inquiry-toggle" style="padding:2px 8px;font-size:11px;pointer-events:none">문의 ${inqList.length}건</span>`:''}<span class="row-code">No. ${c.id}</span><span class="row-code">${c.date.slice(5).replace('-','.')}</span></div><div class="name-line"><b>${esc(c.name)}</b><span>${esc(c.phone)}</span></div><div class="row-address">${icon('pin')}${esc(c.address)}</div><div class="row-meta"><span class="ch-pill ${channelTone(ch)}">${esc(ch)}</span>${camp?`<span style="color:#94a3b8;font-size:11px;font-weight:700">&gt;</span><span class="ch-campaign-label" title="유입 광고 캠페인/링크명">${esc(camp)}</span>`:''}<span>· ${esc(c.partner)}</span>${c.measure?`<span class="badge purple" style="font-size:11px;padding:2px 7px" title="실측일: ${esc(c.measure)}">실측 ${esc(c.measure.length>=10?c.measure.slice(5).replace('-','.'):c.measure)}</span>`:''}${c.build?`<span class="badge green" style="font-size:11px;padding:2px 7px" title="시공일: ${esc(c.build)}">시공 ${esc(c.build.length>=10?c.build.slice(5).replace('-','.'):c.build)}</span>`:''}</div></div><div class="row-activity">${inqLineHtml}<div class="line"><span class="tag">상담</span><div><p>${c.note?esc(c.note):'<span style="color:var(--muted)">등록된 상담 이력이 없습니다.</span>'}</p><small>${esc(c.noteMeta?.date||formatShortKstClient(c.createdAt)||(c.date?c.date.slice(5).replace('-','.'):''))} · ${esc(c.noteMeta?.by||c.owner)}</small></div></div><div class="line feedback"><span class="tag feedback">피드백</span><p>${c.feedback?esc(c.feedback):'<span style="color:var(--muted)">등록된 피드백이 없습니다.</span>'}</p></div></div><div class="row-end"><div class="row-owner"><span class="mini-avatar">${c.owner==='미배정'?'–':esc(c.owner.slice(-2))}</span>${esc(c.owner)}</div><div class="row-links">${renderCustomerRowQuoteChips(c)}${c.quote?`<button class="link-chip" style="background:#fffbeb;border-color:#f2d675;color:#855a00" data-action="send-quote" data-id="${c.id}">문자·카톡</button>`:''}<button class="link-chip" data-action="customer" data-id="${c.id}">상세보기</button></div><div class="row-bottom">${c.quote?(c.viewed?'● 고객 열람 완료':'○ 아직 열람하지 않음')+(c.dispatchCount?` · 발송 ${c.dispatchCount}회`:''):'견적 발행 전'}</div></div></article>`}).join(''):`<div class="empty">${icon('search')}<strong>조건에 맞는 고객이 없습니다.</strong>검색어나 필터를 변경해 주세요.</div>`}
function normalizePhoneDigitsClient(raw) {
  let d = String(raw || '').replace(/\D/g, '');
  if (d.startsWith('82') && d.length >= 11) d = '0' + d.slice(2);
  else if (d.startsWith('10') && (d.length === 9 || d.length === 10)) d = '0' + d;
  return d;
}

function findCustomerByPhone(rawPhone) {
  const target = normalizePhoneDigitsClient(rawPhone);
  if (!target || target.length < 8) return null;
  return (db.customers || []).find(c => normalizePhoneDigitsClient(c.phone) === target) || null;
}

function getSmsByteLength(text) {
  let bytes = 0;
  for (const ch of String(text || '')) {
    bytes += ch.charCodeAt(0) > 127 ? 2 : 1;
  }
  return bytes;
}

function formatInquiryTime(ts) {
  if (!ts) return '';
  const d = new Date(Number(ts));
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Seoul' });
}

function formatInquiryShortDateTime(ts) {
  if (!ts) return '';
  const d = new Date(Number(ts));
  if (Number.isNaN(d.getTime())) return '';
  const nowKst = new Date(Date.now() + 9 * 3600 * 1000);
  const msgKst = new Date(d.getTime() + 9 * 3600 * 1000);
  const sameDay =
    nowKst.getUTCFullYear() === msgKst.getUTCFullYear() &&
    nowKst.getUTCMonth() === msgKst.getUTCMonth() &&
    nowKst.getUTCDate() === msgKst.getUTCDate();
  if (sameDay) return formatInquiryTime(ts);
  return `${String(msgKst.getUTCMonth() + 1).padStart(2, '0')}.${String(msgKst.getUTCDate()).padStart(2, '0')}`;
}

function formatInquiryDateHeader(ts) {
  if (!ts) return '';
  const d = new Date(Number(ts));
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short', timeZone: 'Asia/Seoul' });
}

function getFilteredInquiryThreads() {
  const q = inquiryQuery.trim().toLowerCase();
  const qDigits = normalizePhoneDigitsClient(q);
  return (inquiryThreads || []).filter(t => {
    const cust = findCustomerByPhone(t.phone);
    if (inquiryFilter === 'unread' && !(Number(t.unreadCount || 0) > 0)) return false;
    if (inquiryFilter === 'customer' && !cust) return false;
    if (q) {
      const hay = `${t.displayPhone || ''} ${t.phone || ''} ${t.lastMessage || ''} ${cust?.name || ''} ${cust?.address || ''}`.toLowerCase();
      const phoneMatch = qDigits && String(t.phone || '').includes(qDigits);
      if (!hay.includes(q) && !phoneMatch) return false;
    }
    return true;
  });
}

function updateInquiryNavBadges() {
  const navBtn = document.querySelector('.nav-btn[data-page="inquiries"]');
  if (navBtn) {
    let badgeEl = navBtn.querySelector('.nav-red-count');
    if (inquiryTotalUnread > 0) {
      if (!badgeEl) {
        badgeEl = document.createElement('em');
        badgeEl.className = 'nav-red-count';
        navBtn.appendChild(badgeEl);
      }
      badgeEl.title = `미확인 문자 문의 ${inquiryTotalUnread}건`;
      badgeEl.textContent = inquiryTotalUnread > 99 ? '99+' : String(inquiryTotalUnread);
    } else if (badgeEl) {
      badgeEl.remove();
    }
  }
  const mTab = document.querySelector('.m-tab[data-page="inquiries"]');
  if (mTab) {
    let mBadge = mTab.querySelector('.m-red-count');
    if (inquiryTotalUnread > 0) {
      if (!mBadge) {
        mBadge = document.createElement('span');
        mBadge.className = 'm-red-count';
        mTab.appendChild(mBadge);
      }
      mBadge.textContent = inquiryTotalUnread > 99 ? '99+' : String(inquiryTotalUnread);
    } else if (mBadge) {
      mBadge.remove();
    }
  }
  const allTab = document.querySelector('[data-action="inquiry-filter"][data-value="all"]');
  if (allTab) allTab.textContent = `전체 (${inquiryThreads.length})`;
  const unreadTab = document.querySelector('[data-action="inquiry-filter"][data-value="unread"]');
  if (unreadTab) unreadTab.textContent = `미확인${inquiryTotalUnread > 0 ? ` (${inquiryTotalUnread})` : ''}`;
}

function renderInquiryThreadItemHtml(t) {
  const cust = findCustomerByPhone(t.phone);
  const accessibleCust = cust ? accessibleC(cust.id) : null;
  const isActive = !inquiryNewPhoneMode && inquirySelectedPhone === t.phone;
  const unread = Number(t.unreadCount || 0);
  const titleName = accessibleCust ? accessibleCust.name : (cust ? cust.name : (t.displayPhone || t.phone));
  const subPhone = (accessibleCust || cust) ? (t.displayPhone || formatPhoneNumber(t.phone)) : '미등록 번호';
  const previewPrefix = t.lastDirection === 'outbound' ? '나: ' : '';
  return `<button type="button" class="inquiry-thread-item ${isActive ? 'active' : ''} ${unread > 0 ? 'has-unread' : ''}" data-action="inquiry-select" data-phone="${esc(t.phone)}">
    <div class="inquiry-thread-top">
      <div class="inquiry-thread-title">
        <strong>${esc(titleName)}</strong>
        ${unread > 0 ? `<span class="badge red" style="font-size:10px;padding:1px 6px">새 문의</span>` : ''}
        ${accessibleCust ? `<span class="badge blue" style="font-size:10px;padding:1px 6px">등록고객</span>` : (cust ? `<span class="badge gray" style="font-size:10px;padding:1px 6px">고객</span>` : `<span class="badge gray" style="font-size:10px;padding:1px 6px">미등록</span>`)}
      </div>
      <span class="inquiry-thread-time">${esc(formatInquiryShortDateTime(t.lastTimestamp))}</span>
    </div>
    <div class="inquiry-thread-sub">${esc(subPhone)}${accessibleCust?.stage ? ` · ${esc(accessibleCust.stage)}` : ''}</div>
    <div class="inquiry-thread-bottom">
      <span class="inquiry-thread-preview">${esc(previewPrefix + (t.lastMessage || ''))}</span>
      ${unread > 0 ? `<span class="inquiry-unread-pill">${unread > 99 ? '99+' : unread}</span>` : ''}
    </div>
  </button>`;
}

function renderInquiryThreadListHtml() {
  const list = getFilteredInquiryThreads();
  if (inquiryLoadingThreads && !inquiryThreads.length) {
    return '<div class="inquiry-empty-list">대화 목록을 불러오는 중입니다...</div>';
  }
  if (!list.length) {
    return '<div class="inquiry-empty-list">표시할 문자 문의 내역이 없습니다.<br><small>010-2666-0883 번호로 문자가 수신되면 자동으로 표시됩니다.</small></div>';
  }
  if (inquiryFilter === 'unread') {
    return list.map(renderInquiryThreadItemHtml).join('');
  }
  const unreadList = list.filter(t => Number(t.unreadCount || 0) > 0);
  const readList = list.filter(t => Number(t.unreadCount || 0) === 0);
  if (!unreadList.length) {
    return list.map(renderInquiryThreadItemHtml).join('');
  }
  let html = `<div class="inquiry-list-group is-unread"><span>미확인 새 문의</span><em>${unreadList.length}건</em></div>`;
  html += unreadList.map(renderInquiryThreadItemHtml).join('');
  if (readList.length) {
    html += `<div class="inquiry-list-group"><span>확인된 대화</span><em>${readList.length}건</em></div>`;
    html += readList.map(renderInquiryThreadItemHtml).join('');
  }
  return html;
}

function renderInquiryMessagesHtml() {
  if (inquiryLoadingMessages && !inquiryMessages.length) {
    return '<div class="inquiry-chat-empty">대화 내용을 불러오는 중입니다...</div>';
  }
  if (!inquiryMessages.length) {
    return '<div class="inquiry-chat-empty">아직 주고받은 문자 내역이 없습니다.<br><small>아래 입력창에서 첫 문자를 보내보세요.</small></div>';
  }
  let lastDateKey = '';
  return inquiryMessages.map(m => {
    const dateKey = formatInquiryDateHeader(m.timestamp);
    const dateHeaderHtml = dateKey && dateKey !== lastDateKey
      ? `<div class="inquiry-date-divider"><span>${esc(dateKey)}</span></div>`
      : '';
    lastDateKey = dateKey;
    const isOut = m.direction === 'outbound';
    const sourceLabel = m.source === 'web_outbound'
      ? (m.senderName ? `웹(${esc(m.senderName)})` : '웹 발송')
      : (m.source === 'phone_outbound' ? '폰 발송' : '');
    let statusLabel = '';
    if (isOut) {
      if (m.status === 'pending' || m.status === 'processing') statusLabel = '<span class="inquiry-msg-status is-pending">전송대기</span>';
      else if (m.status === 'failed') statusLabel = `<span class="inquiry-msg-status is-failed" title="${esc(m.errorMessage || '발송 실패')}">발송실패</span>`;
      else statusLabel = '<span class="inquiry-msg-status is-sent">발송됨</span>';
    }
    return `${dateHeaderHtml}<div class="inquiry-msg-row ${isOut ? 'is-out' : 'is-in'}">
      <div class="inquiry-bubble">
        <div class="inquiry-bubble-text">${esc(m.message).replace(/\n/g, '<br>')}</div>
        <div class="inquiry-bubble-meta">
          ${sourceLabel ? `<span>${sourceLabel}</span>` : ''}
          ${statusLabel}
          <span>${esc(formatInquiryTime(m.timestamp))}</span>
        </div>
      </div>
    </div>`;
  }).join('');
}

function scrollInquiryChatToBottom() {
  const box = $('#inquiry-chat-messages');
  if (box) box.scrollTop = box.scrollHeight;
}

async function loadInquiryThreads({ silent = false } = {}) {
  if (!authToken) return;
  if (!silent) {
    inquiryLoadingThreads = true;
    const listEl = $('#inquiry-thread-list');
    if (listEl) listEl.innerHTML = renderInquiryThreadListHtml();
  }
  try {
    const res = await apiFetch('/api/sms-bridge/threads?limit=200');
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) return;
    const prevUnread = inquiryTotalUnread;
    inquiryThreads = Array.isArray(data.threads) ? data.threads : [];
    inquiryTotalUnread = Number(data.totalUnread || 0);
    inquiryHeartbeat = data.heartbeat || null;

    if (!inquirySelectedPhone && !inquiryNewPhoneMode && inquiryThreads.length > 0 && page === 'inquiries') {
      inquirySelectedPhone = inquiryThreads[0].phone;
      await loadInquiryMessages(inquirySelectedPhone, { silent: false, markRead: true });
    }

    if (page === 'inquiries') {
      const listEl = $('#inquiry-thread-list');
      if (listEl) listEl.innerHTML = renderInquiryThreadListHtml();
      const hbEl = $('#inquiry-bridge-status');
      if (hbEl) hbEl.innerHTML = renderInquiryBridgeStatusHtml();
      updateInquiryNavBadges();
    } else if (prevUnread !== inquiryTotalUnread) {
      updateInquiryNavBadges();
      if (!isUserInteractingWithForm()) render();
    }
  } catch {
    // ignore background errors
  } finally {
    inquiryLoadingThreads = false;
  }
}

async function loadInquiryMessages(phone, { silent = false, markRead = true } = {}) {
  const norm = normalizePhoneDigitsClient(phone);
  if (!norm || !authToken) return;
  if (!silent) {
    inquiryLoadingMessages = true;
    const box = $('#inquiry-chat-messages');
    if (box) box.innerHTML = renderInquiryMessagesHtml();
  }
  try {
    const res = await apiFetch(`/api/sms-bridge/messages?phone=${encodeURIComponent(norm)}&limit=200`);
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) return;
    if (inquirySelectedPhone !== norm) return;

    const prevLen = inquiryMessages.length;
    const prevLastId = inquiryMessages[inquiryMessages.length - 1]?.id || '';
    const box = $('#inquiry-chat-messages');
    const wasNearBottom = !box || (box.scrollHeight - box.scrollTop - box.clientHeight < 90);

    inquiryMessages = Array.isArray(data.messages) ? data.messages : [];
    const nextLastId = inquiryMessages[inquiryMessages.length - 1]?.id || '';

    if (box) {
      box.innerHTML = renderInquiryMessagesHtml();
      if (!silent || prevLen !== inquiryMessages.length || prevLastId !== nextLastId) {
        if (wasNearBottom || !silent) scrollInquiryChatToBottom();
      }
    }

    const thread = inquiryThreads.find(t => t.phone === norm);
    if (markRead && thread && Number(thread.unreadCount || 0) > 0) {
      thread.unreadCount = 0;
      inquiryTotalUnread = inquiryThreads.reduce((s, t) => s + Number(t.unreadCount || 0), 0);
      const listEl = $('#inquiry-thread-list');
      if (listEl) listEl.innerHTML = renderInquiryThreadListHtml();
      updateInquiryNavBadges();
      apiFetch('/api/sms-bridge/mark-read', {
        method: 'POST',
        body: JSON.stringify({ phone: norm })
      }).catch(() => {});
    }
  } catch {
    // ignore
  } finally {
    inquiryLoadingMessages = false;
  }
}

async function sendInquirySms() {
  if (inquirySending) return;
  const targetPhone = inquiryNewPhoneMode ? normalizePhoneDigitsClient(inquiryNewPhoneInput) : inquirySelectedPhone;
  const msg = String(inquiryDraft || '').trim();
  if (!targetPhone || targetPhone.length < 8) {
    toast('수신할 고객 전화번호를 입력하거나 대화방을 선택해 주세요.', 'warn');
    return;
  }
  if (!msg) {
    toast('보낼 문자 내용을 입력해 주세요.', 'warn');
    return;
  }
  const cust = findCustomerByPhone(targetPhone);
  inquirySending = true;
  const sendBtn = $('[data-action="inquiry-send"]');
  if (sendBtn) { sendBtn.disabled = true; sendBtn.textContent = '전송중...'; }
  try {
    const res = await apiFetch('/api/sms-bridge/send', {
      method: 'POST',
      body: JSON.stringify({
        phone: targetPhone,
        message: msg,
        recipientName: cust?.name || undefined,
        projectId: cust?.id ? Number(cust.id) : undefined,
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      throw new Error(data.error || '문자 발송 요청에 실패했습니다.');
    }
    inquiryDraft = '';
    inquiryNewPhoneMode = false;
    inquiryNewPhoneInput = '';
    inquirySelectedPhone = data.phone || targetPhone;
    const inp = $('#inquiry-compose-input');
    if (inp) inp.value = '';
    await loadInquiryThreads({ silent: true });
    await loadInquiryMessages(inquirySelectedPhone, { silent: false, markRead: true });
    scrollInquiryChatToBottom();
    toast('010-2666-0883 휴대폰으로 문자 발송을 요청했습니다.');
  } catch (err) {
    toast(err?.message || '문자 발송 중 오류가 발생했습니다.', 'err');
  } finally {
    inquirySending = false;
    if (sendBtn) { sendBtn.disabled = false; sendBtn.innerHTML = `${icon('send')}<span>문자 발송</span>`; }
  }
}

function renderInquiryBridgeStatusHtml() {
  const hb = inquiryHeartbeat;
  const lastPollAt = Number(hb?.lastPollAt || 0);
  const diffSec = lastPollAt ? Math.floor((Date.now() - lastPollAt) / 1000) : Infinity;
  const online = diffSec <= 35;
  const label = online
    ? `폰 브릿지 연결됨 (${esc(hb?.deviceName || '010-2666-0883')})`
    : (lastPollAt ? `폰 브릿지 대기중 (마지막 ${Math.floor(diffSec / 60)}분 전)` : '폰 브릿지 미연결');
  return `<span class="badge ${online ? 'green' : 'gray'}" title="010-2666-0883 안드로이드 SMS 브릿지 상태">${label}</span>`;
}

function inquiriesPage() {
  const activeCust = !inquiryNewPhoneMode && inquirySelectedPhone ? findCustomerByPhone(inquirySelectedPhone) : null;
  const accessibleCust = activeCust ? accessibleC(activeCust.id) : null;
  const newModeCust = inquiryNewPhoneMode && inquiryNewPhoneInput ? findCustomerByPhone(inquiryNewPhoneInput) : null;
  const accessibleNewCust = newModeCust ? accessibleC(newModeCust.id) : null;
  const displayPhone = inquirySelectedPhone ? formatPhoneNumber(inquirySelectedPhone) : '';
  const bytes = getSmsByteLength(inquiryDraft);
  const smsTypeLabel = bytes > 90 ? `LMS 장문 (${bytes} byte)` : `SMS 단문 (${bytes}/90 byte)`;

  return pageHead(
    '문의관리',
    '010-2666-0883 번호로 수신·발신되는 고객 문자를 실시간 확인하고 바로 답장합니다.',
    `<span id="inquiry-bridge-status">${renderInquiryBridgeStatusHtml()}</span>
     ${btn('새로고침', 'inquiry-refresh', 'refresh', 'soft')}
     ${btn('새 문자 보내기', 'inquiry-new', 'plus', 'primary')}`,
    '010-2666-0883 SMS INBOX'
  ) + `
  <div class="inquiry-shell">
    <aside class="inquiry-sidebar">
      <div class="inquiry-sidebar-top">
        <div class="inquiry-search-wrap">
          ${icon('search')}
          <input type="search" id="inquiry-search" class="input" placeholder="고객명, 전화번호, 문자 내용 검색" value="${esc(inquiryQuery)}">
        </div>
        <div class="inquiry-filter-tabs">
          <button type="button" class="btn sm ${inquiryFilter === 'all' ? 'primary' : ''}" data-action="inquiry-filter" data-value="all">전체 (${inquiryThreads.length})</button>
          <button type="button" class="btn sm ${inquiryFilter === 'unread' ? 'primary' : ''}" data-action="inquiry-filter" data-value="unread">미확인${inquiryTotalUnread > 0 ? ` (${inquiryTotalUnread})` : ''}</button>
          <button type="button" class="btn sm ${inquiryFilter === 'customer' ? 'primary' : ''}" data-action="inquiry-filter" data-value="customer">등록고객</button>
        </div>
      </div>
      <div class="inquiry-thread-list" id="inquiry-thread-list">
        ${renderInquiryThreadListHtml()}
      </div>
    </aside>

    <section class="inquiry-main">
      ${inquiryNewPhoneMode ? `
        <div class="inquiry-chat-head">
          <div class="inquiry-new-phone-bar">
            <label for="inquiry-new-phone" style="font-weight:700;font-size:13px;white-space:nowrap">받는 번호</label>
            <input type="tel" id="inquiry-new-phone" class="input" placeholder="010-0000-0000" value="${esc(inquiryNewPhoneInput)}" style="max-width:220px">
            ${accessibleNewCust ? `<span class="badge blue">${esc(accessibleNewCust.name)} · ${esc(accessibleNewCust.stage)}</span>
              <button type="button" class="btn sm soft" data-action="customer" data-id="${accessibleNewCust.id}">${icon('users', 'sm')}<span>고객 상세카드 보기</span></button>` : ''}
          </div>
        </div>
        <div class="inquiry-chat-messages" id="inquiry-chat-messages">
          <div class="inquiry-chat-empty">받는 분 전화번호를 입력하고 아래에서 문자를 발송하세요.<br><small>발송된 문자는 010-2666-0883 휴대폰 문자함에도 동일하게 기록됩니다.</small></div>
        </div>
      ` : (inquirySelectedPhone ? `
        <div class="inquiry-chat-head">
          <div class="inquiry-chat-peer">
            <div class="inquiry-chat-peer-title">
              <strong>${esc(accessibleCust ? accessibleCust.name : (activeCust ? activeCust.name : displayPhone))}</strong>
              <span class="inquiry-peer-phone">${esc(displayPhone)}</span>
              ${accessibleCust ? badge(accessibleCust.stage || '등록고객', stageColor(accessibleCust.stage)) : (activeCust ? badge('고객리스트 등록', 'blue') : badge('미등록 번호', 'gray'))}
            </div>
            ${accessibleCust ? `<div class="inquiry-chat-peer-sub">${esc(accessibleCust.product || '')}${accessibleCust.address ? ` · ${esc(accessibleCust.address)}` : ''}${accessibleCust.owner ? ` · 담당: ${esc(accessibleCust.owner)}` : ''}</div>` : `<div class="inquiry-chat-peer-sub">고객리스트에 등록되지 않은 번호입니다.</div>`}
          </div>
          <div class="inquiry-chat-actions">
            ${accessibleCust ? `<button type="button" class="btn sm primary" data-action="customer" data-id="${accessibleCust.id}">${icon('users', 'sm')}<span>고객 상세카드 보기</span></button>` : ''}
            <button type="button" class="btn sm soft" data-action="inquiry-refresh">${icon('refresh', 'sm')}<span>동기화</span></button>
          </div>
        </div>
        <div class="inquiry-chat-messages" id="inquiry-chat-messages">
          ${renderInquiryMessagesHtml()}
        </div>
      ` : `
        <div class="inquiry-chat-messages" id="inquiry-chat-messages">
          <div class="inquiry-chat-empty">좌측에서 고객 대화를 선택하거나 <b>새 문자 보내기</b>를 눌러 문자를 발송하세요.</div>
        </div>
      `)}

      <div class="inquiry-composer">
        <textarea id="inquiry-compose-input" class="input inquiry-compose-textarea" rows="3" placeholder="010-2666-0883 번호로 보낼 답장 내용을 입력하세요... (Ctrl+Enter 전송)" ${(inquirySelectedPhone || inquiryNewPhoneMode) ? '' : 'disabled'}>${esc(inquiryDraft)}</textarea>
        <div class="inquiry-composer-foot">
          <span class="inquiry-byte-count" id="inquiry-byte-count">${smsTypeLabel}</span>
          <button type="button" class="btn primary" data-action="inquiry-send" ${(inquirySelectedPhone || inquiryNewPhoneMode) ? '' : 'disabled'}>${icon('send')}<span>문자 발송</span></button>
        </div>
      </div>
    </section>
  </div>`;
}

function customersPage(){
  const c = visibleCustomers();
  const inquiryCount = c.filter(x => Array.isArray(x.quoteInquiries) && x.quoteInquiries.length > 0).length;
  const custTabs = [['all','전체 고객',c.length,false],['mine','내 담당 고객',0,false],['unassigned','미배정',0,false],['unread','견적 미열람',0,false],['inquiries','견적 문의',inquiryCount,inquiryCount>0]];
  const channelOptions = getChannelFilterOptions();
  const activeLinkObj = linkFilter ? (db.landingLinks || []).find(ll => Number(ll.id) === Number(linkFilter)) : null;
  const linkFilterBanner = linkFilter ? `<div class="active-link-filter-bar"><div>${icon('link')}<span>선택된 광고링크 유입 고객만 보는 중:</span> <span class="ch-pill ${channelTone(activeLinkObj?.channel || sourceFilter)}">${esc(activeLinkObj?.channel || sourceFilter || '광고링크')}</span> <b>${esc(activeLinkObj?.name || ('링크 #' + linkFilter))}</b></div><button type="button" class="btn sm" data-action="clear-link-filter">${icon('close')}필터 해제 (전체 보기)</button></div>` : '';
  const filteredList = filteredCustomers();
  const allCustSelected = filteredList.length > 0 && filteredList.every(x => selected.has(x.id));
  const isStaff = getActiveUser().role !== 'partner';
  return pageHead('고객관리','고객의 첫 문의부터 계약까지, 한눈에 관리하세요.',btn('새로고침','refresh-data','refresh','secondary')+(isStaff?btn('복구 보관함','open-archive-vault','shield','secondary','data-type="project"'):'')+btn('당근 리드 연동','open-daangn-sync','link','secondary')+btn('일정 보기','calendar','calendar','secondary')+btn('고객 등록','new-customer','plus','primary'),'CUSTOMER MANAGEMENT')+`<div class="metrics">${metric('전체 고객',c.length,'건','현재 등록된 전체 공사건','users','','filter-all')}${metric('견적 요청 대기',c.filter(x=>x.status==='가견적요청').length,'건','<span class="accent">원본 견적 수령</span>이 필요해요','file','orange','filter-stage','data-value="가견적요청"')}${metric('실측 예정',c.filter(x=>x.status==='실측예정').length,'건','담당팀과 방문 일정을 확인하세요','calendar','purple','filter-stage','data-value="실측예정"')}${metric('계약 진행',c.filter(x=>x.status==='계약진행').length,'건','서류 검토와 수납 상태 확인','contract','green','filter-stage','data-value="계약진행"')}</div><section class="panel"><div class="tabs">${custTabs.map(([v,l,cnt,isAlert])=>`<button class="tab ${customerTab===v?'active':''}" data-action="customer-tab" data-value="${v}">${l}${cnt>0?`<span class="count${isAlert?' count-red':''}">${cnt}</span>`:''}</button>`).join('')}</div><div class="filters"><div class="search-field">${icon('search')}<input class="input" id="customer-search" value="${esc(query)}" placeholder="고객명, 연락처, 주소, 광고채널 검색" aria-label="고객 검색"></div><select class="select" id="filter-period" aria-label="등록 기간"><option value="all" ${periodFilter==='all'?'selected':''}>등록 기간 전체</option><option value="today" ${periodFilter==='today'?'selected':''}>오늘</option><option value="7" ${periodFilter==='7'?'selected':''}>최근 7일</option></select><select class="select" id="filter-product" aria-label="상품군">${options(['창호','그린홈60','그린리모델링','주방','욕실'],productFilter,'상품군 전체')}</select><select class="select" id="filter-stage" aria-label="진행구분">${options(getStageNames(),stageFilter,'진행구분 전체')}</select><select class="select" id="filter-source" aria-label="유입채널">${options(channelOptions,sourceFilter,'유입채널 전체')}</select>${role==='본사 관리자'?`<select class="select" id="filter-partner" aria-label="소속 파트너">${options(['직영',...db.partners.map(p=>p.name)],partnerFilter,'파트너 전체')}</select>`:''}<button class="icon-btn" data-action="reset-filters" title="필터 초기화" aria-label="필터 초기화">${icon('refresh')}</button></div>${linkFilterBanner}<div class="toolbar"><span id="list-count" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:13px"><input type="checkbox" data-select-all="customers" ${allCustSelected?'checked':''}> 전체 선택</label><span>검색 결과 <strong>${filteredList.length}</strong>건</span>${selected.size?`· <button type="button" data-action="assign" style="color:var(--blue)">${selected.size}명 담당자 배정</button>${customerTab==='all'?` · ${btn(`선택 고객 삭제 (${selected.size})`,'delete-selected','trash','sm danger')}`:(customerTab==='inquiries'?` · ${btn(`선택 문의 삭제 (${selected.size})`,'delete-selected','trash','sm danger')}`:'')}`:''}</span><div class="actions">${btn(selected.size?`선택 엑셀 (${selected.size})`:'엑셀용 CSV','export','download','sm')}<select class="sort" id="sort-order" aria-label="정렬 순서"><option value="new" ${sortOrder==='new'?'selected':''}>최근 등록순</option><option value="old" ${sortOrder==='old'?'selected':''}>고객번호 낮은순</option></select></div></div><div class="customers" id="customer-rows">${customerRows()}</div><div class="pagination"><span>전체 결과를 한 페이지에 표시합니다.</span><div class="pages"><button class="active" aria-label="현재 1페이지">1</button></div></div></section>`;
}
function renderQuotePreviewButtons(c, sizeCls = 'sm soft') {
  if (!c || !c.quote) return '';
  const hasRough = Boolean(c.roughQuote);
  const hasFinal = Boolean(c.finalQuote);
  if (hasRough || hasFinal) {
    return (hasRough ? btn('가견적 보기', 'preview', 'eye', sizeCls, `data-id="${c.id}" data-type="가견적"`) : '') +
           (hasFinal ? btn('최종견적 보기', 'preview', 'eye', sizeCls, `data-id="${c.id}" data-type="최종견적"`) : '');
  }
  const fallbackType = c.quoteType === '최종견적' ? '최종견적' : '가견적';
  return btn(`${fallbackType} 보기`, 'preview', 'eye', sizeCls, `data-id="${c.id}" data-type="${fallbackType}"`);
}

function getQuoteRows() {
  const cs = visibleCustomers();
  const ready = cs.filter(c => c.status === '가견적요청');
  const published = cs.filter(c => {
    const pqList = Array.isArray(c.publishedQuotes) ? c.publishedQuotes.filter(pq => (pq.programType || 'standard') !== 'greenhome') : [];
    return pqList.length > 0 || (c.quote > 0 && !(Array.isArray(c.publishedQuotes) && c.publishedQuotes.length > 0));
  });
  const withInquiries = cs.filter(c => Array.isArray(c.quoteInquiries) && c.quoteInquiries.length > 0);
  const allRows = sortByActivityState(
    [...new Map([...ready, ...published, ...withInquiries].map(c => [c.id, c])).values()],
    getQuoteRowActivityState,
    (a, b) => (b.date || '').localeCompare(a.date || '') || b.id - a.id
  );
  const inquiryRows = allRows.filter(c => Array.isArray(c.quoteInquiries) && c.quoteInquiries.length > 0);
  return { cs, ready, published, allRows, inquiryRows };
}

function getGreenQuoteRows() {
  const cs = visibleCustomers();
  const ready = cs.filter(c => c.status === '가견적요청');
  const published = cs.filter(c =>
    Array.isArray(c.publishedQuotes) && c.publishedQuotes.some(pq => pq.programType === 'greenhome')
  );
  const withInquiries = cs.filter(c => Array.isArray(c.quoteInquiries) && c.quoteInquiries.length > 0);
  const allRows = sortByActivityState(
    [...new Map([...published, ...ready, ...withInquiries].map(c => [c.id, c])).values()],
    getQuoteRowActivityState,
    (a, b) => (b.date || '').localeCompare(a.date || '') || b.id - a.id
  );
  const inquiryRows = allRows.filter(c => Array.isArray(c.quoteInquiries) && c.quoteInquiries.length > 0);
  return { cs, ready, published, allRows, inquiryRows };
}

function renderQuoteInquiryBox(c, { showCustomerBtn = true } = {}) {
  const inquiries = Array.isArray(c.quoteInquiries) ? c.quoteInquiries : [];
  if (!inquiries.length) return '';
  return `<div class="quote-inquiry-box">
    <div class="quote-inquiry-box-head">
      <strong>${esc(c.name)} 고객 견적 문의 내역 (${inquiries.length}건)</strong>
      ${showCustomerBtn ? `<button type="button" class="btn sm soft" data-action="customer" data-id="${c.id}">고객 상세·상담이력 보기</button>` : ''}
    </div>
    <div class="quote-inquiry-list">
      ${inquiries.map(inq => {
        const topics = Array.isArray(inq.topics) && inq.topics.length ? inq.topics : ['견적 전반 상담'];
        return `<div class="quote-inquiry-item">
          <div class="quote-inquiry-item-top">
            <span class="quote-inquiry-time">${esc(inq.createdAtText || (inq.createdAt ? String(inq.createdAt).slice(5, 16).replace('T', ' ') : '-'))}</span>
            <span class="quote-inquiry-pref">희망 연락시간: <b>${esc(inq.preferredTime || '상관없음')}</b></span>
            ${inq.planSummary ? `<span class="quote-inquiry-plan">선택 조건: ${esc(inq.planSummary)}</span>` : ''}
          </div>
          <div class="quote-inquiry-topics">
            ${topics.map(t => `<span class="badge blue">${esc(t)}</span>`).join('')}
          </div>
          ${inq.memo ? `<div class="quote-inquiry-memo"><b>남기신 메모:</b> ${esc(inq.memo)}</div>` : ''}
        </div>`;
      }).join('')}
    </div>
  </div>`;
}

function renderQuoteInquiryDetailRow(c) {
  const box = renderQuoteInquiryBox(c, { showCustomerBtn: true });
  return box ? `<tr class="quote-inquiry-detail-row"><td colspan="7">${box}</td></tr>` : '';
}

function expandQuoteListRows(customerList, programFilter = 'standard') {
  const expanded = [];
  for (const c of customerList) {
    const rawList = Array.isArray(c.publishedQuotes) ? c.publishedQuotes : [];
    const pqList = programFilter === 'greenhome'
      ? rawList.filter(pq => pq.programType === 'greenhome')
      : rawList.filter(pq => (pq.programType || 'standard') !== 'greenhome');
    if (pqList.length > 0) {
      const latestByType = {};
      const countByType = {};
      for (const pq of pqList) {
        const t = pq.quoteType || '가견적';
        const v = Number(pq.version) || 0;
        countByType[t] = (countByType[t] || 0) + 1;
        if (!latestByType[t] || v > latestByType[t]) latestByType[t] = v;
      }
      const sorted = [...pqList].sort((a, b) => (Number(b.version) || 0) - (Number(a.version) || 0));
      sorted.forEach((pq, idx) => {
        const t = pq.quoteType || '가견적';
        const v = Number(pq.version) || 1;
        expanded.push({
          c,
          pq,
          isLatestOfType: v === latestByType[t],
          hasMultipleOfType: countByType[t] > 1,
          isPrimaryCustomerRow: idx === 0,
        });
      });
    } else {
      expanded.push({
        c,
        pq: null,
        isLatestOfType: true,
        hasMultipleOfType: false,
        isPrimaryCustomerRow: true,
      });
    }
  }
  return expanded;
}

function quotesPage() {
  const { ready, published, allRows, inquiryRows } = getQuoteRows();
  const baseCustomers = quoteTab === 'inquiries' ? inquiryRows : allRows;
  const displayRows = expandQuoteListRows(baseCustomers);
  const totalPublishedCount = published.reduce((sum, c) => sum + ((Array.isArray(c.publishedQuotes) && c.publishedQuotes.length) ? c.publishedQuotes.length : 1), 0);
  const allQuotesSelected = displayRows.length > 0 && displayRows.every(({ c, pq }) => selectedQuotes.has(`${c.id}:${pq ? pq.version : 0}`));
  const tabMeta = [
    ['all', '전체 견적', expandQuoteListRows(allRows).length, false],
    ['inquiries', '고객 문의', inquiryRows.length, inquiryRows.length > 0]
  ];
  const isStaff = getActiveUser().role !== 'partner';
  const quoteHeadBtns =
    (isStaff ? btn('복구 보관함', 'open-archive-vault', 'shield', 'secondary', `data-type="${quoteTab === 'inquiries' ? 'quote_inquiry' : 'quote'}"`) : '') +
    btn('계약 등록', 'new-contract', 'contract', 'soft', 'data-from="quotes"') +
    btn('견적 만들기', 'new-quote', 'plus', 'primary');

  return pageHead('견적관리', '원본 견적을 고객에게 전달할 최적의 제안으로 완성하고, 확정 견적 금액으로 계약을 즉시 등록하세요.', quoteHeadBtns, 'ESTIMATE WORKSPACE') +
    `<div class="metrics">${metric('원본 수령 대기', ready.length, '건', 'KCC 영업지원팀 요청 건', 'clock', 'orange')}${metric('발행된 견적', totalPublishedCount, '건', `총 ${published.length}명 · 수정 버전 포함`, 'file')}${metric('고객 열람', published.filter(c => c.viewed).length, '건', '발행 이후 열람한 고객', 'eye', 'green')}${metric('견적 문의', inquiryRows.length, '건', '모바일 견적서 고객 문의', 'bell', 'purple', 'quote-tab', 'data-value="inquiries"')}</div>` +
    `<div class="banner">${icon('info')}<div><b>원본 엑셀 → 판매가 설정 → 고객견적 발행 → 계약 등록(금액 자동세팅)</b><br>가견적·최종견적을 수정 발행해도 기존 버전이 덮어쓰이지 않고 버전별로 모두 보관됩니다. 목록에서 <b>[계약 등록]</b>을 클릭하면 해당 견적 금액으로 현금·카드·렌탈(60개월) 금액이 자동 세팅됩니다.</div></div>` +
    `<section class="panel"><div class="tabs">${tabMeta.map(([v, l, cnt, isAlert]) => `<button class="tab ${quoteTab === v ? 'active' : ''}" data-action="quote-tab" data-value="${v}">${l}${cnt > 0 ? `<span class="count${isAlert ? ' count-red' : ''}">${cnt}</span>` : ''}</button>`).join('')}</div><div class="panel-head"><div><h3>${quoteTab === 'inquiries' ? '고객 견적 문의 내역' : '견적 요청 및 발행 · 계약전환 현황'}</h3><p>${quoteTab === 'inquiries' ? '모바일 견적서에서 상담·문의를 요청한 고객 목록입니다.' : '고객별·버전별 견적 원가·공급가·할인 내역과 결제방식별 자동세팅 기준액을 상세히 확인하고 계약을 등록합니다.'}</p></div>${badge('실운영 데이터', 'blue')}</div><div class="toolbar"><span style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:13px"><input type="checkbox" data-select-all="quote-versions" ${allQuotesSelected ? 'checked' : ''}> 전체 선택</label><span>목록 <strong>${displayRows.length}</strong>건</span>${selectedQuotes.size ? `· ${btn(quoteTab === 'inquiries' ? `선택 문의 삭제 (${selectedQuotes.size})` : `선택 견적 삭제 (${selectedQuotes.size})`, 'delete-selected', 'trash', 'sm danger')}` : ''}</span><div class="actions">${btn(selectedQuotes.size ? `선택 엑셀 (${selectedQuotes.size})` : '엑셀용 CSV', 'export', 'download', 'sm')}</div></div><div class="table-wrap"><table class="mobile-card-table contract-master-table quote-master-table"><thead><tr><th style="width:36px"><input type="checkbox" data-select-all="quote-versions" ${allQuotesSelected ? 'checked' : ''} aria-label="견적 전체 선택"></th><th style="width:21%">고객 / 견적번호</th><th style="width:13%">견적 구분 · 계약여부</th><th style="width:20%">견적 금액 상세 (VAT포함)</th><th style="width:19%">결제조건 기준액 (자동세팅)</th><th style="width:11%">열람 · 담당</th><th style="width:16%">관리 (계약등록 · 견적)</th></tr></thead><tbody>${displayRows.length ? displayRows.map(({ c, pq, isLatestOfType, hasMultipleOfType, isPrimaryCustomerRow }) => {
      const quoteAct = getQuoteRowActivityState(c);
      const strip = isPrimaryCustomerRow ? activityStripInfo(quoteAct) : { cls: '', badge: '' };
      const quoteStripBadge = quoteAct.kind === 'updated' ? '' : strip.badge;
      const inqList = isPrimaryCustomerRow && Array.isArray(c.quoteInquiries) ? c.quoteInquiries : [];
      const isExpanded = isPrimaryCustomerRow && expandedQuoteInquiries.has(c.id);
      const latestInq = inqList[0] || null;
      const inqToggleHtml = inqList.length
        ? `<button type="button" class="quote-inquiry-toggle${isExpanded ? ' open' : ''}" data-action="toggle-quote-inquiry" data-id="${c.id}" aria-expanded="${isExpanded}" title="고객 문의 내용 토글">문의 ${inqList.length}건 ${isExpanded ? '▲' : '▼'}</button>`
        : '';
      const inqPreviewHtml = (quoteTab === 'inquiries' && latestInq && !isExpanded)
        ? `<div class="quote-inquiry-inline-preview">${esc((latestInq.topics || []).join(', ') || '견적 상담')}${latestInq.memo ? ` · "${esc(latestInq.memo)}"` : ''}</div>`
        : '';

      const activeQ = pq || c.finalQuote || c.roughQuote || (Array.isArray(c.publishedQuotes) && c.publishedQuotes[0]) || null;
      const hasQuote = Boolean(pq || c.quote > 0);
      const activeTotal = Number(activeQ?.totalPrice || (!pq ? c.quote : 0) || 0);
      const activeType = activeQ?.quoteType || (c.finalQuote ? '최종견적' : (c.roughQuote ? '가견적' : (c.quoteType || '가견적')));
      const activeVer = displayQuoteVer(activeQ, c.publishedQuotes);
      const origPrice = Number(activeQ?.originalPrice || (activeTotal + Number(activeQ?.discountAmount || 0)) || activeTotal);
      const discAmt = Math.max(0, Number(activeQ?.discountAmount || (origPrice > activeTotal ? origPrice - activeTotal : 0)));
      const matSub = Number(activeQ?.materialSubtotal || 0);
      const extSub = Number(activeQ?.extraSubtotal || 0);
      const saleAmt = Number(activeQ?.salePrice || (activeTotal > 0 ? Math.round(activeTotal / 1.1) : 0));
      const vatAmt = Number(activeQ?.vat || Math.max(0, activeTotal - saleAmt));

      const custContracts = (db.contracts || []).filter(k => Number(k.cid) === Number(c.id));
      const latestContract = custContracts[0] || null;

      const custCellHtml = `<div class="contract-cust-cell">
        <div class="contract-cust-top">
          ${quoteStripBadge}
          <button type="button" class="quote-customer-name" data-action="customer" data-id="${c.id}" title="고객 상세 보기" style="background:none;border:0;padding:0;font:inherit;font-weight:700;color:var(--navy);cursor:pointer;text-align:left">${esc(c.name)}</button>
          <span class="contract-product-tag">${esc(c.product || '창호')}</span>
          ${inqToggleHtml}
        </div>
        <div class="contract-cust-meta">
          <span class="contract-id-code">${hasQuote ? `Q-${c.id}-v${activeVer}` : `REQ-${c.id}`}</span>
          <span class="contract-date-text">${esc(activeQ?.title || c.address || '-')}</span>
        </div>
        ${inqPreviewHtml}
      </div>`;

      const typeBadgeColor = !isLatestOfType ? 'gray' : (activeType === '최종견적' ? 'green' : 'blue');
      const typeCellHtml = hasQuote
        ? `<div class="pay-type-cell">
            <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center">
              <span class="badge ${typeBadgeColor}">${esc(activeType)} v${activeVer}</span>
              ${hasMultipleOfType ? (isLatestOfType ? '<span class="badge green" style="font-size:10px">최신</span>' : '<span class="badge gray" style="font-size:10px">이전버전</span>') : ''}
            </div>
            ${latestContract
              ? `<button type="button" class="quote-contract-linked-chip" data-action="contract" data-id="${esc(latestContract.id)}" title="등록된 계약 상세 보기">✓ 계약등록됨 (${esc(latestContract.type)})</button>`
              : `<small class="pay-type-sub">발행일 ${esc(activeQ?.date || c.date || '-')}</small>`}
          </div>`
        : `<div class="pay-type-cell">${badge('원본대기', 'orange')}<small class="pay-type-sub">엑셀 견적 등록 필요</small></div>`;

      const priceDetailHtml = activeTotal > 0
        ? `<div class="contract-price-cell">
            <div style="display:flex;align-items:baseline;gap:6px;flex-wrap:wrap">
              <b class="cash-price-val">${won(activeTotal)}</b>
              <span class="quote-kind-tag ${activeType === '최종견적' ? 'is-final' : 'is-rough'}">${esc(activeType)} v${activeVer}</span>
            </div>
            ${discAmt > 0
              ? `<div class="contract-price-sub">원견적 ${won(origPrice)} <span style="color:#dc2626;font-weight:700">(-${won(discAmt)})</span></div>`
              : `<div class="contract-price-sub">공급가 ${won(saleAmt)} · VAT ${won(vatAmt)}</div>`}
            ${(matSub > 0 && extSub > 0)
              ? `<div class="contract-price-sub" style="font-size:10.5px;color:#64748b">창호·자재 ${won(matSub)} + 부대 ${won(extSub)}</div>`
              : (discAmt > 0 ? `<div class="contract-price-sub" style="font-size:10.5px;color:#64748b">공급가 ${won(saleAmt)} · VAT ${won(vatAmt)}</div>` : '')}
            ${(isPrimaryCustomerRow && c.roughQuote && c.finalQuote)
              ? `<div class="quote-dual-compare">가견적 ${won(c.roughQuote.totalPrice)} → 최종 <b>${won(c.finalQuote.totalPrice)}</b></div>`
              : ''}
          </div>`
        : `<div class="contract-price-cell"><span style="color:#94a3b8;font-weight:600">미발행 (—)</span><div class="contract-price-sub">원본 등록 후 산출</div></div>`;

      const halfAmt = Math.round(activeTotal / 2);
      const remAmt = Math.max(0, activeTotal - halfAmt);
      const estMonthly = activeTotal > 10000000 ? 222000 : 111000;
      const estUpfront = calcRentalAutoUpfrontClient(activeTotal, estMonthly);
      const autoTermHtml = activeTotal > 0
        ? `<div class="contract-paid-cell">
            <div class="paid-amount-line">선금·잔금 <b>${won(halfAmt)}</b> <small style="color:#64748b">(50%씩)</small></div>
            <div class="quote-rental-est-line">
              <span class="rental-tag">렌탈60</span>
              <b style="color:#3730a3;font-size:12px">월 ${won(estMonthly)}</b>
              <small style="color:#64748b">${estUpfront > 0 ? `+ 초기 ${won(estUpfront)}` : '· 초기 0원'}</small>
            </div>
          </div>`
        : `<span style="font-size:11.5px;color:#94a3b8">—</span>`;

      const viewOwnerHtml = `<div class="contract-status-cell">
        ${hasQuote ? badge(activeQ?.viewed ?? c.viewed ? '열람완료' : '미열람', (activeQ?.viewed ?? c.viewed) ? 'green' : 'gray') : badge('발송전', 'gray')}
        <small class="pay-type-sub">담당 ${esc(c.owner || '미배정')}${c.dispatchCount ? ` · 발송 ${c.dispatchCount}회` : ''}</small>
      </div>`;

      const qIdAttr = activeQ?.id ? ` data-quote-id="${activeQ.id}"` : '';
      const actionsHtml = `<div class="actions">
        ${hasQuote
          ? (latestContract
              ? btn('계약 상세', 'contract', 'contract', 'sm purple-btn', `data-id="${esc(latestContract.id)}"`) +
                btn('+계약등록', 'new-contract', 'plus', 'sm soft', `data-id="${c.id}" data-quote-type="${esc(activeType)}"${qIdAttr} data-from="quotes"`)
              : btn('계약 등록', 'new-contract', 'contract', 'sm primary', `data-id="${c.id}" data-quote-type="${esc(activeType)}"${qIdAttr} data-from="quotes"`))
          : ''}
        ${hasQuote ? btn(`${activeType} v${activeVer} 보기`, 'preview', 'eye', 'sm soft', `data-id="${c.id}" data-type="${esc(activeType)}"${qIdAttr}`) : ''}
        ${hasQuote ? btn('문자·카톡', 'send-quote', 'send', 'sm soft', `data-id="${c.id}" data-type="${esc(activeType)}"${qIdAttr}`) : ''}
        ${btn(hasQuote ? '견적 수정' : '엑셀 등록', 'new-quote', hasQuote ? 'edit' : 'upload', hasQuote ? 'sm' : 'sm primary', `data-id="${c.id}"${hasQuote ? ` data-type="${esc(activeType)}"${qIdAttr}` : ''}`)}
      </div>`;

      const rowQuoteKey = `${c.id}:${pq ? pq.version : 0}`;
      return `<tr class="${strip.cls.trim()}"><td><input type="checkbox" data-select-quote="${rowQuoteKey}" ${selectedQuotes.has(rowQuoteKey) ? 'checked' : ''} aria-label="${esc(c.name)} ${hasQuote ? `v${activeVer}` : ''} 선택"></td><td class="card-primary">${custCellHtml}</td><td data-label="견적 구분 · 계약">${typeCellHtml}</td><td data-label="견적 금액 상세" class="money">${priceDetailHtml}</td><td data-label="결제조건 기준액" class="money">${autoTermHtml}</td><td data-label="열람 · 담당">${viewOwnerHtml}</td><td class="card-actions">${actionsHtml}</td></tr>` + (isExpanded ? renderQuoteInquiryDetailRow(c) : '');
    }).join('') : `<tr><td colspan="7"><div class="empty">${icon('file')}<strong>${quoteTab === 'inquiries' ? '접수된 견적 문의가 없습니다.' : '아직 견적 요청 또는 발행된 견적이 없습니다.'}</strong>${quoteTab === 'inquiries' ? '고객이 모바일 견적서에서 문의를 남기면 이곳에 표시됩니다.' : '고객을 등록한 뒤 원본 엑셀로 견적서를 발행해 보세요.'}</div></td></tr>`}</tbody></table></div></section>`;
}

function greenQuotesPage() {
  const { ready, published, allRows, inquiryRows } = getGreenQuoteRows();
  const baseCustomers = greenQuoteTab === 'inquiries' ? inquiryRows : allRows;
  const displayRows = expandQuoteListRows(baseCustomers, 'greenhome');
  const totalPublishedCount = published.reduce(
    (sum, c) => sum + ((Array.isArray(c.publishedQuotes) ? c.publishedQuotes.filter(pq => pq.programType === 'greenhome').length : 0) || 0),
    0
  );
  const allQuotesSelected = displayRows.length > 0 && displayRows.every(({ c, pq }) => selectedGreenQuotes.has(`${c.id}:${pq ? pq.version : 0}`));
  const tabMeta = [
    ['all', '전체 그린홈 견적', expandQuoteListRows(allRows, 'greenhome').length, false],
    ['inquiries', '고객 문의', inquiryRows.length, inquiryRows.length > 0]
  ];
  const isStaff = getActiveUser().role !== 'partner';
  const quoteHeadBtns =
    (isStaff ? btn('복구 보관함', 'open-archive-vault', 'shield', 'secondary', `data-type="${greenQuoteTab === 'inquiries' ? 'quote_inquiry' : 'quote'}"`) : '') +
    btn('계약 등록', 'new-contract', 'contract', 'soft', 'data-from="greenQuotes"') +
    btn('그린홈 견적 만들기', 'new-green-quote', 'plus', 'primary');

  return pageHead('견적관리(그린홈)', '정부 그린리모델링 종료 후 KCC홈씨씨 공식판매점이 직접 운영하는 「그린홈 60 프로그램」 전용 견적 및 일시불·분납 마진 관리', quoteHeadBtns, 'GREENHOME 60 WORKSPACE') +
    `<div class="metrics">${metric('원본 수령 대기', ready.length, '건', 'KCC 영업지원팀 요청 건', 'clock', 'orange')}${metric('그린홈 발행 견적', totalPublishedCount, '건', `총 ${published.length}명 · 수정 버전 포함`, 'file', 'green')}${metric('고객 열람', published.filter(c => c.viewed).length, '건', '발행 이후 열람한 고객', 'eye', 'green')}${metric('견적 문의', inquiryRows.length, '건', '모바일 견적서 고객 문의', 'bell', 'purple', 'green-quote-tab', 'data-value="inquiries"')}</div>` +
    `<div class="banner" style="background:#f0fdf4;border-color:#bbf7d0">${icon('info')}<div><b>그린홈 60 프로그램 3대 특별 혜택:</b> ① 월 납부금 10% 지원 (<b>122,000→111,000원</b> / <b>244,000→222,000원</b> / <b>366,000→333,000원</b>) · ② 제휴카드 매월 최대 <b>25,000원</b> 청구할인 · ③ <b>선납금 특별 할인지원</b><br><span style="color:#166534">일시불 할인과 그린홈 60 선납금 할인이 분리되어 각각의 예상 마진을 즉시 비교 확인할 수 있습니다.</span></div></div>` +
    `<section class="panel"><div class="tabs">${tabMeta.map(([v, l, cnt, isAlert]) => `<button class="tab ${greenQuoteTab === v ? 'active' : ''}" data-action="green-quote-tab" data-value="${v}">${l}${cnt > 0 ? `<span class="count${isAlert ? ' count-red' : ''}">${cnt}</span>` : ''}</button>`).join('')}</div><div class="panel-head"><div><h3>${greenQuoteTab === 'inquiries' ? '고객 견적 문의 내역' : '그린홈 60 견적 발행 · 일시불/그린홈60 마진 현황'}</h3><p>${greenQuoteTab === 'inquiries' ? '모바일 견적서에서 상담·문의를 요청한 고객 목록입니다.' : '일시불 할인 적용 시 마진과 그린홈 60(선납금 할인 적용) 시 마진을 각각 확인하고 새 버전 모바일 견적서를 발행합니다.'}</p></div>${badge('그린홈 60 전용', 'green')}</div><div class="toolbar"><span style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:13px"><input type="checkbox" data-select-all="green-quote-versions" ${allQuotesSelected ? 'checked' : ''}> 전체 선택</label><span>목록 <strong>${displayRows.length}</strong>건</span>${selectedGreenQuotes.size ? `· ${btn(`선택 견적 삭제 (${selectedGreenQuotes.size})`, 'delete-selected', 'trash', 'sm danger')}` : ''}</span></div><div class="table-wrap"><table class="mobile-card-table contract-master-table quote-master-table"><thead><tr><th style="width:36px"><input type="checkbox" data-select-all="green-quote-versions" ${allQuotesSelected ? 'checked' : ''} aria-label="그린홈 견적 전체 선택"></th><th style="width:20%">고객 / 견적번호</th><th style="width:12%">견적 구분 · 계약</th><th style="width:23%">일시불 / 그린홈60 금액·마진</th><th style="width:20%">그린홈 60 조건 (10%지원·선납금)</th><th style="width:10%">열람 · 담당</th><th style="width:15%">관리 (견적 · 발송)</th></tr></thead><tbody>${displayRows.length ? displayRows.map(({ c, pq, isLatestOfType, hasMultipleOfType, isPrimaryCustomerRow }) => {
      const quoteAct = getQuoteRowActivityState(c);
      const strip = isPrimaryCustomerRow ? activityStripInfo(quoteAct) : { cls: '', badge: '' };
      const quoteStripBadge = quoteAct.kind === 'updated' ? '' : strip.badge;
      const inqList = isPrimaryCustomerRow && Array.isArray(c.quoteInquiries) ? c.quoteInquiries : [];
      const isExpanded = isPrimaryCustomerRow && expandedQuoteInquiries.has(c.id);

      const activeQ = pq || null;
      const hasQuote = Boolean(pq);
      const activeTotal = Number(activeQ?.totalPrice || 0);
      const activeType = activeQ?.quoteType || '가견적';
      const activeVer = displayQuoteVer(activeQ, (c.publishedQuotes || []).filter(q => q.programType === 'greenhome'));
      const origPrice = Number(activeQ?.originalPrice || (activeTotal + Number(activeQ?.discountAmount || 0)) || activeTotal);
      const discAmt = Math.max(0, Number(activeQ?.discountAmount || (origPrice > activeTotal ? origPrice - activeTotal : 0)));
      const upfrontDisc = Math.max(0, Number(activeQ?.upfrontDiscount || 0));
      const supplyCost = Number(activeQ?.supplyCost || 0);
      const cashMargin = supplyCost > 0 ? (activeTotal - supplyCost) : 0;
      const greenBaseTotal = Math.max(0, origPrice - upfrontDisc);
      const greenMargin = supplyCost > 0 ? (greenBaseTotal - supplyCost) : 0;

      const custContracts = (db.contracts || []).filter(k => Number(k.cid) === Number(c.id));
      const latestContract = custContracts[0] || null;

      const custCellHtml = `<div class="contract-cust-cell">
        <div class="contract-cust-top">
          ${quoteStripBadge}
          <button type="button" class="quote-customer-name" data-action="customer" data-id="${c.id}" title="고객 상세 보기" style="background:none;border:0;padding:0;font:inherit;font-weight:700;color:var(--navy);cursor:pointer;text-align:left">${esc(c.name)}</button>
          <span class="contract-product-tag">${esc(c.product || '창호')}</span>
        </div>
        <div class="contract-cust-meta">
          <span class="contract-id-code">${hasQuote ? `GH-${c.id}-v${activeVer}` : `REQ-${c.id}`}</span>
          <span class="contract-date-text">${esc(activeQ?.title || c.address || '-')}</span>
        </div>
      </div>`;

      const typeBadgeColor = !isLatestOfType ? 'gray' : (activeType === '최종견적' ? 'green' : 'blue');
      const typeCellHtml = hasQuote
        ? `<div class="pay-type-cell">
            <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center">
              <span class="badge ${typeBadgeColor}">${esc(activeType)} v${activeVer}</span>
              ${hasMultipleOfType ? (isLatestOfType ? '<span class="badge green" style="font-size:10px">최신</span>' : '<span class="badge gray" style="font-size:10px">이전버전</span>') : ''}
            </div>
            ${latestContract
              ? `<button type="button" class="quote-contract-linked-chip" data-action="contract" data-id="${esc(latestContract.id)}">✓ 계약등록됨 (${esc(latestContract.type)})</button>`
              : `<small class="pay-type-sub">발행일 ${esc(activeQ?.date || c.date || '-')}</small>`}
          </div>`
        : `<div class="pay-type-cell">${badge('그린홈 미발행', 'orange')}<small class="pay-type-sub">그린홈 견적 등록 필요</small></div>`;

      const priceDetailHtml = activeTotal > 0
        ? `<div class="contract-price-cell">
            <div style="display:flex;align-items:baseline;gap:6px;flex-wrap:wrap">
              <span class="badge gray" style="font-size:10px">일시불</span>
              <b class="cash-price-val">${won(activeTotal)}</b>
              ${discAmt > 0 ? `<small style="color:#dc2626">(-${won(discAmt)})</small>` : ''}
            </div>
            <div class="contract-price-sub" style="margin-bottom:4px">
              일시불 마진: <b style="color:${cashMargin >= 0 ? '#15803d' : '#dc2626'}">${cashMargin >= 0 ? '+' : ''}${won(cashMargin)}</b>
              ${supplyCost > 0 ? `<span style="color:#64748b"> (원가 ${won(supplyCost)})</span>` : ''}
            </div>
            <div style="display:flex;align-items:baseline;gap:6px;flex-wrap:wrap;padding-top:4px;border-top:1px dashed #e2e8f0">
              <span class="badge green" style="font-size:10px">그린홈60</span>
              <b style="color:#166534">${won(greenBaseTotal)}</b>
              ${upfrontDisc > 0 ? `<small style="color:#15803d">(선납-${won(upfrontDisc)})</small>` : ''}
            </div>
            <div class="contract-price-sub">
              그린홈60 마진: <b style="color:${greenMargin >= 0 ? '#15803d' : '#dc2626'}">${greenMargin >= 0 ? '+' : ''}${won(greenMargin)}</b>
            </div>
          </div>`
        : `<div class="contract-price-cell"><span style="color:#94a3b8;font-weight:600">미발행 (—)</span><div class="contract-price-sub">그린홈 견적 등록 후 산출</div></div>`;

      const up111 = Math.max(0, Math.max(0, origPrice - 5000000) - upfrontDisc);
      const up222 = Math.max(0, Math.max(0, origPrice - 10000000) - upfrontDisc);
      const up333 = Math.max(0, Math.max(0, origPrice - 15000000) - upfrontDisc);
      const autoTermHtml = origPrice > 0
        ? `<div class="contract-paid-cell" style="font-size:11.5px;line-height:1.5">
            <div><span class="rental-tag" style="background:#dcfce7;color:#166534">111플랜</span> <b>월 111,000원</b> <small style="color:#64748b">(선납 ${won(up111)})</small></div>
            ${origPrice > 10000000 ? `<div><span class="rental-tag" style="background:#dcfce7;color:#166534">222플랜</span> <b>월 222,000원</b> <small style="color:#64748b">(선납 ${won(up222)})</small></div>` : ''}
            ${origPrice > 15000000 ? `<div><span class="rental-tag" style="background:#dcfce7;color:#166534">333플랜</span> <b>월 333,000원</b> <small style="color:#64748b">(선납 ${won(up333)})</small></div>` : ''}
            <div style="color:#64748b;font-size:10.5px">기본 122k/244k/366k · 제휴카드 -25,000원</div>
          </div>`
        : `<span style="font-size:11.5px;color:#94a3b8">—</span>`;

      const viewOwnerHtml = `<div class="contract-status-cell">
        ${hasQuote ? badge(activeQ?.viewed ?? c.viewed ? '열람완료' : '미열람', (activeQ?.viewed ?? c.viewed) ? 'green' : 'gray') : badge('발송전', 'gray')}
        <small class="pay-type-sub">담당 ${esc(c.owner || '미배정')}${c.dispatchCount ? ` · 발송 ${c.dispatchCount}회` : ''}</small>
      </div>`;

      const qIdAttr = activeQ?.id ? ` data-quote-id="${activeQ.id}"` : '';
      const actionsHtml = `<div class="actions">
        ${hasQuote ? btn(`${activeType} v${activeVer} 보기`, 'preview', 'eye', 'sm soft', `data-id="${c.id}" data-type="${esc(activeType)}" data-program="greenhome"${qIdAttr}`) : ''}
        ${hasQuote ? btn('문자·카톡', 'send-quote', 'send', 'sm soft', `data-id="${c.id}" data-type="${esc(activeType)}" data-program="greenhome"${qIdAttr}`) : ''}
        ${btn(hasQuote ? '그린홈 수정' : '그린홈 등록', 'new-green-quote', hasQuote ? 'edit' : 'upload', hasQuote ? 'sm' : 'sm primary', `data-id="${c.id}"${hasQuote ? ` data-type="${esc(activeType)}"${qIdAttr}` : ''}`)}
      </div>`;

      const rowQuoteKey = `${c.id}:${pq ? pq.version : 0}`;
      return `<tr class="${strip.cls.trim()}"><td><input type="checkbox" data-select-green-quote="${rowQuoteKey}" ${selectedGreenQuotes.has(rowQuoteKey) ? 'checked' : ''} aria-label="${esc(c.name)} 선택"></td><td class="card-primary">${custCellHtml}</td><td data-label="견적 구분 · 계약">${typeCellHtml}</td><td data-label="일시불 / 그린홈60 마진" class="money">${priceDetailHtml}</td><td data-label="그린홈 60 조건" class="money">${autoTermHtml}</td><td data-label="열람 · 담당">${viewOwnerHtml}</td><td class="card-actions">${actionsHtml}</td></tr>` + (isExpanded ? renderQuoteInquiryDetailRow(c) : '');
    }).join('') : `<tr><td colspan="7"><div class="empty">${icon('file')}<strong>아직 그린홈 60 견적이 없습니다.</strong>고객을 선택한 뒤 [그린홈 견적 만들기]로 견적서를 발행해 보세요.</div></td></tr>`}</tbody></table></div></section>`;
}
function getContractSchedules(k, isRental = false, fallbackUpfront = 0) {
  if (Array.isArray(k?.schedules) && k.schedules.length) return k.schedules;
  if (isRental) {
    return fallbackUpfront > 0
      ? [{ id: 'upfront', label: '초기납입금', method: k?.rentalUpfrontMethod || 'cash', installmentMonths: k?.rentalUpfrontInstallmentMonths || 0, amount: fallbackUpfront, paid: Number(k?.paid || 0) >= fallbackUpfront }]
      : [];
  }
  const amt = Number(k?.amount || 0);
  const paidAmt = Number(k?.paid || 0);
  return [{
    id: 'full',
    label: '일시납',
    method: (k?.payCategory === 'card' || k?.type === '카드') ? 'card' : 'cash',
    installmentMonths: Number(k?.installmentMonths || 0),
    amount: amt,
    paid: amt > 0 && paidAmt >= amt,
    paidDate: paidAmt >= amt ? (k?.date || '') : ''
  }];
}

function findScheduleCardOrder(k, sch) {
  const allOrders = [...(k?.cardOrders || []), ...(db.paymentOrders || [])];
  if (sch?.paymentOrderId) {
    const byId = allOrders.find(o => o.orderId === sch.paymentOrderId);
    if (byId) return byId;
  }
  return allOrders.find(o => o.contractNo === k?.id && o.scheduleId === sch?.id && o.status !== 'cancelled') || null;
}

function renderScheduleActionChips(k, schedules) {
  if (!schedules || !schedules.length) return '';
  return `<div class="sch-chip-list">${schedules.map(s => {
    const isCard = s.method === 'card';
    const isBank = s.method === 'bank';
    const ord = isCard ? findScheduleCardOrder(k, s) : null;
    const isPaid = Boolean(s.paid || ord?.status === 'paid');
    if (isBank) {
      if (isPaid) {
        return `<button type="button" class="sch-chip is-paid" data-action="open-cash-check" data-id="${esc(k.id)}" data-schedule="${esc(s.id)}" title="클릭하여 은행 정산일 확인·수정">✓ ${esc(s.label)} 정산완료 (${esc(s.paidDate || '확인됨')})</button>`;
      }
      return `<button type="button" class="sch-chip is-unpaid" data-action="open-cash-check" data-id="${esc(k.id)}" data-schedule="${esc(s.id)}" title="클릭하여 은행 정산 입금완료 체크">□ ${esc(s.label)} ${won(s.amount)} · 은행정산 체크</button>`;
    }
    if (isCard) {
      const quotaTag = Number(s.installmentMonths || ord?.installmentMonths || 0) >= 2
        ? `(${s.installmentMonths || ord.installmentMonths}개월)`
        : '(일시불)';
      if (isPaid) {
        return `<button type="button" class="sch-chip is-paid" data-action="open-cash-check" data-id="${esc(k.id)}" data-schedule="${esc(s.id)}" title="클릭하여 카드 결제일 확인·수정">✓ ${esc(s.label)}${esc(quotaTag)} 결제완료 (${esc(s.paidDate || ord?.approvedAtText || '확인됨')})</button>`;
      }
      return `<button type="button" class="sch-chip is-unpaid" data-action="open-cash-check" data-id="${esc(k.id)}" data-schedule="${esc(s.id)}" title="클릭하여 카드 결제완료 및 결제일 체크">□ ${esc(s.label)}${esc(quotaTag)} ${won(s.amount)} · 결제체크</button>`;
    }
    if (isPaid) {
      return `<button type="button" class="sch-chip is-paid" data-action="open-cash-check" data-id="${esc(k.id)}" data-schedule="${esc(s.id)}" title="클릭하여 입금일 확인·수정">✓ ${esc(s.label)} 입금완료 (${esc(s.paidDate || '확인됨')})</button>`;
    }
    return `<button type="button" class="sch-chip is-unpaid" data-action="open-cash-check" data-id="${esc(k.id)}" data-schedule="${esc(s.id)}" title="클릭하여 현금 입금완료 및 입금일 체크">□ ${esc(s.label)} ${won(s.amount)} · 입금체크</button>`;
  }).join('')}</div>`;
}

async function loadEcontractsData(forceRender = true) {
  econtractLoading = true;
  if (forceRender && page === 'econtracts') render();
  try {
    const res = await apiFetch('/api/contracts/econtracts');
    if (res.ok) {
      const data = await res.json().catch(() => ({}));
      if (Array.isArray(data.econtracts)) econtractList = data.econtracts;
      if (Array.isArray(data.templates)) econtractTemplates = data.templates;
    }
  } catch (err) {
    console.warn('loadEcontractsData error:', err);
  } finally {
    econtractLoading = false;
    if (forceRender && page === 'econtracts') render();
  }
}

function econtractsPage() {
  const cs = visibleCustomers();
  const visibleIds = new Set(cs.map(c => Number(c.id)));
  const items = (econtractList || []).filter(ec => visibleIds.has(Number(ec.projectId)));
  const pendingItems = items.filter(ec => ec.status === 'pending');
  const signedItems = items.filter(ec => ec.status === 'signed' || ec.status === 'completed');

  const shownItems = items.filter(ec => {
    if (econtractFilter === 'pending') return ec.status === 'pending';
    if (econtractFilter === 'signed') return ec.status === 'signed' || ec.status === 'completed';
    return true;
  });

  const headBtns =
    btn('새로고침', 'refresh-econtracts', 'refresh', 'secondary') +
    (econtractTab === 'templates'
      ? btn('새 양식 등록', 'new-econtract-template', 'plus', 'primary')
      : btn('전자계약서 발행', 'issue-econtract', 'plus', 'primary'));

  let bodyHtml = '';
  if (econtractTab === 'templates') {
    const tpls = getEffectiveEcontractTemplates();
    bodyHtml = `
      <div class="toolbar">
        <span>등록된 전자계약 양식 <strong>${tpls.length}</strong>종</span>
        <div class="actions">${btn('새 양식 등록', 'new-econtract-template', 'plus', 'sm primary')}</div>
      </div>
      <div style="padding:16px;display:grid;gap:12px">
        ${tpls.length ? tpls.map(t => `
          <div style="border:1px solid #e2e8f0;border-radius:12px;padding:16px;background:#fff;display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;align-items:flex-start">
            <div style="flex:1;min-width:240px">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
                <strong style="font-size:15px;color:#0f172a">${esc(t.name)}</strong>
                ${t.isDefault ? '<span class="badge blue">기본 양식</span>' : ''}
                <span class="badge gray">${esc(t.category || '창호')}</span>
                <span class="badge green">v${Number(t.version || 1)}.0</span>
              </div>
              <div style="font-size:12px;color:#64748b;line-height:1.5;margin-bottom:6px">
                ${esc(String(t.body || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()).slice(0, 140)}...
              </div>
              <div style="font-size:11.5px;color:#94a3b8">최근 수정: ${esc((t.updatedAt || '').slice(0, 10) || '-')}</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
              ${btn('모바일 미리보기', 'preview-econtract-tpl-mobile', 'phone', 'sm soft', `data-id="${esc(t.id)}"`)}
              ${btn('PDF 미리보기', 'preview-econtract-tpl-pdf', 'eye', 'sm soft', `data-id="${esc(t.id)}"`)}
              ${btn('양식 수정', 'edit-econtract-template', 'edit', 'sm primary', `data-id="${esc(t.id)}"`)}
              ${!t.isDefault ? btn('기본 지정', 'default-econtract-template', 'check', 'sm soft', `data-id="${esc(t.id)}"`) : ''}
              ${tpls.length > 1 ? btn('삭제', 'delete-econtract-template', 'trash', 'sm danger', `data-id="${esc(t.id)}"`) : ''}
            </div>
          </div>
        `).join('') : '<div class="empty">등록된 전자계약 양식이 없습니다.</div>'}
      </div>
    `;
  } else {
    const shownNos = shownItems.map(ec => ec.contractNo);
    const allEcSelected = shownNos.length > 0 && shownNos.every(no => selectedEcontracts.has(no));
    const selectedCount = shownNos.filter(no => selectedEcontracts.has(no)).length;

    bodyHtml = `
      <div class="toolbar">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
          <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:13px">
            <input type="checkbox" data-ec-select-all="1" ${allEcSelected ? 'checked' : ''} style="width:auto;margin:0"> 전체 선택
          </label>
          <button type="button" class="btn sm ${econtractFilter === 'all' ? 'primary' : 'soft'}" data-action="econtract-filter" data-value="all">전체 (${items.length})</button>
          <button type="button" class="btn sm ${econtractFilter === 'pending' ? 'primary' : 'soft'}" data-action="econtract-filter" data-value="pending">서명 대기 (${pendingItems.length})</button>
          <button type="button" class="btn sm ${econtractFilter === 'signed' ? 'primary' : 'soft'}" data-action="econtract-filter" data-value="signed">서명 완료 (${signedItems.length})</button>
          ${selectedCount > 0 ? btn(`선택 문자발송 (${selectedCount})`, 'send-selected-econtract-sms', 'send', 'sm primary') + btn(`선택 삭제 (${selectedCount})`, 'delete-selected-econtracts', 'trash', 'sm danger') : ''}
        </div>
        <div class="actions">
          ${econtractLoading ? '<span style="font-size:12px;color:#64748b">불러오는 중...</span>' : ''}
        </div>
      </div>
      <div class="table-wrap">
        <table class="mobile-card-table">
          <thead>
            <tr>
              <th style="width:36px"><input type="checkbox" data-ec-select-all="1" ${allEcSelected ? 'checked' : ''} aria-label="전자계약 전체 선택" style="width:auto;margin:0"></th>
              <th>고객 / 연락처 · 주소</th>
              <th>적용 양식</th>
              <th>계약금액 (선금 / 잔금)</th>
              <th>문자 발송</th>
              <th>서명 상태</th>
              <th>서명 일시</th>
              <th>관리</th>
            </tr>
          </thead>
          <tbody>
            ${shownItems.length ? shownItems.map(ec => {
              const isSigned = ec.status === 'signed' || ec.status === 'completed';
              const isChecked = selectedEcontracts.has(ec.contractNo);
              const cType = ec.contractType || 'lump_sum';
              const typeBadge = cType === 'rental'
                ? '<span class="badge purple">렌탈</span>'
                : cType === 'green'
                ? '<span class="badge green">그린리모델링</span>'
                : '<span class="badge blue">일시불</span>';
              const paySubText = cType === 'rental'
                ? `선납 ${won(ec.rentalUpfront ?? ec.depositAmount ?? 0)} · 월 ${won(ec.rentalMonthly ?? 0)} (${Number(ec.rentalMonths || 60)}개월)`
                : cType === 'green'
                ? '계약 시 고객 납부금액 없음'
                : `선금 ${won(ec.depositAmount)} / 잔금 ${won(ec.balanceAmount)}`;
              const statusBadge = isSigned
                ? '<span class="badge green">서명 완료</span>'
                : ec.status === 'cancelled'
                ? '<span class="badge red">취소</span>'
                : '<span class="badge orange">서명 대기</span>';
              const smsBadge = ec.smsStatus === 'sent'
                ? `<span class="badge blue">발송완료${ec.smsSentCount > 1 ? ` (${ec.smsSentCount}회)` : ''}</span><div style="font-size:11px;color:#64748b;margin-top:2px">${esc(ec.smsSentAt || '-')}</div>`
                : ec.smsStatus === 'failed'
                ? `<span class="badge red">발송실패</span><div style="font-size:11px;color:#dc2626;margin-top:2px">${esc(ec.smsLastError || '오류')}</div>`
                : '<span style="color:#94a3b8;font-size:12px">미발송</span>';
              return `
                <tr>
                  <td><input type="checkbox" data-ec-select="${esc(ec.contractNo)}" ${isChecked ? 'checked' : ''} aria-label="${esc(ec.contractNo)} 선택" style="width:auto;margin:0"></td>
                  <td class="card-primary">
                    <div style="font-weight:700;color:#0f172a;display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                      <button type="button" data-action="customer" data-id="${ec.projectId}" style="background:none;border:0;padding:0;font:inherit;font-weight:700;color:var(--navy);cursor:pointer">${esc(ec.customerName || '고객')}</button>
                      <span class="contract-product-tag">${esc(ec.product || '창호')}</span>
                      ${typeBadge}
                    </div>
                    <div style="font-size:12px;color:#475569;margin-top:3px">${esc(ec.customerPhone || findC(ec.projectId)?.phone || '-')} · ${esc(ec.contractDate || '-')}${ec.quoteNo ? ` · ${esc(ec.quoteNo)}` : ''}</div>
                    <div style="font-size:11.5px;color:#64748b;margin-top:2px">${esc(ec.address || findC(ec.projectId)?.address || '주소 미입력')}</div>
                  </td>
                  <td data-label="적용 양식">
                    <div style="font-size:13px;font-weight:600;color:#1e293b">${esc(ec.templateName || '표준 전자계약서')}</div>
                    ${ec.scheduledDate ? `<div style="font-size:11.5px;color:#64748b">시공예정: ${esc(ec.scheduledDate)}</div>` : ''}
                  </td>
                  <td data-label="계약금액" class="money">
                    <div style="font-weight:700">${won(ec.totalAmount)}</div>
                    <div style="font-size:11.5px;color:#64748b">${paySubText}</div>
                  </td>
                  <td data-label="문자 발송">${smsBadge}</td>
                  <td data-label="서명 상태">${statusBadge}</td>
                  <td data-label="서명 일시">
                    ${isSigned ? `<div style="font-size:12.5px;font-weight:600;color:#047857">${esc(ec.signedAt || '-')}</div><div style="font-size:11.5px;color:#64748b">${esc(ec.signedByName || ec.customerName || '')}</div>` : '<span style="color:#94a3b8;font-size:12px">고객 서명 대기중</span>'}
                  </td>
                  <td data-label="관리">
                    <div style="display:flex;gap:6px;flex-wrap:wrap">
                      ${btn('계약서 보기', 'view-econtract', 'eye', 'sm primary', `data-id="${esc(ec.contractNo)}"`)}
                      ${btn('문자발송', 'send-one-econtract-sms', 'send', 'sm soft', `data-id="${esc(ec.contractNo)}"`)}
                      ${btn('견적서 미리보기', 'preview-quote-by-project', 'external', 'sm soft', `data-id="${ec.projectId}"`)}
                    </div>
                  </td>
                </tr>
              `;
            }).join('') : `<tr><td colspan="8" class="empty">등록된 전자계약 내역이 없습니다. 우측 상단 [전자계약서 발행]으로 계약서를 생성해 보세요.</td></tr>`}
          </tbody>
        </table>
      </div>
    `;
  }

  return pageHead('전자계약 관리', '모바일 견적서에 연동되는 시공 전자계약서 양식을 관리하고 고객 서명 내역을 확인하세요.', headBtns, 'E-CONTRACT & TEMPLATES') +
    `<div class="metrics">
      ${metric('전체 전자계약', items.length, '건', '모바일 견적 연동 계약', 'contract', '', 'econtract-tab', 'data-value="list"')}
      ${metric('서명 대기', pendingItems.length, '건', '고객 서명 요청중', 'clock', 'orange', 'econtract-filter', 'data-value="pending"')}
      ${metric('서명 완료', signedItems.length, '건', '전자서명 체결 완료', 'check', 'green', 'econtract-filter', 'data-value="signed"')}
      ${metric('계약 양식', getEffectiveEcontractTemplates().length, '종', '표준·맞춤 양식 관리', 'file', 'purple', 'econtract-tab', 'data-value="templates"')}
    </div>` +
    `<section class="panel">
      <div class="tabs">
        <button class="tab ${econtractTab === 'list' ? 'active' : ''}" data-action="econtract-tab" data-value="list">계약 내역 <span class="count">${items.length}</span></button>
        <button class="tab ${econtractTab === 'templates' ? 'active' : ''}" data-action="econtract-tab" data-value="templates">양식 관리 <span class="count">${getEffectiveEcontractTemplates().length}</span></button>
      </div>
      ${bodyHtml}
    </section>`;
}

const FULL_FTC_STANDARD_BODY_CLIENT = `<div class="ftc-mobile-header">
  <div class="ftc-logo-pair">
    <img src="/assets/econtract/kcc-homecc-logo.png" alt="KCC Homecc" class="kcc-contract-logo">
    <img src="/assets/econtract/ftc-logo.png" alt="공정거래위원회" class="ftc-logo-img">
  </div>
  <div class="ftc-std-badge">공정거래위원회 표준약관 제10079호 (2018. 3. 21. 제정)</div>
  <h3>실내건축·창호 공사 표준계약서</h3>
</div>
<h4>제1조(목적)</h4>
<p>이 계약서는 실내건축·창호 공사를 의뢰한 소비자와 시공업자 사이에 체결된 공사 계약상의 권리·의무 및 책임에 관한 사항을 규정함을 목적으로 한다.</p>
<h4>제2조(계약서 제공·설명 의무)</h4>
<p>"시공업자"는 계약체결 시 소비자에게 상호 및 대표자 성명, 영업소재지 주소("소비자"의 불만을 처리할 수 있는 곳의 주소 포함)를 기재한 본 계약서, 공사면허 등을 소비자에게 제공하고 다음 각 호의 규정을 "소비자"가 이해할 수 있도록 설명하여야 한다.</p>
<ol><li>시공장소 및 공사일정</li><li>공사비(계약금, 중도금, 잔금) 및 지급방법</li><li>공사의 범위 및 공사의 내역</li><li>연체료 및 지체보상금</li><li>계약보증 및 해제, 위약금</li><li>공사의 변경, 양도양수, 하자보수</li></ol>
<h4>제3조(계약내용)</h4>
<ul>
  <li>① <b>시공 장소:</b> {{시공주소}}</li>
  <li>② <b>공사일정:</b> {{시공예정일}}<br><small>※ 단, 아파트 입주예정일 지연 등 부득이한 사정이 발생한 경우 "소비자"와 "시공업자"는 합의하여 공사 완공일자를 조정할 수 있다.</small></li>
  <li>③ {{계약방식상세}}</li>
  <li>④ "시공업자"는 제3조 제3항의 공사금액을 원자재 가격 상승 등을 이유로 인상할 수 없다.</li>
  <li>⑤ 공사의 범위 및 공사의 내역: "시공업자"는 "소비자"가 쉽게 이해할 수 있도록 소비자에게 공사의 범위와 물량, 시공자재의 제품, 규격 등을 기재한 별도의 내역서(모바일 최종견적서)를 제출하여야 한다.</li>
  <li>⑥ 창호 공사의 경우에는 시공자재의 제품명(제조사), 제품색상, 유리두께, 유리색상 등을 구체적으로 기재한다.</li>
</ul>
<h4>제4조("시공업자"의 의무)</h4>
<p>① "시공업자"는 제3조의 계약내용을 준수하여 공사를 완료하여야 한다.<br>② "시공업자"는 공사완료 후 당초 설계서에 의한 공사내용이 계약내용과 이상이 없음을 "소비자"에게 확인시켜야 한다.<br>③ "시공업자"는 제10조 규정에 따라 하자보수의 책임을 진다.</p>
<h4>제5조("소비자"의 의무)</h4>
<p>① "소비자"는 제3조 제3항의 공사금액을 정해진 기일에 "시공업자"에게 지급하여야 한다.<br>② "소비자"는 공사금액을 지급함에 있어 하자가 발견되었을 경우 "소비자"는 하자의 보수나 하자보수에 갈음하는 금액을 "시공업자"에게 청구할 수 있으며, 이를 청구한 경우 "소비자"는 "시공업자"가 하자를 보수하거나 하자보수에 갈음하는 금액을 지급할 때까지 그에 상응하는 공사금액의 지급을 거절할 수 있다.</p>
<h4>제6조(지연배상)</h4>
<p>① "소비자"가 공사금액의 지급을 지연한 경우 "소비자"는 연체일로부터 실제 지급일까지 (18)%의 연체이율을 적용한 지연손해금을 "시공업자"에게 지급하여야 한다. 다만, 연체이율은 시중은행 일반자금 대출의 연체이율 범위내에서 정하도록 한다.<br>② "시공업자"가 계약서에서 정한 공사완료 일자를 준수하지 않을 경우 "시공업자"는 "소비자"가 공사완료 이전까지 지급한 금액에 대하여 공사지연일로부터 최종 공사완공일까지 기간에 전항의 연체이율을 적용한 지연손해금을 "소비자"에게 지급하여야 한다.</p>
<h4>제7조(계약해제 및 위약금)</h4>
<p>① "소비자" 또는 "시공업자"는 다음 각 호의 어느 하나에 해당하는 경우 상대방에게 서면으로 즉시 계약을 해제할 수 있다.<br>가) "시공업자"의 책임 있는 사유로 공사완료일 내에 공사를 완성할 가능성이 없음이 명백한 경우<br>나) "소비자" 또는 "시공업자"가 계약조건을 위반하여 그 위반으로 계약의 목적을 달성할 수 없을 경우<br>② "소비자"는 "시공업자"가 정당한 사유 없이 착공을 지연한 경우 상당한 기간을 정하여 서면으로 계약의 이행을 최고한 후 동 기간 내에 계약이 이행되지 아니한 때 계약을 해제할 수 있다.<br>③ "소비자" 또는 "시공업자"의 귀책사유로 계약이 해제된 경우 다음 각 호의 규정에 의한 위약금을 상대방에게 지급하여야 한다.<br>가) 계약 또는 계약 후 실측만 한 경우: 총 공사금액의 (5)% (단, 총 공사금액의 10%를 초과할 수 없음)<br>나) 제작 또는 공사에 착수한 경우: 실 손해액 배상</p>
<h4>제8조(공사변경)</h4>
<p>① "시공업자"는 공사의 설계 및 자재변경 등으로 인하여 계약한 제품의 공급이 불가능할 경우 변경 시공할 내역을 "소비자"에게 통보하고, "소비자"와 협의한 후 동질·동가의 제품으로 시공할 수 있다. 다만, 이를 이유로 제3조 3항의 공사금액을 인상할 수 없다.<br>② "소비자"의 사정에 의하여 공사내용이 변경되는 경우 "소비자"와 "시공업자"는 협의하여 변경할 수 있고, 공사내용의 변경으로 발생하는 추가비용은 "소비자"가 지급한다.</p>
<h4>제9조(양도양수)</h4>
<p>① "소비자"는 매매 등 계약의 이행에 영향을 미치는 사유가 발생하였을 때에는 "시공업자"에게 서면으로 통지하여야 한다.<br>② "소비자"의 건축물에 대한 매매 등 소유권 이전이 발생한 경우 "소비자"와 "시공업자"는 본 계약이 소유권을 이전받는 자에게 승계되도록 노력하여야 한다. 다만, 본 계약이 승계되지 아니한 경우 "소비자" 또는 "시공업자"는 계약을 해제할 수 있고 "소비자"는 제7조 제2항에 따른 위약금을 "시공업자"에게 지급하여야 한다.</p>
<h4>제10조(하자보수)</h4>
<p>① "시공업자"는 공사완료 후, 균열, 누수, 파손 등의 하자가 발생하였을 때 다음 각 호에 해당하는 기간(이하 '무상 수리기간')에는 무상 수리를 해주어야 한다. 다만 무상 수리기간 중 "소비자"의 사용상 부주의로 하자가 발생하여 "소비자"가 "시공업자"에게 수리를 청구한 경우, "시공업자"는 수리에 응하되 그 비용은 "소비자"가 부담한다.<br>가) 실내건축 공사: 공사 종료 후 1년 이내<br>나) 창호 공사: 공사 종료 후 2년 이내(유리는 1년)<br>② "시공업자"는 무상 수리기간이 지난 후 발생한 하자에 대하여 "소비자"가 수리를 요청하는 경우 "소비자"의 비용 부담으로 유상수리 할 수 있다.<br>③ "시공업자"가 공사에 사용한 제품이 계약서상의 규격에 미달할 경우 "소비자"는 "시공업자"에게 교체시공이나 공사금액 차액 환급 등의 손해배상을 청구할 수 있다.</p>
<h4>제11조(분쟁의 해결)</h4>
<p>이 계약서에서 규정하지 않은 사항과 해석에 관하여는 건설산업기본법, 약관의 규제 등에 관한 법률, 공정거래위원회가 정하는 소비자 보호지침 및 관계법령 또는 상관례에 따른다.</p>
<h4>제12조(관할법원)</h4>
<p>이 계약과 관련된 분쟁에 관한 소송은 민사소송법상의 관할법원에 제기하여야 한다.</p>
<h4>특약사항</h4>
<p>{{특약사항}}</p>
<div class="ftc-notice-box"><b>&lt;소비자 유의사항&gt;</b><br>공사예정금액이 1,500만원 이상인 경우에는 사업자가 「건설산업기본법」에 따라 전문건설업에 등록한 업체인지 확인(건설업등록증 및 건설업수첩)하는 것이 좋습니다.</div>
<div class="ftc-parties-box">
  <div class="ftc-party"><b>[소비자]</b><div>주 소: {{시공주소}}</div><div>연락처: {{연락처}}</div><div>성 명: {{고객명}} (전자서명)</div></div>
  <div class="ftc-party"><b>[시공업자]</b><div>상 호: 주식회사 라이프앤조이 (사업자번호: 388-86-02921)</div><div>주 소: 경기도 하남시 덕풍동로 111-21, 10층 1001-1107호(덕풍동, 덕풍동 744 케이앤몰)</div><div>연락처: 1588-0883</div><div class="ftc-ceo-seal-line">대표자: 김 지 훈 <img src="/assets/econtract/lifenjoy-seal.png" alt="주식회사 라이프앤조이 법인인감" class="ftc-inline-seal"></div></div>
</div>`;

function getEffectiveEcontractTemplates() {
  if (Array.isArray(econtractTemplates) && econtractTemplates.length) {
    return econtractTemplates.map(t => ({
      ...t,
      body: String(t.body || '').includes('제12조') ? t.body : FULL_FTC_STANDARD_BODY_CLIENT
    }));
  }
  return [
    {
      id: 'tpl_kcc_window_std',
      name: '실내건축·창호 공사 표준계약서 (공정위 제10079호)',
      category: '창호',
      version: 2,
      isDefault: true,
      defaultSpecialTerms: '1. 시공 일정은 제작 완료 및 현장 여건에 따라 사전 협의 후 확정됩니다.\n2. 기존 창호 철거 및 폐기물 처리는 모바일 최종견적서 포함 내역 기준으로 진행됩니다.',
      body: FULL_FTC_STANDARD_BODY_CLIENT
    }
  ];
}

async function openIssueEcontractDialog(preselectProjectId = 0) {
  if (!econtractTemplates || !econtractTemplates.length) {
    await loadEcontractsData(false);
  }
  const cs = visibleCustomers();
  const tpls = getEffectiveEcontractTemplates();
  const defaultTpl = tpls.find(t => t.isDefault) || tpls[0];
  const today = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);

  const body = `
    <form id="issue-econtract-form">
      <div class="dialog-body" style="display:flex;flex-direction:column;gap:14px">
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:12px">
          <div style="font-size:12px;font-weight:800;color:#1e293b;letter-spacing:-0.01em">1. 계약 대상 및 양식</div>
          <div class="field" style="margin:0">
            <label for="ec-issue-project">고객 / 공사건 선택 <span>*</span></label>
            <select class="select" name="projectId" id="ec-issue-project" required style="width:100%;max-width:100%">
              <option value="">고객을 선택해 주세요</option>
              ${cs.map(c => `<option value="${c.id}" data-quote="${Number(c.quote || 0)}" data-phone="${esc(c.phone || '')}" data-addr="${esc(c.address || '')}" data-product="${esc(c.product || '창호')}">${esc(c.name)} (${esc(c.product || '창호')} · ${won(c.quote || 0)})</option>`).join('')}
            </select>
          </div>
          <div id="ec-issue-cust-card" hidden style="background:#ffffff;border:1px solid #dbeafe;border-radius:10px;padding:10px 12px;font-size:12.5px;line-height:1.55;color:#334155"></div>
          <div class="field" style="margin:0" id="ec-issue-quote-wrap" hidden>
            <label for="ec-issue-quote">발행된 견적서 선택 <span>*</span></label>
            <select class="select" name="quoteId" id="ec-issue-quote" style="width:100%;max-width:100%"></select>
          </div>
          <div class="field" style="margin:0">
            <label for="ec-issue-template">전자계약 양식 <span>*</span></label>
            <select class="select" name="templateId" id="ec-issue-template" required style="width:100%;max-width:100%">
              ${tpls.map(t => `<option value="${esc(t.id)}" ${t.id === defaultTpl?.id ? 'selected' : ''}>${esc(t.name)} (${esc(t.category || '창호')})</option>`).join('')}
            </select>
          </div>
        </div>

        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">
            <span style="font-size:12px;font-weight:800;color:#1e293b">2. 계약 방식 · 금액 · 일정</span>
            <span style="font-size:11.5px;color:#64748b">납부계좌: (KB국민) 421701-04-286350</span>
          </div>
          <div class="field" style="margin:0">
            <label>계약 방식 <span>*</span></label>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px" id="ec-type-radios">
              <label style="display:flex;align-items:center;justify-content:center;gap:7px;padding:10px 8px;border:1.5px solid #2563eb;background:#eff6ff;border-radius:9px;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap">
                <input type="radio" name="contractType" value="lump_sum" checked style="width:auto;margin:0;flex-shrink:0;accent-color:#2563eb"> <span>일시불</span>
              </label>
              <label style="display:flex;align-items:center;justify-content:center;gap:7px;padding:10px 8px;border:1.5px solid #cbd5e1;background:#fff;border-radius:9px;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap">
                <input type="radio" name="contractType" value="rental" style="width:auto;margin:0;flex-shrink:0;accent-color:#2563eb"> <span>렌탈</span>
              </label>
              <label style="display:flex;align-items:center;justify-content:center;gap:7px;padding:10px 8px;border:1.5px solid #cbd5e1;background:#fff;border-radius:9px;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap">
                <input type="radio" name="contractType" value="green" style="width:auto;margin:0;flex-shrink:0;accent-color:#2563eb"> <span>그린리모델링</span>
              </label>
            </div>
          </div>
          <div class="field" style="margin:0">
            <label for="ec-issue-total">총 공사금액(부가세 포함 · 원) <span>*</span></label>
            <input class="input" type="text" inputmode="numeric" name="totalAmount" id="ec-issue-total" required value="0" style="width:100%;text-align:right;font-weight:800;font-size:15px">
          </div>
          <div id="ec-fields-lump" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div class="field" style="margin:0">
              <label for="ec-issue-deposit">선금(원)</label>
              <input class="input" type="text" inputmode="numeric" name="depositAmount" id="ec-issue-deposit" value="0" style="width:100%;text-align:right;font-weight:600">
            </div>
            <div class="field" style="margin:0">
              <label for="ec-issue-balance">잔금(원)</label>
              <input class="input" type="text" inputmode="numeric" name="balanceAmount" id="ec-issue-balance" value="0" style="width:100%;text-align:right;font-weight:600">
            </div>
          </div>
          <div id="ec-fields-rental" hidden style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
            <div class="field" style="margin:0">
              <label for="ec-issue-upfront">선납금(원)</label>
              <input class="input" type="text" inputmode="numeric" name="rentalUpfront" id="ec-issue-upfront" value="0" style="width:100%;text-align:right;font-weight:600">
            </div>
            <div class="field" style="margin:0">
              <label for="ec-issue-monthly">월 렌탈료(원)</label>
              <input class="input" type="text" inputmode="numeric" name="rentalMonthly" id="ec-issue-monthly" value="111,000" style="width:100%;text-align:right;font-weight:600">
            </div>
            <div class="field" style="margin:0">
              <label for="ec-issue-months">렌탈기간(개월)</label>
              <input class="input" type="number" name="rentalMonths" id="ec-issue-months" value="60" min="1" style="width:100%;text-align:right;font-weight:600">
            </div>
          </div>
          <div id="ec-fields-green" hidden style="background:#ecfdf5;border:1px solid #a7f3d0;border-radius:10px;padding:10px 12px;font-size:12px;line-height:1.55;color:#065f46">
            <div>• 공사 비용은 금융사로부터 (주)라이프앤조이가 수령함 (공사 완료 증빙 후)</div>
            <div>• 고객은 금융사에 매달 공사 할부금 상환</div>
            <div>• <b>계약 시 고객이 납부할 금액은 없음.</b></div>
          </div>
          <div class="field-grid">
            <div class="field" style="margin:0">
              <label for="ec-issue-date">계약일자</label>
              <input class="input" type="date" id="ec-issue-date" name="contractDate" value="${today}" style="width:100%;cursor:pointer">
            </div>
            <div class="field" style="margin:0">
              <label for="ec-issue-sched">공사일정 (시공예정일)</label>
              <input class="input" type="date" id="ec-issue-sched" name="scheduledDate" value="" style="width:100%;cursor:pointer">
            </div>
          </div>
        </div>

        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:10px">
          <div style="font-size:12px;font-weight:800;color:#1e293b">3. 안내사항 및 특약사항</div>
          <div style="font-size:12px;color:#475569;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:8px 10px">
            <b>기본 안내:</b> 납부계좌번호 : (KB국민) 421701-04-286350 / (주)라이프앤조이
          </div>
          <div class="field" style="margin:0">
            <label for="ec-issue-extra-notice">추가 안내사항 (선택)</label>
            <textarea class="textarea" name="extraNotice" id="ec-issue-extra-notice" rows="2" placeholder="추가 안내사항이 있을 경우 입력해 주세요 (선택)" style="width:100%;background:#fff"></textarea>
          </div>
          <div class="field" style="margin:0">
            <label for="ec-issue-terms">특약사항</label>
            <textarea class="textarea" name="specialTerms" id="ec-issue-terms" rows="3" style="width:100%;background:#fff">${esc(defaultTpl?.defaultSpecialTerms || '')}</textarea>
          </div>
        </div>

        <div class="notice-text" style="margin:0">발행 즉시 고객의 <b>모바일 견적서</b> 상단에 전자계약 서명 배너와 서명 버튼이 표시되며, 서명 완료 후 <b>공정위 표준계약서 PDF (사업자등록증·법인통장 첨부)</b>를 내려받을 수 있습니다.</div>
      </div>
      <div class="dialog-footer">
        ${btn('취소', 'close')}
        <button type="submit" class="btn primary">${icon('check')}전자계약서 발행하기</button>
      </div>
    </form>
  `;

  openDialog(
    '전자계약서 발행',
    body,
    '',
    '',
    '모바일 견적서에 연동되는 시공 전자계약서를 발행합니다.'
  );

  const projSel = $('#ec-issue-project');
  const custCard = $('#ec-issue-cust-card');
  const quoteWrap = $('#ec-issue-quote-wrap');
  const quoteSel = $('#ec-issue-quote');
  const totInp = $('#ec-issue-total');
  const depInp = $('#ec-issue-deposit');
  const balInp = $('#ec-issue-balance');
  const tplSel = $('#ec-issue-template');
  const termsInp = $('#ec-issue-terms');

  const parseNumVal = v => Number(String(v || '').replace(/\D/g, '')) || 0;
  const fmtNumVal = n => Math.max(0, Number(n || 0)).toLocaleString('ko-KR');

  const upfrontInp = $('#ec-issue-upfront');
  const monthlyInp = $('#ec-issue-monthly');
  const monthsInp = $('#ec-issue-months');
  const schedInp = $('#ec-issue-sched');
  if (schedInp) {
    schedInp.addEventListener('input', () => { schedInp.dataset.userEdited = '1'; });
  }
  if (projSel && schedInp) {
    projSel.addEventListener('change', () => { delete schedInp.dataset.userEdited; });
  }

  const applyAmountsForSelection = () => {
    const pid = Number(projSel?.value || 0);
    const cust = cs.find(x => Number(x.id) === pid) || null;
    if (schedInp && !schedInp.dataset.userEdited) {
      const kMatch = (db.contracts || []).find(k => Number(k.cid) === pid);
      schedInp.value = kMatch?.buildDate || cust?.build || '';
    }
    const selectedOpt = quoteSel?.selectedOptions?.[0];
    const qPrice = Number(selectedOpt?.dataset?.price || cust?.quote || 0);
    const selectedType = $('#issue-econtract-form input[name="contractType"]:checked')?.value || 'lump_sum';

    if (qPrice > 0) {
      totInp.value = fmtNumVal(qPrice);
    }
    const baseTotal = parseNumVal(totInp.value) || qPrice;

    if (selectedType === 'lump_sum') {
      const cashContract = (db.contracts || []).find(k => Number(k.cid) === pid && isCashContract(k));
      const amt = cashContract && Number(cashContract.amount) > 0 && !selectedOpt?.dataset?.price
        ? Number(cashContract.amount)
        : baseTotal;
      if (amt > 0) totInp.value = fmtNumVal(amt);
      const dep = Math.round((amt || 0) * 0.5);
      depInp.value = fmtNumVal(dep);
      balInp.value = fmtNumVal(Math.max(0, (amt || 0) - dep));
    } else if (selectedType === 'rental') {
      const rentalApp = (db.applications || []).find(a => Number(a.cid) === pid && a.status !== '반려');
      if (rentalApp) {
        const mo = Number(rentalApp.monthly || 111000);
        const up = Number(rentalApp.upfront ?? Math.max(0, baseTotal - (mo === 333000 ? 15000000 : mo === 222000 ? 10000000 : 5000000)));
        const mths = parseInt(rentalApp.plan, 10) || 60;
        if (upfrontInp) upfrontInp.value = fmtNumVal(up);
        if (monthlyInp) monthlyInp.value = fmtNumVal(mo);
        if (monthsInp) monthsInp.value = String(mths);
      } else {
        const mo = baseTotal > 15000000 ? 111000 : baseTotal > 10000000 ? 111000 : 111000;
        const threshold = mo === 333000 ? 15000000 : mo === 222000 ? 10000000 : 5000000;
        const up = Math.max(0, baseTotal - threshold);
        if (upfrontInp) upfrontInp.value = fmtNumVal(up);
        if (monthlyInp) monthlyInp.value = fmtNumVal(mo);
        if (monthsInp) monthsInp.value = '60';
      }
    } else if (selectedType === 'green') {
      depInp.value = '0';
      balInp.value = '0';
    }
  };

  const syncContractTypeUI = () => {
    const selectedType = $('#issue-econtract-form input[name="contractType"]:checked')?.value || 'lump_sum';
    const lumpEl = $('#ec-fields-lump');
    const rentEl = $('#ec-fields-rental');
    const greenEl = $('#ec-fields-green');
    if (lumpEl) { lumpEl.hidden = selectedType !== 'lump_sum'; lumpEl.style.display = selectedType === 'lump_sum' ? 'grid' : 'none'; }
    if (rentEl) { rentEl.hidden = selectedType !== 'rental'; rentEl.style.display = selectedType === 'rental' ? 'grid' : 'none'; }
    if (greenEl) { greenEl.hidden = selectedType !== 'green'; greenEl.style.display = selectedType === 'green' ? 'block' : 'none'; }
    $$('#ec-type-radios label').forEach(lbl => {
      const checked = lbl.querySelector('input')?.checked;
      lbl.style.borderColor = checked ? '#2563eb' : '#cbd5e1';
      lbl.style.background = checked ? '#eff6ff' : '#fff';
    });
    applyAmountsForSelection();
  };
  $$('#ec-type-radios input').forEach(r => r.addEventListener('change', syncContractTypeUI));
  syncContractTypeUI();

  ['#ec-issue-date', '#ec-issue-sched'].forEach(sel => {
    const el = $(sel);
    if (el) {
      const openPicker = () => { try { el.showPicker?.(); } catch {} };
      el.addEventListener('click', openPicker);
      el.addEventListener('focus', openPicker);
    }
  });
  upfrontInp?.addEventListener('input', () => { const v = parseNumVal(upfrontInp.value); upfrontInp.value = v ? fmtNumVal(v) : '0'; });
  monthlyInp?.addEventListener('input', () => { const v = parseNumVal(monthlyInp.value); monthlyInp.value = v ? fmtNumVal(v) : '0'; });

  projSel?.addEventListener('change', () => {
    const opt = projSel.selectedOptions[0];
    const pid = Number(projSel.value || 0);
    const cust = cs.find(x => Number(x.id) === pid) || null;
    if (custCard) {
      if (opt && opt.value) {
        custCard.hidden = false;
        custCard.innerHTML = `<div><b>품목:</b> ${esc(opt.dataset.product || '창호')} &nbsp;·&nbsp; <b>연락처:</b> ${esc(opt.dataset.phone || '-')}</div><div><b>시공 주소:</b> ${esc(opt.dataset.addr || '주소 미입력 (견적서 정보 기준)')}</div>`;
      } else {
        custCard.hidden = true;
      }
    }

    const pQuotes = Array.isArray(cust?.publishedQuotes) ? cust.publishedQuotes.slice() : [];
    pQuotes.sort((a, b) => {
      const aFinal = (a.quoteType === '최종견적' ? 1 : 0);
      const bFinal = (b.quoteType === '최종견적' ? 1 : 0);
      if (aFinal !== bFinal) return bFinal - aFinal;
      return (Number(b.version) || 0) - (Number(a.version) || 0);
    });

    if (quoteWrap && quoteSel) {
      if (pid && pQuotes.length > 0) {
        quoteWrap.hidden = false;
        quoteSel.innerHTML = pQuotes.map((pq, i) => {
          const ver = displayQuoteVer(pq, pQuotes);
          const tag = pq.quoteType === '최종견적' ? '★ 최종견적' : (pq.quoteType || '가견적');
          return `<option value="${esc(pq.id)}" data-price="${Number(pq.totalPrice || 0)}" data-qtype="${esc(pq.quoteType || '')}" data-qno="${esc(pq.title || `v${ver}`)}" ${i === 0 ? 'selected' : ''}>[${tag} v${ver}] ${esc(pq.title || '모바일 견적서')} · ${won(pq.totalPrice || 0)} (${esc(pq.date || '-')})</option>`;
        }).join('');
      } else if (pid) {
        quoteWrap.hidden = false;
        quoteSel.innerHTML = `<option value="" data-price="${Number(cust?.quote || 0)}" data-qno="P-${pid}">등록된 견적 기준 · ${won(cust?.quote || 0)}</option>`;
      } else {
        quoteWrap.hidden = true;
        quoteSel.innerHTML = '';
      }
    }
    applyAmountsForSelection();
  });

  quoteSel?.addEventListener('change', () => {
    applyAmountsForSelection();
  });

  if (preselectProjectId && projSel) {
    projSel.value = String(preselectProjectId);
    projSel.dispatchEvent(new Event('change'));
  }
  totInp?.addEventListener('input', () => {
    const t = parseNumVal(totInp.value);
    const d = Math.round(t * 0.5);
    totInp.value = t ? fmtNumVal(t) : '0';
    depInp.value = d ? fmtNumVal(d) : '0';
    balInp.value = fmtNumVal(Math.max(0, t - d));
  });
  depInp?.addEventListener('input', () => {
    const t = parseNumVal(totInp.value);
    const d = parseNumVal(depInp.value);
    depInp.value = d ? fmtNumVal(d) : '0';
    balInp.value = fmtNumVal(Math.max(0, t - d));
  });
  balInp?.addEventListener('input', () => {
    const b = parseNumVal(balInp.value);
    balInp.value = b ? fmtNumVal(b) : '0';
  });
  tplSel?.addEventListener('change', () => {
    const found = tpls.find(t => t.id === tplSel.value);
    if (found && termsInp) termsInp.value = found.defaultSpecialTerms || '';
  });

  $('#issue-econtract-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const rawPid = projSel?.value || $('#ec-issue-project')?.value || fd.get('projectId') || '';
    const selectedPid = Number(rawPid);
    if (!selectedPid) {
      toast('고객 / 공사건을 선택해 주세요.');
      projSel?.focus();
      return;
    }
    const selectedQOpt = quoteSel?.selectedOptions?.[0];
    const payload = {
      projectId: selectedPid,
      templateId: String(fd.get('templateId') || ''),
      quoteNo: String(selectedQOpt?.dataset?.qno || ''),
      contractType: String(fd.get('contractType') || 'lump_sum'),
      totalAmount: parseNumVal(fd.get('totalAmount')),
      depositAmount: parseNumVal(fd.get('depositAmount')),
      balanceAmount: parseNumVal(fd.get('balanceAmount')),
      rentalUpfront: parseNumVal(fd.get('rentalUpfront')),
      rentalMonthly: parseNumVal(fd.get('rentalMonthly')),
      rentalMonths: Number(fd.get('rentalMonths') || 60),
      extraNotice: String(fd.get('extraNotice') || ''),
      contractDate: String(fd.get('contractDate') || today),
      scheduledDate: String(fd.get('scheduledDate') || ''),
      specialTerms: String(fd.get('specialTerms') || '')
    };
    const res = await apiFetch('/api/contracts/econtracts', { method: 'POST', body: payload });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      toast(data.error || '전자계약서 발행에 실패했습니다.');
      return;
    }
    closeDialog();
    toast(`전자계약서(${data.contractNo})가 발행되어 모바일 견적서에 표시됩니다.`);
    await loadEcontractsData(true);
  });
}

function buildSamplePaymentHtmlClient(cType, ec) {
  const extraNotice = String(ec.extraNotice || '').trim();
  let lines = '';
  if (cType === 'rental') {
    lines = `<div class="ftc-pay-line">- 계약 방식 : <b>렌탈 계약</b></div>
      <div class="ftc-pay-line">- 선납금 : <b>${won(ec.rentalUpfront ?? 8200000)}</b></div>
      <div class="ftc-pay-line">- 월 렌탈료 : <b>${won(ec.rentalMonthly ?? 111000)}</b></div>
      <div class="ftc-pay-line">- 렌탈기간 : <b>${Number(ec.rentalMonths || 60)}개월</b></div>`;
  } else if (cType === 'green') {
    lines = `<div class="ftc-pay-line">- 계약 방식 : <b>그린리모델링 (정부 이자지원 사업)</b></div>
      <div class="ftc-pay-line">- 공사 비용은 금융사로부터 (주)라이프앤조이가 수령함 (공사 완료 증빙 후)</div>
      <div class="ftc-pay-line">- 고객은 금융사에 매달 공사 할부금 상환</div>
      <div class="ftc-pay-line">- <b>계약 시 고객이 납부할 금액은 없음.</b></div>`;
  } else {
    lines = `<div class="ftc-pay-line">- 계약 방식 : <b>일시불 계약</b></div>
      <div class="ftc-pay-line">- 지급조건 : 선금 <b>${won(ec.depositAmount)}</b> / 잔금 <b>${won(ec.balanceAmount)}</b></div>`;
  }
  return `<div class="ftc-pay-box">
    <div><b>총 공사금액 : ${won(ec.totalAmount)}</b> (부가가치세 포함)</div>
    ${lines}
    <div class="ftc-pay-guide">
      <div class="ftc-pay-guide-title">[안내사항]</div>
      <div>- 납부계좌번호 : <b>(KB국민) 421701-04-286350 / (주)라이프앤조이</b></div>
      ${extraNotice ? `<div>- ${esc(extraNotice).replace(/\r?\n/g, '<br>- ')}</div>` : ''}
      <div style="text-align:right;font-style:italic;margin-top:4px">*현금영수증 발행 가능합니다.</div>
    </div>
  </div>`;
}

function buildSampleEcontractFromTemplate(tpl, contractType = 'lump_sum') {
  const today = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
  const sampleBase = {
    contractNo: `EC-${today.replace(/-/g, '')}-0001`,
    templateName: tpl?.name || '실내건축·창호 공사 표준계약서 (공정위 제10079호)',
    contractType,
    customerName: '홍길동',
    customerPhone: '010-1234-5678',
    address: '경기도 하남시 덕풍동로 111-21, 101동 1001호',
    totalAmount: 13200000,
    depositAmount: 6600000,
    balanceAmount: 6600000,
    rentalUpfront: 8200000,
    rentalMonthly: 111000,
    rentalMonths: 60,
    extraNotice: '',
    contractDate: today,
    scheduledDate: '2026-12-20 (협의 확정)',
    specialTerms: tpl?.defaultSpecialTerms || '',
    signedAt: '',
    signedByName: '홍길동',
    signatureDataUrl: ''
  };
  const sampleVars = {
    '{{고객명}}': sampleBase.customerName,
    '{{연락처}}': sampleBase.customerPhone,
    '{{시공주소}}': sampleBase.address,
    '{{계약번호}}': sampleBase.contractNo,
    '{{견적번호}}': '900000-006934-024-001',
    '{{상품명}}': contractType === 'green' ? 'KCC 홈씨씨 그린리모델링 창호' : 'KCC 홈씨씨 창호',
    '{{계약금액}}': '13,200,000원',
    '{{선금}}': '6,600,000원',
    '{{잔금}}': '6,600,000원',
    '{{계약일자}}': today,
    '{{시공예정일}}': sampleBase.scheduledDate,
    '{{특약사항}}': esc(tpl?.defaultSpecialTerms || '별도 특약사항 없음').replace(/\r?\n/g, '<br>'),
    '{{파트너명}}': '주식회사 라이프앤조이',
    '{{계약방식상세}}': buildSamplePaymentHtmlClient(contractType, sampleBase)
  };
  const rawBody = String(tpl?.body || '').includes('제12조') ? tpl.body : FULL_FTC_STANDARD_BODY_CLIENT;
  let rendered = String(rawBody || '');
  for (const [k, v] of Object.entries(sampleVars)) {
    rendered = rendered.split(k).join(v);
  }
  return { ...sampleBase, renderedBodyHtml: rendered };
}

function openTemplateMobilePreviewDialog(tplId, contractType = 'lump_sum') {
  const tpl = getEffectiveEcontractTemplates().find(t => t.id === tplId);
  if (!tpl) return toast('양식을 찾을 수 없습니다.');
  const sample = buildSampleEcontractFromTemplate(tpl, contractType);
  const typeLabel = contractType === 'rental' ? '렌탈' : contractType === 'green' ? '그린리모델링' : '일시불';
  const condLbl = contractType === 'rental' ? '렌탈 납부 조건' : contractType === 'green' ? '납부 조건' : '선금 / 잔금';
  const condVal = contractType === 'rental'
    ? '<div style="line-height:1.45"><div>선납금 8,200,000원</div><div>월렌탈료 111,000원 (60개월)</div></div>'
    : contractType === 'green'
    ? '계약 시 납부금액 없음'
    : '<div style="line-height:1.45"><div>선금 6,600,000원</div><div>잔금 6,600,000원</div></div>';

  const body = `
    <div class="dialog-body" style="background:#eef2f6;display:flex;flex-direction:column;align-items:center;gap:12px;padding:16px 12px">
      <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center" id="mob-prev-type-tabs">
        ${[['lump_sum', '일시불 보기'], ['rental', '렌탈 보기'], ['green', '그린리모델링 보기']].map(([k, lbl]) => `
          <button type="button" class="btn sm ${contractType === k ? 'primary' : 'soft'}" data-ctype="${k}">${lbl}</button>
        `).join('')}
      </div>
      <div style="width:100%;max-width:400px;background:#fff;border:1px solid #cbd5e1;border-radius:24px;box-shadow:0 16px 40px rgba(15,23,42,0.14);overflow:hidden">
        <div style="background:linear-gradient(135deg,#17243c 0%,#243757 100%);color:#fff;padding:12px 16px;display:flex;justify-content:space-between;align-items:center;font-size:12px">
          <div style="display:flex;align-items:center;gap:8px">
            <span style="background:#fff;padding:3px 7px;border-radius:6px;display:inline-flex;align-items:center"><img src="/assets/econtract/kcc-homecc-logo.png" alt="KCC Homecc" style="height:14px;width:auto"></span>
            <span style="font-weight:700">전자계약서</span>
          </div>
          <span style="background:rgba(255,255,255,0.16);padding:2px 9px;border-radius:999px;font-size:10.5px">${typeLabel}</span>
        </div>
        <div style="padding:16px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <span style="font-size:10.5px;font-weight:800;color:#e96c23;letter-spacing:0.06em">공정거래위원회 표준약관 제10079호</span>
          </div>
          <h4 style="margin:0 0 4px;font-size:16.5px;font-weight:800;color:#0f172a">${esc(String(sample.templateName || '실내건축·창호 공사 표준계약서').replace(/\s*\(공정위\s*제10079호\)\s*/g, '').trim())}</h4>
          <p style="margin:0 0 12px;font-size:12px;color:#64748b">계약 내용을 꼼꼼히 확인하신 후 하단에 전자서명을 진행해 주세요.</p>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:10px;margin-bottom:12px;font-size:11px">
            <div><span style="color:#64748b;display:block">계약번호 · 방식</span><strong style="color:#0f172a">${esc(sample.contractNo)} (${typeLabel})</strong></div>
            <div><span style="color:#64748b;display:block">총 공사금액</span><strong style="color:#0f172a">${won(sample.totalAmount)}</strong></div>
            <div><span style="color:#64748b;display:block">${condLbl}</span><strong style="color:#0f172a">${condVal}</strong></div>
          </div>
          <div style="max-height:340px;overflow-y:auto;border:1px solid #dbe2ea;border-radius:14px;padding:14px;font-size:12px;line-height:1.65;color:#334155;background:#fff;margin-bottom:12px;box-shadow:inset 0 1px 4px rgba(15,23,42,0.04)">
            <style>
              .ec-mob-preview .ftc-logo-pair { display:flex; align-items:center; justify-content:space-between; margin-bottom:8px; }
              .ec-mob-preview .kcc-contract-logo { height:20px; width:auto; }
              .ec-mob-preview img.ftc-logo-img { height:30px; width:auto; }
              .ec-mob-preview .ftc-mobile-header { text-align:center; border-bottom:1.5px solid #e2e8f0; padding-bottom:10px; margin-bottom:10px; }
              .ec-mob-preview .ftc-std-badge { font-size:10.5px; color:#475569; font-weight:700; }
              .ec-mob-preview .ftc-mobile-header h3 { margin:3px 0 0; font-size:14.5px; color:#0f172a; font-weight:800; }
              .ec-mob-preview h4 { margin:11px 0 4px; font-size:12.5px; color:#0f172a; font-weight:800; }
              .ec-mob-preview p { margin:2px 0 6px; }
              .ec-mob-preview ul, .ec-mob-preview ol { margin:4px 0 6px; padding-left:16px; }
              .ec-mob-preview .ftc-pay-box { background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:9px 11px; margin-top:4px; }
              .ec-mob-preview .ftc-pay-guide { margin-top:6px; padding-top:6px; border-top:1px dashed #cbd5e1; font-size:11px; color:#475569; }
              .ec-mob-preview .ftc-notice-box { margin:10px 0; padding:8px 10px; border:1.5px solid #334155; border-radius:8px; background:#f8fafc; font-size:11px; }
              .ec-mob-preview .ftc-party { background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:9px 11px; margin-top:8px; font-size:11.5px; }
              .ec-mob-preview .ftc-inline-seal { width:34px; height:34px; vertical-align:middle; margin-left:6px; }
            </style>
            <div class="ec-mob-preview">${sample.renderedBodyHtml}</div>
          </div>
          <div style="background:#fff7f1;border:1px solid #fed7aa;border-radius:10px;padding:9px 11px;font-size:11.5px;color:#1f2937;margin-bottom:10px">
            ☑ [필수] 위 표준계약서의 시공 범위, 결제 조건, 품질보증 및 특약사항을 모두 확인하였으며 이에 동의합니다.
          </div>
          <div style="border:1.5px dashed #cbd5e1;border-radius:10px;background:#f8fafc;height:70px;display:grid;place-items:center;font-size:11.5px;color:#94a3b8;margin-bottom:10px">
            고객 자필 전자서명 영역
          </div>
          <div style="background:#e96c23;color:#fff;text-align:center;padding:11px;border-radius:10px;font-weight:700;font-size:13px">
            동의하고 전자서명 완료하기 →
          </div>
        </div>
      </div>
    </div>
    <div class="dialog-footer">
      <button type="button" class="btn soft" id="tpl-mob-to-pdf-btn">PDF 다운로드 화면 미리보기</button>
      ${btn('닫기', 'close', '', 'primary')}
    </div>
  `;

  openDialog(
    '모바일 계약서 화면 미리보기',
    body,
    '',
    'wide',
    `${esc(tpl.name)} · 고객 스마트폰 실제 노출 예시 (${typeLabel})`
  );
  $$('#mob-prev-type-tabs button').forEach(b => {
    b.addEventListener('click', () => openTemplateMobilePreviewDialog(tplId, b.dataset.ctype));
  });
  $('#tpl-mob-to-pdf-btn')?.addEventListener('click', () => {
    openAdminEcontractPdfWindow(sample);
  });
}

async function openEcontractSmsPreviewDialog(contractNos) {
  const nos = (Array.isArray(contractNos) ? contractNos : []).filter(Boolean);
  if (!nos.length) return toast('문자를 발송할 전자계약을 선택해 주세요.');

  const res = await apiFetch('/api/contracts/econtracts', {
    method: 'POST',
    body: { mode: 'preview_sms', contractNos: nos }
  });
  const data = await res.json().catch(() => ({}));
  const previews = Array.isArray(data.previews) ? data.previews : [];
  if (!res.ok || !previews.length) {
    return toast(data.error || '문자 미리보기를 불러오지 못했습니다.');
  }

  let activeIdx = 0;
  const isSingle = previews.length === 1;

  const renderModal = () => {
    const cur = previews[activeIdx] || previews[0];
    const chipsHtml = !isSingle
      ? `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px" id="ec-sms-chips">
          ${previews.map((p, i) => `<button type="button" class="btn sm ${i === activeIdx ? 'primary' : 'soft'}" data-idx="${i}">${esc(p.customerName)} (${esc(p.contractTypeLabel)})</button>`).join('')}
        </div>`
      : '';

    const msgLen = String(cur.message || '').length;
    const body = `
      <div class="dialog-body" style="display:flex;flex-direction:column;gap:12px;flex:1;min-height:0">
        <div style="background:linear-gradient(135deg,#f8fafc 0%,#eff6ff 100%);border:1px solid #dbeafe;border-radius:12px;padding:12px 14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;flex-shrink:0">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="badge blue">LMS 안내문자</span>
            <b style="font-size:13.5px;color:#0f172a">${isSingle ? esc(cur.customerName) : `${esc(cur.customerName)} 외 ${previews.length - 1}명`}</b>
            <input class="input" type="tel" id="ec-sms-phone-input" value="${esc(cur.customerPhone || '')}" placeholder="010-0000-0000" aria-label="수신 휴대폰 번호" style="width:155px;padding:6px 10px;font-size:13px;font-weight:700;background:#fff">
            <span class="badge gray">${esc(cur.contractTypeLabel || '일시불')}</span>
          </div>
          <span id="ec-sms-char-count" style="font-size:12px;font-weight:700;color:#475569">${msgLen}자 · 발송 가능</span>
        </div>
        ${chipsHtml}
        <div style="display:grid;grid-template-columns:1.05fr 0.95fr;gap:14px;align-items:stretch;flex:1;min-height:0">
          <div class="field" style="margin:0;display:flex;flex-direction:column;min-height:0">
            <label for="ec-sms-edit-area" style="display:flex;justify-content:space-between;align-items:center">
              <span>${isSingle ? '발송 문구 (직접 수정 가능)' : `${esc(cur.customerName)} 고객님 발송 문구`}</span>
              <small style="color:#64748b;font-weight:500">서명 링크 자동 포함</small>
            </label>
            <textarea class="textarea" id="ec-sms-edit-area" ${isSingle ? '' : 'readonly'} style="flex:1;min-height:360px;font-size:12.5px;line-height:1.68;padding:14px;border-radius:12px;resize:none">${esc(cur.message)}</textarea>
          </div>
          <div style="background:#e2e8f0;border:1px solid #cbd5e1;border-radius:20px;padding:12px;display:flex;flex-direction:column;min-height:0">
            <div style="background:#ffffff;border-radius:16px;box-shadow:0 8px 24px rgba(15,23,42,0.1);display:flex;flex-direction:column;flex:1;min-height:0;overflow:hidden">
              <div style="background:#17243c;color:#fff;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;font-size:12px;flex-shrink:0">
                <div style="display:flex;align-items:center;gap:6px">
                  <span style="width:8px;height:8px;border-radius:50%;background:#34d399;display:inline-block"></span>
                  <b>KCC홈씨씨 · 문자메시지</b>
                </div>
                <span style="font-size:11px;opacity:0.8">LMS</span>
              </div>
              <div style="padding:14px;background:#f8fafc;flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:8px">
                <div style="text-align:center;font-size:10.5px;color:#94a3b8">오늘 · 고객 휴대폰 수신 화면</div>
                <div id="ec-sms-bubble" style="background:#ffffff;border:1px solid #e2e8f0;border-radius:14px 14px 14px 4px;padding:14px;font-size:12.5px;line-height:1.65;color:#1e293b;white-space:pre-wrap;word-break:break-word;box-shadow:0 2px 8px rgba(15,23,42,0.05)">${esc(cur.message)}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="notice-text" style="margin:0;flex-shrink:0">발송하기를 누르면 고객 휴대폰으로 전자계약 안내 문자가 즉시 전송되며, 발송 결과는 전자계약 리스트에 기록됩니다.</div>
      </div>
      <div class="dialog-footer">
        ${btn('취소', 'close')}
        <button type="button" class="btn primary" id="ec-sms-confirm-send">${icon('send')}문자 발송하기 (${previews.length}건)</button>
      </div>
    `;

    openDialog(
      '전자계약 안내 문자 미리보기 및 발송',
      body,
      '',
      'wide',
      '발송 전 고객에게 전달될 실제 문자 내용을 확인하세요.'
    );

    const editEl = $('#ec-sms-edit-area');
    const bubbleEl = $('#ec-sms-bubble');
    const countEl = $('#ec-sms-char-count');
    const phoneEl = $('#ec-sms-phone-input');
    if (phoneEl) {
      phoneEl.addEventListener('input', () => {
        if (previews[activeIdx]) {
          previews[activeIdx].customerPhone = phoneEl.value.trim();
        }
      });
    }
    if (isSingle && editEl && bubbleEl) {
      editEl.addEventListener('input', () => {
        bubbleEl.textContent = editEl.value;
        if (countEl) countEl.textContent = `${editEl.value.length}자 · 발송 가능`;
      });
    }
    $$('#ec-sms-chips button').forEach(b => {
      b.addEventListener('click', () => {
        activeIdx = Number(b.dataset.idx || 0);
        renderModal();
      });
    });
    $('#ec-sms-confirm-send')?.addEventListener('click', async () => {
      const btnEl = $('#ec-sms-confirm-send');
      if (btnEl) btnEl.disabled = true;
      const phoneOverrides = Object.fromEntries(
        previews.map(p => [p.contractNo, String(p.customerPhone || '').trim()])
      );
      const sendRes = await apiFetch('/api/contracts/econtracts', {
        method: 'POST',
        body: {
          mode: 'send_sms',
          contractNos: nos,
          phoneOverrides,
          ...(isSingle && editEl ? { customMessage: editEl.value } : {})
        }
      });
      const sendData = await sendRes.json().catch(() => ({}));
      if (btnEl) btnEl.disabled = false;
      if (!sendRes.ok) {
        return toast(sendData.error || '문자 발송에 실패했습니다.');
      }
      closeDialog();
      toast(`전자계약 안내 문자 ${sendData.sentCount || 0}건을 발송했습니다.${sendData.failCount ? ` (실패 ${sendData.failCount}건)` : ''}`);
      await loadEcontractsData(true);
    });
  };

  renderModal();
}

function openViewEcontractDialog(contractNo) {
  const ec = (econtractList || []).find(x => x.contractNo === contractNo);
  if (!ec) return toast('계약서를 찾을 수 없습니다.');
  const isSigned = ec.status === 'signed' || ec.status === 'completed';
  const cType = ec.contractType || 'lump_sum';
  const typeLabel = cType === 'rental' ? '렌탈' : cType === 'green' ? '그린리모델링' : '일시불';
  const payText = cType === 'rental'
    ? `선납 ${won(ec.rentalUpfront ?? ec.depositAmount ?? 0)} · 월 ${won(ec.rentalMonthly ?? 0)} (${Number(ec.rentalMonths || 60)}개월)`
    : cType === 'green'
    ? '계약 시 납부금액 없음'
    : `선금 ${won(ec.depositAmount)} / 잔금 ${won(ec.balanceAmount)}`;

  const body = `
    <div class="dialog-body" style="display:flex;flex-direction:column;gap:12px;flex:1;min-height:0">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding:12px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;font-size:13px;flex-shrink:0">
        <div><b>고객:</b> ${esc(ec.customerName)} (${esc(ec.customerPhone)})</div>
        <div><b>[${typeLabel}] 총액:</b> ${won(ec.totalAmount)} <span style="color:#64748b">(${payText})</span></div>
        <div>${isSigned ? `<span class="badge green">서명 완료 · ${esc(ec.signedAt)}</span>` : '<span class="badge orange">고객 서명 대기중</span>'}</div>
      </div>
      <div style="flex:1;min-height:0;max-height:calc(100vh - 240px);overflow-y:auto;border:1px solid #dbe2ea;border-radius:12px;padding:18px;background:#fff;font-size:13px;line-height:1.68;color:#334155">
        <style>
          .ec-view-doc .ftc-logo-pair { display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:10px; }
          .ec-view-doc .kcc-contract-logo { height:24px; width:auto; object-fit:contain; }
          .ec-view-doc img.ftc-logo-img { height:36px; width:auto; object-fit:contain; }
          .ec-view-doc .ftc-mobile-header { text-align:center; border-bottom:1.5px solid #e2e8f0; padding-bottom:12px; margin-bottom:14px; }
          .ec-view-doc .ftc-std-badge { font-size:11.5px; color:#475569; font-weight:700; }
          .ec-view-doc .ftc-mobile-header h3 { margin:4px 0 0; font-size:17px; color:#0f172a; font-weight:800; }
          .ec-view-doc h4 { margin:14px 0 5px; font-size:13.5px; color:#0f172a; font-weight:800; }
          .ec-view-doc p { margin:3px 0 8px; }
          .ec-view-doc ul, .ec-view-doc ol { margin:4px 0 8px; padding-left:18px; }
          .ec-view-doc .ftc-pay-box { background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:10px 12px; margin-top:4px; }
          .ec-view-doc .ftc-pay-guide { margin-top:8px; padding-top:8px; border-top:1px dashed #cbd5e1; font-size:12px; color:#475569; }
          .ec-view-doc .ftc-pay-guide-title { font-weight:700; color:#0f172a; margin-bottom:2px; }
          .ec-view-doc .ftc-notice-box { margin:14px 0; padding:10px 12px; border:1.5px solid #334155; border-radius:8px; background:#f8fafc; font-size:12px; }
          .ec-view-doc .ftc-parties-box { display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-top:12px; }
          .ec-view-doc .ftc-party { background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:10px 12px; font-size:12.5px; line-height:1.6; }
          .ec-view-doc .ftc-ceo-seal-line { display:flex; align-items:center; gap:8px; margin-top:4px; }
          .ec-view-doc .ftc-inline-seal { width:44px; height:44px; object-fit:contain; }
        </style>
        <div class="ec-view-doc">${ec.renderedBodyHtml || ''}</div>
      </div>
      ${isSigned && ec.signatureDataUrl ? `
        <div style="border:1px solid #a7f3d0;background:#ecfdf5;border-radius:10px;padding:12px;display:flex;align-items:center;justify-content:space-between;gap:12px">
          <div>
            <div style="font-weight:700;color:#065f46">계약자 전자서명 확인</div>
            <div style="font-size:12px;color:#047857">${esc(ec.signedByName || ec.customerName)} · ${esc(ec.signedAt)}</div>
          </div>
          <img src="${esc(ec.signatureDataUrl)}" alt="고객 서명" style="max-height:70px;background:#fff;border:1px solid #d1fae5;border-radius:6px;padding:4px">
        </div>
      ` : ''}
    </div>
    <div class="dialog-footer">
      <button type="button" class="btn soft" id="admin-ec-pdf-btn">공정위 표준계약서 PDF 저장 / 인쇄</button>
      ${btn('닫기', 'close', '', 'primary')}
    </div>
  `;

  openDialog(
    esc(ec.templateName || '시공 전자계약서'),
    body,
    '',
    '',
    `계약번호 ${esc(ec.contractNo)} · ${esc(ec.customerName)} 고객`
  );

  $('#admin-ec-pdf-btn')?.addEventListener('click', () => openAdminEcontractPdfWindow(ec));
}

function openAdminEcontractPdfWindow(ec) {
  if (!ec) return;
  const origin = window.location.origin;
  const sigHtml = ec.signatureDataUrl
    ? `<img src="${ec.signatureDataUrl}" alt="소비자 전자서명" style="max-height:50px;vertical-align:middle;margin-left:8px;border-bottom:1px solid #94a3b8">`
    : `<span style="margin-left:20px;color:#64748b">(인)</span>`;
  const signedDateText = ec.signedAt ? ec.signedAt.slice(0, 10) : (ec.contractDate || '');
  const cType = ec.contractType || 'lump_sum';
  const typeLabel = cType === 'rental' ? '렌탈 계약' : cType === 'green' ? '그린리모델링 (정부 이자지원)' : '일시불 계약';
  const payConditionHtml = cType === 'rental'
    ? `선납금 <b>${won(ec.rentalUpfront ?? ec.depositAmount ?? 0)}</b> · 월 렌탈료 <b>${won(ec.rentalMonthly ?? 0)}</b> · 렌탈기간 <b>${Number(ec.rentalMonths || 60)}개월</b>`
    : cType === 'green'
    ? `<div>• 공사 비용은 금융사로부터 (주)라이프앤조이가 수령함 (공사 완료 증빙 후)</div><div>• 고객은 금융사에 매달 공사 할부금 상환</div><div>• <b>계약 시 고객이 납부할 금액은 없음.</b></div>`
    : `선금 <b>${won(ec.depositAmount)}</b> / 잔금 <b>${won(ec.balanceAmount)}</b>`;
  const extraGuideHtml = ec.extraNotice
    ? `<div style="margin-top:3px">- ${esc(ec.extraNotice).replace(/\r?\n/g, '<br>- ')}</div>`
    : '';
  const html = `<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>실내건축·창호 공사 표준계약서 (${esc(ec.contractNo || '')})</title>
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
  @media print { body { background: #fff; } .toolbar { display: none !important; } .sheet { width: auto; min-height: auto; margin: 0; padding: 0; box-shadow: none; } }
</style></head><body>
  <div class="toolbar no-print"><span>실내건축·창호 공사 표준계약서 (${esc(ec.contractNo || '')})</span><div style="display:flex;gap:8px"><button type="button" class="btn-pdf" onclick="window.print()">PDF로 저장 / 인쇄</button><button type="button" class="btn-close" onclick="window.close()">닫기</button></div></div>
  <div class="sheet">
    <div class="doc-head">
      <div class="doc-brand-left"><img src="${origin}/assets/econtract/kcc-homecc-logo.png" alt="KCC Homecc"></div>
      <div class="doc-title-wrap"><h1>실내건축·창호 공사 표준계약서</h1><p>공정거래위원회 표준약관 제10079호 (2018. 3. 21. 제정)</p><p class="doc-contract-no">계약번호 ${esc(ec.contractNo || '-')}</p></div>
      <div class="ftc-box"><img src="${origin}/assets/econtract/ftc-logo.png" alt="공정거래위원회"></div>
    </div>
    <div class="article-block"><h4>제1조(목적)</h4><p>이 계약서는 실내건축·창호 공사를 의뢰한 소비자와 시공업자 사이에 체결된 공사 계약상의 권리·의무 및 책임에 관한 사항을 규정함을 목적으로 한다.</p></div>
    <div class="article-block"><h4>제2조(계약서 제공·설명 의무)</h4><p>"시공업자"는 계약체결 시 소비자에게 상호 및 대표자 성명, 영업소재지 주소("소비자"의 불만을 처리할 수 있는 곳의 주소 포함)를 기재한 본 계약서, 공사면허 등을 소비자에게 제공하고 다음 각 호의 규정을 "소비자"가 이해할 수 있도록 설명하여야 한다.</p><ol><li>시공장소 및 공사일정</li><li>공사비(계약금, 중도금, 잔금) 및 지급방법</li><li>공사의 범위 및 공사의 내역</li><li>연체료 및 지체보상금</li><li>계약보증 및 해제, 위약금</li><li>공사의 변경, 양도양수, 하자보수</li></ol></div>
    <div class="article-block">
      <h4>제3조(계약내용)</h4>
      <table class="contract-table">
        <tr><th>① 시공 장소</th><td><b>${esc(ec.address || '현장 확인 후 기재')}</b></td></tr>
        <tr><th>② 공사일정</th><td><b>${esc(ec.scheduledDate || '별도 협의')}</b><br><small style="color:#64748b">※ 단, 아파트 입주예정일 지연 등 부득이한 사정이 발생한 경우 "소비자"와 "시공업자"는 합의하여 공사 완공일자를 조정할 수 있다.</small></td></tr>
        <tr><th>③ 총 공사금액</th><td><b style="font-size:10.5pt;color:#0f172a">${won(ec.totalAmount)}</b> (부가가치세 포함)</td></tr>
        <tr><th>계약 방식</th><td><b>${typeLabel}</b></td></tr>
        <tr><th>결제 조건</th><td>${payConditionHtml}</td></tr>
        <tr><th>안내사항</th><td><div>- 납부계좌번호 : <b>(KB국민) 421701-04-286350 / (주)라이프앤조이</b></div>${extraGuideHtml}<div style="text-align:right;font-style:italic;color:#64748b;margin-top:2px">*현금영수증 발행 가능합니다.</div></td></tr>
      </table>
      <p>④ "시공업자"는 제3조 제3항의 공사금액을 원자재 가격 상승 등을 이유로 인상할 수 없다.<br>⑤ 공사의 범위 및 공사의 내역 : "시공업자"는 "소비자"가 쉽게 이해할 수 있도록 소비자에게 공사의 범위와 물량, 시공자재의 제품, 규격 등을 기재한 별도의 내역서(모바일 최종견적서)를 제출하여야 한다.<br>⑥ 창호 공사의 경우에는 시공자재의 제품명(제조사), 제품색상, 유리두께, 유리색상 등을 구체적으로 기재한다.</p>
    </div>
    <div class="article-block"><h4>제4조("시공업자"의 의무)</h4><p>① "시공업자"는 제3조의 계약내용을 준수하여 공사를 완료하여야 한다.<br>② "시공업자"는 공사완료 후 당초 설계서에 의한 공사내용이 계약내용과 이상이 없음을 "소비자"에게 확인시켜야 한다.<br>③ "시공업자"는 제10조 규정에 따라 하자보수의 책임을 진다.</p></div>
    <div class="article-block"><h4>제5조("소비자"의 의무)</h4><p>① "소비자"는 제3조 제3항의 공사금액을 정해진 기일에 "시공업자"에게 지급하여야 한다.<br>② "소비자"는 공사금액을 지급함에 있어 하자가 발견되었을 경우 "소비자"는 하자의 보수나 하자보수에 갈음하는 금액을 "시공업자"에게 청구할 수 있으며, 이를 청구한 경우 "소비자"는 "시공업자"가 하자를 보수하거나 하자보수에 갈음하는 금액을 지급할 때까지 그에 상응하는 공사금액의 지급을 거절할 수 있다.</p></div>
    <div class="article-block"><h4>제6조(지연배상)</h4><p>① "소비자"가 공사금액의 지급을 지연한 경우 "소비자"는 연체일로부터 실제 지급일까지 (18)%의 연체이율을 적용한 지연손해금을 "시공업자"에게 지급하여야 한다. 다만, 연체이율은 시중은행 일반자금 대출의 연체이율 범위내에서 정하도록 한다.<br>② "시공업자"가 계약서에서 정한 공사완료 일자를 준수하지 않을 경우 "시공업자"는 "소비자"가 공사완료 이전까지 지급한 금액에 대하여 공사지연일로부터 최종 공사완공일까지 기간에 전항의 연체이율을 적용한 지연손해금을 "소비자"에게 지급하여야 한다.</p></div>
    <div class="article-block"><h4>제7조(계약해제 및 위약금)</h4><p>① "소비자" 또는 "시공업자"는 다음 각 호의 어느 하나에 해당하는 경우 상대방에게 서면으로 즉시 계약을 해제할 수 있다.<br>가) "시공업자"의 책임 있는 사유로 공사완료일 내에 공사를 완성할 가능성이 없음이 명백한 경우<br>나) "소비자" 또는 "시공업자"가 계약조건을 위반하여 그 위반으로 계약의 목적을 달성할 수 없을 경우<br>② "소비자"는 "시공업자"가 정당한 사유 없이 착공을 지연한 경우 상당한 기간을 정하여 서면으로 계약의 이행을 최고한 후 동 기간 내에 계약이 이행되지 아니한 때 계약을 해제할 수 있다.<br>③ "소비자" 또는 "시공업자"의 귀책사유로 계약이 해제된 경우 "소비자" 또는 "시공업자"는 다음 각 호의 규정에 의한 위약금을 상대방에게 지급하여야 한다.<br>가) 계약 또는 계약 후 실측만 한 경우 : 총 공사금액의 ( 5 )% (단, 총 공사금액의 10%를 초과할 수 없음)<br>나) 제작 또는 공사에 착수한 경우 : 실 손해액 배상</p></div>
    <div class="article-block"><h4>제8조(공사변경)</h4><p>① "시공업자"는 공사의 설계 및 자재변경 등으로 인하여 계약한 제품의 공급이 불가능할 경우 변경 시공할 내역을 "소비자"에게 통보하고, "소비자"와 협의한 후 동질·동가의 제품으로 시공할 수 있다. 다만, 이를 이유로 제3조 3항의 공사금액을 인상할 수 없다.<br>② "소비자"의 사정에 의하여 공사내용이 변경되는 경우 "소비자"와 "시공업자"는 협의하여 변경할 수 있고, 공사내용의 변경으로 발생하는 추가비용은 "소비자"가 지급한다.</p></div>
    <div class="article-block"><h4>제9조(양도양수)</h4><p>① "소비자"는 매매 등 계약의 이행에 영향을 미치는 사유가 발생하였을 때에는 "시공업자"에게 서면으로 통지하여야 한다.<br>② "소비자"의 건축물에 대한 매매 등 소유권 이전이 발생한 경우 "소비자"와 "시공업자"는 본 계약이 소유권을 이전받는 자에게 승계되도록 노력하여야 한다. 다만, 본 계약이 승계되지 아니한 경우 "소비자" 또는 "시공업자"는 계약을 해제할 수 있고 "소비자"는 제7조 제2항에 따른 위약금을 "시공업자"에게 지급하여야 한다.</p></div>
    <div class="article-block"><h4>제10조(하자보수)</h4><p>① "시공업자"는 공사완료 후, 균열, 누수, 파손 등의 하자가 발생하였을 때 다음 각 호에 해당하는 기간(이하 '무상 수리기간')에는 무상 수리를 해주어야 한다. 다만 무상 수리기간 중 "소비자"의 사용상 부주의로 하자가 발생하여 "소비자"가 "시공업자"에게 수리를 청구한 경우, "시공업자"는 수리에 응하되 그 비용은 "소비자"가 부담한다.<br>가) 실내건축 공사 : 공사 종료 후 1년 이내<br>나) 창호 공사 : 공사 종료 후 2년 이내(유리는 1년)<br>② "시공업자"는 무상 수리기간이 지난 후 발생한 하자에 대하여 "소비자"가 수리를 요청하는 경우 "소비자"의 비용 부담으로 유상수리 할 수 있다.<br>③ "시공업자"가 공사에 사용한 제품이 계약서상의 규격에 미달할 경우 "소비자"는 "시공업자"에게 교체시공이나 공사금액 차액 환급 등의 손해배상을 "시공업자"에게 청구할 수 있다.</p></div>
    <div class="article-block"><h4>제11조(분쟁의 해결)</h4><p>이 계약서에서 규정하지 않은 사항과 해석에 관하여는 건설산업기본법, 약관의 규제 등에 관한 법률, 공정거래위원회가 정하는 소비자 보호지침 및 관계법령 또는 상관례에 따른다.</p></div>
    <div class="article-block"><h4>제12조(관할법원)</h4><p>이 계약과 관련된 분쟁에 관한 소송은 민사소송법상의 관할법원에 제기하여야 한다.</p></div>
    <div class="article-block"><h4>특약사항</h4><div class="guide-box">${esc(ec.specialTerms || '별도 특약사항 없음').replace(/\r?\n/g, '<br>')}</div></div>
    <div class="notice-box"><b>&lt;소비자 유의사항&gt;</b><br>공사예정금액이 1,500만원 이상인 경우에는 사업자가 「건설산업기본법」에 따라 전문건설업에 등록한 업체인지 확인(건설업등록증 및 건설업수첩)하는 것이 좋습니다.</div>
    <p class="closing-line">위 계약의 내용을 증명하기 위하여 계약서 2통을 작성하여 "소비자"와 "시공업자"는 각 1통씩 보관한다. <span style="white-space:nowrap">(${esc(signedDateText)})</span></p>
    <div class="parties">
      <div class="party-box"><h5>[소비자]</h5><div>주 소 : ${esc(ec.address || '-')}</div><div>연락처 : ${esc(ec.customerPhone || '-')}</div><div class="seal-row">성 명 : <b>${esc(ec.signedByName || ec.customerName || '-')}</b> ${sigHtml}</div>${ec.signedAt ? `<div style="font-size:8.5pt;color:#047857;margin-top:4px">전자서명 완료 : ${esc(ec.signedAt)}</div>` : ''}</div>
      <div class="party-box"><h5>[시공업자]</h5><div>상 호 : 주식회사 라이프앤조이 (사업자번호 : 388-86-02921)</div><div>주 소 : 경기도 하남시 덕풍동로 111-21, 10층 1001-1107호(덕풍동, 덕풍동 744 케이앤몰)</div><div>연락처 : 1588-0883</div><div class="seal-row">대표자 : <b>김 지 훈</b> <img src="${origin}/assets/econtract/lifenjoy-seal.png" alt="주식회사 라이프앤조이 법인인감" class="seal-img"></div></div>
    </div>
  </div>
  <div class="sheet page-break"><div class="appendix-title"><div>첨부 1. 사업자등록증</div><span>주식회사 라이프앤조이 (388-86-02921)</span></div><img src="${origin}/assets/econtract/biz-license.jpg" alt="사업자등록증" class="appendix-img"></div>
  <div class="sheet page-break"><div class="appendix-title"><div>첨부 2. 법인 계좌개설확인서 (납부계좌)</div><span>KB국민은행 421701-04-286350 · 주식회사 라이프앤조이</span></div><img src="${origin}/assets/econtract/bank-account.png" alt="법인통장 계좌개설확인서" class="appendix-img"></div>
</body></html>`;
  const win = window.open('', '_blank');
  if (!win) return toast('팝업이 차단되었습니다. 팝업 허용 후 다시 시도해 주세요.');
  win.document.open(); win.document.write(html); win.document.close();
  win.onload = () => setTimeout(() => { try { win.print(); } catch {} }, 350);
}

function openEcontractTemplateDialog(templateId = '') {
  const tpls = getEffectiveEcontractTemplates();
  const existing = templateId ? tpls.find(t => t.id === templateId) : null;
  const vars = ['{{고객명}}', '{{연락처}}', '{{시공주소}}', '{{계약번호}}', '{{견적번호}}', '{{상품명}}', '{{계약금액}}', '{{선금}}', '{{잔금}}', '{{계약일자}}', '{{시공예정일}}', '{{특약사항}}'];

  const body = `
    <form id="ec-template-form">
      <div class="dialog-body" style="display:grid;gap:14px">
        <div style="display:grid;grid-template-columns:2fr 1fr;gap:10px">
          <div class="field">
            <label for="ec-tpl-name">양식 명칭 <span>*</span></label>
            <input class="input" type="text" id="ec-tpl-name" name="name" required value="${esc(existing?.name || '')}" placeholder="예: KCC홈씨씨 창호 시공 표준 전자계약서">
          </div>
          <div class="field">
            <label for="ec-tpl-cat">카테고리</label>
            <select class="select" id="ec-tpl-cat" name="category">
              ${['창호', '그린리모델링', '주방', '욕실', '일반'].map(cat => `<option value="${cat}" ${(existing?.category || '창호') === cat ? 'selected' : ''}>${cat}</option>`).join('')}
            </select>
          </div>
        </div>
        <div>
          <div style="font-size:12px;font-weight:700;color:#475569;margin-bottom:6px">치환 변수 클릭하여 본문에 삽입</div>
          <div style="display:flex;flex-wrap:wrap;gap:5px" id="ec-tpl-var-chips">
            ${vars.map(v => `<button type="button" class="btn sm soft" data-var="${esc(v)}" style="font-size:11px;padding:4px 8px">${esc(v)}</button>`).join('')}
          </div>
        </div>
        <div class="field">
          <label for="ec-tpl-body">계약서 본문 (HTML 지원) <span>*</span></label>
          <textarea class="textarea" name="body" id="ec-tpl-body" rows="10" required style="font-family:monospace;font-size:12.5px">${esc(existing?.body || '')}</textarea>
        </div>
        <div class="field">
          <label for="ec-tpl-terms">기본 특약사항</label>
          <textarea class="textarea" id="ec-tpl-terms" name="defaultSpecialTerms" rows="3">${esc(existing?.defaultSpecialTerms || '')}</textarea>
        </div>
        <label style="display:flex;align-items:center;gap:8px;font-size:13px;cursor:pointer">
          <input type="checkbox" name="isDefault" ${existing?.isDefault ? 'checked' : ''}>
          <span>이 양식을 기본 전자계약 양식으로 사용</span>
        </label>
      </div>
      <div class="dialog-footer">
        ${btn('취소', 'close')}
        <button type="submit" class="btn primary">${icon('check')}양식 저장</button>
      </div>
    </form>
  `;

  openDialog(
    existing ? '전자계약 양식 수정' : '새 전자계약 양식 등록',
    body,
    '',
    'wide',
    '치환 변수를 활용해 고객 맞춤 시공 전자계약서 양식을 관리합니다.'
  );

  const bodyEl = $('#ec-tpl-body');
  $$('#ec-tpl-var-chips button').forEach(b => {
    b.addEventListener('click', () => {
      if (!bodyEl) return;
      const v = b.dataset.var || '';
      const start = bodyEl.selectionStart ?? bodyEl.value.length;
      const end = bodyEl.selectionEnd ?? bodyEl.value.length;
      bodyEl.value = bodyEl.value.slice(0, start) + v + bodyEl.value.slice(end);
      bodyEl.focus();
      bodyEl.setSelectionRange(start + v.length, start + v.length);
    });
  });

  $('#ec-template-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const payload = {
      id: existing?.id || '',
      name: String(fd.get('name') || '').trim(),
      category: String(fd.get('category') || '창호'),
      body: String(fd.get('body') || ''),
      defaultSpecialTerms: String(fd.get('defaultSpecialTerms') || ''),
      isDefault: fd.get('isDefault') === 'on'
    };
    const res = await apiFetch('/api/contracts/templates', { method: 'POST', body: payload });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      toast(data.error || '양식 저장에 실패했습니다.');
      return;
    }
    if (Array.isArray(data.templates)) econtractTemplates = data.templates;
    closeDialog();
    toast('전자계약 양식이 저장되었습니다.');
    render();
  });
}

function contractsPage(){
  const cs = visibleCustomers();
  const items = db.contracts.filter(k => cs.some(c => c.id === k.cid));
  for (const c of cs) {
    if (c.status === '계약진행' && !items.some(k => Number(k.cid) === Number(c.id))) {
      const amt = Number(c.finalQuote?.totalPrice || c.roughQuote?.totalPrice || c.quote || 0);
      items.push({
        id: `AUTO-${c.id}`,
        contract_no: `AUTO-${c.id}`,
        cid: Number(c.id),
        project_id: Number(c.id),
        customerName: c.name || '',
        customer_name: c.name || '',
        customer_phone: c.phone || '',
        partner: c.partner || '직영',
        product: c.product || '창호',
        type: '현금',
        payCategory: 'cash',
        payOption: 'full',
        payMethod: '계약진행 자동연동',
        payBadge: '계약진행',
        schedules: [],
        cardOrders: [],
        status: '미수납',
        amount: amt,
        quoteTotal: amt,
        paid: 0,
        balance: amt,
        date: c.date || '',
        createdAt: c.updatedAt || c.createdAt || '',
        isAutoLinked: true
      });
    }
  }
  const apps = sortByActivityState(
    db.applications.filter(k => cs.some(c => c.id === k.cid)),
    getActivityState,
    (a, b) => String(b.createdAt || b.date || '').localeCompare(String(a.createdAt || a.date || ''))
  );
  const ns = getNewContractSummary();
  const canEditSettings = getUserAllowedMenuKeys(getActiveUser()).includes('settings');
  const shownContracts = sortByActivityState(
    items.filter(k => contractTab === 'all' || isCashContract(k)),
    getActivityState,
    (a, b) => String(b.createdAt || b.date || '').localeCompare(String(a.createdAt || a.date || ''))
  );

  const isStaff = getActiveUser().role !== 'partner';
  const headBtns =
    (isStaff ? btn('복구 보관함', 'open-archive-vault', 'shield', 'secondary', 'data-type="contract"') : '') +
    (canEditSettings ? btn('계약·수납상태 설정', 'go-contract-settings', 'settings', 'secondary') : '') +
    btn('계약 등록', 'new-contract', 'plus', 'primary');

  const newBanner = '';

  const tabMeta = [
    ['all', '전체 계약', ns.allContractNew],
    ['cash', '현금·카드 수납', ns.cashNew],
    ['rental', '렌탈 신청', ns.rentalAppNew]
  ];
  const contractRowCids = [...new Set((contractTab === 'rental' ? apps : shownContracts).map(x => Number(x.cid)).filter(Boolean))];
  const allContractsSelected = contractRowCids.length > 0 && contractRowCids.every(cid => selected.has(cid));

  return pageHead('계약관리', '현금·카드 입금·결제체크 및 날짜 기록, 렌탈 60개월 약정을 통합 관리하세요.', headBtns, 'CONTRACT & PAYMENT') +
    `<div class="metrics">
      ${metric('전체 계약', items.length, '건', ns.allContractNew > 0 ? `공사건별 계약 현황 <span class="metric-red-num">신규 <b>${ns.allContractNew}</b></span>` : '공사건별 계약 현황', 'contract', '', 'contract-tab', 'data-value="all"')}
      ${metric('렌탈 신청', apps.length, '건', ns.rentalAppNew > 0 ? `신청 접수와 약정 단계 <span class="metric-red-num">신규 <b>${ns.rentalAppNew}</b></span>` : '60개월 렌탈 약정 현황', 'file', 'purple', 'contract-tab', 'data-value="rental"')}
      ${metric('실제 수납액', num(Math.round(items.reduce((s, k) => s + k.paid, 0) / 10000)), '만원', '입금확인된 현금·카드 합계', 'credit', 'green')}
      ${metric('현금·카드 미수금', num(Math.round(items.filter(k => isCashContract(k)).reduce((s, k) => s + Math.max(0, k.amount - k.paid), 0) / 10000)), '만원', ns.cashNew > 0 ? `렌탈 제외 <span class="metric-red-num">신규 <b>${ns.cashNew}</b></span>` : '렌탈사 정산 예정액 제외', 'clock', 'orange', 'contract-tab', 'data-value="cash"')}
    </div>` +
    newBanner +
    `<section class="panel">
      <div class="tabs">${tabMeta.map(([v, l, newCnt]) => `<button class="tab ${contractTab === v ? 'active' : ''}" data-action="contract-tab" data-value="${v}">${l}${newCnt > 0 ? `<span class="count count-red" title="최근 24시간 신규 ${newCnt}건">${newCnt}</span>` : ''}</button>`).join('')}</div>
      <div class="toolbar"><span style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:13px"><input type="checkbox" data-select-all="contracts" ${allContractsSelected ? 'checked' : ''}> 전체 선택</label><span>목록 <strong>${contractRowCids.length}</strong>건</span>${selected.size ? `· ${btn(`선택 계약 삭제 (${selected.size})`, 'delete-selected', 'trash', 'sm danger')}` : ''}</span><div class="actions">${btn(selected.size ? `선택 엑셀 (${selected.size})` : '엑셀용 CSV', 'export', 'download', 'sm')}</div></div>
      <div class="table-wrap">
        <table class="mobile-card-table contract-master-table">
          <thead><tr><th style="width:36px"><input type="checkbox" data-select-all="contracts" ${allContractsSelected ? 'checked' : ''} aria-label="계약 고객 전체 선택"></th>${contractTab === 'rental' 
            ? '<th style="width:26%">고객 / 신청번호</th><th style="width:18%">렌탈 조건</th><th style="width:20%">월 납부금</th><th style="width:14%">심사 상태</th><th style="width:10%">접수일시</th><th style="width:12%">관리</th>' 
            : '<th style="width:20%">고객 / 공사건</th><th style="width:12%">결제방식</th><th style="width:16%">계약금액 / 조건</th><th style="width:20%">수납 / 입금·결제체크</th><th style="width:11%">시공예정일</th><th style="width:10%">진행 상태</th><th style="width:11%">관리</th>'
          }</tr></thead>
          <tbody>${contractTab === 'rental'
            ? apps.map(a => {
                const c = findC(a.cid) || { id: a.cid, name: a.customerName || '고객', product: a.product || '창호' };
                const cid = Number(c.id || a.cid);
                const strip = activityStripInfo(getActivityState(a), '최근 24시간 이내 신규 신청');
                return `<tr class="${strip.cls.trim()}">
                  <td><input type="checkbox" data-select="${cid}" ${selected.has(cid) ? 'checked' : ''} aria-label="${esc(c.name)} 선택"></td>
                  <td class="card-primary">
                    <div class="contract-cust-cell">
                      <div class="contract-cust-top">
                        ${strip.badge}
                        <button type="button" class="quote-customer-name" data-action="customer" data-id="${cid}" title="고객 상세 보기" style="background:none;border:0;padding:0;font:inherit;font-weight:700;color:var(--navy);cursor:pointer;text-align:left">${esc(c.name)}</button>
                        <span class="contract-product-tag">${esc(c.product || '창호')}</span>
                      </div>
                      <div class="contract-cust-meta">
                        <span class="contract-id-code">${esc(a.id)}</span>
                        <span class="contract-date-text">접수 ${esc(a.createdAtText || a.date || '-')}</span>
                      </div>
                    </div>
                  </td>
                  <td data-label="렌탈 조건">
                    <div class="pay-type-cell">
                      <span class="badge purple">렌탈</span>
                      <small class="pay-type-sub">${esc(a.plan)}</small>
                    </div>
                  </td>
                  <td data-label="월 납부금" class="money">
                    <div class="contract-price-cell">
                      <div class="rental-price-main">
                        <span class="rental-tag">월 납부</span>
                        <b class="rental-price-val">${won(a.monthly)}</b>
                      </div>
                      ${a.upfront ? `<div class="contract-price-sub">초기납입 ${won(a.upfront)}</div>` : ''}
                    </div>
                  </td>
                  <td data-label="심사 상태">
                    <div class="contract-status-cell">
                      <div class="status-main-badge">${badge(a.status)}</div>
                      <small class="rental-carrier-note">라이프앤조이 제휴 렌탈사</small>
                    </div>
                  </td>
                  <td data-label="접수일시" style="font-size:11px;color:#64748b">${esc(a.createdAtText || a.date || '-')}</td>
                  <td class="card-actions"><div class="actions">${btn('신청서 검토', 'application', 'file', 'sm primary', `data-id="${a.id}"`)}</div></td>
                </tr>`;
              }).join('')
            : shownContracts.map(k => {
                const c = findC(k.cid) || { id: k.cid, name: k.customerName || '고객', product: k.product || '창호', phone: k.customer_phone || '', address: k.customer_address || k.customerAddress || '' };
                const cid = Number(c.id || k.cid);
                const isGreen = k.payCategory === 'green' || k.type === '그린리모델링';
                const isRental = !isGreen && (k.payCategory === 'rental' || k.type === '렌탈');
                const isCard = !isGreen && !isRental && (k.payCategory === 'card' || k.type === '카드');
                const rApp = (k.rentalAppId ? db.applications.find(a => a.id === k.rentalAppId) : null) ||
                             db.applications.find(a => a.id === k.id || Number(a.cid) === Number(k.cid));
                const months = k.rentalPeriodMonths || rApp?.months || 60;
                const monthly = k.rentalMonthlyFee || rApp?.monthly || (k.amount ? Math.round((k.amount * 1.2) / months / 1000) * 1000 : 0);
                const total = k.rentalTotalFee || rApp?.total || (monthly * months) || k.amount;
                const upfront = k.rentalUpfrontFee !== undefined ? Number(k.rentalUpfrontFee) : Number(rApp?.upfront || 0);
                const rAppId = k.rentalAppId || rApp?.id || (isRental && String(k.id || '').startsWith('R-') ? k.id : null);
                const schedules = getContractSchedules(k, isRental, upfront);

                const strip = activityStripInfo(getActivityState(k), '최근 24시간 이내 신규 계약');
                const custPhone = c.phone || k.customer_phone || '';
                const custAddr = c.address || k.customer_address || k.customerAddress || '';
                const buildDt = k.buildDate || c.build || '';
                const custCellHtml = `
                  <div class="contract-cust-cell">
                    <div class="contract-cust-top">
                      ${strip.badge}
                      <button type="button" class="quote-customer-name" data-action="customer" data-id="${cid}" title="고객 상세 보기" style="background:none;border:0;padding:0;font:inherit;font-weight:700;color:var(--navy);cursor:pointer;text-align:left">${esc(c.name)}</button>
                      <span class="contract-product-tag">${esc(c.product || '창호')}</span>
                    </div>
                    <div class="contract-cust-meta">
                      <span class="contract-id-code">${esc(k.id)}</span>
                      <span class="contract-date-text">${k.createdAtText ? esc(k.createdAtText) : esc(k.date || '-')}</span>
                      ${buildDt ? `<span class="badge green" style="font-size:10.5px;padding:1px 6px" title="시공예정일: ${esc(buildDt)}">시공 ${esc(buildDt.length >= 10 ? buildDt.slice(5).replace('-', '.') : buildDt)}</span>` : ''}
                    </div>
                    ${(custPhone || custAddr) ? `<div style="font-size:11.5px;color:#475569;margin-top:3px;line-height:1.45">${custPhone ? `<span>📞 ${esc(custPhone)}</span>` : ''}${custAddr ? `<span style="display:block;color:#64748b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:250px" title="${esc(custAddr)}">📍 ${esc(custAddr)}</span>` : ''}</div>` : ''}
                  </div>`;

                const greenDocsList = Array.isArray(k.greenDocs) ? k.greenDocs : [];
                const payTypeHtml = isGreen
                  ? `<div class="pay-type-cell">
                      <span class="badge green">그린리모델링</span>
                      <small class="pay-type-sub">${esc(k.payMethod || (k.greenBankName ? '은행 정산 · ' + k.greenBankName : '은행 정산(고객 수납 없음)'))}</small>
                      ${greenDocsList.length ? `<div style="margin-top:4px;display:flex;flex-wrap:wrap;gap:4px">${greenDocsList.map(d => `<a href="${esc(d.url || ('/api/contracts/upload-doc?storageId=' + encodeURIComponent(d.storageId || '') + '&redirect=1'))}" target="_blank" rel="noopener" style="font-size:10.5px;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;border-radius:4px;padding:1px 6px;text-decoration:none;font-weight:700" title="${esc(d.fileName)}">📄 ${esc(d.fileName.length > 14 ? d.fileName.slice(0, 12) + '…' : d.fileName)}</a>`).join('')}</div>` : '<small style="color:#d97706;font-size:10.5px;display:block;margin-top:2px">첨부 PDF 없음</small>'}
                    </div>`
                  : isRental
                  ? `<div class="pay-type-cell">
                      <span class="badge purple">렌탈</span>
                      <small class="pay-type-sub">${esc(k.payMethod || (months + '개월 분납'))}</small>
                    </div>`
                  : isCard
                  ? `<div class="pay-type-cell">
                      <span class="badge blue">카드</span>
                      <small class="pay-type-sub">${esc(k.payMethod || '일시납 · 일시불')}</small>
                    </div>`
                  : `<div class="pay-type-cell">
                      <span class="badge dark">현금</span>
                      <small class="pay-type-sub">${esc(k.payMethod || '일시납')}</small>
                    </div>`;

                const priceHtml = isGreen
                  ? `<div class="contract-price-cell">
                      <b class="cash-price-val">${won(k.amount)}</b>
                      <div class="contract-price-sub" style="color:#047857">은행 정산 예정 (고객 수납 없음)</div>
                    </div>`
                  : isRental
                  ? `<div class="contract-price-cell">
                      <div class="rental-price-main">
                        <span class="rental-tag">월 납부</span>
                        <b class="rental-price-val">${won(monthly)}</b>
                      </div>
                      <div class="contract-price-sub">${months}개월 약정${upfront > 0 ? ` · 초기납입 ${won(upfront)}` : ' · 초기납입 없음'}</div>
                    </div>`
                  : `<div class="contract-price-cell">
                      <b class="cash-price-val">${won(k.amount)}</b>
                      <div class="contract-price-sub">${schedules.length > 1 ? schedules.map(s => `${s.label} ${won(s.amount)}`).join(' / ') : '부가세(VAT) 포함'}</div>
                    </div>`;

                const paidHtml = isRental
                  ? `<div class="contract-paid-cell">
                      ${upfront > 0
                        ? renderScheduleActionChips(k, schedules)
                        : `<div class="upfront-zero">초기납입금 없음 (전액 렌탈)</div>`
                      }
                      <div class="rental-billing-note">월 렌탈료 익월부터 자동 청구</div>
                    </div>`
                  : `<div class="contract-paid-cell">
                      <div class="paid-amount-line">입금확인 <b>${won(k.paid)}</b> ${k.paid >= k.amount && k.amount > 0 ? '<span class="status-done-text">· 완납</span>' : `<small style="color:#b45309">(미수 ${won(Math.max(0, k.amount - k.paid))})</small>`}</div>
                      ${renderScheduleActionChips(k, schedules)}
                    </div>`;

                const rawRentalSt = k.rentalStatus || rApp?.status || '접수완료';
                const rentalStText = RENTAL_STATUS_MAP[rawRentalSt] || rawRentalSt;
                const statusHtml = `<div class="contract-status-cell">
                  <div class="status-main-badge">${badge(k.status)}</div>
                  ${isRental ? `<div class="rental-review-pill" title="렌탈 심사 상태">심사 <b>${esc(rentalStText)}</b></div>` : ''}
                </div>`;

                const actionsHtml = `<div class="actions">
                  ${btn('전자계약 발행', 'issue-econtract-for-customer', 'edit', 'sm primary', `data-id="${cid}"`)}
                  ${btn('계약 상세', 'contract', 'contract', 'sm soft', `data-id="${k.id}"`)}
                  ${btn('결제·금액 수정', 'edit-contract-payment', 'edit', 'sm', `data-id="${k.id}"`)}
                  ${(isRental && rAppId) ? btn('렌탈 심사', 'application', 'file', 'sm purple-btn', `data-id="${rAppId}"`) : ''}
                </div>`;

                const buildDateHtml = buildDt
                  ? `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:4px">
                      <b style="color:#047857;font-size:12.5px">${esc(buildDt)}</b>
                      <button type="button" class="btn sm soft" data-action="open-build-date" data-id="${esc(k.id)}" data-cid="${cid}" style="padding:2px 8px;font-size:11px">변경</button>
                    </div>`
                  : `<div style="display:flex;flex-direction:column;align-items:flex-start;gap:4px">
                      <span style="font-size:11.5px;color:#94a3b8">미등록</span>
                      <button type="button" class="btn sm primary" data-action="open-build-date" data-id="${esc(k.id)}" data-cid="${cid}" style="padding:3px 9px;font-size:11px">등록하기</button>
                    </div>`;

                return `<tr class="${strip.cls.trim()}">
                  <td><input type="checkbox" data-select="${cid}" ${selected.has(cid) ? 'checked' : ''} aria-label="${esc(c.name)} 선택"></td>
                  <td class="card-primary">${custCellHtml}</td>
                  <td data-label="결제방식">${payTypeHtml}</td>
                  <td data-label="계약금액 / 조건" class="money">${priceHtml}</td>
                  <td data-label="수납 / 선납 현황" class="money">${paidHtml}</td>
                  <td data-label="시공예정일">${buildDateHtml}</td>
                  <td data-label="진행 상태">${statusHtml}</td>
                  <td class="card-actions">${actionsHtml}</td>
                </tr>`;
              }).join('')}</tbody>
        </table>
      </div>
      ${!(contractTab === 'rental' ? apps.length : shownContracts.length) ? '<div class="empty">조건에 해당하는 계약/신청 내역이 없습니다.</div>' : ''}
    </section>
    <div class="panel-caption">현금·카드 건 모두 [입금체크/결제체크]에서 완료 여부와 날짜를 기록할 수 있으며, 저장 시 실제 수납액에 즉시 반영됩니다.</div>`;
}

function paymentsPage() {
  const activeU = getActiveUser();
  const isHqAdmin = activeU.role === 'hq_admin' || activeU.username === 'admin';
  const allOrders = Array.isArray(db.paymentOrders) ? db.paymentOrders : [];
  const pendingOrders = allOrders.filter(o => o.status === 'pending');
  const paidOrders = allOrders.filter(o => o.status === 'paid');
  const cancelledOrders = allOrders.filter(o => o.status === 'cancelled');
  const paidSum = paidOrders.reduce((s, o) => s + Number(o.amount || 0), 0);
  const pendingSum = pendingOrders.reduce((s, o) => s + Number(o.amount || 0), 0);
  const pgCfg = db.pgConfig || { liveReady: false };

  const q = paymentQuery.trim().toLowerCase();
  const tabFiltered = allOrders.filter(o => {
    if (paymentTab === 'pending') return o.status === 'pending';
    if (paymentTab === 'paid') return o.status === 'paid';
    if (paymentTab === 'cancelled') return o.status === 'cancelled';
    return true;
  });
  const rows = tabFiltered.filter(o => {
    if (!q) return true;
    return [o.customerName, o.customerPhone, o.contractNo, o.orderId, o.phaseLabel, o.product]
      .some(v => String(v || '').toLowerCase().includes(q));
  });

  const headBtns =
    (isHqAdmin ? btn('PG 연동 설정', 'open-pg-config', 'settings', 'secondary') : '') +
    btn('카드결제 링크 생성', 'new-pay-link', 'plus', 'primary');

  const tabMeta = [
    ['all', '전체 내역', allOrders.length, false],
    ['pending', '결제 대기', pendingOrders.length, pendingOrders.length > 0],
    ['paid', '결제 완료', paidOrders.length, false],
    ['cancelled', '취소됨', cancelledOrders.length, false]
  ];

  return pageHead('카드결제', '고객에게 카드 결제링크를 발송하고 승인·입금완료 자동 반영 내역을 통합 관리합니다.', headBtns, 'CARD PAYMENT CENTER') +
    `<div class="metrics">
      ${metric('전체 결제요청', allOrders.length, '건', '누적 생성된 카드 결제링크', 'credit', '', 'payment-tab', 'data-value="all"')}
      ${metric('결제 대기', pendingOrders.length, '건', pendingSum > 0 ? `미결제 ${num(Math.round(pendingSum / 10000))}만원 대기 중` : '대기 중인 결제 건 없음', 'clock', 'orange', 'payment-tab', 'data-value="pending"')}
      ${metric('카드 승인 합계', num(Math.round(paidSum / 10000)), '만원', `승인 완료 ${paidOrders.length}건 · 계약관리 자동반영`, 'check', 'green', 'payment-tab', 'data-value="paid"')}
      ${metric('PG 연동 상태', pgCfg.liveReady ? (pgCfg.isTestKey ? '테스트키 연동' : '실결제 가동') : '테스트 모드', '', pgCfg.liveReady ? esc(pgCfg.merchantName || '토스페이먼츠 연동됨') : '클릭하여 가맹점 API 키 등록', 'shield', pgCfg.liveReady ? 'green' : 'purple', isHqAdmin ? 'open-pg-config' : '', '')}
    </div>` +
    `<div class="banner">${icon('info')}<div><b>결제링크 발송 → 고객 카드결제 → 계약관리 자동 입금완료 반영</b><br>고객관리·계약관리에서 카드(일시납·할부·선금·잔금) 또는 렌탈 초기납입(카드)으로 계약을 등록하면 결제링크가 자동 생성됩니다. 고객이 결제를 마치면 이곳과 <b>[계약관리]</b> 수납 내역에 즉시 자동 반영됩니다.</div></div>` +
    `<section class="panel">
      <div class="tabs">${tabMeta.map(([v, l, cnt, isAlert]) => `<button class="tab ${paymentTab === v ? 'active' : ''}" data-action="payment-tab" data-value="${v}">${l}${cnt > 0 ? `<span class="count${isAlert ? ' count-red' : ''}">${cnt}</span>` : ''}</button>`).join('')}</div>
      <div class="toolbar">
        <div class="search-field" style="min-width:260px;max-width:380px;flex:1">
          ${icon('search')}
          <input class="input" id="payment-search-input" type="search" value="${esc(paymentQuery)}" placeholder="고객명, 연락처, 계약번호, 주문번호 검색...">
        </div>
        <div class="actions">
          <span style="font-size:12.5px;color:#64748b">조회 <b>${rows.length}</b>건</span>
          ${btn('새로고침', 'refresh-data', 'refresh', 'sm soft')}
        </div>
      </div>
      <div class="table-wrap">
        <table class="mobile-card-table">
          <thead>
            <tr>
              <th>고객 / 계약·주문번호</th>
              <th>결제 구분 · 할부조건</th>
              <th>결제 요청금액</th>
              <th>결제 상태 · 승인정보</th>
              <th>링크 발송</th>
              <th>관리</th>
            </tr>
          </thead>
          <tbody>
            ${rows.length ? rows.map(o => {
              const quotaLabel = Number(o.installmentMonths || 0) >= 2 ? `${o.installmentMonths}개월 할부` : '일시불';
              const statusBadge = o.status === 'paid'
                ? badge('결제완료', 'green')
                : o.status === 'cancelled'
                ? badge('취소됨', 'gray')
                : badge('결제대기', 'orange');
              const fullPayUrl = location.origin + (o.paymentUrl || (`/pay.html?token=${encodeURIComponent(o.token)}`));
              return `<tr>
                <td class="card-primary">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                    ${o.projectId ? `<button type="button" class="quote-customer-name" data-action="customer" data-id="${o.projectId}" style="background:none;border:0;padding:0;font:inherit;font-weight:700;color:var(--navy);cursor:pointer">${esc(o.customerName)}</button>` : `<b>${esc(o.customerName)}</b>`}
                    <span class="contract-product-tag">${esc(o.product || '창호')}</span>
                  </div>
                  <small style="display:block;margin-top:3px;color:#64748b">
                    ${o.contractNo ? `<button type="button" data-action="contract" data-id="${esc(o.contractNo)}" style="background:none;border:0;padding:0;color:#2563eb;font-size:11.5px;font-weight:700;cursor:pointer;text-decoration:underline">${esc(o.contractNo)}</button> · ` : ''}
                    ${esc(o.orderId)} · ${esc(o.createdAtText || '')}
                  </small>
                </td>
                <td data-label="결제 구분 · 할부">
                  <div style="display:flex;flex-direction:column;gap:4px;align-items:flex-start">
                    <b>${esc(o.phaseLabel || '일시납')}</b>
                    <span class="badge ${Number(o.installmentMonths || 0) >= 2 ? 'purple' : 'blue'}">${esc(quotaLabel)}</span>
                  </div>
                </td>
                <td data-label="결제 요청금액" class="money"><b>${won(o.amount)}</b></td>
                <td data-label="결제 상태 · 승인정보">
                  <div style="display:flex;flex-direction:column;gap:4px;align-items:flex-start">
                    ${statusBadge}
                    ${o.status === 'paid'
                      ? `<small style="color:#059669;font-weight:600">${esc(o.cardCompany || '카드')} · ${esc(o.approvedAtText || '')}${o.pgApprovalNo ? ` (${esc(o.pgApprovalNo)})` : ''}</small>`
                      : o.status === 'cancelled'
                      ? `<small style="color:#94a3b8">취소 처리됨</small>`
                      : `<small style="color:#b45309">고객 결제 대기 중</small>`}
                  </div>
                </td>
                <td data-label="링크 발송">
                  ${o.sentCount > 0
                    ? `<span class="badge blue">발송 ${o.sentCount}회</span>`
                    : `<span class="badge gray">미발송</span>`}
                </td>
                <td class="card-actions">
                  <div class="actions">
                    ${o.status === 'pending' ? `
                      ${btn('결제링크 발송', 'open-pay-send', 'send', 'sm primary', `data-id="${esc(o.orderId)}"`)}
                      ${btn('링크복사', 'copy-pay-link', 'copy', 'sm soft', `data-id="${esc(o.orderId)}" data-url="${esc(fullPayUrl)}"`)}
                      <a class="btn sm soft" href="${esc(fullPayUrl)}" target="_blank" rel="noopener noreferrer">${icon('external')}결제창</a>
                      ${btn('수동승인', 'manual-approve-pay', 'check', 'sm', `data-id="${esc(o.orderId)}"`)}
                      ${btn('취소', 'cancel-pay-order', 'close', 'sm danger', `data-id="${esc(o.orderId)}"`)}
                    ` : o.status === 'paid' ? `
                      ${btn('결제정보·링크', 'open-pay-send', 'eye', 'sm soft', `data-id="${esc(o.orderId)}"`)}
                      <a class="btn sm soft" href="${esc(o.receiptUrl || fullPayUrl)}" target="_blank" rel="noopener noreferrer">${icon('external')}${o.receiptUrl ? '매출전표' : '결제확인창'}</a>
                      ${btn('승인취소', 'cancel-pay-order', 'close', 'sm danger', `data-id="${esc(o.orderId)}"`)}
                    ` : `
                      <span style="font-size:12px;color:#94a3b8">처리완료</span>
                    `}
                  </div>
                </td>
              </tr>`;
            }).join('') : `<tr><td colspan="6"><div class="empty">${icon('credit')}<strong>조회된 카드결제 내역이 없습니다.</strong>상단 <b>[카드결제 링크 생성]</b> 또는 <b>[견적관리 &gt; 계약 등록]</b>에서 카드 결제를 등록해 보세요.</div></td></tr>`}
          </tbody>
        </table>
      </div>
    </section>`;
}

function openCashCheckDialog(contractId, scheduleId = '') {
  const k = db.contracts.find(x => x.id === contractId);
  if (!k) { toast('계약 정보를 찾을 수 없습니다.'); return; }
  const isRental = k.payCategory === 'rental' || k.type === '렌탈';
  const upfront = Number(k.rentalUpfrontFee || 0);
  const schedules = getContractSchedules(k, isRental, upfront);
  const sch = (scheduleId && schedules.find(s => s.id === scheduleId)) || schedules[0];
  if (!sch) { toast('확인할 수납 항목이 없습니다.'); return; }
  const isCardSch = sch.method === 'card';
  const ord = isCardSch ? findScheduleCardOrder(k, sch) : null;
  const isPaid = Boolean(sch.paid || ord?.status === 'paid');
  const todayKst = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
  const initDate = sch.paidDate || todayKst;
  const quotaLabel = isCardSch
    ? (Number(sch.installmentMonths || ord?.installmentMonths || 0) >= 2
      ? ` · ${sch.installmentMonths || ord.installmentMonths}개월 할부`
      : ' · 일시불')
    : '';
  const doneLabel = isCardSch ? '결제완료' : '입금완료';
  const undoneLabel = isCardSch ? '미결제' : '미입금';

  const body = `<form id="edit-form" data-submit="cash-check" data-id="${esc(k.id)}">
    <input type="hidden" name="scheduleId" value="${esc(sch.id)}">
    <div class="dialog-body">
      <div class="file-card" style="margin:0 0 16px;background:#f8fafc">
        ${icon('contract')}
        <div style="flex:1">
          <b>${esc(k.customerName || '고객')} · ${esc(sch.label)}${esc(quotaLabel)}</b>
          <small>계약번호 ${esc(k.id)} · 대상 금액 <b>${won(sch.amount)}</b></small>
        </div>
        ${badge(isPaid ? doneLabel : undoneLabel, isPaid ? 'green' : 'orange')}
      </div>
      <label class="checkline" style="padding:12px 14px;border:1px solid #cbd5e1;border-radius:10px;background:${isPaid ? '#f0fdf4' : '#f8fafc'};margin-bottom:14px;cursor:pointer">
        <input type="checkbox" name="paid" id="cash-check-paid" ${isPaid ? 'checked' : ''}>
        <b style="color:${isPaid ? '#065f46' : '#334155'};font-size:14px">${esc(sch.label)} ${isCardSch ? '카드 결제완료 확인' : '현금 입금완료 확인'}</b>
      </label>
      <div class="field-grid">
        <div class="field">
          <label for="cash-check-date">${isCardSch ? '결제 완료일 (언제 결제되었는지)' : '입금 완료일 (언제 입금되었는지)'} <span>*</span></label>
          <input class="input" type="date" id="cash-check-date" name="paidDate" value="${esc(initDate)}" required>
        </div>
        ${field(isCardSch ? '결제 확인 금액 (원)' : '입금 확인 금액 (원)', 'amount', sch.amount, 'money', true)}
      </div>
      <div class="notice-text">${isCardSch ? '결제완료 체크 및 결제일자를 저장하면' : '입금완료 체크 및 입금일자를 저장하면'} <b>계약관리 실제 수납액</b>과 수납 상태에 즉시 반영됩니다. 확인을 취소하려면 체크박스를 해제한 뒤 저장하세요.</div>
    </div>
    <div class="dialog-footer">
      ${btn('닫기', 'close')}
      <button type="submit" class="btn primary">${icon('check')}${isCardSch ? '결제 확인 저장' : '입금 확인 저장'}</button>
    </div>
  </form>`;

  openDialog(
    isCardSch ? '카드 결제완료 확인 · 결제일 기록' : '현금 입금완료 확인 · 입금일 기록',
    body,
    '',
    '',
    `${esc(k.customerName || '고객')} 고객 ${isCardSch ? '카드' : '현금'} 수납 체크`
  );
}

function openSendPaymentLinkDialog(orderId) {
  const order = (db.paymentOrders || []).find(o => o.orderId === orderId || o.token === orderId);
  if (!order) {
    toast('카드결제 링크 정보를 찾을 수 없습니다.');
    return;
  }
  const fullUrl = location.origin + (order.paymentUrl || (`/pay.html?token=${encodeURIComponent(order.token)}`));
  const quotaText = Number(order.installmentMonths || 0) >= 2 ? `${order.installmentMonths}개월 할부` : '일시불';
  const msgText = `[KCC 홈씨씨 × (주)라이프앤조이 안전결제 안내]\n안녕하세요, ${order.customerName} 고객님.\n계약하신 ${order.product || '창호'} 시공 건의 카드결제 링크를 안내해 드립니다.\n\n■ 결제 구분: ${order.phaseLabel || '일시납'} (${quotaText})\n■ 결제 금액: ${won(order.amount)}\n■ 안전 결제링크:\n${fullUrl}\n\n위 링크를 눌러 결제를 완료하시면 계약 수납 내역에 자동 반영됩니다. 감사합니다.`;

  const body = `<div class="dialog-body">
    <div class="file-card" style="margin:0 0 14px;background:#eff6ff;border-color:#bfdbfe">
      ${icon('credit')}
      <div style="flex:1">
        <b>${esc(order.customerName)} 고객 · ${esc(order.phaseLabel || '카드결제')} (${esc(quotaText)})</b>
        <small>결제 요청금액 <b style="color:#1d4ed8">${won(order.amount)}</b> · ${order.contractNo ? '계약 ' + esc(order.contractNo) : esc(order.orderId)}</small>
      </div>
      ${badge(order.status === 'paid' ? '결제완료' : '결제대기', order.status === 'paid' ? 'green' : 'orange')}
    </div>
    <div class="field">
      <label>전용 카드결제 URL</label>
      <div style="display:flex;gap:8px">
        <input class="input" type="text" id="pay-link-url-input" value="${esc(fullUrl)}" readonly style="background:#f8fafc;font-weight:600">
        <button type="button" class="btn soft" data-action="copy-pay-link" data-id="${esc(order.orderId)}" data-url="${esc(fullUrl)}" style="white-space:nowrap">${icon('copy')}링크 복사</button>
      </div>
    </div>
    <div class="field">
      <label for="pay-link-msg-box">문자(LMS) · 카카오톡 발송용 안내 문구</label>
      <textarea class="input" id="pay-link-msg-box" style="min-height:165px;line-height:1.55">${esc(msgText)}</textarea>
    </div>
    <div class="notice-text">고객이 위 결제링크에서 카드결제를 완료하면 <b>[카드결제]</b> 및 <b>[계약관리]</b>의 수납 상태가 자동으로 <b>[결제완료]</b>로 업데이트됩니다.</div>
  </div>
  <div class="dialog-footer">
    ${btn('닫기', 'close')}
    <a class="btn soft" href="${esc(fullUrl)}" target="_blank" rel="noopener noreferrer">${icon('external')}고객 결제창 열기</a>
    <button type="button" class="btn primary" data-action="copy-pay-msg-and-mark" data-id="${esc(order.orderId)}">${icon('send')}안내문구+링크 복사 (발송기록)</button>
  </div>`;

  openDialog('카드 결제링크 발송 안내', body, '', '', `${esc(order.customerName)} 고객 (${esc(order.customerPhone || '연락처 미등록')})`);
}

function openNewPaymentLinkDialog() {
  const cs = visibleCustomers();
  const preferredC = cs[0] || null;
  const initAmt = preferredC ? (preferredC.finalQuote?.totalPrice || preferredC.roughQuote?.totalPrice || preferredC.quote || 0) : 0;

  const body = `<form id="edit-form" data-submit="create-pay-link">
    <div class="dialog-body">
      <div class="field">
        <label for="pay-link-cid">고객 선택 (선택 시 이름·연락처·견적액 자동 입력)</label>
        <select class="input" id="pay-link-cid" name="projectId">
          <option value="">직접 입력 (비회원·단건 결제)</option>
          ${cs.map(c => `<option value="${c.id}" ${preferredC && c.id === preferredC.id ? 'selected' : ''}>${esc(c.name)} (No.${c.id} · ${esc(c.phone)}) ${c.quote > 0 ? '· 견적 ' + won(c.quote) : ''}</option>`).join('')}
        </select>
      </div>
      <div class="field-grid">
        ${field('고객명', 'customerName', preferredC?.name || '', 'text', true)}
        ${field('연락처', 'customerPhone', preferredC?.phone || '', 'tel', false)}
      </div>
      <div class="field-grid">
        <div class="field">
          <label for="pay-link-phase">결제 구분</label>
          <select class="input" id="pay-link-phase" name="phaseLabel">
            <option value="일시납">일시납</option>
            <option value="선금">선금</option>
            <option value="잔금">잔금</option>
            <option value="렌탈 초기납입금">렌탈 초기납입금</option>
          </select>
        </div>
        <div class="field">
          <label for="pay-link-quota">할부 설정</label>
          <select class="input" id="pay-link-quota" name="installmentMonths">
            <option value="0">일시불</option>
            <option value="2">2개월 할부</option>
            <option value="3">3개월 할부</option>
            <option value="4">4개월 할부</option>
            <option value="5">5개월 할부</option>
            <option value="6">6개월 할부</option>
            <option value="10">10개월 할부</option>
            <option value="12">12개월 할부</option>
            <option value="18">18개월 할부</option>
            <option value="24">24개월 할부</option>
          </select>
        </div>
      </div>
      ${field('결제 요청금액 (원)', 'amount', initAmt, 'money', true)}
      ${field('안내 메모 (선택)', 'memo', '')}
    </div>
    <div class="dialog-footer">
      ${btn('취소', 'close')}
      <button type="submit" class="btn primary">${icon('link')}결제링크 생성하기</button>
    </div>
  </form>`;

  openDialog('카드결제 링크 생성', body, '', '', '개별 카드 결제링크를 생성하여 고객에게 발송합니다.');
}

function openPgConfigDialog() {
  const cfg = db.pgConfig || {};
  const webhookUrl = location.origin + '/api/payments/webhook';
  const body = `<form id="edit-form" data-submit="save-pg-config">
    <div class="dialog-body">
      <div class="notice-text" style="margin-bottom:16px">
        <b>토스페이먼츠(Toss Payments) 전자결제(PG) 연동 설정</b><br>
        가맹점 심사 완료 후 발급받은 <b>클라이언트 키(Client Key)</b>와 <b>시크릿 키(Secret Key)</b>를 등록하면 고객 결제링크에서 실제 신용·체크카드 및 할부 결제가 즉시 활성화됩니다. 미등록 시에는 안전한 <b>테스트 결제 모드</b>로 동작합니다.
      </div>
      <div class="field-grid">
        ${field('결제창 표시 가맹점명', 'merchantName', cfg.merchantName || '(주)라이프앤조이 · KCC홈씨씨', 'text', true)}
        <div class="field">
          <label>연동 PG사</label>
          <select class="input" name="provider">
            <option value="tosspayments" selected>토스페이먼츠 (Toss Payments)</option>
          </select>
        </div>
      </div>
      ${field('API 클라이언트 키 (Client Key — test_ck_... 또는 live_ck_...)', 'clientKey', cfg.clientKey || '')}
      ${field('API 시크릿 키 (Secret Key — test_sk_... 또는 live_sk_...)', 'secretKey', cfg.secretKeyMasked || '', 'password')}
      ${field('웹훅 검증 시크릿 (선택)', 'webhookSecret', cfg.webhookSecretMasked || '', 'password')}
      <div class="field">
        <label>PG사 개발자센터에 등록할 자동 입금반영 웹훅(Webhook) URL</label>
        <div style="display:flex;gap:8px">
          <input class="input" type="text" value="${esc(webhookUrl)}" readonly style="background:#f8fafc;font-family:monospace;font-size:12.5px">
          <button type="button" class="btn soft" data-action="copy-text" data-text="${esc(webhookUrl)}" style="white-space:nowrap">${icon('copy')}복사</button>
        </div>
      </div>
    </div>
    <div class="dialog-footer">
      ${btn('닫기', 'close')}
      <button type="submit" class="btn primary">${icon('check')}PG 연동 설정 저장</button>
    </div>
  </form>`;

  openDialog('카드결제 PG 연동 설정', body, '', '', '실결제 API 키 및 자동 수납반영 웹훅 관리');
}
function renderLandingLinksRows(links) {
  if (!links.length) {
    return `<tr><td colspan="6"><div class="empty" style="padding:36px 16px">${icon('link')}<strong>조건에 맞는 복제 광고링크가 없습니다.</strong>상단 <b>[광고채널 링크 복제·생성]</b> 버튼을 눌러 네이버·당근마켓·인스타 등 광고 매체별 링크를 만들어 보세요.</div></td></tr>`;
  }
  return links.map(ll => {
    const fullUrl = buildTrackingUrl(ll);
    const shortUrl = fullUrl.replace(/^https?:\/\/[^/]+/, '');
    return `<tr>
      <td class="card-primary">
        <div class="link-channel-cell">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <span class="ch-pill ${channelTone(ll.channel)}">${esc(ll.channel)}</span>
            ${ll.medium ? `<span class="row-code">${esc(ll.medium)}</span>` : ''}
            ${!ll.isActive ? badge('중지됨', 'gray') : ''}
          </div>
          <b class="link-campaign-title">${esc(ll.name)}</b>
          ${ll.memo ? `<small class="link-memo-text">${esc(ll.memo)}</small>` : ''}
        </div>
      </td>
      <td data-label="원본 상품 · 귀속">
        <div style="display:flex;flex-direction:column;gap:4px;align-items:flex-start">
          ${badge(ll.productCategory || '창호', ll.productCategory === '주방' ? 'purple' : ll.productCategory === '욕실' ? 'green' : '')}
          <small style="color:#64748b">${esc(ll.productName)}</small>
          <small style="color:#475569;font-weight:600">귀속: ${esc(ll.partnerName || '직영')}</small>
        </div>
      </td>
      <td data-label="배포 추적 링크">
        <div class="cloned-url-cell">
          <div class="cloned-url-inline" title="${esc(fullUrl)}"><code>${esc(shortUrl)}</code></div>
          <div class="cloned-url-btns">
            <button type="button" class="btn sm soft" data-action="copy-cloned-link" data-id="${ll.id}">${icon('copy')}복사</button>
            <button type="button" class="btn sm" data-action="preview-cloned-link" data-id="${ll.id}">${icon('eye')}미리보기</button>
            <a class="btn sm" href="${esc(fullUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(ll.name)} 새창 열기">${icon('external')}</a>
          </div>
        </div>
      </td>
      <td data-label="유입 · 전환 성과">
        <div class="link-perf-grid">
          <div><small>방문</small><b>${num(ll.views)}</b></div>
          <div><small>상담</small><button type="button" class="link-lead-jump" data-action="jump-link-customers" data-id="${ll.id}" title="이 광고링크로 유입된 고객 보기">${num(ll.leads)}건</button></div>
          <div><small>견적</small><b>${num(ll.quotes)}건</b></div>
          <div><small>계약</small><b>${num(ll.contracts)}건</b></div>
        </div>
      </td>
      <td data-label="전환율">
        <span class="badge ${ll.views > 0 && ll.conversionRate > 0 ? 'green' : 'gray'}">${ll.views > 0 && ll.conversionRate !== null && ll.conversionRate !== undefined ? Number(ll.conversionRate).toFixed(1) + '%' : '—'}</span>
      </td>
      <td class="card-actions">
        <div class="actions">
          ${btn('수정', 'edit-cloned-link', 'edit', 'sm', `data-id="${ll.id}"`)}
          ${btn('삭제', 'delete-cloned-link', 'trash', 'sm', `data-id="${ll.id}"`)}
        </div>
      </td>
    </tr>`;
  }).join('');
}

function getFilteredLandingLinks() {
  const all = db.landingLinks || [];
  const qLow = productLinkQuery.trim().toLowerCase();
  return all.filter(ll => {
    if (productLinkCatFilter !== 'all' && ll.productCategory !== productLinkCatFilter) return false;
    if (!qLow) return true;
    return [ll.name, ll.channel, ll.medium, ll.code, ll.partnerName, ll.productName, ll.memo]
      .some(v => String(v || '').toLowerCase().includes(qLow));
  });
}

function productsPage(){
  const activeU = getActiveUser();
  const isPartner = activeU.role === 'partner';
  const links = db.landingLinks || [];
  const filteredLinks = getFilteredLandingLinks();
  const totalLinkViews = links.reduce((s, x) => s + (Number(x.views) || 0), 0);
  const totalLinkLeads = links.reduce((s, x) => s + (Number(x.leads) || 0), 0);

  const headActions = (role === '본사 관리자' ? btn('상품페이지 등록', 'new-product', 'plus', 'secondary') : '') +
    btn('광고채널 링크 복제·생성', 'open-clone-link', 'link', 'primary');

  // 파트너 전용 랜딩 주소 및 고유 링크 패널
  const partnerUsername = activeU.username || 'partner';
  const prodSubdomain = `https://www.kcc-life.com/?partner=${encodeURIComponent(partnerUsername)}`;
  const partnerSubdomainUrl = `${window.location.origin}/?partner=${encodeURIComponent(partnerUsername)}`;
  const partnerQueryUrl = `${window.location.origin}/landing/?partner=${encodeURIComponent(partnerUsername)}`;

  const partnerLinkBanner = isPartner ? `
    <div class="panel partner-exclusive-panel" style="margin-bottom:24px;border:1px solid #bfdbfe;background:linear-gradient(135deg,#eff6ff 0%,#f8faff 100%);border-radius:12px;padding:20px;box-shadow:0 2px 8px rgba(30,58,138,0.06)">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:14px">
        <div>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
            <span class="badge blue" style="font-weight:700">🌐 파트너 전용 랜딩 주소</span>
            <span class="badge green">실시간 고객 100% 자동 귀속</span>
          </div>
          <h3 style="margin:4px 0 6px;font-size:18px;color:#1e3a8a;font-weight:700">${esc(activeU.org)} 전용 랜딩: <code style="background:#dbeafe;padding:2px 8px;border-radius:6px;font-size:15px;color:#1d4ed8">https://www.kcc-life.com/?partner=${esc(partnerUsername)}</code></h3>
          <p style="margin:0;color:#475569;font-size:13px;line-height:1.5">
            파트너 아이디(<b>${esc(partnerUsername)}</b>)가 적용된 전용 랜딩 주소입니다. 고객이 해당 주소로 접속해 접수하면 <b>[${esc(activeU.org)}]</b>의 고객으로 즉시 연동됩니다.
          </p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          <button type="button" class="btn primary sm" data-action="copy-text" data-text="${esc(prodSubdomain)}" title="전용 랜딩 주소 복사">
            ${icon('copy')}랜딩 주소 복사
          </button>
          <a href="${esc(partnerSubdomainUrl)}" target="_blank" rel="noopener noreferrer" class="btn sm soft">
            ${icon('external')}랜딩 바로가기
          </a>
        </div>
      </div>

      <!-- 대표 랜딩 주소 박스 -->
      <div style="background:#ffffff;border:1px solid #cbd5e1;border-radius:8px;padding:10px 14px;margin-top:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;font-family:monospace;font-size:13px;color:#1e293b">
          <span style="font-weight:700;color:#2563eb">대표 랜딩 주소:</span>
          <span style="word-break:break-all">${esc(prodSubdomain)}</span>
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="btn sm" data-action="copy-text" data-text="${esc(partnerQueryUrl)}" title="파라미터형 공유링크 복사" style="font-size:11px;padding:3px 8px">
            ${icon('link')}일반 공유링크 복사
          </button>
        </div>
      </div>

      <!-- 상품별 서브도메인 링크 그리드 -->
      <div class="partner-links-grid" style="display:grid;grid-template-columns:repeat(auto-fit, minmax(280px, 1fr));gap:12px;margin-top:14px">
        ${db.products.map(p => {
          const isGreen60 = p.code === 'PROD_GREENHOME_60' || (p.url || '').includes('/green60');
          const isGreen = !isGreen60 && (p.code === 'PROD_GREEN' || p.code === 'PROD_GREEN_BBA' || (p.url || '').includes('/green'));
          const isWindowRental = p.code === 'PROD_WINDOW_RENTAL' || (p.url || '').includes('/rental');
          const pSubUrl = (isGreen || isWindowRental || isGreen60)
            ? `${window.location.origin}${p.url && p.url.startsWith('/') ? p.url : (isGreen60 ? '/green60' : (isWindowRental ? '/rental' : '/green'))}?partner=${encodeURIComponent(partnerUsername)}`
            : `http://${subdomainHost}/landing/?prod=${encodeURIComponent(p.category)}`;
          return `
            <div class="partner-link-card" style="background:#ffffff;border:1px solid ${isGreen ? '#a7d7bc' : '#cbd5e1'};border-radius:10px;padding:14px;display:flex;flex-direction:column;justify-content:space-between;gap:8px">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <strong style="color:#0f172a;font-size:14px">${icon(isGreen ? 'leaf' : (p.category === '창호' ? 'window' : (p.category === '주방' ? 'kitchen' : 'bath')), 'sm')} ${esc(p.name)}</strong>
                <span class="badge ${isGreen ? 'green' : (p.category === '창호' ? 'blue' : (p.category === '주방' ? 'orange' : 'green'))}">${isGreen ? '그린리모델링 전용' : (isGreen60 ? '그린홈 60 전용' : `${esc(p.category)} 전용`)}</span>
              </div>
              <div class="product-url" style="background:#f8fafc;border:1px solid #e2e8f0;padding:6px 10px;border-radius:6px;display:flex;align-items:center;justify-content:space-between;gap:8px">
                <span style="font-size:12px;color:#334155;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:monospace">${esc(pSubUrl)}</span>
                <button type="button" class="btn sm primary" data-action="copy-text" data-text="${esc(pSubUrl)}" title="상품별 서브도메인 링크 복사" style="padding:4px 8px;font-size:11px;white-space:nowrap">
                  ${icon('copy')}링크 복사
                </button>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px">
                <small style="color:#64748b;font-size:11px">신청 즉시 고객관리 자동 귀속</small>
                <a href="${esc(pSubUrl)}" target="_blank" rel="noopener noreferrer" class="btn sm soft" style="font-size:11px;padding:3px 8px">
                  ${icon('external')}미리보기
                </a>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  ` : '';

function doesCustomerBelongToProduct(c, p, links = []) {
  const linkCode = c.landingLinkCode || c.source;
  const linkedObj = c.landingLinkId
    ? links.find(ll => Number(ll.id) === Number(c.landingLinkId))
    : (linkCode ? links.find(ll => ll.code && ll.code === linkCode) : null);
  if (linkedObj && linkedObj.productId) {
    return Number(linkedObj.productId) === Number(p.id);
  }

  const isGreen60Product = p.code === 'PROD_GREENHOME_60' || String(p.url || '').includes('/green60') || p.name === 'KCC 홈씨씨 그린홈 60';
  const isGreen60Lead =
    c.product === '그린홈60' ||
    Boolean(c.gh60RequestId) ||
    String(c.note || '').includes('[그린홈 60]') ||
    String(c.title || '').includes('[그린홈 60]');
  if (isGreen60Lead) return isGreen60Product;

  const isWindowRentalProduct = p.code === 'PROD_WINDOW_RENTAL' || String(p.url || '').includes('/rental') || p.name === 'KCC 홈씨씨 창호 렌탈';
  const isWindowRentalLead =
    c.source === 'window_rental' ||
    String(c.note || '').includes('[KCC 홈씨씨 창호 렌탈]') ||
    String(c.title || '').includes('KCC 홈씨씨 창호 렌탈') ||
    c.product === 'KCC 홈씨씨 창호 렌탈';
  if (isWindowRentalLead) return isWindowRentalProduct;

  const isBbaProduct = p.code === 'PROD_GREEN_BBA' || String(p.url || '').includes('/green-bba') || p.name === '그린리모델링_bba';
  const isBbaLead =
    c.source === 'green_bba' ||
    String(c.note || '').includes('[그린리모델링_bba]') ||
    String(c.title || '').includes('그린리모델링_bba') ||
    c.product === '그린리모델링_bba';
  if (isBbaLead) return isBbaProduct;

  const isGreenProduct = p.code === 'PROD_GREEN' || p.url === '/green';
  const isGreenLead =
    c.product === '그린리모델링' ||
    c.source === 'green_remodeling' ||
    String(c.note || '').includes('[그린리모델링]') ||
    String(c.title || '').includes('그린리모델링');
  if (isGreenLead) return isGreenProduct;

  if (isBbaProduct || isGreenProduct || isWindowRentalProduct || isGreen60Product) return false;
  return c.product === p.category || c.product === p.name;
}

  return pageHead('상품관리', isPartner ? `${esc(activeU.org)} 전용 상품 링크를 확인하고 고객 유치에 활용하세요.` : '기본 랜딩페이지를 복제해 광고채널별 추적 링크를 만들고 유입 성과를 확인하세요.', headActions, 'PRODUCT & LANDING') +
    partnerLinkBanner +
    `<div class="banner">${icon('link')}<div><b>${role === '본사 관리자' ? '기본 랜딩페이지를 광고 매체별로 복제해 유입 채널을 정확히 구분합니다.' : (esc(activeU.org || '파트너') + ' 전용 광고 링크를 복제·생성해 고객 유입을 추적하세요.')}</b><br>복제된 링크로 고객이 방문·신청하면 <b>고객관리</b>와 <b>통계관리</b>에 네이버 검색광고, 당근마켓, 인스타그램 등 정확한 유입 채널과 캠페인명이 자동 기록됩니다.</div></div>` +
    `<section class="panel" style="margin-bottom:20px">
      <div class="panel-head" style="flex-wrap:wrap;gap:10px;padding:14px 18px">
        <div>
          <h3>기본 상품 랜딩페이지 (${db.products.length}개)</h3>
          <p>상품별 기본 랜딩 주소와 유입·접수 현황을 한눈에 확인하고 광고링크를 복제합니다.</p>
        </div>
      </div>
      <div class="table-wrap">
        <table class="mobile-card-table">
          <thead>
            <tr>
              <th style="width:28%">상품 · 랜딩명</th>
              <th style="width:30%">기본 랜딩 URL</th>
              <th style="width:18%">방문 / 접수 / 계약</th>
              <th style="width:24%">관리</th>
            </tr>
          </thead>
          <tbody>
            ${db.products.map((p, i) => {
              const isGreen60 = p.code === 'PROD_GREENHOME_60' || (p.url || '').includes('/green60');
              const isGreen = !isGreen60 && (p.code === 'PROD_GREEN' || p.code === 'PROD_GREEN_BBA' || p.category === '그린리모델링' || (p.url || '').includes('/green'));
              const isWindowRental = p.code === 'PROD_WINDOW_RENTAL' || (p.url || '').includes('/rental');
              const isLocalLanding = p.url && (p.url.startsWith('/') || p.url.includes('/landing') || p.url.includes('/green') || p.url.includes('/rental'));
              const baseLanding = p.url ? (p.url.startsWith('/') ? window.location.origin + p.url : p.url) : (window.location.origin + '/landing/');
              const dedicatedPartnerUrl = isPartner ? (baseLanding + (baseLanding.includes('?') ? '&' : '?') + 'partner=' + encodeURIComponent(activeU.org) + '&prod=' + encodeURIComponent(p.category)) : '';
              const displayUrl = isPartner ? dedicatedPartnerUrl : (p.url ? (p.url.startsWith('/') ? window.location.origin + p.url : p.url.replace('https://', '')) : '랜딩 URL 등록 대기');
              const prodLinksCnt = links.filter(ll => ll.productId ? Number(ll.productId) === Number(p.id) : ll.productCategory === p.category).length;
              const prodCustomers = visibleCustomers().filter(c => doesCustomerBelongToProduct(c, p, links));
              const prodContractsCnt = db.contracts.filter(k => prodCustomers.some(c => c.id === k.cid)).length;
              const typeBadge = isGreen
                ? `<span class="badge green" style="background:#1d4b39;color:#fff">그린리모델링 · ${esc(p.url || '/green')}</span>`
                : (isGreen60
                  ? `<span class="badge blue">그린홈 60 · ${esc(p.url || '/green60')}</span>`
                  : (isWindowRental
                    ? `<span class="badge blue">창호 렌탈 · ${esc(p.url || '/rental')}</span>`
                    : (p.category === '창호' ? `<span class="badge blue">창호 렌탈 · /landing</span>` : '')));
              return `<tr>
                <td data-label="상품 · 랜딩명">
                  <div style="display:flex;align-items:center;gap:10px">
                    <div style="width:34px;height:34px;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0;background:${esc(p.color || '#eef4ff')};color:${isGreen ? '#1d4b39' : '#1e3a8a'}">${icon(isGreen ? 'leaf' : p.icon, 'sm')}</div>
                    <div style="min-width:0">
                      <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap">
                        <strong style="font-size:13.5px">${esc(p.name)}</strong>
                        ${badge(p.active ? '운영중' : '준비중', p.active ? 'green' : 'gray')}
                        ${typeBadge}
                        ${badge(isPartner ? '전용 링크' : `복제 ${prodLinksCnt}개`, isPartner ? 'blue' : (prodLinksCnt > 0 ? 'purple' : 'gray'))}
                      </div>
                      <small style="color:var(--muted);display:block;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(p.desc)}</small>
                    </div>
                  </div>
                </td>
                <td data-label="기본 랜딩 URL">
                  <div class="product-url" style="margin:0;padding:5px 8px">
                    <span style="font-size:12px">${esc(displayUrl)}</span>
                    <button type="button" data-action="${isPartner ? 'copy-text' : 'copy-product'}" data-text="${esc(dedicatedPartnerUrl)}" data-id="${i}" aria-label="${esc(p.name)} 링크 복사" title="링크 복사">${icon('copy')}</button>
                  </div>
                </td>
                <td data-label="방문 / 접수 / 계약">
                  <div style="display:flex;align-items:center;gap:12px;font-size:12.5px">
                    <span>방문 <b>${num(p.views)}</b></span>
                    <span>접수 <b>${prodCustomers.length}</b></span>
                    <span>계약 <b>${prodContractsCnt}</b></span>
                  </div>
                </td>
                <td data-label="관리">
                  <div class="actions" style="gap:6px;flex-wrap:wrap">
                    ${btn('광고링크 복제', 'open-clone-link', 'copy', 'primary sm', `data-id="${i}"`)}
                    ${isLocalLanding ? `<button type="button" class="btn sm soft" data-action="preview-landing" data-id="${i}" title="${esc(p.name)} 미리보기">${icon('eye')}미리보기</button>` : ''}
                    ${role === '본사 관리자' ? btn('수정', 'edit-product', 'edit', 'sm', `data-id="${i}"`) : ''}
                    ${role === '본사 관리자' ? btn('삭제', 'delete-product', 'trash', 'danger sm', `data-id="${i}"`) : ''}
                    ${p.url ? `<a class="btn sm" href="${esc(isPartner ? dedicatedPartnerUrl : p.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.name)} 랜딩 새창 열기">${icon('external')}새창</a>` : ''}
                  </div>
                </td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      </div>
    </section>` +
    `<section class="panel" style="margin-top:24px">
      <div class="panel-head" style="flex-wrap:wrap;gap:12px">
        <div>
          <h3>${isPartner ? `${esc(activeU.org)} 귀속 광고채널 링크 성과` : '광고채널별 복제 랜딩링크 및 유입 성과'}</h3>
          <p>${isPartner ? `${esc(activeU.org)} 전용으로 발급된 채널별 추적 링크 현황입니다.` : '기본 랜딩을 복사해 네이버·당근마켓·인스타·카카오 등 광고 위치별로 발급한 전용 추적 링크입니다.'} (총 <b>${links.length}개</b> 링크 · 방문 <b>${num(totalLinkViews)}</b> · 상담접수 <b>${num(totalLinkLeads)}건</b>)</p>
        </div>
        ${btn('새 광고채널 링크 복제', 'open-clone-link', 'plus', 'primary sm')}
      </div>
      <div class="filters" style="border-bottom:1px solid var(--line)">
        <div class="search-field">${icon('search')}<input class="input" id="product-link-search" value="${esc(productLinkQuery)}" placeholder="광고채널, 캠페인명, 링크코드, 파트너 검색" aria-label="광고링크 검색"></div>
        <div class="cust-picker-chips" style="margin:0">
          ${[['all', '전체 상품'], ['창호', '창호'], ['그린리모델링', '그린리모델링'], ['주방', '주방'], ['욕실', '욕실']].map(([val, lbl]) =>
            `<button type="button" class="btn sm ${productLinkCatFilter === val ? 'primary' : ''}" data-action="product-link-cat" data-value="${val}">${lbl}</button>`
          ).join('')}
        </div>
      </div>
      <div class="table-wrap">
        <table class="mobile-card-table landing-links-table">
          <thead>
            <tr>
              <th style="width:24%">광고채널 · 캠페인명</th>
              <th style="width:14%">원본 상품 · 귀속</th>
              <th style="width:26%">복제된 광고 배포 링크</th>
              <th style="width:18%">방문 / 상담 / 견적 / 계약</th>
              <th style="width:7%">전환율</th>
              <th style="width:11%">관리</th>
            </tr>
          </thead>
          <tbody id="landing-links-tbody">${renderLandingLinksRows(filteredLinks)}</tbody>
        </table>
      </div>
    </section>`;
}

function partnersPage(){
  const activeU = getActiveUser();
  const isPartner = activeU.role === 'partner';
  const isHq = !isPartner && (activeU.role === 'hq_admin' || role === '본사 관리자');
  const myOrgId = activeU.org_id;

  // 전체 파트너 리스트 정규화
  const allPartners = (db.partners || []).map(p => ({
    ...p,
    level: Number(p.level || (p.parentId ? 2 : 1)),
    orgId: p.orgId || p.id
  }));

  // 파트너인 경우 자신의 직속 하위 파트너들만 필터링
  const displayPartners = isPartner
    ? allPartners.filter(p => (p.parentId === myOrgId || p.parent_id === myOrgId) && p.orgId !== myOrgId)
    : allPartners;

  // 네트워크 계층 통계 집계
  const topPartners = allPartners.filter(p => p.level === 1 || !p.parentId);
  const subPartners = allPartners.filter(p => p.level > 1 && p.parentId);
  const totalPartnerCustomers = allPartners.reduce((acc, p) => acc + db.customers.filter(c => c.partner === p.name).length, 0);
  const totalPartnerContracts = allPartners.reduce((acc, p) => {
    const cs = db.customers.filter(c => c.partner === p.name);
    return acc + db.contracts.filter(k => cs.some(c => c.id === k.cid)).length;
  }, 0);

  const pageTitle = isPartner ? '하위 파트너 관리' : '파트너관리';
  const pageSub = isPartner
    ? `${esc(activeU.org)} 산하 직속 영업파트너 조직과 고객 성과를 체계적으로 관리하세요.`
    : '함께 성장하는 영업파트너와 상위·하위 계통 네트워크를 한눈에 체계적으로 관리하세요.';
  const pageEyebrow = isPartner ? 'SUB-PARTNER NETWORK' : 'PARTNER NETWORK';
  const regBtnText = isPartner ? '하위 파트너 등록' : '파트너 등록';

  // 상단 파트너 네트워크 요약 대시보드
  const summaryDashboardHtml = !isPartner ? `
    <div class="partner-summary-grid">
      <div class="partner-summary-item">
        <div class="partner-summary-icon blue">${icon('building')}</div>
        <div class="partner-summary-text">
          <span>1차 본사 직속 파트너</span>
          <strong>${topPartners.length}<small>개사</small></strong>
        </div>
      </div>
      <div class="partner-summary-item">
        <div class="partner-summary-icon purple">${icon('users')}</div>
        <div class="partner-summary-text">
          <span>2차 직속 산하 파트너</span>
          <strong>${subPartners.length}<small>개사</small></strong>
        </div>
      </div>
      <div class="partner-summary-item">
        <div class="partner-summary-icon green">${icon('user')}</div>
        <div class="partner-summary-text">
          <span>파트너 총 관리 고객</span>
          <strong>${totalPartnerCustomers}<small>건</small></strong>
        </div>
      </div>
      <div class="partner-summary-item">
        <div class="partner-summary-icon orange">${icon('contract')}</div>
        <div class="partner-summary-text">
          <span>파트너 체결 계약</span>
          <strong>${totalPartnerContracts}<small>건</small></strong>
        </div>
      </div>
    </div>
  ` : '';

  let partnerContentHtml = '';

  if (isPartner) {
    // 1차 파트너가 본인 어드민에서 하위 파트너들을 볼 때 (다른 파트너 어드민으로 이동 불가, 정보 확인만 가능)
    if (displayPartners.length === 0) {
      partnerContentHtml = `<section class="panel"><div class="empty">${icon('building')}<strong>등록된 직속 하위 파트너가 없습니다.</strong>우측 상단 <b>[하위 파트너 등록]</b> 버튼으로 ${esc(activeU.org)} 산하 영업파트너를 추가하세요.</div></section>`;
    } else {
      partnerContentHtml = `
        <div class="partner-tree-group" style="border-top:4px solid #2563eb">
          <div class="partner-parent-card" style="background:#f8fafd">
            <div class="partner-top" style="margin-bottom:0">
              <div class="avatar">${esc(activeU.org.slice(0, 2))}</div>
              <div class="partner-title-wrap">
                <h3>${esc(activeU.org)} ${badge('소속 파트너 (1차)', 'blue')}</h3>
                <p>소속: 본사 직속 (1차 파트너) · 산하 직속 2차 파트너 <b>${displayPartners.length}개사</b></p>
              </div>
            </div>
          </div>
          <div class="partner-sub-container">
            <div class="partner-sub-header">
              <div class="partner-sub-header-title">
                <span style="color:#8b5cf6;font-size:16px;font-weight:900">└─</span>
                <span>[${esc(activeU.org)}] 직속 산하 2차 파트너 리스트</span>
                ${badge(`${displayPartners.length}개사`, 'purple')}
              </div>
              <button type="button" class="btn sm primary" data-action="new-partner" data-parent-id="${activeU.org_id}">
                ${icon('plus', 'sm')} 하위 파트너 등록
              </button>
            </div>
            <div class="sub-partners-grid">
              ${displayPartners.map(p => {
                const cs = db.customers.filter(c => c.partner === p.name);
                const ctCount = db.contracts.filter(k => cs.some(c => c.id === k.cid)).length;
                return `
                  <div class="sub-partner-card">
                    <div class="sub-partner-card-top">
                      <div>
                        <div class="sub-partner-card-title">
                          ${esc(p.name)}
                          ${badge('2차 파트너', 'purple')}
                        </div>
                        <p class="sub-partner-card-sub">${esc(p.id)} · ${esc(p.type || '인테리어')}</p>
                      </div>
                      ${badge(p.active !== false ? '정상 운영' : '대기', p.active !== false ? 'green' : 'orange')}
                    </div>
                    <div class="sub-partner-meta-grid">
                      <div>
                        <label>대표 담당자</label>
                        <b>${esc(p.person || '-')}</b>
                      </div>
                      <div>
                        <label>대표 연락처</label>
                        <b>${esc(p.phone || '-')}</b>
                      </div>
                    </div>
                    <div class="sub-partner-stat-row">
                      <span>등록 고객</span>
                      <b>${cs.length}건</b>
                    </div>
                    <div class="sub-partner-stat-row">
                      <span>계약 현황</span>
                      <b>${ctCount}건</b>
                    </div>
                    <div class="sub-partner-actions">
                      ${btn('파트너 정보', 'partner-detail', 'building', 'sm block', `data-id="${p.id}"`)}
                      <button type="button" class="btn sm danger block" data-action="delete-partner" data-id="${p.orgId || p.id}" data-name="${esc(p.name)}" title="[${esc(p.name)}] 파트너 삭제" style="margin-top:4px">${icon('trash', 'sm')} 삭제</button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    }
  } else {
    // 총괄관리자(본사)가 전체 상하위 계층 파트너를 볼 때
    if (allPartners.length === 0) {
      partnerContentHtml = `<section class="panel"><div class="empty">${icon('building')}<strong>등록된 영업파트너가 없습니다.</strong>우측 상단 <b>[파트너 등록]</b> 버튼으로 파트너 조직을 추가하세요.</div></section>`;
    } else {
      // 1차 파트너들 기준으로 그룹화
      const primaryPartners = allPartners.filter(p => !p.parentId || p.level === 1);
      // 혹시 1차 파트너 중 어디에도 속하지 않는 고아 2차 파트너가 있는지 체크
      const orphanSubPartners = allPartners.filter(p => p.level > 1 && !primaryPartners.some(tp => String(tp.orgId) === String(p.parentId) || tp.name === p.parentName));

      const groupsHtml = primaryPartners.map(p => {
        const cs = db.customers.filter(c => c.partner === p.name);
        const ctCount = db.contracts.filter(k => cs.some(c => c.id === k.cid)).length;
        const pUser = (db.users || []).map((u, idx) => normalizeUserRecord(u, idx)).find(u => u.org === p.name || u.org_id === p.orgId || (p.username && u.username === p.username));
        const pMenuLabels = pUser ? getUserAllowedMenuKeys(pUser).map(k => MENU_META[k]?.label || k).join(' · ') : '고객관리 · 상품관리 · 통계관리';

        // 직속 하위 2차 파트너들 검색
        const children = allPartners.filter(c => (String(c.parentId) === String(p.orgId) || String(c.parent_id) === String(p.orgId) || c.parentName === p.name) && String(c.orgId) !== String(p.orgId));
        
        // 산하 전체(자신 + 하위) 고객 및 계약 합산
        const allOrgNames = [p.name, ...children.map(c => c.name)];
        const totalSubCs = db.customers.filter(c => allOrgNames.includes(c.partner)).length;
        const totalSubCts = db.contracts.filter(k => db.customers.some(c => allOrgNames.includes(c.partner) && c.id === k.cid)).length;

        return `
          <div class="partner-tree-group">
            <!-- 1차 상위 파트너 정보 본체 -->
            <div class="partner-parent-card">
              <div class="partner-top">
                <div class="avatar">${esc(p.name.slice(0, 2))}</div>
                <div class="partner-title-wrap">
                  <h3>
                    <span>${esc(p.name)}</span>
                    ${badge('1차 파트너', 'blue')}
                    ${children.length > 0 ? badge(`직속 하위 ${children.length}개사`, 'green') : badge('하위 파트너 없음', 'gray')}
                  </h3>
                  <p>${esc(p.id)} · 업종: ${esc(p.type || '인테리어')} · 소속: 본사 직속 (1차 계통)</p>
                </div>
                ${badge(p.active !== false ? '정상 운영' : '대기', p.active !== false ? 'green' : 'orange')}
              </div>

              <div class="partner-info-bar">
                <div class="partner-info-bar-item">
                  <label>대표 담당자</label>
                  <b>${esc(p.person || '-')}</b>
                </div>
                <div class="partner-info-bar-item">
                  <label>대표 연락처</label>
                  <b>${esc(p.phone || '-')}</b>
                </div>
                <div class="partner-info-bar-item">
                  <label>직속 실적 (고객/계약)</label>
                  <b>고객 ${cs.length}건 · 계약 ${ctCount}건</b>
                </div>
                <div class="partner-info-bar-item">
                  <label>계통 전체 합산 (1·2차)</label>
                  <b style="color:#2563eb">고객 ${totalSubCs}건 · 계약 ${totalSubCts}건</b>
                </div>
              </div>

              <div class="partner-parent-footer">
                <div class="partner-parent-stats">
                  <span>허용 메뉴: <b style="color:#475569">${esc(pMenuLabels)}</b></span>
                </div>
                <div class="actions">
                  ${btn('파트너 정보', 'partner-detail', 'building', 'sm', `data-id="${p.id}"`)}
                  ${isHq ? (pUser ? btn('파트너 어드민 바로가기', 'partner-mode', 'external', 'sm soft', `data-username="${esc(pUser.username)}" data-org="${esc(p.name)}" title="새 창에서 [${esc(p.name)}] 파트너 어드민으로 접속합니다"`) : `<button type="button" class="btn sm danger" data-action="partner-detail" data-id="${p.id}" title="연결된 어드민 계정이 없습니다. 클릭하여 계정을 생성하세요." style="display:inline-flex;align-items:center;padding:5px 8px;font-size:11px;color:#c2410c;background:#fff7ed;border:1px solid #fdba74;border-radius:4px">⚠️ 계정 미등록 (등록)</button>`) : ''}
                  <button type="button" class="btn sm" data-action="new-partner" data-parent-id="${p.orgId}">
                    ${icon('plus', 'sm')} 하위(2차) 파트너 추가
                  </button>
                  ${isHq ? `<button type="button" class="btn sm danger" data-action="delete-partner" data-id="${p.orgId || p.id}" data-name="${esc(p.name)}" title="[${esc(p.name)}] 파트너 삭제">${icon('trash', 'sm')} 삭제</button>` : ''}
                </div>
              </div>
            </div>

            <!-- 산하 직속 2차 파트너 영역 (트리 브랜치 구조) -->
            <div class="partner-sub-container">
              <div class="partner-sub-header">
                <div class="partner-sub-header-title">
                  <span style="color:#8b5cf6;font-size:16px;font-weight:900">└─</span>
                  <span>[${esc(p.name)}] 산하 직속 2차 파트너</span>
                  ${badge(`${children.length}개사`, children.length > 0 ? 'purple' : 'gray')}
                </div>
                <small style="color:#64748b;font-size:11px">1차 파트너의 지휘 및 계약 성과가 상위로 집계되는 직속 산하 파트너 조직입니다.</small>
              </div>

              ${children.length > 0 ? `
                <div class="sub-partners-grid">
                  ${children.map(cp => {
                    const cCs = db.customers.filter(c => c.partner === cp.name);
                    const cCtCount = db.contracts.filter(k => cCs.some(c => c.id === k.cid)).length;
                    const cpUser = (db.users || []).map((u, idx) => normalizeUserRecord(u, idx)).find(u => u.org === cp.name || u.org_id === cp.orgId || (cp.username && u.username === cp.username));
                    return `
                      <div class="sub-partner-card">
                        <div class="sub-partner-card-top">
                          <div>
                            <div class="sub-partner-card-title">
                              <span>${esc(cp.name)}</span>
                              ${badge('2차 파트너', 'purple')}
                            </div>
                            <p class="sub-partner-card-sub">${esc(cp.id)} · ${esc(cp.type || '인테리어')}</p>
                          </div>
                          ${badge(cp.active !== false ? '정상 운영' : '대기', cp.active !== false ? 'green' : 'orange')}
                        </div>
                        <div class="sub-partner-meta-grid">
                          <div>
                            <label>상위 소속</label>
                            <b style="color:#2563eb">${esc(p.name)}</b>
                          </div>
                          <div>
                            <label>대표 담당자</label>
                            <b>${esc(cp.person || '-')}</b>
                          </div>
                          <div>
                            <label>대표 연락처</label>
                            <b>${esc(cp.phone || '-')}</b>
                          </div>
                          <div>
                            <label>등록 고객 / 계약</label>
                            <b>고객 ${cCs.length}건 · 계약 ${cCtCount}건</b>
                          </div>
                        </div>
                        <div class="sub-partner-actions">
                          ${btn('파트너 정보', 'partner-detail', 'building', 'sm block', `data-id="${cp.id}"`)}
                          ${isHq ? (cpUser ? btn('어드민 바로가기', 'partner-mode', 'external', 'sm soft', `data-username="${esc(cpUser.username)}" data-org="${esc(cp.name)}" title="새 창에서 [${esc(cp.name)}] 파트너 어드민으로 접속합니다"`) : `<button type="button" class="btn sm danger block" data-action="partner-detail" data-id="${cp.id}" title="연결된 어드민 계정이 없습니다. 클릭하여 계정을 생성하세요." style="display:inline-flex;align-items:center;justify-content:center;padding:5px 8px;font-size:11px;color:#c2410c;background:#fff7ed;border:1px solid #fdba74;border-radius:4px;margin-top:4px">⚠️ 계정 미등록 (등록)</button>`) : ''}
                          ${isHq ? `<button type="button" class="btn sm danger block" data-action="delete-partner" data-id="${cp.orgId || cp.id}" data-name="${esc(cp.name)}" title="[${esc(cp.name)}] 파트너 삭제" style="margin-top:4px">${icon('trash', 'sm')} 삭제</button>` : ''}
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              ` : `
                <div class="sub-partner-empty">
                  <span>${esc(p.name)} 산하에 등록된 직속 2차 파트너가 없습니다. (단독 1차 파트너 운영 중)</span>
                  <div style="margin-top:8px">
                    <button type="button" class="btn sm soft" data-action="new-partner" data-parent-id="${p.orgId}">
                      ${icon('plus', 'sm')} ${esc(p.name)} 산하에 2차 파트너 등록하기
                    </button>
                  </div>
                </div>
              `}
            </div>
          </div>
        `;
      }).join('');

      let orphanHtml = '';
      if (orphanSubPartners.length > 0) {
        orphanHtml = `
          <div class="partner-tree-group" style="border-top:4px solid #f97316">
            <div class="partner-parent-card" style="background:#fffaf5">
              <div class="partner-top">
                <div class="partner-title-wrap">
                  <h3 style="color:#c2410c">⚠️ 상위 파트너 미지정 파트너 (${orphanSubPartners.length}개사)</h3>
                  <p>상위 파트너가 설정되지 않았거나 연결이 끊어진 파트너 목록입니다. [파트너 정보]에서 상위 파트너를 지정해 주세요.</p>
                </div>
              </div>
              <div class="sub-partners-grid" style="margin-top:14px">
                ${orphanSubPartners.map(cp => {
                  const cCs = db.customers.filter(c => c.partner === cp.name);
                  const cCtCount = db.contracts.filter(k => cCs.some(c => c.id === k.cid)).length;
                  const cpUser = (db.users || []).map((u, idx) => normalizeUserRecord(u, idx)).find(u => u.org === cp.name || u.org_id === cp.orgId || (cp.username && u.username === cp.username));
                  return `
                    <div class="sub-partner-card" style="border-left-color:#f97316">
                      <div class="sub-partner-card-top">
                        <div>
                          <div class="sub-partner-card-title">
                            <span>${esc(cp.name)}</span>
                            ${badge('2차 파트너', 'orange')}
                          </div>
                          <p class="sub-partner-card-sub">${esc(cp.id)} · ${esc(cp.type || '인테리어')}</p>
                        </div>
                        ${badge(cp.active !== false ? '정상 운영' : '대기', cp.active !== false ? 'green' : 'orange')}
                      </div>
                      <div class="sub-partner-meta-grid">
                        <div>
                          <label>대표 담당자</label>
                          <b>${esc(cp.person || '-')}</b>
                        </div>
                        <div>
                          <label>대표 연락처</label>
                          <b>${esc(cp.phone || '-')}</b>
                        </div>
                      </div>
                      <div class="sub-partner-stat-row">
                        <span>등록 고객 / 계약</span>
                        <b>고객 ${cCs.length}건 · 계약 ${cCtCount}건</b>
                      </div>
                      <div class="sub-partner-actions">
                        ${btn('파트너 정보 (상위지정)', 'partner-detail', 'building', 'sm block', `data-id="${cp.id}"`)}
                        ${isHq ? (cpUser ? btn('어드민 바로가기', 'partner-mode', 'external', 'sm soft', `data-username="${esc(cpUser.username)}" data-org="${esc(cp.name)}" title="새 창에서 [${esc(cp.name)}] 파트너 어드민으로 접속합니다"`) : `<button type="button" class="btn sm danger block" data-action="partner-detail" data-id="${cp.id}" title="연결된 어드민 계정이 없습니다. 클릭하여 계정을 생성하세요." style="display:inline-flex;align-items:center;justify-content:center;padding:5px 8px;font-size:11px;color:#c2410c;background:#fff7ed;border:1px solid #fdba74;border-radius:4px;margin-top:4px">⚠️ 계정 미등록 (등록)</button>`) : ''}
                        ${isHq ? `<button type="button" class="btn sm danger block" data-action="delete-partner" data-id="${cp.orgId || cp.id}" data-name="${esc(cp.name)}" title="[${esc(cp.name)}] 파트너 삭제" style="margin-top:4px">${icon('trash', 'sm')} 삭제</button>` : ''}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        `;
      }

      partnerContentHtml = groupsHtml + orphanHtml;
    }
  }

  const bannerText = isPartner
    ? `<div><b>${esc(activeU.org)}의 직속 2차 파트너만 관리합니다.</b><br>하위 파트너의 등록 고객 및 계약 성과는 ${esc(activeU.org)} 실적과 자동 연계되며, 파트너 어드민에는 <b>고객관리·상품관리·통계관리</b>가 기본 제공됩니다.</div>`
    : `<div><b>상하위 파트너 계통 네트워크 실시간 연동</b><br>파트너 등록 시 <b>상위 파트너</b>를 지정하면 1차(본사 직속)·2차(산하 직속) 파트너가 계층형 트리로 묶여 한눈에 관리되며, 하위 파트너가 있는 1차 파트너는 본인 어드민에 <b>[파트너관리]</b> 메뉴가 자동으로 활성화됩니다.</div>`;

  return pageHead(pageTitle, pageSub, btn(regBtnText, 'new-partner', 'plus', 'primary'), pageEyebrow) +
    summaryDashboardHtml +
    partnerContentHtml +
    `<div class="banner" style="margin-top:22px">${icon('shield')}${bannerText}</div>`;
}

function getLiveAnalyticsSnapshot() {
  if (db.analytics && db.analytics.summary) {
    return db.analytics;
  }
  const cs = visibleCustomers();
  const visIds = new Set(cs.map(c => c.id));
  const contracts = db.contracts.filter(k => visIds.has(k.cid));
  const chMap = new Map();
  cs.forEach(c => {
    const ch = getCustomerChannel(c);
    if (!chMap.has(ch)) chMap.set(ch, { channel: ch, views: 0, leads: 0, quotes: 0, contracts: 0 });
    const row = chMap.get(ch);
    row.leads += 1;
    if (c.quote > 0) row.quotes += 1;
    if (contracts.some(k => k.cid === c.id)) row.contracts += 1;
  });
  const channels = [...chMap.values()].map(ch => ({
    ...ch,
    conversionRate: ch.views > 0 ? Number(((ch.leads / ch.views) * 100).toFixed(1)) : null,
    sharePct: cs.length ? Math.round((ch.leads / cs.length) * 100) : 0
  })).sort((a, b) => b.leads - a.leads);
  return {
    period: statsPeriod,
    summary: {
      totalViews: (db.landingLinks || []).reduce((s, x) => s + (x.views || 0), 0),
      totalCustomers: cs.length,
      quotedCustomers: cs.filter(c => c.quote > 0).length,
      viewedCustomers: cs.filter(c => c.viewed).length,
      totalContracts: contracts.length,
      paidContracts: contracts.filter(k => k.paid >= k.amount && k.amount > 0).length
    },
    trend: [],
    channels,
    landingLinks: db.landingLinks || [],
    products: db.products.map(p => ({
      id: p.id,
      name: p.name,
      category: p.category,
      views: p.views || 0,
      leads: cs.filter(c => c.product === p.category).length,
      quotes: cs.filter(c => c.product === p.category && c.quote > 0).length,
      contracts: contracts.filter(k => cs.some(c => c.id === k.cid && c.product === p.category)).length,
      conversionRate: p.views > 0 ? Number(((cs.filter(c => c.product === p.category).length / p.views) * 100).toFixed(1)) : 0
    })),
    devices: [],
    recentEvents: []
  };
}

function chartSVG(trend = []) {
  const rows = Array.isArray(trend) && trend.length
    ? trend
    : [{ label: '-', views: 0, leads: 0 }, { label: '-', views: 0, leads: 0 }];
  const values = rows.map(r => Number(r.views) || 0);
  const max = Math.max(...values, 4) * 1.2;
  const dx = rows.length > 1 ? 540 / (rows.length - 1) : 540;
  const points = rows.map((r, i) => [45 + i * dx, 190 - (Number(r.views) || 0) / max * 165]);
  const path = points.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const lastX = points[points.length - 1][0].toFixed(1);
  const labelStep = rows.length > 9 ? 2 : 1;
  return `<svg class="chart" viewBox="0 0 620 230" role="img" aria-label="기간별 랜딩페이지 방문 추이"><defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5484ec" stop-opacity=".18"/><stop offset="1" stop-color="#5484ec" stop-opacity="0"/></linearGradient></defs>${[30, 70, 110, 150, 190].map((y, i) => `<line x1="45" x2="585" y1="${y}" y2="${y}" stroke="#edf1f7"/><text x="8" y="${y + 4}">${Math.round(max * (4 - i) / 4)}</text>`).join('')}<path d="${path}L${lastX} 190L45 190Z" fill="url(#fade)"/><path d="${path}" fill="none" stroke="#5484ec" stroke-width="2.5" stroke-linejoin="round"/>${points.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.5" fill="white" stroke="#5484ec" stroke-width="2"><title>${esc(rows[i].label)}: 방문 ${rows[i].views}회 / 접수 ${rows[i].leads}건</title></circle>${i % labelStep === 0 || i === rows.length - 1 ? `<text x="${p[0].toFixed(1)}" y="215" text-anchor="middle">${esc(rows[i].label)}</text>` : ''}`).join('')}</svg>`;
}

function statsPage(){
  const an = getLiveAnalyticsSnapshot();
  const sum = an.summary || {};
  const channels = an.channels || [];
  const links = an.landingLinks || [];
  const prodPerf = an.products || [];
  const devices = an.devices || [];
  const events = an.recentEvents || [];
  const barColors = ['#4c7ce5', '#ff7a2f', '#7c5ce6', '#f2b705', '#159c72', '#64748b'];
  const convFlow = [
    ['고객 등록', sum.totalCustomers || 0],
    ['견적 발행', sum.quotedCustomers || 0],
    ['견적 열람', sum.viewedCustomers || 0],
    ['계약 등록', sum.totalContracts || 0],
    ['수납 완료', sum.paidContracts || 0]
  ];
  const flowBase = Math.max(1, sum.totalCustomers || 1);

  return pageHead('통계관리', '복제 랜딩링크와 광고채널별 유입부터 견적·계약 전환까지 실시간 데이터를 분석하세요.', `<select class="select" id="stats-period" aria-label="통계 기간"><option value="all" ${statsPeriod === 'all' ? 'selected' : ''}>전체 누적</option><option value="30" ${statsPeriod === '30' ? 'selected' : ''}>최근 30일</option><option value="7" ${statsPeriod === '7' ? 'selected' : ''}>최근 7일</option><option value="1" ${statsPeriod === '1' ? 'selected' : ''}>오늘</option></select>`, 'ANALYTICS & INSIGHTS') +
    `<div class="metrics">${metric('랜딩 방문 수', num(sum.totalViews || 0), '회', '실제 page_view 이벤트 기준', 'chart')}${metric('상담 접수 고객', num(sum.totalCustomers || 0), '건', '선택 기간 신규 유입 기준', 'users', 'purple')}${metric('견적 발행 고객', num(sum.quotedCustomers || 0), '명', '모바일 견적서 발행 기준', 'file', 'orange')}${metric('계약 체결', num(sum.totalContracts || 0), '건', '렌탈·일시불 계약 누적', 'contract', 'green')}</div>` +
    `<div class="two-col">
      <section class="panel"><div class="panel-head"><div><h3>랜딩페이지 방문 추이</h3><p>실제 접속 이벤트 기준 일별·시간별 추이</p></div><div class="legend"><span><i></i>방문 수</span></div></div><div class="panel-pad">${chartSVG(an.trend)}</div></section>
      <section class="panel"><div class="panel-head"><div><h3>광고채널별 고객 유입 비중</h3><p>방문·상담 접수 실시간 집계</p></div>${badge('실시간 집계', 'green')}</div><div class="panel-pad">${channels.length ? channels.map((ch, idx) => `<div class="bar-row"><span title="${esc(ch.channel)}">${esc(ch.channel)}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.max(4, ch.sharePct)}%;background:${barColors[idx % barColors.length]}"></div></div><b>${ch.leads}건 (${ch.sharePct}%)</b></div>`).join('') : '<div class="empty">집계된 유입 채널 데이터가 없습니다.</div>'}<div class="panel-caption">상품관리에서 채널별 복제 링크를 만들어 배포하면 채널이 자동 구분됩니다.</div></div></section>
    </div>` +
    `<section class="panel" style="margin-top:20px">
      <div class="panel-head"><div><h3>복제 광고링크(캠페인)별 전환 성과</h3><p>선택 기간 조회 대비 접수 기준으로 광고 링크별 방문·상담·계약 성과를 비교하세요.</p></div>${btn('링크 관리로 이동', 'go-products-links', 'link', 'sm soft')}</div>
      <div class="table-wrap">
        <table class="mobile-card-table">
          <thead><tr><th>광고채널</th><th>캠페인 / 복제 링크명</th><th>상품 · 귀속</th><th>방문 수</th><th>상담 접수</th><th>견적 발행</th><th>계약 체결</th><th>상담 전환율</th><th>관리</th></tr></thead>
          <tbody>${links.length ? links.map(ll => {
            const hasViews = Number(ll.views) > 0 && ll.conversionRate !== null && ll.conversionRate !== undefined;
            const rateLabel = hasViews ? Number(ll.conversionRate).toFixed(1) + '%' : '—';
            const rateTone = hasViews && Number(ll.conversionRate) > 0 ? 'green' : 'gray';
            return `<tr>
            <td data-label="광고채널"><span class="ch-pill ${channelTone(ll.channel)}">${esc(ll.channel)}</span></td>
            <td class="card-primary"><b>${esc(ll.name)}</b><small style="color:#64748b">?ch=${esc(ll.code)}</small></td>
            <td data-label="상품 · 귀속">${esc(ll.productCategory)} · ${esc(ll.partnerName)}</td>
            <td data-label="방문 수">${num(ll.views)}회</td>
            <td data-label="상담 접수"><b>${num(ll.leads)}건</b></td>
            <td data-label="견적 발행">${num(ll.quotes)}건</td>
            <td data-label="계약 체결">${num(ll.contracts)}건</td>
            <td data-label="상담 전환율">${badge(rateLabel, rateTone)}</td>
            <td class="card-actions"><div class="actions"><button type="button" class="btn sm soft" data-action="jump-link-customers" data-id="${ll.id}">${icon('users')}유입 고객</button></div></td>
          </tr>`;
          }).join('') : '<tr><td colspan="9"><div class="empty">등록된 복제 광고링크가 없습니다. [상품관리]에서 링크를 복제해 주세요.</div></td></tr>'}</tbody>
        </table>
      </div>
    </section>` +
    `<div class="two-col" style="margin-top:20px">
      <section class="panel"><div class="panel-head"><div><h3>기기별 유입 비중 (모바일 / PC)</h3><p>실제 page_view 접속 환경 기준</p></div>${badge('실시간 집계', 'green')}</div><div class="panel-pad">${devices.length ? devices.map((dv, idx) => `<div class="bar-row"><span title="${esc(dv.device)}">${esc(dv.device)}</span><div class="bar-track"><div class="bar-fill" style="width:${Math.max(4, dv.sharePct)}%;background:${dv.device === '모바일' ? '#4c7ce5' : (dv.device === 'PC' ? '#7c5ce6' : '#94a3b8')}"></div></div><b>${num(dv.views)}회 (${dv.sharePct}%)</b></div>`).join('') : '<div class="empty">아직 수집된 기기 유입 데이터가 없습니다.</div>'}<div class="panel-caption">업데이트 이전 과거 방문 로그는 기존(미분류)으로 표시됩니다.</div></div></section>
      <section class="panel"><div class="panel-head"><h3>고객 전환 흐름</h3><span class="pill-note">실운영 DB 기준 · 공사건 단위</span></div><div class="panel-pad"><div class="progress-list">${convFlow.map(([t, n]) => `<div><span>${t}</span><b>${n}건</b><i class="on" style="opacity:${Math.min(1, 0.25 + n / flowBase * 0.75).toFixed(2)}"></i></div>`).join('')}</div></div></section>
    </div>` +
    `<section class="panel" style="margin-top:20px"><div class="panel-head"><div><h3>상품페이지별 성과</h3><p>상품군별 방문·상담·견적·계약 전환 분석</p></div></div><div class="table-wrap"><table><thead><tr><th>상품페이지</th><th>방문 수</th><th>상담 신청</th><th>견적 발행</th><th>계약</th><th>상담 전환율</th></tr></thead><tbody>${prodPerf.map(p => `<tr><td><b>${esc(p.name)}</b></td><td>${num(p.views)}</td><td>${num(p.leads)}건</td><td>${num(p.quotes)}건</td><td>${num(p.contracts)}건</td><td>${p.conversionRate}%</td></tr>`).join('')}</tbody></table></div></section>` +
    `<section class="panel" style="margin-top:20px"><div class="panel-head"><div><h3>최근 접속 및 유입 이벤트 기록</h3><p>실제 landing_events 테이블 최근 20건 기준</p></div>${badge('IP 마스킹', 'gray')}</div><div class="table-wrap"><table><thead><tr><th>발생 시각</th><th>상품페이지</th><th>유입 채널 · 캠페인</th><th>접속 IP</th><th>기기</th><th>이벤트</th></tr></thead><tbody>${events.length ? events.map(ev => `<tr><td>${esc(String(ev.createdAt || '').slice(5, 16).replace('T', ' '))}</td><td>${esc(ev.productName)}</td><td><span class="ch-pill ${channelTone(ev.channel)}">${esc(ev.channel)}</span>${ev.campaignName ? ` <small style="color:#64748b">${esc(ev.campaignName)}</small>` : ''}</td><td>${esc(ev.ipMasked)}</td><td>${badge(ev.device || '미분류(웹)', ev.device === '모바일' ? 'blue' : (ev.device === 'PC' ? 'purple' : 'gray'))}</td><td>${badge(ev.eventLabel, ev.eventType === 'consultation_request' ? 'green' : 'gray')}</td></tr>`).join('') : '<tr><td colspan="6"><div class="empty">아직 수집된 이벤트 로그가 없습니다.</div></td></tr>'}</tbody></table></div></section>`;
}
function renderUsersSettingsPanel() {
  const activeU = getActiveUser();
  const rowsHtml = (db.users || []).map((rawU, idx) => {
    const u = normalizeUserRecord(rawU, idx);
    const uMenus = getUserAllowedMenuKeys(u);
    const isCurrent = u.username === activeU.username;
    const isAdminLocked = u.username === 'admin';
    const roleColor = u.role === 'hq_admin' ? 'purple' : (u.role === 'partner' ? 'orange' : '');
    const visibleMenuKeys = ALL_MENU_KEYS.filter(k => k !== 'settings');
    const chipsHtml = visibleMenuKeys.map(mKey => {
      const on = uMenus.includes(mKey);
      const meta = MENU_META[mKey];
      return `<button type="button" class="menu-perm-chip ${on ? 'on' : ''}" data-action="toggle-user-menu" data-id="${u.id}" data-username="${esc(u.username)}" data-menu="${mKey}" aria-pressed="${on}" title="${meta.label} 메뉴 ${on ? '숨기기' : '표시 허용'}">${icon(on ? 'check' : meta.icon)}${esc(meta.label)}</button>`;
    }).join('');

    const isPartner = u.role === 'partner';
    const np = parseNotifyPrefsClient(u.notify_prefs, u.role);
    const hasPhone = String(u.phone || '').replace(/\D/g, '').length >= 10;
    const activeNotifyCount =
      (np.newCustomer.sms ? 1 : 0) +
      (np.newCustomer.kakao ? 1 : 0) +
      (np.newQuote.sms ? 1 : 0) +
      (np.newQuote.kakao ? 1 : 0) +
      (np.roughQuoteRequest.discord ? 1 : 0) +
      (np.roughQuoteRequest.sms ? 1 : 0) +
      (np.finalQuoteRequest.discord ? 1 : 0) +
      (np.finalQuoteRequest.sms ? 1 : 0);
    const renderToggle = (ev, ch, chLabel) => {
      const on = Boolean(np[ev]?.[ch]);
      const chClass = ch === 'kakao' ? 'is-kakao' : (ch === 'discord' ? 'is-discord' : '');
      return `<button type="button" class="notify-toggle-btn ${on ? 'is-on' : ''} ${chClass}" data-action="toggle-user-notify" data-id="${u.id}" data-username="${esc(u.username)}" data-event="${ev}" data-channel="${ch}" aria-pressed="${on}" title="${chLabel} 알림 ${on ? '해제하기' : '켜기'}"><span>${chLabel}</span><span class="state-pill">${on ? 'ON' : 'OFF'}</span></button>`;
    };
    const notifyHtml = isPartner
      ? `<div class="menu-perm-wrap"><span class="badge gray">파트너 제외</span><small style="color:var(--muted)">본사 사용자만 수신</small></div>`
      : `<div class="menu-perm-wrap">
          <div class="notify-pref-grid">
            <div class="notify-pref-row">
              <span class="notify-pref-label">신규고객</span>
              ${renderToggle('newCustomer', 'sms', '문자')}
              ${renderToggle('newCustomer', 'kakao', '카톡')}
            </div>
            <div class="notify-pref-row">
              <span class="notify-pref-label">견적생성</span>
              ${renderToggle('newQuote', 'sms', '문자')}
              ${renderToggle('newQuote', 'kakao', '카톡')}
            </div>
            <div class="notify-pref-row">
              <span class="notify-pref-label">가견적 요청</span>
              ${renderToggle('roughQuoteRequest', 'discord', '디스코드')}
              ${renderToggle('roughQuoteRequest', 'sms', '문자')}
            </div>
            <div class="notify-pref-row">
              <span class="notify-pref-label">최종견적 요청</span>
              ${renderToggle('finalQuoteRequest', 'discord', '디스코드')}
              ${renderToggle('finalQuoteRequest', 'sms', '문자')}
            </div>
          </div>
          <div class="menu-perm-meta">
            <span>수신 <b>${activeNotifyCount}</b> / 8개 ${activeNotifyCount ? '활성' : '(전체 해제)'}</span>
            <button type="button" class="menu-mini-link" data-action="test-user-notify" data-id="${u.id}" data-username="${esc(u.username)}" title="등록된 연락처로 테스트 알림 발송">테스트 발송</button>
          </div>
          ${!hasPhone ? '<div class="menu-perm-meta"><span style="color:#dc2626">연락처 미등록 (문자·카톡 수신 불가)</span></div>' : ''}
        </div>`;

    return `<tr>
      <td class="card-primary">
        <div class="user-ident">
          <div class="avatar">${esc((u.name || '관리').slice(-2))}</div>
          <div>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <b>${esc(u.name)}</b>
              <span class="row-code">@${esc(u.username)}</span>
              ${isCurrent ? badge('현재 화면', 'green') : ''}
            </div>
            <small>${esc(u.email || u.phone || '연락처 미등록')}</small>
          </div>
        </div>
      </td>
      <td data-label="소속 · 역할">
        <div style="display:flex;flex-direction:column;gap:4px;align-items:flex-start">
          <b>${esc(u.org)}</b>
          ${badge(u.role_label, roleColor)}
        </div>
      </td>
      <td data-label="볼 수 있는 메뉴">
        <div class="menu-perm-wrap">
          <div class="menu-perm-chips">${chipsHtml}</div>
          <div class="menu-perm-meta">
            <span>표시 메뉴 <b>${uMenus.filter(k => k !== 'settings').length}</b> / ${visibleMenuKeys.length}개</span>
            <span style="display:inline-flex;gap:8px">
              <button type="button" class="menu-mini-link" data-action="user-menus-all" data-id="${u.id}" data-username="${esc(u.username)}">전체 선택</button>
              <button type="button" class="menu-mini-link" data-action="user-menus-default" data-id="${u.id}" data-username="${esc(u.username)}">역할 기본값</button>
            </span>
          </div>
        </div>
      </td>
      <td data-label="알림 수신 (문자·카톡)">${notifyHtml}</td>
      <td class="card-actions">
        <div class="actions">
          ${btn('메뉴·정보 편집', 'edit-user', 'edit', 'sm', `data-id="${u.id}" data-username="${esc(u.username)}"`)}
          ${isCurrent
            ? `<button type="button" class="btn sm soft" disabled>${icon('check')}적용 중</button>`
            : btn('화면 전환', 'switch-user-view', 'eye', 'sm soft', `data-username="${esc(u.username)}"`)}
        </div>
      </td>
    </tr>`;
  }).join('');

  return `<div class="panel-head">
      <div>
        <h3>사용자 관리 및 메뉴 권한</h3>
        <p>사용자별 메뉴 접근 권한(설정 접근 포함)과 신규고객·견적생성 문자/카톡 알림 수신 여부를 설정합니다.</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        ${btn('문자·카톡 연동 설정', 'open-messaging-config', 'send', 'sm soft')}
        ${btn('사용자 추가', 'new-user', 'plus', 'sm primary')}
      </div>
    </div>
    <div class="user-perm-banner">
      ${icon('shield')}
      <div>
        <b>사용자별 표시 메뉴 실시간 제어</b> — 메뉴 칩을 클릭하면 해당 사용자의 허용 메뉴가 즉시 DB에 저장됩니다. <b>[화면 전환]</b> 또는 우측 상단 사용자 선택창으로 전환해 실제 보이는 메뉴를 바로 확인할 수 있습니다. (최소 1개 메뉴 필수 · 대표 최고관리자 <code>admin</code>의 <b>설정</b> 메뉴는 잠금 보호)
      </div>
    </div>
    <div class="table-wrap">
      <table class="mobile-card-table user-perm-table">
        <thead>
          <tr>
            <th>사용자</th>
            <th>소속 · 역할</th>
            <th>볼 수 있는 메뉴 선택 (클릭하여 즉시 반영)</th>
            <th>알림 수신 (신규고객 · 견적)</th>
            <th>관리</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>`;
}

async function saveUserMenusQuick(userId, nextMenus, customMsg = '', targetUsername = '') {
  const idx = targetUsername
    ? db.users.findIndex(x => x.username === targetUsername)
    : db.users.findIndex(x => Number(x.id) === Number(userId));
  if (idx === -1) return;
  const u = normalizeUserRecord(db.users[idx], idx);
  if (u.username === 'admin' && !nextMenus.includes('settings')) {
    toast('최고관리자(admin) 계정의 [설정] 메뉴는 시스템 잠금 방지를 위해 해제할 수 없습니다.');
    return;
  }
  const ordered = ALL_MENU_KEYS.filter(k => nextMenus.includes(k));
  if (!ordered.length) {
    toast('사용자가 볼 수 있는 메뉴를 최소 1개 이상 선택해 주세요.');
    return;
  }

  db.users[idx] = { ...u, allowed_menus: ordered };
  const rIdx = userRoster.findIndex(x => x.username === u.username || Number(x.id) === Number(u.id));
  if (rIdx !== -1) userRoster[rIdx] = { ...userRoster[rIdx], allowed_menus: ordered };
  save();
  render();

  try {
    const res = await apiFetch('/api/auth/users/' + u.id + '/menus', {
      method: 'PATCH',
      body: { username: u.username, allowed_menus: ordered }
    });
    const resData = await res.json();
    if (!res.ok) {
      toast(resData.error || '메뉴 권한 저장에 실패했습니다.');
      await syncFromServer();
      return;
    }
    if (resData.user) {
      const updated = normalizeUserRecord(resData.user, idx);
      db.users[idx] = updated;
      if (rIdx !== -1) userRoster[rIdx] = updated;
      else userRoster.push(updated);
      save();
      render();
    }
    toast(customMsg || (u.name + '님의 표시 메뉴가 저장되었습니다. (' + ordered.length + '개 메뉴)'));
  } catch {
    toast(customMsg || (u.name + '님의 표시 메뉴가 반영되었습니다.'));
  }
}

async function saveUserNotifyPrefsQuick(userId, nextPrefs, customMsg = '', targetUsername = '') {
  const idx = targetUsername
    ? db.users.findIndex(x => x.username === targetUsername)
    : db.users.findIndex(x => Number(x.id) === Number(userId));
  if (idx === -1) return;
  const u = normalizeUserRecord(db.users[idx], idx);
  if (u.role === 'partner') {
    toast('파트너 계정은 관리자 알림 수신 대상에서 제외됩니다.');
    return;
  }
  const hasAnyOn = Boolean(
    nextPrefs?.newCustomer?.sms ||
    nextPrefs?.newCustomer?.kakao ||
    nextPrefs?.newQuote?.sms ||
    nextPrefs?.newQuote?.kakao ||
    nextPrefs?.roughQuoteRequest?.sms ||
    nextPrefs?.finalQuoteRequest?.sms
  );
  if (hasAnyOn && String(u.phone || '').replace(/\D/g, '').length < 10) {
    toast(`${u.name}님의 연락처(휴대폰 번호)를 먼저 등록해 주세요.`);
    return;
  }

  const normalized = parseNotifyPrefsClient(nextPrefs, u.role);
  db.users[idx] = { ...u, notify_prefs: normalized };
  const rIdx = userRoster.findIndex(x => x.username === u.username || Number(x.id) === Number(u.id));
  if (rIdx !== -1) userRoster[rIdx] = { ...userRoster[rIdx], notify_prefs: normalized };
  save();
  render();

  try {
    const res = await apiFetch('/api/auth/users/' + u.id, {
      method: 'PATCH',
      body: { username: u.username, notify_prefs: normalized }
    });
    const resData = await res.json();
    if (!res.ok) {
      toast(resData.error || '알림 설정 저장에 실패했습니다.');
      await syncFromServer();
      return;
    }
    if (resData.user) {
      const updated = normalizeUserRecord(resData.user, idx);
      db.users[idx] = updated;
      if (rIdx !== -1) userRoster[rIdx] = updated;
      else userRoster.push(updated);
      save();
      render();
    }
    toast(customMsg || `${u.name}님의 문자·카톡 알림 설정이 저장되었습니다.`);
  } catch {
    toast(customMsg || `${u.name}님의 알림 설정이 반영되었습니다.`);
  }
}

function syncDialogMenuCards() {
  const form = $('#user-perm-form');
  if (!form) return;
  const inputs = $$('input[name="allowed_menu"][type="checkbox"]', form);
  let checkedCount = 0;
  inputs.forEach(inp => {
    const card = inp.closest('.menu-check-card');
    if (card) card.classList.toggle('is-checked', inp.checked);
    if (inp.checked) checkedCount++;
  });
  const countEl = $('#dlg-menu-count', form);
  if (countEl) countEl.textContent = checkedCount + ' / ' + ALL_MENU_KEYS.length + '개 선택됨';
}

function openUserDialog(userId = null, targetUsername = '') {
  const existingIdx = targetUsername
    ? db.users.findIndex(x => x.username === targetUsername)
    : (userId !== null ? db.users.findIndex(x => Number(x.id) === Number(userId)) : -1);
  const u = existingIdx !== -1 ? normalizeUserRecord(db.users[existingIdx], existingIdx) : null;
  const isEdit = Boolean(u);
  const initRole = u ? u.role : 'consultant';
  const initOrg = u ? u.org : '라이프앤조이';
  const selectedMenus = u ? getUserAllowedMenuKeys(u) : getDefaultMenusByRole(initRole);
  const isAdminLocked = Boolean(u && u.username === 'admin');

  const orgOptions = ['라이프앤조이', ...db.partners.map(p => p.name)];
  if (initOrg && !orgOptions.includes(initOrg)) orgOptions.push(initOrg);

  const roleChoices = [
    ['consultant', '관리자'],
    ['estimator', '견적 담당자'],
    ['hq_admin', '최고관리자'],
    ['accountant', '회계·정산'],
    ['partner', '파트너 관리자']
  ];

  const menuCardsHtml = ALL_MENU_KEYS.map(mKey => {
    const meta = MENU_META[mKey];
    const checked = selectedMenus.includes(mKey);
    const locked = isAdminLocked && mKey === 'settings';
    return `<label class="menu-check-card ${checked ? 'is-checked' : ''} ${locked ? 'is-locked' : ''}">
      <input type="checkbox" name="allowed_menu" value="${mKey}" ${checked ? 'checked' : ''} ${locked ? 'disabled data-locked="1"' : ''}>
      ${locked ? '<input type="hidden" name="allowed_menu" value="settings">' : ''}
      <div>
        <b>${meta.label}${locked ? ' <span class="badge gray" style="margin-left:4px">필수</span>' : ''}</b>
        <small>${esc(meta.desc)}</small>
      </div>
    </label>`;
  }).join('');

  const body = `<form id="user-perm-form" data-submit="${isEdit ? 'edit-user' : 'user'}" ${isEdit ? `data-id="${u.id}" data-mode="edit"` : 'data-mode="create"'}>
    <div class="dialog-body">
      <div class="field-grid">
        ${field('이름', 'name', u?.name || '', 'text', true)}
        <div class="field">
          <label for="username">로그인 아이디 <span>*</span></label>
          <input class="input" id="username" name="username" type="text" value="${esc(u?.username || '')}" ${isEdit ? 'readonly style="background:#f5f7fb;color:#68778d"' : 'required placeholder="영문 아이디 (예: minsu)"'}>
        </div>
        ${field('연락처', 'phone', u?.phone || '', 'tel')}
        ${field('이메일', 'email', u?.email || '', 'email')}
        ${selectField('소속 조직', 'org', orgOptions, initOrg)}
        <div class="field">
          <label for="user-role-select">업무 역할</label>
          <select class="input" id="user-role-select" name="role">
            ${roleChoices.map(([val, lbl]) => `<option value="${val}" ${initRole === val ? 'selected' : ''}>${lbl}</option>`).join('')}
          </select>
        </div>
      </div>
      ${isEdit ? field('새 비밀번호 (변경 시에만 4자리 이상 입력)', 'password', '', 'password') : field('초기 비밀번호 (미입력 시 user123!)', 'password', '', 'password')}
      <div class="divider"></div>
      <div class="field" style="margin-bottom:0">
        <div class="menu-select-head">
          <div>
            <label style="margin:0;font-size:13px">사용자별 볼 수 있는 메뉴 선택 <span>*</span></label>
            <p class="field-hint" style="margin:2px 0 0">선택한 메뉴만 해당 사용자의 좌측 메뉴바와 모바일 하단 탭에 표시됩니다.</p>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <span class="badge" id="dlg-menu-count">${selectedMenus.length} / ${ALL_MENU_KEYS.length}개 선택됨</span>
            <button type="button" class="btn sm" data-action="dlg-menu-all">전체 선택</button>
            <button type="button" class="btn sm" data-action="dlg-menu-role-default">역할 기본값 적용</button>
          </div>
        </div>
        <div class="menu-select-grid">${menuCardsHtml}</div>
      </div>
      <div class="divider"></div>
      <div class="field" style="margin-bottom:0">
        <div class="menu-select-head">
          <div>
            <label style="margin:0;font-size:13px">문자 · 카톡 · 디스코드 알림 수신 설정 (파트너 제외)</label>
            <p class="field-hint" style="margin:2px 0 0">신규 고객 접수, 견적 생성, 가견적/최종견적 요청 상태 변경 시 알림을 발송합니다. (파트너 역할은 수신 제외)</p>
          </div>
        </div>
        ${(() => {
          const np = parseNotifyPrefsClient(u?.notify_prefs, initRole);
          const items = [
            ['notify_newCustomer_sms', '신규고객 접수 · 문자', '고객정보 포함 문자(LMS) 발송', np.newCustomer.sms],
            ['notify_newCustomer_kakao', '신규고객 접수 · 카톡', '카카오 알림톡 발송 (추후 템플릿 연동)', np.newCustomer.kakao],
            ['notify_newQuote_sms', '견적 생성 · 문자', '고객정보·금액 포함 문자(LMS) 발송', np.newQuote.sms],
            ['notify_newQuote_kakao', '견적 생성 · 카톡', '카카오 알림톡 발송 (추후 템플릿 연동)', np.newQuote.kakao],
            ['notify_roughQuoteRequest_discord', '가견적 요청 · 디스코드', '상태 변경 시 디스코드 채널 알림', np.roughQuoteRequest.discord],
            ['notify_roughQuoteRequest_sms', '가견적 요청 · 문자', '상태 변경 시 문자(LMS) 발송', np.roughQuoteRequest.sms],
            ['notify_finalQuoteRequest_discord', '최종견적 요청 · 디스코드', '상태 변경 시 디스코드 채널 알림', np.finalQuoteRequest.discord],
            ['notify_finalQuoteRequest_sms', '최종견적 요청 · 문자', '상태 변경 시 문자(LMS) 발송', np.finalQuoteRequest.sms]
          ];
          return `<div class="menu-select-grid">${items.map(([name, title, desc, checked]) => `
            <label class="menu-check-card ${checked ? 'is-checked' : ''}">
              <input type="checkbox" name="${name}" value="1" ${checked ? 'checked' : ''} ${initRole === 'partner' ? 'disabled' : ''}>
              <div><b>${title}</b><small>${desc}</small></div>
            </label>`).join('')}</div>`;
        })()}
      </div>
    </div>
    <div class="dialog-footer">
      ${btn('취소', 'close')}
      <button type="submit" class="btn primary">${isEdit ? '변경사항 및 메뉴 권한 저장' : '사용자 등록하기'}</button>
    </div>
  </form>`;

  openDialog(
    isEdit ? `${esc(u.name)} 사용자 정보 · 메뉴 권한 설정` : '새 사용자 등록 및 메뉴 권한 설정',
    body,
    '',
    '',
    isEdit ? `@${esc(u.username)} · ${esc(u.org)}` : '사용자 계정 정보와 허용할 메뉴를 선택해 주세요.',
    false,
    'user-perm-dialog'
  );
}

function renderStagesSettingsPanel() {
  const list = getStages();
  const colorLabelMap = Object.fromEntries(BADGE_COLOR_OPTIONS.map(([k, lbl]) => [k, lbl]));
  const rowsHtml = list.map((st, idx) => {
    const usedCnt = (db.customers || []).filter(c => c.status === st.name).length;
    return `<div class="settings-row">
      <div class="status-order-btns">
        <button type="button" class="status-order-btn" data-action="move-stage" data-id="${st.id}" data-dir="up" ${idx === 0 ? 'disabled' : ''} title="위로 이동">▲</button>
        <button type="button" class="status-order-btn" data-action="move-stage" data-id="${st.id}" data-dir="down" ${idx === list.length - 1 ? 'disabled' : ''} title="아래로 이동">▼</button>
      </div>
      <div class="avatar" style="width:28px;height:28px">${String(idx + 1).padStart(2, '0')}</div>
      <div class="grow">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <b>${esc(st.name)}</b>
          ${badge(st.name, st.color === 'blue' ? '' : st.color)}
        </div>
        <small>배지 색상: ${esc(colorLabelMap[st.color] || '파랑')} · 현재 적용된 고객 <b>${usedCnt}</b>건</small>
      </div>
      <div class="actions">
        ${btn('수정', 'edit-stage', 'edit', 'sm', `data-id="${st.id}"`)}
        ${btn('삭제', 'delete-stage', 'trash', 'sm', `data-id="${st.id}"`)}
      </div>
    </div>`;
  }).join('');

  return `<div class="panel-head">
      <div>
        <h3>진행구분 상태값 관리</h3>
        <p>고객관리 및 고객 상세에서 사용하는 진행구분 상태값을 직접 추가·수정·순서 변경·삭제할 수 있습니다.</p>
      </div>
      ${btn('진행구분 추가', 'new-stage', 'plus', 'sm primary')}
    </div>
    <div class="panel-pad">
      <div class="notice-text" style="margin-bottom:14px">진행구분 이름을 수정하면 기존 고객에 지정된 동일 진행구분도 함께 변경됩니다. 최소 1개의 진행구분은 유지됩니다.</div>
      ${rowsHtml}
    </div>`;
}

function openStageDialog(stageId = null) {
  const list = getStages();
  const st = stageId !== null ? list.find(x => String(x.id) === String(stageId)) : null;
  const isEdit = Boolean(st);
  const curColor = st?.color || 'blue';
  const colorPickerHtml = `<div class="field">
    <label>배지 색상 선택</label>
    <div class="badge-color-options" id="stage-color-picker">
      ${BADGE_COLOR_OPTIONS.map(([val, lbl, hex]) => `
        <label class="badge-color-opt ${curColor === val ? 'is-selected' : ''}">
          <input type="radio" name="color" value="${val}" ${curColor === val ? 'checked' : ''}>
          <span class="color-dot" style="background:${hex};width:10px;height:10px"></span>
          <span>${lbl}</span>
        </label>
      `).join('')}
    </div>
  </div>`;

  formDialog(
    isEdit ? '진행구분 상태값 수정' : '진행구분 상태값 추가',
    `${field('진행구분명', 'name', st?.name || '', 'text', true)}
     ${colorPickerHtml}
     <div class="notice-text">${isEdit ? '진행구분명을 변경하면 해당 진행구분을 사용 중인 고객 건의 진행구분도 자동 업데이트됩니다.' : '새 진행구분은 고객관리 필터 및 고객 상세의 진행구분 변경 목록에 즉시 반영됩니다.'}</div>`,
    'stage',
    '고객관리 > 진행구분 설정',
    isEdit ? `data-id="${st.id}"` : ''
  );
}

function renderContractStatusesSettingsPanel() {
  const list = getContractStatuses();
  const colorLabelMap = Object.fromEntries(BADGE_COLOR_OPTIONS.map(([k, lbl]) => [k, lbl]));
  const rowsHtml = list.map((st, idx) => {
    const usedCnt = (db.contracts || []).filter(k => k.status === st.name).length;
    return `<div class="settings-row">
      <div class="status-order-btns">
        <button type="button" class="status-order-btn" data-action="move-contract-status" data-id="${st.id}" data-dir="up" ${idx === 0 ? 'disabled' : ''} title="위로 이동">▲</button>
        <button type="button" class="status-order-btn" data-action="move-contract-status" data-id="${st.id}" data-dir="down" ${idx === list.length - 1 ? 'disabled' : ''} title="아래로 이동">▼</button>
      </div>
      <div class="avatar" style="width:28px;height:28px">${String(idx + 1).padStart(2, '0')}</div>
      <div class="grow">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <b>${esc(st.name)}</b>
          ${badge(st.name, st.color === 'blue' ? '' : st.color)}
        </div>
        <small>배지 색상: ${esc(colorLabelMap[st.color] || '파랑')} · 현재 적용된 계약 <b>${usedCnt}</b>건</small>
      </div>
      <div class="actions">
        ${btn('수정', 'edit-contract-status', 'edit', 'sm', `data-id="${st.id}"`)}
        ${btn('삭제', 'delete-contract-status', 'trash', 'sm', `data-id="${st.id}"`)}
      </div>
    </div>`;
  }).join('');

  return `<div class="panel-head">
      <div>
        <h3>계약·수납 상태값 관리</h3>
        <p>계약관리 및 계약 상세에서 사용하는 계약·수납 상태값을 직접 추가·수정·순서 변경·삭제할 수 있습니다.</p>
      </div>
      ${btn('상태값 추가', 'new-contract-status', 'plus', 'sm primary')}
    </div>
    <div class="panel-pad">
      <div class="notice-text" style="margin-bottom:14px">상태 이름을 수정하면 기존 계약 대장에 지정된 동일 상태값도 함께 변경됩니다. 최소 1개의 상태값은 유지됩니다.</div>
      ${rowsHtml}
    </div>`;
}

function openContractStatusDialog(statusId = null) {
  const list = getContractStatuses();
  const st = statusId !== null ? list.find(x => String(x.id) === String(statusId)) : null;
  const isEdit = Boolean(st);
  const curColor = st?.color || 'blue';
  const colorPickerHtml = `<div class="field">
    <label>배지 색상 선택</label>
    <div class="badge-color-options" id="contract-status-color-picker">
      ${BADGE_COLOR_OPTIONS.map(([val, lbl, hex]) => `
        <label class="badge-color-opt ${curColor === val ? 'is-selected' : ''}">
          <input type="radio" name="color" value="${val}" ${curColor === val ? 'checked' : ''}>
          <span class="color-dot" style="background:${hex};width:10px;height:10px"></span>
          <span>${lbl}</span>
        </label>
      `).join('')}
    </div>
  </div>`;

  formDialog(
    isEdit ? '계약·수납 상태값 수정' : '계약·수납 상태값 추가',
    `${field('상태명', 'name', st?.name || '', 'text', true)}
     ${colorPickerHtml}
     <div class="notice-text">${isEdit ? '상태명을 변경하면 해당 상태를 사용 중인 계약 건의 상태명도 자동 업데이트됩니다.' : '새 상태값은 계약 등록 및 계약 상세의 상태 변경 목록에 즉시 반영됩니다.'}</div>`,
    'contract-status',
    '계약관리 > 계약·수납 상태 설정',
    isEdit ? `data-id="${st.id}"` : ''
  );
}

function renderFormsSettingsPanel() {
  const formsList = (db.forms || []).filter(f => f.name.includes('렌탈') || f.id === 'rental_privacy');
  if (!formsList.length && db.forms.length) {
    formsList.push(db.forms[0]);
  }
  return `
    <div class="panel-head">
      <div>
        <h3>양식 및 동의서 관리</h3>
        <p>렌탈 신청 고객의 정보와 서명을 합성하기 위한 PDF 기반 필드 매핑 및 전자 서식 관리</p>
      </div>
      <div style="display:flex;align-items:center;gap:8px">
        ${badge('렌탈 동의서 표준', 'blue')}
        ${btn('새 양식 등록', 'new-form', 'plus', 'sm primary')}
      </div>
    </div>
    <div class="panel-pad">
      ${formsList.length ? formsList.map((f, i) => {
        const fields = f.fieldsConfig || DEFAULT_FORM_FIELDS;
        const fieldTags = [
          `<span style="color:#2563eb;font-weight:600">● 날짜</span>`,
          `<span style="color:#0284c7;font-weight:600">● 성명</span>`,
          `<span style="color:#7c3aed;font-weight:600">● 서명</span>`,
          `<span style="color:#ea580c;font-weight:600">● 생년월일</span>`,
          `<span style="color:#059669;font-weight:600">● 연락처</span>`
        ].join(' &nbsp; ');
        const pdfBadge = f.pdfPath
          ? `<span style="background:#dcfce7;color:#15803d;padding:3px 8px;border-radius:4px;font-size:11px;font-weight:600">PDF 업로드 완료: ${esc(f.fileName || 'custom.pdf')}</span>`
          : `<span style="background:#f1f5f9;color:#475569;padding:3px 8px;border-radius:4px;font-size:11px;font-weight:600">표준 A4 서식 템플릿 사용 중</span>`;

        return `
          <div class="settings-row" style="align-items:flex-start;padding:16px 14px;border:1px solid #e2e8f0;border-radius:8px;margin-bottom:12px;background:#ffffff">
            <div style="background:#eff6ff;color:#2563eb;padding:10px;border-radius:8px;margin-right:12px">
              ${icon('file')}
            </div>
            <div class="grow" style="display:flex;flex-direction:column;gap:6px">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <b style="font-size:15px;color:#0f172a">${esc(f.name)}</b>
                <span class="badge blue">v${f.version || 1}.0</span>
                ${pdfBadge}
              </div>
              <div style="font-size:12px;color:#64748b;line-height:1.4">
                ${esc(f.text || '').substring(0, 110).replace(/\n/g, ' ')}...
              </div>
              <div style="font-size:11.5px;color:#334155;background:#f8fafc;padding:6px 10px;border-radius:6px;border:1px solid #f1f5f9;display:flex;align-items:center;gap:6px;margin-top:2px">
                <span style="font-weight:700">매핑 필드:</span> ${fieldTags}
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-self:center">
              ${btn('필드 에디터 열기', 'open-form-editor', 'edit', 'primary sm', `data-id="${i}"`)}
              ${btn('실시간 미리보기', 'open-form-preview', 'eye', 'soft sm', `data-id="${i}"`)}
              ${btn('PDF 파일 교체', 'upload-form-pdf-btn', 'upload', 'sm', `data-id="${i}"`)}
              ${btn('삭제', 'delete-form', 'trash', 'danger sm', `data-id="${i}"`)}
            </div>
          </div>
        `;
      }).join('') : '<div class="empty">등록된 양식이 없습니다.</div>'}
    </div>
  `;
}

// PDF 캐시 및 헬퍼
const pdfDocCache = new Map();

async function getPdfDoc(pdfUrl) {
  if (!window.pdfjsLib || !pdfUrl) return null;
  if (pdfDocCache.has(pdfUrl)) return pdfDocCache.get(pdfUrl);
  try {
    const docOpts = String(pdfUrl).startsWith('/api/') && authToken
      ? { url: pdfUrl, httpHeaders: { Authorization: `Bearer ${authToken}` } }
      : pdfUrl;
    const loadingTask = pdfjsLib.getDocument(docOpts);
    const pdf = await loadingTask.promise;
    pdfDocCache.set(pdfUrl, pdf);
    return pdf;
  } catch (err) {
    console.error('PDF getDoc error:', err);
    return null;
  }
}

async function renderPdfPageToCanvas(pdfDoc, pageNum, canvasEl, scale = 1.5) {
  if (!pdfDoc || !canvasEl) return false;
  try {
    const pNum = Math.max(1, Math.min(pageNum, pdfDoc.numPages));
    const page = await pdfDoc.getPage(pNum);
    const viewport = page.getViewport({ scale });
    canvasEl.width = viewport.width;
    canvasEl.height = viewport.height;
    const ctx = canvasEl.getContext('2d');
    await page.render({ canvasContext: ctx, viewport }).promise;
    return true;
  } catch (err) {
    console.error('PDF page render error:', err);
    return false;
  }
}

// 표준 동의서 템플릿 HTML
function getStandardConsentTemplateHtml() {
  return `
    <div class="fe-default-template">
      <div class="fe-template-header">
        <div>
          <h1 class="fe-template-title">(렌탈) 개인정보 수집·이용 및 제공 동의서</h1>
          <div style="font-size:12px;color:#475569;margin-top:4px">KCC글라스 홈씨씨 인테리어 제휴 렌탈 공식 전자 서식</div>
        </div>
        <div style="text-align:right">
          <div class="fe-template-brand">KCC 홈씨씨</div>
          <div style="font-size:10px;color:#94a3b8">표준서식 No. KCC-RENTAL-2026</div>
        </div>
      </div>
      <p class="fe-template-sub">
        본 동의서는 (주)라이프앤조이 및 KCC글라스 홈씨씨 제휴 렌탈 서비스 신청 및 계약 체결을 위해 고객님의 개인정보를 수집·이용 및 제공하는 내용을 규정합니다. 내용을 충분히 숙지하신 후 동의하여 주시기 바랍니다.
      </p>

      <div class="fe-clause-card">
        <div class="fe-clause-title">제1조 (개인정보의 수집 및 이용 목적)</div>
        <ul class="fe-clause-list">
          <li>창호 및 인테리어 렌탈 서비스 신청 접수, 본인 확인 및 적격 심사</li>
          <li>렌탈 약정 체결, 월 렌탈료 청구 및 수납, 계약 유지·관리</li>
          <li>시공 현장 방문 실측, 설치 시공 일정 조율 및 사후 품질보증(A/S)</li>
        </ul>
      </div>

      <div class="fe-clause-card">
        <div class="fe-clause-title">제2조 (수집하는 개인정보의 항목)</div>
        <ul class="fe-clause-list">
          <li><strong>필수항목:</strong> 성명, 생년월일, 연락처(휴대전화), 시공 주소, 전자서명</li>
          <li><strong>계약정보:</strong> 견적번호, 선택 렌탈 플랜, 월 납부금액, 납부 기간</li>
        </ul>
      </div>

      <div class="fe-clause-card">
        <div class="fe-clause-title">제3조 (개인정보의 보유 및 이용 기간)</div>
        <ul class="fe-clause-list">
          <li>계약 체결 시: 관련 법령(상법 및 전자상거래법)에 따라 계약 종료 후 5년 보관 후 파기</li>
          <li>심사 미진행 또는 취소 시: 취소일로부터 즉시 안전하게 영구 파기</li>
        </ul>
      </div>

      <div class="fe-clause-card">
        <div class="fe-clause-title">제4조 (동의 거부 권리 및 불이익)</div>
        <div style="font-size:11px;color:#475569">
          귀하는 개인정보 수집·이용 동의를 거부할 권리가 있습니다. 단, 필수 항목 동의 거부 시 렌탈 신청 접수 및 심사 진행이 불가합니다.
        </div>
      </div>

      <div class="fe-agree-check-box">
        <span>[필수] 본인은 상기 개인정보 수집·이용 및 제공 내용을 모두 확인하였으며 이에 동의합니다.</span>
        <span style="display:inline-block;padding:2px 8px;background:#2563eb;color:#ffffff;border-radius:4px;font-size:11px">☑ 동의함</span>
      </div>

      <div class="fe-sign-section">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <span style="font-weight:800;font-size:14px;color:#0f172a">■ 계약자 확인 및 전자서명</span>
          <span style="font-size:11px;color:#64748b">(주)라이프앤조이 / KCC글라스 홈씨씨</span>
        </div>
        <table class="fe-sign-table">
          <tr>
            <th>작성일자</th>
            <td colspan="3" style="position:relative"></td>
          </tr>
          <tr>
            <th>계약자 성명</th>
            <td style="position:relative;width:30%"></td>
            <th>서명 / 날인</th>
            <td style="position:relative;width:30%"></td>
          </tr>
          <tr>
            <th>생년월일</th>
            <td style="position:relative"></td>
            <th>연락처</th>
            <td style="position:relative"></td>
          </tr>
        </table>
      </div>
    </div>
  `;
}

// -------------------------------------------------------------
// [양식 필드 에디터]: 날짜 / 성명 / 서명 / 생년월일 / 연락처 편집기 (각 페이지별 다중 선택/배치 완벽 지원)
// -------------------------------------------------------------
let editorState = null;

async function openFormEditor(formIdx) {
  const form = db.forms[formIdx];
  if (!form) return toast('양식을 찾을 수 없습니다.');

  // 다중 필드 인스턴스 배열로 정규화
  const fields = normalizeFormFields(form.fieldsConfig || DEFAULT_FORM_FIELDS);

  let pdfDoc = null;
  let totalPages = 1;
  if (form.pdfPath) {
    pdfDoc = await getPdfDoc(form.pdfPath);
    if (pdfDoc) totalPages = pdfDoc.numPages;
  }

  // 1페이지 또는 필드가 위치한 첫 번째 페이지
  const initPage = 1;
  const initialActive = fields.find(f => (parseInt(f.page, 10) || 1) === initPage) || fields[0] || null;

  editorState = {
    formIdx,
    formId: form.id,
    fields,
    activeId: initialActive ? initialActive.id : null,
    zoom: 1.0,
    currentPage: initPage,
    totalPages,
    pdfDoc,
    isDragging: false,
    isResizing: false,
    dragStartX: 0,
    dragStartY: 0,
    initialBox: null
  };

  const bodyHtml = `
    <div class="fe-toolbar">
      <div class="fe-toolbar-group">
        <span class="fe-doc-badge">${icon('file')} ${esc(form.name)} · v${form.version || 1}.0</span>
        <span id="fe-pdf-status-text" style="font-size:12px;color:#64748b">
          ${form.pdfPath ? `PDF: <b style="color:#0f172a">${esc(form.fileName || '양식.pdf')}</b>` : '표준 A4 서식 적용'}
        </span>
        <input type="file" id="fe-pdf-file-input" accept=".pdf" style="display:none">
        <button type="button" class="btn sm" id="fe-trigger-upload-btn">${icon('upload')} PDF 파일 교체</button>
      </div>

      <!-- 다중 페이지 네비게이션 -->
      <div class="fe-toolbar-group fe-page-nav-wrap">
        <div class="fe-page-nav" id="fe-page-nav-group" style="${form.pdfPath && totalPages > 1 ? '' : 'display:none'}">
          <button type="button" class="btn sm soft" id="fe-prev-page" style="padding:2px 8px" ${editorState.currentPage <= 1 ? 'disabled' : ''}>◀ 이전</button>
          <select id="fe-page-select">
            ${Array.from({ length: totalPages }, (_, i) => `
              <option value="${i + 1}" ${i + 1 === editorState.currentPage ? 'selected' : ''}>
                ${i + 1} / ${totalPages} 페이지
              </option>
            `).join('')}
          </select>
          <button type="button" class="btn sm soft" id="fe-next-page" style="padding:2px 8px" ${editorState.currentPage >= totalPages ? 'disabled' : ''}>다음 ▶</button>
          <span class="badge blue" id="fe-total-pages-badge">총 ${totalPages}페이지 문서</span>
        </div>
      </div>

      <div class="fe-toolbar-group">
        <div style="display:flex;align-items:center;gap:4px;background:#e2e8f0;padding:2px 6px;border-radius:6px">
          <button type="button" class="btn sm soft" id="fe-zoom-out" style="padding:2px 8px">－</button>
          <span id="fe-zoom-label" style="font-size:11.5px;font-weight:700;min-width:44px;text-align:center">100%</span>
          <button type="button" class="btn sm soft" id="fe-zoom-in" style="padding:2px 8px">＋</button>
          <button type="button" class="btn sm soft" id="fe-zoom-fit" style="padding:2px 8px;font-size:11px">맞춤</button>
        </div>
        <button type="button" class="btn sm soft" id="fe-reset-positions-btn">${icon('refresh')} 기본위치 복원</button>
        <button type="button" class="btn sm" style="background:#059669;color:#fff" id="fe-preview-btn">${icon('eye')} 실시간 미리보기</button>
        <button type="button" class="btn sm primary" id="fe-save-btn">${icon('check')} 필드 설정 저장</button>
      </div>
    </div>

    <div class="fe-layout">
      <!-- 중앙 문서 워크스페이스 -->
      <div class="fe-viewport" id="fe-viewport">
        <div class="fe-a4-wrapper" id="fe-a4-wrapper" style="transform: scale(1.0);">
          <div class="fe-a4-page" id="fe-a4-page">
            <span class="fp-page-number-tag" id="fe-page-indicator-tag" style="${totalPages > 1 ? '' : 'display:none'}">
              ${editorState.currentPage} / ${totalPages} 페이지
            </span>
            <canvas class="fe-pdf-canvas" id="fe-pdf-canvas" style="${form.pdfPath ? '' : 'display:none'}"></canvas>
            <div id="fe-default-template-container" style="${form.pdfPath ? 'display:none' : ''}">
              ${getStandardConsentTemplateHtml()}
            </div>
            <!-- 필드 드래그 오버레이 (현재 페이지에 배치된 모든 필드 표시) -->
            <div class="fe-fields-overlay" id="fe-fields-overlay">
              ${renderFieldBoxes(fields, editorState.activeId, editorState.currentPage)}
            </div>
          </div>
        </div>
      </div>

      <!-- 우측 속성 패널: 각 페이지별 입력란 선택/추가 및 상세 속성 조정 -->
      <aside class="fe-sidebar" id="fe-sidebar">
        ${renderFieldSidebar(fields, editorState.activeId, editorState.currentPage, totalPages)}
      </aside>
    </div>
  `;

  openDialog(
    '양식 필드 에디터 · ' + esc(form.name || '(렌탈) 개인정보 동의서'),
    bodyHtml,
    '',
    'form-editor-dialog',
    '각 페이지별로 필요한 날짜 / 성명 / 서명 / 생년월일 / 연락처 입력란을 자유롭게 선택·배치합니다.'
  );

  initFormEditorEvents(formIdx);
}

// 현재 페이지에 배치된 필드 인스턴스들 렌더링
function renderFieldBoxes(fields, activeId, curPage = 1) {
  const pageFields = (fields || []).filter(f => (parseInt(f.page, 10) || 1) === curPage && f.enabled !== false);

  return pageFields.map(f => {
    const isAct = f.id === activeId;
    const safeLabel = STANDARD_FIELD_LABELS[f.key] || f.label || '입력란';
    const sampleText = f.key === 'signature' ? '(서명 날인)' : (f.sample || sampleTextByKey(f.key));
    const styleStr = `
      left: ${f.x}%;
      top: ${f.y}%;
      width: ${f.w}%;
      height: ${f.h}%;
      font-size: ${f.fontSize || 14}px;
      font-weight: ${f.fontWeight || (f.key === 'name' ? 'bold' : 'normal')};
      text-align: ${f.align || 'center'};
    `;

    return `
      <div class="fe-field-box fe-field-${f.key} ${isAct ? 'is-selected' : ''}"
           data-id="${esc(f.id)}"
           data-key="${esc(f.key)}"
           style="${styleStr}">
        <span class="fe-field-tag">${safeLabel} (${curPage}p)</span>
        <div class="fe-field-content">${esc(sampleText)}</div>
        <div class="fe-resize-handle" data-handle-id="${esc(f.id)}"></div>
      </div>
    `;
  }).join('');
}

function sampleTextByKey(key) {
  const today = new Date();
  const dStr = `${today.getFullYear()}년 ${String(today.getMonth() + 1).padStart(2, '0')}월 ${String(today.getDate()).padStart(2, '0')}일`;
  switch (key) {
    case 'date': return dStr;
    case 'name': return '홍길동';
    case 'signature': return '(서명 날인)';
    case 'birthDate': return '1985-03-15';
    case 'phone': return '010-0000-0000';
    default: return '입력란';
  }
}

// 우측 사이드바 전체 렌더링 (페이지별 입력란 선택 + 상세 속성)
function renderFieldSidebar(fields, activeId, curPage = 1, totalPages = 1) {
  const curPageFields = (fields || []).filter(f => (parseInt(f.page, 10) || 1) === curPage && f.enabled !== false);
  const activeField = (fields || []).find(f => f.id === activeId) || null;

  return `
    <div class="fe-sidebar-head">
      <h4>입력 필드 속성 에디터</h4>
      <p>각 페이지마다 필요한 입력란을 선택하여 자유롭게 배치하세요.</p>
    </div>

    <!-- 1. 현재 페이지 입력란 선택/추가 카드 -->
    <div class="fe-section-card">
      <div class="fe-section-title">
        <span>📄 ${curPage}페이지 입력란 추가</span>
        <span class="badge blue">${curPageFields.length}개 배치됨</span>
      </div>
      <p style="font-size:11px;color:#64748b;margin:0 0 8px 0;line-height:1.4">
        아래 버튼을 누르면 현재(${curPage}p) 페이지에 해당 입력란이 즉시 추가됩니다.
      </p>
      <div class="fe-add-btn-grid">
        <button type="button" class="btn sm soft fe-add-btn" data-add-key="date" title="날짜 입력란 추가">
          ${icon('plus')} 날짜
        </button>
        <button type="button" class="btn sm soft fe-add-btn" data-add-key="name" title="성명 입력란 추가">
          ${icon('plus')} 성명
        </button>
        <button type="button" class="btn sm soft fe-add-btn" data-add-key="signature" title="서명 입력란 추가">
          ${icon('plus')} 서명
        </button>
        <button type="button" class="btn sm soft fe-add-btn" data-add-key="birthDate" title="생년월일 입력란 추가">
          ${icon('plus')} 생년월일
        </button>
        <button type="button" class="btn sm soft fe-add-btn" data-add-key="phone" title="연락처 입력란 추가">
          ${icon('plus')} 연락처
        </button>
      </div>

      <!-- 현재 페이지에 배치된 입력란 목록 -->
      <div class="fe-page-fields-list" style="margin-top:10px">
        ${curPageFields.length === 0 ? `
          <div style="font-size:11.5px;color:#94a3b8;text-align:center;padding:12px 6px;background:#f8fafc;border-radius:6px;border:1px dashed #cbd5e1">
            현재 ${curPage}페이지에 배치된 입력란이 없습니다.<br>
            위 버튼을 눌러 필요한 입력란을 추가하세요.
          </div>
        ` : curPageFields.map(f => {
          const isAct = f.id === activeId;
          const safeLabel = STANDARD_FIELD_LABELS[f.key] || f.label || '입력란';
          return `
            <div class="fe-field-item-row ${isAct ? 'is-active' : ''}" data-select-id="${esc(f.id)}">
              <div class="fe-field-item-info">
                <span class="fe-field-item-label">${esc(safeLabel)}</span>
                <span class="fe-field-item-pos">X: ${Number(f.x || 0).toFixed(1)}% · Y: ${Number(f.y || 0).toFixed(1)}%</span>
              </div>
              <button type="button" class="fe-item-del-btn" data-del-id="${esc(f.id)}" title="${safeLabel} 삭제">✕</button>
            </div>
          `;
        }).join('')}
      </div>

      ${totalPages > 1 && curPage < totalPages ? `
        <button type="button" class="btn sm soft grow" id="fe-copy-to-next-page-btn" style="width:100%;margin-top:10px;font-size:11.5px">
          ${icon('copy')} 현재 필드들을 다음(${curPage + 1}p)으로 복사
        </button>
      ` : ''}
    </div>

    <!-- 2. 선택된 입력란 상세 속성 조정 -->
    <div class="fe-props-body" id="fe-props-body">
      ${renderFieldProps(activeField, totalPages, curPage)}
    </div>
  `;
}

function renderFieldProps(field, totalPages = 1, curPage = 1) {
  if (!field) {
    return `
      <div style="padding:20px 10px;text-align:center;color:#64748b;font-size:12px;background:#f8fafc;border-radius:6px;border:1px dashed #cbd5e1">
        수정할 입력란 상자를 캔버스에서 클릭하거나<br>
        상단 목록에서 선택하세요.
      </div>
    `;
  }

  const isDate = field.key === 'date';
  const isSig = field.key === 'signature';
  const fieldPage = parseInt(field.page, 10) || 1;
  const safeLabel = STANDARD_FIELD_LABELS[field.key] || field.label || '입력란';

  let pageOptions = '';
  for (let p = 1; p <= totalPages; p++) {
    pageOptions += `<option value="${p}" ${p === fieldPage ? 'selected' : ''}>${p} 페이지</option>`;
  }

  return `
    <div style="padding-bottom:8px;border-bottom:1px solid #f1f5f9;display:flex;justify-content:space-between;align-items:center">
      <span style="font-weight:800;font-size:13px;color:#0f172a">선택: [${esc(safeLabel)}]</span>
      <span class="badge blue">배치: ${fieldPage}p</span>
    </div>

    ${totalPages > 1 ? `
      <div class="fe-prop-group" style="background:#f8fafc;padding:10px;border-radius:6px;border:1px solid #e2e8f0">
        <label style="color:#1e40af">📄 배치 페이지 변경</label>
        <div style="display:flex;align-items:center;gap:8px">
          <select id="prop-page" style="flex:1;padding:6px 8px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px;font-weight:700">
            ${pageOptions}
          </select>
          <button type="button" class="btn sm soft" id="fe-move-to-curpage-btn" style="white-space:nowrap;font-size:11px">
            현재(${curPage}p)로 이동
          </button>
        </div>
      </div>
    ` : ''}

    <div class="fe-prop-group">
      <label>위치 (A4 기준 백분율 %)</label>
      <div class="fe-prop-row">
        <div>
          <small style="color:#64748b">X 좌표 (가로)</small>
          <div class="fe-num-input">
            <input type="number" id="prop-x" value="${Number(field.x || 0).toFixed(1)}" step="0.5" min="0" max="100">
            <span>%</span>
          </div>
        </div>
        <div>
          <small style="color:#64748b">Y 좌표 (세로)</small>
          <div class="fe-num-input">
            <input type="number" id="prop-y" value="${Number(field.y || 0).toFixed(1)}" step="0.5" min="0" max="100">
            <span>%</span>
          </div>
        </div>
      </div>
    </div>

    <div class="fe-prop-group">
      <label>크기 (A4 기준 백분율 %)</label>
      <div class="fe-prop-row">
        <div>
          <small style="color:#64748b">너비 (Width)</small>
          <div class="fe-num-input">
            <input type="number" id="prop-w" value="${Number(field.w || 10).toFixed(1)}" step="0.5" min="2" max="100">
            <span>%</span>
          </div>
        </div>
        <div>
          <small style="color:#64748b">높이 (Height)</small>
          <div class="fe-num-input">
            <input type="number" id="prop-h" value="${Number(field.h || 3).toFixed(1)}" step="0.5" min="1" max="100">
            <span>%</span>
          </div>
        </div>
      </div>
    </div>

    ${!isSig ? `
      <div class="fe-prop-group">
        <label>텍스트 스타일</label>
        <div class="fe-prop-row">
          <div>
            <small style="color:#64748b">글자 크기 (px)</small>
            <div class="fe-num-input">
              <input type="number" id="prop-fontSize" value="${field.fontSize || 14}" step="1" min="10" max="32">
              <span>px</span>
            </div>
          </div>
          <div>
            <small style="color:#64748b">정렬</small>
            <select id="prop-align" style="width:100%;padding:6px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px">
              <option value="left" ${field.align === 'left' ? 'selected' : ''}>좌측 정렬</option>
              <option value="center" ${field.align === 'center' ? 'selected' : ''}>가운데 정렬</option>
              <option value="right" ${field.align === 'right' ? 'selected' : ''}>우측 정렬</option>
            </select>
          </div>
        </div>
      </div>
    ` : ''}

    ${isDate ? `
      <div class="fe-prop-group">
        <label>날짜 표기 형식</label>
        <select id="prop-format" style="width:100%;padding:6px;border:1px solid #cbd5e1;border-radius:6px;font-size:12px">
          <option value="YYYY년 MM월 DD일" ${(field.format || '') === 'YYYY년 MM월 DD일' ? 'selected' : ''}>2026년 11월 12일</option>
          <option value="YYYY. MM. DD" ${(field.format || '') === 'YYYY. MM. DD' ? 'selected' : ''}>2026. 11. 12</option>
          <option value="YYYY-MM-DD" ${(field.format || '') === 'YYYY-MM-DD' ? 'selected' : ''}>2026-11-12</option>
        </select>
      </div>
    ` : ''}

    <div style="display:flex;gap:6px;margin-top:6px">
      <button type="button" class="btn sm soft grow" id="fe-center-x-btn">수평 중앙 정렬</button>
      <button type="button" class="btn sm soft grow" id="fe-reset-this-btn">기본값 복원</button>
      <button type="button" class="btn sm danger" id="fe-delete-this-btn" style="white-space:nowrap">${icon('trash')} 삭제</button>
    </div>

    <div class="fe-tips-box">
      <b>💡 키보드 미세조정 팁</b><br>
      박스를 클릭한 상태에서 키보드 <b>상/하/좌/우(↑↓←→)</b> 방향키를 누르면 <b>0.2% (약 2px)</b> 단위로 정밀하게 이동합니다.<br>
      <b>Shift</b> 키를 함께 누르면 1.0% 단위로 이동합니다.
    </div>
  `;
}

function initFormEditorEvents(formIdx) {
  const form = db.forms[formIdx];
  const a4Page = $('#fe-a4-page');
  const a4Wrapper = $('#fe-a4-wrapper');
  const canvasEl = $('#fe-pdf-canvas');
  const overlayEl = $('#fe-fields-overlay');
  const sidebarEl = $('#fe-sidebar');

  // 현재 활성 필드 찾기
  const getActiveField = () => {
    if (!editorState || !editorState.fields) return null;
    return editorState.fields.find(f => f.id === editorState.activeId) || null;
  };

  // 현재 페이지 PDF 및 필드 렌더링 함수
  const renderCurrentPage = async () => {
    if (editorState.pdfDoc && canvasEl) {
      canvasEl.style.display = 'block';
      const defTpl = $('#fe-default-template-container');
      if (defTpl) defTpl.style.display = 'none';

      await renderPdfPageToCanvas(editorState.pdfDoc, editorState.currentPage, canvasEl);

      const tag = $('#fe-page-indicator-tag');
      if (tag) {
        tag.textContent = `${editorState.currentPage} / ${editorState.totalPages} 페이지`;
        tag.style.display = editorState.totalPages > 1 ? 'block' : 'none';
      }
    }

    // 캔버스 오버레이 다시 렌더링
    if (overlayEl) {
      overlayEl.innerHTML = renderFieldBoxes(editorState.fields, editorState.activeId, editorState.currentPage);
    }

    // 사이드바 다시 렌더링
    if (sidebarEl) {
      sidebarEl.innerHTML = renderFieldSidebar(editorState.fields, editorState.activeId, editorState.currentPage, editorState.totalPages);
    }
  };

  // 초기 렌더링
  if (editorState.pdfDoc) {
    renderCurrentPage();
  }

  // 페이지 이동 함수
  const goToPage = (p) => {
    const targetPage = Math.max(1, Math.min(p, editorState.totalPages));
    if (editorState.currentPage === targetPage) return;
    editorState.currentPage = targetPage;

    // 페이지 네비게이션 UI 업데이트
    const sel = $('#fe-page-select');
    if (sel) sel.value = String(targetPage);
    const prevBtn = $('#fe-prev-page');
    if (prevBtn) prevBtn.disabled = targetPage <= 1;
    const nextBtn = $('#fe-next-page');
    if (nextBtn) nextBtn.disabled = targetPage >= editorState.totalPages;

    // 현재 페이지에 속한 필드가 있다면 첫 번째 것을 자동 선택
    const curPageField = editorState.fields.find(f => (parseInt(f.page, 10) || 1) === targetPage);
    if (curPageField) {
      editorState.activeId = curPageField.id;
    } else {
      editorState.activeId = null;
    }

    renderCurrentPage();
  };

  $('#fe-prev-page')?.addEventListener('click', () => goToPage(editorState.currentPage - 1));
  $('#fe-next-page')?.addEventListener('click', () => goToPage(editorState.currentPage + 1));
  $('#fe-page-select')?.addEventListener('change', e => goToPage(parseInt(e.target.value, 10) || 1));

  // 줌 컨트롤
  const updateZoom = (z) => {
    editorState.zoom = Math.max(0.5, Math.min(2.0, z));
    if (a4Wrapper) a4Wrapper.style.transform = `scale(${editorState.zoom})`;
    const lbl = $('#fe-zoom-label');
    if (lbl) lbl.textContent = `${Math.round(editorState.zoom * 100)}%`;
  };

  $('#fe-zoom-in')?.addEventListener('click', () => updateZoom(editorState.zoom + 0.15));
  $('#fe-zoom-out')?.addEventListener('click', () => updateZoom(editorState.zoom - 0.15));
  $('#fe-zoom-fit')?.addEventListener('click', () => {
    const vp = $('#fe-viewport');
    if (vp) {
      const scale = Math.min((vp.clientWidth - 40) / 794, (vp.clientHeight - 60) / 1123);
      updateZoom(scale);
    }
  });

  // 필드 선택 함수
  function selectField(id) {
    if (!id) {
      editorState.activeId = null;
      renderCurrentPage();
      return;
    }
    const f = editorState.fields.find(item => item.id === id);
    if (!f) return;

    editorState.activeId = id;
    const targetPage = parseInt(f.page, 10) || 1;

    // 만약 선택한 필드가 현재 보고 있는 페이지와 다르면 해당 페이지로 자동 이동
    if (targetPage !== editorState.currentPage) {
      goToPage(targetPage);
    } else {
      renderCurrentPage();
    }
  }

  // 사이드바 이벤트 델리게이션
  sidebarEl?.addEventListener('click', e => {
    // 1. [✚ 필드 추가] 버튼 클릭
    const addBtn = e.target.closest('[data-add-key]');
    if (addBtn) {
      const key = addBtn.dataset.addKey;
      const tpl = DEFAULT_FIELD_TEMPLATES[key] || DEFAULT_FIELD_TEMPLATES.name;
      const curPage = editorState.currentPage;

      // 같은 키의 필드가 현재 페이지에 몇 개 있는지 세어 약간의 오프셋 부여
      const sameKeyCount = editorState.fields.filter(f => (parseInt(f.page, 10) || 1) === curPage && f.key === key).length;
      const offsetY = sameKeyCount * 4.0;

      const newId = `f_${key}_p${curPage}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`;
      const newField = {
        id: newId,
        key,
        label: STANDARD_FIELD_LABELS[key] || key,
        page: curPage,
        x: tpl.x,
        y: Math.min(92.0, tpl.y + offsetY),
        w: tpl.w,
        h: tpl.h,
        fontSize: tpl.fontSize || 14,
        fontWeight: tpl.fontWeight || (key === 'name' ? 'bold' : 'normal'),
        color: '#1a202c',
        align: tpl.align || 'center',
        format: (key === 'date') ? 'YYYY년 MM월 DD일' : undefined,
        sample: tpl.sample,
        enabled: true
      };

      editorState.fields.push(newField);
      editorState.activeId = newId;
      toast(`[${newField.label}] 입력란이 ${curPage}페이지에 추가되었습니다.`);
      renderCurrentPage();
      return;
    }

    // 2. [✕ 삭제] 개별 버튼 클릭
    const delBtn = e.target.closest('[data-del-id]');
    if (delBtn) {
      const delId = delBtn.dataset.delId;
      const target = editorState.fields.find(f => f.id === delId);
      const label = target ? target.label : '입력란';
      editorState.fields = editorState.fields.filter(f => f.id !== delId);
      if (editorState.activeId === delId) {
        const remainingInPage = editorState.fields.find(f => (parseInt(f.page, 10) || 1) === editorState.currentPage);
        editorState.activeId = remainingInPage ? remainingInPage.id : null;
      }
      toast(`[${label}] 입력란이 삭제되었습니다.`);
      renderCurrentPage();
      return;
    }

    // 3. 목록 항목 클릭하여 선택
    const itemRow = e.target.closest('[data-select-id]');
    if (itemRow && !e.target.closest('.fe-item-del-btn')) {
      selectField(itemRow.dataset.selectId);
      return;
    }

    // 4. [현재 필드들을 다음 페이지로 복사] 버튼
    if (e.target.closest('#fe-copy-to-next-page-btn')) {
      const curPage = editorState.currentPage;
      const nextPage = curPage + 1;
      if (nextPage > editorState.totalPages) return toast('마지막 페이지입니다.');

      const curFields = editorState.fields.filter(f => (parseInt(f.page, 10) || 1) === curPage);
      if (curFields.length === 0) return toast('현재 페이지에 복사할 필드가 없습니다.');

      const copied = curFields.map(f => ({
        ...JSON.parse(JSON.stringify(f)),
        id: `f_${f.key}_p${nextPage}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
        page: nextPage
      }));

      editorState.fields.push(...copied);
      toast(`${curFields.length}개 입력란이 ${nextPage}페이지로 복사되었습니다.`);
      goToPage(nextPage);
      return;
    }

    // 5. 상세 속성 버튼들 (수평 중앙 정렬, 기본값 복원, 활성 필드 삭제)
    const active = getActiveField();
    if (!active) return;

    if (e.target.closest('#fe-center-x-btn')) {
      active.x = Number(((100 - active.w) / 2).toFixed(1));
      syncBoxStyle(active.id);
      renderCurrentPage();
      return;
    }

    if (e.target.closest('#fe-reset-this-btn')) {
      const tpl = DEFAULT_FIELD_TEMPLATES[active.key] || DEFAULT_FIELD_TEMPLATES.name;
      active.x = tpl.x;
      active.y = tpl.y;
      active.w = tpl.w;
      active.h = tpl.h;
      active.fontSize = tpl.fontSize || 14;
      active.align = tpl.align || 'center';
      syncBoxStyle(active.id);
      renderCurrentPage();
      return;
    }

    if (e.target.closest('#fe-delete-this-btn')) {
      const label = active.label || '입력란';
      const curDelId = active.id;
      editorState.fields = editorState.fields.filter(f => f.id !== curDelId);
      const remainingInPage = editorState.fields.find(f => (parseInt(f.page, 10) || 1) === editorState.currentPage);
      editorState.activeId = remainingInPage ? remainingInPage.id : null;
      toast(`[${label}] 입력란이 삭제되었습니다.`);
      renderCurrentPage();
      return;
    }

    if (e.target.closest('#fe-move-to-curpage-btn')) {
      active.page = editorState.currentPage;
      toast(`[${active.label}] 필드가 현재 페이지(${editorState.currentPage}p)로 이동되었습니다.`);
      renderCurrentPage();
      return;
    }
  });

  // 속성 입력 실시간 반영
  sidebarEl?.addEventListener('input', e => {
    const active = getActiveField();
    if (!active) return;

    if (e.target.id === 'prop-x') active.x = parseFloat(e.target.value) || 0;
    if (e.target.id === 'prop-y') active.y = parseFloat(e.target.value) || 0;
    if (e.target.id === 'prop-w') active.w = parseFloat(e.target.value) || 10;
    if (e.target.id === 'prop-h') active.h = parseFloat(e.target.value) || 3;
    if (e.target.id === 'prop-fontSize') active.fontSize = parseInt(e.target.value, 10) || 14;
    if (e.target.id === 'prop-align') active.align = e.target.value;
    if (e.target.id === 'prop-format') active.format = e.target.value;

    syncBoxStyle(active.id);
  });

  sidebarEl?.addEventListener('change', e => {
    const active = getActiveField();
    if (!active) return;

    if (e.target.id === 'prop-page') {
      const newPage = parseInt(e.target.value, 10) || 1;
      active.page = newPage;
      toast(`[${active.label}] 필드가 ${newPage}페이지로 이동되었습니다.`);
      selectField(active.id);
    }
  });

  function syncBoxStyle(id) {
    const f = editorState.fields.find(item => item.id === id);
    const box = $(`[data-id="${id}"]`, a4Page);
    if (!box || !f) return;
    box.style.left = `${f.x}%`;
    box.style.top = `${f.y}%`;
    box.style.width = `${f.w}%`;
    box.style.height = `${f.h}%`;
    box.style.fontSize = `${f.fontSize || 14}px`;
    box.style.textAlign = f.align || 'center';
  }

  // 드래그 & 리사이즈 마우스 인터랙션
  a4Page?.addEventListener('mousedown', e => {
    const handle = e.target.closest('.fe-resize-handle');
    if (handle) {
      e.preventDefault();
      e.stopPropagation();
      const id = handle.dataset.handleId;
      selectField(id);
      editorState.isResizing = true;
      editorState.dragStartX = e.clientX;
      editorState.dragStartY = e.clientY;
      const f = getActiveField();
      editorState.initialBox = f ? { ...f } : null;
      return;
    }

    const box = e.target.closest('.fe-field-box');
    if (box) {
      e.preventDefault();
      const id = box.dataset.id;
      selectField(id);
      editorState.isDragging = true;
      editorState.dragStartX = e.clientX;
      editorState.dragStartY = e.clientY;
      const f = getActiveField();
      editorState.initialBox = f ? { ...f } : null;
    }
  });

  const onMouseMove = (e) => {
    if (!editorState || (!editorState.isDragging && !editorState.isResizing)) return;
    const f = getActiveField();
    const init = editorState.initialBox;
    if (!f || !init) return;

    const scale = editorState.zoom || 1.0;
    const dx = (e.clientX - editorState.dragStartX) / scale;
    const dy = (e.clientY - editorState.dragStartY) / scale;

    const dxPercent = (dx / 794) * 100;
    const dyPercent = (dy / 1123) * 100;

    if (editorState.isDragging) {
      let newX = Math.round((init.x + dxPercent) * 10) / 10;
      let newY = Math.round((init.y + dyPercent) * 10) / 10;
      f.x = Math.max(0, Math.min(100 - f.w, newX));
      f.y = Math.max(0, Math.min(100 - f.h, newY));
      syncBoxStyle(f.id);
      const px = $('#prop-x'); if (px) px.value = f.x.toFixed(1);
      const py = $('#prop-y'); if (py) py.value = f.y.toFixed(1);
    } else if (editorState.isResizing) {
      let newW = Math.round((init.w + dxPercent) * 10) / 10;
      let newH = Math.round((init.h + dyPercent) * 10) / 10;
      f.w = Math.max(4, Math.min(100 - f.x, newW));
      f.h = Math.max(1.5, Math.min(100 - f.y, newH));
      syncBoxStyle(f.id);
      const pw = $('#prop-w'); if (pw) pw.value = f.w.toFixed(1);
      const ph = $('#prop-h'); if (ph) ph.value = f.h.toFixed(1);
    }
  };

  const onMouseUp = () => {
    if (editorState) {
      editorState.isDragging = false;
      editorState.isResizing = false;
    }
  };

  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('mouseup', onMouseUp);

  // 키보드 방향키 미세 조정
  const onKeyDown = (e) => {
    if (!editorState || !$('.dialog.form-editor-dialog')) return;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
      if (document.activeElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        return;
      }
      e.preventDefault();
      const f = getActiveField();
      if (!f) return;

      const step = e.shiftKey ? 1.0 : 0.2;
      if (e.key === 'ArrowUp') f.y = Math.max(0, Number((f.y - step).toFixed(1)));
      if (e.key === 'ArrowDown') f.y = Math.min(100 - f.h, Number((f.y + step).toFixed(1)));
      if (e.key === 'ArrowLeft') f.x = Math.max(0, Number((f.x - step).toFixed(1)));
      if (e.key === 'ArrowRight') f.x = Math.min(100 - f.w, Number((f.x + step).toFixed(1)));

      syncBoxStyle(f.id);
      const px = $('#prop-x'); if (px) px.value = f.x.toFixed(1);
      const py = $('#prop-y'); if (py) py.value = f.y.toFixed(1);
    }
  };
  window.addEventListener('keydown', onKeyDown);

  // PDF 업로드 트리거
  const fileInp = $('#fe-pdf-file-input');
  $('#fe-trigger-upload-btn')?.addEventListener('click', () => fileInp?.click());
  fileInp?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    await handleFormPdfUpload(formIdx, file);
  });

  // 전체 기본위치 복구
  $('#fe-reset-positions-btn')?.addEventListener('click', () => {
    if (!confirm('표준 기본 입력란 위치로 초기화하시겠습니까?')) return;
    editorState.fields = normalizeFormFields(DEFAULT_FIELD_TEMPLATES);
    editorState.activeId = editorState.fields[0]?.id || null;
    renderCurrentPage();
    toast('표준 기본 입력란으로 복원했습니다.');
  });

  // 실시간 미리보기 버튼
  $('#fe-preview-btn')?.addEventListener('click', () => {
    openFormPreview(formIdx, null, editorState.fields);
  });

  // 저장 버튼
  $('#fe-save-btn')?.addEventListener('click', async () => {
    const curForm = db.forms[formIdx];

    // 저장 전 필드 데이터 유효성 정규화
    editorState.fields.forEach(f => {
      f.label = STANDARD_FIELD_LABELS[f.key] || f.label || '입력란';
      f.page = parseInt(f.page, 10) || 1;
      if (f.key === 'date' && (!f.format || f.format.includes('?'))) {
        f.format = 'YYYY년 MM월 DD일';
      }
    });

    curForm.fieldsConfig = JSON.parse(JSON.stringify(editorState.fields));
    save();

    if (curForm.id) {
      try {
        const res = await apiFetch('/api/settings/forms/' + encodeURIComponent(curForm.id), {
          method: 'PATCH',
          body: {
            fieldsConfig: curForm.fieldsConfig,
            pdfPath: curForm.pdfPath,
            pdfStorageId: curForm.pdfStorageId || undefined,
            fileName: curForm.fileName,
            text: curForm.text
          }
        });
        if (res.ok) {
          const resData = await res.json().catch(() => ({}));
          curForm.version = resData.version || curForm.version;
          save();
        }
      } catch (err) {
        console.warn('Server form sync err:', err);
      }
    }
    toast('양식 필드 배치 설정이 성공적으로 저장되었습니다!');
    render();
  });
}

// PDF 업로드 처리 (한글 파일명 보존, 대용량 직접 업로드 및 다중 페이지 재로딩)
async function handleFormPdfUpload(formIdx, file) {
  const form = db.forms[formIdx];
  if (!file || !form) return;

  const originalFileName = file.name || 'form.pdf';
  if (file.type && file.type !== 'application/pdf' && !originalFileName.toLowerCase().endsWith('.pdf')) {
    return toast('PDF 파일(.pdf)만 업로드할 수 있습니다.');
  }

  toast('PDF 파일을 업로드하고 있습니다...');

  try {
    let data = null;

    // 4MB 초과는 서버리스 바디 제한 우회를 위해 직접 스토리지 업로드 우선 시도
    if (file.size > 4 * 1024 * 1024) {
      try {
        const urlRes = await apiFetch('/api/settings/forms/upload-url', { method: 'POST' });
        if (urlRes.ok) {
          const { uploadUrl } = await urlRes.json();
          if (uploadUrl) {
            const upRes = await fetch(uploadUrl, {
              method: 'POST',
              headers: { 'Content-Type': 'application/pdf' },
              body: file
            });
            if (!upRes.ok) throw new Error('스토리지 직접 업로드 실패');
            const { storageId } = await upRes.json();
            const regRes = await apiFetch('/api/settings/forms/register-pdf', {
              method: 'POST',
              body: { storageId, fileName: originalFileName }
            });
            data = await regRes.json().catch(() => ({}));
            if (!regRes.ok) {
              return toast(data.error || 'PDF 등록에 실패했습니다.');
            }
          }
        }
      } catch (directErr) {
        console.warn('Direct PDF upload fallback:', directErr);
      }
    }

    if (!data) {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('fileName', originalFileName);
      const res = await fetch('/api/settings/forms/upload-pdf', {
        method: 'POST',
        headers: authToken ? { 'Authorization': `Bearer ${authToken}` } : {},
        body: fd
      });
      data = await res.json().catch(() => ({}));
      if (!res.ok) {
        return toast(data.error || 'PDF 업로드에 실패했습니다.');
      }
    }

    if (!data.pdfPath) {
      return toast('서버에서 PDF 경로를 반환하지 않았습니다.');
    }

    form.pdfPath = data.pdfPath;
    form.pdfStorageId = data.pdfStorageId || null;
    form.fileName = data.fileName || originalFileName;
    save();

    if (form.id) {
      try {
        const patchRes = await apiFetch('/api/settings/forms/' + encodeURIComponent(form.id), {
          method: 'PATCH',
          body: {
            pdfPath: form.pdfPath,
            pdfStorageId: form.pdfStorageId || undefined,
            fileName: form.fileName,
            fieldsConfig: form.fieldsConfig
          }
        });
        if (patchRes.ok) {
          const patchData = await patchRes.json().catch(() => ({}));
          if (patchData.version) {
            form.version = patchData.version;
            save();
          }
        }
      } catch (syncErr) {
        console.warn('PDF metadata sync warning:', syncErr);
      }
    }

    pdfDocCache.delete(data.pdfPath);

    // PDF 로드 및 총 페이지 수 파악
    const newDoc = await getPdfDoc(data.pdfPath);
    if (!newDoc) {
      toast('PDF 파일은 저장되었으나 화면 렌더링에 실패했습니다. 새로고침 후 확인해 주세요.');
    } else {
      toast(`[${form.fileName}] PDF가 성공적으로 등록되었습니다!`);
    }

    const isEditorOpen = Boolean($('#fe-pdf-canvas') && $('.overlay'));
    if (isEditorOpen && editorState) {
      editorState.pdfDoc = newDoc;
      editorState.totalPages = newDoc ? newDoc.numPages : 1;
      editorState.currentPage = 1;
      openFormEditor(formIdx);
    } else {
      render();
    }
  } catch (err) {
    console.error('PDF upload error:', err);
    toast('PDF 파일 업로드 중 오류가 발생했습니다.');
  }
}

// -------------------------------------------------------------
// [실시간 미리보기]: 렌탈 신청 고객 정보 & 서명 합성 뷰어 (다중 페이지 전체 지원)
// -------------------------------------------------------------
let previewApplicantsCache = null;

async function openFormPreview(formIdx, selectedApplicantId = null, draftFields = null) {
  const form = db.forms[formIdx];
  if (!form) return toast('양식을 찾을 수 없습니다.');

  toast('렌탈 신청 고객 및 서명 데이터를 불러오는 중...');
  let applicants = null;
  if (!selectedApplicantId && previewApplicantsCache) {
    applicants = previewApplicantsCache;
  }

  if (!applicants || (selectedApplicantId && !applicants.some(a => a.id === selectedApplicantId))) {
    try {
      const res = await apiFetch('/api/settings/forms/rental-applicants');
      if (res.ok) {
        const data = await res.json();
        applicants = data.applicants || [];
        previewApplicantsCache = applicants;
      }
    } catch {}
  }

  // 폴백 샘플 고객
  if (!applicants || !applicants.length) {
    const today = new Date();
    const dStr = `${today.getFullYear()}년 ${String(today.getMonth() + 1).padStart(2, '0')}월 ${String(today.getDate()).padStart(2, '0')}일`;
    applicants = [
      {
        id: 'SAMPLE-PREVIEW',
        customerName: '홍길동',
        phone: '010-0000-0000',
        birthDate: '1985-03-15',
        date: dStr,
        signatureDataUrl: null,
        planTitle: '렌탈 신청 미리보기'
      }
    ];
  }

  const activeApp = applicants.find(a => a.id === selectedApplicantId) || applicants[0];
  const fields = normalizeFormFields(draftFields || form.fieldsConfig || DEFAULT_FORM_FIELDS);

  // PDF 문서 및 총 페이지 수 로드
  let pdfDoc = null;
  let totalPages = 1;
  if (form.pdfPath) {
    pdfDoc = await getPdfDoc(form.pdfPath);
    if (pdfDoc) totalPages = pdfDoc.numPages;
  }

  // 페이지 목록 HTML 생성 (다중 페이지 전체 연속 스크롤)
  let pagesHtml = '';
  if (form.pdfPath && totalPages > 0) {
    for (let pNum = 1; pNum <= totalPages; pNum++) {
      pagesHtml += `
        <div class="fp-a4-page" id="fp-a4-page-${pNum}" data-page="${pNum}">
          <span class="fp-page-number-tag">${pNum} / ${totalPages} 페이지</span>
          <canvas class="fe-pdf-canvas" id="fp-pdf-canvas-${pNum}"></canvas>
          <div class="fp-rendered-fields-layer" id="fp-fields-layer-${pNum}">
            ${renderPreviewFieldsForPage(fields, activeApp, pNum, totalPages)}
          </div>
        </div>
      `;
    }
  } else {
    // PDF가 없을 경우 기본 서식 1장 표시
    pagesHtml = `
      <div class="fp-a4-page" id="fp-a4-page-1" data-page="1">
        <span class="fp-page-number-tag">1 / 1 페이지 (표준 서식)</span>
        <div id="fp-default-template-container">
          ${getStandardConsentTemplateHtml()}
        </div>
        <div class="fp-rendered-fields-layer" id="fp-fields-layer-1">
          ${renderPreviewFieldsForPage(fields, activeApp, 1, 1)}
        </div>
      </div>
    `;
  }

  const bodyHtml = `
    <div class="fp-header-bar">
      <div class="fp-applicant-select-wrap">
        <label style="font-weight:700;font-size:12px;color:#334155">${icon('users')} 렌탈 신청 고객 선택:</label>
        <select class="fp-applicant-select" id="fp-applicant-select">
          ${applicants.map(a => `
            <option value="${esc(a.id)}" ${a.id === activeApp.id ? 'selected' : ''}>
              ${esc(a.id)} | ${esc(a.customerName)} (${esc(a.phone)}) · ${esc(a.planTitle || '렌탈')}
            </option>
          `).join('')}
        </select>
        <span class="badge green" style="font-size:11px">고객 정보 및 전자서명 자동 연동</span>
        ${totalPages > 1 ? `<span class="badge blue" style="font-size:11px">총 ${totalPages}페이지 전체 연속 뷰</span>` : ''}
      </div>

      <div style="display:flex;align-items:center;gap:6px">
        ${totalPages > 1 ? `
          <button type="button" class="btn sm soft" id="fp-jump-first-page-btn">1p 이동</button>
          <button type="button" class="btn sm soft" id="fp-jump-last-page-btn">${totalPages}p(서명란) 이동</button>
        ` : ''}
        <div style="display:flex;align-items:center;gap:4px;background:#e2e8f0;padding:2px 6px;border-radius:6px">
          <button type="button" class="btn sm soft" id="fp-zoom-out" style="padding:2px 8px">－</button>
          <span id="fp-zoom-label" style="font-size:11.5px;font-weight:700;min-width:44px;text-align:center">100%</span>
          <button type="button" class="btn sm soft" id="fp-zoom-in" style="padding:2px 8px">＋</button>
        </div>
        <button type="button" class="btn sm soft" id="fp-back-to-editor-btn">${icon('edit')} 필드 에디터로 위치 수정</button>
        <button type="button" class="btn sm primary" id="fp-print-btn">${icon('send')} 전체 인쇄 / PDF 출력</button>
      </div>
    </div>

    <div class="fp-viewport" id="fp-viewport">
      <div class="fp-pages-container" id="fp-pages-container" style="transform: scale(1.0); transform-origin: top center; transition: transform 0.15s ease-out;">
        ${pagesHtml}
      </div>
    </div>
  `;

  openDialog(
    '실시간 완성본 미리보기 · (렌탈) 개인정보 동의서',
    bodyHtml,
    '',
    'form-preview-dialog',
    `총 ${totalPages}페이지 전체 문서가 연속 표시되며, 고객의 실제 정보와 전자서명이 각 페이지 지정 위치에 정확히 합성됩니다.`
  );

  initFormPreviewEvents(formIdx, applicants, fields, pdfDoc, totalPages);
}

// 특정 페이지에 배치된 모든 필드 인스턴스들을 실시간 고객 정보 및 전자서명으로 합성
function renderPreviewFieldsForPage(fields, app, targetPage = 1, totalPages = 1) {
  const normalized = normalizeFormFields(fields);
  const pageFields = normalized.filter(f => (parseInt(f.page, 10) || 1) === targetPage && f.enabled !== false);

  // 서명 렌더링 준비
  let sigContent = '';
  if (app.signatureDataUrl) {
    sigContent = `<img src="${app.signatureDataUrl}" alt="전자서명" style="max-width:100%;max-height:100%;object-fit:contain">`;
  } else {
    sigContent = `
      <div style="font-family:'Brush Script MT', cursive, sans-serif;font-size:26px;color:#1e3a8a;transform:rotate(-4deg);letter-spacing:1px;opacity:0.9">
        ${esc(app.customerName)} (인)
      </div>
    `;
  }

  const htmlList = [];

  for (const f of pageFields) {
    if (f.key === 'signature') {
      const sigStyle = `
        left: ${f.x}%;
        top: ${f.y}%;
        width: ${f.w}%;
        height: ${f.h}%;
      `;
      htmlList.push(`<div class="fp-rendered-signature" style="${sigStyle}">${sigContent}</div>`);
      continue;
    }

    let textVal = '';
    if (f.key === 'name') textVal = app.customerName || '';
    else if (f.key === 'birthDate') textVal = app.birthDate || '';
    else if (f.key === 'phone') textVal = app.phone || '';
    else if (f.key === 'date') {
      textVal = app.date || '';
      const dFmt = f.format || 'YYYY년 MM월 DD일';
      if (dFmt === 'YYYY. MM. DD') {
        textVal = (textVal || '').replace('년 ', '. ').replace('월 ', '. ').replace('일', '');
      } else if (dFmt === 'YYYY-MM-DD') {
        textVal = (textVal || '').replace('년 ', '-').replace('월 ', '-').replace('일', '');
      }
    }

    const styleStr = `
      left: ${f.x}%;
      top: ${f.y}%;
      width: ${f.w}%;
      height: ${f.h}%;
      font-size: ${f.fontSize || 14}px;
      font-weight: ${f.fontWeight || (f.key === 'name' ? 'bold' : 'normal')};
      color: ${f.color || '#1a202c'};
      text-align: ${f.align || 'center'};
    `;
    htmlList.push(`<div class="fp-rendered-field" style="${styleStr}">${esc(textVal)}</div>`);
  }

  return htmlList.join('');
}

function initFormPreviewEvents(formIdx, applicants, fields, pdfDoc, totalPages) {
  const container = $('#fp-pages-container');
  let currentZoom = 1.0;

  // 모든 페이지 캔버스 비동기 순차 렌더링 (고해상도 2.0x)
  const canvasRenderPromises = [];
  if (pdfDoc && totalPages > 0) {
    for (let pNum = 1; pNum <= totalPages; pNum++) {
      const cv = $(`#fp-pdf-canvas-${pNum}`);
      if (cv) {
        canvasRenderPromises.push(renderPdfPageToCanvas(pdfDoc, pNum, cv, 2.0));
      }
    }
  }

  // 고객 변경
  $('#fp-applicant-select')?.addEventListener('change', e => {
    const app = applicants.find(a => a.id === e.target.value) || applicants[0];
    for (let pNum = 1; pNum <= totalPages; pNum++) {
      const layer = $(`#fp-fields-layer-${pNum}`);
      if (layer) layer.innerHTML = renderPreviewFieldsForPage(fields, app, pNum, totalPages);
    }
  });

  // 페이지 점프
  $('#fp-jump-first-page-btn')?.addEventListener('click', () => {
    const p1 = $(`#fp-a4-page-1`);
    if (p1) p1.scrollIntoView({ behavior: 'smooth' });
  });
  $('#fp-jump-last-page-btn')?.addEventListener('click', () => {
    const pLast = $(`#fp-a4-page-${totalPages}`);
    if (pLast) pLast.scrollIntoView({ behavior: 'smooth' });
  });

  // 줌
  const updateZoom = (z) => {
    currentZoom = Math.max(0.6, Math.min(1.8, z));
    if (container) container.style.transform = `scale(${currentZoom})`;
    const lbl = $('#fp-zoom-label');
    if (lbl) lbl.textContent = `${Math.round(currentZoom * 100)}%`;
  };
  $('#fp-zoom-in')?.addEventListener('click', () => updateZoom(currentZoom + 0.15));
  $('#fp-zoom-out')?.addEventListener('click', () => updateZoom(currentZoom - 0.15));

  // 에디터로 돌아가기
  $('#fp-back-to-editor-btn')?.addEventListener('click', () => {
    openFormEditor(formIdx);
  });

  // 인쇄 / PDF 저장 (렌더링 및 서명 이미지 디코딩 완료 대기 후 호출)
  $('#fp-print-btn')?.addEventListener('click', async () => {
    if (canvasRenderPromises.length) {
      await Promise.all(canvasRenderPromises).catch(() => {});
    }
    const imgs = [...document.querySelectorAll('#fp-pages-container img')];
    if (imgs.length) {
      await Promise.all(imgs.map(img => (typeof img.decode === 'function' ? img.decode().catch(() => {}) : Promise.resolve())));
    }
    const selId = $('#fp-applicant-select')?.value;
    const selApp = applicants.find(a => a.id === selId) || applicants[0];
    const prevTitle = document.title;
    const safeCust = String(selApp?.customerName || '고객').replace(/[\\/:*?"<>|]/g, '_');
    const safeId = String(selApp?.id || 'RENTAL').replace(/[\\/:*?"<>|]/g, '_');
    document.title = `${safeCust}_렌탈동의서_${safeId}`;
    const restoreTitle = () => {
      document.title = prevTitle;
      window.removeEventListener('afterprint', restoreTitle);
    };
    window.addEventListener('afterprint', restoreTitle);
    setTimeout(restoreTitle, 30000);
    window.print();
  });
}

function renderQuotePhoneSettingsPanel(){
  return `<div class="panel-head"><div><h3>모바일 견적서 담당자 · 전화상담 설정</h3><p>고객 모바일 견적서 하단의 <b>담당 상담사 이름</b>과 <b>전화 상담</b> 연결 번호를 설정합니다.</p></div></div>
  <div class="panel-pad">
    <form data-submit="quote-phone" style="max-width:460px;display:flex;flex-direction:column;gap:14px">
      <div class="field">
        <label for="quote-consult-manager-input">담당 상담사 이름</label>
        <input class="input" id="quote-consult-manager-input" name="managerName" type="text" value="${esc(quoteConsultManagerName)}" placeholder="예: 김지훈 팀장 또는 라이프앤조이 전담팀" maxlength="40">
      </div>
      <div class="field">
        <label for="quote-consult-phone-input">전화상담 연결 번호</label>
        <input class="input" id="quote-consult-phone-input" name="phone" type="tel" value="${esc(quoteConsultPhone)}" placeholder="예: 02-2015-8500 또는 1588-0000" maxlength="25">
      </div>
      <div class="notice-text">한 번 저장하면 모든 고객 모바일 견적서 및 실시간 미리보기에 계속 유지되며, 언제든 수정할 수 있습니다. 비우고 저장하면 견적 원본/담당자 기본값이 표시됩니다.</div>
      <div style="display:flex;gap:8px;align-items:center">
        <button type="submit" class="btn primary">${icon('check')}상담 정보 저장</button>
        ${(quoteConsultPhone || quoteConsultManagerName) ? btn('기본값으로 초기화', 'clear-quote-phone', 'refresh', 'soft') : ''}
      </div>
    </form>
  </div>`;
}

let smsHistoryState = {
  loading: false,
  loaded: false,
  error: '',
  statusFilter: 'all',
  phoneFilter: '',
  query: '',
  heartbeat: null,
  counts: { total: 0, pending: 0, processing: 0, sent: 0, failed: 0 },
  items: [],
  recipients: [],
  messaging: { enabled: false, smsProvider: 'phone_bridge', smsReady: false }
};

async function loadSmsHistoryData(forceRender = true) {
  smsHistoryState.loading = true;
  smsHistoryState.error = '';
  if (forceRender && page === 'settings' && settingsTab === 'sms-history') render();
  try {
    const res = await apiFetch('/api/sms-bridge/history?limit=200');
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      throw new Error(data.error || '문자 발송 히스토리를 불러오지 못했습니다.');
    }
    smsHistoryState.loaded = true;
    smsHistoryState.needsConvexDeploy = Boolean(data.needsConvexDeploy);
    smsHistoryState.heartbeat = data.heartbeat || null;
    smsHistoryState.counts = data.counts || { total: 0, pending: 0, processing: 0, sent: 0, failed: 0 };
    smsHistoryState.items = Array.isArray(data.items) ? data.items : [];
    smsHistoryState.recipients = Array.isArray(data.recipients) ? data.recipients : [];
    smsHistoryState.messaging = data.messaging || { enabled: false, smsProvider: 'phone_bridge', smsReady: false };
  } catch (err) {
    smsHistoryState.error = err?.message || '문자 발송 히스토리를 불러오지 못했습니다.';
  } finally {
    smsHistoryState.loading = false;
    if (forceRender && page === 'settings' && settingsTab === 'sms-history') render();
  }
}

function formatSmsTime(ts) {
  if (!ts) return '-';
  const d = new Date(Number(ts));
  if (Number.isNaN(d.getTime())) return '-';
  return d.toLocaleString('ko-KR', {
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });
}

function renderSmsStatusBadge(st) {
  if (st === 'sent') return badge('발송완료', 'green');
  if (st === 'failed') return badge('발송실패', 'red');
  if (st === 'processing') return badge('처리중', 'blue');
  return badge('대기중(미발송)', 'orange');
}

function renderSmsHistoryPanel() {
  if (!smsHistoryState.loaded && !smsHistoryState.loading && !smsHistoryState.error) {
    setTimeout(() => loadSmsHistoryData(true), 0);
  }
  const st = smsHistoryState;
  const hb = st.heartbeat;
  const hbAlive = hb?.lastPollAt && (Date.now() - Number(hb.lastPollAt) < 35000);
  const providerLabel = getMessagingProviderLabel(st.messaging?.smsProvider || 'phone_bridge');
  const pendingTotal = Number(st.counts?.pending || 0) + Number(st.counts?.processing || 0);
  const failedTotal = Number(st.counts?.failed || 0);
  const sentTotal = Number(st.counts?.sent || 0);

  const bridgeSummaryHtml = st.messaging?.smsProvider === 'phone_bridge'
    ? (hbAlive
        ? `<span class="badge green">폰 브릿지 연결됨 (${esc(hb.deviceName || '휴대폰')} · ${formatSmsTime(hb.lastPollAt)})</span>`
        : `<span class="badge red">폰 브릿지 미연결 / 꺼짐 ${hb?.lastPollAt ? `(마지막: ${formatSmsTime(hb.lastPollAt)})` : '(폴링 이력 없음)'}</span>`)
    : `<span class="badge ${st.messaging?.smsReady ? 'green' : 'gray'}">발송수단: ${esc(providerLabel)}</span>`;

  const recipientsHtml = st.recipients.length
    ? st.recipients.map((r) => {
        const isSelected = st.phoneFilter && st.phoneFilter === r.phoneDigits;
        const latest = r.latestItem;
        let trackBadge = badge('이력없음', 'gray');
        if (latest) {
          if (latest.status === 'sent' && r.pendingCount === 0 && r.failedCount === 0) trackBadge = badge('정상 발송', 'green');
          else if (r.failedCount > 0) trackBadge = badge(`실패 ${r.failedCount}건`, 'red');
          else if (r.pendingCount > 0) trackBadge = badge(`미발송 ${r.pendingCount}건`, 'orange');
          else trackBadge = renderSmsStatusBadge(latest.status);
        }
        const activeFlags = [
          r.notifyPrefs?.newCustomer?.sms ? '신규고객' : '',
          r.notifyPrefs?.newQuote?.sms ? '견적생성' : '',
          r.notifyPrefs?.roughQuoteRequest?.sms ? '가견적요청' : '',
          r.notifyPrefs?.finalQuoteRequest?.sms ? '최종견적요청' : ''
        ].filter(Boolean);
        return `<div class="settings-row" style="cursor:pointer;border:${isSelected ? '1.5px solid #2563eb' : '1px solid var(--border)'};background:${isSelected ? '#eff6ff' : '#fff'};border-radius:10px;padding:10px 12px;margin-bottom:8px" data-action="sms-history-filter-phone" data-phone="${esc(r.phoneDigits)}">
          <div class="grow">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <b>${esc(r.name)}</b>
              <span class="row-code">@${esc(r.username)}</span>
              <span style="font-size:12px;color:var(--muted)">${esc(r.phone || '연락처 미등록')}</span>
              ${trackBadge}
            </div>
            <small style="display:block;margin-top:4px;color:var(--muted)">
              수신설정: ${activeFlags.length ? activeFlags.join(' · ') : '문자 알림 모두 OFF'}
              · 누적 ${r.totalCount}건 (완료 ${r.sentCount} / 대기 ${r.pendingCount} / 실패 ${r.failedCount})
              ${latest ? ` · 최근: ${formatSmsTime(latest.sentAt || latest.createdAt)}` : ''}
            </small>
          </div>
          <span class="badge ${isSelected ? 'blue' : 'gray'}">${isSelected ? '선택됨' : '이력 보기'}</span>
        </div>`;
      }).join('')
    : '<div class="notice-text">본사/관리자 수신 대상자가 없습니다.</div>';

  const q = String(st.query || '').trim().toLowerCase();
  const filteredItems = st.items.filter((item) => {
    if (st.statusFilter === 'pending' && item.status !== 'pending' && item.status !== 'processing') return false;
    if (st.statusFilter === 'sent' && item.status !== 'sent') return false;
    if (st.statusFilter === 'failed' && item.status !== 'failed') return false;
    const itemDigits = String(item.receiverPhone || '').replace(/\D/g, '');
    if (st.phoneFilter && itemDigits !== st.phoneFilter) return false;
    if (q) {
      const hay = `${item.recipientName} ${item.receiverPhone} ${item.title} ${item.message} ${item.errorMessage}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const unsentFilteredIds = filteredItems
    .filter((x) => x.status !== 'sent')
    .map((x) => x.outboxId);

  const rowsHtml = filteredItems.length
    ? filteredItems.map((item) => {
        const digits = String(item.receiverPhone || '').replace(/\D/g, '');
        const smsHref = digits ? `sms:${digits}?body=${encodeURIComponent(item.message || '')}` : '#';
        const previewMsg = String(item.message || '').replace(/\s+/g, ' ').slice(0, 72);
        return `<tr>
          <td data-label="상태">${renderSmsStatusBadge(item.status)}<div style="font-size:11px;color:var(--muted);margin-top:2px">${esc(getMessagingProviderLabel(item.provider || 'phone_bridge'))}</div></td>
          <td data-label="수신자"><b>${esc(item.recipientName || '미지정')}</b><div style="font-size:12px;color:var(--muted)">${esc(item.receiverPhone)}</div></td>
          <td data-label="내용">
            <div style="font-weight:600;font-size:12px">${esc(item.title || '문자 알림')}</div>
            <div style="font-size:12px;color:var(--muted);margin-top:2px">${esc(previewMsg)}${String(item.message || '').length > 72 ? '…' : ''}</div>
            ${item.errorMessage ? `<div style="font-size:11px;color:#dc2626;margin-top:2px">사유: ${esc(item.errorMessage)}</div>` : ''}
          </td>
          <td data-label="시각" style="font-size:12px;white-space:nowrap">
            <div>요청: ${formatSmsTime(item.createdAt)}</div>
            <div style="color:var(--muted)">완료: ${formatSmsTime(item.sentAt)}</div>
          </td>
          <td data-label="수동 제어">
            <div style="display:flex;gap:4px;flex-wrap:wrap">
              <button type="button" class="btn sm" data-action="sms-history-view" data-id="${esc(item.outboxId)}">전문</button>
              <button type="button" class="btn sm soft" data-action="sms-history-resend" data-id="${esc(item.outboxId)}">재발송</button>
              ${item.status !== 'sent' ? `<a class="btn sm" href="${smsHref}">직접문자</a><button type="button" class="btn sm primary" data-action="sms-history-mark-sent" data-id="${esc(item.outboxId)}">완료처리</button>` : ''}
              <button type="button" class="icon-btn sm" data-action="sms-history-delete" data-id="${esc(item.outboxId)}" title="이력 삭제">${icon('trash')}</button>
            </div>
          </td>
        </tr>`;
      }).join('')
    : `<tr><td colspan="5" style="text-align:center;padding:24px;color:var(--muted)">${st.loading ? '발송 히스토리를 불러오는 중입니다...' : '조건에 해당하는 문자 발송 이력이 없습니다.'}</td></tr>`;

  return `
    <div class="panel-head">
      <div>
        <h3>문자 발송 히스토리 · 수신자 추적</h3>
        <p>담당자 명단별 실제 발송 성공/대기/실패 여부를 추적하고, 휴대폰 꺼짐 등으로 미발송된 건을 수동 재발송할 수 있습니다.</p>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        ${unsentFilteredIds.length ? `<button type="button" class="btn sm primary" data-action="sms-history-resend-all">${icon('send')}미발송 ${unsentFilteredIds.length}건 일괄 재발송</button>` : ''}
        <button type="button" class="btn sm" data-action="sms-history-refresh">${icon('refresh')}새로고침</button>
      </div>
    </div>
    <div class="panel-pad">
      ${st.error ? `<div class="notice-text" style="border-color:#fecaca;background:#fef2f2;color:#b91c1c;margin-bottom:12px">${esc(st.error)}</div>` : ''}
      ${st.needsConvexDeploy ? `<div class="notice-text" style="border-color:#fde68a;background:#fffbeb;color:#92400e;margin-bottom:12px">Convex에 새 함수(<code>smsBridge:listHistory</code>)가 아직 배포되지 않아 최근 10건 요약만 표시 중입니다. 전체 이력·재발송·완료처리 기능을 사용하려면 터미널에서 <code>npx convex deploy</code>를 실행해 주세요.</div>` : ''}
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:14px">
        ${bridgeSummaryHtml}
        <span class="badge gray">전체 ${st.counts?.total || 0}건</span>
        <span class="badge green">발송완료 ${sentTotal}건</span>
        <span class="badge orange">대기중(미발송) ${pendingTotal}건</span>
        <span class="badge red">실패 ${failedTotal}건</span>
      </div>

      <div style="margin-bottom:18px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
          <h4 style="margin:0;font-size:13px">자동 연동 수신자 명단 (${st.recipients.length}명 · 본사/관리자)</h4>
          ${st.phoneFilter ? `<button type="button" class="menu-mini-link" data-action="sms-history-filter-phone" data-phone="">전체 수신자 보기</button>` : ''}
        </div>
        ${recipientsHtml}
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px">
        ${[
          ['all', '전체'],
          ['pending', `미발송/대기 (${pendingTotal})`],
          ['sent', `발송완료 (${sentTotal})`],
          ['failed', `실패 (${failedTotal})`]
        ].map(([k, lbl]) => `<button type="button" class="btn sm ${st.statusFilter === k ? 'primary' : ''}" data-action="sms-history-filter-status" data-value="${k}">${lbl}</button>`).join('')}
        <input type="search" class="input" id="sms-history-search" placeholder="이름, 연락처, 내용 검색" value="${esc(st.query)}" style="max-width:220px;margin-left:auto">
      </div>

      <div class="table-wrap">
        <table class="table">
          <thead>
            <tr>
              <th style="width:120px">상태</th>
              <th style="width:140px">수신자</th>
              <th>발송 내용</th>
              <th style="width:155px">시각</th>
              <th style="width:210px">수동 제어</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    </div>`;
}

function settingsPage(){
  const tabs=[
    ['archive','복구 보관함','shield'],
    ['labels','진행라벨','box'],
    ['stages','진행구분','filter'],
    ['contract-statuses','계약·수납상태','contract'],
    ['forms','양식관리','file'],
    ['users','계정·사용자관리','users'],
    ['sms-history','문자 발송 히스토리','send'],
    ['quote-phone','견적 상담 설정','phone'],
    ['integrations','외부 연동','link'],
    ['reset','초기화 설정','refresh']
  ];
  let content='';
  if(settingsTab==='archive')content=`<div class="panel-head"><div><h3>오삭제 100% 복구 보관함 (Convex 영구 백업)</h3><p>견적서(세부 품목·마진구조 포함), 견적 문의, 고객 공사건, 계약·수납 원장, 파트너, 광고링크, 설정값 삭제 시 Convex에 원본 그대로 보존됩니다.</p></div>${btn('보관함 열기 · 복원하기','open-archive-vault','shield','sm primary','data-type="all"')}</div><div class="panel-pad"><div class="notice-text">모든 페이지의 저장·발행·수정 시점 스냅샷(<code>entitySnapshots</code>)과 삭제 시점 전체 원문 아카이브(<code>deletedArchives</code>)가 Convex 운영 DB에 실시간 자동 저장됩니다. 실수로 삭제한 데이터는 상단 <b>[보관함 열기 · 복원하기]</b> 버튼 또는 각 메뉴 우측 상단의 <b>[복구 보관함]</b>에서 1클릭으로 100% 원복할 수 있습니다.</div></div>`;
  if(settingsTab==='labels')content=`<div class="panel-head"><div><h3>진행라벨 관리</h3><p>고객의 특성을 표시하는 라벨입니다. 업무 단계와 별도로 관리합니다.</p></div>${btn('라벨 추가','new-label','plus','sm primary')}</div><div class="panel-pad">${db.labels.map(l=>`<div class="settings-row"><span class="color-dot" style="background:${l.color}"></span><div class="grow"><b>${esc(l.name)}</b><small>고객 목록과 상세 화면에 표시</small></div>${badge(l.name,'gray')}${db.labels.length>1?`<button type="button" class="icon-btn sm" data-action="delete-label" data-id="${esc(l.id||l.name)}" title="라벨 삭제">${icon('trash')}</button>`:''}</div>`).join('')}</div>`;
  if(settingsTab==='stages')content=renderStagesSettingsPanel();
  if(settingsTab==='contract-statuses')content=renderContractStatusesSettingsPanel();
  if(settingsTab==='forms')content=renderFormsSettingsPanel();
  if(settingsTab==='users')content=renderUsersSettingsPanel();
  if(settingsTab==='sms-history')content=renderSmsHistoryPanel();
  if(settingsTab==='quote-phone')content=renderQuotePhoneSettingsPanel();
  if(settingsTab==='integrations'){
    const msgSt = messagingStatusCache || {};
    const statusParts = [];
    if (msgSt.kakaoReady) statusParts.push('카톡:' + getMessagingProviderLabel(msgSt.kakaoProvider));
    if (msgSt.smsReady) statusParts.push('문자:' + getMessagingProviderLabel(msgSt.smsProvider));
    const msgBadge = msgSt.live
      ? badge('연결됨 · ' + statusParts.join(' / '), 'green')
      : badge('미연결', 'gray');
    content=`<div class="panel-head"><div><h3>외부 서비스 연동</h3><p>실제 서비스 개통 상태와 운영 연결을 관리합니다.</p></div></div><div class="panel-pad">${[
      ['카드결제 PG','신규 결제 요청·승인·취소·정산','credit',badge('미연결','gray'),'연결 안내'],
      ['문자·알림톡','견적 안내(카톡: 바로빌 / 문자: 알리고) · 공통 발송 문구 관리','send',msgBadge,'연동·문구 설정'],
      ['렌탈사 접수','심사·약정·정산 결과 연결','file',badge('미연결','gray'),'연결 안내'],
      ['랜딩페이지 수집','상담 신청·유입 이벤트 연결','link',badge('미연결','gray'),'연결 안내']
    ].map(([n,t,i,b,btnLabel])=>`<div class="settings-row">${icon(i)}<div class="grow"><b>${n}</b><small>${t}</small></div>${b}${btn(btnLabel,'integration','info','sm',`data-name="${n}"`)}</div>`).join('')}</div>`;
  }
  if(settingsTab==='reset')content=`<div class="panel-head"><h3>운영 데이터 초기화</h3></div><div class="panel-pad"><div class="notice-text">고객·견적·계약·렌탈·파트너·광고링크 데이터를 모두 비우고 기본 설정(최고관리자·기본 상품·동의서 양식)만 남깁니다.</div><div style="margin-top:20px">${btn('운영 데이터 초기화','reset-data','refresh','danger')}</div></div>`;
  return pageHead('설정','운영 기준과 사용자 권한을 관리하세요.','','SYSTEM SETTINGS')+`<div class="settings-layout"><nav class="settings-nav">${tabs.map(([v,t,i])=>`<button class="${settingsTab===v?'active':''}" data-action="settings-tab" data-value="${v}">${icon(i)}${t}</button>`).join('')}</nav><section class="panel">${content}</section></div>`;
}

const ARCHIVE_TYPE_LABELS = {
  all: '전체',
  quote: '견적서(품목·마진)',
  quote_inquiry: '견적 문의',
  project: '고객·공사건 전체',
  contract: '계약·수납원장',
  landing_link: '광고·랜딩링크',
  partner: '파트너 조직',
  setting: '시스템 설정'
};

async function openArchiveVaultDialog(filterType = 'all') {
  const filterChips = Object.entries(ARCHIVE_TYPE_LABELS).map(([k, lbl]) =>
    `<button type="button" class="tpl-chip ${filterType === k ? 'active' : ''}" data-action="filter-archive-vault" data-type="${k}">${lbl}</button>`
  ).join('');

  openDialog(
    '오삭제 복구 보관함 (Convex 100% 원복)',
    `<div class="dialog-body">
      <div class="cust-picker-chips" style="margin-bottom:12px">${filterChips}</div>
      <div class="empty" style="padding:36px 14px"><strong>Convex 복구 보관함을 불러오는 중입니다...</strong></div>
    </div>`,
    `<small>삭제된 모든 원본 데이터와 하위 품목·마진 구조가 Convex에 영구 보관됩니다.</small>${btn('닫기', 'close')}`,
    'wide',
    '실수로 삭제한 견적서·품목·마진구조·고객·계약 데이터를 클릭 한 번으로 즉시 원복합니다.'
  );

  try {
    const res = await apiFetch('/api/archive?type=' + encodeURIComponent(filterType));
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || '보관함 조회 실패');
    const items = Array.isArray(data.items) ? data.items : [];
    const rowsHtml = items.length
      ? items.map(it => {
          const typeLabel = ARCHIVE_TYPE_LABELS[it.archiveType] || it.archiveType;
          const badgeTone = it.archiveType === 'quote' ? 'blue'
            : it.archiveType === 'project' ? 'red'
            : it.archiveType === 'contract' ? 'green'
            : it.archiveType === 'quote_inquiry' ? 'purple'
            : 'gray';
          const timeText = it.deletedAt ? formatShortKstClient(it.deletedAt) : '-';
          return `<div class="settings-row" style="align-items:center;gap:12px;padding:12px 14px">
            <div style="min-width:110px">${badge(typeLabel, badgeTone)}</div>
            <div class="grow">
              <b style="display:block;font-size:13.5px;color:#0f172a">${esc(it.title)}</b>
              ${it.summary ? `<small style="display:block;color:#475569;margin-top:2px">${esc(it.summary)}</small>` : ''}
              <small style="display:block;color:#94a3b8;margin-top:2px">삭제일시: ${esc(timeText)} · 삭제자: ${esc(it.deletedBy || '관리자')}</small>
            </div>
            <button type="button" class="btn sm primary" data-action="restore-archive-item" data-id="${esc(it.id)}" data-title="${esc(it.title)}" data-filter="${esc(filterType)}">${icon('refresh', 'sm')} 100% 즉시 복원</button>
          </div>`;
        }).join('')
      : `<div class="empty" style="padding:36px 14px">${icon('shield')}<strong>현재 복구 대기 중인 삭제 데이터가 없습니다.</strong>앞으로 삭제되는 모든 견적·품목·마진·고객·계약·설정 데이터는 이곳에 자동 백업됩니다.</div>`;

    openDialog(
      '오삭제 복구 보관함 (Convex 100% 원복)',
      `<div class="dialog-body">
        <div class="cust-picker-chips" style="margin-bottom:12px">${filterChips}</div>
        <div style="border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;background:#fff">${rowsHtml}</div>
      </div>`,
      `<small>복원 즉시 원래 고객·견적·품목·마진·계약 테이블로 100% 되살아납니다.</small>${btn('닫기', 'close')}`,
      'wide',
      `조회된 복구 가능 항목 ${items.length}건`
    );
  } catch (err) {
    openDialog(
      '오삭제 복구 보관함 (Convex 100% 원복)',
      `<div class="dialog-body"><div class="empty"><strong>${esc(err.message || '복구 보관함을 불러오지 못했습니다.')}</strong></div></div>`,
      btn('닫기', 'close'),
      'wide'
    );
  }
}

function openDialog(title,body,footer='',cls='',subtitle='',dark=false){
  if(mobileNavOpen) setMobileNav(false);
  if(!restoreFocus) restoreFocus = document.activeElement;
  
  const overlayEl = $('#overlay');
  const existingOverlay = overlayEl?.querySelector('.overlay');
  const existingDialog = existingOverlay?.querySelector('.dialog');

  if (existingDialog) {
    // Already open! Update in-place to avoid re-triggering slide-in animation or resetting scroll
    existingDialog.className = `dialog ${cls}`.trim();
    existingDialog.setAttribute('aria-label', title.replace(/<[^>]*>/g,''));
    
    const head = existingDialog.querySelector('.dialog-head');
    if (head) {
      head.className = `dialog-head ${dark ? 'dark' : ''}`.trim();
      head.innerHTML = `<div><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ''}</div><button class="close" data-action="close" aria-label="닫기">${icon('close')}</button>`;
    }
    
    const prevBody = existingDialog.querySelector('.dialog-body');
    const prevScroll = prevBody ? prevBody.scrollTop : 0;
    
    // Remove all siblings after head
    while (head && head.nextSibling) {
      head.nextSibling.remove();
    }
    
    // Insert new body and footer
    const temp = document.createElement('div');
    temp.innerHTML = `${body}${footer ? `<footer class="dialog-footer">${footer}</footer>` : ''}`;
    while (temp.firstChild) {
      existingDialog.appendChild(temp.firstChild);
    }
    
    const newBody = existingDialog.querySelector('.dialog-body');
    if (newBody && prevScroll) {
      newBody.scrollTop = prevScroll;
    }
    document.body.style.overflow = 'hidden';
    document.body.classList.toggle('fp-print-mode', String(cls).includes('form-preview-dialog'));
    return;
  }
  
  overlayEl.innerHTML = `<div class="overlay"><section class="dialog ${cls}" role="dialog" aria-modal="true" aria-label="${esc(title.replace(/<[^>]*>/g,''))}"><header class="dialog-head ${dark?'dark':''}"><div><h2>${title}</h2>${subtitle?`<p>${subtitle}</p>`:''}</div><button class="close" data-action="close" aria-label="닫기">${icon('close')}</button></header>${body}${footer?`<footer class="dialog-footer">${footer}</footer>`:''}</section></div>`;
  document.body.style.overflow = 'hidden';
  document.body.classList.toggle('fp-print-mode', String(cls).includes('form-preview-dialog'));
  setTimeout(() => $('.dialog .close')?.focus(), 20);
}
function closeDialog(){ 
  if (activeDraftPreview && editor && $('.dialog.preview-drawer')) {
    activeDraftPreview = null;
    renderEditor();
    return;
  }
  activeDraftPreview = null;
  if (detailId && detailTab) {
    markCustomerTabSeen(detailId, detailTab);
  }
  $('#overlay').innerHTML = '';
  document.body.style.overflow = '';
  document.body.classList.remove('fp-print-mode');
  detailId = null;
  detailTab = 'notes';
  restoreFocus?.isConnected && restoreFocus.focus();
  restoreFocus = null;
}
function formDialog(title,fields,submit,subtitle='',extra=''){openDialog(title,`<form id="edit-form" data-submit="${submit}" ${extra}><div class="dialog-body">${fields}</div><div class="dialog-footer">${btn('취소','close')}<button type="submit" class="btn primary">저장하기</button></div></form>`,'','',subtitle)}
function linkRow(label,url,action,id,emptyLabel=label+' 등록'){return url?`<div style="display:flex;gap:6px"><a class="btn soft sm" href="${esc(url)}" target="_blank" rel="noopener noreferrer" style="flex:1">${icon('external')}${label} 바로가기</a><button class="btn sm" type="button" data-action="${action}" data-id="${id}" title="${label} 링크 수정" aria-label="${label} 링크 수정" style="padding:6px 9px">${icon('edit')}</button></div>`:btn(emptyLabel,action,'link','sm block',`data-id="${id}"`)}
function buildQuoteLinkEntryHtml(label, item = { url: '', memo: '' }, idx = 0) {
  const u = String(item?.url || '').trim();
  const m = String(item?.memo || '').trim();
  return `<div class="quote-link-entry" style="padding:12px;border:1px solid var(--line);border-radius:10px;background:#f8fafc;display:flex;flex-direction:column;gap:8px">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
      <strong style="font-size:12px;color:var(--navy)">${esc(label)} 링크 #${idx + 1}</strong>
      <div style="display:flex;gap:6px;align-items:center">
        ${u ? `<a class="btn sm soft" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${icon('external')}열기</a>` : ''}
        <button type="button" class="btn sm danger" data-action="remove-quote-link-row" title="이 링크 삭제">${icon('trash')}삭제</button>
      </div>
    </div>
    <div class="field" style="margin:0"><label style="font-size:11px">URL</label><input class="input" name="quote-link-url" type="text" value="${esc(u)}" placeholder="https://..."></div>
    <div class="field" style="margin:0"><label style="font-size:11px">메모</label><input class="input" name="quote-link-memo" type="text" value="${esc(m)}" placeholder="예: 1차 견적, 발코니 확장 포함안, 수정본 등"></div>
  </div>`;
}

function linkDialog(title,label,url,submit,id,customerName){
  const isQuoteLink=(label==='가견적'||label==='최종견적');
  if (isQuoteLink) {
    const links = parseExternalQuoteLinks(url);
    const list = links.length ? links : [{ url: '', memo: '' }];
    const entriesHtml = list.map((item, idx) => buildQuoteLinkEntryHtml(label, item, idx)).join('');
    openDialog(
      title,
      `<form id="edit-form" data-submit="${submit}" data-id="${id}" data-link-label="${esc(label)}">
        <div class="dialog-body">
          <p class="field-hint" style="margin-bottom:12px">담당자가 연결할 ${esc(label)} 페이지 주소(URL)와 메모를 여러 개 추가해 관리할 수 있습니다. (모바일 견적서 링크와는 별도로 관리됩니다.)</p>
          <div id="quote-link-entries" style="display:flex;flex-direction:column;gap:10px">${entriesHtml}</div>
          <div style="margin-top:12px">
            <button type="button" class="btn soft sm" data-action="add-quote-link-row">${icon('plus')}링크 추가</button>
          </div>
        </div>
        <div class="dialog-footer">
          <button type="button" class="btn" data-action="customer" data-id="${id}">취소</button>
          <button type="submit" class="btn primary">저장하기</button>
        </div>
      </form>`,
      '',
      '',
      `${esc(customerName)} · ${label}`
    );
    return;
  }
  const cleanUrl=String(url||'').trim();
  openDialog(title,`<form id="edit-form" data-submit="${submit}" data-id="${id}"><div class="dialog-body">${field(label+' URL','url',cleanUrl,'text')}<p class="field-hint">이동할 ${label} 페이지 주소(URL)를 입력해 주세요.</p>${cleanUrl?`<div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap"><a class="btn sm" href="${esc(cleanUrl)}" target="_blank" rel="noopener noreferrer">${icon('external')}새 탭에서 열기</a></div>`:''}</div><div class="dialog-footer"><button type="button" class="btn" data-action="customer" data-id="${id}">취소</button><button type="submit" class="btn primary">저장하기</button></div></form>`,'','',`${esc(customerName)} · ${label}`);
}
const _customerDetailInFlight = new Set();

function getCustomerNoteLogs(c) {
  if (!c) return [];
  if (Array.isArray(db.notes[c.id])) return db.notes[c.id];
  if (Array.isArray(c.notes)) return c.notes;
  return [];
}

function getShownCustomerLogs(c, tab) {
  const logs = getCustomerNoteLogs(c);
  if (tab === 'feedback') {
    const fbs = logs.filter(n => n.type === 'feedback' && String(n.text || '').trim());
    if (fbs.length) return fbs;
    if (c.feedback && String(c.feedback).trim() && c.feedback !== '등록된 피드백이 없습니다.') {
      return [{ date: c.feedbackMeta?.date || '', by: c.feedbackMeta?.by || '영업지원팀', text: c.feedback, type: 'feedback' }];
    }
    return [];
  }
  const notes = logs.filter(n => n.type !== 'feedback' && String(n.text || '').trim());
  if (notes.length) return notes;
  if (c.note && String(c.note).trim()) {
    return [{
      date: c.noteMeta?.date || formatShortKstClient(c.createdAt) || (c.date ? c.date.slice(5).replace('-', '.') : ''),
      by: c.noteMeta?.by || (c.owner === '미배정' ? '시스템' : c.owner),
      text: c.note,
      type: 'notes'
    }];
  }
  return [];
}

function renderCustomerNotesHtml(c, tab) {
  const shown = getShownCustomerLogs(c, tab);
  return shown.map(n => {
    const author = n.by || '관리자';
    const delBtn = n.noteId
      ? `<button type="button" class="btn sm ghost" data-action="delete-note" data-id="${c.id}" data-note-id="${esc(n.noteId)}" data-type="${esc(n.type || tab)}" title="삭제" style="margin-left:auto;padding:2px 6px;color:#94a3b8">${icon('trash')}</button>`
      : '';
    return `<div class="note"><div class="avatar">${esc(author.slice(-2))}</div><div class="note-body"><div class="note-meta"><b>${esc(author)}</b><span>${esc(n.date || '')}</span>${n.important ? badge('중요', 'orange') : ''}${delBtn}</div><p>${esc(n.text)}</p></div></div>`;
  }).join('') || `<div class="empty">${tab === 'feedback' ? '등록된 피드백이 없습니다.' : '등록된 상담 이력이 없습니다.'}</div>`;
}

function formatHistoryText(text) {
  let out = String(text || '');
  out = out.replace(/(견적\s*v\d+\s*\([^)]*\)):\s*공급원가[^·]*\(마진[^)]*\)(\s*·\s*.*)?$/, '$1$2');
  out = out.replace(/^((?:가견적|최종견적)\s*v\d+\s*발행)\s*\([^)]*원[^)]*\)$/, '$1');
  return out;
}

function renderCustomerHistoryHtml(c, displayCustCh) {
  const createdKst = formatShortKstClient(c.createdAt) || (c.date ? c.date.slice(5).replace('-', '.') : '');
  const entries = (Array.isArray(db.history[c.id]) && db.history[c.id].length)
    ? db.history[c.id]
    : [
        { date: createdKst, text: '고객 접수 · ' + displayCustCh + (c.adCampaign ? (' (' + c.adCampaign + ')') : ''), by: '시스템' },
        { date: createdKst, text: '담당자 ' + c.owner, by: '운영관리자' }
      ];
  return `<h4>${icon('history')}변경 히스토리</h4>` + entries.map(h => `<div class="history-item"><time>${esc(h.date || '')}</time><p>${esc(formatHistoryText(h.text || ''))}</p><small>${esc(h.by || '관리자')}</small></div>`).join('');
}

const CUSTOMER_TAB_SEEN_KEY = 'kcc_crm_customer_tab_seen_v1';
let _customerTabSeenCache = null;

function getCustomerTabSeenStore() {
  if (_customerTabSeenCache) return _customerTabSeenCache;
  try {
    const raw = localStorage.getItem(CUSTOMER_TAB_SEEN_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    _customerTabSeenCache = (parsed && typeof parsed === 'object') ? parsed : {};
  } catch {
    _customerTabSeenCache = {};
  }
  return _customerTabSeenCache;
}

function getCustomerTabSeenKey(cid, tab) {
  const uname = (typeof getActiveUser === 'function' && getActiveUser()?.username) || 'default';
  return `${uname}:${Number(cid)}:${tab}`;
}

function getCustomerTabSeenAt(cid, tab) {
  const store = getCustomerTabSeenStore();
  return Number(store[getCustomerTabSeenKey(cid, tab)] || 0);
}

function getCustomerTabItems(c, tab) {
  if (!c) return [];
  if (tab === 'notes' || tab === 'feedback') {
    return getShownCustomerLogs(c, tab);
  }
  if (tab === 'quotes') {
    const baseQuotes = (Array.isArray(c.publishedQuotes) && c.publishedQuotes.length)
      ? c.publishedQuotes
      : [c.roughQuote, c.finalQuote].filter(Boolean);
    const inqs = Array.isArray(c.quoteInquiries) ? c.quoteInquiries : [];
    return [...baseQuotes, ...inqs];
  }
  if (tab === 'contract') {
    const cid = Number(c.id);
    const custContracts = (db.contracts || []).filter(k => Number(k.cid) === cid);
    const linkedAppIds = new Set(custContracts.map(k => k.rentalAppId).filter(Boolean));
    const custApps = (db.applications || []).filter(a => Number(a.cid) === cid && !linkedAppIds.has(a.id));
    return [...custContracts, ...custApps];
  }
  if (tab === 'history') {
    return Array.isArray(db.history[c.id]) ? db.history[c.id] : [];
  }
  return [];
}

function getCustomerTabNewCount(c, tab) {
  if (!c) return 0;
  const items = getCustomerTabItems(c, tab);
  if (!items.length) return 0;
  const seenAt = getCustomerTabSeenAt(c.id, tab);
  let count = 0;
  for (const item of items) {
    if (!isNewWithin24h(item)) continue;
    const ms = parseItemTimeMs(item);
    if (Number.isNaN(ms) || ms > seenAt) count++;
  }
  return count;
}

function markCustomerTabSeen(cOrId, tab, minMs = 0) {
  const c = (typeof cOrId === 'object' && cOrId) ? cOrId : findC(cOrId);
  const cid = Number(c?.id || cOrId);
  if (!cid || !tab) return;
  const items = c ? getCustomerTabItems(c, tab) : [];
  let maxItemMs = 0;
  for (const item of items) {
    const ms = parseItemTimeMs(item);
    if (!Number.isNaN(ms) && ms > maxItemMs) maxItemMs = ms;
  }
  const nextSeen = Math.max(Date.now(), maxItemMs, Number(minMs) || 0);
  const store = getCustomerTabSeenStore();
  const key = getCustomerTabSeenKey(cid, tab);
  if (nextSeen <= Number(store[key] || 0)) return;
  store[key] = nextSeen;
  try {
    localStorage.setItem(CUSTOMER_TAB_SEEN_KEY, JSON.stringify(store));
  } catch {}
}

function renderCustomerDetailTabBadgeHtml(c, tab) {
  const cnt = getCustomerTabNewCount(c, tab);
  if (cnt <= 0) return '';
  return `<span class="count count-red" title="신규 ${cnt}건">${cnt}</span>`;
}

function refreshCustomerDetailTabBadges(containerEl, c) {
  if (!containerEl || !c) return;
  containerEl.querySelectorAll('.desktop-detail-tabs .tab, .mobile-detail-tabs .tab').forEach(btnEl => {
    const tabKey = btnEl.dataset.value;
    const existingBadge = btnEl.querySelector('.count.count-red');
    const cnt = getCustomerTabNewCount(c, tabKey);
    if (cnt <= 0) {
      if (existingBadge) existingBadge.remove();
    } else if (existingBadge) {
      existingBadge.textContent = String(cnt);
      existingBadge.title = `신규 ${cnt}건`;
    } else {
      btnEl.insertAdjacentHTML('beforeend', `<span class="count count-red" title="신규 ${cnt}건">${cnt}</span>`);
    }
  });
}

async function loadCustomerDetail(id, options = {}) {
  const cid = Number(id);
  if (!cid || !authToken) return;
  if (_customerDetailInFlight.has(cid) && !options.force) return;
  _customerDetailInFlight.add(cid);
  try {
    const res = await apiFetch('/api/customers/' + cid);
    if (!res.ok) return;
    const data = await res.json();
    const combined = [
      ...(Array.isArray(data.notes) ? data.notes.map(n => ({ ...n, type: 'notes' })) : []),
      ...(Array.isArray(data.feedback) ? data.feedback.map(n => ({ ...n, type: 'feedback' })) : [])
    ].sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    db.notes[cid] = combined;
    if (Array.isArray(data.history)) {
      db.history[cid] = data.history.map(h => ({
        ...h,
        text: h.action && h.text && !String(h.text).startsWith(h.action)
          ? (h.action + ' · ' + h.text)
          : (h.text || h.action || '')
      }));
    }
    const target = findC(cid);
    if (target) {
      const latestNote = combined.find(n => n.type !== 'feedback' && String(n.text || '').trim());
      const latestFb = combined.find(n => n.type === 'feedback' && String(n.text || '').trim());
      if (data.customer) {
        if (typeof data.customer.note === 'string') target.note = data.customer.note;
        if (data.customer.noteMeta !== undefined) target.noteMeta = data.customer.noteMeta;
        if (typeof data.customer.feedback === 'string') target.feedback = data.customer.feedback;
        if (data.customer.feedbackMeta !== undefined) target.feedbackMeta = data.customer.feedbackMeta;
      }
      if (latestNote) {
        target.note = latestNote.text;
        target.noteMeta = { date: latestNote.date, by: latestNote.by };
      }
      if (latestFb) {
        target.feedback = latestFb.text;
        target.feedbackMeta = { date: latestFb.date, by: latestFb.by };
      }
      target.notes = combined;
    }
    save();
    const openWrap = $('.overlay .customer-detail');
    if (openWrap && detailId === cid) {
      const cNow = accessibleC(cid) || findC(cid);
      if (cNow && ['notes', 'feedback'].includes(detailTab)) {
        const contentEl = openWrap.querySelector('.detail-content');
        if (contentEl) contentEl.innerHTML = renderCustomerNotesHtml(cNow, detailTab);
      }
      const histEl = openWrap.querySelector('.detail-history');
      if (cNow && histEl) {
        histEl.innerHTML = renderCustomerHistoryHtml(cNow, getCustomerChannel(cNow));
      }
      if (cNow) {
        refreshCustomerDetailTabBadges(openWrap, cNow);
      }
    }
    const rowsEl = $('#customer-rows');
    if (page === 'customers' && rowsEl) {
      rowsEl.innerHTML = customerRows();
    }
  } catch (err) {
    console.warn('loadCustomerDetail warning:', err);
  } finally {
    _customerDetailInFlight.delete(cid);
  }
}

function openCustomer(id,tab='notes'){const c=accessibleC(id);if(!c)return;const wasAlreadyOpen=Boolean($('.overlay .customer-detail')&&detailId===c.id);detailId=c.id;detailTab=tab;const custContracts=db.contracts.filter(k=>k.cid===c.id);let content='';
if(['notes','feedback'].includes(tab))content=renderCustomerNotesHtml(c,tab);
if(tab==='quotes')content=`
    <div class="quote-stage-grid">
      <div class="quote-stage-card is-rough">
        <div class="qs-head"><b>가견적 (실측 전 예상안)</b>${c.roughQuote?badge('v'+displayQuoteVer(c.roughQuote,c.publishedQuotes)+' 발행완료','orange'):badge('미발행','gray')}</div>
        <div class="qs-price ${c.roughQuote?'':'empty-price'}">${c.roughQuote?won(c.roughQuote.totalPrice):'아직 발행된 가견적이 없습니다'}</div>
        <div class="qs-meta">${c.roughQuote?('발행일 '+esc(c.roughQuote.date)+' · '+(c.roughQuote.viewed?'고객 열람완료':'미열람')):'견적관리 메뉴에서 가견적을 작성해 발행하세요'}</div>
        <div class="qs-actions">
          ${c.roughQuote?btn('가견적 미리보기','preview','eye','sm soft',`data-id="${id}" data-type="가견적"`):''}
          ${c.roughQuote?btn('가견적 발송','send-quote','send','sm primary',`data-id="${id}" data-type="가견적"`):''}
          ${btn(getExternalQuoteUrl(c.roughQuoteUrl)?'링크':'링크 등록','rough-quote-link','link','sm',`data-id="${id}"`)}
        </div>
      </div>
      <div class="quote-stage-card is-final">
        <div class="qs-head"><b>최종견적 (실측 확정안)</b>${c.finalQuote?badge('v'+displayQuoteVer(c.finalQuote,c.publishedQuotes)+' 발행완료','green'):badge('실측 후 확정 대기','gray')}</div>
        <div class="qs-price ${c.finalQuote?'':'empty-price'}">${c.finalQuote?won(c.finalQuote.totalPrice):'아직 발행된 최종견적이 없습니다'}</div>
        <div class="qs-meta">${c.finalQuote?('발행일 '+esc(c.finalQuote.date)+' · '+(c.finalQuote.viewed?'고객 열람완료':'미열람')):'견적관리 메뉴에서 최종견적을 확정 발행하세요'}</div>
        <div class="qs-actions">
          ${c.finalQuote?btn('최종견적 미리보기','preview','eye','sm soft',`data-id="${id}" data-type="최종견적"`):''}
          ${c.finalQuote?btn('최종견적 발송','send-quote','send','sm primary',`data-id="${id}" data-type="최종견적"`):''}
          ${btn(getExternalQuoteUrl(c.finalQuoteUrl)?'링크':'링크 등록','final-quote-link','link','sm',`data-id="${id}"`)}
        </div>
      </div>
    </div>
    <div class="actions" style="margin-bottom:14px">
      ${isPartnerUser()?btn('본사 견적 요청','request-quote','plus','primary sm',`data-id="${id}"`):''}
      ${isHqAdminUser()?btn('견적등록 바로가기','go-quote-editor','plus','primary sm',`data-id="${id}"`)+btn('견적(그린홈) 바로가기','go-quote-editor','plus','soft sm',`data-id="${id}" data-program="greenhome"`):''}
      ${c.quote?btn('문자·카톡 발송창 열기','send-quote','send','sm soft',`data-id="${id}"`)+btn('대표 링크 복사','copy-quote','copy','sm',`data-id="${id}"`):''}
    </div>
    ${(Array.isArray(c.quoteInquiries) && c.quoteInquiries.length) ? `<div style="margin-bottom:14px">${renderQuoteInquiryBox(c, { showCustomerBtn: false })}</div>` : ''}
    ${(c.publishedQuotes&&c.publishedQuotes.length)?`<h4 style="margin:8px 0 10px;font-size:12px">발행 견적 버전 히스토리 (${c.publishedQuotes.length}건)</h4>`+c.publishedQuotes.map(pq=>`<div class="file-card" style="flex-wrap:wrap">${icon('file')}<div style="flex:1;min-width:160px"><b>[v${displayQuoteVer(pq,c.publishedQuotes)} · ${esc(pq.quoteType)}] ${esc(pq.title)}</b><small>${won(pq.totalPrice)} · 발행일 ${esc(pq.date)} · ${pq.viewed?'고객 열람완료':'미열람'}</small></div><div class="actions">${btn('미리보기','preview','eye','sm soft',`data-id="${id}" data-type="${esc(pq.quoteType)}" data-quote-id="${pq.id}"`)}${isHqAdminUser()?btn('견적 수정','go-quote-editor','edit','sm',`data-id="${id}" data-type="${esc(pq.quoteType)}" data-quote-id="${pq.id}"`):''}${btn('발송','send-quote','send','sm',`data-id="${id}" data-type="${esc(pq.quoteType)}" data-quote-id="${pq.id}"`)}</div></div>`).join(''):(c.quote?'':'<div class="notice-text">아직 발행된 견적이 없습니다. 견적관리 메뉴에서 가견적 또는 최종견적을 작성하세요.</div>')}
  `;
if(tab==='contract')content=`${custContracts.map(k=>{
  const isRental = k.type === '렌탈';
  const rApp = (k.rentalAppId ? db.applications.find(a => a.id === k.rentalAppId) : null) || db.applications.find(a => a.id === k.id || Number(a.cid) === Number(k.cid));
  const months = k.rentalPeriodMonths || rApp?.months || 60;
  const monthly = k.rentalMonthlyFee || rApp?.monthly || (k.amount ? Math.round((k.amount * 1.2) / months / 1000) * 1000 : 0);
  const total = k.rentalTotalFee || rApp?.total || (monthly * months) || k.amount;
  const rAppId = k.rentalAppId || rApp?.id || (isRental && String(k.id || '').startsWith('R-') ? k.id : null);
  const rawRentalSt = k.rentalStatus || rApp?.status || '접수완료';
  const rentalStText = RENTAL_STATUS_MAP[rawRentalSt] || rawRentalSt;

  if (isRental) {
    return `<div class="file-card" style="border-left:3px solid #6366f1">
      ${icon('contract')}
      <div style="flex:1">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          ${newLabelHtml(k)}<b>${esc(k.id)}</b>
          ${badge('렌탈', 'purple')}
          ${badge(k.status)}
        </div>
        <div style="margin-top:4px;font-size:13px;color:#3730a3;font-weight:700">
          월 ${won(monthly)} <small style="color:#6366f1;font-weight:500">(${months}개월 분납 · 총 ${won(total)})</small>
        </div>
        <small style="color:#64748b">렌탈 심사: <b>${esc(rentalStText)}</b>${k.createdAtText ? ' · ' + esc(k.createdAtText) : ''}</small>
      </div>
      <div class="actions">
        ${btn('계약보기', 'contract', '', 'sm soft', `data-id="${k.id}"`)}
        ${rAppId ? btn('렌탈심사', 'application', 'file', 'sm purple-btn', `data-id="${rAppId}"`) : ''}
      </div>
    </div>`;
  }

  return `<div class="file-card">
    ${icon('contract')}
    <div style="flex:1">
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
        ${newLabelHtml(k)}<b>${esc(k.id)}</b>
        ${badge(k.type)}
      </div>
      <small>${won(k.amount)} · 수납 ${won(k.paid)}${k.createdAtText ? ' · ' + esc(k.createdAtText) : ''}</small>
    </div>
    ${badge(k.status)}
    ${btn('보기', 'contract', '', 'sm soft', `data-id="${k.id}"`)}
  </div>`;
}).join('')||'<div class="empty">등록된 계약이 없습니다.<div style="margin-top:6px;font-size:12px;color:#64748b">견적 발행 후 <b>[견적관리]</b> 또는 <b>[견적서 보기]</b>에서 금액 자동세팅으로 계약을 등록할 수 있습니다.</div></div>'}<div class="actions" style="margin-top:10px">${btn('견적관리에서 계약 등록','go-quotes-for-customer','file','primary sm',`data-id="${id}"`)}${custContracts.length?btn('계약관리에서 보기','go-customer-contracts','external','sm soft',`data-id="${id}"`):''}</div>`;
if(tab==='files')content=`<div class="notice-text">공사 현장 사진·도면·내관도 링크를 한곳에서 관리합니다.</div><div class="file-card" style="margin-top:15px">${icon('link')}<div style="flex:1"><b>내관도 링크</b><small>${c.drawing?esc(c.drawing):'등록된 내관도 링크가 없습니다.'}</small></div><div class="actions">${c.drawing?`<a class="btn sm soft" href="${esc(c.drawing)}" target="_blank" rel="noopener noreferrer">${icon('external')}바로가기</a>`:''}${btn('관리','drawing','edit','sm',`data-id="${id}"`)}</div></div><div class="field"><label>공사 희망사항</label><textarea id="case-description">${esc(c.description||c.note)}</textarea></div>${btn('공사정보 저장','save-description','check','sm soft',`data-id="${id}"`)}`;

const existingDetail = $('.overlay .customer-detail');
if (existingDetail && detailId === c.id) {
  if (detailTab && detailTab !== tab) {
    markCustomerTabSeen(c, detailTab);
  }
  markCustomerTabSeen(c, tab);
  detailTab = tab;
  existingDetail.dataset.detailTab = tab;
  existingDetail.querySelectorAll('.desktop-detail-tabs .tab, .mobile-detail-tabs .tab').forEach(b => {
    b.classList.toggle('active', b.dataset.value === tab);
  });
  refreshCustomerDetailTabBadges(existingDetail, c);
  const manageToggleBtn = existingDetail.querySelector('[data-action="detail-tab"][data-value="manage"], [data-action="detail-tab"][data-value="notes"]');
  if (manageToggleBtn) {
    manageToggleBtn.dataset.value = tab === 'manage' ? 'notes' : 'manage';
    manageToggleBtn.textContent = tab === 'manage' ? '상담이력 보기' : '상태·링크 변경';
  }
  const contentEl = existingDetail.querySelector('.detail-content');
  if (contentEl) contentEl.innerHTML = content;
  const histEl = existingDetail.querySelector('.detail-history');
  if (histEl) histEl.innerHTML = renderCustomerHistoryHtml(c, getCustomerChannel(c));
  const formEl = existingDetail.querySelector('.note-compose');
  if (['notes', 'feedback'].includes(tab)) {
    const formHtml = `<form class="note-compose" data-submit="note" data-id="${id}" data-type="${tab}"><div class="compose-top"><span>작성자 ${esc(getActiveUser().name)}</span><label><input type="checkbox" name="important"> 중요</label></div><div class="compose-box"><textarea name="note" placeholder="${tab==='notes'?'상담 내용과 다음 진행사항을 기록하세요.':'영업지원팀 피드백을 기록하세요.'}" aria-label="상담 내용" required></textarea><button type="submit" class="btn primary" aria-label="기록 등록">${icon('send')}</button></div></form>`;
    if (formEl) formEl.outerHTML = formHtml;
    else contentEl.insertAdjacentHTML('afterend', formHtml);
  } else if (formEl) {
    formEl.remove();
  }
  return;
}

const canEditQuoteLinks = true;
const isPUser = isPartnerUser();
const productOpts = [...new Set(['창호', '그린홈60', '그린리모델링', '주방', '욕실', c.product].filter(Boolean))];
const partnerOpts = [...new Set(['직영', ...db.partners.map(p => p.name), c.partner].filter(Boolean))];
const partnerFieldHtml = !isPUser
  ? selectField('소속 파트너', 'detail-partner', partnerOpts, c.partner || '직영')
  : `<div class="field"><label for="detail-partner">소속 파트너</label><input class="input" id="detail-partner" value="${esc(c.partner || '직영')}" disabled></div>`;
const rawAddr = String(c.address || '').trim();
const addrMatch = rawAddr.match(/^(.+?\([^)]+\))\s+(.+)$/);
const addrBase = addrMatch ? addrMatch[1] : rawAddr;
const addrDetail = addrMatch ? addrMatch[2] : '';
const adminQuoteEditorSideBtn = isHqAdminUser()
  ? (btn('견적등록 바로가기', 'go-quote-editor', 'plus', 'soft sm block', `data-id="${id}"`) +
     btn('견적(그린홈) 바로가기', 'go-quote-editor', 'plus', 'soft sm block', `data-id="${id}" data-program="greenhome" style="color:#15803d;border-color:#bbf7d0;background:#f0fdf4"`))
  : '';
const adminQuoteEditorFooterBtn = isHqAdminUser()
  ? (btn('견적등록 바로가기', 'go-quote-editor', 'plus', 'sm soft', `data-id="${id}"`) +
     btn('견적(그린홈) 바로가기', 'go-quote-editor', 'plus', 'sm soft', `data-id="${id}" data-program="greenhome" style="color:#15803d;border-color:#bbf7d0;background:#f0fdf4"`))
  : '';
const quoteShortcutBtn = isPartnerUser() ? btn('본사 견적 요청', 'request-quote', 'plus', 'soft sm', `data-id="${id}"`) : '';
const quoteSideShortcutBtn = isPartnerUser() ? btn('본사 견적 요청', 'request-quote', 'plus', 'primary sm block', `data-id="${id}"`) : '';
const displayCustCh = getCustomerChannel(c);
const chDatalist = `<datalist id="ad-channel-presets">${AD_CHANNEL_PRESETS.map(p => `<option value="${esc(p)}"></option>`).join('')}<option value="직접등록"></option></datalist>`;
const body=`<div class="customer-detail" data-detail-tab="${tab}"><div class="mobile-cust-strip">${badge(c.status)}${c.label!=='일반'?badge(c.label,c.label==='긴급'?'red':c.label==='완료'?'green':'orange'):''}<span>담당 ${esc(c.owner)}</span>${c.measure?`<span>· 실측 ${esc(c.measure.slice(5))}</span>`:''}<div style="margin-left:auto;display:flex;gap:6px;align-items:center"><button type="button" class="link-chip" data-action="detail-tab" data-value="${tab==='manage'?'notes':'manage'}" data-id="${id}">${tab==='manage'?'상담이력 보기':'상태·링크 변경'}</button></div></div><div class="tabs mobile-detail-tabs">${[['notes','상담이력'],['feedback','피드백'],['quotes','견적'],['contract','계약·결제'],['files','공사자료'],['manage','상태·링크'],['history','히스토리']].map(([v,l])=>`<button class="tab ${tab===v?'active':''}" data-action="detail-tab" data-value="${v}" data-id="${id}">${l}${renderCustomerDetailTabBadgeHtml(c,v)}</button>`).join('')}</div><aside class="detail-side"><div class="detail-box"><h4>${icon('edit')}고객 기본정보</h4>${field('고객명','detail-name',c.name||'')}${field('연락처','detail-phone',c.phone||'','tel')}<div class="field"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px"><label for="detail-address" style="margin-bottom:0">공사 주소 (기본)</label><button type="button" class="btn secondary sm" data-action="search-detail-address" style="white-space:nowrap">${icon('search','sm')} 주소 검색</button></div><textarea class="input" id="detail-address" name="detail-address" rows="2" placeholder="주소 검색 버튼을 누르거나 직접 입력하세요." style="resize:vertical;min-height:54px;line-height:1.45">${esc(addrBase)}</textarea></div><div class="field"><label for="detail-address-detail">상세 주소 (동·호수 등)</label><input class="input" id="detail-address-detail" name="detail-address-detail" type="text" value="${esc(addrDetail)}" placeholder="예: 101동 1202호, 단독주택 2층 등"></div>${selectField('상품군','detail-product',productOpts,c.product||'창호')}${partnerFieldHtml}</div><div class="detail-box"><h4>${icon('settings')}상태 및 담당자</h4>${selectField('진행구분','detail-status',[...new Set([...getStageNames(),c.status].filter(Boolean))],c.status)}${selectField('진행라벨','detail-label',db.labels.map(l=>l.name),c.label)}${selectField('담당 관리자','detail-owner',getHqOwnerOptions(c.owner),c.owner)}<div class="field"><label for="detail-source" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">유입경로 (채널) <span class="ch-pill ${channelTone(displayCustCh)}">${esc(displayCustCh)}</span></label><input class="input" id="detail-source" name="detail-source" list="ad-channel-presets" value="${esc(displayCustCh)}">${chDatalist}</div>${field('유입 광고캠페인 / 링크명','detail-ad-campaign',c.adCampaign||'')}</div><div class="detail-box"><h4>${icon('calendar')}일정 관리</h4>${field('실측 예정일','detail-measure',c.measure,'date')}${field('시공 예정일','detail-build',c.build,'date')}</div><div class="detail-box links"><h4>${icon('link')}견적 링크 · 내관도</h4><div style="display:flex;flex-direction:column;gap:8px">${quoteLinkSideRow('가견적',c.roughQuoteUrl,'rough-quote-link',id,canEditQuoteLinks)}${quoteLinkSideRow('최종견적',c.finalQuoteUrl,'final-quote-link',id,canEditQuoteLinks)}${linkRow('내관도',c.drawing,'drawing',id,'내관도 관리')}</div></div><div class="detail-box links"><h4>${icon('file')}모바일 견적서</h4><div style="display:flex;flex-direction:column;gap:8px">${quoteSideShortcutBtn}${mobileQuoteSideRow('가견적','가견적',c.roughQuote,id)}${mobileQuoteSideRow('최종견적','최종견적',c.finalQuote,id)}${adminQuoteEditorSideBtn}</div></div><div class="cust-side-actions">${btn('변경사항 저장','save-customer','check','primary block',`data-id="${id}"`)}${custContracts.length?btn('계약관리에서 보기','go-customer-contracts','external','soft block',`data-id="${id}"`):''}</div></aside><section class="detail-center"><div class="tabs desktop-detail-tabs">${[['notes','상담이력'],['feedback','피드백'],['quotes','견적'],['contract','계약·결제'],['files','공사자료']].map(([v,l])=>`<button class="tab ${tab===v?'active':''}" data-action="detail-tab" data-value="${v}" data-id="${id}">${l}${renderCustomerDetailTabBadgeHtml(c,v)}</button>`).join('')}</div><div class="detail-content">${content}</div>${['notes','feedback'].includes(tab)?`<form class="note-compose" data-submit="note" data-id="${id}" data-type="${tab}"><div class="compose-top"><span>작성자 ${esc(getActiveUser().name)}</span><label><input type="checkbox" name="important"> 중요</label></div><div class="compose-box"><textarea name="note" placeholder="${tab==='notes'?'상담 내용과 다음 진행사항을 기록하세요.':'영업지원팀 피드백을 기록하세요.'}" aria-label="상담 내용" required></textarea><button type="submit" class="btn primary" aria-label="기록 등록">${icon('send')}</button></div></form>`:''}</section><aside class="detail-history">${renderCustomerHistoryHtml(c,displayCustCh)}</aside></div>`;
const detailFooter = `<small>고객 상태: ${badge(c.status)}${custContracts.length ? ` · 계약 <b>${custContracts.length}건</b>` : ''} · ${esc(c.product)} · ${esc(c.partner)}</small>${custContracts.length ? btn('계약관리 이동', 'go-customer-contracts', 'external', 'sm soft', `data-id="${id}"`) : ''}${quoteShortcutBtn}${adminQuoteEditorFooterBtn}${c.quote ? btn('모바일 견적 미리보기', 'preview', 'eye', 'sm soft', `data-id="${id}"`) : ''}${btn('변경사항 저장', 'save-customer', 'check', 'primary sm', `data-id="${id}"`)}${btn('닫기', 'close', '', 'sm')}`;
openDialog(`${esc(c.name)} <span style="font-size:11px;font-weight:400;color:#91a6c9;margin-left:8px">No. ${c.id}</span>`,body,detailFooter,'wide',`${esc(c.phone)}　｜　${esc(c.address)}`,true);detailId=c.id;detailTab=tab;
if (!wasAlreadyOpen) loadCustomerDetail(c.id);
}
let _daumPostcodePromise = null;
function loadDaumPostcodeScript() {
  if (window.daum && window.daum.Postcode) return Promise.resolve();
  if (_daumPostcodePromise) return _daumPostcodePromise;
  _daumPostcodePromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[src*="postcode.v2.js"]');
    if (existing) {
      const waitCheck = setInterval(() => {
        if (window.daum && window.daum.Postcode) {
          clearInterval(waitCheck);
          resolve();
        }
      }, 100);
      setTimeout(() => {
        clearInterval(waitCheck);
        if (window.daum && window.daum.Postcode) resolve();
        else reject(new Error('주소 검색 스크립트를 불러오지 못했습니다.'));
      }, 6000);
      return;
    }
    const s = document.createElement('script');
    s.src = 'https://t1.kakaocdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js';
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('주소 검색 스크립트 로드에 실패했습니다.'));
    document.head.appendChild(s);
  });
  return _daumPostcodePromise;
}

function closeAddressSearchModal() {
  const modal = document.getElementById('addr-search-modal');
  if (modal) modal.remove();
}

async function openCustomerAddressSearch(
  targetBaseId = 'cust-address-base',
  focusAfterId = 'cust-address-detail'
) {
  closeAddressSearchModal();
  const modal = document.createElement('div');
  modal.id = 'addr-search-modal';
  modal.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:16px';
  modal.innerHTML = `<div style="width:min(540px,94vw);background:#fff;border-radius:14px;box-shadow:0 24px 60px rgba(15,23,42,.28);overflow:hidden;border:1px solid #e2e8f0" role="dialog" aria-modal="true" aria-label="주소 검색">
    <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:#17243c;color:#fff">
      <strong style="font-size:14px;font-weight:700">주소 검색</strong>
      <button type="button" class="btn sm" data-action="close-addr-search-modal" style="background:rgba(255,255,255,.15);color:#fff;border:0">닫기</button>
    </div>
    <div id="addr-search-modal-body" style="width:100%;height:460px;background:#fff">
      <div style="padding:32px;text-align:center;font-size:13px;color:#64748b">주소 검색창을 불러오는 중입니다...</div>
    </div>
  </div>`;
  modal.addEventListener('click', (ev) => {
    if (ev.target === modal) closeAddressSearchModal();
  });
  document.body.appendChild(modal);

  const body = document.getElementById('addr-search-modal-body');
  if (!body) return;
  try {
    await loadDaumPostcodeScript();
    body.innerHTML = '';
    new window.daum.Postcode({
      width: '100%',
      height: '100%',
      oncomplete: (data) => {
        const zone = data.zonecode ? `[${data.zonecode}] ` : '';
        const road = (data.roadAddress || '').trim();
        const extraParts = [];
        if (data.bname && /[동|로|가]$/.test(data.bname)) extraParts.push(data.bname);
        if (data.buildingName) extraParts.push(data.buildingName);
        const extra = extraParts.length ? ` (${extraParts.join(', ')})` : '';
        const primary = road
          ? `${zone}${road}${extra}`.trim()
          : `${zone}${(data.jibunAddress || data.autoJibunAddress || '').trim()}${extra}`.trim();

        const baseInput = document.getElementById(targetBaseId);
        const focusInput = focusAfterId ? document.getElementById(focusAfterId) : null;
        const infoBox = document.getElementById('cust-addr-extra-info');
        if (baseInput) baseInput.value = primary;
        if (infoBox && targetBaseId === 'cust-address-base') {
          infoBox.hidden = true;
          infoBox.innerHTML = '';
        }
        closeAddressSearchModal();
        if (focusInput) focusInput.focus();
      }
    }).embed(body);
  } catch (err) {
    closeAddressSearchModal();
    toast((err && err.message) || '주소 검색을 열 수 없습니다. 직접 입력해 주세요.');
  }
}

function openNewCustomer(){const activeU=getActiveUser();const isP=isPartnerUser(activeU);formDialog('새 고객 등록',`<div class="notice-text" style="margin-bottom:20px">새 고객 및 공사건을 등록합니다. 광고채널이 있다면 함께 지정해 주세요.</div><div class="field-grid">${field('고객명','name','','text',true)}<div class="field"><label for="phone">연락처 <span>*</span></label><input class="input" id="phone" name="phone" type="tel" value="" placeholder="예: 010-1234-5678" required></div>${selectField('상품군','product',['창호','그린홈60','그린리모델링','주방','욕실'],'창호')}${selectField('담당 상담사','owner',getHqOwnerOptions(),'미배정')}${selectField('소속 파트너','partner',!isP?['직영',...db.partners.map(p=>p.name)]:[activeU.org],!isP?'직영':activeU.org)}<div class="field"><label for="source">유입채널</label><input class="input" id="source" name="source" list="new-cust-ch-list" value="직접등록"><datalist id="new-cust-ch-list">${AD_CHANNEL_PRESETS.map(p=>`<option value="${esc(p)}"></option>`).join('')}<option value="직접등록"></option></datalist></div></div>${field('광고 캠페인 / 상세경로 (선택)','adCampaign','')}<div class="field"><label for="cust-address-base">공사 주소 (검색) <span>*</span></label><div style="display:flex;gap:8px;align-items:center"><input class="input" id="cust-address-base" name="addressBase" type="text" value="" placeholder="주소 검색 버튼을 눌러 주소를 검색하거나 직접 입력하세요." required style="flex:1"><button type="button" class="btn secondary sm" data-action="search-cust-address" style="white-space:nowrap;flex-shrink:0">${icon('search','sm')} 주소 검색</button></div><div id="cust-addr-extra-info" hidden></div><div id="cust-addr-search-wrap" hidden style="margin-top:8px;border:1px solid #cbd5e1;border-radius:8px;overflow:hidden;background:#fff"><div style="display:flex;justify-content:space-between;align-items:center;padding:6px 10px;background:#f8fafc;border-bottom:1px solid #e2e8f0;font-size:12px;font-weight:600;color:#334155"><span>주소 검색 (전국 도로명·지번·건물명)</span><button type="button" class="btn sm soft" data-action="close-cust-addr-search">닫기</button></div><div id="cust-addr-search-body" style="width:100%;height:360px"></div></div></div><div class="field"><label for="cust-address-detail">추가 상세 주소 (동·호수 등)</label><input class="input" id="cust-address-detail" name="addressDetail" type="text" value="" placeholder="예: 101동 1202호, 단독주택 2층 등"></div><div class="field"><label>공사 희망사항</label><textarea name="note" placeholder="공사 범위와 희망 일정을 입력하세요."></textarea></div>`,'customer','고객과 공사건이 함께 생성됩니다.')}

const DAANGN_DEFAULT_SHEET_ID = '1dmgNFAeoS959uLN_nFp4TFEe0qSiAHn-3L7VfUqopf4';

function getDaangnAppsScriptCode() {
  const endpointUrl = (window.location.origin || 'https://kcc-lifen.vercel.app') + '/api/landing/daangn-lead';
  return `// [당근마켓 > 상담리드] 구글 시트 → KCC 어드민 실시간 자동 등록 스크립트
// 설치 방법:
// 1. 구글 시트 상단 메뉴 [확장 프로그램] > [Apps Script] 클릭
// 2. 기존 코드를 지우고 아래 코드를 붙여넣은 뒤 저장(Ctrl+S)
// 3. 좌측 시계 아이콘 [트리거] > [+ 트리거 추가] 클릭:
//    - 실행할 함수: syncDaangnLeadsToAdmin
//    - 이벤트 소스: 스프레드시트에서 / 이벤트 유형: 변경 시 (또는 시간 기반 > 분 타이머 > 1분마다)
// 4. 상단 [실행] 버튼을 한 번 눌러 권한 승인 시 즉시 기존 고객 및 신규 고객이 자동 연동됩니다.

const WEBHOOK_URL = "${endpointUrl}";

function syncDaangnLeadsToAdmin() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  const data = sheet.getDataRange().getDisplayValues();
  if (data.length < 2) return;

  const headers = data[0];
  const rows = [];
  for (let i = 1; i < data.length; i++) {
    const rowValues = data[i];
    if (rowValues.join("").trim() === "") continue;
    const obj = {};
    for (let c = 0; c < headers.length; c++) {
      obj[headers[c] || ("col_" + (c + 1))] = rowValues[c];
    }
    rows.push(obj);
  }

  if (rows.length === 0) return;

  UrlFetchApp.fetch(WEBHOOK_URL, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify({ rows: rows }),
    muteHttpExceptions: true
  });
}`;
}

function openDaangnSyncDialog() {
  const sheetUrl = `https://docs.google.com/spreadsheets/d/${DAANGN_DEFAULT_SHEET_ID}/edit?gid=0#gid=0`;
  const scriptCode = getDaangnAppsScriptCode();
  const body = `
    <div class="notice-text" style="margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
      <div>
        구글 시트에 들어온 당근 리드폼 고객을 <span class="ch-pill ch-daangn">당근마켓</span> <b style="color:#94a3b8">&gt;</b> <span class="ch-campaign-label">상담리드</span> 구분값으로 자동 등록합니다. (중복 연락처 자동 제외 · 디스코드 알림 연동)
      </div>
      <a class="btn sm soft" href="${esc(sheetUrl)}" target="_blank" rel="noopener noreferrer">${icon('external','sm')} 연동된 구글 시트 열기</a>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px 16px;margin-bottom:16px">
      <div style="font-weight:700;font-size:13.5px;color:#0f172a;margin-bottom:6px">방법 1. 구글 시트 링크 공유로 자동 동기화 (가장 간편)</div>
      <p style="font-size:12.5px;color:#475569;margin:0 0 12px;line-height:1.5">
        구글 시트 우측 상단 <b>[공유]</b> 버튼 클릭 → 일반 액세스를 <b>[링크가 있는 모든 사용자 (뷰어)]</b>로 변경해 두시면, 어드민 접속 시 및 아래 버튼 클릭 시 시트의 신규 고객을 자동으로 읽어와 등록합니다.
      </p>
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
        <button type="button" class="btn primary sm" data-action="run-daangn-sheet-sync">${icon('refresh','sm')} 지금 시트에서 신규 고객 가져오기</button>
        <span id="daangn-sync-status" style="font-size:12.5px;color:#475569"></span>
      </div>
    </div>
    <div style="background:#fff7ed;border:1px solid #fed7aa;border-radius:10px;padding:14px 16px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
        <div style="font-weight:700;font-size:13.5px;color:#9a3412">방법 2. 시트 비공개 유지 + 24시간 실시간 푸시 (Apps Script)</div>
        <button type="button" class="btn sm soft" data-action="copy-daangn-apps-script">${icon('copy','sm')} 스크립트 코드 복사</button>
      </div>
      <p style="font-size:12.5px;color:#7c2d12;margin:0 0 10px;line-height:1.5">
        시트를 비공개로 유지하면서 당근 리드폼 고객이 시트에 추가되는 즉시 1초 만에 어드민 + 디스코드로 넣으려면, 시트 상단 <b>[확장 프로그램 &gt; Apps Script]</b>에 아래 코드를 붙여넣고 트리거(<code>변경 시</code> 또는 <code>1분마다</code>)를 추가하세요.
      </p>
      <textarea id="daangn-apps-script-box" class="input" readonly style="font-family:monospace;font-size:11.5px;height:170px;background:#fff;color:#334155;line-height:1.45">${esc(scriptCode)}</textarea>
    </div>
  `;
  openDialog('당근마켓 > 상담리드 구글 시트 자동 연동', body, btn('닫기', 'close', '', 'sm'), 'wide');
}

async function runDaangnSheetSync() {
  const statusEl = document.getElementById('daangn-sync-status');
  if (statusEl) {
    statusEl.style.color = '#2563eb';
    statusEl.textContent = '구글 시트에서 고객 목록을 확인하는 중입니다...';
  }
  try {
    const res = await apiFetch('/api/landing/daangn-lead', {
      method: 'POST',
      body: { action: 'sync_sheet', sheetId: DAANGN_DEFAULT_SHEET_ID, gid: '0' }
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.success === false) {
      const msg = data.error || '구글 시트 동기화 중 오류가 발생했습니다.';
      if (statusEl) {
        statusEl.style.color = '#dc2626';
        statusEl.textContent = msg;
      }
      toast(msg);
      return;
    }
    if (statusEl) {
      statusEl.style.color = '#15803d';
      statusEl.textContent = data.message || `신규 ${data.insertedCount || 0}건 등록 완료 (중복 ${data.skippedCount || 0}건 제외)`;
    }
    toast(data.message || `당근마켓 > 상담리드 동기화 완료 (신규 ${data.insertedCount || 0}건)`);
    if (data.insertedCount > 0) {
      await syncFromServer();
    }
  } catch (err) {
    if (statusEl) {
      statusEl.style.color = '#dc2626';
      statusEl.textContent = '네트워크 오류가 발생했습니다.';
    }
    toast('당근 시트 동기화 요청 중 오류가 발생했습니다.');
  }
}

let custPickerQuery = '';
let custPickerFilter = 'all';
let custPickerPresetType = '';
let custPickerProgramType = 'standard';

function renderCustPickerRows() {
  const q = custPickerQuery.trim().toLowerCase();
  const list = visibleCustomers().filter(c => {
    if (custPickerFilter === 'ready' && c.status !== '가견적요청' && c.quote > 0) return false;
    if (custPickerFilter === 'unquoted' && c.quote > 0) return false;
    if (custPickerFilter === 'quoted' && !(c.quote > 0)) return false;
    if (!q) return true;
    return [c.name, c.phone, c.address, c.product, c.partner, c.owner, String(c.id)]
      .some(v => String(v || '').toLowerCase().includes(q));
  });
  if (!list.length) {
    return `<div class="empty" style="padding:36px 16px">${icon('search')}<strong>검색 조건에 맞는 고객이 없습니다.</strong>다른 고객명·연락처·주소로 검색하거나 새 고객을 먼저 등록해 주세요.</div>`;
  }
  return list.map(c => `
    <button type="button" class="cust-picker-item" data-action="pick-quote-customer" data-id="${c.id}" data-type="${esc(custPickerPresetType)}">
      <div class="cust-picker-avatar">${esc((c.name || '고객').slice(-2))}</div>
      <div class="cust-picker-main">
        <div class="cust-picker-top">
          <b>${esc(c.name)}</b>
          <span class="row-code">No.${c.id}</span>
          ${badge(c.product, c.product === '주방' ? 'purple' : (c.product === '욕실' || c.product === '그린홈60') ? 'green' : '')}
          ${badge(c.status)}
        </div>
        <div class="cust-picker-sub">${esc(c.phone)} · ${esc(c.address)}</div>
        <div class="cust-picker-meta">
          <span>파트너: ${esc(c.partner)}</span>
          <span>담당: ${esc(c.owner)}</span>
          <span>${c.quote > 0 ? ('기존 견적 ' + won(c.quote)) : '견적 미발행'}</span>
        </div>
      </div>
      <span class="btn sm primary cust-picker-cta">${icon('arrow')}선택</span>
    </button>
  `).join('');
}

function openQuoteCustomerPicker(presetType = '', programType = 'standard') {
  if (!canManageQuotes()) {
    toast('견적 작성 권한이 없습니다.');
    return;
  }
  custPickerQuery = '';
  custPickerFilter = 'all';
  custPickerPresetType = presetType || '';
  custPickerProgramType = programType === 'greenhome' ? 'greenhome' : 'standard';
  const allCount = visibleCustomers().length;
  const unquotedCount = visibleCustomers().filter(c => !(c.quote > 0)).length;
  const quotedCount = visibleCustomers().filter(c => c.quote > 0).length;

  const body = `<div class="dialog-body">
    <div class="steps" style="margin:-20px -24px 16px">
      <span class="active"><i>1</i>고객 선택</span>
      <span><i>2</i>엑셀 등록 · 판매가 설정</span>
      <span><i>3</i>모바일 미리보기 · 발행</span>
    </div>
    <div class="cust-picker-search-wrap">
      <div class="search-field" style="flex:1">
        ${icon('search')}
        <input class="input" id="quote-cust-picker-search" type="search" placeholder="고객명, 휴대폰 번호, 현장 주소, 고객번호(No.) 검색..." autocomplete="off">
      </div>
      ${btn('새 고객 등록', 'new-customer', 'plus', 'soft sm')}
    </div>
    <div class="cust-picker-chips" id="quote-cust-picker-chips">
      <button type="button" class="tpl-chip active" data-action="cust-picker-filter" data-value="all">전체 고객 (${allCount})</button>
      <button type="button" class="tpl-chip" data-action="cust-picker-filter" data-value="unquoted">견적 미발행 (${unquotedCount})</button>
      <button type="button" class="tpl-chip" data-action="cust-picker-filter" data-value="quoted">발행 이력 있음 (${quotedCount})</button>
    </div>
    <div class="cust-picker-list" id="quote-cust-picker-list">${renderCustPickerRows()}</div>
  </div>`;

  openDialog(
    '고객 견적서 만들기 · 고객 선택',
    body,
    `<small>견적을 작성할 고객(현장)을 먼저 선택해 주세요.</small>${btn('닫기', 'close')}`,
    'cust-picker-dialog',
    '견적서를 연결할 고객을 검색해 선택하면 견적 편집 화면이 열립니다.'
  );
  setTimeout(() => $('#quote-cust-picker-search')?.focus(), 40);
}

const QUOTE_VARIANT_META = {
  villaz: { key: 'villaz', label: '빌라즈 견적', subLabel: '프리미엄 창호' },
  value: { key: 'value', label: '가성비 견적', subLabel: '합리적인 창호' },
  partial: { key: 'partial', label: '부분견적', subLabel: '부분 시공' }
};

function normalizeEditorVariantKey(vKey) {
  if (vKey === 'value') return 'value';
  if (vKey === 'partial') return 'partial';
  return 'villaz';
}

function createEmptyVariantState(key = 'villaz') {
  const def = QUOTE_VARIANT_META[key] || QUOTE_VARIANT_META.villaz;
  return {
    key: def.key,
    label: def.label,
    subLabel: key === 'partial' ? '' : def.subLabel,
    margin: 100,
    marginScope: 'material',
    discount: 0,
    upfrontDiscount: 0,
    discountAutoCut: true,
    upfrontDiscountAutoCut: true,
    source: '',
    meta: null,
    excelGrandTotal: null,
    excelSubtotal: null,
    items: []
  };
}

function stashActiveEditorVariant() {
  if (!editor || !editor.variants) return;
  const key = normalizeEditorVariantKey(editor.activeVariant);
  const def = QUOTE_VARIANT_META[key];
  const resolvedSubLabel = key === 'partial'
    ? (String(editor.partialSubLabel ?? editor.variants?.partial?.subLabel ?? '').trim() || def.subLabel)
    : def.subLabel;
  editor.variants[key] = {
    key,
    label: def.label,
    subLabel: resolvedSubLabel,
    margin: Number(editor.margin ?? 100),
    marginScope: editor.marginScope === 'all' ? 'all' : 'material',
    discount: Number(editor.discount || 0),
    upfrontDiscount: Number(editor.upfrontDiscount || 0),
    discountAutoCut: editor.discountAutoCut !== false,
    upfrontDiscountAutoCut: editor.upfrontDiscountAutoCut !== false,
    source: editor.source || '',
    meta: editor.meta ? JSON.parse(JSON.stringify(editor.meta)) : null,
    excelGrandTotal: editor.excelGrandTotal ?? null,
    excelSubtotal: editor.excelSubtotal ?? null,
    items: (editor.items || []).map(it => ({
      ...it,
      detail: it.detail ? JSON.parse(JSON.stringify(it.detail)) : undefined
    }))
  };
}

function applyVariantStateToEditor(vKey = 'villaz') {
  if (!editor || !editor.variants) return;
  const key = normalizeEditorVariantKey(vKey);
  const st = editor.variants[key] || createEmptyVariantState(key);
  editor.activeVariant = key;
  editor.margin = Number(st.margin ?? 100);
  editor.marginScope = st.marginScope === 'all' ? 'all' : 'material';
  editor.discount = Number(st.discount || 0);
  editor.upfrontDiscount = Number(st.upfrontDiscount || 0);
  editor.discountAutoCut = st.discountAutoCut !== false;
  editor.upfrontDiscountAutoCut = st.upfrontDiscountAutoCut !== false;
  editor.source = st.source || '';
  editor.meta = st.meta ? JSON.parse(JSON.stringify(st.meta)) : null;
  editor.excelGrandTotal = st.excelGrandTotal ?? null;
  editor.excelSubtotal = st.excelSubtotal ?? null;
  editor.items = (st.items || []).map(it => ({
    ...it,
    detail: it.detail ? JSON.parse(JSON.stringify(it.detail)) : undefined
  }));
}

function activateEditorVariant(vKey) {
  if (!editor) return;
  const nextKey = normalizeEditorVariantKey(vKey);
  if (editor.activeVariant === nextKey) return;
  stashActiveEditorVariant();
  applyVariantStateToEditor(nextKey);
  renderEditor();
}

function calcVariantStateTotal(vState) {
  if (!vState || !Array.isArray(vState.items) || !vState.items.length) {
    return { cost: 0, supplyCost: 0, materialSubtotal: 0, extraSubtotal: 0, sale: 0, vat: 0, originalPrice: 0, discount: 0, total: 0, profit: 0, itemCount: 0 };
  }
  let rawItemsCostSum = 0;
  let materialSubtotal = 0;
  let extraSubtotal = 0;
  for (const it of vState.items) {
    const r = calcEditorItemRow(it, vState.margin ?? 100);
    rawItemsCostSum += r.rawCostTotal;
    if (r.isExtra) extraSubtotal += r.saleTotal;
    else materialSubtotal += r.saleTotal;
  }
  const cost = (vState.excelSubtotal !== null && vState.excelSubtotal !== undefined && Number(vState.excelSubtotal) > 0)
    ? Math.round(Number(vState.excelSubtotal))
    : Math.round(rawItemsCostSum);
  const supplyCost = (vState.excelGrandTotal !== null && vState.excelGrandTotal !== undefined && Number(vState.excelGrandTotal) > 0)
    ? Math.round(Number(vState.excelGrandTotal))
    : (cost + Math.round(cost * 0.1));
  const sale = materialSubtotal + extraSubtotal;
  const vat = Math.round(sale * 0.1);
  const originalPrice = sale + vat;
  const discount = Math.min(originalPrice, Math.max(0, parseNum(vState.discount || 0)));
  const total = Math.max(0, originalPrice - discount);
  const profit = total - supplyCost;
  const upfrontDiscount = Math.min(originalPrice, Math.max(0, parseNum(vState.upfrontDiscount || 0)));
  const greenTotal = Math.max(0, originalPrice - upfrontDiscount);
  const greenProfit = greenTotal - supplyCost;
  return { cost, supplyCost, materialSubtotal, extraSubtotal, sale, vat, originalPrice, discount, total, profit, upfrontDiscount, greenTotal, greenProfit, itemCount: vState.items.length };
}

async function loadQuoteIntoEditor(cid, targetType = '', targetQuoteId = null) {
  if (!editor || Number(editor.cid) !== Number(cid)) return false;
  try {
    const qs = new URLSearchParams();
    if (targetType) qs.set('type', targetType);
    if (targetQuoteId) qs.set('quoteId', String(targetQuoteId));
    const queryStr = qs.toString() ? `?${qs.toString()}` : '';
    const res = await apiFetch('/api/quotes/by-project/' + cid + '/preview' + queryStr);
    if (!res.ok) return false;
    const pData = await res.json();
    if (!editor || Number(editor.cid) !== Number(cid)) return false;
    if (targetType && pData?.is_simulated_type && !targetQuoteId) {
      editor.loadingExisting = false;
      return false;
    }

    const eq = pData?.admin_editor_quote;
    if (eq && Array.isArray(eq.variants) && eq.variants.length) {
      editor.variants = {
        villaz: createEmptyVariantState('villaz'),
        value: createEmptyVariantState('value'),
        partial: createEmptyVariantState('partial')
      };
      editor.partialSubLabel = '';
      for (const sv of eq.variants) {
        const k = normalizeEditorVariantKey(sv.key);
        const def = QUOTE_VARIANT_META[k];
        if (k === 'partial') {
          editor.partialSubLabel = sv.subLabel && sv.subLabel !== def.subLabel ? sv.subLabel : (sv.subLabel || '');
        }
        editor.variants[k] = {
          key: k,
          label: sv.label || def.label,
          subLabel: sv.subLabel || def.subLabel,
          margin: Number(sv.marginRate ?? 100),
          marginScope: sv.marginScope === 'all' ? 'all' : 'material',
          discount: Number(sv.discountAmount || 0),
          upfrontDiscount: Number(sv.upfrontDiscount ?? sv.upfront_discount ?? eq.meta?.upfront_discount ?? 0),
          discountAutoCut: false,
          upfrontDiscountAutoCut: false,
          source: sv.sourceFileName ? `${sv.sourceFileName} (v${eq.type_version || eq.version} 불러옴)` : `기존 ${def.label} (v${eq.type_version || eq.version}) 불러옴`,
          meta: sv.meta || null,
          excelGrandTotal: Number(sv.supplyCost) > 0 ? Number(sv.supplyCost) : null,
          excelSubtotal: Number(sv.totalCost) > 0 ? Number(sv.totalCost) : null,
          items: (sv.items || []).map(it => ({
            name: it.name,
            spec: it.spec || '',
            category: it.category || 'window',
            detail: it.detail,
            qty: Number(it.qty) || 1,
            price: Number(it.price) || 0,
            cost_total: Number(it.cost_total) || 0,
            margin_rate: it.margin_rate !== undefined && it.margin_rate !== null ? Number(it.margin_rate) : (Number(sv.marginRate) || 100)
          }))
        };
      }
      editor.type = eq.quote_type || editor.type || '가견적';
      editor.title = eq.title || editor.title;
      editor.memo = eq.memo || '';
      const firstKey = normalizeEditorVariantKey(eq.variants[0]?.key);
      applyVariantStateToEditor(firstKey);
      editor.loadedFromExisting = true;
      editor.loadingExisting = false;
      stashActiveEditorVariant();
      renderEditor();
      toast(`기존 [${editor.type} v${eq.type_version || eq.version}] 견적(${eq.variants.map(v => v.label).join(' · ')})을 불러왔습니다.`);
      return true;
    }

    if (eq && Array.isArray(eq.items) && eq.items.length) {
      const hasExtraNon100 = eq.items.some(
        it => it.category === 'extra' && Number(it.margin_rate) !== 100 && Number(it.margin_rate) === Number(eq.margin_rate)
      );
      const savedScope = eq.margin_scope || eq.meta?.editor_state?.marginScope;
      const savedSource = eq.source_file || eq.meta?.editor_state?.sourceFileName || '';
      editor.margin = Number(eq.margin_rate ?? 100);
      editor.marginScope = savedScope === 'all' ? 'all' : (savedScope === 'material' ? 'material' : (hasExtraNon100 ? 'all' : 'material'));
      editor.discount = Number(eq.discount_amount) || 0;
      editor.upfrontDiscount = Number(eq.meta?.upfront_discount ?? eq.meta?.editor_state?.upfrontDiscount ?? 0);
      editor.discountAutoCut = false;
      editor.upfrontDiscountAutoCut = false;
      editor.type = eq.quote_type || editor.type || '가견적';
      editor.title = eq.title || editor.title;
      editor.memo = eq.memo || '';
      editor.meta = eq.meta || null;
      editor.source = savedSource
        ? `${savedSource} (v${eq.type_version || eq.version} ${eq.status === 'draft' ? '임시저장본' : eq.quote_type || '가견적'} 불러옴)`
        : `기존 ${eq.status === 'draft' ? '임시저장' : '발행'} 견적 v${eq.type_version || eq.version} (${eq.quote_type || '가견적'}) 불러옴`;
      editor.excelGrandTotal = eq.supply_cost > 0 ? Number(eq.supply_cost) : null;
      editor.excelSubtotal = eq.total_cost > 0 ? Number(eq.total_cost) : null;
      editor.items = eq.items.map(it => ({
        name: it.name,
        spec: it.spec || '',
        category: it.category || 'window',
        detail: it.detail,
        qty: Number(it.qty) || 1,
        price: Number(it.price) || 0,
        cost_total: Number(it.cost_total) || 0,
        margin_rate: it.margin_rate !== undefined && it.margin_rate !== null ? Number(it.margin_rate) : (Number(eq.margin_rate) || 100)
      }));
      editor.loadedFromExisting = true;
      editor.loadingExisting = false;
      stashActiveEditorVariant();
      renderEditor();
      toast(`기존 [${editor.type} v${eq.type_version || eq.version}] 견적과 마진·세부 조건을 불러왔습니다.`);
      return true;
    }

    const qItems = pData?.quote?.items || [];
    if (qItems.length) {
      editor.items = qItems.map(it => ({
        name: it.name,
        spec: it.spec || '',
        category: it.category || 'window',
        detail: it.detail,
        qty: Number(it.quantity) || 1,
        price: Number(it.sale_unit_price) || 0,
        cost_total: Number(it.sale_total) || 0,
        margin_rate: 100
      }));
      editor.excelGrandTotal = null;
      editor.excelSubtotal = null;
      editor.loadingExisting = false;
      renderEditor();
      toast('기존 발행 견적 품목 ' + qItems.length + '건을 불러왔습니다.');
      return true;
    }
  } catch (err) {
    console.error('loadQuoteIntoEditor error:', err);
  }
  if (editor && Number(editor.cid) === Number(cid)) {
    editor.loadingExisting = false;
  }
  return false;
}

function openEditor(id, presetType = '', presetQuoteId = null, programType = 'standard') {
  if (!canManageQuotes()) {
    if (id) {
      audit(id, '견적 작성 요청');
      toast('견적 담당자에게 견적 요청이 기록되었습니다.');
    }
    return;
  }
  const resolvedProg = programType === 'greenhome' ? 'greenhome' : 'standard';
  if (!id) {
    openQuoteCustomerPicker(presetType, resolvedProg);
    return;
  }
  const c = accessibleC(id);
  if (!c) {
    openQuoteCustomerPicker(presetType, resolvedProg);
    return;
  }
  const matchingQuotes = (c.publishedQuotes || []).filter(pq => (pq.programType || 'standard') === resolvedProg);
  const hasExisting = resolvedProg === 'greenhome'
    ? Boolean(matchingQuotes.length > 0 || presetQuoteId)
    : Boolean(c.quote > 0 || c.roughQuote || c.finalQuote || presetQuoteId);
  const initType = presetType || (c.finalQuote ? '최종견적' : (c.roughQuote ? '가견적' : '가견적'));
  editor = {
    cid: c.id,
    programType: resolvedProg,
    activeVariant: 'villaz',
    partialSubLabel: '',
    variants: {
      villaz: createEmptyVariantState('villaz'),
      value: createEmptyVariantState('value'),
      partial: createEmptyVariantState('partial')
    },
    margin: 100,
    marginScope: 'material', // 기본값: 자재만 적용 (기타견적 제외)
    discount: 0,
    upfrontDiscount: 0,
    type: initType,
    source: '',
    title: initType === '최종견적' ? `${c.product} 방문실측 확정 견적서` : `${c.product} 교체 견적서`,
    memo: '',
    meta: null,
    excelGrandTotal: null,
    excelSubtotal: null,
    showLivePreview: false,
    loadingExisting: hasExisting,
    items: []
  };
  renderEditor();
  if (hasExisting) {
    loadQuoteIntoEditor(c.id, presetType || initType, presetQuoteId || (resolvedProg === 'greenhome' && matchingQuotes[0]?.id ? matchingQuotes[0].id : null));
  }
}

function editorTotal() {
  if (!editor) {
    return { cost: 0, supplyCost: 0, materialSubtotal: 0, extraSubtotal: 0, sale: 0, vat: 0, originalPrice: 0, discount: 0, total: 0, profit: 0, upfrontDiscount: 0, greenTotal: 0, greenProfit: 0, netProfitExVat: 0 };
  }
  let rawItemsCostSum = 0;
  let materialSubtotal = 0;
  let extraSubtotal = 0;
  for (const it of (editor.items || [])) {
    const r = calcEditorItemRow(it, editor.margin ?? 100);
    rawItemsCostSum += r.rawCostTotal;
    if (r.isExtra) extraSubtotal += r.saleTotal;
    else materialSubtotal += r.saleTotal;
  }
  const cost = (editor.excelSubtotal !== null && editor.excelSubtotal !== undefined && Number(editor.excelSubtotal) > 0)
    ? Math.round(Number(editor.excelSubtotal))
    : Math.round(rawItemsCostSum);
  const supplyCost = (editor.excelGrandTotal !== null && editor.excelGrandTotal !== undefined && Number(editor.excelGrandTotal) > 0)
    ? Math.round(Number(editor.excelGrandTotal))
    : (cost + Math.round(cost * 0.1));
  const sale = materialSubtotal + extraSubtotal;
  const vat = Math.round(sale * 0.1);
  const originalPrice = sale + vat;
  const discount = Math.min(originalPrice, Math.max(0, parseNum(editor.discount || 0)));
  const total = Math.max(0, originalPrice - discount);
  const profit = total - supplyCost;
  const upfrontDiscount = Math.min(originalPrice, Math.max(0, parseNum(editor.upfrontDiscount || 0)));
  const greenTotal = Math.max(0, originalPrice - upfrontDiscount);
  const greenProfit = greenTotal - supplyCost;
  const netProfitExVat = sale - cost;
  return { cost, supplyCost, materialSubtotal, extraSubtotal, sale, vat, originalPrice, discount, total, profit, upfrontDiscount, greenTotal, greenProfit, netProfitExVat };
}

function calcManwonCutDiscount(originalPrice) {
  const p = Math.max(0, Math.round(Number(originalPrice) || 0));
  if (p < 100000) return 0;
  return p % 100000;
}

function syncEditorAutoCutDiscounts(force = false) {
  if (!editor) return;
  const t = editorTotal();
  const cutAmt = calcManwonCutDiscount(t.originalPrice);
  if (force || editor.discountAutoCut !== false) {
    editor.discount = cutAmt;
    if (force) editor.discountAutoCut = true;
    const dInp = $('#discount-input');
    if (dInp && document.activeElement !== dInp) dInp.value = num(cutAmt);
  }
  if (editor.programType === 'greenhome' && (force || editor.upfrontDiscountAutoCut !== false)) {
    editor.upfrontDiscount = cutAmt;
    if (force) editor.upfrontDiscountAutoCut = true;
    const uInp = $('#upfront-discount-input');
    if (uInp && document.activeElement !== uInp) uInp.value = num(cutAmt);
  }
}

function editorSubtotalsBarHtml(t = editorTotal()) {
  const matCount = (editor?.items || []).filter(it => !isExtraQuoteItem(it)).length;
  const extCount = (editor?.items || []).filter(it => isExtraQuoteItem(it)).length;
  return `<div class="editor-subtotals-chip is-mat">
      <span>자재 총액 (${matCount}건 · 10원절삭 · VAT별도)</span>
      <b>${won(t.materialSubtotal)}</b>
    </div>
    <div class="editor-subtotals-chip is-ext">
      <span>기타견적 (${extCount}건 · D열 기타견적 · VAT별도)</span>
      <b>${won(t.extraSubtotal)}</b>
    </div>
    <div class="editor-subtotals-chip is-sum">
      <span>절삭 공급가 합계 (VAT별도)</span>
      <b>${won(t.sale)}</b>
    </div>`;
}

function editorSummary() {
  stashActiveEditorVariant();
  const t = editorTotal();
  if (editor?.variants) {
    for (const k of ['villaz', 'value', 'partial']) {
      const pillEl = document.getElementById('tab-pill-' + k);
      if (pillEl) {
        const vt = calcVariantStateTotal(editor.variants[k]);
        pillEl.textContent = vt.itemCount ? `${vt.itemCount}건 · ${won(vt.total)}` : '미작성';
        const btnEl = pillEl.closest('.editor-bookmark-tab');
        if (btnEl) btnEl.classList.toggle('has-items', vt.itemCount > 0);
      }
    }
  }
  const profitClass = t.profit >= 0 ? 'is-pos' : 'is-neg';
  const profitSign = t.profit > 0 ? '+' : '';
  const isGreen = editor?.programType === 'greenhome';
  const greenProfitClass = t.greenProfit >= 0 ? 'is-pos' : 'is-neg';
  const greenProfitSign = t.greenProfit > 0 ? '+' : '';
  const up111 = Math.max(0, Math.max(0, t.originalPrice - 5000000) - (t.upfrontDiscount || 0));
  const up222 = Math.max(0, Math.max(0, t.originalPrice - 10000000) - (t.upfrontDiscount || 0));
  const up333 = Math.max(0, Math.max(0, t.originalPrice - 15000000) - (t.upfrontDiscount || 0));
  const origUp111 = Math.max(0, t.originalPrice - 5000000);
  const origUp222 = Math.max(0, t.originalPrice - 10000000);
  const origUp333 = Math.max(0, t.originalPrice - 15000000);
  const ufPreviewEl = $('#editor-green-upfront-preview');
  if (ufPreviewEl) {
    const fmtUfRow = (label, orig, fin) => orig > 0
      ? `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px"><span>${label}</span><span>${t.upfrontDiscount > 0 ? `<del style="color:#94a3b8;margin-right:4px">${won(orig)}</del>` : ''}<b style="color:#166534">${won(fin)}</b></span></div>`
      : `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;color:#94a3b8"><span>${label}</span><span>해당없음</span></div>`;
    ufPreviewEl.innerHTML =
      fmtUfRow('111플랜 선납금', origUp111, up111) +
      fmtUfRow('222플랜 선납금', origUp222, up222) +
      fmtUfRow('333플랜 선납금', origUp333, up333);
  }
  return `
    <div class="summary-supply-box">
      <div class="summary-line">
        <span>공급원가 <small>(엑셀 금액총계 · 발주기준)</small></span>
        <b>${won(t.supplyCost)}</b>
      </div>
      <div class="summary-subline">
        <span>원본 공급가액 (VAT별도)</span>
        <span>${won(t.cost)}</span>
      </div>
    </div>
    <div class="summary-line"><span>자재 총액 <small>(절삭·VAT별도)</small></span><b>${won(t.materialSubtotal)}</b></div>
    <div class="summary-line"><span>기타견적 <small>(절삭·VAT별도)</small></span><b>${won(t.extraSubtotal)}</b></div>
    <div class="summary-line"><span>절삭 공급가액 합계</span><b>${won(t.sale)}</b></div>
    <div class="summary-line"><span>부가세 (10%)</span><b>${won(t.vat)}</b></div>
    <div class="summary-line is-highlight"><span>부가세 포함 총액 <small>(절삭 기준)</small></span><b>${won(t.originalPrice)}</b></div>
    ${t.discount > 0 ? `<div class="summary-line is-discount"><span>일시불 특별 할인</span><b>-${won(t.discount)}</b></div>` : ''}
    <div class="summary-total">
      <span style="font-size:11px;color:#8498b6">${t.discount > 0 ? '일시불 할인 적용 합계' : '일시불 합계금액'}<br><small style="font-weight:400">(VAT 포함)</small></span>
      <b>${won(t.total)}</b>
    </div>
    <div class="summary-profit-box ${profitClass}">
      <div class="summary-profit-header">
        <span class="profit-title">${isGreen ? '① 일시불 예상 마진금액' : '예상 마진금액'}</span>
        <small class="profit-subtitle">(일시불 합계 - 공급원가)</small>
      </div>
      <div class="summary-profit-amount">
        <b>${profitSign}${won(t.profit)}</b>
      </div>
      <div class="summary-subline">
        <span>공급원가·마진은 고객 견적서에 절대 노출되지 않습니다.</span>
      </div>
    </div>
    ${isGreen ? `
    <div class="summary-profit-box ${greenProfitClass}" style="margin-top:8px;border-color:#bbf7d0;background:#f0fdf4">
      <div class="summary-profit-header">
        <span class="profit-title" style="color:#166534">② 그린홈 60 예상 마진금액</span>
        <small class="profit-subtitle">(총액 - 선납금할인 - 원가)</small>
      </div>
      <div class="summary-profit-amount">
        <b style="color:${t.greenProfit >= 0 ? '#15803d' : '#dc2626'}">${greenProfitSign}${won(t.greenProfit)}</b>
      </div>
      <div style="margin-top:6px;padding-top:6px;border-top:1px dashed #bbf7d0;font-size:11px;color:#166534;line-height:1.5">
        <div>· 월 111,000원 <small>(기본122k)</small> : 선납금 <b>${won(up111)}</b></div>
        <div>· 월 222,000원 <small>(기본244k)</small> : 선납금 <b>${won(up222)}</b></div>
        <div>· 월 333,000원 <small>(기본366k)</small> : 선납금 <b>${won(up333)}</b></div>
      </div>
    </div>` : ''}`;
}

function syncEditorLivePreview() {
  if (!editor || !editor.showLivePreview) return;
  const c = findC(editor.cid);
  if (!c) return;
  const t = editorTotal();
  const draftPayload = buildDraftMobileQuote(c, editor, t);
  sessionStorage.setItem('kcc_draft_quote_preview', JSON.stringify(draftPayload));
  const ifr = $('#editor-live-preview-iframe');
  if (ifr?.contentWindow) {
    ifr.contentWindow.postMessage({ type: 'UPDATE_DRAFT_QUOTE', quote: draftPayload }, '*');
  }
}

function renderItemSpecChips(it) {
  const d = it.detail;
  if (!d) return '';
  const chips = [];
  if (d.seq) chips.push(`<span class="item-chip">No.${d.seq}</span>`);
  if (d.location) chips.push(`<span class="item-chip is-loc">${esc(d.location)}</span>`);
  if (d.is_insulation || d.insulation === '단열') {
    chips.push(`<span class="item-chip is-insulation">★단열</span>`);
  }
  if (d.shape) chips.push(`<span class="item-chip">${esc(d.shape)}${d.open_dir ? `(${esc(d.open_dir)})` : ''}</span>`);
  if (d.w && d.h) chips.push(`<span class="item-chip">${esc(d.w)}×${esc(d.h)}mm</span>`);
  if (d.glass) chips.push(`<span class="item-chip is-glass">${esc(d.glass)}</span>`);
  if (d.wrap) chips.push(`<span class="item-chip">랩핑 ${esc(d.wrap)}</span>`);
  if (d.handle && d.handle !== '해당 없음') chips.push(`<span class="item-chip">${esc(d.handle)}</span>`);
  if (d.mesh && d.mesh !== '미포함') chips.push(`<span class="item-chip">${esc(d.mesh)}</span>`);
  if (d.drain && d.drain !== '미적용') chips.push(`<span class="item-chip">${esc(d.drain)}</span>`);
  if (!chips.length) return '';
  return `<div class="item-spec-chips">${chips.join('')}</div>`;
}

function renderEditor() {
  const c = findC(editor.cid);
  if (!c) return;
  syncEditorAutoCutDiscounts();
  stashActiveEditorVariant();
  const t = editorTotal();
  const villazTot = calcVariantStateTotal(editor.variants?.villaz);
  const valueTot = calcVariantStateTotal(editor.variants?.value);
  const partialTot = calcVariantStateTotal(editor.variants?.partial);
  const activeVarKey = normalizeEditorVariantKey(editor.activeVariant);
  const activeVarMeta = QUOTE_VARIANT_META[activeVarKey];
  const activeSubLabel = activeVarKey === 'partial'
    ? (String(editor.partialSubLabel || '').trim() || activeVarMeta.subLabel)
    : activeVarMeta.subLabel;
  const partialTabSub = String(editor.partialSubLabel || '').trim() || '부위 직접 입력';
  if (editor.showLivePreview) {
    const draftPayload = buildDraftMobileQuote(c, editor, t);
    sessionStorage.setItem('kcc_draft_quote_preview', JSON.stringify(draftPayload));
  }
  const isGreenEditor = editor.programType === 'greenhome';
  const livePreviewPage = isGreenEditor ? '/quote-green.html' : '/quote.html';
  const liveIframeSrc = livePreviewPage + '?preview=1&embed=1&draft=1&type=' + encodeURIComponent(editor.type || '가견적') + '&view=quote&device=mobile';

  const meta = editor.meta;
  const metaBannerHtml = meta ? `
    <div class="excel-meta-banner">
      <div class="excel-meta-head">
        <b>${icon('check')}KCC 공식 창호 견적서 기본정보 연동됨</b>
        <span>견적일자 ${esc(meta.quote_date || '-')} · 견적번호 ${esc(meta.kcc_quote_no || '-')}</span>
      </div>
      <div class="excel-meta-grid">
        ${meta.recipient ? `<div><small>견적 수신</small><b>${esc(meta.recipient)}</b></div>` : ''}
        ${meta.site_address ? `<div><small>현장명/주소</small><b>${esc(meta.site_address)}</b></div>` : ''}
        ${meta.valid_period ? `<div><small>견적 유효기간</small><b>${esc(meta.valid_period)}</b></div>` : ''}
        ${meta.build_scheduled_date ? `<div><small>시공 예정일</small><b>${esc(meta.build_scheduled_date)}</b></div>` : ''}
        ${meta.construction_included ? `<div><small>시공 포함 여부</small><b>${esc(meta.construction_included)}</b></div>` : ''}
        ${meta.supplier_name ? `<div><small>공급자 / 담당자</small><b>${esc(meta.supplier_name)}${meta.supplier_manager ? ' · ' + esc(meta.supplier_manager) : ''}</b></div>` : ''}
      </div>
      <div class="field" style="margin:8px 0 0">
        <label for="editor-site-notes" style="font-size:11px">3. 기타 현장 특이사항 (모바일 견적서 안내사항 연동)</label>
        <textarea class="input" id="editor-site-notes" rows="2" style="min-height:54px;font-size:12px" placeholder="현장 특이사항 및 안내 문구">${esc(meta.site_notes || '')}</textarea>
      </div>
    </div>` : '';

  const rowsHtml = editor.items.length
    ? editor.items.map((item, i) => {
        const r = calcEditorItemRow(item, editor.margin ?? 100);
        return `<tr class="${r.isExtra ? 'is-extra' : ''}" data-row-index="${i}">
          <td class="qt-cat-cell" data-label="구분">
            <select class="qt-cat-select" data-item="${i}" data-key="category" aria-label="품목 ${i + 1} 소계 구분">
              <option value="window" ${!r.isExtra ? 'selected' : ''}>자재</option>
              <option value="extra" ${r.isExtra ? 'selected' : ''}>기타견적</option>
            </select>
          </td>
          <td class="qt-item-cell">
            <input class="item-name" aria-label="품목 ${i + 1} 이름" data-item="${i}" data-key="name" value="${esc(item.name)}" placeholder="품목명 입력">
            <input class="item-spec-input" aria-label="품목 ${i + 1} 규격·사양" data-item="${i}" data-key="spec" value="${esc(item.spec || '')}" placeholder="규격·유리·세부 사양">
            ${renderItemSpecChips(item)}
          </td>
          <td class="qt-qty-cell" data-label="수량">
            <input class="money" type="text" inputmode="numeric" data-money="1" aria-label="품목 ${i + 1} 수량" data-item="${i}" data-key="qty" value="${num(r.qty)}">
          </td>
          <td class="qt-price-cell" data-label="원가(VAT별도)">
            <input class="money" type="text" inputmode="numeric" data-money="1" aria-label="품목 ${i + 1} 원가 금액" data-item="${i}" data-key="cost_total" value="${num(Math.round(r.rawCostTotal))}">
          </td>
          <td class="qt-margin-cell" data-label="마진율(%)">
            <div class="qt-margin-wrap">
              <input class="qt-margin-input" type="number" min="0" max="500" step="1" aria-label="품목 ${i + 1} 마진율" data-item="${i}" data-key="margin_rate" value="${r.mRate}">
              <span>%</span>
            </div>
          </td>
          <td class="money qt-total-cell" data-label="절삭 공급가" id="item-total-${i}">
            <b>${won(r.saleTotal)}</b>
            <small>10원절삭 · VAT별도</small>
          </td>
          <td class="qt-del-cell">
            <button type="button" class="icon-btn sm" data-action="remove-quote-item" data-index="${i}" title="품목 삭제" aria-label="품목 ${i + 1} 삭제">${icon('trash')}</button>
          </td>
        </tr>`;
      }).join('')
    : `<tr><td colspan="7"><div class="empty" style="padding:28px 14px">${icon('upload')}<strong>원본 KCC 견적서(XLSX/CSV)를 선택하거나 아래 버튼으로 품목을 추가해 주세요.</strong>파일을 선택하면 모든 창호 사양·10원단위 절삭 금액·모바일 견적 미리보기가 즉시 표시됩니다.</div></td></tr>`;

  const body = `
    <div class="steps">
      <span class="done"><i>1</i>고객 선택 완료</span>
      <span class="active"><i>2</i>원본 등록 · 마진/할인 설정</span>
      <span class="${editor.showLivePreview ? 'active' : ''}"><i>3</i>모바일 미리보기 · 발행</span>
    </div>
    <div class="dialog-body">
      <div class="editor-layout ${editor.showLivePreview ? 'with-live-preview' : ''}">
        <section class="editor-main-col">
          <div class="selected-cust-card">
            <div class="selected-cust-info">
              <div class="avatar">${esc((c.name || '고객').slice(-2))}</div>
              <div>
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  <b>${esc(c.name)} 고객</b>
                  <span class="row-code">No.${c.id}</span>
                  ${badge(c.product, c.product === '주방' ? 'purple' : (c.product === '욕실' || c.product === '그린홈60') ? 'green' : '')}
                  ${badge(c.status)}
                </div>
                <small>${esc(c.phone)} · ${esc(c.address)}</small>
              </div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${c.quote > 0 && !editor.items.length ? btn('기존 발행 품목 불러오기', 'load-existing-quote-items', 'refresh', 'sm soft') : ''}
              ${btn('고객 다시 선택', 'change-quote-customer', 'users', 'sm')}
            </div>
          </div>

          <div class="field-grid" style="margin-top:12px">
            ${selectField('견적 구분 (빌라즈 · 가성비 · 부분견적 탭 통합)', 'quote-type', ['가견적', '최종견적'], editor.type)}
            <div class="field">
              <label for="quote-title">견적서 공통 제목</label>
              <input class="input" id="quote-title" value="${esc(editor.title)}">
            </div>
          </div>
        </section>
      </div>

      <div class="editor-bookmark-wrap">
        <div class="editor-bookmark-bar">
          <div class="editor-bookmark-tabs" role="tablist" aria-label="견적 등급 탭 선택">
            <button type="button" role="tab" aria-selected="${activeVarKey === 'villaz'}" class="editor-bookmark-tab is-villaz ${activeVarKey === 'villaz' ? 'is-active' : ''} ${villazTot.itemCount ? 'has-items' : ''}" data-action="switch-editor-variant" data-variant="villaz">
              <span class="editor-bookmark-dot"></span>
              <span class="editor-bookmark-titles">
                <b>빌라즈 견적</b>
                <small>프리미엄 창호</small>
              </span>
              <span class="editor-bookmark-pill" id="tab-pill-villaz">${villazTot.itemCount ? `${villazTot.itemCount}건 · ${won(villazTot.total)}` : '미작성'}</span>
            </button>
            <button type="button" role="tab" aria-selected="${activeVarKey === 'value'}" class="editor-bookmark-tab is-value ${activeVarKey === 'value' ? 'is-active' : ''} ${valueTot.itemCount ? 'has-items' : ''}" data-action="switch-editor-variant" data-variant="value">
              <span class="editor-bookmark-dot"></span>
              <span class="editor-bookmark-titles">
                <b>가성비 견적</b>
                <small>합리적인 창호</small>
              </span>
              <span class="editor-bookmark-pill" id="tab-pill-value">${valueTot.itemCount ? `${valueTot.itemCount}건 · ${won(valueTot.total)}` : '미작성'}</span>
            </button>
            <button type="button" role="tab" aria-selected="${activeVarKey === 'partial'}" class="editor-bookmark-tab is-partial ${activeVarKey === 'partial' ? 'is-active' : ''} ${partialTot.itemCount ? 'has-items' : ''}" data-action="switch-editor-variant" data-variant="partial">
              <span class="editor-bookmark-dot"></span>
              <span class="editor-bookmark-titles">
                <b>부분견적</b>
                <small id="tab-sub-partial">${esc(partialTabSub)}</small>
              </span>
              <span class="editor-bookmark-pill" id="tab-pill-partial">${partialTot.itemCount ? `${partialTot.itemCount}건 · ${won(partialTot.total)}` : '미작성'}</span>
            </button>
          </div>
          <div class="editor-bookmark-guide">
            <span>1개만 작성 시 단일 견적 · 2개 이상 작성 시 <b>고객 화면에 책갈피 탭</b>으로 함께 발행 (부분견적은 작성 시에만 표시)</span>
            ${editor.items.length ? `<button type="button" class="btn sm soft" data-action="clear-editor-variant" style="padding:4px 9px;font-size:11px">${icon('trash')}${esc(activeVarMeta.label)} 비우기</button>` : ''}
          </div>
        </div>

        <div class="editor-bookmark-sheet">
          <div class="editor-layout ${editor.showLivePreview ? 'with-live-preview' : ''}">
            <section class="editor-main-col">
              ${activeVarKey === 'partial' ? `
                <div class="partial-quote-label-box">
                  <label for="partial-quote-sublabel">어떤 부분 견적인가요? <small>(모바일 견적서 탭·상단 배지에 표시됩니다)</small></label>
                  <input class="input" id="partial-quote-sublabel" value="${esc(editor.partialSubLabel || '')}" placeholder="예: 거실·안방 발코니, 주방창 교체, 안방 이중창 등" maxlength="40">
                </div>
              ` : ''}
              <div class="dropzone ${editor.source ? 'is-loaded' : ''}">
                ${icon('upload')}
                <div style="flex:1">
                  <b id="upload-name">${editor.source ? esc(editor.source) : `[${activeVarMeta.label} · ${activeSubLabel}] KCC 창호 견적서(XLSX/CSV) 선택`}</b>
                  <small>현재 선택된 <b>${esc(activeVarMeta.label)}</b> 탭에 원본 품목·사양이 반영됩니다.</small>
                </div>
            <div style="display:flex;gap:6px;align-items:center">
              <label class="btn sm primary" for="quote-file" style="cursor:pointer">${icon('upload')}파일 선택</label>
              <button type="button" class="btn sm ${editor.showLivePreview ? 'soft' : ''}" data-action="toggle-editor-live-preview">${icon('eye')}${editor.showLivePreview ? '미리보기 접기' : '모바일 미리보기'}</button>
            </div>
            <input type="file" id="quote-file" accept=".csv,.xlsx,.xls" hidden>
          </div>

          ${metaBannerHtml}

          <div class="editor-subtotals-bar" id="editor-subtotals-bar">${editorSubtotalsBarHtml(t)}</div>

          <div class="actions" style="justify-content:space-between;margin:12px 0 8px">
            <b style="font-size:12px">상세 견적 품목 (${editor.items.length}건 · 각 항목 부가세 별도 / 10원단위 절삭)</b>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              ${btn('자재 추가', 'add-item', 'plus', 'sm', 'data-cat="window"')}
              ${btn('기타견적 추가', 'add-item', 'plus', 'sm soft', 'data-cat="extra"')}
              ${btn('CSV 샘플', 'sample-csv', 'download', 'sm')}
            </div>
          </div>

          <div class="table-wrap">
            <table class="quote-table quote-table-v2">
              <thead>
                <tr>
                  <th style="width:86px">소계구분</th>
                  <th>품목명 / 세부 사양</th>
                  <th style="width:68px">수량</th>
                  <th style="width:124px">원가(VAT별도)</th>
                  <th style="width:94px">마진율</th>
                  <th style="width:132px">절삭 공급가</th>
                  <th style="width:42px"></th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
          <div class="notice-text" style="margin-top:14px">
            <b>산출 기준 안내:</b> 엑셀의 금액 총계(부가세 포함)는 발주용 <b>공급원가</b>로 정확히 보존되며, 고객용 각 항목 금액은 마진율(기본 100%) 반영 후 <b>10원단위를 절삭</b>해 자재 총액·기타견적 소계 및 부가세 포함 총액으로 깔끔하게 표시됩니다.
          </div>
        </section>

        <aside class="summary-box">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px">
            <h3 style="margin:0">${esc(activeVarMeta.label)} 설정</h3>
            <span class="badge ${activeVarKey === 'villaz' ? 'orange' : (activeVarKey === 'partial' ? 'blue' : 'green')}" id="summary-var-sublabel">${esc(activeSubLabel)}</span>
          </div>
          <div class="margin-scope-box" style="margin-bottom:12px;background:#f5f8fd;border:1px solid #d9e4f5;border-radius:8px;padding:9px 10px">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
              <label style="font-size:11px;font-weight:700;color:#2c3e55">마진율 적용 대상</label>
              <span class="badge ${editor.marginScope !== 'all' ? 'blue' : 'gray'}" style="font-size:10px">${editor.marginScope !== 'all' ? '자재만' : '전체'}</span>
            </div>
            <div style="display:flex;gap:5px">
              <button type="button" class="btn sm ${editor.marginScope !== 'all' ? 'primary' : 'soft'}" style="flex:1;padding:5px 8px;font-size:11px" data-action="set-margin-scope" data-value="material">자재에만 적용</button>
              <button type="button" class="btn sm ${editor.marginScope === 'all' ? 'primary' : 'soft'}" style="flex:1;padding:5px 8px;font-size:11px" data-action="set-margin-scope" data-value="all">전체 항목 적용</button>
            </div>
            <small style="display:block;margin-top:6px;font-size:10px;color:#6d7f98;line-height:1.35">
              ${editor.marginScope !== 'all' ? '<b>자재(창호)</b>에만 마진율이 적용되며, D열 기타견적(철거·양중 등)은 원가(100%)로 유지됩니다.' : '기타견적을 포함한 <b>전체 항목</b>에 동일한 마진율이 적용됩니다.'}
            </small>
          </div>

          <label class="field-hint" for="margin-input">${editor.marginScope !== 'all' ? '자재 마진율 설정' : '일괄 마진율 설정'} (기본 100% = 원가 1.0배)</label>
          <div class="margin-control">
            <input class="input" type="number" id="margin-input" min="0" max="500" step="1" value="${editor.margin}">
            <span>%</span>
          </div>
          <input id="margin-range" type="range" min="50" max="200" step="1" value="${Math.min(200, Math.max(50, editor.margin))}" aria-label="마진율 슬라이더">
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin:6px 0 12px">
            <button type="button" class="btn sm ${editor.marginScope !== 'all' ? 'soft' : ''}" style="flex:1" data-action="apply-margin-material">자재만 적용</button>
            <button type="button" class="btn sm ${editor.marginScope === 'all' ? 'soft' : ''}" style="flex:1" data-action="apply-margin-all">전체 적용</button>
            <button type="button" class="btn sm" data-action="reset-margin-100">100% 초기화</button>
          </div>
          <div style="margin:6px 0 12px;padding:10px;border:1px solid #dbe4f2;border-radius:8px;background:#f8fafc">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px">
              <span style="font-size:11px;font-weight:800;color:#1e293b">① 일시불 가격 / 할인 설정</span>
              <button type="button" class="btn sm soft" style="padding:3px 7px;font-size:10.5px" data-action="apply-discount-manwon-cut">만원단위 절삭</button>
            </div>
            <div class="field" style="margin:0">
              <label for="discount-input" style="font-size:11px">일시불 특별 할인 금액 (고객 견적서 표시)</label>
              <input class="input money" type="text" id="discount-input" inputmode="numeric" data-money="1" value="${num(editor.discount || 0)}" placeholder="0">
            </div>
          </div>
          ${isGreenEditor ? `
          <div style="margin:0 0 12px;padding:10px;border:1px solid #bbf7d0;border-radius:8px;background:#f0fdf4">
            <div style="font-size:11px;font-weight:800;color:#166534;margin-bottom:6px">② 그린홈 60 / 선납금 특별 할인 설정</div>
            <div class="field" style="margin:0">
              <label for="upfront-discount-input" style="font-size:11px;color:#166534">선납금 특별 할인지원</label>
              <input class="input money" type="text" id="upfront-discount-input" inputmode="numeric" data-money="1" value="${num(editor.upfrontDiscount || 0)}" placeholder="0">
            </div>
            <div style="display:flex;gap:4px;margin-top:6px">
              <button type="button" class="btn sm soft" style="flex:1;padding:4px 6px;font-size:11px" data-action="set-upfront-discount" data-value="0">0원</button>
              <button type="button" class="btn sm soft" style="flex:1;padding:4px 6px;font-size:11px" data-action="set-upfront-discount" data-value="100000">10만</button>
              <button type="button" class="btn sm soft" style="flex:1;padding:4px 6px;font-size:11px" data-action="set-upfront-discount" data-value="200000">20만</button>
              <button type="button" class="btn sm primary" style="flex:1;padding:4px 6px;font-size:11px" data-action="set-upfront-discount" data-value="300000">30만</button>
            </div>
            <div id="editor-green-upfront-preview" style="margin-top:8px;padding:7px 8px;border-radius:6px;background:#ffffff;border:1px solid #bbf7d0;font-size:11px;line-height:1.55;color:#166534"></div>
            <small style="display:block;margin-top:5px;font-size:10px;color:#15803d;line-height:1.35">기본 월 납부금 122k/244k/366k → 10% 지원 111k/222k/333k 자동 적용</small>
          </div>` : ''}
          <div id="quote-summary">${editorSummary()}</div>
        </aside>

        ${editor.showLivePreview ? `
        <aside class="editor-live-preview-pane" id="editor-live-preview-pane">
          <div class="editor-live-preview-head">
            <div>
              <b>고객 모바일 견적서 실시간 미리보기</b>
              <small>항목·마진율·일시불 할인 변경 시 즉시 반영됩니다</small>
            </div>
            <button type="button" class="btn sm" data-action="editor-preview" data-type="${esc(editor.type || '가견적')}">${icon('external')}크게 보기</button>
          </div>
          <div class="editor-live-phone-wrap">
            <iframe id="editor-live-preview-iframe" title="모바일 견적서 실시간 미리보기" src="${liveIframeSrc}"></iframe>
          </div>
        </aside>` : ''}
          </div>
        </div>
      </div>
    </div>`;

  const footer = `
    <small>${esc(c.name)} 고객 · 공급원가 및 마진 정보는 고객에게 비공개 처리되며 모든 내역은 Convex에 영구 보관됩니다.</small>
    ${btn('취소', 'close')}
    ${btn(editor.showLivePreview ? '미리보기 접기' : '실시간 미리보기', 'toggle-editor-live-preview', 'eye', 'soft')}
    ${btn('전체화면 미리보기', 'editor-preview', 'external', 'soft', `data-type="${esc(editor.type || '가견적')}"`)}
    ${btn('임시저장 (서버보관)', 'save-quote-draft', 'check', 'secondary')}
    ${btn('견적 발행하기', 'publish-quote', 'send', 'primary')}`;

  openDialog(
    isGreenEditor ? '고객 견적서 만들기 (그린홈 60 전용)' : '고객 견적서 만들기',
    body,
    footer,
    'quote-dialog' + (editor.showLivePreview ? ' has-live-preview' : ''),
    `${esc(c.name)} (No.${c.id}) · ${esc(c.address)}`
  );
  if (isGreenEditor) {
    const sumBox = $('#quote-summary');
    if (sumBox) sumBox.innerHTML = editorSummary();
  }
}
function quoteMarkup(c,q=null){const total=q?.total||c.quote,items=q?.items||[{name:c.product+' 맞춤 시공',qty:1},{name:'철거 · 설치 및 마감',qty:1}];return `<div class="phone-preview"><div class="phone-top"><div class="phone-brand" style="display:flex;align-items:center;gap:6px"><img src="${ADMIN_LOGO_URL}" alt="KCC 홈씨씨" style="height:18px;width:auto;vertical-align:middle;display:inline-block;object-fit:contain"><span>· 나의 공사 견적</span></div><h2>${esc(c.name)}님을 위한<br>더 편안한 우리 집.</h2><p>${esc(c.address)}<br>${esc(q?.title||c.product+' 교체 견적')} · ${q?.type||'가견적'}</p></div><div class="phone-body"><div class="phone-price">고객 견적금액<strong>${won(total)}</strong><small>부가세 포함 · 현장 실측 및 공사 조건에 따라 변경 가능</small></div><section class="phone-block"><h4>공사 내용</h4>${items.map(i=>`<div class="summary-line"><span>${esc(i.name)}</span><b>${i.qty}식</b></div>`).join('')}</section><section class="phone-block"><h4>원하시는 방법으로 진행하세요.</h4><div class="phone-actions">${btn('상담 요청','mobile-consult','phone','',`data-id="${c.id}"`)}${btn('실측 신청','schedule','calendar','soft',`data-id="${c.id}"`)}</div><div class="divider" style="margin:15px 0"></div><div class="summary-line"><span>렌탈 신청</span><b>조건 확인 후 상담</b></div><p class="field-hint">월 납부금과 기간은 렌탈사 최종 조건에 따라 확정됩니다.</p>${btn('렌탈 신청 체험','rental-start','arrow','primary block',`data-id="${c.id}"`)}</section><p style="text-align:center;font-size:9px;color:#a8b3c3">(주)라이프앤조이 · KCC홈씨씨 파트너<br>고객 화면 미리보기 · 실제 신청 및 결제 미연결</p></div></div>`}
function openPreview(id, q = null, viewMode = 'quote', preferredType = '', quoteId = null, programType = '') {
  const c = accessibleC(id);
  if (!c) return;
  if (!q && !c.quote && !(Array.isArray(c.publishedQuotes) && c.publishedQuotes.length > 0)) {
    toast('발행된 견적이 없습니다.');
    return;
  }
  quotePreviewId = c.id;
  previewViewMode = viewMode;
  activeDraftPreview = q || null;
  previewQuoteId = quoteId || null;
  previewQuoteType = preferredType || (q ? (q.type || '가견적') : (c.quoteType || (c.finalQuote ? '최종견적' : '가견적')));
  const matchedPq = quoteId && Array.isArray(c.publishedQuotes)
    ? c.publishedQuotes.find(pq => Number(pq.id) === Number(quoteId) || Number(pq.version) === Number(quoteId))
    : null;
  const resolvedProg = programType || q?.programType || matchedPq?.programType || (page === 'greenQuotes' ? 'greenhome' : 'standard');
  const previewPagePath = resolvedProg === 'greenhome' ? '/quote-green.html' : '/quote.html';

  let iframeSrc = '';
  if (q) {
    const draftClone = { ...q, type: previewQuoteType, programType: resolvedProg };
    const draftPayload = buildDraftMobileQuote(c, draftClone, draftClone);
    sessionStorage.setItem('kcc_draft_quote_preview', JSON.stringify(draftPayload));
    iframeSrc = previewPagePath + '?preview=1&embed=1&draft=1&type=' + encodeURIComponent(previewQuoteType) + '&view=' + encodeURIComponent(previewViewMode) + '&device=' + encodeURIComponent(previewDeviceWidth);
  } else {
    const fallbackTotal = Number((previewQuoteType === '최종견적' ? c.finalQuote?.totalPrice : c.roughQuote?.totalPrice) || c.quote) || 0;
    const fallbackSale = trunc10(Math.round(fallbackTotal / 1.1));
    const fallbackPayload = buildDraftMobileQuote(
      c,
      {
        programType: resolvedProg,
        margin: 100,
        discount: 0,
        upfrontDiscount: Number(matchedPq?.upfrontDiscount || 0),
        type: previewQuoteType,
        title: (c.product || '창호') + ' ' + previewQuoteType,
        items: [
          { name: (c.product || '창호') + ' 맞춤 시공 패키지', spec: '현장 맞춤 규격', category: 'window', qty: 1, cost_total: fallbackSale, margin_rate: 100 }
        ]
      },
      { total: fallbackTotal, originalPrice: fallbackTotal, materialSubtotal: fallbackSale, extraSubtotal: 0, sale: fallbackSale, vat: fallbackTotal - fallbackSale }
    );
    sessionStorage.setItem('kcc_fallback_quote_preview', JSON.stringify(fallbackPayload));
    const qIdParam = previewQuoteId ? ('&quoteId=' + encodeURIComponent(previewQuoteId)) : '';
    iframeSrc = previewPagePath + '?preview=1&embed=1&projectId=' + encodeURIComponent(c.id) + '&type=' + encodeURIComponent(previewQuoteType) + qIdParam + '&view=' + encodeURIComponent(previewViewMode) + '&device=' + encodeURIComponent(previewDeviceWidth);
  }

  const publicLink = previewPagePath;

  const roughLabel = q
    ? '가견적 초안'
    : ('가견적' + (c.roughQuote ? '<em>' + won(c.roughQuote.totalPrice) + '</em>' : '<em>예시</em>'));
  const finalLabel = q
    ? '최종견적 초안'
    : ('최종견적' + (c.finalQuote ? '<em>' + won(c.finalQuote.totalPrice) + '</em>' : '<em>예시</em>'));

  const toolbar = '<div class="preview-toolbar">' +
    '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">' +
      '<span style="font-size:11px;font-weight:700;color:#41536d">견적 구분</span>' +
      '<div class="seg-group">' +
        '<button type="button" class="seg-btn ' + (previewQuoteType === '가견적' ? 'rough-active active' : '') + '" data-action="prev-quote-type" data-value="가견적">' + roughLabel + '</button>' +
        '<button type="button" class="seg-btn ' + (previewQuoteType === '최종견적' ? 'final-active active' : '') + '" data-action="prev-quote-type" data-value="최종견적">' + finalLabel + '</button>' +
      '</div>' +
      '<span style="font-size:11px;font-weight:700;color:#41536d;margin-left:4px">화면</span>' +
      '<div class="seg-group">' +
        '<button type="button" class="seg-btn ' + (previewViewMode === 'quote' ? 'active' : '') + '" data-action="prev-view" data-value="quote">견적서 본문</button>' +
        '<button type="button" class="seg-btn ' + (previewViewMode === 'login' ? 'active' : '') + '" data-action="prev-view" data-value="login">고객 로그인창</button>' +
      '</div>' +
    '</div>' +
    '<div style="display:flex;align-items:center;gap:8px">' +
      '<div class="seg-group hide-on-mobile">' +
        '<button type="button" class="seg-btn ' + (previewDeviceWidth === 'mobile' ? 'active' : '') + '" data-action="prev-width" data-value="mobile">모바일 (390px)</button>' +
        '<button type="button" class="seg-btn ' + (previewDeviceWidth === 'wide' ? 'active' : '') + '" data-action="prev-width" data-value="wide">PC 와이드</button>' +
      '</div>' +
      (!q ? '<button type="button" class="btn sm purple-btn" data-action="new-contract" data-id="' + c.id + '" data-quote-type="' + esc(previewQuoteType) + '" data-from="preview">' + icon('contract') + '계약 등록</button>' : '') +
      (!q ? '<button type="button" class="btn sm" id="preview-open-ext" data-action="open-customer-window" data-id="' + c.id + '" data-type="' + esc(previewQuoteType) + '"' + (previewQuoteId ? ' data-quote-id="' + previewQuoteId + '"' : '') + '>' + icon('external') + '고객창 열기</button>' : '') +
    '</div>' +
  '</div>' + buildPreviewBannerHtml(c, q, previewQuoteType);

  const body = toolbar + '<div class="dialog-body preview-stage">' +
    '<div id="crm-preview-frame" class="mobile-iframe-frame ' + (previewDeviceWidth === 'wide' ? 'wide-mode' : '') + '">' +
      '<iframe id="crm-quote-iframe" title="모바일 견적서 미리보기" src="' + iframeSrc + '"></iframe>' +
    '</div>' +
  '</div>';

  const footer = q
    ? '<small>작성 중인 [' + esc(previewQuoteType) + '] 미리보기입니다. 상단에서 가견적/최종견적 표기를 전환해 확인할 수 있습니다.</small>' +
      btn('견적 편집으로', 'back-editor', 'edit') +
      btn('이 내용으로 발행하기', 'publish-quote', 'send', 'primary') +
      btn('닫기', 'close')
    : '<small>현재 열람 중인 <b>[' + esc(previewQuoteType) + ']</b> 금액으로 바로 계약을 등록하거나 고객에게 발송할 수 있습니다.</small>' +
      '<button class="btn purple-btn" id="preview-contract-btn" data-action="new-contract" data-id="' + c.id + '" data-quote-type="' + esc(previewQuoteType) + '" data-from="preview">' + icon('contract') + esc(previewQuoteType) + ' 금액으로 계약 등록</button>' +
      '<button class="btn" id="preview-copy-btn" data-action="copy-quote" data-id="' + c.id + '" data-type="' + esc(previewQuoteType) + '">' + icon('link') + esc(previewQuoteType) + ' 링크 복사</button>' +
      (isHqAdminUser() ? btn('견적 수정', 'go-quote-editor', 'edit', '', `data-id="${c.id}" data-type="${esc(previewQuoteType)}" data-program="${esc(resolvedProg)}"${previewQuoteId ? ` data-quote-id="${previewQuoteId}"` : ''}`) : '') +
      '<button class="btn primary" id="preview-send-btn" data-action="send-quote" data-id="' + c.id + '" data-type="' + esc(previewQuoteType) + '">' + icon('send') + esc(previewQuoteType) + ' 문자·카톡 발송</button>' +
      btn('닫기', 'close');

  openDialog(
    '고객용 모바일 견적서 미리보기 (가견적 · 최종견적)',
    body,
    footer,
    'preview-drawer' + (previewDeviceWidth === 'wide' ? ' wide-drawer' : ''),
    esc(c.name) + ' 고객 · 본인 이름/휴대폰 로그인 보호 적용',
    true
  );

  const ifr = $('#crm-quote-iframe');
  if (ifr) {
    ifr.addEventListener('load', () => {
      ifr.contentWindow?.postMessage({ type: 'SET_PREVIEW_DEVICE', device: previewDeviceWidth }, '*');
      ifr.contentWindow?.postMessage({ type: 'SET_PREVIEW_VIEW', view: previewViewMode }, '*');
    });
  }
}
function calcRentalAutoUpfrontClient(quoteTotal, monthlyFee) {
  const total = Math.max(0, Number(quoteTotal) || 0);
  const mo = Math.max(0, Number(monthlyFee) || 111000);
  if (mo === 111000) return Math.max(0, total - 5000000);
  if (mo === 222000) return Math.max(0, total - 10000000);
  if (mo === 333000) return Math.max(0, total - 15000000);
  return Math.max(0, total - Math.round((mo / 111000) * 5000000));
}

function renderQuotePricePresetsHtml(c, activeAmount = 0) {
  if (!c) return '';
  const chips = [];
  if (c.finalQuote && Number(c.finalQuote.totalPrice) > 0) {
    const amt = Number(c.finalQuote.totalPrice);
    chips.push(`<button type="button" class="quote-price-preset-chip ${Number(activeAmount) === amt ? 'is-selected' : ''}" data-action="apply-quote-price" data-value="${amt}">최종견적 <b>${won(amt)}</b> 적용</button>`);
  }
  if (c.roughQuote && Number(c.roughQuote.totalPrice) > 0) {
    const amt = Number(c.roughQuote.totalPrice);
    chips.push(`<button type="button" class="quote-price-preset-chip ${Number(activeAmount) === amt && !(c.finalQuote && Number(c.finalQuote.totalPrice) === amt) ? 'is-selected' : ''}" data-action="apply-quote-price" data-value="${amt}">가견적 <b>${won(amt)}</b> 적용</button>`);
  }
  if (!chips.length && Number(c.quote) > 0) {
    const amt = Number(c.quote);
    chips.push(`<button type="button" class="quote-price-preset-chip is-selected" data-action="apply-quote-price" data-value="${amt}">발행견적 <b>${won(amt)}</b> 적용</button>`);
  }
  if (!chips.length) {
    return `<div class="quote-price-preset-empty">아직 발행된 견적이 없습니다. 금액을 직접 입력하거나 견적관리에서 견적 발행 후 자동 세팅할 수 있습니다.</div>`;
  }
  return `<div class="quote-price-preset-row"><span class="preset-lbl">견적 금액 자동세팅:</span>${chips.join('')}</div>`;
}

function syncContractFormUI(recalcAmounts = false, sourceField = '') {
  const form = $('#edit-form[data-submit="contract"], #edit-form[data-submit="edit-contract-payment"]');
  if (!form) return;
  const isEditMode = form.dataset.submit === 'edit-contract-payment';
  const cat = ($('#contract-pay-category', form)?.value || 'cash').toLowerCase();
  $$('[data-action="select-contract-pay-cat"]', form).forEach(b => {
    b.classList.toggle('is-active', b.dataset.value === cat);
  });

  const secCash = $('#pay-sec-cash', form);
  const secCard = $('#pay-sec-card', form);
  const secRental = $('#pay-sec-rental', form);
  const secGreen = $('#pay-sec-green', form);
  if (secCash) secCash.hidden = cat !== 'cash';
  if (secCard) secCard.hidden = cat !== 'card';
  if (secRental) secRental.hidden = cat !== 'rental';
  if (secGreen) secGreen.hidden = cat !== 'green';

  const quoteTotal = Math.max(0, parseNum($('#contract-quote-total', form)?.value || 0));
  const halfAmt = Math.round(quoteTotal / 2);
  const remHalf = Math.max(0, quoteTotal - halfAmt);

  // 현금 섹션 동기화
  const cashOpt = $('input[name="cashOption"]:checked', form)?.value || 'full';
  const cashFullWrap = $('#cash-full-wrap', form);
  const cashSplitWrap = $('#cash-split-wrap', form);
  const cashPriorWrap = $('#cash-prior-wrap', form);
  if (cashFullWrap) cashFullWrap.hidden = cashOpt !== 'full';
  if (cashSplitWrap) cashSplitWrap.hidden = cashOpt === 'full';
  if (cashPriorWrap) cashPriorWrap.hidden = cashOpt !== 'balance';

  if (recalcAmounts) {
    const cfEl = $('#cash-full-amount', form);
    const cdEl = $('#cash-deposit-amount', form);
    const cbEl = $('#cash-balance-amount', form);
    if (cfEl && sourceField !== 'cash-full') cfEl.value = num(quoteTotal);
    if (sourceField === 'cash-deposit' && cdEl && cbEl) {
      const dVal = Math.min(quoteTotal, Math.max(0, parseNum(cdEl.value)));
      cbEl.value = num(Math.max(0, quoteTotal - dVal));
    } else if (sourceField !== 'cash-balance' && sourceField !== 'cash-full') {
      if (cdEl) cdEl.value = num(halfAmt);
      if (cbEl) cbEl.value = num(remHalf);
    }
  }
  const cashPaidChk = $('#cash-paid-now', form);
  const cashDateWrap = $('#cash-paid-date-wrap', form);
  if (cashDateWrap && cashPaidChk) cashDateWrap.hidden = !cashPaidChk.checked;

  // 카드 섹션 동기화
  const cardOpt = $('input[name="cardOption"]:checked', form)?.value || 'full';
  const cardFullWrap = $('#card-full-wrap', form);
  const cardSplitWrap = $('#card-split-wrap', form);
  const cardQuotaWrap = $('#card-quota-wrap', form);
  const cardPriorWrap = $('#card-prior-wrap', form);
  const cardQuotaSel = $('#card-installment-months', form);

  if (cardFullWrap) cardFullWrap.hidden = !(cardOpt === 'full' || cardOpt === 'installment');
  if (cardSplitWrap) cardSplitWrap.hidden = !(cardOpt === 'deposit' || cardOpt === 'balance');
  if (cardPriorWrap) cardPriorWrap.hidden = cardOpt !== 'balance';
  if (cardQuotaWrap) cardQuotaWrap.hidden = cardOpt === 'full';

  if (cardQuotaSel && sourceField === 'card-option') {
    if (cardOpt === 'installment' && Number(cardQuotaSel.value) < 2) {
      cardQuotaSel.value = '6';
    } else if (cardOpt === 'full') {
      cardQuotaSel.value = '0';
    }
  }

  if (recalcAmounts) {
    const kfEl = $('#card-full-amount', form);
    const kdEl = $('#card-deposit-amount', form);
    const kbEl = $('#card-balance-amount', form);
    if (kfEl && sourceField !== 'card-balance') kfEl.value = num(quoteTotal);
    if (sourceField === 'card-deposit' && kdEl && kbEl) {
      const dVal = Math.min(quoteTotal, Math.max(0, parseNum(kdEl.value)));
      kbEl.value = num(Math.max(0, quoteTotal - dVal));
    } else if (sourceField !== 'card-balance') {
      if (kdEl) kdEl.value = num(halfAmt);
      if (kbEl) kbEl.value = num(remHalf);
    }
  }

  const cardSummaryEl = $('#card-target-summary', form);
  if (cardSummaryEl) {
    const targetCardAmt = (cardOpt === 'full' || cardOpt === 'installment')
      ? parseNum($('#card-full-amount', form)?.value || quoteTotal)
      : cardOpt === 'deposit'
      ? parseNum($('#card-deposit-amount', form)?.value || halfAmt)
      : parseNum($('#card-balance-amount', form)?.value || remHalf);
    const qMonths = cardOpt === 'full' ? 0 : Number(cardQuotaSel?.value || 0);
    const qLabel = qMonths >= 2 ? `${qMonths}개월 할부` : '일시불';
    const phaseMap = { full: '일시납', installment: '일시납(할부)', deposit: '선금', balance: '잔금' };
    cardSummaryEl.innerHTML = isEditMode
      ? `저장 시 <b>[${phaseMap[cardOpt] || '카드결제'} · ${qLabel} · ${won(targetCardAmt)}]</b> 조건으로 계약 금액·할부가 반영되며, 계약관리에서 결제 여부를 체크할 수 있습니다.`
      : `등록 후 계약관리에서 <b>[${phaseMap[cardOpt] || '카드결제'} · ${qLabel} · ${won(targetCardAmt)}]</b> 결제 완료 여부를 체크할 수 있습니다.`;
  }

  // 렌탈 섹션 동기화 (60개월 자동 선택)
  const presetEl = $('#rental-monthly-preset', form);
  const customMonthlyWrap = $('#rental-custom-monthly-wrap', form);
  const customMonthlyEl = $('#rental-monthly-custom', form);
  const upfrontEl = $('#rental-upfront-amount', form);
  const upfrontMethod = $('input[name="rentalUpfrontMethod"]:checked', form)?.value || 'cash';
  const rentalCardQuotaWrap = $('#rental-upfront-card-quota-wrap', form);
  const rentalCashCheckWrap = $('#rental-upfront-cash-check-wrap', form);
  const rentalNoUpfrontNotice = $('#rental-no-upfront-notice', form);

  const presetVal = presetEl?.value || '111000';
  if (customMonthlyWrap) customMonthlyWrap.hidden = presetVal !== 'custom';
  const monthlyFee = presetVal === 'custom'
    ? Math.max(0, parseNum(customMonthlyEl?.value || 111000))
    : Number(presetVal || 111000);

  if (recalcAmounts && upfrontEl && sourceField !== 'rental-upfront') {
    upfrontEl.value = num(calcRentalAutoUpfrontClient(quoteTotal, monthlyFee));
  }
  const curUpfront = Math.max(0, parseNum(upfrontEl?.value || 0));
  const hasUpfront = curUpfront > 0;
  const methodBox = $('#rental-upfront-method-box', form);
  if (methodBox) methodBox.style.opacity = hasUpfront ? '1' : '0.55';
  if (rentalNoUpfrontNotice) rentalNoUpfrontNotice.hidden = hasUpfront;
  if (rentalCardQuotaWrap) rentalCardQuotaWrap.hidden = !(hasUpfront && upfrontMethod === 'card');
  if (rentalCashCheckWrap) rentalCashCheckWrap.hidden = !(hasUpfront && upfrontMethod === 'cash');

  const rentalCashPaidChk = $('#rental-cash-paid-now', form);
  const rentalCashDateWrap = $('#rental-cash-date-wrap', form);
  if (rentalCashDateWrap && rentalCashPaidChk) rentalCashDateWrap.hidden = !rentalCashPaidChk.checked;

  // 그린리모델링 섹션 동기화
  if (recalcAmounts && sourceField !== 'green-bank') {
    const gbEl = $('#green-bank-amount', form);
    if (gbEl) gbEl.value = num(quoteTotal);
  }
  const greenPaidChk = $('#green-paid-now', form);
  const greenDateWrap = $('#green-paid-date-wrap', form);
  if (greenDateWrap && greenPaidChk) greenDateWrap.hidden = !greenPaidChk.checked;

  // 상태 셀렉트 기본 추천값 동기화
  if (sourceField === 'pay-cat') {
    const stSel = $('#contract-form-status', form);
    if (stSel) {
      const names = getContractStatusNames();
      if (cat === 'green') {
        if (![...stSel.options].some(o => o.value === '은행정산대기')) {
          stSel.insertAdjacentHTML('beforeend', '<option value="은행정산대기">은행정산대기</option>');
        }
        stSel.value = '은행정산대기';
      } else if (cat === 'rental' && names.includes('약정대기')) stSel.value = '약정대기';
      else if (cat !== 'rental' && names.includes('미수납')) stSel.value = '미수납';
      else if (cat !== 'rental' && names.includes('계약체결')) stSel.value = '계약체결';
    }
  }
}

function openNewContractDialog(id = null, opts = {}) {
  const cs = visibleCustomers();
  if (!cs.length) {
    toast('등록된 고객이 없습니다. 먼저 고객을 등록해 주세요.');
    return;
  }
  const normOpts = typeof opts === 'boolean' ? { from: opts ? 'customer-modal' : '' } : (opts || {});
  const fromSource = normOpts.from || '';
  const reqQuoteType = normOpts.quoteType || '';
  const targetC = id ? accessibleC(id) : null;
  const preferredC = targetC || cs.find(x => !db.contracts.some(k => k.cid === x.id) && x.quote > 0) || cs.find(x => x.quote > 0) || cs.find(x => !db.contracts.some(k => k.cid === x.id)) || cs[0];

  let defaultAmount = 0;
  let autoTypeLabel = '';
  if (preferredC) {
    if (reqQuoteType === '가견적' && preferredC.roughQuote?.totalPrice) {
      defaultAmount = Number(preferredC.roughQuote.totalPrice);
      autoTypeLabel = '가견적';
    } else if (reqQuoteType === '최종견적' && preferredC.finalQuote?.totalPrice) {
      defaultAmount = Number(preferredC.finalQuote.totalPrice);
      autoTypeLabel = '최종견적';
    } else if (preferredC.finalQuote?.totalPrice) {
      defaultAmount = Number(preferredC.finalQuote.totalPrice);
      autoTypeLabel = '최종견적';
    } else if (preferredC.roughQuote?.totalPrice) {
      defaultAmount = Number(preferredC.roughQuote.totalPrice);
      autoTypeLabel = '가견적';
    } else {
      defaultAmount = Number(preferredC.quote || 0);
      autoTypeLabel = preferredC.quote ? '발행견적' : '';
    }
  }

  const halfAmount = Math.round(defaultAmount / 2);
  const remAmount = Math.max(0, defaultAmount - halfAmount);
  const initRentalMonthly = defaultAmount > 10000000 ? 222000 : 111000;
  const initRentalUpfront = calcRentalAutoUpfrontClient(defaultAmount, initRentalMonthly);
  const todayKst = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
  const statusNames = getContractStatusNames();
  const defaultStatus = statusNames.includes('미수납') ? '미수납' : (statusNames.includes('계약체결') ? '계약체결' : (statusNames[0] || '계약체결'));

  const quotaSelectOptions = [
    [2, '2개월 할부'], [3, '3개월 할부'], [4, '4개월 할부'], [5, '5개월 할부'],
    [6, '6개월 할부'], [10, '10개월 할부'], [12, '12개월 할부'], [18, '18개월 할부'], [24, '24개월 할부']
  ].map(([m, lbl]) => `<option value="${m}" ${m === 6 ? 'selected' : ''}>${lbl}</option>`).join('');

  const customerFieldHtml = targetC
    ? `<div class="field">
        <label>계약 대상 고객 · 견적 연동</label>
        <input type="hidden" name="cid" id="contract-form-cid" value="${targetC.id}">
        <div class="file-card" style="margin:0;background:#f7faff">
          ${icon('users')}
          <div style="flex:1">
            <b>${esc(targetC.name)} <span class="row-code">No.${targetC.id}</span> · ${esc(targetC.product)}</b>
            <small>${esc(targetC.phone)} · ${esc(targetC.address)}${defaultAmount > 0 ? ` · ${esc(autoTypeLabel || '견적')} <b>${won(defaultAmount)}</b> 자동 연동됨` : ''}</small>
          </div>
          ${badge(targetC.status)}
        </div>
      </div>`
    : `<div class="field">
        <label for="contract-form-cid">견적 발행 고객 · 공사건 선택 <span>*</span></label>
        <select class="input" name="cid" id="contract-form-cid">
          ${cs.map(c => {
            const qAmt = c.finalQuote?.totalPrice || c.roughQuote?.totalPrice || c.quote || 0;
            const qTag = c.finalQuote ? '최종견적 ' : (c.roughQuote ? '가견적 ' : '견적 ');
            return `<option value="${c.id}" ${c.id === preferredC?.id ? 'selected' : ''}>${esc(c.name)} (No.${c.id} · ${esc(c.product)}) ${qAmt > 0 ? '· ' + qTag + won(qAmt) : '· 견적 미발행'}${db.contracts.some(k => k.cid === c.id) ? ' [계약등록됨]' : ''}</option>`;
          }).join('')}
        </select>
      </div>`;

  const cancelBtnHtml = (fromSource === 'preview' && targetC)
    ? `<button type="button" class="btn" data-action="preview" data-id="${targetC.id}" data-type="${esc(reqQuoteType || autoTypeLabel || '가견적')}">취소 (견적서 보기로)</button>`
    : btn('취소', 'close');

  const body = `<form id="edit-form" data-submit="contract">
    <input type="hidden" name="payCategory" id="contract-pay-category" value="cash">
    <div class="dialog-body">
      ${customerFieldHtml}
      <div id="quote-price-presets-box" style="margin:-4px 0 12px">${renderQuotePricePresetsHtml(preferredC, defaultAmount)}</div>

      <div class="field-grid">
        <div class="field">
          <label for="contract-quote-total">기준 견적 · 계약 총액 (원 · 자동세팅) <span>*</span></label>
          <input class="input money" id="contract-quote-total" name="quoteTotal" type="text" inputmode="numeric" data-money="1" value="${esc(num(defaultAmount))}" required>
        </div>
        <div class="field">
          <label for="contract-form-status">초기 계약·수납 상태</label>
          <select class="input" id="contract-form-status" name="status">
            ${options(statusNames, defaultStatus)}
          </select>
        </div>
      </div>

      <div class="field">
        <label>결제방식 구분 <span>*</span></label>
        <div class="pay-cat-tabs">
          <button type="button" class="pay-cat-btn is-active" data-action="select-contract-pay-cat" data-value="cash">
            <b>현금</b><small>일시납 · 선금 · 잔금</small>
          </button>
          <button type="button" class="pay-cat-btn" data-action="select-contract-pay-cat" data-value="card">
            <b>카드</b><small>일시납 · 할부 · 선금 · 잔금</small>
          </button>
          <button type="button" class="pay-cat-btn" data-action="select-contract-pay-cat" data-value="rental">
            <b>렌탈 (60개월)</b><small>월 납입금 · 초기납입금</small>
          </button>
        </div>
      </div>

      <!-- 1. 현금 결제 설정 -->
      <div id="pay-sec-cash" class="pay-detail-box">
        <div class="pay-sub-head">현금 납부 조건 선택 <small>(기준 금액 기준 자동 세팅)</small></div>
        <div class="pay-radio-pills">
          <label class="pay-pill"><input type="radio" name="cashOption" value="full" checked><span>일시납 (100%)</span></label>
          <label class="pay-pill"><input type="radio" name="cashOption" value="deposit"><span>선금 (50% 자동)</span></label>
          <label class="pay-pill"><input type="radio" name="cashOption" value="balance"><span>잔금 (50% 자동)</span></label>
        </div>
        <div id="cash-full-wrap" class="field" style="margin-top:10px">
          <label for="cash-full-amount">현금 일시납 금액 (자동 세팅)</label>
          <input class="input money" id="cash-full-amount" name="cashFullAmount" type="text" inputmode="numeric" data-money="1" value="${esc(num(defaultAmount))}">
        </div>
        <div id="cash-split-wrap" class="field-grid" style="margin-top:10px" hidden>
          <div class="field">
            <label for="cash-deposit-amount">선금 금액 (자동 세팅)</label>
            <input class="input money" id="cash-deposit-amount" name="cashDepositAmount" type="text" inputmode="numeric" data-money="1" value="${esc(num(halfAmount))}">
          </div>
          <div class="field">
            <label for="cash-balance-amount">잔금 금액 (자동 세팅)</label>
            <input class="input money" id="cash-balance-amount" name="cashBalanceAmount" type="text" inputmode="numeric" data-money="1" value="${esc(num(remAmount))}">
          </div>
        </div>
        <div id="cash-prior-wrap" style="margin-top:6px" hidden>
          <label class="checkline"><input type="checkbox" name="priorDepositPaid" checked> <span>이전 <b>선금</b>은 이미 입금 완료됨</span></label>
        </div>
        <div class="cash-check-inline-box">
          <label class="checkline"><input type="checkbox" name="cashPaid" id="cash-paid-now"> <b>이미 현금 입금이 완료된 경우 즉시 체크</b> <small>(미체크 시 계약관리에서 추후 체크 가능)</small></label>
          <div id="cash-paid-date-wrap" style="margin-top:8px" hidden>
            <label for="cash-paid-date" style="font-size:12px;font-weight:700;color:#065f46;display:block;margin-bottom:4px">입금 완료일</label>
            <input class="input" type="date" id="cash-paid-date" name="cashPaidDate" value="${esc(todayKst)}" style="max-width:200px">
          </div>
        </div>
      </div>

      <!-- 2. 카드 결제 설정 -->
      <div id="pay-sec-card" class="pay-detail-box" hidden>
        <div class="pay-sub-head">카드 결제 조건 선택 <small>(금액 자동 세팅 · 계약관리에서 결제 체크)</small></div>
        <div class="pay-radio-pills">
          <label class="pay-pill"><input type="radio" name="cardOption" value="full" checked><span>일시납</span></label>
          <label class="pay-pill"><input type="radio" name="cardOption" value="installment"><span>일시납(할부)</span></label>
          <label class="pay-pill"><input type="radio" name="cardOption" value="deposit"><span>선금</span></label>
          <label class="pay-pill"><input type="radio" name="cardOption" value="balance"><span>잔금</span></label>
        </div>
        <div id="card-quota-wrap" class="field" style="margin-top:10px" hidden>
          <label for="card-installment-months">카드 할부 개월수 선택 <span>*</span></label>
          <select class="input" id="card-installment-months" name="cardInstallmentMonths">
            <option value="0">일시불</option>
            ${quotaSelectOptions}
          </select>
        </div>
        <div id="card-full-wrap" class="field" style="margin-top:10px">
          <label for="card-full-amount">카드 일시납 결제금액 (자동 세팅)</label>
          <input class="input money" id="card-full-amount" name="cardFullAmount" type="text" inputmode="numeric" data-money="1" value="${esc(num(defaultAmount))}">
        </div>
        <div id="card-split-wrap" class="field-grid" style="margin-top:10px" hidden>
          <div class="field">
            <label for="card-deposit-amount">선금 결제금액 (자동 세팅)</label>
            <input class="input money" id="card-deposit-amount" name="cardDepositAmount" type="text" inputmode="numeric" data-money="1" value="${esc(num(halfAmount))}">
          </div>
          <div class="field">
            <label for="card-balance-amount">잔금 결제금액 (자동 세팅)</label>
            <input class="input money" id="card-balance-amount" name="cardBalanceAmount" type="text" inputmode="numeric" data-money="1" value="${esc(num(remAmount))}">
          </div>
        </div>
        <div id="card-prior-wrap" style="margin-top:6px" hidden>
          <label class="checkline"><input type="checkbox" name="cardPriorDepositPaid" checked> <span>이전 <b>선금</b>은 이미 수납 완료됨</span></label>
        </div>
        <div class="pay-auto-summary" id="card-target-summary">
          등록 후 계약관리에서 <b>[일시납 · 일시불 · ${won(defaultAmount)}]</b> 결제 완료 여부를 체크할 수 있습니다.
        </div>
      </div>

      <!-- 3. 렌탈 (60개월 자동 선택) 설정 -->
      <div id="pay-sec-rental" class="pay-detail-box" hidden>
        <div class="pay-sub-head">렌탈 약정 조건 <small>(약정기간 60개월 자동 세팅 · 초기 납입금 자동 계산)</small></div>
        <div class="field-grid">
          <div class="field">
            <label for="rental-months-fixed">렌탈 약정 기간</label>
            <select class="input" id="rental-months-fixed" name="rentalMonths" style="background:#f5f3ff;color:#4c1d95;font-weight:700">
              <option value="60" selected>60개월 약정 (자동 선택)</option>
            </select>
          </div>
          <div class="field">
            <label for="rental-monthly-preset">월 납입금 선택 <span>*</span></label>
            <select class="input" id="rental-monthly-preset" name="rentalMonthlyPreset">
              <option value="111000" ${initRentalMonthly === 111000 ? 'selected' : ''}>월 111,000원 (렌탈한도 500만원 기준)</option>
              <option value="222000" ${initRentalMonthly === 222000 ? 'selected' : ''}>월 222,000원 (렌탈한도 1,000만원 기준)</option>
              <option value="333000" ${initRentalMonthly === 333000 ? 'selected' : ''}>월 333,000원 (렌탈한도 1,500만원 기준)</option>
              <option value="custom">직접 입력</option>
            </select>
          </div>
        </div>
        <div id="rental-custom-monthly-wrap" class="field" hidden>
          <label for="rental-monthly-custom">월 납입금 직접 입력 (원)</label>
          <input class="input money" id="rental-monthly-custom" name="rentalMonthlyCustom" type="text" inputmode="numeric" data-money="1" value="111,000">
        </div>
        <div class="field">
          <label for="rental-upfront-amount">초기 납입금 (선납금 · 자동 세팅)</label>
          <input class="input money" id="rental-upfront-amount" name="rentalUpfront" type="text" inputmode="numeric" data-money="1" value="${esc(num(initRentalUpfront))}">
        </div>
        <div id="rental-no-upfront-notice" class="notice-text" style="margin-bottom:10px" ${initRentalUpfront > 0 ? 'hidden' : ''}>
          현재 선택한 월 납입금 한도 내에서 전액 렌탈 진행되어 별도 초기 납입금이 <b>0원</b>입니다. (초기 납입금이 있는 경우 위 금액을 입력하면 아래 수단 선택이 활성화됩니다.)
        </div>
        <div id="rental-upfront-method-box" style="${initRentalUpfront > 0 ? '' : 'opacity:0.55'}">
          <label style="display:block;font-size:12.5px;font-weight:700;color:#334155;margin-bottom:6px">초기 납입금 결제방식 선택</label>
          <div class="pay-radio-pills">
            <label class="pay-pill"><input type="radio" name="rentalUpfrontMethod" value="cash" checked><span>현금 납부</span></label>
            <label class="pay-pill"><input type="radio" name="rentalUpfrontMethod" value="card"><span>카드 / 카드할부 결제</span></label>
          </div>
          <div id="rental-upfront-card-quota-wrap" class="field" style="margin-top:10px" hidden>
            <label for="rental-upfront-card-quota">초기 납입금 카드 할부 개월수</label>
            <select class="input" id="rental-upfront-card-quota" name="rentalUpfrontInstallmentMonths">
              <option value="0">일시불</option>
              ${quotaSelectOptions}
            </select>
          </div>
          <div id="rental-upfront-cash-check-wrap" class="cash-check-inline-box" ${initRentalUpfront > 0 ? '' : 'hidden'}>
            <label class="checkline"><input type="checkbox" name="rentalCashPaid" id="rental-cash-paid-now"> <b>초기 납입금 현금 입금완료 즉시 체크</b></label>
            <div id="rental-cash-date-wrap" style="margin-top:8px" hidden>
              <input class="input" type="date" name="rentalCashPaidDate" value="${esc(todayKst)}" style="max-width:200px">
            </div>
          </div>
        </div>
      </div>

      <div class="field" style="margin-top:12px">
        <label for="contract-form-note">계약 비고 / 특이사항</label>
        <textarea class="input" id="contract-form-note" name="note" style="min-height:66px" placeholder="수납 일정, 카드 할부 협의, 렌탈 특이사항 등을 입력하세요."></textarea>
      </div>
      <div class="notice-text">등록한 결제방식과 금액 조건은 <b>[계약관리]</b>에 자동 반영되며 고객 진행구분은 <b>[계약진행]</b>으로 전환됩니다. 등록 후에도 계약관리에서 언제든 결제방식·계약금액을 수정할 수 있습니다.</div>
    </div>
    <div class="dialog-footer">
      ${cancelBtnHtml}
      <button type="submit" class="btn primary">${icon('contract')}계약 등록하기</button>
    </div>
  </form>`;

  openDialog(
    '계약 등록',
    body,
    '',
    '',
    targetC ? `${esc(targetC.name)} 고객 · ${autoTypeLabel ? autoTypeLabel + ' 금액 자동 연동 · ' : ''}현금 / 카드 / 렌탈(60개월)` : '견적 금액 기준 자동 세팅으로 신규 계약을 등록합니다.'
  );
  syncContractFormUI(false);
}

let activeGreenDocs = [];

function formatDocBytes(bytes) {
  const n = Number(bytes || 0);
  if (!n) return '';
  if (n >= 1024 * 1024) return (n / (1024 * 1024)).toFixed(2) + ' MB';
  return Math.max(1, Math.round(n / 1024)) + ' KB';
}

function renderGreenDocsListHtml(docs = activeGreenDocs) {
  if (!Array.isArray(docs) || !docs.length) {
    return '<div style="font-size:12px;color:#64748b;padding:10px;text-align:center;border:1px dashed #cbd5e1;border-radius:8px;background:#ffffff">아직 첨부된 스캔 PDF 서류가 없습니다. 위 버튼에서 여러 개의 PDF 파일을 선택해 주세요.</div>';
  }
  return docs.map(d => {
    const viewUrl = d.url || ('/api/contracts/upload-doc?storageId=' + encodeURIComponent(d.storageId || '') + '&redirect=1');
    const sizeText = formatDocBytes(d.size);
    const dateText = d.uploadedAt ? String(d.uploadedAt).slice(0, 10) : '';
    return `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;background:#ffffff;border:1px solid #d1fae5;border-radius:8px;margin-bottom:6px">
      <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1">
        <span style="font-size:16px">📄</span>
        <div style="min-width:0;flex:1">
          <div style="font-size:12.5px;font-weight:700;color:#0f172a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${esc(d.fileName)}">${esc(d.fileName)}</div>
          <div style="font-size:11px;color:#64748b">${[sizeText, dateText].filter(Boolean).join(' · ')}</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
        <a href="${esc(viewUrl)}" target="_blank" rel="noopener" class="btn sm soft" style="padding:4px 8px;font-size:11px;text-decoration:none">열기/다운로드</a>
        <button type="button" class="btn sm" data-action="remove-green-doc" data-doc-id="${esc(d.id)}" style="padding:4px 8px;font-size:11px;color:#dc2626;border-color:#fecaca;background:#fff5f5">삭제</button>
      </div>
    </div>`;
  }).join('');
}

window.handleGreenDocFilesChange = async function(inputEl) {
  const files = Array.from(inputEl?.files || []);
  if (!files.length) return;
  const listEl = $('#green-docs-list');
  const statusEl = $('#green-upload-status');
  const pdfFiles = files.filter(f => f.type === 'application/pdf' || /\.pdf$/i.test(f.name || ''));
  if (pdfFiles.length < files.length) {
    toast('PDF(.pdf) 파일만 첨부할 수 있어 일부 파일이 제외되었습니다.');
  }
  if (!pdfFiles.length) {
    inputEl.value = '';
    return;
  }
  let uploadedCount = 0;
  try {
    for (let i = 0; i < pdfFiles.length; i++) {
      const f = pdfFiles[i];
      if (statusEl) statusEl.textContent = `PDF 업로드 중 (${i + 1}/${pdfFiles.length}): ${f.name}...`;
      const urlRes = await apiFetch('/api/contracts/upload-doc', { method: 'POST', body: {} });
      const urlData = await urlRes.json().catch(() => ({}));
      if (!urlRes.ok || !urlData.uploadUrl) {
        throw new Error(urlData.error || '업로드 URL 발급 실패');
      }
      const putRes = await fetch(urlData.uploadUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/pdf' },
        body: f
      });
      const putData = await putRes.json().catch(() => ({}));
      if (!putRes.ok || !putData.storageId) {
        throw new Error('스토리지 파일 전송 실패');
      }
      const resolveRes = await apiFetch('/api/contracts/upload-doc', {
        method: 'POST',
        body: { storageId: putData.storageId }
      });
      const resolveData = await resolveRes.json().catch(() => ({}));
      activeGreenDocs.push({
        id: 'gd-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        fileName: f.name,
        size: f.size || 0,
        storageId: putData.storageId,
        url: resolveData.url || '',
        uploadedAt: new Date().toISOString()
      });
      uploadedCount++;
      if (listEl) listEl.innerHTML = renderGreenDocsListHtml(activeGreenDocs);
    }
    toast(`스캔 PDF ${uploadedCount}건이 첨부되었습니다. 하단 저장 버튼을 눌러 반영하세요.`);
  } catch (err) {
    console.error('handleGreenDocFilesChange error:', err);
    toast(err.message || 'PDF 업로드 중 오류가 발생했습니다.');
  } finally {
    if (statusEl) statusEl.textContent = '';
    inputEl.value = '';
  }
};

function openQuickBuildDateDialog(contractId, cid) {
  const k = db.contracts.find(x => x.id === contractId);
  const c = findC(cid || k?.cid);
  const curDate = k?.buildDate || c?.build || '';
  const body = `<form id="edit-form" data-submit="save-quick-build-date" data-id="${esc(contractId || ('AUTO-' + cid))}">
    <div class="dialog-body">
      <div class="file-card" style="margin:0 0 12px;background:#f7faff">
        ${icon('calendar')}
        <div style="flex:1">
          <b>${esc(c?.name || k?.customerName || '고객')} · ${esc(c?.product || k?.product || '창호')}</b>
          <small>시공예정일을 저장하면 고객관리 시공일과 전자계약서 시공예정일에 자동 반영됩니다.</small>
        </div>
      </div>
      <div class="field">
        <label for="quick-build-date-input">시공예정일 선택</label>
        <input class="input" type="date" id="quick-build-date-input" name="buildDate" value="${esc(curDate)}" style="cursor:pointer">
      </div>
    </div>
    <div class="dialog-footer">
      ${btn('취소', 'close')}
      <button type="submit" class="btn primary">${icon('check')}시공예정일 저장</button>
    </div>
  </form>`;
  openDialog('시공예정일 등록 · 변경', body, '', '', `${esc(c?.name || k?.customerName || '고객')} (${esc(contractId || ('AUTO-' + cid))})`);
}

function openEditContractPaymentDialog(contractId, fromDetail = false) {
  const k = db.contracts.find(x => x.id === contractId);
  if (!k || !accessibleC(k.cid)) {
    toast('수정할 계약 정보를 찾을 수 없습니다.');
    return;
  }
  const c = findC(k.cid) || { id: k.cid, name: k.customerName || '고객', product: k.product || '창호', phone: k.customer_phone || '', address: k.customer_address || k.customerAddress || '' };
  const isGreen = k.payCategory === 'green' || k.type === '그린리모델링';
  const isRental = !isGreen && (k.payCategory === 'rental' || k.type === '렌탈');
  const isCard = !isGreen && !isRental && (k.payCategory === 'card' || k.type === '카드');
  const initCat = isGreen ? 'green' : (isRental ? 'rental' : (isCard ? 'card' : 'cash'));
  activeGreenDocs = Array.isArray(k.greenDocs) ? k.greenDocs.map(d => ({ ...d })) : [];

  const rApp = (k.rentalAppId ? db.applications.find(a => a.id === k.rentalAppId) : null) ||
               db.applications.find(a => a.id === k.id || Number(a.cid) === Number(k.cid));
  const curMonthly = Number(k.rentalMonthlyFee || rApp?.monthly || 111000);
  const curUpfront = k.rentalUpfrontFee !== undefined ? Number(k.rentalUpfrontFee) : Number(rApp?.upfront || 0);
  const schedules = getContractSchedules(k, isRental, curUpfront);
  const todayKst = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });

  let baseQuoteTotal = Number(k.quoteTotal || k.amount || 0);
  if (isRental && (!k.quoteTotal || Number(k.quoteTotal) === Number(k.rentalTotalFee))) {
    const cQuote = c.finalQuote?.totalPrice || c.roughQuote?.totalPrice || c.quote || 0;
    if (cQuote > 0) baseQuoteTotal = Number(cQuote);
    else if (curMonthly === 111000) baseQuoteTotal = 5000000 + curUpfront;
    else if (curMonthly === 222000) baseQuoteTotal = 10000000 + curUpfront;
    else if (curMonthly === 333000) baseQuoteTotal = 15000000 + curUpfront;
  }

  const fullSch = schedules.find(s => s.id === 'full');
  const depSch = schedules.find(s => s.id === 'deposit');
  const balSch = schedules.find(s => s.id === 'balance');
  const upSch = schedules.find(s => s.id === 'upfront');
  const greenSch = schedules.find(s => s.id === 'green_bank' || s.method === 'bank');
  const initGreenBankName = k.greenBankName || '';
  const initGreenPaid = isGreen && Boolean(greenSch?.paid);
  const initGreenPaidDate = greenSch?.paidDate || todayKst;
  const initBuildDate = k.buildDate || c.build || '';

  const initHalf = Math.round(baseQuoteTotal / 2);
  const initRem = Math.max(0, baseQuoteTotal - initHalf);
  const initFullAmt = fullSch ? Number(fullSch.amount || baseQuoteTotal) : baseQuoteTotal;
  const initDepAmt = depSch ? Number(depSch.amount || initHalf) : initHalf;
  const initBalAmt = balSch ? Number(balSch.amount ?? initRem) : initRem;

  let initCashOpt = 'full';
  let initCardOpt = 'full';
  const rawOpt = String(k.payOption || '').toLowerCase();
  const initInstMonths = Number(k.installmentMonths || fullSch?.installmentMonths || depSch?.installmentMonths || balSch?.installmentMonths || 0);

  if (initCat === 'cash') {
    if (rawOpt === 'deposit' || rawOpt === 'balance') initCashOpt = rawOpt;
    else if (depSch && balSch) initCashOpt = (depSch.paid && !balSch.paid) ? 'balance' : 'deposit';
  } else if (initCat === 'card') {
    if (['full', 'installment', 'deposit', 'balance'].includes(rawOpt)) initCardOpt = rawOpt;
    else if (depSch && balSch) initCardOpt = (depSch.paid && !balSch.paid) ? 'balance' : 'deposit';
    else if (initInstMonths >= 2) initCardOpt = 'installment';
  }

  const activeCashTarget = initCashOpt === 'balance' ? balSch : (initCashOpt === 'deposit' ? depSch : fullSch);
  const initCashPaid = initCat === 'cash' && Boolean(activeCashTarget?.paid);
  const initCashPaidDate = activeCashTarget?.paidDate || todayKst;
  const initPriorDepPaid = depSch ? Boolean(depSch.paid) : true;

  const isPresetMonthly = [111000, 222000, 333000].includes(curMonthly);
  const initMonthlyPreset = isPresetMonthly ? String(curMonthly) : 'custom';
  const initUpfrontMethod = (k.rentalUpfrontMethod || upSch?.method || 'cash') === 'card' ? 'card' : 'cash';
  const initUpfrontInst = Number(k.rentalUpfrontInstallmentMonths || upSch?.installmentMonths || 0);
  const initRentalCashPaid = Boolean(upSch?.paid && initUpfrontMethod === 'cash');
  const initRentalCashDate = upSch?.paidDate || todayKst;

  const makeQuotaOptions = (selectedVal) => [
    [2, '2개월 할부'], [3, '3개월 할부'], [4, '4개월 할부'], [5, '5개월 할부'],
    [6, '6개월 할부'], [10, '10개월 할부'], [12, '12개월 할부'], [18, '18개월 할부'], [24, '24개월 할부']
  ].map(([m, lbl]) => `<option value="${m}" ${Number(selectedVal) === m ? 'selected' : ''}>${lbl}</option>`).join('');

  const statusList = [...new Set([...getContractStatusNames(), k.status].filter(Boolean))];
  const cancelBtnHtml = fromDetail
    ? `<button type="button" class="btn" data-action="contract" data-id="${esc(k.id)}">취소 (계약상세로)</button>`
    : btn('취소', 'close');

  const body = `<form id="edit-form" data-submit="edit-contract-payment" data-id="${esc(k.id)}" ${fromDetail ? 'data-from-detail="1"' : ''}>
    <input type="hidden" name="payCategory" id="contract-pay-category" value="${esc(initCat)}">
    <div class="dialog-body">
      <div class="file-card" style="margin:0 0 10px;background:#f7faff">
        ${icon('contract')}
        <div style="flex:1">
          <b>${esc(c.name)} · ${esc(c.product || '창호')} <span class="row-code">${esc(k.id)}</span></b>
          <small>현재 조건: <b>${esc(k.type)} (${esc(k.payMethod || '')})</b> · 현재 표시금액 <b>${isRental ? `월 ${won(curMonthly)} (60개월)` : won(k.amount)}</b></small>
        </div>
        ${badge(k.status)}
      </div>
      <div id="quote-price-presets-box" style="margin:0 0 12px">${renderQuotePricePresetsHtml(c, baseQuoteTotal)}</div>

      <div class="field-grid">
        <div class="field">
          <label for="contract-quote-total">기준 견적 · 계약 총액 (원) <span>*</span></label>
          <input class="input money" id="contract-quote-total" name="quoteTotal" type="text" inputmode="numeric" data-money="1" value="${esc(num(baseQuoteTotal))}" required>
        </div>
        <div class="field">
          <label for="contract-form-status">계약·수납 상태</label>
          <select class="input" id="contract-form-status" name="status">
            ${options(statusList, k.status)}
          </select>
        </div>
      </div>

      <div class="field">
        <label for="contract-form-build-date">시공예정일 (시공일)</label>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <input class="input" type="date" id="contract-form-build-date" name="buildDate" value="${esc(initBuildDate)}" style="max-width:220px;cursor:pointer">
          <small style="color:#64748b">고객관리 시공일 및 전자계약서 시공예정일과 자동 연동됩니다.</small>
        </div>
      </div>

      <div class="field">
        <label>결제방식 변경 / 선택 <span>*</span></label>
        <div class="pay-cat-tabs">
          <button type="button" class="pay-cat-btn ${initCat === 'cash' ? 'is-active' : ''}" data-action="select-contract-pay-cat" data-value="cash">
            <b>현금</b><small>일시납 · 선금 · 잔금</small>
          </button>
          <button type="button" class="pay-cat-btn ${initCat === 'card' ? 'is-active' : ''}" data-action="select-contract-pay-cat" data-value="card">
            <b>카드</b><small>일시납 · 할부 · 선금 · 잔금</small>
          </button>
          <button type="button" class="pay-cat-btn ${initCat === 'rental' ? 'is-active' : ''}" data-action="select-contract-pay-cat" data-value="rental">
            <b>렌탈 (60개월)</b><small>월 납입금 · 초기납입금</small>
          </button>
          <button type="button" class="pay-cat-btn ${initCat === 'green' ? 'is-active' : ''}" data-action="select-contract-pay-cat" data-value="green">
            <b>그린리모델링</b><small>은행 정산 · 서류 첨부</small>
          </button>
        </div>
      </div>

      <!-- 1. 현금 결제 설정 -->
      <div id="pay-sec-cash" class="pay-detail-box" ${initCat === 'cash' ? '' : 'hidden'}>
        <div class="pay-sub-head">현금 납부 조건 · 금액 수정</div>
        <div class="pay-radio-pills">
          <label class="pay-pill"><input type="radio" name="cashOption" value="full" ${initCashOpt === 'full' ? 'checked' : ''}><span>일시납 (100%)</span></label>
          <label class="pay-pill"><input type="radio" name="cashOption" value="deposit" ${initCashOpt === 'deposit' ? 'checked' : ''}><span>선금</span></label>
          <label class="pay-pill"><input type="radio" name="cashOption" value="balance" ${initCashOpt === 'balance' ? 'checked' : ''}><span>잔금</span></label>
        </div>
        <div id="cash-full-wrap" class="field" style="margin-top:10px" ${initCashOpt === 'full' ? '' : 'hidden'}>
          <label for="cash-full-amount">현금 일시납 결제금액 (원)</label>
          <input class="input money" id="cash-full-amount" name="cashFullAmount" type="text" inputmode="numeric" data-money="1" value="${esc(num(initFullAmt))}">
        </div>
        <div id="cash-split-wrap" class="field-grid" style="margin-top:10px" ${initCashOpt === 'full' ? 'hidden' : ''}>
          <div class="field">
            <label for="cash-deposit-amount">선금 금액 (원)</label>
            <input class="input money" id="cash-deposit-amount" name="cashDepositAmount" type="text" inputmode="numeric" data-money="1" value="${esc(num(initDepAmt))}">
          </div>
          <div class="field">
            <label for="cash-balance-amount">잔금 금액 (원)</label>
            <input class="input money" id="cash-balance-amount" name="cashBalanceAmount" type="text" inputmode="numeric" data-money="1" value="${esc(num(initBalAmt))}">
          </div>
        </div>
        <div id="cash-prior-wrap" style="margin-top:6px" ${initCashOpt === 'balance' ? '' : 'hidden'}>
          <label class="checkline"><input type="checkbox" name="priorDepositPaid" ${initPriorDepPaid ? 'checked' : ''}> <span>이전 <b>선금</b> 입금 완료됨</span></label>
        </div>
        <div class="cash-check-inline-box">
          <label class="checkline"><input type="checkbox" name="cashPaid" id="cash-paid-now" ${initCashPaid ? 'checked' : ''}> <b>해당 현금 항목 입금완료 상태 유지/체크</b></label>
          <div id="cash-paid-date-wrap" style="margin-top:8px" ${initCashPaid ? '' : 'hidden'}>
            <label for="cash-paid-date" style="font-size:12px;font-weight:700;color:#065f46;display:block;margin-bottom:4px">입금 완료일</label>
            <input class="input" type="date" id="cash-paid-date" name="cashPaidDate" value="${esc(initCashPaidDate)}" style="max-width:200px">
          </div>
        </div>
      </div>

      <!-- 2. 카드 결제 설정 -->
      <div id="pay-sec-card" class="pay-detail-box" ${initCat === 'card' ? '' : 'hidden'}>
        <div class="pay-sub-head">카드 결제 조건 · 금액 수정 <small>(계약관리 결제체크 금액·할부 연동)</small></div>
        <div class="pay-radio-pills">
          <label class="pay-pill"><input type="radio" name="cardOption" value="full" ${initCardOpt === 'full' ? 'checked' : ''}><span>일시납</span></label>
          <label class="pay-pill"><input type="radio" name="cardOption" value="installment" ${initCardOpt === 'installment' ? 'checked' : ''}><span>일시납(할부)</span></label>
          <label class="pay-pill"><input type="radio" name="cardOption" value="deposit" ${initCardOpt === 'deposit' ? 'checked' : ''}><span>선금</span></label>
          <label class="pay-pill"><input type="radio" name="cardOption" value="balance" ${initCardOpt === 'balance' ? 'checked' : ''}><span>잔금</span></label>
        </div>
        <div id="card-quota-wrap" class="field" style="margin-top:10px" ${initCardOpt === 'full' ? 'hidden' : ''}>
          <label for="card-installment-months">카드 할부 개월수 선택 <span>*</span></label>
          <select class="input" id="card-installment-months" name="cardInstallmentMonths">
            <option value="0" ${initInstMonths < 2 ? 'selected' : ''}>일시불</option>
            ${makeQuotaOptions(initInstMonths >= 2 ? initInstMonths : 6)}
          </select>
        </div>
        <div id="card-full-wrap" class="field" style="margin-top:10px" ${(initCardOpt === 'full' || initCardOpt === 'installment') ? '' : 'hidden'}>
          <label for="card-full-amount">카드 일시납 결제금액 (원)</label>
          <input class="input money" id="card-full-amount" name="cardFullAmount" type="text" inputmode="numeric" data-money="1" value="${esc(num(initFullAmt))}">
        </div>
        <div id="card-split-wrap" class="field-grid" style="margin-top:10px" ${(initCardOpt === 'deposit' || initCardOpt === 'balance') ? '' : 'hidden'}>
          <div class="field">
            <label for="card-deposit-amount">선금 결제금액 (원)</label>
            <input class="input money" id="card-deposit-amount" name="cardDepositAmount" type="text" inputmode="numeric" data-money="1" value="${esc(num(initDepAmt))}">
          </div>
          <div class="field">
            <label for="card-balance-amount">잔금 결제금액 (원)</label>
            <input class="input money" id="card-balance-amount" name="cardBalanceAmount" type="text" inputmode="numeric" data-money="1" value="${esc(num(initBalAmt))}">
          </div>
        </div>
        <div id="card-prior-wrap" style="margin-top:6px" ${initCardOpt === 'balance' ? '' : 'hidden'}>
          <label class="checkline"><input type="checkbox" name="cardPriorDepositPaid" ${initPriorDepPaid ? 'checked' : ''}> <span>이전 <b>선금</b> 수납 완료됨</span></label>
        </div>
        <div class="pay-auto-summary" id="card-target-summary"></div>
      </div>

      <!-- 3. 렌탈 설정 -->
      <div id="pay-sec-rental" class="pay-detail-box" ${initCat === 'rental' ? '' : 'hidden'}>
        <div class="pay-sub-head">렌탈 약정 조건 · 금액 수정 <small>(60개월 약정)</small></div>
        <div class="field-grid">
          <div class="field">
            <label for="rental-months-fixed">렌탈 약정 기간</label>
            <select class="input" id="rental-months-fixed" name="rentalMonths" style="background:#f5f3ff;color:#4c1d95;font-weight:700">
              <option value="60" selected>60개월 약정</option>
            </select>
          </div>
          <div class="field">
            <label for="rental-monthly-preset">월 납입금 선택 <span>*</span></label>
            <select class="input" id="rental-monthly-preset" name="rentalMonthlyPreset">
              <option value="111000" ${initMonthlyPreset === '111000' ? 'selected' : ''}>월 111,000원 (렌탈한도 500만원 기준)</option>
              <option value="222000" ${initMonthlyPreset === '222000' ? 'selected' : ''}>월 222,000원 (렌탈한도 1,000만원 기준)</option>
              <option value="333000" ${initMonthlyPreset === '333000' ? 'selected' : ''}>월 333,000원 (렌탈한도 1,500만원 기준)</option>
              <option value="custom" ${initMonthlyPreset === 'custom' ? 'selected' : ''}>직접 입력</option>
            </select>
          </div>
        </div>
        <div id="rental-custom-monthly-wrap" class="field" ${initMonthlyPreset === 'custom' ? '' : 'hidden'}>
          <label for="rental-monthly-custom">월 납입금 직접 입력 (원)</label>
          <input class="input money" id="rental-monthly-custom" name="rentalMonthlyCustom" type="text" inputmode="numeric" data-money="1" value="${esc(num(curMonthly))}">
        </div>
        <div class="field">
          <label for="rental-upfront-amount">초기 납입금 (선납금 · 원)</label>
          <input class="input money" id="rental-upfront-amount" name="rentalUpfront" type="text" inputmode="numeric" data-money="1" value="${esc(num(curUpfront))}">
        </div>
        <div id="rental-no-upfront-notice" class="notice-text" style="margin-bottom:10px" ${curUpfront > 0 ? 'hidden' : ''}>
          현재 초기 납입금이 <b>0원</b>입니다. 초기 납입금이 있는 경우 금액을 입력하면 아래 수단 선택이 활성화됩니다.
        </div>
        <div id="rental-upfront-method-box" style="${curUpfront > 0 ? '' : 'opacity:0.55'}">
          <label style="display:block;font-size:12.5px;font-weight:700;color:#334155;margin-bottom:6px">초기 납입금 결제방식 선택</label>
          <div class="pay-radio-pills">
            <label class="pay-pill"><input type="radio" name="rentalUpfrontMethod" value="cash" ${initUpfrontMethod === 'cash' ? 'checked' : ''}><span>현금 납부</span></label>
            <label class="pay-pill"><input type="radio" name="rentalUpfrontMethod" value="card" ${initUpfrontMethod === 'card' ? 'checked' : ''}><span>카드 / 카드할부 결제</span></label>
          </div>
          <div id="rental-upfront-card-quota-wrap" class="field" style="margin-top:10px" ${(curUpfront > 0 && initUpfrontMethod === 'card') ? '' : 'hidden'}>
            <label for="rental-upfront-card-quota">초기 납입금 카드 할부 개월수</label>
            <select class="input" id="rental-upfront-card-quota" name="rentalUpfrontInstallmentMonths">
              <option value="0" ${initUpfrontInst < 2 ? 'selected' : ''}>일시불</option>
              ${makeQuotaOptions(initUpfrontInst >= 2 ? initUpfrontInst : 6)}
            </select>
          </div>
          <div id="rental-upfront-cash-check-wrap" class="cash-check-inline-box" ${(curUpfront > 0 && initUpfrontMethod === 'cash') ? '' : 'hidden'}>
            <label class="checkline"><input type="checkbox" name="rentalCashPaid" id="rental-cash-paid-now" ${initRentalCashPaid ? 'checked' : ''}> <b>초기 납입금 현금 입금완료</b></label>
            <div id="rental-cash-date-wrap" style="margin-top:8px" ${initRentalCashPaid ? '' : 'hidden'}>
              <input class="input" type="date" name="rentalCashPaidDate" value="${esc(initRentalCashDate)}" style="max-width:200px">
            </div>
          </div>
        </div>
      </div>

      <!-- 4. 그린리모델링 (은행 정산 · 스캔 PDF 다중 첨부) -->
      <div id="pay-sec-green" class="pay-detail-box" ${initCat === 'green' ? '' : 'hidden'} style="background:#f0fdf4;border-color:#bbf7d0">
        <div class="pay-sub-head" style="color:#065f46">그린리모델링 은행 정산 · 증빙 PDF 첨부</div>
        <div class="notice-text" style="background:#ffffff;border:1px solid #bbf7d0;color:#065f46;margin-bottom:10px">
          그린리모델링은 <b>고객에게 직접 돈을 받지 않고</b>, 시공 완료 후 <b>협약 은행(금융기관)</b>으로부터 정산금을 입금받는 방식입니다.
        </div>
        <div class="field-grid">
          <div class="field">
            <label for="green-bank-name">정산 은행 / 금융기관명</label>
            <input class="input" id="green-bank-name" name="greenBankName" list="green-bank-list" value="${esc(initGreenBankName)}" placeholder="예: 국민은행, 우리은행, 신한은행">
            <datalist id="green-bank-list">
              <option value="국민은행">
              <option value="우리은행">
              <option value="신한은행">
              <option value="하나은행">
              <option value="기업은행">
              <option value="농협은행">
            </datalist>
          </div>
          <div class="field">
            <label for="green-bank-amount">은행 정산 예정 금액 (원)</label>
            <input class="input money" id="green-bank-amount" name="greenBankAmount" type="text" inputmode="numeric" data-money="1" value="${esc(num(greenSch?.amount ?? baseQuoteTotal))}">
          </div>
        </div>
        <div class="cash-check-inline-box" style="background:#ffffff;border-color:#bbf7d0">
          <label class="checkline"><input type="checkbox" name="greenPaid" id="green-paid-now" ${initGreenPaid ? 'checked' : ''}> <b>은행 정산금 입금완료 체크</b></label>
          <div id="green-paid-date-wrap" style="margin-top:8px" ${initGreenPaid ? '' : 'hidden'}>
            <label for="green-paid-date" style="font-size:12px;font-weight:700;color:#065f46;display:block;margin-bottom:4px">은행 정산 입금일</label>
            <input class="input" type="date" id="green-paid-date" name="greenPaidDate" value="${esc(initGreenPaidDate)}" style="max-width:200px">
          </div>
        </div>
        <div class="field" style="margin-top:12px">
          <label style="display:flex;align-items:center;justify-content:space-between;gap:8px">
            <span>스캔 PDF 서류 첨부 (복수 선택 가능)</span>
            <label for="green-doc-file-input" class="btn sm primary" style="cursor:pointer;margin:0">+ PDF 파일 추가 (여러 개 가능)</label>
          </label>
          <input type="file" id="green-doc-file-input" accept=".pdf,application/pdf" multiple onchange="handleGreenDocFilesChange(this)" style="display:none">
          <div id="green-upload-status" style="font-size:12px;color:#047857;font-weight:700;margin:4px 0"></div>
          <div id="green-docs-list" style="margin-top:6px">${renderGreenDocsListHtml(activeGreenDocs)}</div>
        </div>
      </div>

      <div class="field" style="margin-top:12px">
        <label for="contract-form-note">계약 비고 / 변경 사유 메모</label>
        <textarea class="input" id="contract-form-note" name="note" style="min-height:66px" placeholder="금액 조정 사유, 결제수단 변경 협의 내용 등을 기록하세요.">${esc(k.note || '')}</textarea>
      </div>
      <div class="notice-text">결제방식 또는 계약금액을 수정하면 <b>[계약관리]</b> 수납 일정과 금액이 즉시 자동 업데이트됩니다.</div>
    </div>
    <div class="dialog-footer">
      ${cancelBtnHtml}
      <button type="submit" class="btn primary">${icon('check')}결제방식 · 계약금액 저장</button>
    </div>
  </form>`;

  openDialog(
    '결제방식 · 계약금액 수정',
    body,
    '',
    '',
    `${esc(c.name)} 고객 (${esc(k.id)}) · 현금 / 카드 / 렌탈(60개월) / 그린리모델링 조건 및 금액 변경`
  );
  syncContractFormUI(false);
}

window.openImageLightbox = function(src, title = '이미지 미리보기', downloadName = '') {
  let box = document.getElementById('image-lightbox-overlay');
  if (!box) {
    box = document.createElement('div');
    box.id = 'image-lightbox-overlay';
    box.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(15,23,42,0.85);z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;box-sizing:border-box;backdrop-filter:blur(4px);cursor:pointer';
    box.onclick = () => { box.style.display = 'none'; };
    document.body.appendChild(box);
  }
  const ext = getDocFileExtension('', src);
  const fname = downloadName || (String(title || 'image').replace(/[\\/:*?"<>|]/g, '_') + '.' + ext);
  box.innerHTML = `
    <div style="background:#fff;border-radius:14px;max-width:92vw;max-height:92vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 25px 50px -12px rgba(0,0,0,0.5);cursor:default" onclick="event.stopPropagation()">
      <div style="padding:14px 20px;border-bottom:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;background:#f8fafc">
        <b style="font-size:15px;color:#0f172a;font-weight:700">${esc(title)}</b>
        <div style="display:flex;gap:8px">
          <button type="button" class="btn sm soft" id="lightbox-download-btn">${icon('download')}다운로드</button>
          <button type="button" class="btn sm" onclick="document.getElementById('image-lightbox-overlay').style.display='none'">닫기 ✕</button>
        </div>
      </div>
      <div style="padding:20px;overflow:auto;display:flex;justify-content:center;align-items:center;background:#0f172a">
        <img src="${esc(src)}" alt="${esc(title)}" style="max-width:100%;max-height:76vh;object-fit:contain;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.4)">
      </div>
    </div>
  `;
  const dlBtn = document.getElementById('lightbox-download-btn');
  if (dlBtn) dlBtn.onclick = () => triggerDocDownload(src, fname);
  box.style.display = 'flex';
};

function openContract(id, forceCashModal = false){
  const k = db.contracts.find(k => k.id === id);
  if (!k || !accessibleC(k.cid)) return;
  const c = findC(k.cid) || { id: k.cid, name: k.customerName || '고객', product: k.product || '창호' };
  const isRental = k.payCategory === 'rental' || k.type === '렌탈';
  const isCard = !isRental && (k.payCategory === 'card' || k.type === '카드');

  const rApp = (k.rentalAppId ? db.applications.find(a => a.id === k.rentalAppId) : null) ||
               db.applications.find(a => a.id === k.id || Number(a.cid) === Number(k.cid));
  const months = k.rentalPeriodMonths || rApp?.months || 60;
  const monthly = k.rentalMonthlyFee || rApp?.monthly || (k.amount ? Math.round((k.amount * 1.2) / months / 1000) * 1000 : 0);
  const total = k.rentalTotalFee || rApp?.total || (monthly * months) || k.amount;
  const upfront = k.rentalUpfrontFee !== undefined ? Number(k.rentalUpfrontFee) : Number(rApp?.upfront || 0);
  const rawRentalSt = k.rentalStatus || rApp?.status || '접수완료';
  const rentalStText = RENTAL_STATUS_MAP[rawRentalSt] || rawRentalSt;
  const schedules = getContractSchedules(k, isRental, upfront);
  const todayKst = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });

  const statusList = [...new Set([...getContractStatusNames(), k.status].filter(Boolean))];
  const canEditSettings = getUserAllowedMenuKeys(getActiveUser()).includes('settings');

  const scheduleRowsHtml = schedules.length
    ? `<div class="contract-schedule-panel">
        <div class="contract-schedule-head">
          <b>수납 일정 · 현금·카드 결제체크</b>
          <small>체크/결제 완료 시 실제 수납액 자동 반영</small>
        </div>
        ${schedules.map(s => {
          const isSchCard = s.method === 'card';
          const ord = isSchCard ? findScheduleCardOrder(k, s) : null;
          const isSchPaid = Boolean(s.paid || ord?.status === 'paid');
          if (isSchCard) {
            const quotaLabel = Number(s.installmentMonths || ord?.installmentMonths || 0) >= 2
              ? `${s.installmentMonths || ord.installmentMonths}개월 할부`
              : '일시불';
            return `<div class="contract-schedule-row">
              <div class="cs-left">
                <div><b>${esc(s.label)}</b> <span class="badge blue">카드 · ${esc(quotaLabel)}</span></div>
                <div class="cs-amt">${won(s.amount)}</div>
                ${isSchPaid ? `<small style="color:#059669;font-weight:700">✓ 결제완료일: ${esc(s.paidDate || ord?.approvedAtText || '-')}</small>` : `<small style="color:#64748b">카드 결제 확인 시 우측 체크 후 저장하세요.</small>`}
              </div>
              <div class="cs-right cs-cash-controls">
                <label class="checkline" style="margin:0;white-space:nowrap">
                  <input type="checkbox" id="inline-cash-chk-${esc(s.id)}" ${isSchPaid ? 'checked' : ''}>
                  <span>결제완료</span>
                </label>
                <input type="date" class="input" id="inline-cash-date-${esc(s.id)}" value="${esc(s.paidDate || todayKst)}" style="height:32px;padding:0 8px;width:136px;font-size:12px">
                <button type="button" class="btn sm ${isSchPaid ? 'soft' : 'primary'}" data-action="save-inline-cash-check" data-id="${esc(k.id)}" data-schedule="${esc(s.id)}">저장</button>
              </div>
            </div>`;
          }
          return `<div class="contract-schedule-row">
            <div class="cs-left">
              <div><b>${esc(s.label)}</b> <span class="badge dark">현금</span></div>
              <div class="cs-amt">${won(s.amount)}</div>
              ${isSchPaid ? `<small style="color:#059669;font-weight:700">✓ 입금완료일: ${esc(s.paidDate || '-')}</small>` : `<small style="color:#64748b">입금 확인 시 우측 체크 후 저장하세요.</small>`}
            </div>
            <div class="cs-right cs-cash-controls">
              <label class="checkline" style="margin:0;white-space:nowrap">
                <input type="checkbox" id="inline-cash-chk-${esc(s.id)}" ${isSchPaid ? 'checked' : ''}>
                <span>입금완료</span>
              </label>
              <input type="date" class="input" id="inline-cash-date-${esc(s.id)}" value="${esc(s.paidDate || todayKst)}" style="height:32px;padding:0 8px;width:136px;font-size:12px">
              <button type="button" class="btn sm ${isSchPaid ? 'soft' : 'primary'}" data-action="save-inline-cash-check" data-id="${esc(k.id)}" data-schedule="${esc(s.id)}">저장</button>
            </div>
          </div>`;
        }).join('')}
      </div>`
    : '';

  const amountSection = isRental ? `
    <div class="mini-stat"><span>월 렌탈료</span><b style="color:#3730a3;font-size:15px">월 ${won(monthly)} <small style="font-size:11px;color:#6366f1;font-weight:600">(${months}개월 약정)</small></b></div>
    <div class="mini-stat"><span>초기 납입금 (선납금)</span><b>${upfront > 0 ? `${won(upfront)} (${k.rentalUpfrontMethod === 'card' ? (k.rentalUpfrontInstallmentMonths >= 2 ? `카드 ${k.rentalUpfrontInstallmentMonths}개월 할부` : '카드 일시불') : '현금'})` : '없음 (0원)'}</b></div>
    <div class="mini-stat"><span>입금확인 수납액</span><b style="color:var(--green)">${won(k.paid)}</b></div>
    <div class="mini-stat"><span>렌탈 심사 상태</span><b>${badge(rentalStText, 'purple')}</b></div>
  ` : `
    <div class="mini-stat"><span>계약 총액</span><b>${won(k.amount)}</b></div>
    <div class="mini-stat"><span>입금·결제 확인액</span><b style="color:var(--green)">${won(k.paid)}</b></div>
    <div class="mini-stat"><span>남은 미수금</span><b style="color:var(--blue)">${won(Math.max(0, k.amount - k.paid))}</b></div>
  `;

  const body = `<div class="dialog-body">
    <div class="info-grid">
      <div><label>고객</label><b class="contract-name-line">${newLabelHtml(k)}${esc(c.name)} · ${esc(c.product)}</b></div>
      <div><label>계약번호 / 등록일시</label><b>${esc(k.id)}${k.createdAtText ? ` <small style="font-weight:500;color:#68778d">(${esc(k.createdAtText)})</small>` : ''}</b></div>
      <div><label>결제방식 · 세부조건</label><div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">${badge(isRental ? '렌탈' : isCard ? '카드' : '현금', isRental ? 'purple' : isCard ? 'blue' : 'dark')}<small style="font-weight:700;color:#334155">${esc(k.payMethod || '')}</small></div></div>
      <div><label>현재 계약·수납 상태</label>${badge(k.status)}</div>
    </div>
    <div class="contract-status-edit-box">
      <div style="flex:1;min-width:180px">
        <label for="contract-detail-status" style="display:block;font-size:11px;font-weight:700;color:#41536d;margin-bottom:4px">계약·수납 상태 변경</label>
        <select class="input" id="contract-detail-status">${options(statusList, k.status)}</select>
      </div>
      <button type="button" class="btn primary sm" data-action="save-contract-status" data-id="${esc(k.id)}" style="align-self:flex-end;height:36px">${icon('check')}상태 저장</button>
      ${canEditSettings ? `<button type="button" class="btn soft sm" data-action="go-contract-settings" style="align-self:flex-end;height:36px">${icon('settings')}상태값 설정</button>` : ''}
    </div>
    <div class="divider"></div>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px">
      <b style="font-size:13px;color:#1e293b">결제금액 · 약정 조건</b>
      <button type="button" class="btn sm soft" data-action="edit-contract-payment" data-id="${esc(k.id)}" data-from="contract-detail">${icon('edit')}결제방식 · 계약금액 수정</button>
    </div>
    ${amountSection}
    ${scheduleRowsHtml}
    ${k.note ? `<div class="mini-stat" style="margin-top:8px"><span>계약 비고</span><b>${esc(k.note)}</b></div>` : ''}
    <div class="divider"></div>
    <div class="info-grid">
      <div><label>실측일</label><b>${c.measure || '미정'}</b></div>
      <div><label>시공 예정일</label><b>${c.build || '미정'}</b></div>
    </div>
  </div>`;

  const rAppId = k.rentalAppId || rApp?.id || (isRental && String(k.id || '').startsWith('R-') ? k.id : null);
  const footer = `${btn('결제방식·금액 수정', 'edit-contract-payment', 'edit', 'primary', `data-id="${esc(k.id)}" data-from="contract-detail"`)}${btn('고객 보기', 'customer', 'users', '', `data-id="${c.id}"`)}${renderQuotePreviewButtons(c, 'soft')}${isRental ? (rAppId ? btn('렌탈 심사·서류 검토', 'application', 'file', 'purple-btn', `data-id="${rAppId}"`) : btn('렌탈 신청 확인', 'find-application', 'file', 'purple-btn', `data-id="${c.id}"`)) : ''}${btn('닫기', 'close')}`;

  openDialog('계약 상세', body, footer, '', `${esc(c.name)} 고객의 ${isRental ? '렌탈(60개월) 계약·약정' : isCard ? '카드 결제·수납' : '현금 수납'} 현황`);
}

const SUPPLEMENT_PRESETS = {
  blurry_id: '제출해주신 신분증 이미지에 빛 반사 또는 흐림이 있어 글자 확인이 어렵습니다. 밝은 곳에서 정면으로 다시 촬영하여 등록해 주세요.',
  cropped_id: '신분증 테두리 일부가 잘려 확인이 어렵습니다. 신분증 네 모서리가 모두 보이도록 다시 촬영해 주세요.',
  info_mismatch: '견적서 계약자 정보와 제출 서류 내용을 다시 대조해야 합니다. 계약자 본인 신분증으로 다시 등록해 주세요.',
  signature_redo: '전자 서명 획이 흐리거나 누락되어 확인이 어렵습니다. 서명란에 성함을 또렷하게 다시 서명해 주세요.',
  other: '원활한 렌탈 심사 진행을 위해 서류 재등록이 필요합니다. 안내 내용을 확인하신 후 다시 제출해 주세요.'
};

async function openSupplementDialog(appId) {
  const localApp = db.applications.find(x => x.id === appId);
  const custName = localApp?.name || localApp?.customerName || '고객';

  const body = `
    <div class="dialog-body">
      <div class="notice-text" style="margin-bottom:14px">
        고객에게 <b>72시간 동안 1회 유효한 서류 재제출 전용 링크</b>를 생성하여 전달합니다.
      </div>
      <div class="field">
        <label for="sup-type">보완 사유 유형</label>
        <select class="input" id="sup-type" onchange="
          const presets = ${JSON.stringify(SUPPLEMENT_PRESETS).replace(/"/g, '&quot;')};
          const msgEl = document.getElementById('sup-msg');
          if (msgEl) msgEl.value = presets[this.value] || '';
        ">
          <option value="blurry_id">신분증 빛 반사 / 흐림 (재촬영 요청)</option>
          <option value="cropped_id">신분증 테두리 잘림 (네 모서리 포함 요청)</option>
          <option value="info_mismatch">계약자 정보 / 명의 불일치</option>
          <option value="signature_redo">전자 서명 흐림 / 누락 (재서명 요청)</option>
          <option value="other">기타 심사 서류 보완 필요</option>
        </select>
      </div>
      <div class="field">
        <label for="sup-msg">고객 안내 메시지 (알림톡/문자 발송 내용)</label>
        <textarea id="sup-msg" rows="3" class="input" style="height:auto">${esc(SUPPLEMENT_PRESETS.blurry_id)}</textarea>
      </div>
      <div class="field">
        <label for="sup-basis">내부 심사 메모 (고객에게 비노출)</label>
        <input class="input" id="sup-basis" placeholder="내부 보완 요청 근거 기록 (예: 주민번호 뒷자리 마스킹 재확인 필요 등)">
      </div>
      <div class="field">
        <label>발송 및 전달 방식</label>
        <div style="display:flex;gap:14px;font-size:12px;margin-top:6px;flex-wrap:wrap">
          <label style="display:flex;align-items:center;gap:4px"><input type="radio" name="sup-channel" value="clipboard" checked> 링크 생성 후 클립보드 복사</label>
          <label style="display:flex;align-items:center;gap:4px"><input type="radio" name="sup-channel" value="lms"> LMS 문자 발송</label>
          <label style="display:flex;align-items:center;gap:4px"><input type="radio" name="sup-channel" value="alimtalk"> 카카오 알림톡</label>
        </div>
      </div>
    </div>
  `;

  const footer = `
    <button type="button" class="btn" data-action="application" data-id="${esc(appId)}">이전으로</button>
    <button type="button" class="btn primary" data-action="submit-supplement" data-id="${esc(appId)}">${icon('send')}보완 요청 생성 및 발송</button>
  `;

  openDialog('렌탈 서류 보완 요청', body, footer, '', `${esc(custName)} 고객 · 접수번호 ${esc(appId)}`);
}

const RENTAL_STATUS_MAP = {
  received: '신규 접수',
  review: '서류 확인 중',
  reviewing: '서류 확인 중',
  needs_info: '보완 요청',
  supplement: '보완 요청',
  screening: '심사 중',
  confirmed: '계약 확정',
  approved: '계약 확정',
  rejected: '진행 불가',
  cancelled: '취소'
};
let _activeRentalDocs = null;

function getDocFileExtension(mimeType = '', url = '') {
  const mt = String(mimeType || '').toLowerCase();
  if (mt.includes('jpeg') || mt.includes('jpg')) return 'jpg';
  if (mt.includes('webp')) return 'webp';
  if (mt.includes('pdf')) return 'pdf';
  if (mt.includes('gif')) return 'gif';
  if (mt.includes('png')) return 'png';
  const match = /^data:image\/([a-z0-9+.-]+);/i.exec(String(url || ''));
  if (match) return match[1].replace('jpeg', 'jpg');
  return 'png';
}

async function triggerDocDownload(src, filename) {
  if (!src) {
    toast('다운로드할 파일이 없습니다.');
    return;
  }
  const safeName = String(filename || 'document.png').replace(/[\\/:*?"<>|]/g, '_');
  const fireLink = (href) => {
    const a = document.createElement('a');
    a.href = href;
    a.download = safeName;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
  };
  try {
    if (String(src).startsWith('data:') || String(src).startsWith('blob:')) {
      fireLink(src);
      return;
    }
    const res = await fetch(src);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const blob = await res.blob();
    const objUrl = URL.createObjectURL(blob);
    fireLink(objUrl);
    setTimeout(() => URL.revokeObjectURL(objUrl), 2000);
  } catch {
    window.open(src, '_blank', 'noopener,noreferrer');
  }
}

function renderRentalDocCard({ kind, doc, title, iconName, completedLabel, emptyLabel, archivedText, lightboxTitle }) {
  const src = doc && (doc.dataUrl || doc.viewUrl);
  const dlBtn = src
    ? `<button type="button" class="btn sm soft" data-action="download-rental-doc" data-kind="${esc(kind)}" title="${esc(title)} 다운로드">${icon('download')}다운로드</button>`
    : '';
  let bodyHtml = '';
  if (src) {
    bodyHtml = `<div style="background:#fff;border:1px solid #cbd5e1;border-radius:8px;padding:8px;text-align:center;cursor:pointer;transition:border-color .2s" onclick="openImageLightbox('${esc(src)}', '${esc(lightboxTitle)}')">` +
      `<img src="${esc(src)}" alt="${esc(title)}" style="max-height:160px;max-width:100%;object-fit:contain;border-radius:4px;display:block;margin:0 auto;box-shadow:0 1px 3px rgba(0,0,0,0.1)">` +
      `<div style="font-size:11px;color:#64748b;margin-top:6px;display:flex;justify-content:space-between;align-items:center">` +
        `<span>${esc(doc.mimeType || 'image/png')}</span>` +
        `<span style="color:var(--blue);font-weight:600">클릭 시 확대 보기 🔍</span>` +
      `</div>` +
    `</div>`;
  } else if (doc) {
    bodyHtml = `<div style="padding:16px;text-align:center;background:#fff;border-radius:8px;border:1px dashed #cbd5e1;font-size:12px;color:#64748b">${esc(archivedText)}</div>`;
  } else {
    bodyHtml = `<div style="padding:20px;text-align:center;background:#fff;border-radius:8px;border:1px dashed #cbd5e1;font-size:12px;color:#94a3b8">${esc(emptyLabel)}</div>`;
  }
  return `<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:8px">` +
    `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">` +
      `<b style="font-size:12px;color:#334155;display:flex;align-items:center;gap:5px">${icon(iconName, 'sm')} ${esc(title)} ${doc ? '(v' + doc.versionNo + ')' : ''}</b>` +
      `<div style="display:flex;align-items:center;gap:6px">${doc ? badge(completedLabel, 'green') : badge('미제출', 'gray')}${dlBtn}</div>` +
    `</div>` +
    bodyHtml +
  `</div>`;
}

async function openApplication(id, contractId = null) {
  try {
    const [res, audRes] = await Promise.all([
      apiFetch('/api/admin/rental-applications/' + encodeURIComponent(id)),
      apiFetch('/api/admin/rental-applications/' + encodeURIComponent(id) + '/audit')
    ]);
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      toast(err.error || '렌탈 신청 상세를 불러올 수 없습니다.');
      return;
    }
    const detail = await res.json();
    const aud = audRes.ok ? await audRes.json() : { events: [] };
    const app = detail.application;
    const localApp = db.applications.find(x => x.id === app.id);
    const appNewHtml = newLabelHtml(localApp || { createdAt: app.submittedAt || app.createdAt });
    const sp = app.snapshotPricing || {};
    const perms = detail.permissions || {};
    const stepIdx = { received: 1, review: 2, needs_info: 2, screening: 3, confirmed: 4 }[app.status] || 1;
    const allowed = (app.allowedNextStatuses || [app.status]).filter(
      st => st !== 'confirmed' || perms.canConfirmContract || st === app.status
    );
    const idDoc = (detail.documents || []).find(d => d.kind === 'id_card' && d.isActive && !d.deletedAt);
    const sigDoc = (detail.documents || []).find(d => d.kind === 'signature' && d.isActive && !d.deletedAt);
    _activeRentalDocs = {
      id_card: idDoc || null,
      signature: sigDoc || null,
      appId: app.id,
      customerName: app.customerName || '고객'
    };

    // 연결된 계약 정보 및 고객 정보
    const contract = contractId
      ? db.contracts.find(k => k.id === contractId)
      : db.contracts.find(k => k.cid === Number(app.projectId) && k.type === '렌탈');
    const c = findC(app.projectId);

    // 계약 원장 요약 바 (렌탈 계약 연동 시 표시)
    const contractHeaderHtml = contract ? `
      <div style="background:#f1f5f9;border:1px solid #cbd5e1;border-radius:8px;padding:10px 14px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
        <div style="display:flex;align-items:center;gap:8px">
          <span style="font-weight:700;color:#0f172a;font-size:13px">${icon('contract')} 계약원장: <b>${esc(contract.id)}</b></span>
          ${badge(contract.status)}
          <span style="color:#64748b;font-size:12px">공사금액 <b>${won(contract.amount)}</b></span>
        </div>
        <button type="button" class="btn sm soft" data-action="cash-contract" data-id="${esc(contract.id)}">${icon('settings')}계약원장/수납 관리</button>
      </div>
    ` : '';

    const bodyHtml = '<div class="dialog-body">' +
      contractHeaderHtml +
      '<div class="timeline-strip">' +
        [['신청접수', 1], ['서류검토', 2], ['심사중', 3], ['계약확정', 4]].map(([lbl, idx]) =>
          '<span class="' + (idx <= stepIdx ? 'done' : '') + '">' + lbl + '</span>'
        ).join('') +
      '</div>' +
      '<div class="info-grid">' +
        '<div><label>계약자 (마스킹 연락처)</label><b class="contract-name-line">' + appNewHtml + esc(app.customerName) + ' (' + esc(app.maskedPhone) + ')</b></div>' +
        '<div><label>접수번호 / 생년월일</label><b>' + esc(app.id) + ' · ' + esc(app.maskedBirthDate) + '</b></div>' +
        '<div><label>선택 렌탈 플랜</label><b>' + esc(sp.planTitle || '60개월 렌탈') + '</b></div>' +
        '<div><label>신청 스냅샷 금액</label><b>초기 ' + won(sp.upfront || 0) + ' / 월 ' + won(sp.monthly || 0) + '</b></div>' +
      '</div>' +
      '<div class="divider"></div>' +

      // 고객 등록 사진(신분증) 및 전자 서명 이미지 직관적 표시 + 다운로드
      '<div style="margin:12px 0">' +
        '<div style="font-weight:700;font-size:13px;color:#1e293b;margin-bottom:10px;display:flex;align-items:center;gap:6px">' +
          icon('shield') + ' 고객 등록 서류 및 사진' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(240px, 1fr));gap:12px">' +
          renderRentalDocCard({
            kind: 'id_card',
            doc: idDoc,
            title: '신분증 사진',
            iconName: 'shield',
            completedLabel: '등록 완료',
            emptyLabel: '등록된 신분증 사진이 없습니다.',
            archivedText: '신분증 파일 암호화 안전 보관 중 (' + (idDoc?.mimeType || 'image/png') + ')',
            lightboxTitle: '고객 등록 신분증 사진'
          }) +
          renderRentalDocCard({
            kind: 'signature',
            doc: sigDoc,
            title: '전자 서명',
            iconName: 'edit',
            completedLabel: '서명 완료',
            emptyLabel: '등록된 서명이 없습니다.',
            archivedText: '전자 서명 보관 중',
            lightboxTitle: '고객 전자 서명'
          }) +
        '</div>' +
      '</div>' +

      (role === '본사 관리자' ? (
        '<form data-submit="application" data-id="' + esc(app.id) + '" style="margin-top:14px">' +
          '<input type="hidden" name="expectedVersion" value="' + Number(app.revision || 1) + '">' +
          '<div style="display:flex;gap:12px;flex-wrap:wrap;margin:10px 0 14px;padding:10px 12px;background:#f6f9fc;border-radius:8px;font-size:12px">' +
            '<label style="display:flex;align-items:center;gap:5px"><input type="checkbox" name="checkId" ' + (app.checks?.id ? 'checked' : '') + '> 신분증 확인</label>' +
            '<label style="display:flex;align-items:center;gap:5px"><input type="checkbox" name="checkSig" ' + (app.checks?.signature ? 'checked' : '') + '> 서명 확인</label>' +
            '<label style="display:flex;align-items:center;gap:5px"><input type="checkbox" name="checkConsent" ' + (app.checks?.consent ? 'checked' : '') + '> 필수동의 확인</label>' +
          '</div>' +
          '<div class="field-grid">' +
            '<div class="field"><label for="crm-app-status">변경할 진행 상태</label><select class="input" id="crm-app-status" name="nextStatus">' +
              allowed.map(st => '<option value="' + esc(st) + '" ' + (st === app.status ? 'selected' : '') + '>' + esc(RENTAL_STATUS_MAP[st] || st) + '</option>').join('') +
            '</select></div>' +
            '<div class="field"><label for="crm-app-ref">렌탈사 승인·계약번호 (계약확정 시 필수)</label><input class="input" id="crm-app-ref" name="contractReference" value="' + esc(app.contractReference || '') + '" placeholder="예: KCC-RNT-20261112-01"></div>' +
          '</div>' +
          '<div class="field"><label>검토 메모 / 상태 변경 사유</label><textarea name="review" placeholder="검토 결과, 확정 승인 근거 또는 취소·보완 사유를 입력하세요.">' + esc(app.reviewNote || '') + '</textarea></div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            '<button class="btn primary" style="flex:1" type="submit">검토 결과 서버 저장</button>' +
            '<button type="button" class="btn soft" data-action="open-supplement-dialog" data-id="' + esc(app.id) + '">' + icon('send') + '고객 서류 보완 요청</button>' +
          '</div>' +
        '</form>'
      ) : '<div class="notice-text">파트너 계정은 마스킹된 진행 상태만 조회할 수 있습니다.</div>') +
      ((aud.events && aud.events.length)
        ? '<div class="divider"></div><h4 style="margin:0 0 8px;font-size:12px">최근 감사 이력 (' + aud.events.length + '건)</h4>' +
          aud.events.slice(0, 4).map(ev =>
            '<div class="mini-stat"><span>' + esc(ev.action) + ' · ' + esc(ev.actorName) + '</span><b>' + esc((ev.eventTime || '').slice(0, 16).replace('T', ' ')) + '</b></div>'
          ).join('')
        : '') +
    '</div>';

    const footerButtons = [
      c ? btn('고객 보기', 'customer', 'users', '', `data-id="${c.id}"`) : '',
      renderQuotePreviewButtons(c, 'soft'),
      btn('(렌탈) 동의서 양식 출력', 'open-form-preview-by-app', 'file', 'primary', `data-app-id="${esc(app.id)}"`),
      contract ? btn('계약 원장 보기', 'cash-contract', 'contract', 'soft', `data-id="${contract.id}"`) : '',
      btn('닫기', 'close', '', 'secondary')
    ].filter(Boolean).join('');

    openDialog(
      '렌탈 신청 상세 · ' + esc(app.statusLabel),
      bodyHtml,
      footerButtons,
      '',
      esc(app.customerName) + ' 고객 · 총 납부 예정 ' + won(sp.total || 0) + ' (Rev.' + (app.revision || 1) + ')'
    );
  } catch (err) {
    toast('렌탈 상세 조회 실패: ' + err.message);
  }
}
let rentalDraft=null;
function rentalStep(step){const c=accessibleC(rentalDraft.cid);if(!c)return;let body='';if(step===1)body=`<div class="notice-text" style="margin-bottom:17px">렌탈 신청 화면 체험입니다. 실제 접수되지 않으며 예시 정보만 입력해 주세요.</div><div class="field-grid">${field('신청자명','r-name',rentalDraft.name,'text',true)}${field('휴대폰','r-phone',rentalDraft.phone,'tel',true)}</div>${field('설치 주소','r-address',rentalDraft.address,'text',true)}${selectField('희망 기간','r-plan',['36개월','48개월','60개월'],rentalDraft.plan)}<button class="btn primary block" type="submit">다음 · 제출서류 확인 ${icon('arrow')}</button>`;if(step===2)body=`<div class="file-card">${icon('shield')}<div><b>신분증 제출 영역</b><small>실제 운영 시 본인확인 서류를 안전하게 제출합니다.</small></div></div><div class="notice-text">이 체험 화면에서는 실제 신분증을 받지 않습니다. ‘예시 서류 확인’으로 다음 단계를 확인할 수 있습니다.</div><label class="checkline"><input type="checkbox" name="sample" required>예시 서류 제출 화면을 확인했습니다.</label><button class="btn primary block" type="submit">다음 · 동의 및 신청 확인 ${icon('arrow')}</button>`;if(step===3)body=`<div class="info-grid"><div><label>신청자</label><b>${esc(rentalDraft.name)}</b></div><div><label>희망 기간</label><b>${rentalDraft.plan}</b></div></div><div class="divider"></div><div class="notice-text">신청 접수 후 담당자가 조건 및 서류를 확인하는 흐름입니다. 신청 접수만으로 렌탈 계약이 체결되지는 않습니다.</div><label class="checkline"><input type="checkbox" name="consent" required>체험용 개인정보 동의 화면을 확인했습니다.</label><div class="field"><label>신청 확인 · 이름 입력</label><input class="input" name="signature" required placeholder="${esc(rentalDraft.name)}"></div><button class="btn primary block" type="submit">체험 신청 완료</button>`;openDialog('렌탈 신청',`<div class="steps">${['신청정보','제출서류','동의·확인'].map((s,i)=>`<span class="${i+1===step?'active':''}"><i>${i+1}</i>${s}</span>`).join('')}</div><form data-submit="rental" data-step="${step}"><div class="dialog-body">${body}</div></form>`,'','','고객 견적서에서 바로 이어지는 신청 흐름')}
function showSchedule(id){const c=accessibleC(id)||visibleCustomers()[0];formDialog('실측 일정 등록',`<div class="field"><label>고객·공사건</label><select name="cid" class="input">${visibleCustomers().map(x=>`<option value="${x.id}" ${x.id===c?.id?'selected':''}>${esc(x.name)} · ${esc(x.address)}</option>`).join('')}</select></div><div class="field-grid">${field('희망일','date',c?.measure||'2026-11-13','date',true)}${selectField('희망 시간대','time',['오전 10:00','오후 14:00','오후 16:00'],'오후 14:00')}</div><div class="notice-text">체험 데이터에 실측 예정 일정을 등록합니다. 실제 방문 일정은 담당팀 배정 후 확정합니다.</div>`,'schedule','방문 일정과 현장 정보를 함께 관리합니다.')}
function download(name,content,mime='text/csv;charset=utf-8'){const blob=new Blob(['\ufeff',content],{type:mime}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function csvCell(v){let s=String(v??'');if(/^[=+@-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'}
async function copy(text){try{await navigator.clipboard.writeText(text);toast('링크를 복사했습니다.')}catch{openDialog('링크 복사',`<div class="dialog-body"><input class="input" value="${esc(text)}" readonly style="width:100%"><p class="field-hint">링크를 선택해 복사해 주세요.</p></div>`)}}
function productURL(i){const p=db.products[i];if(!p?.url)return '';try{const uObj=getActiveUser();const isP=isPartnerUser(uObj);const u=new URL(p.url,window.location.origin);if(isP)u.searchParams.set('partner',uObj.org||uObj.username||'partner');return u.href}catch{return p.url}}
function syncCloneLinkUrlPreview() {
  const form = $('#clone-link-form');
  const box = $('#clone-url-preview');
  if (!form || !box) return;
  const prodSel = $('#clone-link-product', form);
  const selOpt = prodSel?.options[prodSel.selectedIndex];
  const baseUrl = selOpt?.dataset?.url || '/';
  const codeRaw = ($('#clone-link-code', form)?.value || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '_');
  const code = codeRaw || '__AUTO__';
  const full = buildTrackingUrl({
    targetUrl: baseUrl,
    code
  });
  box.textContent = codeRaw ? full : full.replace('__AUTO__', '자동생성5자리');
}
function openCloneLinkDialog(linkId = null, defaultProdIdx = null) {
  const existing = linkId ? (db.landingLinks || []).find(x => Number(x.id) === Number(linkId)) : null;
  const isEdit = Boolean(existing);
  const products = db.products || [];
  let defaultProd = products[0] || { id: 1, name: 'KCC 홈씨씨 창호', category: '창호', url: '/landing/' };
  if (isEdit && existing.productId) {
    defaultProd = products.find(p => Number(p.id) === Number(existing.productId)) || defaultProd;
  } else if (defaultProdIdx !== null && defaultProdIdx !== undefined && products[Number(defaultProdIdx)]) {
    defaultProd = products[Number(defaultProdIdx)];
  } else {
    defaultProd = products.find(p => p.url && p.url.startsWith('/')) || defaultProd;
  }

  const activeU = getActiveUser();
  const isP = isPartnerUser(activeU);
  const partnerChoices = isP ? [activeU.org] : ['직영', ...(db.partners || []).map(p => p.name)];
  const initChannel = existing?.channel || (isP ? '파트너 전용링크' : '네이버 검색광고');
  const initMedium = existing?.medium || (isP ? '파트너추천' : '검색광고');
  const initPartner = existing?.partnerName || (isP ? activeU.org : '직영');

  const prodList = products.length ? products : [defaultProd];
  const prodOptionsHtml = prodList.map((p, idx) => {
    const tUrl = p.url || '/landing/';
    const isSel = Number(p.id || idx) === Number(defaultProd.id || 0);
    return `<option value="${p.id || ''}" data-url="${esc(tUrl)}" ${isSel ? 'selected' : ''}>${esc(p.name)} (${esc(p.category)} · ${esc(tUrl)})</option>`;
  }).join('');

  const chipsHtml = AD_CHANNEL_PRESETS.map(ch =>
    `<button type="button" class="ad-ch-chip ${initChannel === ch ? 'active' : ''}" data-action="pick-ad-channel" data-value="${esc(ch)}">${esc(ch)}</button>`
  ).join('');

  const body = `<form id="clone-link-form" data-submit="clone-link" ${isEdit ? `data-id="${existing.id}"` : ''}>
    <div class="dialog-body">
      <div class="notice-text" style="margin-bottom:16px">
        선택한 <b>기본 랜딩페이지</b>는 그대로 유지되면서, <b>어디에 광고를 넣을지(채널·캠페인 정보)</b>가 자동 기록되는 전용 복제 URL을 발급합니다.
      </div>
      <div class="field">
        <label for="clone-link-product">1. 복사할 원본 기본 랜딩페이지 <span>*</span></label>
        <select class="input" id="clone-link-product" name="productId">${prodOptionsHtml}</select>
      </div>
      <div class="field">
        <label for="clone-link-channel">2. 어디에 광고를 넣으시나요? (광고채널 선택 또는 직접입력) <span>*</span></label>
        <div class="ad-ch-chips">${chipsHtml}</div>
        <input class="input" id="clone-link-channel" name="channel" value="${esc(initChannel)}" placeholder="예: 네이버 검색광고, 당근마켓, 인스타그램, 강남 맘카페 등" required>
      </div>
      <div class="field">
        <label for="clone-link-name">3. 광고 캠페인 / 링크 구분명 <span>*</span></label>
        <input class="input" id="clone-link-name" name="name" value="${esc(existing?.name || '')}" placeholder="예: 파워링크_30평대_특가, 당근_하남미사_단열광고" required>
        <p class="field-hint">고객관리 목록에서 채널 배지 바로 옆에 함께 표시되어 어떤 광고 소재인지 즉시 구분할 수 있습니다.</p>
      </div>
      <div class="field-grid">
        <div class="field">
          <label for="clone-link-medium">광고 유형 / 지면</label>
          <select class="input" id="clone-link-medium" name="medium">${options(AD_MEDIUM_OPTIONS, initMedium, '선택(선택사항)')}</select>
        </div>
        <div class="field">
          <label for="clone-link-partner">귀속 파트너</label>
          <select class="input" id="clone-link-partner" name="partnerName">${options(partnerChoices, initPartner)}</select>
        </div>
      </div>
      <div class="field">
        <label for="clone-link-code">추적 식별 코드 (선택)</label>
        <input class="input" id="clone-link-code" name="code" value="${esc(existing?.code || '')}" placeholder="비워두면 채널명 비노출 짧은 코드 자동 생성 (예: k7m2x)">
        <p class="field-hint">URL에는 짧은 코드(<code>?ch=코드</code>)만 노출되며, 채널명·캠페인명·파트너 귀속은 서버에서 자동 매칭됩니다.</p>
      </div>
      <div class="field">
        <label>생성될 광고 배포 링크 미리보기</label>
        <div class="clone-url-preview-box">
          <code id="clone-url-preview"></code>
          <button type="button" class="btn sm soft" data-action="copy-clone-preview">${icon('copy')}복사</button>
        </div>
      </div>
      <div class="field">
        <label for="clone-link-memo">운영 메모 (선택)</label>
        <input class="input" id="clone-link-memo" name="memo" value="${esc(existing?.memo || '')}" placeholder="집행 예산, 타겟 지역, 광고 계정 메모 등">
      </div>
      ${isEdit ? `<label class="checkline"><input type="checkbox" name="isActive" ${existing.isActive !== false ? 'checked' : ''}> <b>링크 활성화 (운영중)</b></label>` : ''}
    </div>
    <div class="dialog-footer">
      ${btn('취소', 'close')}
      <button type="submit" class="btn primary">${icon('link')}${isEdit ? '복제 링크 수정 저장' : '광고링크 복제·생성 및 복사'}</button>
    </div>
  </form>`;

  openDialog(
    isEdit ? '복제 광고링크 수정' : '기본 랜딩페이지 복제 · 광고채널 링크 생성',
    body,
    '',
    '',
    '생성된 링크를 광고 매체에 등록하면 유입 채널과 성과가 자동 분석됩니다.'
  );
  syncCloneLinkUrlPreview();
}
function normalizeURL(url){const s=String(url??'').trim();if(!s)return '';if(s.startsWith('/'))return s;return /^https?:\/\//i.test(s)?s:'https://'+s}
function validateURL(url){if(!url)return true;const s=String(url).trim();if(s.startsWith('/'))return true;try{const u=new URL(s,window.location.origin);return ['https:','http:'].includes(u.protocol)&&Boolean(u.hostname)}catch{return false}}
document.addEventListener('click',async e=>{
  // 모달(다이얼로그) 바깥 오버레이 영역을 클릭해도 창이 닫히지 않고 작업 상태를 유지하도록 차단
  if($('.overlay')&&!e.target.closest('.dialog'))return;
  if(e.target.matches('input[type=checkbox]'))return;
  const el=e.target.closest('[data-action]');
  if(!el)return;
  const a=el.dataset.action,id=el.dataset.id,v=el.dataset.value;
switch(a){case'toggle-nav':setMobileNav(!mobileNavOpen);break;case'close-nav':setMobileNav(false);break;case'refresh-data':{const seq=++navSyncSeq;navSyncing=true;render();syncFromServer().then(()=>{if(seq!==navSyncSeq)return;navSyncing=false;render();toast('최신 서버 데이터를 불러왔습니다.');}).catch(()=>{if(seq!==navSyncSeq)return;navSyncing=false;render();});break;}case'nav':{setMobileNav(false);page=el.dataset.page;selected.clear();selectedQuotes.clear();const seq=++navSyncSeq;navSyncing=true;render();window.scrollTo(0,0);if(page==='inquiries'){loadInquiryThreads();}syncFromServer().then(()=>{if(seq!==navSyncSeq)return;navSyncing=false;render();if(page==='stats')refreshAnalytics();if(page==='inquiries')loadInquiryThreads({silent:true});toast('최신 서버 데이터를 새로고침했습니다.');}).catch(()=>{if(seq!==navSyncSeq)return;navSyncing=false;render();});break;}case'close':closeDialog();break;case'customer':openCustomer(id);break;case'inquiry-select':{const phone=el.dataset.phone||'';if(phone){inquiryNewPhoneMode=false;inquirySelectedPhone=phone;render();loadInquiryMessages(phone,{silent:false,markRead:true});}break;}case'inquiry-filter':{inquiryFilter=v||'all';const listEl=$('#inquiry-thread-list');if(listEl)listEl.innerHTML=renderInquiryThreadListHtml();$$('[data-action="inquiry-filter"]').forEach(b=>b.classList.toggle('primary',b.dataset.value===inquiryFilter));break;}case'inquiry-refresh':{loadInquiryThreads({silent:false});if(inquirySelectedPhone&&!inquiryNewPhoneMode)loadInquiryMessages(inquirySelectedPhone,{silent:false,markRead:true});toast('문자 내역을 동기화했습니다.');break;}case'inquiry-new':{inquiryNewPhoneMode=true;inquiryNewPhoneInput='';render();const inp=$('#inquiry-new-phone');if(inp)inp.focus();break;}case'inquiry-send':{sendInquirySms();break;}case'new-customer':openNewCustomer();break;case'open-daangn-sync':openDaangnSyncDialog();break;case'run-daangn-sheet-sync':runDaangnSheetSync();break;case'copy-daangn-apps-script':{const code=getDaangnAppsScriptCode();if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(code).then(()=>toast('Apps Script 코드가 클립보드에 복사되었습니다.'));}else{const ta=document.getElementById('daangn-apps-script-box');if(ta){ta.select();document.execCommand('copy');toast('Apps Script 코드가 복사되었습니다.');}}break;}case'search-cust-address':openCustomerAddressSearch();break;case'close-cust-addr-search':{const w=document.getElementById('cust-addr-search-wrap');if(w)w.hidden=true;closeAddressSearchModal();break;}case'search-detail-address':openCustomerAddressSearch('detail-address','detail-address-detail');break;case'close-addr-search-modal':closeAddressSearchModal();break;case'use-cust-addr-variant':{const inp=document.getElementById('cust-address-base');if(inp&&v){inp.value=v;const det=document.getElementById('cust-address-detail');if(det)det.focus();}break;}case'customer-tab':customerTab=v;render();break;case'filter-all':stageFilter='';customerTab='all';render();break;case'filter-stage':stageFilter=v;customerTab='all';render();break;case'reset-filters':query='';stageFilter='';productFilter='';partnerFilter='';sourceFilter='';linkFilter='';periodFilter='all';customerTab='all';render();break;case'clear-link-filter':linkFilter='';render();break;case'go-products-links':page='products';render();window.scrollTo(0,0);break;case'product-link-cat':productLinkCatFilter=v||'all';render();break;case'jump-link-customers':{
  const targetLink = (db.landingLinks || []).find(ll => Number(ll.id) === Number(id));
  linkFilter = String(id || '');
  sourceFilter = targetLink?.channel || '';
  query = '';
  stageFilter = '';
  productFilter = '';
  partnerFilter = '';
  periodFilter = 'all';
  customerTab = 'all';
  page = 'customers';
  render();
  window.scrollTo(0, 0);
  if (targetLink) toast(`[${targetLink.channel} · ${targetLink.name}] 유입 고객만 필터링하여 표시합니다.`);
  break;
}case'detail-tab':openCustomer(id,v);break;
case'delete-note':{
  const c = accessibleC(id);
  const noteId = el.dataset.noteId || '';
  const nType = el.dataset.type || detailTab || 'notes';
  if (!c || !noteId) break;
  const label = nType === 'feedback' ? '피드백' : '상담 이력';
  if (!confirm(`이 ${label}을 삭제하시겠습니까?`)) break;
  el.disabled = true;
  try {
    const res = await apiFetch('/api/customers/' + c.id + '/notes?noteId=' + encodeURIComponent(noteId), {
      method: 'DELETE'
    });
    const resData = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(resData.error || `${label} 삭제에 실패했습니다.`);
    if (Array.isArray(c.notes)) c.notes = c.notes.filter(n => n.noteId !== noteId);
    if (Array.isArray(db.notes[c.id])) db.notes[c.id] = db.notes[c.id].filter(n => n.noteId !== noteId);
    save();
    await loadCustomerDetail(c.id);
    if (detailId === c.id) openCustomer(c.id, detailTab || 'notes');
    render();
    toast(`${label}이 삭제되었습니다.`);
  } catch (err) {
    toast(err?.message || `${label} 삭제 중 오류가 발생했습니다.`);
  } finally {
    el.disabled = false;
  }
  break;
}case'quote-tab':quoteTab=v;selected.clear();selectedQuotes.clear();render();break;case'green-quote-tab':greenQuoteTab=v;selected.clear();selectedGreenQuotes.clear();render();break;case'toggle-quote-inquiry':{const numId=Number(id);if(expandedQuoteInquiries.has(numId))expandedQuoteInquiries.delete(numId);else expandedQuoteInquiries.add(numId);const keepY=window.scrollY;render();window.scrollTo(0,keepY);break}case'contract-tab':contractTab=v;render();break;case'settings-tab':settingsTab=v;render();if(v==='integrations')refreshMessagingStatus(true);if(v==='sms-history')loadSmsHistoryData(true);break;
case'clear-quote-phone':{
  (async()=>{
    try{
      const res = await apiFetch('/api/settings/quote-phone', { method: 'PUT', body: { phone: '', managerName: '' } });
      const resData = await res.json();
      if(!res.ok) throw new Error(resData.error || '초기화 실패');
      quoteConsultPhone = '';
      quoteConsultManagerName = '';
      try{
        localStorage.setItem('kcc_quote_consult_phone', '');
        localStorage.setItem('kcc_quote_consult_manager', '');
      }catch{}
      render();
      toast('모바일 견적서 담당자 및 전화상담 번호를 기본값으로 초기화했습니다.');
    }catch(err){
      toast(err.message || '초기화에 실패했습니다.');
    }
  })();
  break;
}case'new-quote':openEditor(id, el.dataset.type || '', el.dataset.quoteId ? Number(el.dataset.quoteId) : null, el.dataset.program || 'standard');break;
  case'new-green-quote':openEditor(id, el.dataset.type || '', el.dataset.quoteId ? Number(el.dataset.quoteId) : null, 'greenhome');break;
  case'preview':openPreview(id, null, 'quote', el.dataset.type || '', el.dataset.quoteId || null, el.dataset.program || '');break;
  case'editor-preview':stashActiveEditorVariant();openPreview(editor.cid, { ...editor, ...editorTotal() }, 'quote', el.dataset.type || editor.type || '가견적', null, editor.programType || 'standard');break;
case'open-customer-window':{
  const c = accessibleC(id);
  if (!c) break;
  const reqType = previewQuoteType || el.dataset.type || '';
  const targetToken =
    (reqType === '최종견적' ? c.finalQuote?.token : c.roughQuote?.token) ||
    c.token ||
    c.finalQuote?.token ||
    c.roughQuote?.token ||
    '';
  const win = window.open('about:blank', '_blank');
  try {
    const res = await fetch('/api/public/quotes/login', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...(targetToken ? { token: targetToken } : {}),
        name: c.name,
        phone: c.phone
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      if (win && !win.closed) win.close();
      toast(data.error || '고객 화면 자동 로그인에 실패했습니다.');
      break;
    }
    const finalTok = data?.quote?.access_token || targetToken;
    const isGreenTok = data?.quote?.program_type === 'greenhome' || page === 'greenQuotes';
    const basePage = isGreenTok ? '/quote-green.html' : '/quote.html';
    const targetUrl = finalTok ? (`${basePage}?token=${encodeURIComponent(finalTok)}`) : basePage;
    if (win && !win.closed) {
      win.location.href = targetUrl;
    } else {
      window.open(targetUrl, '_blank', 'noopener');
    }
  } catch {
    if (win && !win.closed) win.close();
    toast('고객 화면을 여는 중 오류가 발생했습니다.');
  }
  break;
}
  case'send-quote':openSendQuote(id, el.dataset.type || '', el.dataset.quoteId ? Number(el.dataset.quoteId) : null, el.dataset.program || '');break;
  case'apply-discount-manwon-cut':{
    if (!editor) break;
    const cutAmt = calcManwonCutDiscount(editorTotal().originalPrice);
    editor.discount = cutAmt;
    editor.discountAutoCut = true;
    const inp = $('#discount-input');
    if (inp) inp.value = num(cutAmt);
    const sumBox = $('#quote-summary');
    if (sumBox) sumBox.innerHTML = editorSummary();
    syncEditorLivePreview();
    break;
  }
  case'set-upfront-discount':{
    if (!editor) break;
    const amt = Math.max(0, Math.round(Number(v) || 0));
    editor.upfrontDiscount = amt;
    editor.upfrontDiscountAutoCut = false;
    const inp = $('#upfront-discount-input');
    if (inp) inp.value = num(amt);
    const sumBox = $('#quote-summary');
    if (sumBox) sumBox.innerHTML = editorSummary();
    syncEditorLivePreview();
    break;
  }
  case'prev-quote-type':{
    previewQuoteType = v === '최종견적' ? '최종견적' : '가견적';
    previewQuoteId = null;
    $$('[data-action="prev-quote-type"]').forEach(b => {
      const isMatch = b.dataset.value === previewQuoteType;
      b.classList.toggle('active', isMatch);
      b.classList.toggle('rough-active', isMatch && previewQuoteType === '가견적');
      b.classList.toggle('final-active', isMatch && previewQuoteType === '최종견적');
    });
    const cCur = accessibleC(quotePreviewId);
    if (cCur) {
      const bannerEl = $('#preview-type-banner');
      if (bannerEl) bannerEl.outerHTML = buildPreviewBannerHtml(cCur, activeDraftPreview, previewQuoteType);
      if (!activeDraftPreview) {
        const extLink = $('#preview-open-ext');
        if (extLink) extLink.dataset.type = previewQuoteType;
        const copyBtn = $('#preview-copy-btn');
        if (copyBtn) {
          copyBtn.dataset.type = previewQuoteType;
          copyBtn.innerHTML = icon('link') + esc(previewQuoteType) + ' 링크 복사';
        }
        const sendBtn = $('#preview-send-btn');
        if (sendBtn) {
          sendBtn.dataset.type = previewQuoteType;
          sendBtn.innerHTML = icon('send') + esc(previewQuoteType) + ' 문자·카톡 발송';
        }
        const contractBtn = $('#preview-contract-btn');
        if (contractBtn) {
          contractBtn.dataset.quoteType = previewQuoteType;
          contractBtn.innerHTML = icon('contract') + esc(previewQuoteType) + ' 금액으로 계약 등록';
        }
        $$('.preview-toolbar [data-action="new-contract"]').forEach(b => {
          b.dataset.quoteType = previewQuoteType;
        });
      }
    }
    const ifr = $('#crm-quote-iframe');
    if (ifr?.contentWindow) {
      ifr.contentWindow.postMessage({ type: 'SET_PREVIEW_QUOTE_TYPE', quoteType: previewQuoteType }, '*');
    }
    break;
  }
  case'switch-send-quote-type':{
    if (!sendState) break;
    const nextType = v === '최종견적' ? '최종견적' : '가견적';
    const targetMeta = nextType === '최종견적' ? sendState.finalQuote : sendState.roughQuote;
    if (!targetMeta) {
      sendState.previewTab = nextType === '최종견적' ? 'final' : 'rough';
      renderSendDialog();
      toast('아직 정식 [' + nextType + ']이 발행 전입니다. 우측에서 ' + nextType + ' 화면 예시를 미리 확인하세요.');
      break;
    }
    sendState.quoteType = nextType;
    sendState.quoteId = targetMeta.id;
    sendState.totalPrice = targetMeta.total_price;
    sendState.quoteUrl = location.origin + '/quote.html';
    sendState.tpl = nextType === '최종견적' ? 'final' : 'basic';
    sendState.message = makeSendTemplate(sendState.tpl, sendState.recipientName, sendState.product, sendState.quoteType, sendState.totalPrice, sendState.quoteUrl);
    renderSendDialog();
    toast('[' + nextType + ' · ' + won(sendState.totalPrice) + '] 발송 문구와 링크로 전환되었습니다.');
    break;
  }
  case'prev-view':{
    previewViewMode = v === 'login' ? 'login' : 'quote';
    $$('[data-action="prev-view"]').forEach(b => b.classList.toggle('active', b.dataset.value === previewViewMode));
    const ifr = $('#crm-quote-iframe');
    if (ifr?.contentWindow) ifr.contentWindow.postMessage({ type: 'SET_PREVIEW_VIEW', view: previewViewMode }, '*');
    break;
  }
  case'prev-width':{
    previewDeviceWidth = v === 'wide' ? 'wide' : 'mobile';
    $$('[data-action="prev-width"]').forEach(b => b.classList.toggle('active', b.dataset.value === previewDeviceWidth));
    $('#crm-preview-frame')?.classList.toggle('wide-mode', previewDeviceWidth === 'wide');
    $('.dialog.preview-drawer')?.classList.toggle('wide-drawer', previewDeviceWidth === 'wide');
    const ifr = $('#crm-quote-iframe');
    if (ifr?.contentWindow) ifr.contentWindow.postMessage({ type: 'SET_PREVIEW_DEVICE', device: previewDeviceWidth }, '*');
    break;
  }
  case'switch-send-ch':{
    if (sendState) {
      sendState.channel = v === 'sms' ? 'sms' : 'kakao';
      renderSendDialog();
    }
    break;
  }
  case'apply-send-tpl':{
    if (sendState) {
      sendState.tpl = v;
      sendState.message = makeSendTemplate(v, sendState.recipientName, sendState.product, sendState.quoteType, sendState.totalPrice, sendState.quoteUrl);
      sendState.previewTab = 'message';
      renderSendDialog();
    }
    break;
  }
  case'send-preview-tab':{
    if (sendState) {
      sendState.previewTab = v;
      renderSendDialog();
    }
    break;
  }
  case'copy-send-msg':{
    if (sendState) {
      copy(sendState.message);
      toast('안내 문구와 전용 견적서 링크를 클립보드에 복사했습니다.');
    }
    break;
  }
  case'open-messaging-config':{
    openMessagingIntegrationDialog();
    break;
  }
  case'gen-bridge-secret':{
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    let token = 'kcc_';
    for (let i = 0; i < 20; i++) token += chars[Math.floor(Math.random() * chars.length)];
    const inp = $('#edit-form[data-submit="messaging-config"] [name="bridgeSecret"]');
    if (inp) {
      inp.value = token;
      inp.focus();
      inp.select();
    }
    copy(token);
    toast('새 브릿지 시크릿 키를 생성해 복사했습니다. 하단의 [연동 설정 저장]을 눌러주세요.');
    break;
  }
  case'copy-bridge-url':{
    const url = el.dataset.url || (typeof location !== 'undefined' ? location.origin : '');
    copy(url);
    toast('서버 URL을 복사했습니다: ' + url);
    break;
  }
  case'reset-msg-templates':{
    const form = $('#edit-form[data-submit="messaging-config"]');
    if (form) {
      const basicEl = form.querySelector('[name="msgTemplateBasic"]');
      const finalEl = form.querySelector('[name="msgTemplateFinal"]');
      if (basicEl) basicEl.value = DEFAULT_QUOTE_MESSAGE_TEMPLATES.basic;
      if (finalEl) finalEl.value = DEFAULT_QUOTE_MESSAGE_TEMPLATES.final;
      toast('기본 견적 안내 문구로 복원했습니다. 하단의 [연동 설정 저장]을 눌러 반영하세요.');
    }
    break;
  }
  case'reset-customer-receipt-template':{
    const form = $('#edit-form[data-submit="messaging-config"]');
    if (form) {
      const elTpl = form.querySelector('[name="msgTemplateCustomerReceipt"]');
      if (elTpl) elTpl.value = DEFAULT_CUSTOMER_RECEIPT_TEMPLATE;
      toast('기본 상담신청 접수 안내 문구로 복원했습니다. 하단의 [연동 설정 저장]을 눌러 반영하세요.');
    }
    break;
  }
  case'reset-econtract-template':{
    const form = $('#edit-form[data-submit="messaging-config"]');
    if (form) {
      const elTpl = form.querySelector('[name="msgTemplateEcontract"]');
      if (elTpl) elTpl.value = DEFAULT_ECONTRACT_MSG_TEMPLATE;
      toast('기본 전자계약서 안내 문구로 복원했습니다. 하단의 [연동 설정 저장]을 눌러 반영하세요.');
    }
    break;
  }
  case'test-messaging-send':{
    const form = $('#edit-form[data-submit="messaging-config"]');
    const testPhone = ($('#test-msg-phone')?.value || '').trim();
    const testChannel = $('#test-msg-channel')?.value || 'sms';
    if (testPhone.replace(/\D/g, '').length < 10) {
      toast('테스트 수신 휴대폰 번호 10~11자리를 입력해 주세요.');
      $('#test-msg-phone')?.focus();
      break;
    }
    const fd = form ? new FormData(form) : null;
    const rawForm = fd ? Object.fromEntries(fd.entries()) : {};
    el.disabled = true;
    try {
      const res = await apiFetch('/api/settings/integrations/messaging-test', {
        method: 'POST',
        body: {
          channel: testChannel,
          phone: testPhone,
          config: {
            enabled: Boolean(form?.querySelector('[name="enabled"]')?.checked),
            kakaoProvider: (rawForm.kakaoProvider || 'barobill').trim(),
            smsProvider: (rawForm.smsProvider || 'aligo').trim(),
            senderPhone: (rawForm.senderPhone || '').trim(),
            barobillCertKey: (rawForm.barobillCertKey || '').trim(),
            barobillCorpNum: (rawForm.barobillCorpNum || '').trim(),
            barobillUserId: (rawForm.barobillUserId || '').trim(),
            barobillYellowId: (rawForm.barobillYellowId || '').trim(),
            barobillTestMode: Boolean(form?.querySelector('[name="barobillTestMode"]')?.checked),
            kakaoTemplateName: (rawForm.kakaoTemplateName || '').trim(),
            kakaoTemplateNameMeasure: (rawForm.kakaoTemplateNameMeasure || '').trim(),
            kakaoTemplateNameFinal: (rawForm.kakaoTemplateNameFinal || '').trim(),
            kakaoButtonName: (rawForm.kakaoButtonName || '').trim(),
            kakaoFailoverSms: Boolean(form?.querySelector('[name="kakaoFailoverSms"]')?.checked),
            aligoApiKey: (rawForm.aligoApiKey || '').trim(),
            aligoUserId: (rawForm.aligoUserId || '').trim(),
            aligoTestMode: Boolean(form?.querySelector('[name="aligoTestMode"]')?.checked),
            bridgeSecret: (rawForm.bridgeSecret || '').trim(),
            kakaoWebhookUrl: (rawForm.kakaoWebhookUrl || '').trim(),
            smsWebhookUrl: (rawForm.smsWebhookUrl || '').trim(),
            webhookApiKey: (rawForm.webhookApiKey || '').trim(),
          }
        }
      });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(resData.error || '테스트 발송에 실패했습니다.');
      toast(resData.message || '테스트 발송을 완료했습니다.');
    } catch (err) {
      toast('테스트 발송 실패: ' + err.message);
    } finally {
      el.disabled = false;
    }
    break;
  }
  case'submit-send-quote':{
    if (!sendState) break;
    const phoneVal = ($('#send-phone')?.value || sendState.recipientPhone || '').trim();
    const msgVal = ($('#send-message')?.value || sendState.message || '').trim();
    if (phoneVal.replace(/\D/g, '').length < 10) {
      toast('수신 휴대폰 번호 10~11자리를 확인해 주세요.');
      $('#send-phone')?.focus();
      break;
    }
    el.disabled = true;
    try {
      const res = await apiFetch('/api/quotes/by-project/' + sendState.cid + '/send', {
        method: 'POST',
        body: {
          channel: sendState.channel,
          tplKey: sendState.tpl,
          quoteType: sendState.quoteType,
          quoteId: sendState.quoteId,
          recipientName: sendState.recipientName,
          recipientPhone: phoneVal,
          message: msgVal,
          origin: location.origin
        }
      });
      const resData = await res.json();
      if (!res.ok) throw new Error(resData.error || '발송 처리에 실패했습니다.');
      await syncFromServer();
      toast(resData.message || ('[' + sendState.quoteType + '] ' + (sendState.channel === 'kakao' ? '카카오 알림톡' : '문자(LMS)') + ' 발송이 완료되었습니다!'));
      await openSendQuote(sendState.cid, sendState.quoteType);
    } catch (err) {
      toast('발송 오류: ' + err.message);
      el.disabled = false;
    }
    break;
  }
  case'pick-quote-customer':{
    openEditor(Number(id), el.dataset.type || custPickerPresetType || '', null, custPickerProgramType || 'standard');
    break;
  }
  case'cust-picker-filter':{
    custPickerFilter = v || 'all';
    $$('[data-action="cust-picker-filter"]').forEach(b => b.classList.toggle('active', b.dataset.value === custPickerFilter));
    const listEl = $('#quote-cust-picker-list');
    if (listEl) listEl.innerHTML = renderCustPickerRows();
    break;
  }
  case'change-quote-customer':{
    openQuoteCustomerPicker(editor?.type || '');
    break;
  }
  case'toggle-editor-live-preview':{
    if (!editor) break;
    editor.showLivePreview = !editor.showLivePreview;
    renderEditor();
    break;
  }
  case'load-existing-quote-items':{
    if (!editor) break;
    const loaded = await loadQuoteIntoEditor(editor.cid, editor.type || '', null);
    if (!loaded) {
      toast('불러올 상세 품목이 없습니다.');
    }
    break;
  }
  case'back-editor':activeDraftPreview = null;renderEditor();break;
  case'add-item':{
    if (!editor) break;
    const isExt = el.dataset.cat === 'extra';
    editor.items.push({
      name: isExt ? '기타 부대공사 (철거·양중 등)' : '창호 자재 품목',
      spec: isExt ? '현장 기준 1식' : '맞춤 규격 입력',
      category: isExt ? 'extra' : 'window',
      detail: {
        product: isExt ? '기타견적' : '창호',
        type: isExt ? '기타견적 · 부대공사' : '맞춤 창호 사양'
      },
      qty: 1,
      price: 0,
      cost_total: 0,
      margin_rate: editor.margin ?? 100
    });
    editor.excelGrandTotal = null;
    editor.excelSubtotal = null;
    renderEditor();
    break;
  }
  case'remove-quote-item':{
    if (!editor) break;
    const rIdx = Number(el.dataset.index);
    if (Number.isInteger(rIdx) && rIdx >= 0 && rIdx < editor.items.length) {
      editor.items.splice(rIdx, 1);
      editor.excelGrandTotal = null;
      editor.excelSubtotal = null;
      renderEditor();
    }
    break;
  }
  case'set-margin-scope':{
    if (!editor) break;
    const scope = el.dataset.value === 'all' ? 'all' : 'material';
    editor.marginScope = scope;
    const m = Math.max(0, Number(editor.margin ?? 100));
    let matCnt = 0, extCnt = 0;
    editor.items.forEach(it => {
      if (isExtraQuoteItem(it)) {
        if (scope === 'material') it.margin_rate = 100;
        else it.margin_rate = m;
        extCnt++;
      } else {
        it.margin_rate = m;
        matCnt++;
      }
    });
    renderEditor();
    if (scope === 'material') {
      toast(`마진율 대상을 [자재에만 적용]으로 설정했습니다. (자재 ${matCnt}건 마진율 ${m}%, 기타견적 ${extCnt}건 원가 100% 유지)`);
    } else {
      toast(`마진율 대상을 [전체 항목 적용]으로 설정했습니다. (전체 ${editor.items.length}건 마진율 ${m}%)`);
    }
    break;
  }
  case'apply-margin-all':{
    if (!editor) break;
    editor.marginScope = 'all';
    const m = Math.max(0, Number(editor.margin ?? 100));
    editor.items.forEach(it => { it.margin_rate = m; });
    renderEditor();
    toast('전체 ' + editor.items.length + '개 항목에 마진율 ' + m + '%를 일괄 적용했습니다.');
    break;
  }
  case'apply-margin-material':{
    if (!editor) break;
    editor.marginScope = 'material';
    const m = Math.max(0, Number(editor.margin ?? 100));
    let cnt = 0;
    editor.items.forEach(it => {
      if (!isExtraQuoteItem(it)) {
        it.margin_rate = m;
        cnt++;
      } else {
        it.margin_rate = 100;
      }
    });
    renderEditor();
    toast('자재 항목 ' + cnt + '건에 마진율 ' + m + '%를 적용했습니다. (기타견적 100% 유지)');
    break;
  }
  case'reset-margin-100':{
    if (!editor) break;
    editor.margin = 100;
    editor.items.forEach(it => { it.margin_rate = 100; });
    renderEditor();
    toast('모든 품목의 마진율을 100%(원가 기준)로 초기화했습니다.');
    break;
  }
case'save-customer':{
    const c=accessibleC(id);
    if(!c)break;
    const nextName = ($('#detail-name')?.value ?? '').trim();
    const nextPhone = ($('#detail-phone')?.value ?? '').trim();
    const nextAddrBase = ($('#detail-address')?.value ?? '').trim();
    const nextAddrDetail = ($('#detail-address-detail')?.value ?? '').trim();
    const nextAddress = nextAddrDetail ? `${nextAddrBase} ${nextAddrDetail}` : nextAddrBase;
    if (!nextName || !nextPhone || !nextAddrBase) {
      toast('고객명, 연락처, 공사 주소를 모두 입력해 주세요.');
      break;
    }
    const changes=[];
    if (nextName !== (c.name || '')) {
      changes.push('고객명: ' + (c.name || '미정') + ' → ' + nextName);
      c.name = nextName;
    }
    if (nextPhone !== (c.phone || '')) {
      changes.push('연락처: ' + (c.phone || '미정') + ' → ' + nextPhone);
      c.phone = nextPhone;
    }
    if (nextAddress !== (c.address || '')) {
      changes.push('주소: ' + (c.address || '미정') + ' → ' + nextAddress);
      c.address = nextAddress;
    }
    const basicSelects = [['product', 'detail-product', '상품군']];
    if (!isPartnerUser()) {
      basicSelects.push(['partner', 'detail-partner', '소속 파트너']);
    }
    for (const [key, sel, label] of basicSelects) {
      const val = ($('#' + sel)?.value ?? '').trim();
      if (val && (c[key] || '') !== val) {
        changes.push(label + ': ' + (c[key] || '미정') + ' → ' + val);
        c[key] = val;
      }
    }
    for(const [key,sel,label] of [['status','detail-status','진행구분'],['label','detail-label','라벨'],['owner','detail-owner','담당자'],['source','detail-source','유입채널'],['adCampaign','detail-ad-campaign','광고캠페인'],['measure','detail-measure','실측일'],['build','detail-build','시공일']]){
      const val=$('#'+sel)?.value ?? '';
      if((c[key]||'')!==val){changes.push(label+': '+(c[key]||'미정')+' → '+(val||'미정'));c[key]=val}
    }
    c.adChannel = c.source;
    if (!changes.length) {
      toast('변경된 내용이 없습니다.');
      break;
    }
    try {
      const payload = {
        name: c.name,
        phone: c.phone,
        address: c.address,
        product: c.product,
        status: c.status,
        label: c.label,
        owner: c.owner,
        source: c.source,
        adCampaign: c.adCampaign,
        measure: c.measure,
        build: c.build
      };
      if (!isPartnerUser()) payload.partner = c.partner;
      const res = await apiFetch('/api/customers/' + id, {
        method: 'PATCH',
        body: payload
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || '고객 정보 저장에 실패했습니다.');
      }
      await syncFromServer();
      audit(id, changes.join(' / '));
      render();
      closeDialog();
      toast('고객 정보와 변경 이력을 저장했습니다.');
    } catch (err) {
      toast(err?.message || '고객 정보 저장 중 오류가 발생했습니다.');
    }
    break;
  }
case'save-description':{
    const c=accessibleC(id);
    if(!c)break;
    const nextDesc=$('#case-description')?.value ?? '';
    c.description=nextDesc;
    (async()=>{
      try{
        const res=await apiFetch('/api/customers/'+id,{method:'PATCH',body:{description:nextDesc}});
        if(res.ok) await syncFromServer();
      }catch{}
      save();
    })();
    audit(id,'공사 희망사항 수정');
    toast('공사 정보를 Convex 서버에 저장했습니다.');
    break;
  }
case'switch-editor-variant':{
    const vKey = normalizeEditorVariantKey(el.dataset.variant);
    activateEditorVariant(vKey);
    break;
  }
case'clear-editor-variant':{
    if (!editor) break;
    const vKey = normalizeEditorVariantKey(editor.activeVariant);
    const def = QUOTE_VARIANT_META[vKey];
    const subTxt = vKey === 'partial' ? (String(editor.partialSubLabel || '').trim() || def.subLabel) : def.subLabel;
    if (!confirm(`[${def.label} (${subTxt})] 탭의 입력 품목을 모두 비우시겠습니까?`)) break;
    editor.variants[vKey] = createEmptyVariantState(vKey);
    if (vKey === 'partial') editor.partialSubLabel = '';
    applyVariantStateToEditor(vKey);
    renderEditor();
    toast(`${def.label} 탭을 비웠습니다.`);
    break;
  }
case'save-quote-draft':
case'publish-quote':{
    const isDraftSave = a === 'save-quote-draft';
    const c = accessibleC(editor?.cid);
    if (!c || !editor) break;
    stashActiveEditorVariant();

    const populatedVariants = [];
    for (const vKey of ['villaz', 'value', 'partial']) {
      const vs = editor.variants?.[vKey];
      if (!vs || !Array.isArray(vs.items) || vs.items.length === 0) continue;
      const vt = calcVariantStateTotal(vs);
      if (!vt.total || vs.items.some(i => !String(i.name || '').trim() || !(parseNum(i.qty) > 0))) {
        toast(`[${vs.label}] 탭의 품목명·수량·원가 금액을 확인해 주세요.`);
        activateEditorVariant(vKey);
        populatedVariants.length = 0;
        return;
      }
      const vItems = vs.items.map(it => {
        const r = calcEditorItemRow(it, vs.margin ?? 100);
        return {
          name: String(it.name || '').trim(),
          spec: String(it.spec || '').trim(),
          category: r.isExtra ? 'extra' : 'window',
          detail: it.detail,
          qty: r.qty,
          quantity: r.qty,
          price: r.qty > 0 ? (r.rawCostTotal / r.qty) : r.rawCostTotal,
          cost_total: r.rawCostTotal,
          margin_rate: r.mRate
        };
      });
      populatedVariants.push({
        key: vKey,
        label: vs.label,
        subLabel: vKey === 'partial'
          ? (String(editor.partialSubLabel || vs.subLabel || '').trim() || QUOTE_VARIANT_META.partial.subLabel)
          : vs.subLabel,
        title: editor.title,
        items: vItems,
        marginRate: vs.margin ?? 100,
        marginScope: vs.marginScope || 'material',
        discountAmount: vs.discount || 0,
        upfrontDiscount: vs.upfrontDiscount || 0,
        supplyCost: vt.supplyCost,
        excelSubtotal: vt.cost,
        sourceFileName: vs.source || '',
        meta: vs.meta || null,
        _totals: vt
      });
    }

    if (!populatedVariants.length) {
      toast('빌라즈, 가성비 또는 부분견적 중 최소 1개 탭에 품목을 입력하거나 엑셀 파일을 등록해 주세요.');
      break;
    }

    const primaryVar = populatedVariants[0];
    const t = primaryVar._totals;
    const payloadItems = primaryVar.items;
    const cleanVariantsForApi = populatedVariants.map(({ _totals, ...rest }) => rest);

    try {
      const res = await apiFetch('/api/quotes', {
        method: 'POST',
        body: {
          projectId: editor.cid,
          items: payloadItems,
          marginRate: primaryVar.marginRate,
          marginScope: primaryVar.marginScope,
          discountAmount: primaryVar.discountAmount,
          upfrontDiscount: primaryVar.upfrontDiscount || editor.upfrontDiscount || 0,
          programType: editor.programType || 'standard',
          supplyCost: primaryVar.supplyCost,
          excelSubtotal: primaryVar.excelSubtotal,
          sourceFileName: primaryVar.sourceFileName,
          meta: primaryVar.meta,
          variants: cleanVariantsForApi,
          quoteType: editor.type || '가견적',
          title: editor.title,
          memo: editor.memo,
          isPublish: !isDraftSave
        }
      });
      const qData = await res.json();
      if (res.ok) {
        const varDesc = populatedVariants.map(v => `${v.label} ${won(v._totals.total)}`).join(' / ');
        if (isDraftSave) {
          save();
          await syncFromServer();
          toast(`견적서(${varDesc})가 Convex 서버에 임시저장되었습니다. (${editor.type} v${qData.type_version || qData.version})`);
          break;
        }
        c.quote = t.total;
        c.token = qData.access_token;
        c.quoteType = qData.quote_type || editor.type;
        const publishedType = qData.quote_type || editor.type;
        if (!['계약진행', '계약완료', '시공예정', '시공완료'].includes(c.status)) {
          c.status = publishedType === '최종견적' ? '최종견적 생성함' : '가견적 생성함';
        }
        audit(c.id, `${publishedType} v${qData.type_version || qData.version} 발행`);
        save();
        await syncFromServer();
        const targetPageAfterPublish = (editor.programType === 'greenhome') ? 'greenQuotes' : 'customers';
        if (page !== targetPageAfterPublish) {
          page = targetPageAfterPublish;
          render();
        }
        openPreview(c.id, null, 'quote', qData.quote_type || editor.type, qData.quote_id || null, editor.programType || 'standard');
        toast(`모바일 [${qData.quote_type || editor.type}]이 발행되었습니다! (${varDesc})`);
        break;
      } else {
        toast(qData.error || '견적 저장에 실패했습니다.');
        break;
      }
    } catch (err) {
      console.error('publish-quote error:', err);
      toast('서버에 견적을 저장하지 못했습니다. 네트워크 또는 서버 상태를 확인해 주세요.');
    }
    break;
  }
case'sample-csv':download('homecc-estimate-sample.csv','품목,규격,수량,원가단가\n거실 발코니 이중창,맞춤규격,1,3200000\n안방 침실 창호,맞춤규격,2,1800000\n철거 및 설치,기본시공,1,1200000');break;
case'export':{
  const exportCidSet = page === 'quotes'
    ? new Set([...selectedQuotes].map(k => Number(String(k).split(':')[0])).filter(n => Number.isFinite(n) && n > 0))
    : selected;
  if(!exportCidSet.size){
    toast('엑셀로 다운로드할 고객을 먼저 선택해 주세요.');
    break;
  }
  const cs=visibleCustomers().filter(c=>exportCidSet.has(c.id));
  if(!cs.length){
    toast('선택된 고객 데이터를 찾을 수 없습니다.');
    break;
  }
  download('homecc-customers-selected.csv',[['고객번호','고객명','연락처','공사주소','상품군','진행구분','유입채널','광고캠페인','담당자','파트너'],...cs.map(c=>[c.id,c.name,c.phone,c.address,c.product,c.status,getCustomerChannel(c),c.adCampaign||'',c.owner,c.partner])].map(r=>r.map(csvCell).join(',')).join('\r\n'));
  toast(`선택한 고객 ${cs.length}건을 CSV로 내려받았습니다.`);
  break;
}
case'delete-selected':{
  if (page === 'quotes' || page === 'greenQuotes') {
    const isGreenPage = page === 'greenQuotes';
    const curSel = isGreenPage ? selectedGreenQuotes : selectedQuotes;
    const curTab = isGreenPage ? greenQuoteTab : quoteTab;
    if (!curSel.size) {
      toast(curTab === 'inquiries' ? '삭제할 견적 문의를 먼저 선택해 주세요.' : '삭제할 견적서를 먼저 선택해 주세요.');
      break;
    }
    if (curTab === 'inquiries') {
      const inquiryPids = [...new Set([...curSel].map((k) => Number(String(k).split(':')[0])).filter((n) => Number.isFinite(n) && n > 0))];
      if (!inquiryPids.length) {
        toast('삭제할 견적 문의를 먼저 선택해 주세요.');
        break;
      }
      if (!confirm(`선택한 고객 ${inquiryPids.length}명의 견적 문의 내역만 삭제하시겠습니까?\n(고객 정보와 발행된 견적서는 그대로 유지됩니다.)`)) break;
      (async () => {
        try {
          const res = await apiFetch('/api/quotes/inquiries/bulk-delete', { method: 'POST', body: { projectIds: inquiryPids } });
          const resData = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(resData.error || '견적 문의 삭제에 실패했습니다.');
          curSel.clear();
          await syncFromServer();
          toast(`선택한 고객 ${inquiryPids.length}명의 견적 문의를 삭제했습니다. (고객·견적 정보는 유지됨)`);
        } catch (err) {
          toast(err.message || '견적 문의 삭제 중 오류가 발생했습니다.');
        }
      })();
      break;
    }
    const quoteTargets = [...curSel]
      .map((k) => {
        const [pStr, vStr] = String(k).split(':');
        return { projectId: Number(pStr), version: Number(vStr) };
      })
      .filter((it) => Number.isFinite(it.projectId) && it.projectId > 0 && Number.isFinite(it.version) && it.version > 0);
    if (!quoteTargets.length) {
      toast('아직 발행된 견적이 없는 요청 건입니다. 고객 삭제는 고객관리 메뉴에서 진행해 주세요.');
      break;
    }
    if (!confirm(`선택한 견적서 ${quoteTargets.length}건을 삭제하시겠습니까?\n(고객 정보와 다른 버전의 견적서는 그대로 유지됩니다.)`)) break;
    (async () => {
      try {
        const res = await apiFetch('/api/quotes/bulk-delete', { method: 'POST', body: { items: quoteTargets } });
        const resData = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(resData.error || '견적서 삭제에 실패했습니다.');
        curSel.clear();
        await syncFromServer();
        toast(`선택한 견적서 ${quoteTargets.length}건을 삭제했습니다. (고객 정보는 유지됨)`);
      } catch (err) {
        toast(err.message || '견적서 삭제 중 오류가 발생했습니다.');
      }
    })();
    break;
  }
  if(!selected.size){
    toast('삭제할 항목을 먼저 선택해 주세요.');
    break;
  }
  const targetIds=[...selected].map(Number).filter(n=>Number.isFinite(n)&&n>0);
  if(!targetIds.length){
    toast('선택한 항목의 ID가 올바르지 않습니다.');
    break;
  }
  if (page === 'customers' && customerTab === 'inquiries') {
    if (!confirm(`선택한 고객 ${targetIds.length}명의 견적 문의 내역만 삭제하시겠습니까?\n(고객 정보와 견적·계약 내역은 그대로 유지됩니다.)`)) break;
    (async () => {
      try {
        const res = await apiFetch('/api/quotes/inquiries/bulk-delete', { method: 'POST', body: { projectIds: targetIds } });
        const resData = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(resData.error || '견적 문의 삭제에 실패했습니다.');
        selected.clear();
        await syncFromServer();
        toast(`선택한 고객 ${targetIds.length}명의 견적 문의만 삭제했습니다. (고객 정보는 유지됨)`);
      } catch (err) {
        toast(err.message || '견적 문의 삭제 중 오류가 발생했습니다.');
      }
    })();
    break;
  }
  if (page === 'customers' && customerTab !== 'all') {
    toast("고객 원데이터 삭제는 '전체 고객' 탭에서만 진행할 수 있습니다.");
    break;
  }
  if (page === 'contracts') {
    if (contractTab === 'rental') {
      toast('렌탈 신청 건은 개별 상세창에서 상태를 변경해 주세요.');
      break;
    }
    const cidSet = new Set(targetIds);
    const targetContracts = (db.contracts || []).filter(k => cidSet.has(Number(k.cid)) && (contractTab !== 'cash' || isCashContract(k)));
    for (const cidNum of cidSet) {
      if (!targetContracts.some(k => Number(k.cid) === cidNum)) {
        const cObj = findC(cidNum);
        if (cObj && cObj.status === '계약진행') {
          targetContracts.push({ id: `AUTO-${cidNum}`, cid: cidNum });
        }
      }
    }
    if (!targetContracts.length) {
      toast('선택한 고객의 삭제할 계약 내역이 없습니다.');
      break;
    }
    if (!confirm(`선택한 계약 ${targetContracts.length}건만 삭제하시겠습니까?\n(고객 정보와 견적서는 그대로 유지됩니다.)`)) break;
    (async () => {
      try {
        for (const k of targetContracts) {
          const res = await apiFetch('/api/contracts/' + encodeURIComponent(k.id), { method: 'DELETE' });
          if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.error || `계약(${k.id}) 삭제에 실패했습니다.`);
          }
        }
        selected.clear();
        await syncFromServer();
        toast(`선택한 계약 ${targetContracts.length}건만 삭제했습니다. (고객·견적 정보는 유지됨)`);
      } catch (err) {
        toast(err.message || '계약 삭제 중 오류가 발생했습니다.');
      }
    })();
    break;
  }
  if(!confirm(`선택한 고객 ${targetIds.length}명과 연결된 견적·계약·렌탈 내역을 모두 삭제하시겠습니까?\n삭제 후에는 복구할 수 없습니다.`)) break;
  (async()=>{
    try{
      const res=await apiFetch('/api/customers/bulk-delete',{method:'POST',body:{ids:targetIds}});
      const resData=await res.json().catch(()=>({}));
      if(!res.ok) throw new Error(resData.error||'삭제에 실패했습니다.');
      const idSet=new Set(resData.deletedIds||targetIds);
      db.customers=db.customers.filter(c=>!idSet.has(Number(c.id)));
      db.contracts=db.contracts.filter(k=>!idSet.has(Number(k.cid)));
      db.applications=db.applications.filter(a=>!idSet.has(Number(a.cid)));
      idSet.forEach(cid=>{
        delete db.notes[cid];
        delete db.history[cid];
      });
      selected.clear();
      save();
      render();
      toast(`선택한 고객 ${idSet.size}건을 삭제했습니다.`);
    }catch(err){
      toast(err.message||'고객 삭제 중 오류가 발생했습니다.');
    }
  })();
  break;
}
case'calendar':{const cs=visibleCustomers().filter(c=>c.measure||c.build);openDialog('실측·시공 일정',`<div class="dialog-body">${cs.map(c=>`<div class="notification" data-action="customer" data-id="${c.id}">${icon('calendar')}<div><b>${esc(c.name)} · ${c.product}</b><small>실측 ${c.measure||'미정'}　/　시공 ${c.build||'미정'}</small></div></div>`).join('')||'<div class="empty">등록된 일정이 없습니다.</div>'}</div>`,btn('일정 등록','schedule','plus','primary'),'','공사건별 예정 일정');break}case'schedule':showSchedule(id);break;
case'notifications':{const cs=visibleCustomers().filter(c=>c.owner==='미배정'||c.status==='가견적요청'||c.status==='실측예정');openDialog('오늘 확인할 업무',`<div class="dialog-body">${cs.map(c=>`<div class="notification" data-action="customer" data-id="${c.id}">${icon(c.status==='실측예정'?'calendar':'clock')}<div><b>${esc(c.name)} · ${c.status}</b><small>${esc(c.owner==='미배정'?'담당 상담사를 배정해 주세요.':c.note)}</small></div>${icon('chevron')}</div>`).join('')||'<div class="empty">현재 대기 업무가 없습니다.</div>'}</div>`,'','','고객별 다음 업무를 바로 확인하세요.');break}
case'assign':{if(!selected.size){toast('고객을 먼저 선택하세요.');break}const assignList=getHqOwnerOptions().filter(n=>n!=='미배정').concat(['미배정']);formDialog('담당자 일괄 배정',selectField('담당 관리자','owner',assignList,assignList[0]||'김지훈'),'assign',`${selected.size}명의 선택 고객에 적용`);break}
case'rough-quote-link':{const c=accessibleC(id);if(c)linkDialog('가견적 링크 관리','가견적',c.roughQuoteUrl,'rough-quote-link',id,c.name);break}
case'final-quote-link':{const c=accessibleC(id);if(c)linkDialog('최종견적 링크 관리','최종견적',c.finalQuoteUrl,'final-quote-link',id,c.name);break}
case'add-quote-link-row':{
  const form=$('#edit-form');
  const box=$('#quote-link-entries');
  if(form && box){
    const label=form.dataset.linkLabel||'견적';
    const nextIdx=box.querySelectorAll('.quote-link-entry').length;
    box.insertAdjacentHTML('beforeend', buildQuoteLinkEntryHtml(label, { url: '', memo: '' }, nextIdx));
  }
  break;
}
case'remove-quote-link-row':{
  const row=el.closest('.quote-link-entry');
  const box=$('#quote-link-entries');
  const form=$('#edit-form');
  if(row && box){
    row.remove();
    const label=form?.dataset.linkLabel||'견적';
    const rows=box.querySelectorAll('.quote-link-entry');
    if(!rows.length){
      box.insertAdjacentHTML('beforeend', buildQuoteLinkEntryHtml(label, { url: '', memo: '' }, 0));
    }else{
      rows.forEach((r, idx)=>{
        const titleEl=r.querySelector('strong');
        if(titleEl) titleEl.textContent=`${label} 링크 #${idx + 1}`;
      });
    }
  }
  break;
}
case'drawing':{const c=accessibleC(id);if(c)linkDialog('내관도 링크 관리','내관도',c.drawing,'drawing',id,c.name);break}
case'contract':openContract(id);break;case'cash-contract':openContract(id,true);break;case'application':openApplication(id);break;case'download-rental-doc':{const kind=el.dataset.kind;const doc=_activeRentalDocs?.[kind];const src=doc?.dataUrl||doc?.viewUrl;if(!src){toast('다운로드할 서류 파일이 없습니다.');break}const ext=getDocFileExtension(doc.mimeType,src);const label=kind==='id_card'?'신분증':'전자서명';const cust=(_activeRentalDocs?.customerName||'고객').replace(/[\\/:*?"<>|]/g,'_');const appNo=(_activeRentalDocs?.appId||'rental').replace(/[\\/:*?"<>|]/g,'_');triggerDocDownload(src,`${cust}_${appNo}_${label}_v${doc.versionNo||1}.${ext}`);break}case'find-application':{const app=db.applications.find(x=>x.cid===Number(id));if(app)openApplication(app.id);else toast('아직 접수된 렌탈 신청이 없습니다.');break}
case'open-supplement-dialog':openSupplementDialog(id);break;
case'submit-supplement':{
  const supType = $('#sup-type')?.value || 'blurry_id';
  const supMsg = $('#sup-msg')?.value || '';
  const supBasis = $('#sup-basis')?.value || '';
  const supChannel = document.querySelector('input[name="sup-channel"]:checked')?.value || 'clipboard';
  try {
    const res = await apiFetch('/api/admin/rental-applications/' + encodeURIComponent(id) + '/supplement-requests', {
      method: 'POST',
      body: {
        supplementType: supType,
        customerMessage: supMsg,
        basisNote: supBasis,
        channel: supChannel
      }
    });
    const data = await res.json();
    if (!res.ok) {
      toast(data.error || '보완 요청 링크 생성에 실패했습니다.');
      break;
    }
    if (data.supplementUrl) {
      try {
        await navigator.clipboard.writeText(data.outboundText || data.supplementUrl);
        toast('72시간 1회용 보완 링크가 클립보드에 복사되었습니다.');
      } catch (e) {
        toast('보완 요청이 등록되었습니다. 링크: ' + data.supplementUrl);
      }
    } else {
      toast('고객 보완 요청이 성공적으로 발송되었습니다.');
    }
    await syncFromServer();
    await openApplication(id);
  } catch (err) {
    toast('보완 요청 처리 오류: ' + err.message);
  }
  break;
}
case'new-contract':{
    openNewContractDialog(id || null, {
      from: el.dataset.from || '',
      quoteType: el.dataset.quoteType || ''
    });
    break;
  }
case'edit-contract-payment':{
    openEditContractPaymentDialog(id, el.dataset.from === 'contract-detail');
    break;
  }
case'apply-quote-price':{
    const amt = Math.max(0, Number(v) || 0);
    const qEl = $('#contract-quote-total');
    if (qEl) {
      qEl.value = num(amt);
      const presetEl = $('#rental-monthly-preset');
      if (presetEl && presetEl.value !== 'custom') {
        presetEl.value = amt > 10000000 ? '222000' : '111000';
      }
      $$('[data-action="apply-quote-price"]').forEach(b => {
        b.classList.toggle('is-selected', b === el);
      });
      syncContractFormUI(true, 'quote-total');
      toast(`기준 금액이 ${won(amt)}으로 자동 세팅되었습니다.`);
    }
    break;
  }
case'go-quotes-for-customer':{
    const targetCust = accessibleC(id);
    closeDialog();
    page = 'quotes';
    quoteTab = 'all';
    render();
    if (targetCust && targetCust.quote > 0) {
      openNewContractDialog(targetCust.id, { from: 'quotes' });
    } else {
      window.scrollTo(0, 0);
      toast('견적관리로 이동했습니다. 견적 발행 후 계약 등록을 진행해 주세요.');
    }
    break;
  }
case'select-contract-pay-cat':{
    const catInp = $('#contract-pay-category');
    if (catInp && v) {
      catInp.value = v;
      syncContractFormUI(true, 'pay-cat');
    }
    break;
  }
case'open-build-date':{
    openQuickBuildDateDialog(id, el.dataset.cid);
    break;
  }
case'remove-green-doc':{
    const docId = el.dataset.docId;
    if (docId) {
      activeGreenDocs = activeGreenDocs.filter(d => String(d.id) !== String(docId));
      const listEl = $('#green-docs-list');
      if (listEl) listEl.innerHTML = renderGreenDocsListHtml(activeGreenDocs);
      toast('첨부 PDF가 목록에서 제거되었습니다. 저장 버튼을 눌러 반영하세요.');
    }
    break;
  }
case'payment-tab':{
    paymentTab = v || 'all';
    render();
    break;
  }
case'go-payments-page':{
    closeDialog();
    page = 'payments';
    paymentTab = 'all';
    render();
    window.scrollTo(0, 0);
    break;
  }
case'open-pg-config':{
    openPgConfigDialog();
    break;
  }
case'new-pay-link':{
    openNewPaymentLinkDialog();
    break;
  }
case'open-pay-send':{
    openSendPaymentLinkDialog(id);
    break;
  }
case'copy-pay-link':{
    const linkUrl = el.dataset.url || $('#pay-link-url-input')?.value || '';
    if (linkUrl) {
      copy(linkUrl);
      toast('전용 카드결제 링크가 클립보드에 복사되었습니다.');
    }
    break;
  }
case'copy-pay-msg-and-mark':{
    const msgVal = ($('#pay-link-msg-box')?.value || '').trim();
    if (msgVal) copy(msgVal);
    try {
      await apiFetch('/api/payments', { method: 'POST', body: { action: 'mark-sent', orderId: id } });
      await syncFromServer();
    } catch {}
    closeDialog();
    render();
    toast('안내 문구와 카드결제 링크가 복사되었으며 발송 이력이 기록되었습니다.');
    break;
  }
case'open-cash-check':{
    openCashCheckDialog(id, el.dataset.schedule || '');
    break;
  }
case'save-inline-cash-check':{
    const schId = el.dataset.schedule || '';
    const chkEl = document.getElementById('inline-cash-chk-' + schId);
    const dateEl = document.getElementById('inline-cash-date-' + schId);
    const paid = Boolean(chkEl?.checked);
    const paidDate = dateEl?.value || new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
    el.disabled = true;
    try {
      const res = await apiFetch('/api/contracts/' + encodeURIComponent(id) + '/cash-check', {
        method: 'POST',
        body: { scheduleId: schId, paid, paidDate }
      });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(resData.error || '입금 상태 저장 실패');
      await syncFromServer();
      openContract(id);
      toast(resData.message || '현금 입금 확인 상태가 반영되었습니다.');
    } catch (err) {
      el.disabled = false;
      toast(err.message || '입금 확인 저장 중 오류가 발생했습니다.');
    }
    break;
  }
case'contract-card-link':{
    const schId = el.dataset.schedule || '';
    const k = db.contracts.find(x => x.id === id);
    if (k) {
      const isRental = k.payCategory === 'rental' || k.type === '렌탈';
      const schedules = getContractSchedules(k, isRental, Number(k.rentalUpfrontFee || 0));
      const sch = (schId && schedules.find(s => s.id === schId)) || schedules[0];
      const existingOrd = sch ? findScheduleCardOrder(k, sch) : null;
      if (existingOrd) {
        openSendPaymentLinkDialog(existingOrd.orderId);
        break;
      }
    }
    el.disabled = true;
    try {
      const res = await apiFetch('/api/contracts/' + encodeURIComponent(id) + '/card-link', {
        method: 'POST',
        body: { scheduleId: schId }
      });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok || !resData.order) throw new Error(resData.error || '결제링크 생성 실패');
      await syncFromServer();
      openSendPaymentLinkDialog(resData.order.orderId);
    } catch (err) {
      toast(err.message || '카드 결제링크 생성 중 오류가 발생했습니다.');
    } finally {
      el.disabled = false;
    }
    break;
  }
case'manual-approve-pay':{
    if (!confirm('해당 카드결제 건을 관리자 수동 승인(결제완료) 처리하시겠습니까?\n계약관리 수납액에도 즉시 자동 반영됩니다.')) break;
    try {
      const res = await apiFetch('/api/payments', {
        method: 'POST',
        body: { action: 'manual-approve', orderId: id }
      });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(resData.error || '승인 처리 실패');
      await syncFromServer();
      render();
      toast(resData.message || '결제완료 처리 및 계약관리 수납 반영이 완료되었습니다.');
    } catch (err) {
      toast(err.message || '결제 승인 처리 중 오류가 발생했습니다.');
    }
    break;
  }
case'cancel-pay-order':{
    if (!confirm('해당 카드결제 요청/승인 건을 취소하시겠습니까?\n기승인 건인 경우 PG 결제취소 및 계약관리 수납액 차감이 함께 반영됩니다.')) break;
    try {
      const res = await apiFetch('/api/payments', {
        method: 'POST',
        body: { action: 'cancel', orderId: id, cancelReason: '관리자 취소' }
      });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(resData.error || '취소 처리 실패');
      await syncFromServer();
      render();
      toast(resData.message || '결제 건이 취소되었습니다.');
    } catch (err) {
      toast(err.message || '취소 처리 중 오류가 발생했습니다.');
    }
    break;
  }
case'go-contract-settings':{
    closeDialog();
    page = 'settings';
    settingsTab = 'contract-statuses';
    render();
    window.scrollTo(0, 0);
    break;
  }
case'go-customer-contracts':{
    closeDialog();
    page = 'contracts';
    contractTab = 'all';
    render();
    window.scrollTo(0, 0);
    break;
  }
case'go-quote-editor':{
    if (!isHqAdminUser()) {
      toast('최고관리자만 이용할 수 있습니다.');
      break;
    }
    closeDialog();
    if (page !== 'customers') {
      page = 'customers';
      render();
    }
    openEditor(id, el.dataset.type || '', el.dataset.quoteId ? Number(el.dataset.quoteId) : null, el.dataset.program || 'standard');
    window.scrollTo(0, 0);
    break;
  }
case'save-contract-status':{
    const k = db.contracts.find(x => x.id === id);
    const nextSt = ($('#contract-detail-status')?.value || '').trim();
    if (!k || !nextSt) break;
    if (k.status === nextSt) {
      toast('이미 동일한 계약·수납 상태입니다.');
      break;
    }
    const prevSt = k.status;
    try {
      const res = await apiFetch('/api/contracts/' + encodeURIComponent(id), {
        method: 'PATCH',
        body: { status: nextSt }
      });
      if (res.ok) {
        await syncFromServer();
        audit(k.cid, `계약·수납 상태 변경 (${k.id}) · ${prevSt} → ${nextSt}`);
        openContract(id);
        toast(`계약·수납 상태가 [${nextSt}](으)로 저장되었습니다.`);
        break;
      }
    } catch {}
    k.status = nextSt;
    audit(k.cid, `계약·수납 상태 변경 (${k.id}) · ${prevSt} → ${nextSt}`);
    save();
    render();
    openContract(id);
    toast(`계약·수납 상태가 [${nextSt}](으)로 변경되었습니다.`);
    break;
  }
case'new-stage':openStageDialog(null);break;
case'edit-stage':openStageDialog(id);break;
case'move-stage':{
    const dir = el.dataset.dir;
    if (!dir) break;
    try {
      const res = await apiFetch('/api/settings/stages/' + id, {
        method: 'PATCH',
        body: { direction: dir }
      });
      if (res.ok) {
        const resData = await res.json();
        if (Array.isArray(resData.stages)) db.stages = resData.stages;
        save();
        render();
        break;
      }
    } catch {}
    const list = getStages();
    const idx = list.findIndex(x => String(x.id) === String(id));
    const swapIdx = dir === 'up' ? idx - 1 : idx + 1;
    if (idx !== -1 && swapIdx >= 0 && swapIdx < list.length) {
      const tmp = list[idx].sort_order;
      list[idx].sort_order = list[swapIdx].sort_order;
      list[swapIdx].sort_order = tmp;
      db.stages = list;
      save();
      render();
    }
    break;
  }
case'delete-stage':{
    const list = getStages();
    if (list.length <= 1) {
      toast('최소 1개 이상의 진행구분 상태값은 유지해야 합니다.');
      break;
    }
    const target = list.find(x => String(x.id) === String(id));
    if (!target) break;
    try {
      const res = await apiFetch('/api/settings/stages/' + id, { method: 'DELETE' });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast(resData.error || '진행구분 삭제에 실패했습니다.');
        break;
      }
      if (Array.isArray(resData.stages)) db.stages = resData.stages;
      save();
      render();
      toast(`[${target.name}] 진행구분을 삭제했습니다.`);
      break;
    } catch {}
    db.stages = list.filter(x => String(x.id) !== String(id));
    save();
    render();
    toast(`[${target.name}] 진행구분을 삭제했습니다.`);
    break;
  }
case'new-contract-status':openContractStatusDialog(null);break;
case'edit-contract-status':openContractStatusDialog(id);break;
case'move-contract-status':{
    const dir = el.dataset.dir;
    if (!dir) break;
    try {
      const res = await apiFetch('/api/settings/contract-statuses/' + id, {
        method: 'PATCH',
        body: { direction: dir }
      });
      if (res.ok) {
        const resData = await res.json();
        if (Array.isArray(resData.contractStatuses)) db.contractStatuses = resData.contractStatuses;
        save();
        render();
        break;
      }
    } catch {}
    const list = getContractStatuses();
    const idx = list.findIndex(x => String(x.id) === String(id));
    const swapIdx = dir === 'up' ? idx - 1 : idx + 1;
    if (idx !== -1 && swapIdx >= 0 && swapIdx < list.length) {
      const tmp = list[idx].sort_order;
      list[idx].sort_order = list[swapIdx].sort_order;
      list[swapIdx].sort_order = tmp;
      db.contractStatuses = list;
      save();
      render();
    }
    break;
  }
case'delete-contract-status':{
    const list = getContractStatuses();
    if (list.length <= 1) {
      toast('최소 1개 이상의 계약·수납 상태값은 유지해야 합니다.');
      break;
    }
    const target = list.find(x => String(x.id) === String(id));
    if (!target) break;
    try {
      const res = await apiFetch('/api/settings/contract-statuses/' + id, { method: 'DELETE' });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast(resData.error || '상태값 삭제에 실패했습니다.');
        break;
      }
      if (Array.isArray(resData.contractStatuses)) db.contractStatuses = resData.contractStatuses;
      save();
      render();
      toast(`[${target.name}] 상태값을 삭제했습니다.`);
      break;
    } catch {}
    db.contractStatuses = list.filter(x => String(x.id) !== String(id));
    save();
    render();
    toast(`[${target.name}] 상태값을 삭제했습니다.`);
    break;
  }
case'receipt':{const k=db.contracts.find(k=>k.id===id);const remain=k.amount-k.paid;if(remain<=0){toast('이미 전액 수납된 계약입니다.');break}formDialog('수납 등록',`${selectField('수납 구분','phase',['선금','잔금','전액'],'잔금')}${selectField('결제수단','method',['계좌이체·현금 확인','카드 결제 요청'],'계좌이체·현금 확인')}${field('수납금액','amount',remain,'money',true)}<div class="notice-text">현금 수납은 체험 데이터에 기록됩니다. 카드결제는 PG 연결 후 이용할 수 있습니다.</div>`,'receipt',`남은 금액 ${won(remain)}`,`data-id="${id}"`);break}
case'copy-quote':{
    const c=accessibleC(id);
    if(c){
      const reqType = el.dataset.type || '';
      const meta = reqType === '최종견적' ? c.finalQuote : (reqType === '가견적' ? c.roughQuote : null);
      const tok = meta?.token || c.token || ('tok_'+c.id+'_demo');
      const link = location.origin + '/quote.html';
      copy(link);
      toast('고객 본인확인 로그인 전용 모바일 견적서 공통 링크를 복사했습니다.');
    }
    break;
  }
case'mobile-consult':audit(id,'모바일 견적 화면에서 상담 요청 · 체험');toast('상담 요청을 기록했습니다. 실제 문자·전화는 발송되지 않습니다.');break;
case'rental-start':{const c=accessibleC(id);rentalDraft={cid:c.id,name:c.name,phone:c.phone,address:c.address,plan:'60개월'};rentalStep(1);break}
case'partner-mode':{
    setMobileNav(false);
    const activeU = getActiveUser();
    if (activeU.role === 'partner') {
      toast('일반 파트너 계정에서는 다른 파트너 어드민으로 이동할 수 없습니다.');
      break;
    }
    const targetUser = el.dataset.username || '';
    const targetOrg = el.dataset.org || '파트너';
    if (!targetUser) {
      toast('해당 파트너의 어드민 접속 계정이 없습니다.');
      break;
    }
    // 본사 관리자 화면을 유지한 채 새 창에서 해당 파트너 어드민을 독립 세션으로 오픈
    const targetUrl = `./?switch_user=${encodeURIComponent(targetUser)}`;
    window.open(targetUrl, '_blank');
    toast(`[${targetOrg}] 파트너 어드민을 새 창으로 열었습니다.`);
    break;
  }
case'copy-text':{
    const txt = el.dataset.text || '';
    if (txt) {
      copy(txt);
      toast('파트너 전용 상품 링크가 복사되었습니다!');
    }
    break;
  }
case'partner-detail':{
    const p = db.partners.find(x => x.id === id || String(x.orgId) === String(id) || x.code === id || x.name === id);
    if (!p) { toast('파트너 정보를 찾을 수 없습니다.'); break; }
    const activeU = getActiveUser();
    const isHq = role === '본사 관리자' || activeU.role === 'hq_admin';
    const levelNum = p.level || 1;
    const parentOpts = [['', '최상위 (1차 파트너)'], ...(db.partners || []).filter(x => x.orgId !== p.orgId && x.id !== p.id).map(x => [String(x.orgId || x.id), `${x.name} (${x.level || 1}차 파트너)`])];
    const parentFieldHtml = isHq
      ? selectField('상위 파트너 (레벨 관리)', 'parentId', parentOpts, String(p.parentId || ''))
      : `<div class="field"><label>상위 파트너</label><input class="input" value="${esc(p.parentName || '본사 직속')}" readonly style="background:#f8fafc"></div>`;

    const pUser = (db.users || []).map((u, idx) => normalizeUserRecord(u, idx)).find(u => u.org === p.name || (p.orgId && u.org_id === p.orgId) || (p.username && u.username === p.username));

    const defaultUname = `partner_${(p.code || p.id || 'new').toLowerCase().replace(/[^a-z0-9]/g, '')}`;
    const accountSectionHtml = pUser ? `
      <div style="background:#f8fafc;border:1px solid #bfdbfe;border-radius:8px;padding:14px;margin:14px 0">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;flex-wrap:wrap;gap:6px">
          <div style="display:flex;align-items:center;gap:6px">
            <span class="badge green" style="font-weight:700">🔐 어드민 계정 연동됨</span>
            <span style="font-size:12px;color:#475569">아이디: <b style="color:#1e293b">${esc(pUser.username)}</b></span>
          </div>
          ${isHq ? `<a class="btn sm soft" href="./?switch_user=${encodeURIComponent(pUser.username)}" target="_blank" style="padding:4px 8px;font-size:11px">${icon('external','sm')} 새 창 로그인</a>` : ''}
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          ${field('접속 아이디 (파트너 코드)', 'username', pUser.username, 'text', true, '영문 소문자·숫자')}
          ${field('비밀번호 변경 (선택)', 'password', '', 'password', false, '변경 시에만 4자리 이상 입력')}
        </div>
        <div style="margin-top:6px;font-size:12px;color:#1d4ed8;background:#eff6ff;padding:6px 10px;border-radius:6px">
          🌐 <b>전용 랜딩 주소</b>: <code>https://www.kcc-life.com/?partner=${esc(pUser.username)}</code>
        </div>
      </div>
    ` : `
      <div style="background:#fff7ed;border:1px solid #fdba74;border-radius:8px;padding:14px;margin:14px 0">
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:6px">
          <span class="badge orange" style="font-weight:700">⚠️ 어드민 계정 미등록</span>
          <span class="badge gray">로그인 불가 상태</span>
        </div>
        <p style="font-size:12px;color:#c2410c;margin:0 0 10px;line-height:1.5">
          현재 연결된 로그인 어드민 계정이 없습니다. 접속 아이디와 비밀번호를 입력해 저장하면 파트너 어드민 접속 계정 및 전용 랜딩페이지가 즉시 생성됩니다.
        </p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          ${field('접속 아이디 (파트너 코드)', 'username', defaultUname, 'text', true, '영문 소문자·숫자 (예: partner_abc)')}
          ${field('접속 비밀번호', 'password', '', 'password', true, '4자리 이상 입력')}
        </div>
        <div style="margin-top:6px;font-size:12px;color:#ea580c;background:#ffedd5;padding:6px 10px;border-radius:6px">
          🌐 <b>전용 랜딩 주소</b>: <code>https://www.kcc-life.com/?partner=[입력한 아이디]</code> 주소로 즉시 자동 개설됩니다.
        </div>
      </div>
    `;

    const canDelete = isHq || (activeU.role === 'partner' && String(p.parentId) === String(activeU.org_id));
    const deleteSectionHtml = canDelete ? `
      <div style="margin-top:20px;padding:12px 14px;border:1px dashed #fca5a5;background:#fef2f2;border-radius:8px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
        <div>
          <strong style="color:#b91c1c;font-size:13px;display:block">파트너 조직 삭제</strong>
          <small style="color:#ef4444;font-size:11px">해당 파트너 조직 및 연관된 어드민 접속 계정을 영구 삭제합니다.</small>
        </div>
        <button type="button" class="btn danger sm" data-action="delete-partner" data-id="${p.orgId || p.id}" data-name="${esc(p.name)}">
          ${icon('trash', 'sm')} 파트너 삭제
        </button>
      </div>
    ` : '';

    formDialog('파트너 정보 상세 및 수정', `
      <div style="margin-bottom:14px;display:flex;align-items:center;gap:6px;flex-wrap:wrap">
        ${badge(`${levelNum}차 파트너`, levelNum === 1 ? 'blue' : 'purple')}
        <span class="badge gray">식별 코드: ${esc(p.id)}</span>
        ${p.subPartnerCount > 0 ? badge(`직속 하위 ${p.subPartnerCount}개사`, 'green') : ''}
        ${pUser ? badge('계정 연동됨', 'green') : badge('계정 미등록', 'orange')}
      </div>
      ${parentFieldHtml}
      ${field('파트너사명', 'name', p.name, 'text', true)}
      ${field('대표 담당자', 'person', p.person, 'text', true)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        ${field('연락처', 'phone', p.phone || '', 'tel')}
        ${field('이메일', 'email', p.email || '', 'email')}
      </div>
      ${selectField('업종', 'type', ['인테리어', '영업대행', '건재유통', '시공업체', '기타'], p.type || '인테리어')}
      ${accountSectionHtml}
      <div class="notice-text">파트너별 어드민 접속 권한과 메뉴(고객관리·상품관리·통계관리 등)는 실시간 자동 동기화됩니다.</div>
      ${deleteSectionHtml}
    `, 'partner', '', `data-id="${p.orgId || p.id}"`);
    break;
  }
case'my-profile':{
    const activeU = getActiveUser();
    const isPartner = activeU.role === 'partner';
    const partnerUsername = activeU.username || '';
    const prodSubdomain = `https://www.kcc-life.com/?partner=${encodeURIComponent(partnerUsername)}`;

    formDialog(isPartner ? '파트너 정보 및 계정 수정' : '내 정보 및 비밀번호 수정', `
      <div style="background:#f1f5f9;border:1px solid #cbd5e1;border-radius:8px;padding:12px;margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
          <strong style="color:#0f172a;font-size:14px">${esc(activeU.name)} (${esc(activeU.role_label)})</strong>
          <span class="badge blue">${esc(activeU.org)}</span>
        </div>
        <div style="font-size:12px;color:#475569;display:flex;gap:12px;flex-wrap:wrap">
          <span>아이디: <b style="color:#1e293b">${esc(partnerUsername)}</b></span>
          ${isPartner ? `<span>전용 랜딩: <b style="color:#2563eb">${esc(prodSubdomain)}</b></span>` : ''}
        </div>
      </div>
      ${isPartner ? field('파트너사명 (상호명)', 'orgName', activeU.org, 'text', true) : ''}
      ${field('담당자 성명', 'name', activeU.name, 'text', true)}
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        ${field('대표 연락처', 'phone', activeU.phone || '', 'tel', true)}
        ${field('이메일', 'email', activeU.email || '', 'email')}
      </div>
      <div style="background:#f8fafc;border:1px dashed #cbd5e1;border-radius:8px;padding:12px;margin-top:12px">
        <div style="font-weight:700;font-size:13px;color:#1e293b;margin-bottom:4px">🔑 비밀번호 변경 (선택)</div>
        ${field('새 비밀번호', 'password', '', 'password', false, '변경 시에만 4자리 이상 입력')}
        <small style="color:#64748b;font-size:11px">비밀번호를 변경하지 않으려면 공란으로 두세요.</small>
      </div>
      <div class="notice-text">수정된 정보는 전용 랜딩 및 고객 상담 알림 등에 즉시 반영됩니다.</div>
    `, 'my-profile', '', '', '정보 저장');
    break;
  }
case'new-partner':{
    const activeU = getActiveUser();
    const isPartner = activeU.role === 'partner';
    const preselectedParentId = el.dataset.parentId ? String(el.dataset.parentId) : '';
    const parentFieldHtml = isPartner
      ? `<input type="hidden" name="parentId" value="${activeU.org_id}">
         <div class="field">
           <label>상위 파트너 (직속 귀속)</label>
           <input class="input" value="${esc(activeU.org)} (본인 소속 ${Number(activeU.level || 1) + 1}차 하위 파트너로 자동 귀속)" readonly style="background:#f1f5f9;font-weight:600;color:#1e3a8a">
         </div>`
      : selectField('상위 파트너 (선택 시 레벨 자동 부여)', 'parentId', [
          ['', '최상위 (1차 파트너 - 상위 파트너 없음)'],
          ...(db.partners || []).map(p => [String(p.orgId || p.id), `${p.name} (${p.level || 1}차 파트너)`])
        ], preselectedParentId);

    formDialog(isPartner ? '하위 영업파트너 등록' : '신규 파트너 등록', `
      ${parentFieldHtml}
      ${field('파트너사명 (상호명)', 'name', '', 'text', true)}
      ${field('대표 담당자명', 'person', '', 'text', true)}
      <div style="background:#f8fafc;border:1px solid #bfdbfe;border-radius:8px;padding:14px;margin:12px 0">
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:6px">
          <span class="badge blue" style="font-weight:700">🔐 어드민 계정 &amp; 전용 랜딩 주소</span>
          <span class="badge green">필수 입력</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          ${field('접속 아이디 (파트너 코드)', 'username', '', 'text', true, '영문 소문자·숫자 (예: partner_daon)')}
          ${field('접속 비밀번호', 'password', '', 'password', true, '4자리 이상 입력')}
        </div>
        <div style="margin-top:6px;font-size:12px;color:#1d4ed8;background:#eff6ff;padding:6px 10px;border-radius:6px">
          🌐 <b>전용 랜딩 주소</b>: <code>https://www.kcc-life.com/?partner=[입력한 아이디]</code> 주소로 자동 개설됩니다.
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        ${field('대표 연락처 (휴대폰)', 'phone', '010-', 'tel', true, '숫자 입력 시 하이픈 자동 삽입')}
        ${field('이메일 주소', 'email', '', 'email', false, 'partner@example.com')}
      </div>
      ${selectField('업종', 'type', ['인테리어', '영업대행', '건재유통', '시공업체', '기타'], '인테리어')}
      <div class="notice-text">
        ✨ <b>파트너 기본 메뉴</b>: 고객관리, 상품관리, 통계관리<br>
        ✨ <b>하위 파트너 등록 시</b>: 상위 파트너에게 <b>[파트너관리]</b> 메뉴가 자동으로 활성화됩니다.
      </div>
    `, 'partner', '', '', '파트너 등록 완료');
    break;
  }
case'delete-partner':{
    const targetId = el.dataset.id;
    const partnerName = el.dataset.name || '파트너';
    if (!targetId) { toast('삭제 대상 파트너 ID가 없습니다.'); break; }

    const targetPartner = (db.partners || []).find(x => x.id === targetId || String(x.orgId) === String(targetId) || x.name === partnerName);
    const pOrgId = targetPartner?.orgId || targetId;

    // Safety check: sub-partners in memory
    const childPartners = (db.partners || []).filter(c => (String(c.parentId) === String(pOrgId) || String(c.parent_id) === String(pOrgId) || c.parentName === partnerName) && String(c.orgId || c.id) !== String(pOrgId));
    if (childPartners.length > 0) {
      toast(`직속 하위 2차 파트너(${childPartners.length}개사)가 등록되어 있어 삭제할 수 없습니다. 하위 파트너를 먼저 삭제하거나 상위 파트너를 변경해 주세요.`);
      break;
    }

    // Safety check: customer/contract in memory
    const relCustomers = (db.customers || []).filter(c => c.partner === partnerName || (targetPartner && c.partner === targetPartner.name));
    const relContracts = (db.contracts || []).filter(k => relCustomers.some(c => c.id === k.cid));
    if (relCustomers.length > 0 || relContracts.length > 0) {
      toast(`해당 파트너로 귀속된 고객(${relCustomers.length}건) 또는 계약(${relContracts.length}건) 실적이 존재하여 삭제할 수 없습니다.`);
      break;
    }

    if (!confirm(`[${partnerName}] 파트너 조직을 정말 삭제하시겠습니까?\n\n※ 해당 파트너의 어드민 접속 계정도 함께 삭제됩니다.`)) {
      break;
    }

    try {
      const apiUrl = '/api/partners/' + encodeURIComponent(targetId);
      const res = await apiFetch(apiUrl, { method: 'DELETE' });
      const resData = await res.json().catch(() => ({}));
      if (res.ok) {
        db.partners = (db.partners || []).filter(x => x.id !== targetId && String(x.orgId) !== String(pOrgId) && x.name !== partnerName);
        db.users = (db.users || []).filter(u => u.org !== partnerName && String(u.org_id) !== String(pOrgId));
        save();
        await syncFromServer();
        closeDialog();
        render();
        toast(resData.message || `[${partnerName}] 파트너가 성공적으로 삭제되었습니다.`);
        break;
      } else {
        toast(resData.error || '파트너 삭제에 실패했습니다.');
        break;
      }
    } catch (err) {
      console.warn('Partner delete error:', err);
    }

    // Fallback in-memory delete
    db.partners = (db.partners || []).filter(x => x.id !== targetId && String(x.orgId) !== String(pOrgId) && x.name !== partnerName);
    db.users = (db.users || []).filter(u => u.org !== partnerName && String(u.org_id) !== String(pOrgId));
    save();
    closeDialog();
    render();
    toast(`[${partnerName}] 파트너를 삭제했습니다.`);
    break;
  }
case'open-clone-link':openCloneLinkDialog(null, id !== undefined && id !== '' ? Number(id) : null);break;
case'edit-cloned-link':openCloneLinkDialog(Number(id));break;
case'copy-cloned-link':{
  const ll = (db.landingLinks || []).find(x => Number(x.id) === Number(id));
  if (ll) copy(buildTrackingUrl(ll));
  break;
}
case'copy-clone-preview':{
  const txt = ($('#clone-url-preview')?.textContent || '').trim();
  if (txt) {
    const isEdit = Boolean($('#clone-link-form')?.dataset?.id);
    copy(txt);
    if (!isEdit) {
      toast('미리보기 링크를 복사했습니다. (하단의 [광고링크 생성] 버튼을 눌러야 정식 코드가 저장됩니다)');
    }
  }
  break;
}
case'pick-ad-channel':{
  const inp = $('#clone-link-channel');
  if (inp && v) {
    inp.value = v;
    $$('.ad-ch-chip').forEach(b => b.classList.toggle('active', b.dataset.value === v));
    syncCloneLinkUrlPreview();
  }
  break;
}
case'preview-cloned-link':{
  const ll = (db.landingLinks || []).find(x => Number(x.id) === Number(id));
  if (!ll) break;
  const fullUrl = buildTrackingUrl(ll);
  const sep = fullUrl.includes('?') ? '&' : '?';
  const prevSrc = fullUrl + sep + 'preview=1';
  openDialog(`${esc(ll.channel)} · ${esc(ll.name)} 미리보기`, `<div class="dialog-body" style="padding:0;overflow:hidden;display:flex;flex-direction:column;height:78vh"><div style="padding:10px 16px;background:#f8fafc;border-bottom:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:13px"><div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><span class="ch-pill ${channelTone(ll.channel)}">${esc(ll.channel)}</span><span style="color:#475569;font-family:monospace;font-size:12px">${esc(fullUrl)}</span></div><div style="display:flex;gap:6px"><button type="button" class="btn sm" onclick="const f=document.getElementById('landing-preview-frame');if(f){f.style.maxWidth='390px';f.style.margin='0 auto';}">${icon('phone')}모바일 390px</button><button type="button" class="btn sm" onclick="const f=document.getElementById('landing-preview-frame');if(f){f.style.maxWidth='100%';f.style.margin='0';}">${icon('window')}PC 너비</button><a class="btn sm primary" href="${esc(fullUrl)}" target="_blank" rel="noopener noreferrer">${icon('external')} 새 탭에서 열기</a></div></div><div style="flex:1;background:#52525b;display:flex;justify-content:center;overflow:hidden;padding:12px"><iframe id="landing-preview-frame" src="${esc(prevSrc)}" style="width:100%;height:100%;border:none;border-radius:12px;background:#fff;box-shadow:0 10px 25px -5px rgba(0,0,0,0.3);transition:all 0.25s ease" title="복제 광고랜딩 미리보기"></iframe></div></div>`, btn('링크 복사', 'copy-cloned-link', 'copy', 'soft', `data-id="${ll.id}"`) + btn('닫기', 'close'));
  break;
}
case'delete-cloned-link':{
  const ll = (db.landingLinks || []).find(x => Number(x.id) === Number(id));
  if (!ll) break;
  if (!confirm(`[${ll.channel} · ${ll.name}] 복제 광고링크를 삭제하시겠습니까?\n(기존 유입 고객의 채널 기록은 유지됩니다.)`)) break;
  try {
    const res = await apiFetch('/api/products/links/' + ll.id, { method: 'DELETE' });
    const resData = await res.json().catch(() => ({}));
    if (res.ok) {
      if (Array.isArray(resData.landingLinks)) db.landingLinks = resData.landingLinks;
      save();
      await syncFromServer();
      toast('복제 광고링크를 삭제했습니다.');
      break;
    }
    if (res.status !== 404) {
      toast(resData.error || '삭제에 실패했습니다.');
      break;
    }
  } catch {}
  db.landingLinks = (db.landingLinks || []).filter(x => Number(x.id) !== Number(ll.id));
  save();
  render();
  toast('복제 광고링크를 삭제했습니다.');
  break;
}
case'copy-product':{const u=productURL(id);if(u)copy(u);else toast('랜딩 URL을 먼저 등록해 주세요.');break}
case'product-link':{openCloneLinkDialog(null, id !== undefined && id !== '' ? Number(id) : null);break}
case'preview-landing':{const p=db.products[id];const u=productURL(id)||p?.url||'/landing/';const prevU=u+(u.includes('?')?'&':'?')+'preview=1';openDialog(`${esc(p?.name||'KCC 홈씨씨 창호')} 랜딩페이지 미리보기`,`<div class="dialog-body" style="padding:0;overflow:hidden;display:flex;flex-direction:column;height:78vh"><div style="padding:10px 16px;background:#f8fafc;border-bottom:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;font-size:13px"><div style="display:flex;align-items:center;gap:8px"><span class="badge green">실시간 연동</span><span style="color:#64748b;font-family:monospace;font-size:12px">${esc(u)}</span></div><div style="display:flex;gap:6px"><button type="button" class="btn sm" onclick="const f=document.getElementById('landing-preview-frame');if(f){f.style.maxWidth='390px';f.style.margin='0 auto';}">${icon('phone')}모바일 390px</button><button type="button" class="btn sm" onclick="const f=document.getElementById('landing-preview-frame');if(f){f.style.maxWidth='100%';f.style.margin='0';}">${icon('window')}PC 너비</button><a class="btn sm primary" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${icon('external')} 새 탭에서 열기</a></div></div><div style="flex:1;background:#52525b;display:flex;justify-content:center;overflow:hidden;padding:12px"><iframe id="landing-preview-frame" src="${esc(prevU)}" style="width:100%;height:100%;border:none;border-radius:12px;background:#fff;box-shadow:0 10px 25px -5px rgba(0,0,0,0.3);transition:all 0.25s ease" title="창호 랜딩페이지 미리보기"></iframe></div></div>`,btn('닫기','close'));break}
case'new-product':case'edit-product':{const p=a==='edit-product'?db.products[id]:null;formDialog('상품페이지 '+(p?'수정':'등록'),`${field('상품명','name',p?.name||'','text',true)}${selectField('상품군','category',['창호','그린리모델링','주방','욕실'],p?.category||'창호')}${field('랜딩페이지 URL','url',p?.url||'','url')}${field('간단 소개','desc',p?.desc||'')}`,'product','상품 판매 페이지의 링크를 관리합니다.',p?`data-id="${id}"`:'');break}
case'delete-product':{
  const idx = Number(id);
  const p = Number.isInteger(idx) ? db.products[idx] : null;
  if (!p) break;
  if (!confirm(`[${p.name}] 상품을 목록에서 삭제하시겠습니까?\n(기존 유입 고객 및 상담/계약 기록은 유지됩니다.)`)) break;
  if (p.id) {
    try {
      const res = await apiFetch('/api/products/' + p.id, { method: 'DELETE' });
      const resData = await res.json().catch(() => ({}));
      if (res.ok) {
        if (Array.isArray(resData.products)) {
          db.products = resData.products;
        } else {
          db.products = (db.products || []).filter(x => Number(x.id) !== Number(p.id));
        }
        save();
        render();
        await syncFromServer();
        toast('상품을 삭제했습니다.');
        break;
      }
      if (res.status !== 404) {
        toast(resData.error || '상품 삭제에 실패했습니다.');
        break;
      }
    } catch {}
  }
  db.products.splice(idx, 1);
  save();
  render();
  toast('상품을 삭제했습니다.');
  break;
}
case'new-label':formDialog('진행라벨 추가',field('라벨명','name','','text',true)+field('색상','color','#7396dd','color'),'label');break;
case'new-user':openUserDialog(null);break;
case'edit-user':openUserDialog(id, el.dataset.username || '');break;
case'logout':logoutSession(false);break;
case'toggle-user-menu':{
    const uname = el.dataset.username || '';
    const idx = uname
      ? db.users.findIndex(x => x.username === uname)
      : db.users.findIndex(x => Number(x.id) === Number(id));
    if (idx === -1) break;
    const u = normalizeUserRecord(db.users[idx], idx);
    const mKey = el.dataset.menu;
    const cur = getUserAllowedMenuKeys(u);
    const has = cur.includes(mKey);
    const next = has ? cur.filter(k => k !== mKey) : [...cur, mKey];
    await saveUserMenusQuick(u.id, next, '', u.username);
    break;
  }
case'open-messaging-config':{
    openMessagingIntegrationDialog();
    break;
  }
case'test-user-notify':{
    const uname = el.dataset.username || '';
    const idx = uname
      ? db.users.findIndex(x => x.username === uname)
      : db.users.findIndex(x => Number(x.id) === Number(id));
    if (idx === -1) break;
    const u = normalizeUserRecord(db.users[idx], idx);
    if (u.role === 'partner') {
      toast('파트너 계정은 관리자 알림 수신 대상에서 제외됩니다.');
      break;
    }
    const digits = String(u.phone || '').replace(/\D/g, '');
    if (digits.length < 10) {
      toast(`${u.name}님의 연락처(휴대폰 번호)를 먼저 등록해 주세요.`);
      break;
    }
    const np = parseNotifyPrefsClient(u.notify_prefs, u.role);
    const channel = (!np.newCustomer.sms && !np.newQuote.sms && !np.roughQuoteRequest.sms && !np.finalQuoteRequest.sms && (np.newCustomer.kakao || np.newQuote.kakao)) ? 'kakao' : 'sms';
    const testMsg =
      `[KCC홈씨씨] 관리자 알림 테스트 (${u.name})\n` +
      `■ 고객명: 테스트고객\n` +
      `■ 연락처: 010-0000-0000\n` +
      `■ 관심상품: 창호\n` +
      `■ 안내: 신규고객 접수 및 견적생성 알림 테스트 발송입니다.`;
    el.disabled = true;
    try {
      const res = await apiFetch('/api/settings/integrations/messaging-test', {
        method: 'POST',
        body: { channel, phone: u.phone, message: testMsg }
      });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(resData.error || '테스트 발송에 실패했습니다.');
      toast(`${u.name}(${u.phone})님께 ${channel === 'kakao' ? '카톡' : '문자'} 테스트 발송 완료: ${resData.message || ''}`);
    } catch (err) {
      toast(err?.message || '테스트 발송 중 오류가 발생했습니다.');
    } finally {
      el.disabled = false;
    }
    break;
  }
case'toggle-user-notify':{
    const uname = el.dataset.username || '';
    const idx = uname
      ? db.users.findIndex(x => x.username === uname)
      : db.users.findIndex(x => Number(x.id) === Number(id));
    if (idx === -1) break;
    const u = normalizeUserRecord(db.users[idx], idx);
    const ev = el.dataset.event;
    const ch = el.dataset.channel;
    if (!ev || !ch) break;
    const cur = parseNotifyPrefsClient(u.notify_prefs, u.role);
    const next = {
      ...cur,
      [ev]: { ...cur[ev], [ch]: !cur[ev]?.[ch] }
    };
    await saveUserNotifyPrefsQuick(u.id, next, '', u.username);
    break;
  }
case'user-menus-all':{
    const uname = el.dataset.username || '';
    const idx = uname
      ? db.users.findIndex(x => x.username === uname)
      : db.users.findIndex(x => Number(x.id) === Number(id));
    if (idx === -1) break;
    const u = normalizeUserRecord(db.users[idx], idx);
    const keepSettings = u.role === 'hq_admin' || u.username === 'admin' || getUserAllowedMenuKeys(u).includes('settings');
    const next = keepSettings ? [...ALL_MENU_KEYS] : ALL_MENU_KEYS.filter(k => k !== 'settings');
    await saveUserMenusQuick(u.id, next, '모든 업무 메뉴(6개) 표시로 설정했습니다.', u.username);
    break;
  }
case'user-menus-default':{
    const uname = el.dataset.username || '';
    const idx = uname
      ? db.users.findIndex(x => x.username === uname)
      : db.users.findIndex(x => Number(x.id) === Number(id));
    if (idx === -1) break;
    const u = normalizeUserRecord(db.users[idx], idx);
    const defMenus = getDefaultMenusByRole(u.role);
    await saveUserMenusQuick(u.id, defMenus, `${u.name}님의 역할(${u.role_label}) 기본 메뉴로 복원했습니다.`, u.username);
    break;
  }
case'switch-user-view':{
    const targetUsername = el.dataset.username;
    if (!targetUsername) break;
    const targetUrl = new URL(location.href);
    targetUrl.search = '';
    targetUrl.searchParams.set('switch_user', targetUsername);
    window.open(targetUrl.toString(), '_blank', 'noopener');
    toast('새 창에서 해당 사용자 화면을 열었습니다.');
    break;
  }
case'dlg-menu-all':{
    const form = $('#user-perm-form');
    if (form) {
      $$('input[name="allowed_menu"][type="checkbox"]', form).forEach(inp => { inp.checked = true; });
      syncDialogMenuCards();
    }
    break;
  }
case'dlg-menu-role-default':{
    const form = $('#user-perm-form');
    if (form) {
      const roleVal = $('#user-role-select', form)?.value || 'consultant';
      const def = getDefaultMenusByRole(roleVal);
      $$('input[name="allowed_menu"][type="checkbox"]', form).forEach(inp => {
        inp.checked = inp.dataset.locked === '1' ? true : def.includes(inp.value);
      });
      syncDialogMenuCards();
    }
    break;
  }
case'econtract-tab':{econtractTab=v;render();break;}
case'econtract-filter':{econtractTab='list';econtractFilter=v;render();break;}
case'refresh-econtracts':{loadEcontractsData(true);break;}
case'send-one-econtract-sms':{openEcontractSmsPreviewDialog([id]);break;}
case'send-selected-econtract-sms':{openEcontractSmsPreviewDialog([...selectedEcontracts]);break;}
case'delete-selected-econtracts':{
  const nos = [...selectedEcontracts];
  if (!nos.length) { toast('삭제할 전자계약을 선택해 주세요.'); break; }
  if (!confirm(`선택한 전자계약 ${nos.length}건을 삭제하시겠습니까?\n(삭제된 계약은 복구 보관함에서도 확인할 수 있습니다.)`)) break;
  apiFetch('/api/contracts/econtracts', { method: 'DELETE', body: { contractNos: nos } })
    .then(async r => {
      const d = await r.json().catch(() => ({}));
      if (!r.ok) return toast(d.error || '전자계약 삭제에 실패했습니다.');
      selectedEcontracts.clear();
      toast(`전자계약 ${d.deletedCount || nos.length}건을 삭제했습니다.`);
      await loadEcontractsData(true);
    });
  break;
}
case'issue-econtract':{openIssueEcontractDialog();break;}
case'issue-econtract-for-customer':{openIssueEcontractDialog(Number(id));break;}
case'view-econtract':{openViewEcontractDialog(id);break;}
case'new-econtract-template':{openEcontractTemplateDialog('');break;}
case'edit-econtract-template':{openEcontractTemplateDialog(id);break;}
case'preview-econtract-tpl-mobile':{openTemplateMobilePreviewDialog(id);break;}
case'preview-econtract-tpl-pdf':{
  const tpl = getEffectiveEcontractTemplates().find(t => t.id === id);
  if (tpl) openAdminEcontractPdfWindow(buildSampleEcontractFromTemplate(tpl));
  break;
}
case'default-econtract-template':{
  const tpl = (econtractTemplates || []).find(t => t.id === id);
  if (tpl) {
    apiFetch('/api/contracts/templates', { method: 'POST', body: { ...tpl, isDefault: true } })
      .then(r => r.json())
      .then(d => {
        if (Array.isArray(d.templates)) econtractTemplates = d.templates;
        toast('기본 전자계약 양식을 변경했습니다.');
        render();
      });
  }
  break;
}
case'delete-econtract-template':{
  if (!confirm('이 전자계약 양식을 삭제하시겠습니까?')) break;
  apiFetch('/api/contracts/templates?id=' + encodeURIComponent(id), { method: 'DELETE' })
    .then(async r => {
      const d = await r.json().catch(() => ({}));
      if (!r.ok) return toast(d.error || '삭제에 실패했습니다.');
      if (Array.isArray(d.templates)) econtractTemplates = d.templates;
      toast('전자계약 양식을 삭제했습니다.');
      render();
    });
  break;
}
case'preview-quote-by-project':{
  window.open(`/quote.html?preview=1&projectId=${encodeURIComponent(id)}`, '_blank', 'noopener');
  break;
}
case'open-form-editor':{
  openFormEditor(Number(id));
  break;
}
case'open-form-preview':{
  openFormPreview(Number(id));
  break;
}
case'open-form-preview-by-app':{
  const appId = el.dataset.appId;
  const fIdx = Math.max(0, (db.forms || []).findIndex(f => f.name.includes('렌탈') || f.id === 'rental_privacy'));
  openFormPreview(fIdx >= 0 ? fIdx : 0, appId);
  break;
}
case'upload-form-pdf-btn':{
  const formIdx = Number(id);
  const inp = document.createElement('input');
  inp.type = 'file';
  inp.accept = '.pdf';
  inp.onchange = async (ev) => {
    const file = ev.target.files?.[0];
    if (file) {
      await handleFormPdfUpload(formIdx, file);
      render();
    }
  };
  inp.click();
  break;
}
case'edit-form':{const f=db.forms[id];formDialog('양식 편집',`<div class="field"><label>${esc(f.name)} · 현재 v${f.version}.0</label><textarea name="text" style="min-height:230px" required>${esc(f.text)}</textarea></div><div class="notice-text">저장 시 새 버전으로 생성합니다. 본문은 검토용 예시이며 실제 접수 전 확정이 필요합니다.</div>`,'consent','',`data-id="${id}"`);break}
case'new-form':{formDialog('새 양식 등록 (렌탈 동의서)',`<div class="notice-text" style="margin-bottom:14px">렌탈 신청 및 전자계약에 사용할 양식을 등록합니다.<br>등록 후 <b>날짜 / 성명 / 서명 / 생년월일 / 연락처</b> 입력 위치를 드래그 편집할 수 있는 에디터가 즉시 실행됩니다.</div>${field('양식 명칭','name','(렌탈) 개인정보 동의서','text',true)}<div class="field"><label>양식 본문 내용 (필요 시 수정)</label><textarea name="text" style="min-height:160px" required>${esc(DEFAULT_RENTAL_PRIVACY_CONTENT)}</textarea></div>`,'create-form','새 양식 추가 및 에디터 실행');break}
case'delete-form':{
  const target=db.forms[id];
  if(!target)break;
  if(db.forms.length<=1){toast('최소 1개 이상의 양식 및 동의서는 유지되어야 합니다.');break}
  if(!confirm(`'${target.name}' 양식을 정말 삭제하시겠습니까?\n삭제 후에는 복구할 수 없습니다.`))break;
  const formId=target.id;
  if(formId){
    try{
      const res=await apiFetch('/api/settings/forms/'+encodeURIComponent(formId),{method:'DELETE'});
      const resData=await res.json().catch(()=>({}));
      if(!res.ok){toast(resData.error||'양식 삭제에 실패했습니다.');break}
      if(Array.isArray(resData.forms)){
        db.forms=resData.forms;
      }else{
        db.forms=db.forms.filter((_,idx)=>idx!==Number(id)&&_.id!==formId);
      }
      save();render();toast(`[${target.name}] 양식을 삭제했습니다.`);break;
    }catch{}
  }
  db.forms=db.forms.filter((_,idx)=>idx!==Number(id));
  save();render();toast(`[${target.name}] 양식을 삭제했습니다.`);break;
}
case'integration':{
    if (el.dataset.name === '문자·알림톡') {
      openMessagingIntegrationDialog();
    } else {
      openDialog(esc(el.dataset.name)+' 연결 안내', '<div class="dialog-body"><div class="notice-text">운영 계약 및 API 인증키 등록 후 실시간 연동됩니다.</div><div class="mini-stat"><span>운영 준비</span><b>사업자·계약 조건 확정</b></div><div class="mini-stat"><span>개발 준비</span><b>API·서버 인증 연결</b></div><div class="mini-stat"><span>오픈 검증</span><b>테스트 및 처리 결과 대조</b></div></div>');
    }
    break;
  }
case'sms-history-refresh':{
    await loadSmsHistoryData(true);
    toast('문자 발송 히스토리를 새로고침했습니다.');
    break;
  }
case'sms-history-filter-status':{
    smsHistoryState.statusFilter = v || 'all';
    render();
    break;
  }
case'sms-history-filter-phone':{
    const clickedPhone = String(el.dataset.phone || '').trim();
    smsHistoryState.phoneFilter = (!clickedPhone || smsHistoryState.phoneFilter === clickedPhone) ? '' : clickedPhone;
    render();
    break;
  }
case'sms-history-view':{
    const item = smsHistoryState.items.find((x) => x.outboxId === String(id));
    if (!item) break;
    const digits = String(item.receiverPhone || '').replace(/\D/g, '');
    const smsHref = digits ? `sms:${digits}?body=${encodeURIComponent(item.message || '')}` : '#';
    const bodyHtml = `<div class="dialog-body">
      <div class="mini-stat"><span>발송 상태</span><b>${renderSmsStatusBadge(item.status)} (${esc(getMessagingProviderLabel(item.provider || 'phone_bridge'))})</b></div>
      <div class="mini-stat"><span>수신자</span><b>${esc(item.recipientName || '미지정')} (${esc(item.receiverPhone)})</b></div>
      <div class="mini-stat"><span>요청 / 완료 시각</span><b>${formatSmsTime(item.createdAt)} / ${formatSmsTime(item.sentAt)}</b></div>
      ${item.errorMessage ? `<div class="notice-text" style="border-color:#fecaca;background:#fef2f2;color:#b91c1c;margin:10px 0">오류 사유: ${esc(item.errorMessage)}</div>` : ''}
      <div style="margin-top:12px">
        <label style="font-size:12px;font-weight:700;display:block;margin-bottom:6px">문자 본문</label>
        <pre style="white-space:pre-wrap;word-break:break-word;background:#f8fafc;border:1px solid var(--border);border-radius:10px;padding:12px;font-size:13px;line-height:1.5;margin:0">${esc(item.message || '')}</pre>
      </div>
    </div>`;
    const footerHtml = `${btn('재발송', 'sms-history-resend', 'send', 'soft', `data-id="${esc(item.outboxId)}"`)}${item.status !== 'sent' ? `<a class="btn" href="${smsHref}">직접 문자앱 열기</a>` + btn('발송완료 처리', 'sms-history-mark-sent', 'check', 'primary', `data-id="${esc(item.outboxId)}"`) : ''}${btn('닫기', 'close')}`;
    openDialog(esc(item.title || '문자 발송 상세'), bodyHtml, footerHtml);
    break;
  }
case'sms-history-resend':{
    el.disabled = true;
    try {
      const res = await apiFetch('/api/sms-bridge/resend', {
        method: 'POST',
        body: { outboxId: String(id) }
      });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok || !resData.ok) throw new Error(resData.error || '재발송에 실패했습니다.');
      toast(resData.message || '재발송을 요청했습니다.');
      await loadSmsHistoryData(true);
    } catch (err) {
      toast(err?.message || '재발송 중 오류가 발생했습니다.');
    } finally {
      el.disabled = false;
    }
    break;
  }
case'sms-history-resend-all':{
    const q = String(smsHistoryState.query || '').trim().toLowerCase();
    const targets = smsHistoryState.items.filter((item) => {
      if (item.status === 'sent') return false;
      if (smsHistoryState.statusFilter === 'failed' && item.status !== 'failed') return false;
      const itemDigits = String(item.receiverPhone || '').replace(/\D/g, '');
      if (smsHistoryState.phoneFilter && itemDigits !== smsHistoryState.phoneFilter) return false;
      if (q) {
        const hay = `${item.recipientName} ${item.receiverPhone} ${item.title} ${item.message} ${item.errorMessage}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    if (!targets.length) {
      toast('재발송할 미발송/실패 건이 없습니다.');
      break;
    }
    el.disabled = true;
    try {
      const res = await apiFetch('/api/sms-bridge/resend', {
        method: 'POST',
        body: { outboxIds: targets.map((t) => t.outboxId) }
      });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok || !resData.ok) throw new Error(resData.error || '일괄 재발송에 실패했습니다.');
      toast(resData.message || `${targets.length}건 재발송을 요청했습니다.`);
      await loadSmsHistoryData(true);
    } catch (err) {
      toast(err?.message || '일괄 재발송 중 오류가 발생했습니다.');
    } finally {
      el.disabled = false;
    }
    break;
  }
case'sms-history-mark-sent':{
    el.disabled = true;
    try {
      const res = await apiFetch('/api/sms-bridge/mark-sent', {
        method: 'POST',
        body: { outboxId: String(id), status: 'sent' }
      });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok || !resData.ok) throw new Error(resData.error || '완료 처리에 실패했습니다.');
      closeDialog();
      toast('발송완료 상태로 처리했습니다.');
      await loadSmsHistoryData(true);
    } catch (err) {
      toast(err?.message || '상태 변경 중 오류가 발생했습니다.');
    } finally {
      el.disabled = false;
    }
    break;
  }
case'sms-history-delete':{
    if (!confirm('이 문자 발송 이력을 삭제하시겠습니까?')) break;
    try {
      const res = await apiFetch('/api/sms-bridge/delete', {
        method: 'POST',
        body: { outboxId: String(id) }
      });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok || !resData.ok) throw new Error(resData.error || '삭제에 실패했습니다.');
      toast('문자 발송 이력을 삭제했습니다.');
      await loadSmsHistoryData(true);
    } catch (err) {
      toast(err?.message || '삭제 중 오류가 발생했습니다.');
    }
    break;
  }
case'reset-data':formDialog('운영 데이터 초기화',`<div class="notice-text" style="margin-bottom:20px">고객·견적·계약·렌탈·파트너·광고링크 데이터를 모두 비우고 기본 설정(최고관리자·기본 상품·동의서 양식)만 남깁니다.</div>${field('확인 문구 · 초기화','confirm','','text',true)}`,'reset');break;
case'open-archive-vault':{
  const filterType = el.dataset.type || 'all';
  openArchiveVaultDialog(filterType);
  break;
}
case'filter-archive-vault':{
  openArchiveVaultDialog(el.dataset.type || 'all');
  break;
}
case'restore-archive-item':{
  const archiveId = el.dataset.id;
  const archiveTitle = el.dataset.title || '선택 항목';
  const currentFilter = el.dataset.filter || 'all';
  if (!archiveId) break;
  if (!confirm(`[${archiveTitle}]\n\n보관된 원본 데이터(세부 품목·마진·연관 내역 전체)를 지금 100% 원복하시겠습니까?`)) break;
  (async () => {
    try {
      const res = await apiFetch('/api/archive', { method: 'POST', body: { archiveId } });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(resData.error || '복원에 실패했습니다.');
      await syncFromServer();
      toast(resData.detail || `[${archiveTitle}] 복원이 완료되었습니다.`);
      openArchiveVaultDialog(currentFilter);
      render();
    } catch (err) {
      toast(err.message || '데이터 복원 중 오류가 발생했습니다.');
    }
  })();
  break;
}
case'delete-label':{
  const labelId = el.dataset.id;
  if (!labelId) break;
  if ((db.labels || []).length <= 1) {
    toast('최소 1개 이상의 라벨은 유지되어야 합니다.');
    break;
  }
  (async () => {
    try {
      const res = await apiFetch('/api/settings/labels/' + encodeURIComponent(labelId), { method: 'DELETE' });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast(resData.error || '라벨 삭제에 실패했습니다.');
        return;
      }
      if (Array.isArray(resData.labels)) db.labels = resData.labels;
      save();
      render();
      toast('진행라벨이 삭제되었습니다. (복구 보관함에 백업됨)');
    } catch {
      db.labels = (db.labels || []).filter(l => String(l.id || l.name) !== String(labelId));
      save();
      render();
      toast('진행라벨을 삭제했습니다.');
    }
  })();
  break;
}
case'request-quote':{
  const c=accessibleC(id);
  if(!c)break;
  c.status='가견적요청';
  (async()=>{
    try{
      const res=await apiFetch('/api/customers/'+id,{method:'PATCH',body:{status:'가견적요청'}});
      if(res.ok) await syncFromServer();
    }catch{}
    save();
  })();
  audit(id,'파트너 가견적 요청');
  render();
  openCustomer(id,'quotes');
  toast('견적 요청을 Convex 서버에 등록했습니다.');
  break;
}
}});
document.addEventListener('keydown', e => {
  if (e.target.id === 'inquiry-compose-input' && (e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    sendInquirySms();
  }
});
document.addEventListener('input',e=>{
  if (e.target.name === 'phone' || e.target.type === 'tel' || e.target.id === 'phone' || e.target.id?.includes('phone')) {
    const rawVal = e.target.value;
    const formatted = formatPhoneNumber(rawVal);
    if (rawVal !== formatted) {
      e.target.value = formatted;
    }
  }
  if(e.target.dataset.money)formatMoneyInput(e.target);
  if(e.target.id==='customer-search'){query=e.target.value;$('#customer-rows').innerHTML=customerRows();$('#list-count').innerHTML=`검색 결과 <strong>${filteredCustomers().length}</strong>건`}
  if(e.target.id==='sms-history-search'){
    const pos = e.target.selectionStart ?? e.target.value.length;
    smsHistoryState.query = e.target.value;
    render();
    const inp = $('#sms-history-search');
    if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
  }
  if(e.target.id==='inquiry-search'){
    inquiryQuery = e.target.value;
    const listEl = $('#inquiry-thread-list');
    if (listEl) listEl.innerHTML = renderInquiryThreadListHtml();
  }
  if(e.target.id==='inquiry-new-phone'){
    inquiryNewPhoneInput = e.target.value;
    const cust = findCustomerByPhone(inquiryNewPhoneInput);
    const acc = cust ? accessibleC(cust.id) : null;
    const bar = $('.inquiry-new-phone-bar');
    if (bar) {
      const existingBadge = bar.querySelector('.inquiry-new-cust-match');
      if (existingBadge) existingBadge.remove();
      if (acc) {
        const span = document.createElement('span');
        span.className = 'inquiry-new-cust-match';
        span.style.cssText = 'display:inline-flex;align-items:center;gap:6px';
        span.innerHTML = `<span class="badge blue">${esc(acc.name)} · ${esc(acc.stage)}</span><button type="button" class="btn sm soft" data-action="customer" data-id="${acc.id}">${icon('users', 'sm')}<span>고객 상세카드 보기</span></button>`;
        bar.appendChild(span);
      }
    }
  }
  if(e.target.id==='inquiry-compose-input'){
    inquiryDraft = e.target.value;
    const bytes = getSmsByteLength(inquiryDraft);
    const cnt = $('#inquiry-byte-count');
    if (cnt) cnt.textContent = bytes > 90 ? `LMS 장문 (${bytes} byte)` : `SMS 단문 (${bytes}/90 byte)`;
  }
  if(e.target.id==='product-link-search'){
    productLinkQuery = e.target.value;
    const tb = $('#landing-links-tbody');
    if (tb) tb.innerHTML = renderLandingLinksRows(getFilteredLandingLinks());
  }
  if(e.target.closest('#clone-link-form')){
    if(e.target.id==='clone-link-channel'){
      const vNow = e.target.value.trim();
      $$('.ad-ch-chip').forEach(b => b.classList.toggle('active', b.dataset.value === vNow));
    }
    syncCloneLinkUrlPreview();
  }
  if(e.target.id==='quote-cust-picker-search'){
    custPickerQuery = e.target.value;
    const listEl = $('#quote-cust-picker-list');
    if (listEl) listEl.innerHTML = renderCustPickerRows();
  }
  if(['margin-input','margin-range'].includes(e.target.id)&&editor){
    editor.margin = Math.max(0, Math.min(500, Number(e.target.value) || 0));
    if(e.target.id==='margin-range') $('#margin-input').value = editor.margin;
    else if ($('#margin-range')) $('#margin-range').value = Math.min(200, Math.max(50, editor.margin));
    const onlyMaterial = editor.marginScope !== 'all';
    editor.items.forEach((it, idx) => {
      const isExtra = isExtraQuoteItem(it);
      if (onlyMaterial && isExtra) {
        // 자재에만 적용 모드일 때는 기타견적(철거/양중 등)의 마진율을 변경하지 않음 (100% 유지)
        return;
      }
      it.margin_rate = editor.margin;
      const mInp = $(`.qt-margin-input[data-item="${idx}"]`);
      if (mInp) mInp.value = editor.margin;
      const r = calcEditorItemRow(it, editor.margin);
      const totCell = $('#item-total-' + idx);
      if (totCell) totCell.innerHTML = `<b>${won(r.saleTotal)}</b><small>10원절삭 · VAT별도</small>`;
    });
    syncEditorAutoCutDiscounts();
    const subBar = $('#editor-subtotals-bar');
    if (subBar) subBar.innerHTML = editorSubtotalsBarHtml();
    const sumBox = $('#quote-summary');
    if (sumBox) sumBox.innerHTML = editorSummary();
    syncEditorLivePreview();
  }
  if(e.target.dataset.item!==undefined&&editor){
    const i = Number(e.target.dataset.item), k = e.target.dataset.key;
    if (!editor.items[i] || k === 'category') return;
    if (k === 'name' || k === 'spec') {
      editor.items[i][k] = e.target.value;
    } else if (k === 'margin_rate') {
      editor.items[i].margin_rate = Math.max(0, Math.min(500, Number(e.target.value) || 0));
    } else if (k === 'cost_total') {
      const nextCost = Math.max(0, parseNum(e.target.value));
      editor.items[i].cost_total = nextCost;
      const qty = Math.max(1, parseNum(editor.items[i].qty) || 1);
      editor.items[i].price = Math.round(nextCost / qty);
      editor.excelGrandTotal = null;
      editor.excelSubtotal = null;
    } else if (k === 'qty') {
      const nextQty = Math.max(1, parseNum(e.target.value) || 1);
      editor.items[i].qty = nextQty;
      if (editor.items[i].cost_total !== undefined) {
        editor.items[i].price = Math.round((Number(editor.items[i].cost_total) || 0) / nextQty);
      }
    }
    const r = calcEditorItemRow(editor.items[i], editor.margin ?? 100);
    const totCell = $('#item-total-' + i);
    if (totCell) totCell.innerHTML = `<b>${won(r.saleTotal)}</b><small>10원절삭 · VAT별도</small>`;
    syncEditorAutoCutDiscounts();
    const subBar = $('#editor-subtotals-bar');
    if (subBar) subBar.innerHTML = editorSubtotalsBarHtml();
    const sumBox = $('#quote-summary');
    if (sumBox) sumBox.innerHTML = editorSummary();
    syncEditorLivePreview();
  }
  if(e.target.id==='quote-title'&&editor){editor.title=e.target.value;syncEditorLivePreview();}
  if(e.target.id==='partial-quote-sublabel'&&editor){
    editor.partialSubLabel=e.target.value;
    const trimmed=String(e.target.value||'').trim();
    if(editor.variants?.partial) editor.variants.partial.subLabel=trimmed||QUOTE_VARIANT_META.partial.subLabel;
    const tabSub=document.getElementById('tab-sub-partial');
    if(tabSub) tabSub.textContent=trimmed||'부위 직접 입력';
    const sumSub=document.getElementById('summary-var-sublabel');
    if(sumSub) sumSub.textContent=trimmed||QUOTE_VARIANT_META.partial.subLabel;
    syncEditorLivePreview();
  }
  if(e.target.id==='discount-input'&&editor){
    editor.discount = Math.max(0, parseNum(e.target.value));
    editor.discountAutoCut = false;
    const sumBox = $('#quote-summary');
    if (sumBox) sumBox.innerHTML = editorSummary();
    syncEditorLivePreview();
  }
  if(e.target.id==='upfront-discount-input'&&editor){
    editor.upfrontDiscount = Math.max(0, parseNum(e.target.value));
    editor.upfrontDiscountAutoCut = false;
    const sumBox = $('#quote-summary');
    if (sumBox) sumBox.innerHTML = editorSummary();
    syncEditorLivePreview();
  }
  if(e.target.id==='editor-site-notes'&&editor){
    if (!editor.meta) editor.meta = {};
    editor.meta.site_notes = e.target.value;
    syncEditorLivePreview();
  }
  if(e.target.id==='send-message'&&sendState){sendState.message=e.target.value;if(sendState.previewTab==='message')renderSendRightPreview();}
  if(e.target.id==='send-phone'&&sendState){sendState.recipientPhone=e.target.value;if(sendState.previewTab==='message'&&sendState.channel==='sms')renderSendRightPreview();}
  if(e.target.id==='payment-search-input'){
    paymentQuery = e.target.value;
    render();
    const sInp = $('#payment-search-input');
    if (sInp) { sInp.focus(); try { sInp.setSelectionRange(paymentQuery.length, paymentQuery.length); } catch {} }
  }
  if(e.target.id==='contract-quote-total') syncContractFormUI(true, 'quote-total');
  if(e.target.id==='cash-deposit-amount') syncContractFormUI(true, 'cash-deposit');
  if(e.target.id==='cash-balance-amount' || e.target.id==='cash-full-amount') syncContractFormUI(false, 'cash-balance');
  if(e.target.id==='card-deposit-amount') syncContractFormUI(true, 'card-deposit');
  if(e.target.id==='card-balance-amount' || e.target.id==='card-full-amount') syncContractFormUI(false, 'card-balance');
  if(e.target.id==='rental-monthly-custom') syncContractFormUI(true, 'rental-custom');
  if(e.target.id==='rental-upfront-amount') syncContractFormUI(false, 'rental-upfront');
});
document.addEventListener('focusout',e=>{if(e.target.dataset?.money&&!e.target.value.trim())e.target.value='0'});
function parseCSV(text){const rows=[];let row=[],cell='',inside=false;for(let i=0;i<text.length;i++){const c=text[i];if(c==='"'){if(inside&&text[i+1]==='"'){cell+='"';i++}else inside=!inside}else if(c===','&&!inside){row.push(cell);cell=''}else if((c==='\n'||c==='\r')&&!inside){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);if(row.some(v=>v.trim()))rows.push(row);row=[];cell=''}else cell+=c}row.push(cell);if(row.some(v=>v.trim()))rows.push(row);return rows}
document.addEventListener('change',async e=>{const el=e.target,id=el.id;if(el.name==='color'&&el.closest('.badge-color-options')){const picker=el.closest('.badge-color-options');$$('.badge-color-opt',picker).forEach(lbl=>{lbl.classList.toggle('is-selected',Boolean($('input[name="color"]',lbl)?.checked))});return}if(id==='contract-form-cid'&&el.tagName==='SELECT'){const selC=accessibleC(el.value);const qEl=$('#contract-quote-total');if(selC&&qEl){const nextAmt=selC.finalQuote?.totalPrice||selC.roughQuote?.totalPrice||selC.quote||0;qEl.value=num(nextAmt);const presetBox=$('#quote-price-presets-box');if(presetBox)presetBox.innerHTML=renderQuotePricePresetsHtml(selC,nextAmt);const presetEl=$('#rental-monthly-preset');if(presetEl)presetEl.value=nextAmt>10000000?'222000':'111000';syncContractFormUI(true,'customer');}return}if(el.closest('#edit-form[data-submit="contract"], #edit-form[data-submit="edit-contract-payment"]')){if(el.name==='cardOption'){syncContractFormUI(true,'card-option');return}if(el.name==='cashOption'||el.id==='rental-monthly-preset'){syncContractFormUI(true,el.name||el.id);return}if(['cashPaid','cardInstallmentMonths','rentalUpfrontMethod','rentalCashPaid','greenPaid'].includes(el.name)){syncContractFormUI(false,el.name);return}}if(id==='pay-link-cid'&&el.tagName==='SELECT'){const selC=accessibleC(el.value);const f=el.closest('form');if(selC&&f){const nInp=$('input[name="customerName"]',f);const pInp=$('input[name="customerPhone"]',f);const aInp=$('input[name="amount"]',f);if(nInp)nInp.value=selC.name||'';if(pInp)pInp.value=selC.phone||'';if(aInp){const qAmt=selC.finalQuote?.totalPrice||selC.roughQuote?.totalPrice||selC.quote||0;aInp.value=num(qAmt);}}return}if(el.name==='allowed_menu'){syncDialogMenuCards();return}if(id==='user-role-select'){const form=el.closest('#user-perm-form');if(form&&form.dataset.mode==='create'){const def=getDefaultMenusByRole(el.value);$$('input[name="allowed_menu"][type="checkbox"]',form).forEach(inp=>{inp.checked=inp.dataset.locked==='1'?true:def.includes(inp.value)});syncDialogMenuCards()}return}if(el.dataset.selectAll){
  const scope=el.dataset.selectAll;
  if(scope==='quote-versions'){
    const {allRows,inquiryRows}=getQuoteRows();
    const displayRows=expandQuoteListRows(quoteTab==='inquiries'?inquiryRows:allRows);
    displayRows.forEach(({c,pq})=>{
      const key=`${c.id}:${pq?pq.version:0}`;
      el.checked?selectedQuotes.add(key):selectedQuotes.delete(key);
    });
    const keepY=window.scrollY;
    render();
    window.scrollTo(0,keepY);
    return;
  }
  if(scope==='green-quote-versions'){
    const {allRows,inquiryRows}=getGreenQuoteRows();
    const displayRows=expandQuoteListRows(greenQuoteTab==='inquiries'?inquiryRows:allRows, 'greenhome');
    displayRows.forEach(({c,pq})=>{
      const key=`${c.id}:${pq?pq.version:0}`;
      el.checked?selectedGreenQuotes.add(key):selectedGreenQuotes.delete(key);
    });
    const keepY=window.scrollY;
    render();
    window.scrollTo(0,keepY);
    return;
  }
  const cs=visibleCustomers();
  let targetIds=[];
  if(scope==='customers') targetIds=filteredCustomers().map(c=>c.id);
  else if(scope==='quotes'){const {allRows,inquiryRows}=getQuoteRows();targetIds=(quoteTab==='inquiries'?inquiryRows:allRows).map(c=>c.id);}
  else if(scope==='contracts'){
    const items=db.contracts.filter(k=>cs.some(c=>c.id===k.cid));
    const apps=db.applications.filter(k=>cs.some(c=>c.id===k.cid));
    const shownContracts=items.filter(k=>contractTab==='all'||isCashContract(k));
    targetIds=[...new Set((contractTab==='rental'?apps:shownContracts).map(x=>Number(x.cid)).filter(Boolean))];
  }
  targetIds.forEach(cid=>el.checked?selected.add(cid):selected.delete(cid));
  const keepY=window.scrollY;
  render();
  window.scrollTo(0,keepY);
  return;
}
if(el.dataset.selectQuote){const key=String(el.dataset.selectQuote);el.checked?selectedQuotes.add(key):selectedQuotes.delete(key);const keepY=window.scrollY;render();window.scrollTo(0,keepY);return}
if(el.dataset.selectGreenQuote){const key=String(el.dataset.selectGreenQuote);el.checked?selectedGreenQuotes.add(key):selectedGreenQuotes.delete(key);const keepY=window.scrollY;render();window.scrollTo(0,keepY);return}
if(el.dataset.select){const n=Number(el.dataset.select);el.checked?selected.add(n):selected.delete(n);const keepY=window.scrollY;render();window.scrollTo(0,keepY);return}if(el.dataset.item!==undefined&&el.dataset.key==='category'&&editor){const idx=Number(el.dataset.item);if(editor.items[idx]){editor.items[idx].category=el.value==='extra'?'extra':'window';const tr=el.closest('tr');if(tr)tr.classList.toggle('is-extra',el.value==='extra');syncEditorAutoCutDiscounts();const subBar=$('#editor-subtotals-bar');if(subBar)subBar.innerHTML=editorSubtotalsBarHtml();const sumBox=$('#quote-summary');if(sumBox)sumBox.innerHTML=editorSummary();syncEditorLivePreview();}return}if(id==='role-switch'){
  const targetUser=el.value;
  const activeU=getActiveUser();
  if(targetUser && targetUser!==activeU.username){
    const u=new URL(location.href);
    u.searchParams.set('switch_user', targetUser);
    window.open(u.toString(), '_blank', 'noopener');
    const selectedLabel=el.options[el.selectedIndex]?.text||targetUser;
    el.value=activeU.username;
    toast(`${selectedLabel} 화면을 새 창으로 열었습니다.`);
  }
  return;
}if(id==='filter-product'){productFilter=el.value;render()}if(id==='filter-stage'){stageFilter=el.value;render()}if(id==='filter-partner'){partnerFilter=el.value;render()}if(id==='filter-source'){sourceFilter=el.value;linkFilter='';render()}if(id==='filter-period'){periodFilter=el.value;render()}if(id==='sort-order'){sortOrder=el.value;render()}if(id==='stats-period'){statsPeriod=el.value;render();refreshAnalytics(statsPeriod);}if(el.closest('#clone-link-form')){syncCloneLinkUrlPreview();}if(id==='quote-customer'){editor.cid=Number(el.value);renderEditor()}if(id==='quote-type'&&editor){
  const nextType=el.value;
  editor.type=nextType;
  const qc=accessibleC(editor.cid);
  const hasTargetQuote=Boolean((nextType==='가견적'&&qc?.roughQuote)||(nextType==='최종견적'&&qc?.finalQuote));
  if(hasTargetQuote){
    editor.loadedFromExisting=false;
    editor.loadingExisting=true;
    editor.partialSubLabel='';
    editor.variants={villaz:createEmptyVariantState('villaz'),value:createEmptyVariantState('value'),partial:createEmptyVariantState('partial')};
    applyVariantStateToEditor('villaz');
    renderEditor();
    loadQuoteIntoEditor(editor.cid,nextType,null);
  }else{
    editor.loadedFromExisting=false;
    editor.loadingExisting=false;
    editor.partialSubLabel='';
    editor.title=nextType==='최종견적'?`${qc?.product||'창호'} 방문실측 확정 견적서`:`${qc?.product||'창호'} 교체 견적서`;
    editor.memo='';
    editor.variants={villaz:createEmptyVariantState('villaz'),value:createEmptyVariantState('value'),partial:createEmptyVariantState('partial')};
    applyVariantStateToEditor('villaz');
    renderEditor();
    toast(`[${nextType}] 새 견적서 양식으로 전환했습니다.`);
  }
  return;
}if(id==='quote-file'){const file=el.files[0];if(!file)return;editor.source=file.name;editor.loadedFromExisting=false;{
    const upNameEl = $('#upload-name');
    if (upNameEl) upNameEl.textContent = file.name;
    const formData = new FormData();
    formData.append('file', file);
    if (editor.cid) formData.append('projectId', editor.cid);
    toast('KCC 원본 견적 파일 분석 중...');
    try {
      const res = await apiFetch('/api/quotes/parse-file', { method: 'POST', body: formData });
      const resData = await res.json();
      if (!res.ok) throw new Error(resData.error || '분석 실패');
      const d = resData.data;
      editor.meta = d.meta || null;
      editor.excelGrandTotal = d.supply_cost || (d.total_cost + Math.round(d.total_cost * 0.1));
      editor.excelSubtotal = d.total_cost || 0;
      editor.margin = 100;
      editor.marginScope = 'material'; // 기본값: 자재만 적용 (기타견적 100% 유지)
      if (d.meta?.pyeong_type && editor.title) {
        const cCur = findC(editor.cid);
        editor.title = `${cCur?.product || '창호'} ${d.meta.pyeong_type} 상세 견적서`;
      }
      editor.items = (d.items || []).map(it => ({
        name: it.name,
        spec: it.spec || '',
        category: it.category || 'window',
        detail: it.detail_json ? (typeof it.detail_json === 'string' ? JSON.parse(it.detail_json) : it.detail_json) : (it.detail || undefined),
        qty: Number(it.quantity) || 1,
        price: Number(it.cost_unit_price) || 0,
        cost_total: Number(it.cost_total) || ((Number(it.cost_unit_price) || 0) * (Number(it.quantity) || 1)),
        margin_rate: Number(it.margin_rate ?? 100)
      }));
      editor.showLivePreview = true;
      syncEditorAutoCutDiscounts(true);
      renderEditor();
      toast(`KCC 견적서 불러오기 완료: 총 ${d.item_count}개 항목 · 공급원가 ${won(editor.excelGrandTotal)} · 모바일 미리보기가 실행되었습니다.`);
    } catch (err) {
      toast('파일 분석 오류: ' + err.message);
    }
  }}});
document.addEventListener('submit',async e=>{const f=e.target;if(!f.dataset.submit)return;e.preventDefault();const d=Object.fromEntries(new FormData(f));const id=f.dataset.id;switch(f.dataset.submit){case'customer':{
    const phone=d.phone.replace(/\D/g,'');
    if(phone.length<10||phone.length>11){toast('연락처를 확인해 주세요.');return}
    const baseAddr=(d.addressBase||d.address||'').trim();
    const detailAddr=(d.addressDetail||'').trim();
    const fullAddress=[baseAddr,detailAddr].filter(Boolean).join(' ');
    if(!fullAddress){toast('공사 주소를 입력해 주세요.');return}
    try {
      const res = await apiFetch('/api/customers', {
        method: 'POST',
        body: {
          name: d.name.trim(),
          phone: d.phone.trim(),
          address: fullAddress,
          product: d.product,
          partner: d.partner,
          owner: d.owner,
          source: d.source || '직접등록',
          adCampaign: d.adCampaign || '',
          note: d.note || ''
        }
      });
      const cData = await res.json();
      if (res.ok) {
        await syncFromServer();
        closeDialog();
        query='';customerTab='all';stageFilter='';productFilter='';partnerFilter='';sourceFilter='';linkFilter='';periodFilter='all';
        render();
        toast('새 고객과 공사건이 서버 DB에 등록되었습니다. (No. ' + cData.id + ')');
        break;
      }
    } catch (err) {}
    const cid=Math.max(...db.customers.map(c=>c.id),1000)+1;
    const isoNow=new Date().toISOString();
    const todayKst=new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Seoul'});
    db.customers.unshift({id:cid,name:d.name.trim(),phone:d.phone.trim(),address:fullAddress,product:d.product,status:'신규접수',label:'일반',source:d.source||'직접등록',adChannel:d.source||'직접등록',adCampaign:d.adCampaign||'',partner:d.partner,owner:d.owner,date:todayKst,createdAt:isoNow,updatedAt:isoNow,note:d.note||'신규 고객이 등록되었습니다.',feedback:'등록된 피드백이 없습니다.',measure:'',build:'',quote:0,viewed:false});
    audit(cid,'관리자 직접 등록');closeDialog();query='';customerTab='all';stageFilter='';productFilter='';partnerFilter='';sourceFilter='';linkFilter='';periodFilter='all';render();toast('새 고객과 공사건을 등록했습니다.');break;
  }
case'note':{
    const c=accessibleC(id);
    if(!c)break;
    const text=d.note.trim();
    if(!text)return;
    if(f.dataset.submitting==='1')return;
    f.dataset.submitting='1';
    const submitBtn=f.querySelector('button[type="submit"]');
    if(submitBtn)submitBtn.disabled=true;
    const type=f.dataset.type==='feedback'?'feedback':'notes';
    const authorName=getActiveUser().name||(role==='본사 관리자'?'김지훈':'파트너 관리자');
    const createdAtIso=new Date().toISOString();
    try {
      const res = await apiFetch('/api/customers/' + c.id + '/notes', {
        method: 'POST',
        body: { type, note: text, important: !!d.important }
      });
      if (res.ok) {
        const entry={date:now(),by:authorName,text,important:!!d.important,type,createdAt:createdAtIso};
        const curLogs=Array.isArray(db.notes[c.id])?[...db.notes[c.id]]:[];
        curLogs.unshift(entry);
        db.notes[c.id]=curLogs;
        if(type==='feedback'){c.feedback=text;c.feedbackMeta={date:entry.date,by:authorName};}
        else{c.note=text;c.noteMeta={date:entry.date,by:authorName};}
        audit(c.id,(type==='feedback'?'피드백 등록 · ':'상담 이력 등록 · ')+text.slice(0,50));
        markCustomerTabSeen(c, type, Date.now() + 1000);
        openCustomer(c.id, type);
        const rowsEl=$('#customer-rows');
        if(page==='customers'&&rowsEl)rowsEl.innerHTML=customerRows();
        toast((type==='feedback'?'피드백':'상담 기록') + '이 서버에 저장되었습니다.');
        await syncFromServer();
        await loadCustomerDetail(c.id, { force: true });
        break;
      }
      let errMsg='기록 저장에 실패했습니다.';
      try{const errData=await res.json();if(errData?.error)errMsg=errData.error;}catch{}
      toast(errMsg);
      break;
    } catch (err) {
      if (authToken) {
        toast('서버 연결 오류로 기록을 저장하지 못했습니다.');
        break;
      }
    } finally {
      if(f.isConnected){
        delete f.dataset.submitting;
        if(submitBtn)submitBtn.disabled=false;
      }
    }
    const curLogs=Array.isArray(db.notes[c.id])?[...db.notes[c.id]]:[];
    curLogs.unshift({date:now(),by:authorName,text,important:!!d.important,type,createdAt:createdAtIso});
    db.notes[c.id]=curLogs;
    if(type==='feedback')c.feedback=text;else c.note=text;
    audit(c.id,(type==='feedback'?'피드백':'상담이력')+' 등록');markCustomerTabSeen(c, type, Date.now() + 1000);render();openCustomer(c.id,type);toast('기록을 저장했습니다.');break;
  }
case'schedule':{const c=accessibleC(d.cid);if(!c)break;c.measure=d.date;c.status='실측예정';audit(c.id,`실측 예정 ${d.date} ${d.time}`);closeDialog();render();toast('실측 일정을 체험 데이터에 등록했습니다.');break}
case'assign':for(const cid of selected){const c=accessibleC(cid);if(c){const prev=c.owner;c.owner=d.owner;audit(cid,`담당자 ${prev} → ${d.owner}`)}}selected.clear();closeDialog();render();toast('담당자를 배정했습니다.');break;
case'rough-quote-link':{
    const c=accessibleC(id);
    const entryEls=[...f.querySelectorAll('.quote-link-entry')];
    const items=[];
    for(const row of entryEls){
      const rawU=row.querySelector('input[name="quote-link-url"]')?.value||'';
      const rawM=row.querySelector('input[name="quote-link-memo"]')?.value||'';
      const normU=normalizeURL(rawU);
      if(!normU) continue;
      if(!validateURL(normU)){toast('올바른 http 또는 https 링크를 입력해 주세요.');return}
      items.push({ url: normU, memo: String(rawM).trim() });
    }
    const serialized=serializeExternalQuoteLinks(items);
    try { const res = await apiFetch('/api/customers/' + id, { method: 'PATCH', body: { roughQuoteUrl: serialized } }); if (res.ok) await syncFromServer(); } catch {}
    c.roughQuoteUrl=serialized;
    if(serialized && ['신규접수','상담중','가견적요청','견적안내'].includes(c.status)){c.status='견적링크 등록';}
    audit(id,items.length?`가견적 링크 ${items.length}건 저장`:'가견적 링크 제거');openCustomer(id,detailTab||'notes');toast(items.length?`가견적 링크 ${items.length}건을 저장했습니다.`:'가견적 링크를 제거했습니다.');break;
  }
  case'final-quote-link':{
    const c=accessibleC(id);
    const entryEls=[...f.querySelectorAll('.quote-link-entry')];
    const items=[];
    for(const row of entryEls){
      const rawU=row.querySelector('input[name="quote-link-url"]')?.value||'';
      const rawM=row.querySelector('input[name="quote-link-memo"]')?.value||'';
      const normU=normalizeURL(rawU);
      if(!normU) continue;
      if(!validateURL(normU)){toast('올바른 http 또는 https 링크를 입력해 주세요.');return}
      items.push({ url: normU, memo: String(rawM).trim() });
    }
    const serialized=serializeExternalQuoteLinks(items);
    try { const res = await apiFetch('/api/customers/' + id, { method: 'PATCH', body: { finalQuoteUrl: serialized } }); if (res.ok) await syncFromServer(); } catch {}
    c.finalQuoteUrl=serialized;
    if(serialized && ['신규접수','상담중','가견적요청','가견적 생성함','견적안내','실측예정','실측완료','최종견적'].includes(c.status)){c.status='견적링크 등록';}
    audit(id,items.length?`최종견적 링크 ${items.length}건 저장`:'최종견적 링크 제거');openCustomer(id,detailTab||'notes');toast(items.length?`최종견적 링크 ${items.length}건을 저장했습니다.`:'최종견적 링크를 제거했습니다.');break;
  }
  case'drawing':{
    const c=accessibleC(id);
    const url=normalizeURL(d.url);
    if(!validateURL(url)){toast('올바른 http 또는 https 링크를 입력해 주세요.');return}
    try { const res = await apiFetch('/api/customers/' + id, { method: 'PATCH', body: { drawing: url } }); if (res.ok) await syncFromServer(); } catch {}
    c.drawing=url;audit(id,url?'내관도 링크 등록·수정':'내관도 링크 제거');openCustomer(id,detailTab||'files');toast(url?'내관도 링크를 저장했습니다.':'내관도 링크를 제거했습니다.');break;
  }
case'contract':{
    const c = accessibleC(d.cid);
    if (!c) {
      toast('계약 대상 고객을 찾을 수 없습니다.');
      return;
    }
    const payCategory = String(d.payCategory || 'cash').toLowerCase();
    const quoteTotal = Math.max(0, parseNum(d.quoteTotal ?? d.amount ?? c.quote ?? 0));
    const contractNote = String(d.note || '').trim();
    const fromCustomerId = f.dataset.fromCustomer ? Number(f.dataset.fromCustomer) : null;
    const returnTab = f.dataset.returnTab || 'notes';
    const prevCustStatus = c.status;
    const todayKst = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });

    let payload = {
      projectId: c.id,
      payCategory,
      quoteTotal,
      status: String(d.status || '').trim(),
      note: contractNote
    };

    if (payCategory === 'cash') {
      const cashOpt = d.cashOption || 'full';
      const fullAmt = parseNum(d.cashFullAmount ?? quoteTotal);
      const depAmt = parseNum(d.cashDepositAmount ?? Math.round(quoteTotal / 2));
      const balAmt = parseNum(d.cashBalanceAmount ?? Math.max(0, quoteTotal - depAmt));
      payload = {
        ...payload,
        type: '현금',
        payOption: cashOpt,
        quoteTotal: cashOpt === 'full' ? fullAmt : (depAmt + balAmt),
        depositAmount: depAmt,
        balanceAmount: balAmt,
        cashPaid: Boolean(d.cashPaid),
        cashPaidDate: d.cashPaidDate || todayKst,
        priorDepositPaid: Boolean(d.priorDepositPaid)
      };
    } else if (payCategory === 'card') {
      const cardOpt = d.cardOption || 'full';
      const fullAmt = parseNum(d.cardFullAmount ?? quoteTotal);
      const depAmt = parseNum(d.cardDepositAmount ?? Math.round(quoteTotal / 2));
      const balAmt = parseNum(d.cardBalanceAmount ?? Math.max(0, quoteTotal - depAmt));
      const instMonths = cardOpt === 'full' ? 0 : Number(d.cardInstallmentMonths || 0);
      payload = {
        ...payload,
        type: '카드',
        payOption: cardOpt,
        installmentMonths: instMonths,
        quoteTotal: (cardOpt === 'full' || cardOpt === 'installment') ? fullAmt : (depAmt + balAmt),
        depositAmount: depAmt,
        balanceAmount: balAmt,
        priorDepositPaid: Boolean(d.cardPriorDepositPaid)
      };
    } else if (payCategory === 'green') {
      const greenAmt = Math.max(0, parseNum(d.greenBankAmount ?? quoteTotal));
      payload = {
        ...payload,
        type: '그린리모델링',
        payOption: 'green_bank',
        quoteTotal: greenAmt,
        greenBankName: String(d.greenBankName || '').trim(),
        greenDocs: activeGreenDocs,
        cashPaid: Boolean(d.greenPaid),
        cashPaidDate: d.greenPaidDate || todayKst
      };
    } else {
      const preset = d.rentalMonthlyPreset || '111000';
      const rentalMonthly = preset === 'custom'
        ? Math.max(0, parseNum(d.rentalMonthlyCustom || 111000))
        : Number(preset || 111000);
      const rentalUpfront = Math.max(0, parseNum(d.rentalUpfront || 0));
      const upfrontMethod = d.rentalUpfrontMethod === 'card' ? 'card' : 'cash';
      const upfrontInst = upfrontMethod === 'card' ? Number(d.rentalUpfrontInstallmentMonths || 0) : 0;
      payload = {
        ...payload,
        type: '렌탈',
        payOption: 'rental60',
        rentalMonths: 60,
        rentalMonthly,
        rentalUpfront,
        rentalUpfrontMethod: upfrontMethod,
        rentalUpfrontInstallmentMonths: upfrontInst,
        cashPaid: upfrontMethod === 'cash' ? Boolean(d.rentalCashPaid) : false,
        cashPaidDate: d.rentalCashPaidDate || todayKst
      };
    }

    try {
      const res = await apiFetch('/api/contracts', {
        method: 'POST',
        body: payload
      });
      const cData = await res.json().catch(() => ({}));
      if (res.ok) {
        await syncFromServer();
        const refreshedC = accessibleC(c.id) || c;
        refreshedC.status = '계약진행';
        const catKo = payCategory === 'green' ? '그린리모델링(은행정산)' : payCategory === 'rental' ? '렌탈(60개월)' : payCategory === 'card' ? '카드' : '현금';
        audit(
          c.id,
          `${catKo} 계약 등록 (${cData.contractId || ''} · ${won(payload.quoteTotal)}) · 고객 상태 자동 변경: ${prevCustStatus} → 계약진행`
        );
        if (fromCustomerId) {
          render();
          openCustomer(c.id, returnTab);
          toast(`${c.name} 고객 계약이 계약관리에 자동 반영되었으며 상태가 [계약진행]으로 변경되었습니다.`);
        } else {
          closeDialog();
          page = 'contracts';
          contractTab = 'all';
          render();
          toast(`${c.name} 고객 계약(${cData.contractId || ''})이 계약관리에 등록되었습니다.`);
        }
        break;
      } else {
        toast(cData.error || '계약 등록에 실패했습니다.');
        return;
      }
    } catch (err) {
      toast('서버 연결 중 오류가 발생했습니다: ' + (err?.message || ''));
      return;
    }
  }
case'save-quick-build-date':{
    const buildDate = String(d.buildDate || '').trim();
    try {
      const res = await apiFetch('/api/contracts/' + encodeURIComponent(id), {
        method: 'PATCH',
        body: { buildDate }
      });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast(resData.error || '시공예정일 저장에 실패했습니다.');
        return;
      }
      await syncFromServer();
      closeDialog();
      render();
      toast(resData.message || '시공예정일이 저장되었습니다.');
      break;
    } catch (err) {
      toast('시공예정일 저장 중 오류가 발생했습니다: ' + (err?.message || ''));
      return;
    }
  }
case'edit-contract-payment':{
    const k = db.contracts.find(x => x.id === id);
    if (!k) {
      toast('수정할 계약 정보를 찾을 수 없습니다.');
      return;
    }
    const c = accessibleC(k.cid);
    const payCategory = String(d.payCategory || 'cash').toLowerCase();
    const quoteTotal = Math.max(0, parseNum(d.quoteTotal ?? k.amount ?? 0));
    const contractNote = String(d.note || '').trim();
    const todayKst = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
    const fromDetail = f.dataset.fromDetail === '1';

    let payload = {
      updatePaymentTerms: true,
      payCategory,
      quoteTotal,
      buildDate: String(d.buildDate || '').trim(),
      status: String(d.status || '').trim(),
      note: contractNote
    };

    if (payCategory === 'cash') {
      const cashOpt = d.cashOption || 'full';
      const fullAmt = parseNum(d.cashFullAmount ?? quoteTotal);
      const depAmt = parseNum(d.cashDepositAmount ?? Math.round(quoteTotal / 2));
      const balAmt = parseNum(d.cashBalanceAmount ?? Math.max(0, quoteTotal - depAmt));
      payload = {
        ...payload,
        type: '현금',
        payOption: cashOpt,
        quoteTotal: cashOpt === 'full' ? fullAmt : (depAmt + balAmt),
        depositAmount: depAmt,
        balanceAmount: balAmt,
        cashPaid: Boolean(d.cashPaid),
        cashPaidDate: d.cashPaidDate || todayKst,
        priorDepositPaid: Boolean(d.priorDepositPaid)
      };
    } else if (payCategory === 'card') {
      const cardOpt = d.cardOption || 'full';
      const fullAmt = parseNum(d.cardFullAmount ?? quoteTotal);
      const depAmt = parseNum(d.cardDepositAmount ?? Math.round(quoteTotal / 2));
      const balAmt = parseNum(d.cardBalanceAmount ?? Math.max(0, quoteTotal - depAmt));
      const instMonths = cardOpt === 'full' ? 0 : Number(d.cardInstallmentMonths || 0);
      payload = {
        ...payload,
        type: '카드',
        payOption: cardOpt,
        installmentMonths: instMonths,
        quoteTotal: (cardOpt === 'full' || cardOpt === 'installment') ? fullAmt : (depAmt + balAmt),
        depositAmount: depAmt,
        balanceAmount: balAmt,
        priorDepositPaid: Boolean(d.cardPriorDepositPaid)
      };
    } else if (payCategory === 'green') {
      const greenAmt = Math.max(0, parseNum(d.greenBankAmount ?? quoteTotal));
      payload = {
        ...payload,
        type: '그린리모델링',
        payOption: 'green_bank',
        quoteTotal: greenAmt,
        greenBankName: String(d.greenBankName || '').trim(),
        greenDocs: activeGreenDocs,
        cashPaid: Boolean(d.greenPaid),
        cashPaidDate: d.greenPaidDate || todayKst
      };
    } else {
      const preset = d.rentalMonthlyPreset || '111000';
      const rentalMonthly = preset === 'custom'
        ? Math.max(0, parseNum(d.rentalMonthlyCustom || 111000))
        : Number(preset || 111000);
      const rentalUpfront = Math.max(0, parseNum(d.rentalUpfront || 0));
      const upfrontMethod = d.rentalUpfrontMethod === 'card' ? 'card' : 'cash';
      const upfrontInst = upfrontMethod === 'card' ? Number(d.rentalUpfrontInstallmentMonths || 0) : 0;
      payload = {
        ...payload,
        type: '렌탈',
        payOption: 'rental60',
        rentalMonths: 60,
        rentalMonthly,
        rentalUpfront,
        rentalUpfrontMethod: upfrontMethod,
        rentalUpfrontInstallmentMonths: upfrontInst,
        cashPaid: upfrontMethod === 'cash' ? Boolean(d.rentalCashPaid) : false,
        cashPaidDate: d.rentalCashPaidDate || todayKst
      };
    }

    try {
      const res = await apiFetch('/api/contracts/' + encodeURIComponent(id), {
        method: 'PATCH',
        body: payload
      });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast(resData.error || '결제방식·계약금액 수정에 실패했습니다.');
        return;
      }
      await syncFromServer();
      if (c) {
        const catKo = payCategory === 'green' ? '그린리모델링(은행정산)' : payCategory === 'rental' ? '렌탈(60개월)' : payCategory === 'card' ? '카드' : '현금';
        audit(
          c.id,
          `계약 결제방식·금액 수정 (${id} · ${catKo} · ${payCategory === 'rental' ? `월 ${won(payload.rentalMonthly)}` : won(payload.quoteTotal)})`
        );
      }
      render();
      if (fromDetail) {
        openContract(id);
      } else {
        closeDialog();
      }
      toast(resData.message || '결제방식 및 계약금액이 수정되었습니다.');
      break;
    } catch (err) {
      toast('서버 저장 중 오류가 발생했습니다: ' + (err?.message || ''));
      return;
    }
  }
case'cash-check':{
    const paid = Boolean(d.paid);
    const paidDate = d.paidDate || new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
    const amount = parseNum(d.amount);
    try {
      const res = await apiFetch('/api/contracts/' + encodeURIComponent(id) + '/cash-check', {
        method: 'POST',
        body: { scheduleId: d.scheduleId || '', paid, paidDate, amount }
      });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(resData.error || '입금 확인 저장에 실패했습니다.');
      await syncFromServer();
      closeDialog();
      render();
      toast(resData.message || '현금 입금 상태가 저장되었습니다.');
    } catch (err) {
      toast(err.message || '입금 확인 처리 중 오류가 발생했습니다.');
    }
    break;
  }
case'create-pay-link':{
    const amount = parseNum(d.amount);
    if (amount <= 0) {
      toast('결제 요청 금액을 입력해 주세요.');
      return;
    }
    try {
      const res = await apiFetch('/api/payments', {
        method: 'POST',
        body: {
          action: 'create',
          projectId: Number(d.projectId || 0),
          customerName: (d.customerName || '').trim(),
          customerPhone: (d.customerPhone || '').trim(),
          phaseLabel: d.phaseLabel || '일시납',
          installmentMonths: Number(d.installmentMonths || 0),
          amount,
          memo: (d.memo || '').trim()
        }
      });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok || !resData.order) throw new Error(resData.error || '결제링크 생성 실패');
      await syncFromServer();
      render();
      openSendPaymentLinkDialog(resData.order.orderId);
      toast('전용 카드결제 링크가 생성되었습니다.');
    } catch (err) {
      toast(err.message || '결제링크 생성 중 오류가 발생했습니다.');
    }
    break;
  }
case'save-pg-config':{
    try {
      const res = await apiFetch('/api/payments', {
        method: 'POST',
        body: {
          action: 'save-pg-config',
          provider: d.provider || 'tosspayments',
          merchantName: (d.merchantName || '').trim(),
          clientKey: (d.clientKey || '').trim(),
          secretKey: (d.secretKey || '').trim(),
          webhookSecret: (d.webhookSecret || '').trim()
        }
      });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(resData.error || 'PG 설정 저장 실패');
      await syncFromServer();
      closeDialog();
      render();
      toast(resData.message || 'PG 연동 설정이 저장되었습니다.');
    } catch (err) {
      toast(err.message || 'PG 설정 저장 중 오류가 발생했습니다.');
    }
    break;
  }
case'receipt':{
    const k=db.contracts.find(x=>x.id===id),amt=parseNum(d.amount);
    if(!(amt>0)||amt>k.amount-k.paid){toast('남은 수납액 범위 안에서 금액을 입력해 주세요.');return}
    if(d.method==='카드 결제 요청'){
      try {
        const ordRes = await apiFetch('/api/contracts/' + id + '/pg-order', { method: 'POST', body: { amount: amt } });
        const ordData = await ordRes.json();
        if (ordRes.ok) {
          const appRes = await apiFetch('/api/contracts/' + id + '/pg-approve', { method: 'POST', body: { orderNo: ordData.order_no, cardName: '현대카드', cardQuota: 0 } });
          if (appRes.ok) { await syncFromServer(); openContract(id); toast('PG 카드 결제 승인 완료! (' + won(amt) + ')'); break; }
        }
      } catch {}
      openDialog('카드 결제 요청', '<div class="dialog-body"><div class="summary-total"><span>결제 요청금액</span><b>'+won(amt)+'</b></div><div class="notice-text" style="margin-top:20px">PG가 연결되지 않아 실제 결제 요청을 만들지 않았습니다.</div></div>');
      return;
    }
    try {
      const res = await apiFetch('/api/contracts/' + id + '/cash-receipts', {
        method: 'POST',
        body: { receiptType: d.phase === '선금' ? 'deposit' : 'balance', amount: amt, note: d.note || '' }
      });
      if (res.ok) { await syncFromServer(); openContract(id); toast('현금 수납이 서버 원장에 저장되었습니다.'); break; }
    } catch {}
    k.paid+=amt;k.status=k.paid>=k.amount?'수납완료':'선금완료';audit(k.cid,'체험 '+d.phase+' 수납 등록 '+won(amt));render();openContract(id);toast('체험 수납 기록을 저장했습니다.');break;
  }
case'application':{
    try {
      const res = await apiFetch('/api/admin/rental-applications/' + encodeURIComponent(id) + '/review', {
        method: 'PATCH',
        body: {
          expectedVersion: Number(d.expectedVersion || 1),
          status: d.nextStatus,
          contractReference: (d.contractReference || '').trim() || undefined,
          checks: {
            id: Boolean(d.checkId),
            signature: Boolean(d.checkSig),
            consent: Boolean(d.checkConsent)
          },
          memo: (d.review || '').trim()
        }
      });
      const rawText = await res.text();
      let rData = {};
      try {
        rData = rawText ? JSON.parse(rawText) : {};
      } catch {
        rData = { error: `서버 응답 오류 (HTTP ${res.status}): ${rawText.slice(0, 80)}` };
      }
      if (!res.ok) {
        toast(rData.error || '검토 결과 저장에 실패했습니다.');
        if (res.status === 409) await openApplication(id);
        return;
      }
      await syncFromServer();
      await openApplication(id);
      toast('렌탈 신청 검토 결과가 서버에 저장되었습니다. (' + rData.statusLabel + ')');
    } catch (err) {
      toast('렌탈 검토 저장 오류: ' + err.message);
    }
    break;
  }
case'rental':{const step=Number(f.dataset.step);if(step===1){rentalDraft={...rentalDraft,name:d['r-name'],phone:d['r-phone'],address:d['r-address'],plan:d['r-plan']};rentalStep(2)}else if(step===2)rentalStep(3);else{if(d.signature.trim()!==rentalDraft.name.trim()){toast('신청자 이름과 동일하게 입력해 주세요.');return}const c=accessibleC(rentalDraft.cid);if(db.applications.some(a=>a.cid===c.id&&!['반려'].includes(a.status))){toast('해당 고객의 진행 중인 렌탈 신청이 이미 있습니다.');return}db.applications.unshift({id:'R-'+Date.now().toString().slice(-8),cid:c.id,customerName:c.name,product:c.product,plan:rentalDraft.plan,monthly:Math.round(c.quote*1.2/parseInt(rentalDraft.plan)/1000)*1000,status:'서류검토',date:new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Seoul'}),createdAt:new Date().toISOString(),createdAtText:now(),consent:true});c.status='계약진행';audit(c.id,'체험 렌탈 신청 접수');save();closeDialog();page='contracts';contractTab='rental';render();toast('체험 신청이 렌탈 신청 목록에 등록되었습니다.');}break}
case'my-profile':{
    const cleanName = (d.name || '').trim();
    const cleanPhone = (d.phone || '').trim();
    if (!cleanName) { toast('담당자 성명을 입력해 주세요.'); return; }
    if (!cleanPhone) { toast('대표 연락처를 입력해 주세요.'); return; }
    if (d.password && d.password.trim() && d.password.trim().length < 4) {
      toast('새 비밀번호는 4자리 이상 입력해 주세요.');
      return;
    }
    try {
      const res = await apiFetch('/api/auth/profile', {
        method: 'PATCH',
        body: {
          name: cleanName,
          phone: cleanPhone,
          email: (d.email || '').trim(),
          orgName: (d.orgName || '').trim(),
          password: (d.password || '').trim() || undefined
        }
      });
      const resData = await res.json().catch(() => ({}));
      if (res.ok) {
        await syncFromServer();
        closeDialog();
        render();
        toast(resData.message || '회원 정보가 성공적으로 수정되었습니다.');
        break;
      } else {
        toast(resData.error || '정보 수정에 실패했습니다.');
        return;
      }
    } catch (err) {
      toast('정보 수정 중 오류가 발생했습니다.');
    }
    break;
  }
case'partner':{
    const cleanName = (d.name || '').trim();
    if (!cleanName) { toast('파트너사명을 입력해 주세요.'); return; }
    const isEdit = Boolean(id);
    const cleanUname = (d.username || '').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '');
    const cleanPw = (d.password || '').trim();
    const cleanPh = (d.phone || '').trim();

    if (!isEdit) {
      if (!cleanUname) { toast('어드민 접속 및 서브도메인 아이디를 입력해 주세요.'); return; }
      if (!cleanPw || cleanPw.length < 4) { toast('비밀번호를 4자리 이상 입력해 주세요.'); return; }
      if (!cleanPh) { toast('대표 연락처를 입력해 주세요.'); return; }
    } else {
      // If editing and password provided, validate length
      if (cleanPw && cleanPw.length < 4) {
        toast('비밀번호를 4자리 이상 입력해 주세요.');
        return;
      }
    }

    try {
      const apiUrl = isEdit ? ('/api/partners/' + encodeURIComponent(id)) : '/api/partners';
      const method = isEdit ? 'PUT' : 'POST';
      const res = await apiFetch(apiUrl, {
        method,
        body: {
          name: cleanName,
          person: (d.person || '').trim(),
          phone: cleanPh,
          email: (d.email || '').trim(),
          type: d.type || '인테리어',
          parentId: d.parentId ? Number(d.parentId) : null,
          username: cleanUname,
          password: cleanPw
        }
      });
      const resData = await res.json().catch(() => ({}));
      if (res.ok) {
        await syncFromServer();
        closeDialog();
        render();
        toast(resData.message || (isEdit ? '파트너 정보 및 계정이 수정되었습니다.' : `새 파트너 [${cleanName}] 및 어드민 계정이 등록되었습니다.`));
        break;
      } else {
        toast(resData.error || '파트너 저장에 실패했습니다.');
        return;
      }
    } catch (err) {
      console.warn('Partner save error:', err);
    }

    // Fallback in-memory
    if (db.partners.some(p => p.name === cleanName && p.id !== id && String(p.orgId) !== String(id))) {
      toast('같은 이름의 파트너가 있습니다.');
      return;
    }
    if (id) {
      const p = db.partners.find(x => x.id === id || String(x.orgId) === String(id) || x.name === cleanName);
      if (p) {
        Object.assign(p, {
          name: cleanName,
          person: (d.person || '').trim(),
          phone: cleanPh,
          email: (d.email || '').trim(),
          type: d.type || p.type || '인테리어',
          parentId: d.parentId !== undefined ? (d.parentId ? Number(d.parentId) : null) : p.parentId
        });
        if (cleanUname) p.username = cleanUname;
      }
      // Update or create linked user in memory
      let u = (db.users || []).find(x => x.org === cleanName || (p && p.orgId && x.org_id === p.orgId) || (cleanUname && x.username === cleanUname));
      if (u) {
        u.org = cleanName;
        if (cleanUname) u.username = cleanUname;
        if (d.person) u.name = d.person.trim();
        if (cleanPh) u.phone = cleanPh;
        if (d.email) u.email = d.email.trim();
      } else if (cleanUname) {
        db.users.push({
          id: Date.now(),
          org_id: p ? (p.orgId || p.id) : 999,
          org: cleanName,
          username: cleanUname,
          name: (d.person || cleanName).trim(),
          phone: cleanPh,
          email: (d.email || `${cleanUname}@example.com`).trim(),
          role: 'partner',
          role_label: '파트너 관리자',
          allowed_menus: ['customers', 'products', 'stats'],
          active: true
        });
      }
    } else {
      const newCode = 'P' + String(db.partners.length + 1).padStart(3, '0');
      db.partners.push({
        id: newCode,
        orgId: Date.now(),
        code: newCode,
        name: cleanName,
        person: (d.person || '').trim(),
        phone: cleanPh,
        email: (d.email || '').trim(),
        type: d.type || '인테리어',
        parentId: d.parentId ? Number(d.parentId) : null,
        level: d.parentId ? 2 : 1,
        active: true,
        username: cleanUname
      });
      if (cleanUname) {
        db.users.push({
          id: Date.now(),
          org_id: Date.now(),
          org: cleanName,
          username: cleanUname,
          name: (d.person || cleanName).trim(),
          phone: cleanPh,
          email: (d.email || `${cleanUname}@example.com`).trim(),
          role: 'partner',
          role_label: '파트너 관리자',
          allowed_menus: ['customers', 'products', 'stats'],
          active: true
        });
      }
    }
    save(); closeDialog(); render(); toast('파트너 정보를 저장했습니다.'); break;
  }
case'product':{
    if(!validateURL(d.url)){toast('올바른 URL을 입력해 주세요.');return}
    const prodObj = id!==undefined ? db.products[Number(id)] : null;
    try {
      const apiUrl = prodObj?.id ? ('/api/products/' + prodObj.id) : '/api/products';
      const method = prodObj?.id ? 'PATCH' : 'POST';
      const res = await apiFetch(apiUrl, { method, body: { name: d.name, category: d.category, desc: d.desc, url: d.url } });
      if (res.ok) {
        await syncFromServer();
        closeDialog();
        render();
        toast('상품페이지를 서버에 저장했습니다.');
        break;
      }
    } catch {}
    if(id!==undefined)Object.assign(db.products[Number(id)],d);else db.products.push({...d,icon:d.category==='창호'?'window':d.category==='주방'?'kitchen':'bath',color:'#edf3f9',views:0,active:!!d.url});
    save();closeDialog();render();toast('상품페이지를 저장했습니다.');break;
  }
case'clone-link':{
    const channelVal = (d.channel || '').trim();
    const nameVal = (d.name || '').trim();
    if (!channelVal) { toast('어디에 광고할지 광고채널을 입력해 주세요.'); return; }
    if (!nameVal) { toast('광고 캠페인 또는 링크 구분명을 입력해 주세요.'); return; }
    const prodId = d.productId ? Number(d.productId) : null;
    const prodObj = (db.products || []).find(p => Number(p.id) === prodId) || db.products[0];
    const targetUrl = prodObj?.url || '/landing/';
    const isEdit = Boolean(id);
    const payload = {
      productId: prodId,
      channel: channelVal,
      name: nameVal,
      medium: (d.medium || '').trim(),
      partnerName: (d.partnerName || '직영').trim(),
      code: (d.code || '').trim(),
      targetUrl,
      includeUtm: false,
      memo: (d.memo || '').trim(),
      isActive: isEdit ? Boolean(d.isActive) : true
    };
    let handledByServer = false;
    try {
      const res = await apiFetch(isEdit ? ('/api/products/links/' + id) : '/api/products/links', {
        method: isEdit ? 'PATCH' : 'POST',
        body: payload
      });
      const resData = await res.json().catch(() => ({}));
      if (res.ok) {
        handledByServer = true;
        if (Array.isArray(resData.landingLinks)) db.landingLinks = resData.landingLinks;
        save();
        await syncFromServer();
        closeDialog();
        render();
        if (!isEdit && resData.link) {
          const fullUrl = buildTrackingUrl(resData.link);
          try {
            await navigator.clipboard.writeText(fullUrl);
            toast(`[${channelVal} · ${nameVal}] 복제 링크를 생성하고 클립보드에 복사했습니다!`);
          } catch {
            toast(`[${channelVal} · ${nameVal}] 복제 광고링크가 생성되었습니다.`);
          }
        } else {
          toast('복제 광고링크 정보를 저장했습니다.');
        }
      } else if (res.status !== 404) {
        toast(resData.error || '복제 광고링크 저장에 실패했습니다.');
        return;
      }
    } catch {}
    if (!handledByServer) {
      db.landingLinks = Array.isArray(db.landingLinks) ? db.landingLinks : [];
      const genCode = payload.code || Math.random().toString(36).replace(/[^a-z0-9]/g, '').slice(0, 5).padEnd(5, 'x');
      if (isEdit) {
        const idx = db.landingLinks.findIndex(x => Number(x.id) === Number(id));
        if (idx !== -1) {
          db.landingLinks[idx] = {
            ...db.landingLinks[idx],
            ...payload,
            code: genCode,
            productName: prodObj?.name || db.landingLinks[idx].productName || 'KCC 홈씨씨 창호',
            productCategory: prodObj?.category || db.landingLinks[idx].productCategory || '창호'
          };
        }
        save();
        closeDialog();
        render();
        toast('복제 광고링크 정보를 저장했습니다.');
      } else {
        const nextId = Math.max(0, ...db.landingLinks.map(x => Number(x.id) || 0)) + 1;
        const created = {
          id: nextId,
          code: genCode,
          productId: prodObj?.id || prodId || 1,
          productName: prodObj?.name || 'KCC 홈씨씨 창호',
          productCategory: prodObj?.category || '창호',
          name: nameVal,
          channel: channelVal,
          medium: payload.medium,
          campaign: nameVal,
          partnerName: payload.partnerName || '직영',
          targetUrl: payload.targetUrl || '/landing/',
          includeUtm: payload.includeUtm,
          memo: payload.memo,
          isActive: true,
          views: 0,
          leads: 0,
          quotes: 0,
          contracts: 0,
          conversionRate: 0
        };
        db.landingLinks.unshift(created);
        save();
        closeDialog();
        render();
        const fullUrl = buildTrackingUrl(created);
        try {
          await navigator.clipboard.writeText(fullUrl);
          toast(`[${channelVal} · ${nameVal}] 복제 링크를 생성하고 클립보드에 복사했습니다!`);
        } catch {
          toast(`[${channelVal} · ${nameVal}] 복제 광고링크가 생성되었습니다.`);
        }
      }
    }
    break;
  }
case'label':{
  const lblName=(d.name||'').trim();
  const lblColor=d.color||'#7396dd';
  if(!lblName){toast('라벨명을 입력해 주세요.');return}
  if(db.labels.some(l=>l.name===lblName)){toast('이미 등록된 라벨입니다.');return}
  try{
    const res=await apiFetch('/api/settings/labels',{method:'POST',body:{name:lblName,color:lblColor}});
    const resData=await res.json().catch(()=>({}));
    if(res.ok){
      if(Array.isArray(resData.labels)&&resData.labels.length) db.labels=resData.labels;
      else db.labels.push({name:lblName,color:lblColor});
      save();closeDialog();render();toast('라벨을 Convex 서버에 저장했습니다.');break;
    }
  }catch{}
  db.labels.push({name:lblName,color:lblColor});save();closeDialog();render();toast('라벨을 추가했습니다.');break;
}
case'stage':{
    const stName = (d.name || '').trim();
    const stColor = (d.color || 'blue').trim();
    if (!stName) {
      toast('진행구분명을 입력해 주세요.');
      return;
    }
    const isEdit = Boolean(id);
    try {
      const url = isEdit ? ('/api/settings/stages/' + id) : '/api/settings/stages';
      const method = isEdit ? 'PATCH' : 'POST';
      const res = await apiFetch(url, { method, body: { name: stName, color: stColor } });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast(resData.error || '진행구분 저장에 실패했습니다.');
        return;
      }
      await syncFromServer();
      closeDialog();
      render();
      toast(isEdit ? `진행구분 [${stName}]이(가) 수정되었습니다.` : `새 진행구분 [${stName}]이(가) 추가되었습니다.`);
      break;
    } catch {}

    const list = getStages();
    if (list.some(x => x.name === stName && String(x.id) !== String(id))) {
      toast('이미 동일한 이름의 진행구분이 있습니다.');
      return;
    }
    if (isEdit) {
      const target = list.find(x => String(x.id) === String(id));
      if (target) {
        const oldName = target.name;
        target.name = stName;
        target.color = stColor;
        if (oldName !== stName) {
          (db.customers || []).forEach(c => { if (c.status === oldName) c.status = stName; });
        }
      }
      db.stages = list;
    } else {
      const nextId = Math.max(...list.map(x => Number(x.id) || 0), 0) + 1;
      const nextOrder = Math.max(...list.map(x => Number(x.sort_order) || 0), 0) + 1;
      db.stages = [...list, { id: nextId, name: stName, color: stColor, sort_order: nextOrder }];
    }
    save();
    closeDialog();
    render();
    toast(isEdit ? `진행구분 [${stName}]이(가) 수정되었습니다.` : `새 진행구분 [${stName}]이(가) 추가되었습니다.`);
    break;
  }
case'contract-status':{
    const stName = (d.name || '').trim();
    const stColor = (d.color || 'blue').trim();
    if (!stName) {
      toast('상태명을 입력해 주세요.');
      return;
    }
    const isEdit = Boolean(id);
    try {
      const url = isEdit ? ('/api/settings/contract-statuses/' + id) : '/api/settings/contract-statuses';
      const method = isEdit ? 'PATCH' : 'POST';
      const res = await apiFetch(url, { method, body: { name: stName, color: stColor } });
      const resData = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast(resData.error || '계약·수납 상태값 저장에 실패했습니다.');
        return;
      }
      await syncFromServer();
      closeDialog();
      render();
      toast(isEdit ? `계약·수납 상태값 [${stName}]이(가) 수정되었습니다.` : `새 계약·수납 상태값 [${stName}]이(가) 추가되었습니다.`);
      break;
    } catch {}

    const list = getContractStatuses();
    if (list.some(x => x.name === stName && String(x.id) !== String(id))) {
      toast('이미 동일한 이름의 상태값이 있습니다.');
      return;
    }
    if (isEdit) {
      const target = list.find(x => String(x.id) === String(id));
      if (target) {
        const oldName = target.name;
        target.name = stName;
        target.color = stColor;
        if (oldName !== stName) {
          (db.contracts || []).forEach(k => { if (k.status === oldName) k.status = stName; });
        }
      }
      db.contractStatuses = list;
    } else {
      const nextId = Math.max(...list.map(x => Number(x.id) || 0), 0) + 1;
      const nextOrder = Math.max(...list.map(x => Number(x.sort_order) || 0), 0) + 1;
      db.contractStatuses = [...list, { id: nextId, name: stName, color: stColor, sort_order: nextOrder }];
    }
    save();
    closeDialog();
    render();
    toast(isEdit ? `계약·수납 상태값 [${stName}]이(가) 수정되었습니다.` : `새 계약·수납 상태값 [${stName}]이(가) 추가되었습니다.`);
    break;
  }
case'user':
case'edit-user':{
    const fd = new FormData(f);
    const rawMenus = [...new Set(fd.getAll('allowed_menu').filter(k => ALL_MENU_KEYS.includes(k)))];
    const uname = (d.username || '').trim();
    const uNameLabel = (d.name || '').trim();
    if (!uNameLabel || !uname) {
      toast('이름과 로그인 아이디를 입력해 주세요.');
      return;
    }
    if (uname === 'admin' && !rawMenus.includes('settings')) rawMenus.push('settings');
    const orderedMenus = ALL_MENU_KEYS.filter(k => rawMenus.includes(k));
    if (!orderedMenus.length) {
      toast('볼 수 있는 메뉴를 최소 1개 이상 선택해 주세요.');
      return;
    }

    const isEdit = f.dataset.submit === 'edit-user';
    const nextRole = d.role || 'consultant';
    const notifyPrefs = parseNotifyPrefsClient({
      newCustomer: {
        sms: Boolean(fd.get('notify_newCustomer_sms')),
        kakao: Boolean(fd.get('notify_newCustomer_kakao'))
      },
      newQuote: {
        sms: Boolean(fd.get('notify_newQuote_sms')),
        kakao: Boolean(fd.get('notify_newQuote_kakao'))
      },
      roughQuoteRequest: {
        discord: Boolean(fd.get('notify_roughQuoteRequest_discord')),
        sms: Boolean(fd.get('notify_roughQuoteRequest_sms'))
      },
      finalQuoteRequest: {
        discord: Boolean(fd.get('notify_finalQuoteRequest_discord')),
        sms: Boolean(fd.get('notify_finalQuoteRequest_sms'))
      }
    }, nextRole);
    const payload = {
      username: uname,
      name: uNameLabel,
      phone: (d.phone || '').trim(),
      email: (d.email || '').trim(),
      org: d.org || '라이프앤조이',
      role: nextRole,
      allowed_menus: orderedMenus,
      notify_prefs: notifyPrefs
    };
    if (d.password && String(d.password).trim()) {
      const cleanPw = String(d.password).trim();
      if (cleanPw.length < 4) {
        toast('비밀번호는 4자리 이상 입력해 주세요.');
        return;
      }
      payload.password = cleanPw;
    }

    try {
      const url = isEdit ? ('/api/auth/users/' + id) : '/api/auth/users';
      const method = isEdit ? 'PATCH' : 'POST';
      const res = await apiFetch(url, { method, body: payload });
      const resData = await res.json();
      if (!res.ok) {
        toast(resData.error || '사용자 저장에 실패했습니다.');
        return;
      }
      await syncFromServer();
      closeDialog();
      render();
      toast(isEdit
        ? `${uNameLabel}님의 정보와 표시 메뉴(${orderedMenus.length}개)가 저장되었습니다.`
        : `${uNameLabel} 사용자가 등록되었습니다. (허용 메뉴 ${orderedMenus.length}개)`);
      break;
    } catch {}

    if (isEdit) {
      const idx = db.users.findIndex(x => Number(x.id) === Number(id));
      if (idx !== -1) {
        const updated = normalizeUserRecord({ ...db.users[idx], ...payload, id: Number(id) }, idx);
        db.users[idx] = updated;
        const rIdx = userRoster.findIndex(x => x.username === updated.username || Number(x.id) === updated.id);
        if (rIdx !== -1) userRoster[rIdx] = updated;
      }
    } else {
      if (db.users.some(u => u.username === uname)) {
        toast('이미 사용 중인 아이디입니다.');
        return;
      }
      const nextId = Math.max(...db.users.map(u => Number(u.id) || 0), 0) + 1;
      const created = normalizeUserRecord({ ...payload, id: nextId, active: true }, db.users.length);
      db.users.push(created);
      userRoster.push(created);
    }
    save();
    closeDialog();
    render();
    toast(isEdit ? '사용자 정보 및 메뉴 권한을 저장했습니다.' : '새 사용자를 등록했습니다.');
    break;
  }
case'consent':{
  const form=db.forms[id];
  if(!form)break;
  const formId=form.id;
  if(formId){
    try{
      const res=await apiFetch('/api/settings/forms/'+encodeURIComponent(formId),{method:'PATCH',body:{text:d.text}});
      if(res.ok){
        const resData=await res.json().catch(()=>({}));
        form.previous??=[];
        form.previous.push({version:form.version,text:form.text});
        form.version=resData.version||(form.version+1);
        form.text=d.text;
        save();closeDialog();render();toast('새 양식 버전을 저장했습니다.');break;
      }
    }catch{}
  }
  form.previous??=[];
  form.previous.push({version:form.version,text:form.text});
  form.text=d.text;
  form.version++;
  save();closeDialog();render();toast('새 양식 버전을 저장했습니다.');break;
}
case'create-form':{
  const title=(d.name||'').trim();
  const text=(d.text||'').trim() || DEFAULT_RENTAL_PRIVACY_CONTENT;
  if(!title){toast('양식 명칭을 입력해 주세요.');break}
  let newIdx = 0;
  try{
    const res=await apiFetch('/api/settings/forms',{
      method:'POST',
      body:{
        name:title,
        text,
        fieldsConfig: DEFAULT_FORM_FIELDS
      }
    });
    if(res.ok){
      const resData=await res.json().catch(()=>({}));
      if(Array.isArray(resData.forms)){
        db.forms=resData.forms;
        newIdx = Math.max(0, db.forms.findIndex(f => f.name === title));
      }else{
        db.forms.push({id:'form_'+Date.now(),name:title,version:1,text,fieldsConfig:JSON.parse(JSON.stringify(DEFAULT_FORM_FIELDS))});
        newIdx = db.forms.length - 1;
      }
      save();closeDialog();render();
      toast(`[${title}] 양식을 등록했습니다. 필드 에디터를 실행합니다.`);
      setTimeout(() => openFormEditor(newIdx), 150);
      break;
    }
  }catch{}
  db.forms.push({id:'form_'+Date.now(),name:title,version:1,text,fieldsConfig:JSON.parse(JSON.stringify(DEFAULT_FORM_FIELDS))});
  newIdx = db.forms.length - 1;
  save();closeDialog();render();
  toast(`[${title}] 양식을 등록했습니다. 필드 에디터를 실행합니다.`);
  setTimeout(() => openFormEditor(newIdx), 150);
  break;
}
case'messaging-config':{
    try {
      const formEl = $('#edit-form[data-submit="messaging-config"]');
      const res = await apiFetch('/api/settings/integrations/messaging', {
        method: 'PUT',
        body: {
          enabled: Boolean(formEl?.querySelector('[name="enabled"]')?.checked),
          kakaoProvider: (d.kakaoProvider || 'barobill').trim(),
          smsProvider: (d.smsProvider || 'aligo').trim(),
          senderPhone: (d.senderPhone || '').trim(),
          barobillCertKey: (d.barobillCertKey || '').trim(),
          barobillCorpNum: (d.barobillCorpNum || '').trim(),
          barobillUserId: (d.barobillUserId || '').trim(),
          barobillYellowId: (d.barobillYellowId || '').trim(),
          barobillTestMode: Boolean(formEl?.querySelector('[name="barobillTestMode"]')?.checked),
          kakaoTemplateName: (d.kakaoTemplateName || '').trim(),
          kakaoTemplateNameMeasure: (d.kakaoTemplateNameMeasure || '').trim(),
          kakaoTemplateNameFinal: (d.kakaoTemplateNameFinal || '').trim(),
          kakaoButtonName: (d.kakaoButtonName || '').trim(),
          kakaoFailoverSms: Boolean(formEl?.querySelector('[name="kakaoFailoverSms"]')?.checked),
          aligoApiKey: (d.aligoApiKey || '').trim(),
          aligoUserId: (d.aligoUserId || '').trim(),
          aligoTestMode: Boolean(formEl?.querySelector('[name="aligoTestMode"]')?.checked),
          bridgeSecret: (d.bridgeSecret || '').trim(),
          kakaoWebhookUrl: (d.kakaoWebhookUrl || '').trim(),
          smsWebhookUrl: (d.smsWebhookUrl || '').trim(),
          webhookApiKey: (d.webhookApiKey || '').trim(),
          msgTemplateBasic: (d.msgTemplateBasic || '').trim(),
          msgTemplateFinal: (d.msgTemplateFinal || '').trim(),
          customerReceiptSmsEnabled: Boolean(formEl?.querySelector('[name="customerReceiptSmsEnabled"]')?.checked),
          customerReceiptKakaoEnabled: Boolean(formEl?.querySelector('[name="customerReceiptKakaoEnabled"]')?.checked),
          kakaoTemplateNameReceipt: (d.kakaoTemplateNameReceipt || '').trim(),
          msgTemplateCustomerReceipt: (d.msgTemplateCustomerReceipt || '').trim(),
          econtractAutoSmsEnabled: Boolean(formEl?.querySelector('[name="econtractAutoSmsEnabled"]')?.checked),
          msgTemplateEcontract: (d.msgTemplateEcontract || '').trim()
        }
      });
      const resData = await res.json().catch(() => ({}));
      if (res.ok) {
        const savedMsg = resData.messaging || resData.configs?.messaging;
        if (savedMsg?.status) {
          messagingStatusCache = savedMsg.status;
        }
        closeDialog();
        if (page === 'settings' && settingsTab === 'integrations') render();
        toast(resData.message || '문자·알림톡 발송 연동 설정이 저장되었습니다.');
        break;
      }
      toast(resData.error || '설정 저장에 실패했습니다.');
      break;
    } catch {}
    toast('설정 저장에 실패했습니다.');
    break;
  }
  case'quote-phone':{
    const phone = String(d.phone || '').trim();
    const managerName = String(d.managerName || '').trim();
    try {
      const res = await apiFetch('/api/settings/quote-phone', {
        method: 'PUT',
        body: { phone, managerName }
      });
      const resData = await res.json();
      if (!res.ok) throw new Error(resData.error || '저장에 실패했습니다.');
      quoteConsultPhone = String(resData.phone || '').trim();
      quoteConsultManagerName = String(resData.managerName || '').trim();
      try {
        localStorage.setItem('kcc_quote_consult_phone', quoteConsultPhone);
        localStorage.setItem('kcc_quote_consult_manager', quoteConsultManagerName);
      } catch {}
      render();
      toast((quoteConsultPhone || quoteConsultManagerName)
        ? '모바일 견적서 담당자 · 전화상담 설정이 저장되었습니다.'
        : '모바일 견적서 상담 설정이 기본값으로 초기화되었습니다.');
    } catch (err) {
      toast(err.message || '상담 설정 저장에 실패했습니다.');
    }
    break;
  }
  case'reset':{
    if(d.confirm!=='초기화'){toast('확인 문구에 초기화를 입력해 주세요.');return}
    try {
      const res = await apiFetch('/api/settings/reset', { method: 'POST', body: { confirm: '초기화' } });
      if (res.ok) {
        await apiSwitchRole(activeUsername || 'admin');
        await syncFromServer();
        selected.clear();
        closeDialog();
        render();
        toast('서버 데이터베이스 및 체험 데이터를 초기화했습니다.');
        break;
      }
    } catch {}
    db=initial();db.users=db.users.map((u,i)=>normalizeUserRecord(u,i));userRoster=[...db.users];activeUsername='admin';try{localStorage.setItem('kcc_active_username','admin');localStorage.removeItem('kcc_auth_token');sessionStorage.clear();}catch{}save();selected.clear();closeDialog();render();toast('운영 데이터를 클린 초기화했습니다.');break;
  }
}});
window.addEventListener('resize',()=>{if(window.innerWidth>900&&mobileNavOpen)setMobileNav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.overlay')){closeDialog();return}if(e.key==='Escape'&&mobileNavOpen){setMobileNav(false);return}if(e.key==='Enter'&&e.target.matches('.customer-row'))e.target.click();if(e.key==='Tab'&&$('.dialog')){const els=$$('button:not(:disabled),a[href],input:not([type=hidden]),select,textarea,[tabindex="0"]',$('.dialog')).filter(el=>el.offsetParent!==null);const first=els[0],last=els.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}}});
const params=new URLSearchParams(location.search);if(params.has('demo_quote')){const c=findC(Number(params.get('demo_quote')));if(c?.quote){const q=db.quotes.filter(x=>x.cid===c.id).at(-1);$('#app').innerHTML=`<main style="padding:25px 10px;max-width:490px;margin:auto"><div class="notice-text" style="margin-bottom:15px;text-align:center">체험용 견적 화면 · 같은 브라우저의 예시 데이터를 조회합니다.<br>실제 고객 본인 인증과 공유 기능은 운영 연결 후 제공됩니다.</div>${quoteMarkup(c,q)}</main>`;$$('[data-action]').forEach(b=>{b.removeAttribute('data-action');b.disabled=true});}else{$('#app').innerHTML='<main><h2>체험용 견적이 없습니다.</h2><p>견적을 발행한 브라우저에서 링크를 확인해 주세요.</p><a href="./">관리자 화면으로</a></main>'}}else {
  const switchUserParam = params.get('switch_user') || params.get('as_user');
  if (switchUserParam) {
    (async () => {
      await apiSwitchRole(switchUserParam, { isolated: true });
      await syncFromServer();
      render();
      startRealtimeSync();
      const u = getActiveUser();
      toast(isPartnerUser(u) ? `[${u.org}] 파트너 어드민 새 창으로 접속했습니다.` : `[${u.name} (${u.role_label})] 화면 새 창으로 접속했습니다.`);
    })();
  } else {
    if (!authToken) {
      render();
    } else {
      (async () => {
        try {
          const meRes = await fetch('/api/auth/me', {
            headers: { 'Authorization': 'Bearer ' + authToken }
          });
          if (!meRes.ok) {
            logoutSession(true);
            return;
          }
          const meData = await meRes.json().catch(() => ({}));
          if (meData.user) {
            const norm = normalizeUserRecord(meData.user);
            activeUsername = norm.username;
            role = isPartnerUser(norm) ? '파트너 관리자' : '본사 관리자';
          }
          await syncFromServer();
          render();
          startRealtimeSync();
        } catch {
          render();
          startRealtimeSync();
        }
      })();
    }
  }
}
