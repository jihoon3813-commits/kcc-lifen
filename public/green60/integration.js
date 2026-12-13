/* GreenHome 60 — same-origin CRM. No credentials or CRM payloads in trackers. */
(() => {
  'use strict';
  const pixel='998877906026729', container='GTM-5HV665KM';
  const url=new URL(location.href), params=url.searchParams;
  const live=['https://www.kcc-life.com','https://kcc-life.com'].includes(url.origin) &&
    /^\/green60(?:\/index\.html|\/)?$/.test(url.pathname) && !params.getAll('preview').includes('1');
  const id=k=>document.getElementById(k);
  const key=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
  const read=(k,local=false)=>{try{return (local?localStorage:sessionStorage).getItem(k)}catch{return null}};
  const write=(k,value,local=false)=>{try{(local?localStorage:sessionStorage).setItem(k,value)}catch{}};
  const tag=s=>{
    s=String(s||'').trim().slice(0,100);
    return /^[\p{L}\p{N}_ .()\-+|]{1,100}$/u.test(s) && !/01[016789][ -]?\d{3,4}[ -]?\d{4}/.test(s)?s:'';
  };
  const incoming=['ch','partner','utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
  const attrKey='gh60.source.v1';
  function attribution(){
    if(!live) return {};
    const explicit=[...incoming,'link','fbclid','gclid'].some(k=>params.has(k));
    let cached={};
    if(!explicit)try{cached=JSON.parse(read(attrKey))||{}}catch{}
    const tags={};
    for(const name of incoming){
      const raw=explicit?(params.get(name)||(name==='ch'?params.get('link'):'')):cached[name];
      tags[name]=tag(raw);
    }
    if(explicit) write(attrKey,JSON.stringify(tags));
    return tags;
  }
  const source=attribution();
  const landing='greenhome';
  const choices='gh60.metrics.v1';
  const metrics=id('metrics'), settings=id('settings');
  const counted=new Set();
  let activated=false;
  let consent=live&&read(choices,true)==='allow';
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
  window.GreenHome60=Object.freeze({key,submit,conversion,live});
  if(!live)return;
  const device=innerWidth<=760||/Android|iPhone|iPad|Mobile|Tablet/i.test(navigator.userAgent)?'모바일':'PC';
  const {ch,partner,utm_source,utm_medium,utm_campaign}=source;
  void post('/api/landing/event',{event_type:'page_view',product_name:'그린홈 60',device,
    ch:ch||utm_source||'기본 랜딩(직접유입)',partner,utm_source,utm_medium,utm_campaign:utm_campaign||(!ch?'greenhome60':'')},8000);
  settings.hidden=false;
  settings.onclick=()=>{metrics.hidden=false;id('decline').focus()};
  id('allow').onclick=()=>{
    write(choices,'allow',true);metrics.hidden=true;consent=true;
    if(activated) {
      try{window.fbq('consent','grant')}catch{}
      try{signalGoogle('granted')}catch{}
    }else boot();
  };
  function signalGoogle(value){
    function gtag(){window.dataLayer.push(arguments)}
    gtag('consent','update',{ad_storage:value,analytics_storage:value,ad_user_data:value,ad_personalization:'denied'});
  }
  id('decline').onclick=()=>{
    consent=false;write(choices,'deny',true);metrics.hidden=true;
    if(activated) {
      try{window.fbq('consent','revoke')}catch{}
      try{signalGoogle('denied')}catch{}
    }
  };
  if(consent) boot();
  else if(read(choices,true)!=='deny')metrics.hidden=false;
})();
