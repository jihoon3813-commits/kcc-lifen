(() => {
'use strict';
const el=s=>document.querySelector(s);
const all=s=>[...document.querySelectorAll(s)];
const assets=new URL('assets/',document.currentScript.src);
const menu=el('#menu'),nav=el('#nav'),form=el('#inquiry'),consult=el('#consult'),plan=el('#plan');
const size=el('#size'),tel=form.elements.tel,client=form.elements.client,submit=el('#submit');
const receipt=el('#receipt'),errorBox=el('#error');
const api=window.GreenHome60;
let busy=false,pendingKey='',lastBody='',explicitSize=false;
const plans={
  '24':{price:'111,000',room:'방 3개 · 거실 · 발코니',spec:'발코니 이중창과 단창을 함께 구성한 예시입니다.',size:'20평대'},
  '32':{price:'222,000',room:'방 3개 · 거실 · 앞뒤 발코니',spec:'앞뒤 발코니와 넓은 거실 창을 포함한 예시입니다.',size:'30평대'},
  '40':{price:'333,000',room:'방 4개 · 거실 · 광폭 발코니',spec:'거실 대형 창과 광폭 발코니를 포함한 예시입니다.',size:'40평대'}
};
let current='24';
function selectPlan(id){
  current=id;
  const item=plans[id];
  all('[data-plan]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.plan===id)));
  el('#floor').src=new URL('plan-'+id+'.webp',assets);
  el('#floor').alt=id+'평 아파트 평면도 예시';
  el('#areaName').textContent=id+'평형 · 60개월 분납 예시';
  el('#perMonth').textContent=item.price;
  size.value=item.size;
  explicitSize=true;story();
}
all('[data-plan]').forEach(btn=>btn.onclick=()=>selectPlan(btn.dataset.plan));
size.onchange=()=>{explicitSize=true;story();prepareConversation('quick')};
// The first message follows the ad. Only fixed, known campaign codes pick copy.
const incoming=new URLSearchParams(location.search);
const adCode=incoming.get('ch')||incoming.get('link');
const campaign={
  vxx25:['우리 집 창호,','한 달에 얼마','일까요?','교체할 창에 맞춰 60개월 분납 조건과 선납금을 알아보세요.'],
  vhxfk:['24평형 창호 교체,','월 111,000원',' 예시','방 3개와 거실, 발코니가 있는 집의 60개월 분납 예시입니다.'],
  uf7w9:['창호는 지금,','교체비는 60개월','로','목돈 때문에 미뤄 둔 거실 창, 매달 얼마면 바꿀 수 있을까요?']
};
const ad=Object.hasOwn(campaign,adCode)?adCode:!adCode?({ig01_monthly:'vxx25',ig02_plan24:'vhxfk',ig03_split60:'uf7w9'}[incoming.get('utm_content')]||'uf7w9'):'uf7w9';
const copy=Object.hasOwn(campaign,ad)?campaign[ad]:campaign.uf7w9;
const topics={
 wind:['창을 잠가도 커튼이 흔들려요','바람이 들어오는 자리를 기억해 두세요. 창짝이 맞물리는 곳과 창틀 주변 틈을 실측할 때 함께 확인할 수 있어요.','창틈에서 바람이 들어와요.'],
 cold:['창 옆에 앉으면 찬 기운이 느껴져요','유리 앞에서 유독 추운지, 발코니를 확장한 뒤부터 그랬는지 알려주세요. 창의 방향과 유리 구성을 살펴볼게요.','유리 가까이에서 냉기가 느껴져요.'],
 noise:['창을 닫아도 차 소리가 들려요','도로를 향한 방과 소리가 가장 크게 들리는 시간을 알려주세요. 창짝의 밀폐 상태와 유리 사양을 함께 확인할게요.','차 소리가 집 안까지 들려요.']
};
const ranges={
 lounge:['거실 창부터 알아보고 싶어요','거실이 확장형인지, 발코니가 따로 있는지에 따라 필요한 창이 달라져요. 거실만 교체할 수 있는지부터 확인해 드려요.','거실 창','거실 창만 바꾸면'],
 bed:['안방까지 바꾸면 얼마나 달라질까요?','거실과 안방은 창 크기와 방향이 다를 수 있어요. 거실만 바꿀 때와 안방까지 바꿀 때의 견적을 나눠서 물어보세요.','거실과 안방','거실과 안방 창을 함께 바꾸면'],
 all:['집 전체를 한 번에 바꾸고 싶어요','방마다 창이 몇 개인지 정확히 몰라도 괜찮아요. 발코니와 방 창까지 어디를 포함할지 실측하면서 정할 수 있어요.','집 전체','집 전체 창을 교체하면']
};
let topic='wind',range='lounge',hasRange=false,hasTopic=false;
function paintHeadline(){
 const newPlan=ad==='vhxfk'&&current!=='24';
 el('#heroLine').textContent=newPlan?current+'평형 창호 교체,':copy[0];
 el('#heroKey').textContent=newPlan?'월 '+plans[current].price+'원':copy[1];
 el('#heroEnd').textContent=copy[2];
 el('#heroLead').textContent=newPlan?plans[current].room+' 구성의 60개월 분납 예시입니다.':copy[3];
}
function chosenText(){
 const selected=explicitSize?size.value:'';
 const room=selected&&selected!=='잘 모르겠어요'?selected+' 기준으로 알아보고 있어요. ':'';
 const issue=hasTopic?topics[topic][2]+' ':'';
 const question=hasRange?ranges[range][3]:'창호를 바꾸면';
 return room+issue+question+' 선납금과 월 납입금이 얼마나 될까요?';
}
function story(){
 paintHeadline();
 all('[data-issue]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.issue===topic)));
 all('[data-range]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.range===range)));
 all('[data-sq]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sq===current)));
 el('#symptom').textContent=topics[topic][0];
 el('#check').textContent=topics[topic][1];
 const area=ranges[range];
 el('#rangeHeading').textContent=area[0];
 el('#rangeAdvice').textContent=area[1];
 el('#scopeCTA').textContent=area[2]+' 견적 상담받기';
 const pic=el('#scopeImage');
 if(pic.dataset.active!==current){pic.src=new URL('plan-'+current+'.webp',assets);pic.alt=current+'평형 아파트 구조 예시';pic.dataset.active=current}
 el('#firstQuestion').textContent='“'+chosenText()+'”';
}
all('[data-issue]').forEach(b=>b.onclick=()=>{topic=b.dataset.issue;hasTopic=true;story()});
all('[data-range]').forEach(b=>b.onclick=()=>{range=b.dataset.range;hasRange=true;story()});
all('[data-sq]').forEach(b=>b.onclick=()=>selectPlan(b.dataset.sq));
let fromProject=false;
function prepareConversation(mode){
 if(mode==='scope'){hasRange=true;story()}
 const isMeasure=form.elements.goal.value==='measure';
 el('#formTitle').textContent=isMeasure?'무료 방문 실측 상담':'우리 집에 맞는 월 납입금·할인 상담';
 el('#consult .reason').textContent=isMeasure?'담당자와 통화 후 편한 방문 일정을 정하세요.':'선납금과 월 납입금을 전화로 안내해 드려요.';
 const note=el('#talkNote');
 note.hidden=!(hasRange||hasTopic||fromProject);
 if(fromProject){note.textContent='통화할 때 물어보세요  '+selectedProject().querySelector('.project-advice p').textContent;return}
 note.textContent='통화할 때 물어보세요  “'+chosenText()+'”';
}
all('input[name=goal]').forEach(b=>b.addEventListener('change',()=>prepareConversation('quick')));
story();

function navigation(open){
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');
  nav.classList.toggle('show',open);
}
menu.onclick=()=>navigation(!nav.classList.contains('show'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))navigation(false)});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('show')){navigation(false);menu.focus()}
});
const dock=el('.dock'),card=el('.quote-go'),last=el('.last'),items=all('#nav a');
const sections=items.map(a=>el(a.hash));
let queued=false;
function updatePage(){
  queued=false;
  const covered=all('#scopeCTA,#caseCTA,#steps [data-open]').some(node=>{
   const rect=node.getBoundingClientRect();
   return rect.top < innerHeight && rect.bottom > 70;
  });
  dock.hidden=innerWidth>760||covered||card.getBoundingClientRect().bottom>60||last.getBoundingClientRect().top<innerHeight*.74;
  const active=sections.filter(s=>s.getBoundingClientRect().top<=Math.max(95,innerHeight*.34)).pop();
  items.forEach((a,i)=>a.classList.toggle('current',sections[i]===active));
}
function requestUpdate(){if(!queued){queued=true;requestAnimationFrame(updatePage)}}
addEventListener('scroll',requestUpdate,{passive:true});
addEventListener('resize',requestUpdate);
addEventListener('load',updatePage);
updatePage();
function show(d){
 if(!d.open)d.showModal();
 d.scrollTop=0;
}
all('dialog').forEach(d=>{
 d.addEventListener('click',e=>{
  if((e.target===d||e.target.closest('[data-close],.close'))&&!(d===consult&&busy))d.close();
 });
 d.addEventListener('cancel',e=>{if(d===consult&&busy)e.preventDefault()});
});
all('[data-floor]').forEach(btn=>btn.onclick=()=>{
 const p=plans[current];
 el('#planTitle').textContent=current+'평형 창호 구성 예시';
 el('#rooms').textContent=p.room;
 el('#drawing').src=el('#floor').src;
 el('#drawing').alt=el('#floor').alt;
 el('#modalPrice').textContent='월 '+p.price+'원 · 60개월';
 el('#specification').textContent=p.spec;
 show(plan);
});
function openConsult(mode){
 if(busy)return;
 if(plan.open)plan.close();
 fromProject=mode==='case';
 /* A sample is not the visitor's home size. Use only their explicit selection. */
 if(mode!=='quick')form.elements.goal.value=mode==='measure'?'measure':'cost';
 prepareConversation(mode);
 show(consult);
}
all('[data-open]').forEach(a=>{
 a.setAttribute('aria-haspopup','dialog');
 a.onclick=e=>{e.preventDefault();openConsult(a.dataset.open)};
});
function revealDetail(){
 if(['#discount','#warranty'].includes(location.hash)){
  const q=el(location.hash);q.open=true;
  requestAnimationFrame(()=>q.scrollIntoView({block:'start'}));
 }
}
all('.benefit-row a,.inline-info').filter(a=>['#discount','#warranty'].includes(a.hash)).forEach(a=>a.onclick=()=>{el(a.hash).open=true});
addEventListener('hashchange',revealDetail);
revealDetail();
// Reading a case must never change the visitor's selected size, price, or attribution.
const caseButtons=all('[data-field]');
const projects=all('.project-pane');
const selectedProject=()=>projects.find(p=>!p.hidden);
function pickProject(id){
 caseButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.field===id)));
 projects.forEach(p=>p.hidden=p.id!=='field-'+id);
 requestUpdate();
}
caseButtons.forEach(b=>b.onclick=()=>pickProject(b.dataset.field));
if(ad==='vhxfk')pickProject('25');
const photoViewer=el('#fieldPhoto');
if(photoViewer){
 const momentButtons=all('[data-moment]');
 const fullPhoto=el('#fullPhoto');
 function openPhoto(key){
  const scene=selectedProject();
  const image=scene.querySelector('[data-zoom="'+key+'"] img');
  fullPhoto.src=image.src;
  fullPhoto.alt=image.alt;
  el('#fieldName').textContent=scene.dataset.place;
  el('#photoExplain').textContent=image.alt;
  momentButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.moment===key)));
 }
 all('[data-zoom]').forEach(b=>b.onclick=()=>{openPhoto(b.dataset.zoom);show(photoViewer)});
 momentButtons.forEach(b=>b.onclick=()=>openPhoto(b.dataset.moment));
 photoViewer.addEventListener('keydown',e=>{
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
  e.preventDefault();
  openPhoto(e.key==='ArrowRight'?'after':'before');
 });
}
const stages=all('[data-photo]');
stages.forEach(b=>b.onclick=()=>{
 stages.forEach(item=>{
  item.setAttribute('aria-expanded',String(b===item));
  document.getElementById(item.getAttribute('aria-controls')).hidden=item!==b;
 });
 el('#stageImage').src=new URL(b.dataset.photo+'.webp',assets);
 el('#stageImage').alt=b.dataset.alt;
});
all('[data-privacy]').forEach(b=>b.onclick=()=>show(el('#privacyInfo')));
tel.oninput=()=>{
 tel.setCustomValidity('');
 let n=tel.value.replace(/\D/g,'').slice(0,11);
 const mid=n.startsWith('010')||n.length===11?7:6;
 tel.value=[n.slice(0,3),n.slice(3,mid),n.slice(mid)].filter(Boolean).join('-');
};
client.oninput=()=>client.setCustomValidity('');
function setBusy(flag){
 busy=flag;
 form.setAttribute('aria-busy',String(flag));
 all('#inquiry input,#inquiry select,#inquiry button,#consult .close').forEach(x=>x.disabled=flag);
}
function complete(result){
 const old=result.alreadySubmitted;
 el('#inputView').hidden=true;
 el('#receiptHeading').textContent=old?'이미 접수된 상담입니다.':'무료 상담 신청이 접수되었습니다.';
 el('#number').textContent='접수번호  '+result.receiptId;
 el('#receiptText').textContent=old?'기존 접수번호를 확인해 주세요. 추가 요청은 전화로 문의하실 수 있습니다.':'담당자가 순차적으로 연락드립니다. 교체할 창의 위치와 개수를 알려주시면 견적 상담이 더 수월해요.';
 pendingKey=lastBody='';
 form.reset();
 receipt.hidden=false;
 consult.setAttribute('aria-labelledby','receiptHeading');
 receipt.focus({preventScroll:true});consult.scrollTop=0;
}
consult.addEventListener('close',()=>{
 if(receipt.hidden)return;
 receipt.hidden=true;
 el('#inputView').hidden=false;
 consult.setAttribute('aria-labelledby','formTitle');
 explicitSize=false;hasRange=hasTopic=false;topic='wind';range='lounge';story();
 if(api?.syncChoice)api.syncChoice();
 submit.textContent='무료 상담 신청하기';
});
function confirmed(r){
 return r?.success===true&&r.persisted===true&&Number.isSafeInteger(r.receiptId)&&r.receiptId>0&&r.programType==='greenhome'&&typeof r.alreadySubmitted==='boolean';
}
form.addEventListener('submit',async e=>{
 e.preventDefault();
 if(!api||busy||!receipt.hidden)return;
 const name=client.value.trim();
 client.setCustomValidity(/^[\p{L} .·'-]{2,35}$/u.test(name)&&/\p{L}/u.test(name)?'':'성함을 두 글자 이상 입력해 주세요.');
 tel.setCustomValidity(/^(?:010-\d{4}|01[16789]-\d{3,4})-\d{4}$/.test(tel.value)?'':'휴대전화 번호를 확인해 주세요.');
 if(!form.reportValidity())return;
 const values={name,phone:tel.value,region:form.elements.region.value,size:size.value,purpose:form.elements.goal.value,privacyAgreed:form.elements.privacy.checked};
 if(!values.privacyAgreed)return;
 if(!api.live)return;
 const signature=JSON.stringify(values);
 if(lastBody!==signature||!pendingKey){pendingKey=api.key();lastBody=signature}
 setBusy(true);submit.textContent='접수 확인 중…';errorBox.hidden=true;
 let result;
 try{result=await api.submit(values,pendingKey)}catch{result=null}finally{setBusy(false)}
 if(!confirmed(result)){
  errorBox.textContent=result?.conflict?'최근 같은 번호로 다른 상담이 접수되었습니다. 1588-0883으로 문의해 주세요.':'저장 여부를 확인하지 못했습니다. 입력 내용은 그대로 두었습니다. 다시 시도해 주세요.';
  errorBox.hidden=false;submit.textContent='다시 시도하기';errorBox.scrollIntoView({block:'nearest'});return;
 }
 if(!result.alreadySubmitted){try{api.conversion(result)}catch{}}
 complete(result);
});
if(api?.live){submit.disabled=false}
else{
 el('#previewNotice').hidden=false;
 el('#previewNotice').textContent=api?.preview?'미리보기에서는 실제 접수와 광고 측정이 중지됩니다.':'접수 기능을 불러오지 못했습니다. 전화 1588-0883으로 문의해 주세요.';
 submit.textContent=api?.preview?'미리보기 · 접수 비활성':'접수 연결 확인 필요';
}
})();
