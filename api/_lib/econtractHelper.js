export const ECONTRACT_TEMPLATES_KEY = "econtract_templates";
export const ECONTRACT_DOCS_KEY = "econtract_docs";
export const MOBILE_PROGRESS_STATE_KEY = "mobile_progress_state_v1";

export const COMPANY_INFO = {
  name: "주식회사 라이프앤조이",
  bizNo: "388-86-02921",
  corpNo: "135711-0210452",
  ceo: "김지훈",
  address: "경기도 하남시 덕풍동로 111-21, 10층 1001-1107호(덕풍동, 덕풍동 744 케이앤몰)",
  phone: "1588-0883",
  bankName: "KB국민은행",
  bankAccount: "421701-04-286350",
  bankHolder: "주식회사 라이프앤조이",
  ftcLogoUrl: "/assets/econtract/ftc-logo.png",
  kccLogoUrl: "/assets/econtract/kcc-homecc-logo.png",
  sealUrl: "/assets/econtract/lifenjoy-seal.png",
  bizLicenseUrl: "/assets/econtract/biz-license.jpg",
  bankCertUrl: "/assets/econtract/bank-account.png",
};

export function buildPaymentDetailsHtml(vars = {}) {
  const cType = String(vars.contractType || "lump_sum");
  const totalTxt = formatWon(vars.totalAmount);
  const depTxt = formatWon(vars.depositAmount);
  const balTxt = formatWon(vars.balanceAmount);
  const upfrontTxt = formatWon(vars.rentalUpfront ?? vars.depositAmount ?? 0);
  const monthlyTxt = formatWon(vars.rentalMonthly ?? 0);
  const monthsTxt = `${Number(vars.rentalMonths || 60)}개월`;
  const extraNotice = String(vars.extraNotice || "").trim();

  let typeLines = "";
  if (cType === "rental") {
    typeLines = `
      <div class="ftc-pay-line">- 계약 방식 : <b>렌탈 계약</b></div>
      <div class="ftc-pay-line">- 선납금 : <b>${escHtml(upfrontTxt)}</b></div>
      <div class="ftc-pay-line">- 월 렌탈료 : <b>${escHtml(monthlyTxt)}</b></div>
      <div class="ftc-pay-line">- 렌탈기간 : <b>${escHtml(monthsTxt)}</b></div>`;
  } else if (cType === "green") {
    typeLines = `
      <div class="ftc-pay-line">- 계약 방식 : <b>그린리모델링 (정부 이자지원 사업)</b></div>
      <div class="ftc-pay-line">- 공사 비용은 금융사로부터 (주)라이프앤조이가 수령함 (공사 완료 증빙 후)</div>
      <div class="ftc-pay-line">- 고객은 금융사에 매달 공사 할부금 상환</div>
      <div class="ftc-pay-line">- <b>계약 시 고객이 납부할 금액은 없음.</b></div>`;
  } else {
    typeLines = `
      <div class="ftc-pay-line">- 계약 방식 : <b>일시불 계약</b></div>
      <div class="ftc-pay-line">- 지급조건 : 선금 <b>${escHtml(depTxt)}</b> / 잔금 <b>${escHtml(balTxt)}</b></div>`;
  }

  return `<div class="ftc-pay-box">
    <div><b>총 공사금액 : ${escHtml(totalTxt)}</b> (부가가치세 포함)</div>
    ${typeLines}
    <div class="ftc-pay-guide">
      <div class="ftc-pay-guide-title">[안내사항]</div>
      <div>- 납부계좌번호 : <b>(KB국민) 421701-04-286350 / (주)라이프앤조이</b></div>
      ${extraNotice ? `<div>- ${escHtml(extraNotice).replace(/\r?\n/g, "<br>- ")}</div>` : ""}
      <div style="text-align:right;font-style:italic;margin-top:4px">*현금영수증 발행 가능합니다.</div>
    </div>
  </div>`;
}

export const FTC_STANDARD_CONTRACT_BODY = `<div class="ftc-mobile-header">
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
<ol>
  <li>시공장소 및 공사일정</li>
  <li>공사비(계약금, 중도금, 잔금) 및 지급방법</li>
  <li>공사의 범위 및 공사의 내역</li>
  <li>연체료 및 지체보상금</li>
  <li>계약보증 및 해제, 위약금</li>
  <li>공사의 변경, 양도양수, 하자보수</li>
</ol>

<h4>제3조(계약내용)</h4>
<ul>
  <li>① <b>시공 장소:</b> {{시공주소}}</li>
  <li>② <b>공사일정:</b> 착공일 / 완료일 — <b>{{시공예정일}}</b><br><small>※ 단, 아파트 입주예정일 지연 등 부득이한 사정이 발생한 경우 "소비자"와 "시공업자"는 합의하여 공사 완공일자를 조정할 수 있다.</small></li>
  <li>③ {{계약방식상세}}</li>
  <li>④ "시공업자"는 제3조 제3항의 공사금액을 원자재 가격 상승 등을 이유로 인상할 수 없다.</li>
  <li>⑤ 공사의 범위 및 공사의 내역: "시공업자"는 "소비자"가 쉽게 이해할 수 있도록 소비자에게 공사의 범위와 물량, 시공자재의 제품, 규격 등을 기재한 별도의 내역서(모바일 최종견적서)를 제출하여야 한다.</li>
  <li>⑥ 창호 공사의 경우에는 시공자재의 제품명(제조사), 제품색상, 유리두께, 유리색상 등을 구체적으로 기재한다.</li>
</ul>

<h4>제4조("시공업자"의 의무)</h4>
<p>① "시공업자"는 제3조의 계약내용을 준수하여 공사를 완료하여야 한다.<br>
② "시공업자"는 공사완료 후 당초 설계서에 의한 공사내용이 계약내용과 이상이 없음을 "소비자"에게 확인시켜야 한다.<br>
③ "시공업자"는 제10조 규정에 따라 하자보수의 책임을 진다.</p>

<h4>제5조("소비자"의 의무)</h4>
<p>① "소비자"는 제3조 제3항의 공사금액을 정해진 기일에 "시공업자"에게 지급하여야 한다.<br>
② "소비자"는 공사금액을 지급함에 있어 하자가 발견되었을 경우 "소비자"는 하자의 보수나 하자보수에 갈음하는 금액을 "시공업자"에게 청구할 수 있으며, 이를 청구한 경우 "소비자"는 "시공업자"가 하자를 보수하거나 하자보수에 갈음하는 금액을 지급할 때까지 그에 상응하는 공사금액의 지급을 거절할 수 있다.</p>

<h4>제6조(지연배상)</h4>
<p>① "소비자"가 공사금액의 지급을 지연한 경우 "소비자"는 연체일로부터 실제 지급일까지 (18)%의 연체이율을 적용한 지연손해금을 "시공업자"에게 지급하여야 한다. 다만, 연체이율은 시중은행 일반자금 대출의 연체이율 범위내에서 정하도록 한다.<br>
② "시공업자"가 계약서에서 정한 공사완료 일자를 준수하지 않을 경우 "시공업자"는 "소비자"가 공사완료 이전까지 지급한 금액에 대하여 공사지연일로부터 최종 공사완공일까지 기간에 전항의 연체이율을 적용한 지연손해금을 "소비자"에게 지급하여야 한다.</p>

<h4>제7조(계약해제 및 위약금)</h4>
<p>① "소비자" 또는 "시공업자"는 다음 각 호의 어느 하나에 해당하는 경우 상대방에게 서면으로 즉시 계약을 해제할 수 있다.<br>
가) "시공업자"의 책임 있는 사유로 공사완료일 내에 공사를 완성할 가능성이 없음이 명백한 경우<br>
나) "소비자" 또는 "시공업자"가 계약조건을 위반하여 그 위반으로 계약의 목적을 달성할 수 없을 경우<br>
② "소비자"는 "시공업자"가 정당한 사유 없이 착공을 지연한 경우 상당한 기간을 정하여 서면으로 계약의 이행을 최고한 후 동 기간 내에 계약이 이행되지 아니한 때 계약을 해제할 수 있다.<br>
③ "소비자" 또는 "시공업자"의 귀책사유로 계약이 해제된 경우 "소비자" 또는 "시공업자"는 다음 각 호의 규정에 의한 위약금을 상대방에게 지급하여야 한다.<br>
가) 계약 또는 계약 후 실측만 한 경우: 총 공사금액의 (5)% (단, 총 공사금액의 10%를 초과할 수 없음)<br>
나) 제작 또는 공사에 착수한 경우: 실 손해액 배상</p>

<h4>제8조(공사변경)</h4>
<p>① "시공업자"는 공사의 설계 및 자재변경 등으로 인하여 계약한 제품의 공급이 불가능할 경우 변경 시공할 내역을 "소비자"에게 통보하고, "소비자"와 협의한 후 동질·동가의 제품으로 시공할 수 있다. 다만, 이를 이유로 제3조 3항의 공사금액을 인상할 수 없다.<br>
② "소비자"의 사정에 의하여 공사내용이 변경되는 경우 "소비자"와 "시공업자"는 협의하여 변경할 수 있고, 공사내용의 변경으로 발생하는 추가비용은 "소비자"가 지급한다.</p>

<h4>제9조(양도양수)</h4>
<p>① "소비자"는 매매 등 계약의 이행에 영향을 미치는 사유가 발생하였을 때에는 "시공업자"에게 서면으로 통지하여야 한다.<br>
② "소비자"의 건축물에 대한 매매 등 소유권 이전이 발생한 경우 "소비자"와 "시공업자"는 본 계약이 소유권을 이전받는 자에게 승계되도록 노력하여야 한다. 다만, 본 계약이 승계되지 아니한 경우 "소비자" 또는 "시공업자"는 계약을 해제할 수 있고 "소비자"는 제7조 제2항에 따른 위약금을 "시공업자"에게 지급하여야 한다.</p>

<h4>제10조(하자보수)</h4>
<p>① "시공업자"는 공사완료 후, 균열, 누수, 파손 등의 하자가 발생하였을 때 다음 각 호에 해당하는 기간(이하 '무상 수리기간')에는 무상 수리를 해주어야 한다. 다만 무상 수리기간 중 "소비자"의 사용상 부주의로 하자가 발생하여 "소비자"가 "시공업자"에게 수리를 청구한 경우, "시공업자"는 수리에 응하되 그 비용은 "소비자"가 부담한다.<br>
가) 실내건축 공사: 공사 종료 후 1년 이내<br>
나) 창호 공사: 공사 종료 후 2년 이내(유리는 1년)<br>
② "시공업자"는 무상 수리기간이 지난 후 발생한 하자 에 대하여 "소비자"가 수리를 요청하는 경우 "소비자"의 비용 부담으로 유상수리 할 수 있다.<br>
③ "시공업자"가 공사에 사용한 제품이 계약서상의 규격에 미달할 경우 "소비자"는 "시공업자"에게 교체시공이나 공사금액 차액 환급 등의 손해배상을 "시공업자"에게 청구할 수 있다.</p>

<h4>제11조(분쟁의 해결)</h4>
<p>이 계약서에서 규정하지 않은 사항과 해석에 관하여는 건설산업기본법, 약관의 규제 등에 관한 법률, 공정거래위원회가 정하는 소비자 보호지침 및 관계법령 또는 상관례에 따른다.</p>

<h4>제12조(관할법원)</h4>
<p>이 계약과 관련된 분쟁에 관한 소송은 민사소송법상의 관할법원에 제기하여야 한다.</p>

<h4>특약사항</h4>
<p>{{특약사항}}</p>

<div class="ftc-notice-box">
  <b>&lt;소비자 유의사항&gt;</b><br>
  공사예정금액이 1,500만원 이상인 경우에는 사업자가 「건설산업기본법」에 따라 전문건설업에 등록한 업체인지 확인(건설업등록증 및 건설업수첩)하는 것이 좋습니다.
</div>

<div class="ftc-parties-box">
  <div class="ftc-party">
    <b>[소비자]</b>
    <div>주 소: {{시공주소}}</div>
    <div>연락처: {{연락처}}</div>
    <div>성 명: {{고객명}} (전자서명)</div>
  </div>
  <div class="ftc-party">
    <b>[시공업자]</b>
    <div>상 호: 주식회사 라이프앤조이 (사업자번호: 388-86-02921)</div>
    <div>주 소: 경기도 하남시 덕풍동로 111-21, 10층 1001-1107호(덕풍동, 덕풍동 744 케이앤몰)</div>
    <div>연락처: 1588-0883</div>
    <div class="ftc-ceo-seal-line">대표자: 김 지 훈 <img src="/assets/econtract/lifenjoy-seal.png" alt="주식회사 라이프앤조이 법인인감" class="ftc-inline-seal"></div>
  </div>
</div>`;

export const DEFAULT_ECONTRACT_TEMPLATES = [
  {
    id: "tpl_kcc_window_std",
    name: "실내건축·창호 공사 표준계약서 (공정위 제10079호)",
    category: "창호",
    version: 2,
    isDefault: true,
    active: true,
    defaultSpecialTerms:
      "1. 시공 일정은 제작 완료 및 현장 여건에 따라 사전 협의 후 확정됩니다.\n2. 기존 창호 철거 및 폐기물 처리는 모바일 최종견적서 포함 내역 기준으로 진행됩니다.",
    body: FTC_STANDARD_CONTRACT_BODY,
    updatedAt: "2026-12-08T00:00:00.000Z",
  },
];

function escHtml(v) {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatWon(n) {
  const num = Number(n || 0);
  if (!Number.isFinite(num)) return "0원";
  return `${Math.round(num).toLocaleString("ko-KR")}원`;
}

export async function loadEcontractTemplates(convexClient, api) {
  try {
    const row = await convexClient.query(api.settings.getSetting, {
      key: ECONTRACT_TEMPLATES_KEY,
    });
    if (row && row.value) {
      const parsed = JSON.parse(row.value);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn("[econtractHelper] loadEcontractTemplates fallback:", err?.message || err);
  }
  return DEFAULT_ECONTRACT_TEMPLATES.map((t) => ({ ...t }));
}

export async function saveEcontractTemplates(convexClient, api, templates) {
  const clean = Array.isArray(templates) && templates.length > 0
    ? templates
    : DEFAULT_ECONTRACT_TEMPLATES.map((t) => ({ ...t }));
  await convexClient.mutation(api.settings.setSetting, {
    key: ECONTRACT_TEMPLATES_KEY,
    value: JSON.stringify(clean),
  });
  return clean;
}

export async function loadEcontractDocs(convexClient, api) {
  try {
    const row = await convexClient.query(api.settings.getSetting, {
      key: ECONTRACT_DOCS_KEY,
    });
    if (row && row.value) {
      const parsed = JSON.parse(row.value);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn("[econtractHelper] loadEcontractDocs fallback:", err?.message || err);
  }
  return {};
}

export async function saveEcontractDocs(convexClient, api, docsMap) {
  const clean = docsMap && typeof docsMap === "object" ? docsMap : {};
  await convexClient.mutation(api.settings.setSetting, {
    key: ECONTRACT_DOCS_KEY,
    value: JSON.stringify(clean),
  });
  return clean;
}

export function renderEcontractHtml(templateBody, vars = {}) {
  const map = {
    고객명: escHtml(vars.customerName || "고객님"),
    연락처: escHtml(vars.customerPhone || "-"),
    시공주소: escHtml(vars.siteAddress || "현장 확인 후 기재"),
    계약번호: escHtml(vars.contractNo || "-"),
    견적번호: escHtml(vars.quoteNo || "-"),
    상품명: escHtml(vars.productName || "KCC 홈씨씨 창호"),
    계약금액: escHtml(formatWon(vars.totalAmount)),
    선금: escHtml(formatWon(vars.depositAmount)),
    잔금: escHtml(formatWon(vars.balanceAmount)),
    계약일자: escHtml(vars.contractDate || "-"),
    시공예정일: escHtml(vars.scheduledDate || "별도 협의"),
    특약사항: vars.specialTerms
      ? escHtml(vars.specialTerms).replace(/\r?\n/g, "<br>")
      : "별도 특약사항 없음",
    파트너명: escHtml(vars.partnerName || "(주)라이프앤조이"),
    계약방식상세: buildPaymentDetailsHtml(vars),
  };

  let html = String(templateBody || "");
  for (const [k, val] of Object.entries(map)) {
    html = html.replace(new RegExp(`\\{\\{\\s*${k}\\s*\\}\\}`, "g"), val);
  }
  return html;
}

function getTodayKstYmd() {
  return new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
}

export function isScheduledDatePassed(scheduledDate) {
  const s = String(scheduledDate || "").trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  return s < getTodayKstYmd();
}

export async function loadMobileProgressMap(convexClient, api) {
  try {
    const row = await convexClient.query(api.settings.getSetting, {
      key: MOBILE_PROGRESS_STATE_KEY,
    });
    if (row && row.value) {
      const parsed = JSON.parse(row.value);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn("[econtractHelper] loadMobileProgressMap fallback:", err?.message || err);
  }
  return {};
}

export async function saveMobileProgressStep(convexClient, api, projectId, stepIndex, existingMap = null) {
  const pid = String(Number(projectId || 0));
  if (!pid || pid === "0" || stepIndex === null || stepIndex === undefined) return;
  const map = existingMap && typeof existingMap === "object" ? { ...existingMap } : await loadMobileProgressMap(convexClient, api);
  if (map[pid] === stepIndex) return;
  map[pid] = stepIndex;
  await convexClient.mutation(api.settings.setSetting, {
    key: MOBILE_PROGRESS_STATE_KEY,
    value: JSON.stringify(map),
  });
}

export function isCancelledProjectStatus(status = "") {
  return String(status || "").includes("취소");
}

export function resolveMatchedMobileStepIndex({
  projectStatus = "",
  contractStatus = "",
  docStatus = "",
  hasDoc = false,
  scheduledDate = "",
}) {
  const pSt = String(projectStatus || "").trim();
  if (isCancelledProjectStatus(pSt)) return null;
  const cSt = String(contractStatus || "").trim().toLowerCase();
  const dSt = String(docStatus || "").trim().toLowerCase();

  const isSigned =
    cSt === "signed" ||
    cSt === "completed" ||
    dSt === "signed" ||
    dSt === "completed" ||
    pSt === "시공예정" ||
    pSt === "계약완료";
  const isCompleted =
    pSt === "시공완료" ||
    cSt === "completed" ||
    dSt === "completed" ||
    (isSigned && isScheduledDatePassed(scheduledDate));

  if (isCompleted) return 5;
  if (isSigned) return 4;
  if (
    (hasDoc && dSt !== "cancelled") ||
    cSt === "pending" ||
    pSt === "전자계약 발송"
  ) {
    return 3;
  }
  if (["최종견적", "최종견적 생성함"].includes(pSt)) return 2;
  if (["실측예정", "실측진행", "실측완료", "실측"].includes(pSt)) return 1;
  if (["가견적", "가견적 생성함", "견적링크 등록", "견적안내"].includes(pSt)) return 0;
  return null;
}

export async function syncMobileProgressFromStatus(convexClient, api, projectId, nextStatus, prevStatus = "") {
  const pid = String(Number(projectId || 0));
  if (!pid || pid === "0") return;
  const nextMatched = resolveMatchedMobileStepIndex({ projectStatus: nextStatus });
  const prevMatched = prevStatus ? resolveMatchedMobileStepIndex({ projectStatus: prevStatus }) : null;
  if (nextMatched !== null) {
    await saveMobileProgressStep(convexClient, api, pid, nextMatched);
  } else if (prevMatched !== null) {
    const map = await loadMobileProgressMap(convexClient, api);
    if (map[pid] === undefined || map[pid] === null) {
      await saveMobileProgressStep(convexClient, api, pid, prevMatched, map);
    }
  }
}

export function buildMobileProgressPayload({ project, quote, contract, doc, persistedStepIndex = null }) {
  const projectStatus = String(project?.status || "").trim();
  const quoteType = String(quote?.quoteType || quote?.quote_type || "가견적").trim();
  const contractStatus = String(contract?.status || "").trim().toLowerCase();
  const docStatus = String(doc?.status || "").trim().toLowerCase();
  const scheduledDate = doc?.scheduledDate || "";

  const matchedStepIndex = resolveMatchedMobileStepIndex({
    projectStatus,
    contractStatus,
    docStatus,
    hasDoc: Boolean(doc),
    scheduledDate,
  });

  const currentStepIndex =
    matchedStepIndex !== null
      ? matchedStepIndex
      : persistedStepIndex !== null && persistedStepIndex !== undefined && Number.isFinite(Number(persistedStepIndex))
      ? Number(persistedStepIndex)
      : quoteType === "최종견적"
      ? 2
      : 0;

  const isCancelled = isCancelledProjectStatus(projectStatus);
  let currentLabel = "가견적";
  let description = "가견적이 발행되었습니다. 방문 실측 일정 조율 후 최종 견적이 확정됩니다.";

  if (isCancelled) {
    currentLabel = "취소";
    description = "해당 견적·계약 진행이 취소되었습니다. 재진행이나 문의가 필요하시면 담당자에게 연락해 주세요.";
  } else if (currentStepIndex === 5) {
    currentLabel = "시공완료";
    description = "창호 시공이 완료되었습니다. KCC홈씨씨 품질보증 기준이 적용됩니다.";
  } else if (currentStepIndex === 4) {
    currentLabel = "시공예정";
    description = scheduledDate
      ? `전자계약 체결이 완료되었습니다. (시공예정일: ${scheduledDate})`
      : "전자계약 체결이 완료되어 맞춤 제작 및 시공 일정이 진행 중입니다.";
  } else if (currentStepIndex === 3) {
    currentLabel = "전자계약 발송";
    description = "시공 전자계약서가 발송되었습니다. 내용 확인 후 전자서명을 진행해 주세요.";
  } else if (currentStepIndex === 2) {
    currentLabel = "최종견적";
    description = "방문 실측을 반영한 최종 견적이 생성되었습니다.";
  } else if (currentStepIndex === 1) {
    currentLabel = "실측진행";
    description = "담당자가 방문 실측 및 현장 확인을 진행하고 있습니다.";
  }

  const rawSteps = [
    { key: "rough_quote", label: "가견적" },
    { key: "measure", label: "실측진행" },
    { key: "final_quote", label: "최종견적" },
    { key: "contract", label: "전자계약" },
    { key: "install", label: "시공예정" },
    { key: "done", label: "시공완료" },
  ];

  const steps = rawSteps.map((s, idx) => ({
    ...s,
    state: idx < currentStepIndex ? "done" : idx === currentStepIndex ? "active" : "pending",
  }));

  return {
    currentStepIndex,
    currentLabel,
    isCancelled,
    projectStatus: projectStatus || quoteType,
    description,
    steps,
  };
}

export function buildMobileContractPayload({ project, quote, contract, doc, templates }) {
  if (!contract && !doc) {
    return { exists: false };
  }
  const status = String(contract?.status || doc?.status || "pending").toLowerCase();
  const isPending = status === "pending";
  const isSigned = status === "signed" || status === "completed";
  const isCancelled = status === "cancelled";

  const templateList = Array.isArray(templates) && templates.length ? templates : DEFAULT_ECONTRACT_TEMPLATES;
  const tpl =
    templateList.find((t) => t.id === doc?.templateId) ||
    templateList.find((t) => t.isDefault) ||
    templateList[0];

  const totalAmount = Number(contract?.totalAmount ?? doc?.totalAmount ?? quote?.totalPrice ?? 0);
  const depositAmount = Number(contract?.depositAmount ?? doc?.depositAmount ?? 0);
  const balanceAmount = Number(
    contract?.balanceAmount ?? doc?.balanceAmount ?? Math.max(0, totalAmount - depositAmount)
  );
  const contractDate =
    contract?.contractDate || doc?.contractDate || new Date().toISOString().slice(0, 10);
  const scheduledDate = doc?.scheduledDate || "";
  const specialTerms = doc?.specialTerms ?? tpl?.defaultSpecialTerms ?? "";

  let siteAddress = project?.address || "";
  if (!siteAddress && quote?.metaJson) {
    try {
      const m = JSON.parse(quote.metaJson);
      siteAddress = m?.site_address || "";
    } catch {}
  }

  const renderedBodyHtml =
    doc?.frozenBodyHtml ||
    renderEcontractHtml(tpl?.body || "", {
      customerName: contract?.customerName || project?.customerName || "",
      customerPhone: contract?.customerPhone || project?.customerPhone || "",
      siteAddress,
      contractNo: contract?.contractNo || doc?.contractNo || "",
      quoteNo: quote?.title || `Q-${quote?.version || 1}`,
      productName: project?.product || "KCC 홈씨씨 창호",
      contractType: doc?.contractType || "lump_sum",
      totalAmount,
      depositAmount,
      balanceAmount,
      rentalUpfront: doc?.rentalUpfront ?? depositAmount,
      rentalMonthly: doc?.rentalMonthly ?? 0,
      rentalMonths: doc?.rentalMonths ?? 60,
      extraNotice: doc?.extraNotice || "",
      contractDate,
      scheduledDate,
      specialTerms,
      partnerName: project?.partnerName || "(주)라이프앤조이",
    });

  return {
    exists: !isCancelled,
    contractNo: contract?.contractNo || doc?.contractNo || "",
    status,
    isPending,
    isSigned,
    templateId: tpl?.id || "tpl_kcc_window_std",
    templateName: doc?.templateName || tpl?.name || "실내건축·창호 공사 표준계약서 (공정위 제10079호)",
    contractType: doc?.contractType || "lump_sum",
    customerName: contract?.customerName || project?.customerName || "",
    customerPhone: contract?.customerPhone || project?.customerPhone || "",
    siteAddress,
    productName: project?.product || "KCC 홈씨씨 창호",
    quoteNo: quote?.title || `Q-${quote?.version || 1}`,
    totalAmount,
    depositAmount,
    balanceAmount,
    rentalUpfront: Number(doc?.rentalUpfront ?? depositAmount ?? 0),
    rentalMonthly: Number(doc?.rentalMonthly ?? 0),
    rentalMonths: Number(doc?.rentalMonths ?? 60),
    extraNotice: doc?.extraNotice || "",
    contractDate,
    scheduledDate,
    specialTerms,
    renderedBodyHtml,
    signedAt: contract?.signedAt || doc?.signedAt || "",
    signedByName: doc?.signedByName || "",
    signatureDataUrl: isSigned ? doc?.signatureDataUrl || "" : "",
    companyInfo: COMPANY_INFO,
  };
}

export async function attachMobileProgressAndContract(convexClient, api, bundle, safeQuote) {
  if (!bundle?.project || !safeQuote) return safeQuote;
  try {
    const projectId = Number(bundle.project.projectId);
    const [contractsRes, templates, docsMap, progressMap] = await Promise.all([
      convexClient.query(api.crm.listContracts, {}),
      loadEcontractTemplates(convexClient, api),
      loadEcontractDocs(convexClient, api),
      loadMobileProgressMap(convexClient, api),
    ]);
    const projectContracts = (contractsRes?.contracts || [])
      .filter((c) => Number(c.projectId) === projectId && c.status !== "cancelled")
      .sort((a, b) =>
        String(b.updatedAt || b.createdAt || "").localeCompare(
          String(a.updatedAt || a.createdAt || "")
        )
      );

    // Prefer an e-contract that has an entry in econtract_docs or is pending/signed
    const activeContract =
      projectContracts.find((c) => docsMap[c.contractNo]) || projectContracts[0] || null;
    const activeDoc = activeContract ? docsMap[activeContract.contractNo] || null : null;

    // Auto-complete project & contract status if scheduledDate has passed after signing
    if (
      activeContract &&
      (activeContract.status === "signed" || bundle.project.status === "시공예정") &&
      activeDoc?.scheduledDate &&
      isScheduledDatePassed(activeDoc.scheduledDate) &&
      bundle.project.status !== "시공완료"
    ) {
      try {
        await convexClient.mutation(api.crm.updateProject, {
          projectId,
          status: "시공완료",
          userName: "시스템 (시공일 경과 자동완료)",
        });
        bundle.project.status = "시공완료";
      } catch (autoErr) {
        console.warn("[econtractHelper] auto-complete project warning:", autoErr?.message || autoErr);
      }
    }

    const persistedStep = progressMap?.[String(projectId)] ?? null;
    const matchedStep = resolveMatchedMobileStepIndex({
      projectStatus: bundle.project.status,
      contractStatus: activeContract?.status,
      docStatus: activeDoc?.status,
      hasDoc: Boolean(activeDoc),
      scheduledDate: activeDoc?.scheduledDate || "",
    });
    if (matchedStep !== null && matchedStep !== persistedStep) {
      saveMobileProgressStep(convexClient, api, projectId, matchedStep, progressMap).catch(() => {});
    }

    safeQuote.progress = buildMobileProgressPayload({
      project: bundle.project,
      quote: bundle.quote,
      contract: activeContract,
      doc: activeDoc,
      persistedStepIndex: persistedStep,
    });
    safeQuote.econtract = buildMobileContractPayload({
      project: bundle.project,
      quote: bundle.quote,
      contract: activeContract,
      doc: activeDoc,
      templates,
    });
  } catch (err) {
    console.warn("[econtractHelper] attachMobileProgressAndContract failed:", err?.message || err);
    safeQuote.progress = buildMobileProgressPayload({
      project: bundle.project,
      quote: bundle.quote,
      contract: null,
    });
    safeQuote.econtract = { exists: false };
  }
  return safeQuote;
}
