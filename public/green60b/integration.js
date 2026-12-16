/* 그린홈 60 | 운영 도메인 전용. 임시 접수번호 및 광고 자동 동의 없음. */
(() => {
 'use strict';
 if(window.GreenHome60)return;
 const url=new URL(location.href),params=url.searchParams;
 const live=['https://kcc-life.com','https://www.kcc-life.com'].includes(url.origin)
  && /^\/green60b(?:\/index\.html|\/)?$/.test(url.pathname)
  && !params.getAll('preview').includes('1');
 if(!live){window.GreenHome60=Object.freeze({live:false,preview:true});return}
 const key=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
 const field=(k,re=/^[a-z0-9_-]{1,64}$/i)=>{
  const raw=(params.get(k)||'').trim();
  return params.getAll(k).length===1&&re.test(raw)&&!(/01[016789][ -]?\d{3,4}[ -]?\d{4}/.test(raw))?raw:'';
 };
 const ch=field('ch')||field('link');
 const source={ch,partner:field('partner',/^[\p{L}\p{N} .()_+|-]{1,70}$/u),
  utm_source:field('utm_source'),utm_medium:field('utm_medium'),
  utm_campaign:field('utm_campaign'),utm_content:field('utm_content')};
 // Keep landingLinks authoritative. The keys below are fallbacks only for the known campaign.
 const mapping=new Map([
 ['ig01_monthly','vxx25'],['ig02_plan24','vhxfk'],['ig03_split60','uf7w9'],
 ['ig04_winter','j4qkg'],['ig05_measure','smbca'],['ig06_split60_budget','atpg6'],
 ['ig07_split60_draft','kb4n2'],['ig08_split60_move','pfwzz'],['ig09_plan34','6ewbg']
 ]);
 const ig=source.utm_source==='instagram'&&source.utm_medium==='paid_social'&&source.utm_campaign==='greenhome60';
 if(!source.ch&&ig)source.ch=mapping.get(source.utm_content)||'';
 const matched=[...mapping].find(x=>x[1]===source.ch);
 if(matched)Object.assign(source,{utm_source:'instagram',utm_medium:'paid_social',utm_campaign:'greenhome60',utm_content:matched[0]});
 const valid=r=>r?.success===true&&r.persisted===true&&Number.isSafeInteger(r.receiptId)&&r.receiptId>0&&r.programType==='greenhome'&&typeof r.alreadySubmitted==='boolean';
 async function post(path,body,ttl,extra={}){
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),ttl);
  try{
   const r=await fetch(path,{method:'POST',mode:'same-origin',credentials:'omit',referrerPolicy:'no-referrer',
    cache:'no-store',redirect:'error',signal:ctrl.signal,headers:{'Content-Type':'application/json',...extra},body:JSON.stringify(body)});
   if(r.status===409)return {conflict:true};
   return r.ok?await r.json():null;
  }catch{return null}finally{clearTimeout(timer)}
 }
 async function submit(v,requestId){
  if(v?.privacyAgreed!==true||!/^[0-9a-f]{32}$/.test(requestId))return null;
  const {name,phone,region,size,purpose}=v;
  const r=await post('/api/landing/submit',{...source,name,phone,region,size,purpose,privacyAgreed:true,requestId,
   programType:'greenhome',product:'창호',consentVersion:'gh60-20261213-v1',
   scope:'[그린홈 60] '+(purpose==='measure'?'무료 방문 실측 상담':'월 납입금 및 할인 상담')},20000);
  return r?.conflict?{conflict:true}:valid(r)?r:null;
 }
 let sent=false;
 function pageView(){
  if(sent||document.visibilityState!=='visible'||document.prerendering)return;
  sent=true;
  const device=innerWidth<=760||/Android|iPhone|iPad|Mobile|Tablet/i.test(navigator.userAgent)?'모바일':'PC';
  const channel=['instagram','facebook','daangn','google'].includes(source.utm_source)?source.utm_source:'';
  const paid=['ch','link','utm_medium','utm_content','utm_source','gclid','fbclid'].some(k=>params.has(k));
  // Only registered short codes are accepted by the server. Do not include raw query values in a tracking log.
  const evt={event_type:'page_view',product_name:'KCC 홈씨씨 그린홈 60(B)',device,
   ch:source.ch||channel||(paid?'소재 미확인':'기본 랜딩(직접유입)'),
   utm_source:channel,utm_medium:['paid_social','cpc','social'].includes(source.utm_medium)?source.utm_medium:'',
   utm_campaign:matched||ig?'greenhome60':'',utm_content:matched?matched[0]:''};
  void post('/api/landing/event',evt,8000,{'X-Page-View-Id':key()});
 }
 const ads=window.gh60Measurement;
 const enabled=Boolean(ads&&typeof ads.notice==='string'&&ads.notice.trim()&&['grant','revoke','lead'].every(k=>typeof ads[k]==='function'));
 let allowed=false;
 const $=id=>document.getElementById(id);
 const counted=new Set();
 function invoke(fn,data){try{Promise.resolve(ads[fn](data)).catch(()=>{})}catch{}}
 function syncChoice(){if(enabled&&$('observe'))$('observe').checked=allowed}
 function choice(flag){
  if(!enabled||flag===allowed)return;
  allowed=flag;syncChoice();
  invoke(flag?'grant':'revoke',{programType:'greenhome'});
 }
 function conversion(r){
  if(!allowed||!enabled||!valid(r)||r.alreadySubmitted||counted.has(r.receiptId))return;
  counted.add(r.receiptId);
  invoke('lead',{eventId:'gh60-lead-'+key(),programType:'greenhome'});
 }
 window.GreenHome60=Object.freeze({key,submit,conversion,live,syncChoice});
 document.addEventListener('visibilitychange',pageView);
 document.addEventListener('prerenderingchange',pageView);
 pageView();
 if(enabled){
  const modal=$('measureInfo');
  $('adNotice').textContent=ads.notice;
  $('settings').hidden=false;const adOpt=document.querySelector('.ad-option');if(adOpt)adOpt.hidden=false;
  const openMeasureInfo=()=>modal.showModal();
  $('settings').onclick=openMeasureInfo;
  const measureInfoBtn=document.querySelector('[data-measure-info]');
  if(measureInfoBtn)measureInfoBtn.onclick=openMeasureInfo;
  $('allow').onclick=()=>{choice(true);modal.close()};
  $('decline').onclick=()=>{choice(false);modal.close()};
  if($('observe'))$('observe').onchange=e=>choice(e.currentTarget.checked);
  // New visits start with no advertising permission. Never convert old preferences into permission by default.
  window.addEventListener('pageshow',syncChoice);syncChoice();
 }
})();
