// Shared Vercel and Express branch. The existing public endpoint handles all other pages.
const regions = new Set('서울특별시 경기도 인천광역시 부산광역시 대구광역시 광주광역시 대전광역시 울산광역시 세종특별자치시 강원특별자치도 충청북도 충청남도 전북특별자치도 전라남도 경상북도 경상남도 제주특별자치도'.split(' '));
const sizes = new Set(['20평 미만','20평대','30평대','40평대','50평 이상','잘 모르겠어요','']);
const clean = (s, n = 100) => typeof s === 'string' ? s.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n) : '';
const tag = s => {
  const v = clean(s);
  return /^[\p{L}\p{N}_ .()\-+|]{1,100}$/u.test(v) && !/01[016789][ -]?\d{3,4}[ -]?\d{4}/.test(v) ? v : '';
};
const version = 'gh60-20261213-v1';

export async function handleGreenHome(body, res, deps) {
  res.setHeader('Cache-Control', 'no-store');
  const fail = (status, code) => res.status(status).json({success:false, persisted:false, code});
  const name = clean(body.name, 36);
  const phone = clean(body.phone, 20);
  const region = clean(body.region);
  const size = clean(body.size);
  const {requestId, purpose} = body;
  if (body.privacyAgreed !== true || body.consentVersion !== version ||
      typeof requestId !== 'string' || !/^[a-f0-9]{32}$/.test(requestId) ||
      !['cost','measure'].includes(purpose) || !regions.has(region) || !sizes.has(size) ||
      !/^[\p{L} .·'-]{2,35}$/u.test(name) || !/\p{L}/u.test(name) ||
      !/^(?:010-?\d{4}|01[16789]-?\d{3,4})-?\d{4}$/.test(phone)) return fail(400, 'INVALID_REQUEST');

  const scope = '[그린홈 60] ' + (purpose === 'measure' ? '무료 방문 실측 상담' : '월 납입금 및 할인 상담');
  const args = {
    name, phone, region, size, purpose, product:'창호', scope,
    ch: tag(body.ch || body.link), partner:tag(body.partner),
    utm_source:tag(body.utm_source), utm_medium:tag(body.utm_medium),
    utm_campaign:tag(body.utm_campaign), gh60RequestId:requestId,
    gh60Consent:version, gh60Content:tag(body.utm_content), gh60Term:tag(body.utm_term)
  };
  let stored;
  try {
    stored = await deps.client.mutation(deps.api.landing.submitConsultation, args);
  } catch {
    return fail(503,'STORE_UNCONFIRMED');
  }
  if (stored?.recentConflict) return fail(409, 'RECENT_OTHER_REQUEST');
  if (stored?.success !== true || stored?.programType !== 'greenhome' ||
      typeof stored.alreadySubmitted !== 'boolean' ||
      !Number.isSafeInteger(stored.receiptId) || stored.receiptId < 1) return fail(503, 'STORE_UNCONFIRMED');
  const {receiptId, alreadySubmitted} = stored;
  if (!alreadySubmitted) {
    const common = {customerName:name, phone:stored.phone || phone, receiptId,
      product:scope, address:[region,size].filter(Boolean).join(' ')};
    // A notification outage must not invalidate, retry or recreate a committed consultation.
    const tasks = await Promise.allSettled([
      Promise.resolve().then(()=>deps.notifyNewCustomer({...common,
        category:scope, channel:stored.channel, partner:stored.partnerName})),
      Promise.resolve().then(()=>deps.sendCustomerReceiptNotification(common,
        {convexClient:deps.client, api:deps.api, sqliteDb:deps.sqliteDb}))
    ]);
    if (tasks.some(t=>t.status==='rejected')) console.warn('gh60_notification_failed');
  }
  return res.status(alreadySubmitted ? 200 : 201).json({
    success:true, persisted:true, receiptId, alreadySubmitted, programType:'greenhome'
  });
}
