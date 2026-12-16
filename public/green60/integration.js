/* GreenHome 60 — same-origin CRM. No credentials or CRM payloads in trackers. */
(() => {
  'use strict';
  const pixel='998877906026729', container='GTM-5HV665KM';
  const url=new URL(location.href), params=url.searchParams;
  const isAutomated=/bot|crawl|spider|slurp|headless|lighthouse|prerender/i.test(navigator.userAgent||'')||Boolean(navigator.webdriver);
  const live=['https://www.kcc-life.com','https://kcc-life.com'].includes(url.origin) &&
    /^\/green60(?:\/index\.html|\/)?$/.test(url.pathname) && !params.getAll('preview').includes('1') && !isAutomated;
  const id=k=>document.getElementById(k);
  const key=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
  const read=(k,local=false)=>{try{return (local?localStorage:sessionStorage).getItem(k)}catch{return null}};
  const write=(k,value,local=false)=>{try{(local?localStorage:sessionStorage).setItem(k,value)}catch{}};
  const tag=s=>{
    s=String(s||'').trim().slice(0,100);
    return /^[\p{L}\p{N}_ .()\-+|]{1,100}$/u.test(s) && !/01[016789][ -]?\d{3,4}[ -]?\d{4}/.test(s)?s:'';
  };
  const incoming=['ch','partner','utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
  function attribution(){
    if(!live) return {};
    const explicit=[...incoming,'link','fbclid','gclid'].some(k=>params.has(k));
    if(!explicit) return {};
    const tags={};
    for(const name of incoming){
      const raw=params.get(name)||(name==='ch'?params.get('link'):'');
      tags[name]=tag(raw);
    }
    return tags;
  }
  const source=attribution();
  const landing='greenhome';
  const choices='gh60.metrics.v1';
  const CONSENT_TTL_MS=180*24*60*60*1000;
  const settings=id('settings'), metricsDialog=id('metricsInfo'), statusText=id('metricsStatusText');
  const counted=new Set();
  let activated=false, pageViewTriggered=false;

  function readConsent(){
    if(!live) return false;
    const raw=read(choices,true);
    if(!raw) return false;
    if(raw==='allow') return true;
    if(raw==='deny') return false;
    try{
      const parsed=JSON.parse(raw);
      if(parsed && parsed.scope==='gh60-metrics-v1' && typeof parsed.ts==='number' && (Date.now()-parsed.ts)<CONSENT_TTL_MS){
        return parsed.status==='allow';
      }
    }catch{}
    return false;
  }
  function saveConsent(allowed){
    write(choices,JSON.stringify({status:allowed?'allow':'deny',scope:'gh60-metrics-v1',ts:Date.now()}),true);
  }
  let consent=readConsent();

  function appendScript(src){
    const script=document.createElement('script');
    script.async=true;
    script.src=src;
    document.head.appendChild(script);
  }
  function boot(){
    if(!live||!consent||activated)return;
    activated=true;
    try{
      if(!window.fbq){
        const q=function(){if(q.callMethod)q.callMethod.apply(q,arguments);else q.queue.push(arguments)};
        q.push=q;q.loaded=true;q.version='2.0';q.queue=[];
        window.fbq=q;window._fbq=window._fbq||q;
        appendScript('https://connect.facebook.net/en_US/fbevents.js');
      }
      window.fbq('set','autoConfig',false,pixel);
      window.fbq('init',pixel);
      window.fbq('trackSingle',pixel,'PageView');
    } catch {}
    try{
      window.dataLayer=window.dataLayer||[];
      if(!window.google_tag_manager?.[container]&&!document.querySelector('script[src*="gtm.js?id='+container+'"]')){
        window.dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
        appendScript('https://www.googletagmanager.com/gtm.js?id='+container);
      }
    } catch {}
  }
  function signalGoogle(value){
    function gtag(){window.dataLayer.push(arguments)}
    gtag('consent','update',{ad_storage:value,analytics_storage:value,ad_user_data:value,ad_personalization:'denied'});
  }
  function syncMetricsUI(){
    document.querySelectorAll('input[name="metricsConsent"]').forEach(cb=>{cb.checked=consent});
    if(statusText){
      statusText.textContent=consent?'현재 상태: 광고 성과 측정 허용됨':'현재 상태: 광고 성과 측정 미동의 (상담 신청 가능)';
    }
  }
  function setConsent(allowed){
    const next=Boolean(allowed);
    saveConsent(next);
    consent=next;
    syncMetricsUI();
    if(!live) return;
    if(next){
      if(activated){
        try{window.fbq('consent','grant')}catch{}
        try{signalGoogle('granted')}catch{}
      }else boot();
    }else if(activated){
      try{window.fbq('consent','revoke')}catch{}
      try{signalGoogle('denied')}catch{}
    }
  }

  const valid=r=>r?.success===true && r.persisted===true && Number.isSafeInteger(r.receiptId) &&
    r.receiptId>0 && r.programType===landing && typeof r.alreadySubmitted==='boolean';
  function conversion(result){
    if(!live||!consent||!valid(result)||result.alreadySubmitted)return;
    const eventID='gh60-lead-'+result.receiptId;
    if(counted.has(eventID)||read(eventID)==='1')return;
    counted.add(eventID);write(eventID,'1');
    // No name, phone, region, size or free text is passed as an event parameter.
    try{window.fbq('trackSingle',pixel,'Lead',{}, {eventID})}catch{}
    const channel=({instagram:'instagram',facebook:'facebook',daangn:'daangn',google:'google'})[source.utm_source?.toLowerCase()];
    try{window.dataLayer.push({event:'consultation_submit_success',landing_type:landing,
      channel:typeof channel==='string'?channel:source.ch?'partner':'direct',event_id:eventID})}catch{}
  }
  async function post(path,body,ttl){
    const ctrl=new AbortController();
    const timer=setTimeout(()=>ctrl.abort(),ttl);
    try{
      const r=await fetch(path,{method:'POST',credentials:'omit',mode:'same-origin',cache:'no-store',
        redirect:'error',referrerPolicy:'no-referrer',signal:ctrl.signal,
        headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
      if(r.status===409)return {conflict:true};
      return r.ok?await r.json():null;
    }catch{return null}finally{clearTimeout(timer)}
  }
  async function submit(v,requestId){
    if(!v.privacyAgreed)return null;
    if(!live)return {preview:true};
    const reply=await post('/api/landing/submit',{...source,...v,requestId,consentVersion:'gh60-20261213-v1',
      programType:landing,product:'창호',scope:'[그린홈 60] '+(v.purpose==='measure'?'무료 방문 실측 상담':'월 납입금 및 할인 상담')},20000);
    if(reply?.conflict)return {conflict:true};
    return valid(reply)?reply:null;
  }
  window.GreenHome60=Object.freeze({
    key,submit,conversion,live,
    getConsent:()=>consent,setConsent,syncMetricsUI
  });

  if(settings && metricsDialog){
    settings.hidden=false;
    settings.onclick=()=>{syncMetricsUI();metricsDialog.showModal()};
  }
  const allowBtn=id('allow'), declineBtn=id('decline');
  if(allowBtn) allowBtn.onclick=()=>{setConsent(true);metricsDialog?.close()};
  if(declineBtn) declineBtn.onclick=()=>{setConsent(false);metricsDialog?.close()};
  syncMetricsUI();

  if(!live)return;
  if(consent) boot();

  const pageViewRequestId=key();
  async function sendPageView(){
    if(pageViewTriggered || document.visibilityState!=='visible' || window.__gh60PageViewSent) return;
    pageViewTriggered=true;
    window.__gh60PageViewSent=true;
    const device=innerWidth<=760||/Android|iPhone|iPad|Mobile|Tablet/i.test(navigator.userAgent)?'모바일':'PC';
    const {ch,partner,utm_source,utm_medium,utm_campaign,utm_content}=source;
    const payload={
      event_type:'page_view',
      product_name:'그린홈 60',
      device,
      requestId:pageViewRequestId,
      ...(ch?{ch}:{}),
      ...(partner?{partner}:{}),
      ...(utm_source?{utm_source}:{}),
      ...(utm_medium?{utm_medium}:{}),
      ...(utm_campaign?{utm_campaign}:{}),
      ...(utm_content?{utm_content}:{})
    };
    const res=await post('/api/landing/event',payload,8000);
    if(!res || !res.success){
      setTimeout(()=>{if(document.visibilityState==='visible') void post('/api/landing/event',payload,8000)},1500);
    }
  }
  if(document.visibilityState==='visible'){
    void sendPageView();
  }else{
    const onVis=()=>{
      if(document.visibilityState==='visible'){
        document.removeEventListener('visibilitychange',onVis);
        void sendPageView();
      }
    };
    document.addEventListener('visibilitychange',onVis);
  }
})();
