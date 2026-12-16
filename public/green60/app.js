'use strict';
const imageBase = new URL('assets/',document.currentScript.src).href;
const el = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const menu=el('#menu'), nav=el('#nav');
function toggleNav(expanded) {
  menu.setAttribute('aria-expanded', String(expanded));
  menu.setAttribute('aria-label',expanded ? '메뉴 닫기':'메뉴 열기');
  nav.classList.toggle('show', expanded);
}
menu.onclick = () => toggleNav(!nav.classList.contains('show'));
document.addEventListener('click',e=>{if (!menu.contains(e.target)) toggleNav(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('show')) {toggleNav(false);menu.focus()}
});
const plans = {
 '24':{price:'111,000',room:'방 3개 · 거실 · 발코니',spec:'발코니 이중창과 단창을 함께 구성한 예시입니다.',size:'20평대'},
 '32':{price:'222,000',room:'방 3개 · 거실 · 앞뒤 발코니',spec:'앞뒤 발코니와 넓은 거실 창을 포함한 예시입니다.',size:'30평대'},
 '40':{price:'333,000',room:'방 4개 · 거실 · 광폭 발코니',spec:'거실 대형 창과 광폭 발코니를 포함한 예시입니다.',size:'40평대'}
};
let current='24';
const size=el('#size'), form=el('#inquiry');
const consultModal=el('#consultModal'), modalForm=el('#modalInquiry'), modalReceipt=el('#modalReceipt');
const modalSize=modalForm?.elements?.size;
function selectPlan(id){
  current=id;
  const item=plans[id];
  all('[data-plan]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.plan===id)));
  el('#floor').src=imageBase+'plan-'+id+'.webp';
  el('#floor').alt=id+'평형 아파트 평면 예시';
  el('#areaName').textContent=id+'평형 아파트 예시';
  el('#roomName').textContent=item.room;
  el('#perMonth').textContent=item.price;
  el('#spec').textContent=item.spec;
}
all('[data-plan]').forEach(b=>b.onclick=()=>selectPlan(b.dataset.plan));
function openConsultModal(opts={}){
  if(!consultModal || !modalForm) return;
  if(modalForm.hidden && modalReceipt){
    modalReceipt.hidden=true;
    modalForm.hidden=false;
  }
  if(opts.size && modalSize) modalSize.value=opts.size;
  if(opts.goal){
    const r=modalForm.querySelector(`input[name="goal"][value="${opts.goal}"]`);
    if(r) r.checked=true;
  }
  if(!consultModal.open) consultModal.showModal();
}
if(consultModal){
  consultModal.addEventListener('click',e=>{
    if(e.target===consultModal || e.target.closest('.close')) consultModal.close();
  });
}
all('a[href="#contact"]').forEach(a=>{
  if(a.closest('#contact')) return;
  a.addEventListener('click',e=>{
    e.preventDefault();
    if(a.id==='priceCTA'){
      if(!form.hidden){
        size.value=plans[current].size;
        form.querySelector('input[name=goal]').checked=true;
      }
      openConsultModal({size:plans[current].size, goal:'cost'});
      return;
    }
    if(a.hasAttribute('data-measure')){
      if(!form.hidden) el('#measure').checked=true;
      openConsultModal({goal:'measure'});
      return;
    }
    openConsultModal();
  });
});
const wipe=el('#visual input');
function compare(){
  el('#visual').style.setProperty('--split',wipe.value+'%');
  wipe.setAttribute('aria-valuetext','교체 전 '+wipe.value+'%, 교체 후 '+(100-Number(wipe.value))+'%');
}
wipe.addEventListener('input',compare);
const steps=all('[data-photo]');
steps.forEach(b=>b.onclick=()=>{
  steps.forEach(item=>{
    item.setAttribute('aria-expanded',String(b===item));
    document.getElementById(item.getAttribute('aria-controls')).hidden=item!==b;
  });
  el('#stageImage').src=imageBase+b.dataset.photo+'.webp';
  el('#stageImage').alt=b.dataset.alt;
});
const revealWarranty=()=>{if(location.hash==='#warranty')el('#warranty').open=true};
window.addEventListener('hashchange',revealWarranty);
el('[href="#warranty"]').addEventListener('click',()=>el('#warranty').open=true);
revealWarranty();
const cta=el('.hero-cta'),contact=el('#contact'),mobile=el('.dock');
function isFormTyping(){
  if(consultModal?.open) return true;
  const active=document.activeElement;
  return Boolean(active && active.matches && active.matches('input,select,textarea'));
}
function setDock(){
  const planAction=el('#priceCTA').getBoundingClientRect();
  const planInView=planAction.top>64 && planAction.bottom<=innerHeight-4;
  const show=innerWidth<=760 && !isFormTyping() && !planInView && cta.getBoundingClientRect().bottom<55 && contact.getBoundingClientRect().top>innerHeight*.70;
  if (show===mobile.hidden) mobile.hidden=!show;
}
addEventListener('scroll',setDock,{passive:true});
addEventListener('resize',setDock);
document.addEventListener('focusin',setDock);
document.addEventListener('focusout',()=>setTimeout(setDock,50));
setDock();
const pageSections=all('main>section'), menuItems=all('#nav a');
let previous;
function markSection(){
  const target=pageSections.filter(s=>s.getBoundingClientRect().top<=Math.max(95,innerHeight*.30)).pop();
  if (target===previous) return;
  previous=target;
  for(const a of menuItems) a.classList.toggle('current',a.hash==='#'+(target?.id==='steps'?'work':target?.id));
}
window.addEventListener('scroll',markSection,{passive:true});
window.addEventListener('resize',markSection);
markSection();
const privacy=el('#privacyInfo'), metricsInfo=el('#metricsInfo');
all('[data-privacy]').forEach(b=>b.onclick=()=>privacy.showModal());
privacy.addEventListener('click',e=>{if(e.target===privacy||e.target.closest('.close,[data-close]')) privacy.close()});
if(metricsInfo){
  all('[data-metrics-info]').forEach(b=>b.onclick=()=>{api?.syncMetricsUI?.();metricsInfo.showModal()});
  metricsInfo.addEventListener('click',e=>{if(e.target===metricsInfo||e.target.closest('.close,[data-close]')) metricsInfo.close()});
}
const api=window.GreenHome60;
let busy=false;
function setupConsultForm({formEl, receiptEl, previewEl, submitEl, errorEl, headingEl, numberEl, textEl, isModal=false}){
  if(!formEl || !receiptEl) return;
  const tel=formEl.elements.tel, client=formEl.elements.client, sizeEl=formEl.elements.size;
  const fields=[...formEl.querySelectorAll('input,select,button')];
  let formBusy=false, pendingKey='', lastBody='';
  function fixPhone(){
    tel.setCustomValidity('');
    const n=tel.value.replace(/\D/g,'').slice(0,11);
    const mid=n.startsWith('010') || n.length===11 ? 7:6;
    tel.value=[n.slice(0,3),n.slice(3,mid),n.slice(mid)].filter(Boolean).join('-');
  }
  tel.addEventListener('input',fixPhone);
  client.oninput=()=>client.setCustomValidity('');
  function statusError(text){
    errorEl.textContent=text;errorEl.hidden=false;
    submitEl.textContent='다시 시도하기';
    errorEl.scrollIntoView({block:'nearest'});
  }
  function complete(reply){
    formEl.hidden=true;
    const preview=reply.preview;
    const old=reply.alreadySubmitted;
    headingEl.textContent=preview?'상담 신청 미리보기':old?'이미 접수된 상담입니다.':'상담 신청이 접수되었습니다.';
    numberEl.textContent=preview?'체험용 화면 · 실제 접수 없음':'접수번호  '+reply.receiptId;
    textEl.textContent=preview?'미리보기에서는 고객 정보가 전송되지 않습니다.':old?'최근 같은 번호로 접수된 상담이 있어 기존 접수번호를 안내합니다. 추가 요청은 전화로 알려주세요.':'담당자가 확인 후 순차적으로 연락드립니다. 상담 신청만으로 계약이 체결되지 않습니다.';
    if(preview){
      const c=receiptEl.querySelector('a');c.textContent='다시 체험하기';
      c.href='#contact';c.onclick=()=>{location.reload();return false};
    }
    pendingKey=lastBody='';
    formEl.reset();
    api?.syncMetricsUI?.();
    receiptEl.hidden=false;
    receiptEl.focus({preventScroll:true});
    if(!isModal) receiptEl.scrollIntoView({block:'center'});
  }
  if(api){
    if(previewEl) previewEl.hidden=api.live;
    submitEl.disabled=false;
    submitEl.textContent=api.live?'무료 상담 신청하기':'신청 화면 체험하기';
    const metricsCb=formEl.elements.metricsConsent;
    if(metricsCb){
      metricsCb.checked=Boolean(api.getConsent?.());
      metricsCb.addEventListener('change',()=>api.setConsent?.(metricsCb.checked));
    }
    formEl.addEventListener('submit',async e=>{
      e.preventDefault();
      if(formBusy || formEl.hidden)return;
      const name=client.value.trim();
      client.setCustomValidity(/^[\p{L} .·'-]{2,35}$/u.test(name)&&/\p{L}/u.test(name)?'':'성함을 두 글자 이상 입력해 주세요.');
      tel.setCustomValidity(/^(?:010-\d{4}|01[16789]-\d{3,4})-\d{4}$/.test(tel.value)?'':'휴대전화 번호를 확인해 주세요.');
      if(!formEl.reportValidity()) return;
      const data=new FormData(formEl);
      const values={name,phone:tel.value,region:data.get('region'),size:sizeEl.value,
        purpose:data.get('goal'), privacyAgreed:formEl.elements.privacy.checked};
      const body=JSON.stringify(values);
      if(lastBody!==body||!pendingKey){
        pendingKey=api.key();
        lastBody=body; // Only retained in the current document, never browser storage.
      }
      formBusy=true; busy=true;
      formEl.setAttribute('aria-busy','true');
      fields.forEach(x=>x.disabled=true);
      submitEl.textContent='접수 확인 중…';
      errorEl.hidden=true;
      let result;
      try{result=await api.submit(values,pendingKey)} catch { result=null }
      formBusy=false; busy=false;
      formEl.removeAttribute('aria-busy');
      fields.forEach(x=>x.disabled=false);
      if(!result || result.conflict) {
        statusError(result?.conflict?'최근 같은 번호로 다른 상담이 접수되었습니다. 새 신청은 저장하지 않았습니다. 1588-0883으로 문의해 주세요.':
          '접수 여부를 확인하지 못했습니다. 입력 내용은 유지됩니다. 잠시 후 다시 시도해 주세요.');
        return;
      }
      complete(result);
      try{api.conversion(result)}catch{/* Tracking must never alter the saved receipt. */}
    });
  } else {
    const helpEl=formEl.querySelector('.help');
    if(helpEl) helpEl.textContent='온라인 접수 기능을 불러오지 못했습니다. 새로고침하거나 1588-0883으로 문의해 주세요.';
  }
}
setupConsultForm({
  formEl:form,
  receiptEl:el('#receipt'),
  previewEl:el('#previewNotice'),
  submitEl:el('#submit'),
  errorEl:el('#error'),
  headingEl:el('#receiptHeading'),
  numberEl:el('#number'),
  textEl:el('#receiptText')
});
setupConsultForm({
  formEl:modalForm,
  receiptEl:modalReceipt,
  previewEl:modalForm?.querySelector('.modal-preview-note'),
  submitEl:modalForm?.querySelector('.modal-submit'),
  errorEl:modalForm?.querySelector('.modal-error'),
  headingEl:modalReceipt?.querySelector('.modal-receipt-heading'),
  numberEl:modalReceipt?.querySelector('.modal-receipt-number'),
  textEl:modalReceipt?.querySelector('.modal-receipt-text'),
  isModal:true
});
