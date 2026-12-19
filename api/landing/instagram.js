// Instagram instant forms -> the existing GreenHome intake API.
// Lead data is fetched only for an authenticated scheduled pull or signed callback.
// Operational SMS alerts are sent separately to the designated CRM owner.
import {createHmac,timingSafeEqual} from 'node:crypto';
// Lead normalization shared by webhook and polling. PII is never logged.
import {createHash} from 'node:crypto';
import { randomUUID } from 'node:crypto';
import {
  dispatchMessage, getMessagingChannelStatus, resolveMessagingConfig
} from '../../server/utils/messagingService.js';


const regionMap = {
 서울:'서울특별시',부산:'부산광역시',대구:'대구광역시',인천:'인천광역시',광주:'광주광역시',대전:'대전광역시',울산:'울산광역시',세종:'세종특별자치시',경기:'경기도',강원:'강원특별자치도',충북:'충청북도',충남:'충청남도',전북:'전북특별자치도',전남:'전라남도',경북:'경상북도',경남:'경상남도',제주:'제주특별자치도'};
const norm = s=>String(s??'').normalize('NFKC').replace(/[\s_.,:!?()·\-\/]+/gu,'').toLowerCase();
const check=(ok,msg)=>{if(!ok)throw Error(msg)};
// Unambiguous city or district names when customers omit the province.
// Shared names (광주, 고성군, 중구) stay in review unless a province is given.
const localities={
 서울:"강남구 강동구 강북구 관악구 광진구 구로구 금천구 노원구 도봉구 동대문구 동작구 마포구 서대문구 서초구 성동구 성북구 송파구 양천구 영등포구 용산구 은평구 종로구 중랑구",
 경기:"가평군 고양시 과천시 광명시 구리시 군포시 김포시 남양주시 동두천시 부천시 성남시 수원시 시흥시 안산시 안성시 안양시 양주시 양평군 여주시 연천군 오산시 용인시 의왕시 의정부시 이천시 파주시 평택시 포천시 하남시 화성시 분당구 일산동구 일산서구",
 인천:"연수구 미추홀구 부평구 계양구 강화군 옹진군",
 강원:"원주시 춘천시 강릉시 속초시 동해시 삼척시 태백시",
 충북:"청주시 충주시 제천시",
 충남:"천안시 아산시 당진시 논산시 보령시 공주시 서산시 계룡시",
 경북:"경주시 포항시 구미시 경산시 김천시 안동시 문경시 상주시 영주시 영천시",
 경남:"창원시 김해시 양산시 진주시 거제시 통영시 사천시 밀양시",
 전북:"전주시 군산시 익산시 정읍시 김제시 남원시",
 전남:"광양시 순천시 나주시 여수시 목포시",
 제주:"서귀포시"
};
function regionOf(value){
 const r=norm(value);
 if(/^광주시경기|^경기광주/.test(r))return regionMap.경기;
 if(/^광주시/.test(r))throw Error('CHECK_REGION');
 const matches = Object.entries(regionMap).find(([k,v])=>r.startsWith(v)||r.startsWith(k));
 if(matches)return matches[1];
 for(const [k,v] of Object.entries({'전라북도':'전북','충청북도':'충북','충청남도':'충남','경상북도':'경북','경상남도':'경남','전라남도':'전남','광주시경기':'경기'}))if(r.startsWith(k))return regionMap[v];
 const regions=Object.entries(localities).filter(([,list])=>list.split(' ').some(city=>r.startsWith(city)||(city.endsWith('시')&&r===city.slice(0,-1))));
 if(regions.length===1)return regionMap[regions[0][0]];
 throw Error('CHECK_REGION');
}
const sizeOf=value=>{
 const s=norm(value);if(!s)return '';
 if(/잘모르|미정|모름/.test(s))return '잘 모르겠어요';
 if(/20평미만/.test(s))return '20평 미만';
 if(/40평이상/.test(s))return '';
 const m=s.match(/^(\d{1,3})평(대|형|이상)?$/);
 check(m,'CHECK_SIZE');const n=+m[1];
 return n<20?'20평 미만':n>=50?'50평 이상':String(Math.floor(n/10)*10)+'평대';
};
function convert(lead,cfg){
 const lid=String(lead.id||'');
 check(/^\d{5,30}$/.test(lid)&&String(lead.form_id)===cfg.form,'FORM_OR_ID');
 check(cfg.consentForm===cfg.form && cfg.form,'VERIFY_CONSENT_FORM');
 const adId=String(lead.ad_id||'');
 check(/^\d{5,30}$/.test(adId)&&Object.hasOwn(cfg.ads,adId),'UNKNOWN_AD');
 const a=cfg.ads[adId];
 check(a&&/^[a-zA-Z0-9_-]{3,50}$/.test(a.ch)&&['cost','measure'].includes(a.purpose),'UNKNOWN_AD');
 const fields=lead.field_data||[];
 const get=(...options)=>String(fields.find(f=>options.some(q=>q instanceof RegExp?q.test(norm(f.name)):norm(f.name)===norm(q)))?.values?.[0]||'').trim();
 const name=get('full_name','name','이름','성명').normalize('NFC');
 check(/^[\p{L} .·'-]{2,35}$/u.test(name)&&/\p{L}/u.test(name),'CHECK_NAME');
 const phoneRaw=get('phone_number','phone','전화번호','휴대전화').normalize('NFKC');
 check(/^[+0-9(). -]+$/.test(phoneRaw),'CHECK_PHONE');
 const phone=phoneRaw.replace(/\D/g,'').replace(/^0082/,'82').replace(/^820?1/,'01');
 check(/^(010\d{8}|01[16789]\d{7,8})$/.test(phone),'CHECK_PHONE');
 const area=get('region','installation_region','kcc_region',/설치.*지역|시공.*지역/);
 const region=regionOf(area);
 const rawSize=get('size','kcc_size','housing_size',/몇평|희망평형/);
 const when=get('timing','kcc_timing','window_timing',/언제|교체시기/);
 const timing=norm(when);
 check(['','가능한한빨리','1개월이내','3개월이내','우선견적만'].includes(timing),'CHECK_TIMING');
 const consent=lead.custom_disclaimer_responses;
 const accepted=x=>['true','1','yes','동의','동의함','동의합니다'].includes(norm(x));
 if(consent?.length)check(consent.every(v=>accepted(v.is_checked)),'CONSENT_DECLINED');
 const checkbox=fields.find(f=>norm(f.name)==='kccconsent');
 if(checkbox)check(accepted(checkbox.values?.[0]),'CONSENT_DECLINED');
 // A submitted, explicitly allowlisted form has a required consent checkbox.
 // Optional responses may be missing from Graph. No other form is accepted.
 const size=sizeOf(rawSize);
 const displayTiming={'':'미선택',가능한한빨리:'가능한 한 빨리','1개월이내':'1개월 이내','3개월이내':'3개월 이내',우선견적만:'우선 견적만'}[timing];
 return {name,phone,region,size,purpose:a.purpose,product:'창호',programType:'greenhome',privacyAgreed:true,
  consentVersion:'gh60-20261213-v1',
  requestId:createHash('sha256').update('kcc-meta:'+cfg.form+':'+lid).digest('hex').slice(0,32),
  ch:a.ch,utm_source:'instagram',utm_medium:'instant_form',utm_campaign:String(a.campaign||'').replace(/(^|\|\s*)\d{1,3}\s+/,'$1'),
  utm_content:String(a.tag||'').replace(/^ig\d+_/,'ig_'),utm_term:['교체 '+displayTiming,norm(rawSize)==='40평이상'?'40평 이상':'',area.replace(/[^가-힣 ]/g,'').trim().slice(0,24)].filter(Boolean).join(' | '),
  scope:a.purpose==='measure'?'[그린홈 60] 무료 방문 실측 상담':'[그린홈 60] 월 납입금 및 할인 상담'};
}
async function submit(body,request=fetch){
 const r=await request('https://www.kcc-life.com/api/landing/submit',{method:'POST',redirect:'error',signal:AbortSignal.timeout(18000),headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
 check(r.ok,'CRM_'+r.status); const x=await r.json();
 check(x.success===true&&x.persisted===true&&x.programType==='greenhome'&&Number.isSafeInteger(x.receiptId)&&x.receiptId>0&&typeof x.alreadySubmitted==='boolean','STORE_UNCONFIRMED');
 return x.receiptId;
}
const equals=(a,b)=>{const x=Buffer.from(String(a||'')),y=Buffer.from(String(b||''));return x.length===y.length&&x.length>0&&timingSafeEqual(x,y)};
function validSignature(payload,header,secret){
 return !!secret&&equals(header,'sha256='+createHmac('sha256',secret).update(payload).digest('hex'));
}
function eventIds(payload,cfg){
 const result=new Set();
 if(payload.object!=='page')return [];
 for(const e of payload.entry||[]){
  if(String(e.id)!==cfg.page)continue;
  for(const ch of e.changes||[]){
   const v=ch.value||{};
   if(ch.field==='leadgen'&&String(v.form_id)===cfg.form&&String(v.page_id)===cfg.page&&/^\d{5,30}$/.test(String(v.leadgen_id)))result.add(String(v.leadgen_id));
  }
 }
 return [...result];
}
async function fetchMeta(path,params,cfg,request=fetch){
 const url=new URL('https://graph.facebook.com/'+cfg.version+'/'+path);
 for(const [k,v] of Object.entries(params))url.searchParams.set(k,v);
 if(cfg.secret)url.searchParams.set('appsecret_proof',createHmac('sha256',cfg.secret).update(cfg.token).digest('hex'));
 const r=await request(url,{headers:{authorization:'Bearer '+cfg.token},redirect:'error',signal:AbortSignal.timeout(15000)});
 check(r.ok,'GRAPH_'+r.status);const body=await r.json();check(!body.error,'GRAPH_ERROR');return body;
}

function settings() {
  const env = process.env;
  const meta = JSON.parse(env.KCC_IG_MAPPING || '{}');
  const cfg = {
    ...meta,
    consentForm: env.CONFIRMED_FORM_ID,
    token: env.META_PAGE_TOKEN,
    verify: env.META_VERIFY_TOKEN,
    secret: env.META_APP_SECRET,
    version: env.GRAPH_VERSION || 'v27.0',
    since: Date.parse(env.SYNC_FROM || '2026-12-18T00:00:00+09:00')
  };
  const validId = id => typeof id === 'string' && /^\d{5,30}$/.test(id);
  if (!cfg.secret || !cfg.verify || cfg.verify.length < 24 ||
      !validId(cfg.page) || !validId(cfg.form) || cfg.consentForm !== cfg.form ||
      !Number.isFinite(cfg.since) || !/^v\d+\.\d+$/.test(cfg.version) ||
      !Object.keys(cfg.ads || {}).length || !Object.keys(cfg.ads).every(validId)) {
    throw Error('INACTIVE');
  }
  return cfg;
}

const reply = (status, body = '') => new Response(body, {
  status, headers: {'Cache-Control': 'private, no-store', 'Content-Type': 'text/plain; charset=utf-8'}
});

// Preserve the lead result even if the separate notification path fails.
async function reportSync(reason = '', fullScan = false) {
  if (process.env.VERCEL_ENV !== 'production') return;
  try {
    const [{api},{convexClient:client,isProductionEnv}] = await Promise.all([
      import('../../convex/_generated/api.js'),
      import('../_lib/authHelper.js')
    ]);
    if (isProductionEnv()) await syncAlert({client, api, reason, fullScan});
  } catch {
    console.error('ig_sync_sms unavailable INTERNAL');
  }
}

export async function GET(request) {
  const p = new URL(request.url).searchParams;
  const scheduled = !p.has('hub.mode') && request.headers.has('authorization');
  if (scheduled) {
    const key=process.env.CRON_SECRET;
    if (!key || key.length<32 || !equals(request.headers.get('authorization'),'Bearer '+key)) return reply(403);
  }
  let cfg;
  try { cfg = settings(); } catch { cfg = null; }
  if (!cfg || (scheduled && !cfg.token)) {
    if (scheduled) await reportSync('INACTIVE');
    return reply(503, 'INACTIVE');
  }
  if (scheduled) return reconcile(cfg);
  if (p.get('hub.mode') !== 'subscribe' ||
      !equals(p.get('hub.verify_token'), cfg.verify)) return reply(403);
  const challenge = p.get('hub.challenge');
  return challenge && challenge.length <= 512 ? reply(200, challenge) : reply(400);
}

async function transferLead(id, cfg) {
  if (id === process.env.KCC_IG_RECOVERED_ID) return;
  const fields = 'id,created_time,form_id,ad_id,field_data,custom_disclaimer_responses';
  const lead = await fetchMeta(id, {fields}, cfg);
  check(lead.id === id && Date.parse(lead.created_time) >= cfg.since, 'FORM_OR_ID');
  if (!lead.ad_id) return;
  await submit(convert(lead, cfg));
}

export async function POST(request) {
  let cfg;
  try { cfg = settings(); } catch { return reply(503, 'INACTIVE'); }
  if (!cfg.token) return reply(503, 'INACTIVE');
  if (Number(request.headers.get('content-length')) > 1048576) return reply(413);
  const raw = Buffer.from(await request.arrayBuffer());
  if (raw.length > 1048576) return reply(413);
  if (!validSignature(raw, request.headers.get('x-hub-signature-256'), cfg.secret)) {
    return reply(403);
  }
  let ids;
  try { ids = eventIds(JSON.parse(raw.toString('utf8')), cfg); }
  catch { return reply(400); }
  // No user data is accepted from the webhook itself. Re-fetch every matching
  // ID with a server-only page token. GreenHome recognizes replayed request IDs.
  for (let i = 0; i < ids.length; i += 4) {
    const batch = await Promise.allSettled(ids.slice(i, i+4).map(id => transferLead(id, cfg)));
    const errors = batch.filter(x => x.status === 'rejected');
    if (errors.length) {
      for (const err of errors) {
        const reason = err.reason?.message || '';
        console.error('ig_lead_pending', /^(GRAPH_|CRM_|STORE_|CHECK_|FORM_|VERIFY_|CONSENT_|UNKNOWN_AD)[A-Z0-9_]*$/.test(reason) ? reason : 'NETWORK_OR_FORMAT');
      }
      await reportSync(pendingReason(errors[0].reason));
      return reply(503, 'RETRY');
    }
  }
  return reply(200, 'OK');
}

// Production-only scheduled pull. Only the configured form can be queried.
// Keep the existing CRM validation and atomic request ID checks. This job
// registers contacts only: no extra SMS, partner alerts or marketing opt-in.
async function storeIntake(body) {
  const [{handleGreenHome},{api},{convexClient:client}] = await Promise.all([
    import('../_lib/greenHome60.js'), import('../../convex/_generated/api.js'), import('../_lib/authHelper.js')
  ]);
  const res={setHeader(){},status(n){this.code=n;return this},json(data){return data}};
  const noMessage=async()=>{};
  const rec=await handleGreenHome(body,res,{api,client,sendCustomerReceiptNotification:noMessage,notifyNewCustomer:noMessage});
  check([200,201].includes(res.code)&&rec?.success===true&&rec.persisted===true&&rec.programType==='greenhome'&&
    Number.isSafeInteger(rec.receiptId)&&rec.receiptId>0&&typeof rec.alreadySubmitted==='boolean','STORE_UNCONFIRMED');
  return rec.alreadySubmitted;
}

const leadFields='id,created_time,form_id,ad_id,field_data,custom_disclaimer_responses';
const pendingReason=e=>/^(GRAPH_|CRM_|STORE_|CHECK_|FORM_|VERIFY_|CONSENT_|UNKNOWN_AD)[A-Z0-9_]*$/.test(e?.message||'')?e.message:'NETWORK_OR_FORMAT';

async function reconcile(cfg) {
  const stats={seen:0,created:0,replayed:0,recovered:0,pending:0};
  const now=Date.now(), minutes=Math.floor(now/60000);
  // Short overlapping scans plus periodic backfill. The CRM, not local
  // process memory, owns deduplication across parallel/cold executions.
  const since=Math.max(cfg.since,now-(minutes%60===0?10080:minutes%10===0?1440:5)*60000);
  const seen=new Set();
  let after, more=false, issue='';
  try {
    for (let page=0;page<10;page++) {
      const params={fields:'id,created_time,form_id,ad_id',limit:'50'};
      if (after) params.after=after;
      const list=await fetchMeta(cfg.form+'/leads',params,cfg);
      check(Array.isArray(list.data),'GRAPH_FORMAT');
      let inRange=false;
      for (const item of list.data) {
        try {
          const id=item.id;
          check(typeof id==='string'&&/^\d{5,30}$/.test(id)&&item.form_id===cfg.form,'FORM_OR_ID');
          const created=Date.parse(item.created_time);
          check(Number.isFinite(created),'GRAPH_FORMAT');
          if (created<cfg.since||seen.has(id)) continue;
          seen.add(id);
          stats.seen++;
          if (created>=since) inRange=true;
          if (id===process.env.KCC_IG_RECOVERED_ID) { stats.recovered++; continue; }
          // Accept only paid leads from the configured ads, never preview submissions.
          if (!item.ad_id || created<since) continue;
          check(Object.hasOwn(cfg.ads,String(item.ad_id)),'UNKNOWN_AD');
          const lead=await fetchMeta(id,{fields:leadFields},cfg);
          check(lead.id===id&&Date.parse(lead.created_time)===created&&String(lead.ad_id||'')===String(item.ad_id||''),'FORM_OR_ID');
          const duplicate=await storeIntake(convert(lead,cfg));
          if(duplicate) stats.replayed++; else stats.created++;
        } catch (e) {
          stats.pending++;
          issue ||= pendingReason(e);
          console.error('ig_lead_pending',pendingReason(e));
        }
      }
      more=!!list.paging?.next && (inRange || minutes%60===0);
      if (!more) break;
      const cursor=list.paging.cursors?.after;
      check(typeof cursor==='string'&&cursor.length>0&&cursor!==after,'GRAPH_CURSOR');
      after=cursor;
    }
    check(!more,'GRAPH_PAGE_LIMIT');
  } catch (e) {
    stats.pending++;
    issue = pendingReason(e);
    console.error('ig_poll_failed',issue);
  }
  if(stats.pending||stats.created||minutes%60===0) console.info('ig_poll',JSON.stringify(stats));
  await reportSync(issue, minutes%60===0);
  return reply(stats.pending?503:200,stats.pending?'RETRY':'OK');
}

// Operational messages use the existing phone bridge. Never fan out to staff
// or use a phone number, error text or name supplied by a lead.
const KEY = 'ig_sync_incident_v1';
const MINUTE = 60_000;
let checkedAt = 0;

async function destination(client, api) {
  const [owner, cfg] = await Promise.all([
    client.query(api.auth.getUserByUsername, {username: 'admin'}),
    resolveMessagingConfig(client, api)
  ]);
  const phone = String(owner?.phone || '').replace(/\D/g, '').replace(/^820?10/, '010');
  if (owner?.username !== 'admin' || owner.active !== true ||
      owner.role !== 'hq_admin' || !/^010\d{8}$/.test(phone)) return {error: 'OWNER'};
  if (cfg.smsProvider !== 'phone_bridge' || !getMessagingChannelStatus(cfg).smsReady)
    return {error: 'BRIDGE'};
  return {phone, cfg};
}

function reasonLabel(reason) {
  if (reason === 'INACTIVE') return '설정 확인';
  if (reason.startsWith('GRAPH_')) return '메타 조회 실패';
  if (reason === 'UNKNOWN_AD') return '광고 연결 확인';
  if (/^(CHECK_|FORM_|CONSENT_|VERIFY_)/.test(reason)) return '양식 확인';
  if (/^(STORE_|CRM_)/.test(reason)) return '고객 저장 확인';
  return '통신 오류';
}

// Called only for an authenticated scheduled pull or a verified webhook.
// Keep a single incident across cold starts. No CRM customer data is stored.
async function syncAlert({client, api, reason = '', fullScan = false, now = Date.now()}) {
  const read = async () => {
    const item = await client.query(api.settings.getSetting, {key: KEY});
    return item?.value ? JSON.parse(item.value) : {};
  };
  const save = state => client.mutation(api.settings.setSetting, {
    key: KEY, value: JSON.stringify(state)
  });
  const state = await read();
  if (!reason) {
    // A short scan can skip a lead that failed validation. Wait for a full
    // successful reconciliation before declaring that incident resolved.
    if (state.open && (!state.requiresScan || fullScan) && !state.claim) {
      await save({open: false, lastSent: state.lastSent || 0});
      console.info('ig_sync_sms resolved');
    }
    if (!checkedAt || now - checkedAt >= 60 * MINUTE) {
      const dest = await destination(client, api);
      if (dest.error) console.error('ig_sync_sms unavailable', dest.error);
      else console.info('ig_sync_sms ready owner_only phone_bridge');
      checkedAt = now;
    }
    return;
  }
  if ((state.open && state.queued) || state.retryAt > now) return;
  // A brief flap must not flood the recipient. A sustained new failure
  // will be re-evaluated by the next scheduled pull.
  if (state.lastSent && now - state.lastSent < 5 * MINUTE) return;
  const dest = await destination(client, api);
  if (dest.error) {
    console.error('ig_sync_sms unavailable', dest.error);
    return;
  }
  const incident = {
    open: true, requiresScan: /^(CHECK_|FORM_|CONSENT_|VERIFY_|UNKNOWN_AD|STORE_|CRM_)/.test(reason),
    lastSent: state.lastSent || 0
  };
  // Reserve before enqueue. If the process exits, a later pull can retry.
  const claim = randomUUID();
  await save({...incident, claim, retryAt: now + 2 * MINUTE});
  if ((await read()).claim !== claim) return;
  const kst = new Date(now + 9 * 60 * MINUTE).toISOString().slice(5,16).replace('T',' ');
  const sent = await dispatchMessage(dest.cfg, {
    channel: 'sms', to: dest.phone, recipientName: '대표', sentBy: '시스템자동알림',
    quoteType: '인스타 상담 연동 오류',
    message: '[KCC] ' + kst + ' 인스타 상담 연동 오류. ' + reasonLabel(reason) + '. 접수 확인 필요'
  }, {convexClient: client, api});
  if (!sent?.ok || sent.simulated || !sent.raw?.outboxId) {
    console.error('ig_sync_sms enqueue_failed');
    await save({...incident, retryAt: now + MINUTE});
    return;
  }
  await save({...incident, queued: true, lastSent: now});
  console.info('ig_sync_sms queued owner_only');
}
