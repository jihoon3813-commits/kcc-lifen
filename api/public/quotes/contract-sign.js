import { api } from "../../../convex/_generated/api.js";
import { convexClient, parseBody, setCors } from "../../_lib/authHelper.js";
import {
  deriveCsrfToken,
  normalizeName,
  resolveCustomerViewer,
} from "../../_lib/publicQuoteHelper.js";
import {
  buildMobileContractPayload,
  buildMobileProgressPayload,
  loadEcontractDocs,
  loadEcontractTemplates,
  renderEcontractHtml,
  saveEcontractDocs,
} from "../../_lib/econtractHelper.js";

export default async function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const viewer = resolveCustomerViewer(req);
  if (!viewer) {
    return res.status(401).json({ error: "본인 확인 세션이 만료되었습니다. 다시 로그인해 주세요." });
  }

  const csrfHeader = String(
    req.headers?.["x-csrf-token"] || req.headers?.["X-CSRF-Token"] || ""
  ).trim();
  const expectedCsrf = deriveCsrfToken(viewer.token);
  if (!csrfHeader || csrfHeader !== expectedCsrf) {
    return res.status(403).json({ error: "보안 토큰 검증에 실패했습니다. 새로고침 후 다시 시도해 주세요." });
  }

  const body = parseBody(req) || {};
  const contractNo = String(body.contractNo || "").trim();
  const signerName = String(body.signerName || "").trim();
  const agreed = Boolean(body.agreed);
  const signatureDataUrl = String(body.signatureDataUrl || "").trim();

  if (!contractNo) {
    return res.status(400).json({ error: "계약번호가 필요합니다." });
  }
  if (!agreed) {
    return res.status(400).json({ error: "전자계약서 내용 확인 및 필수 동의에 체크해 주세요." });
  }
  if (!signerName) {
    return res.status(400).json({ error: "계약자 성명을 입력해 주세요." });
  }
  if (
    !signatureDataUrl.startsWith("data:image/png;base64,") ||
    signatureDataUrl.length < 200 ||
    signatureDataUrl.length > 600000
  ) {
    return res.status(400).json({ error: "전자서명을 바르게 작성해 주세요." });
  }

  try {
    const projectId = Number(viewer.decoded.projectId);
    const [bundle, contractsRes, templates, docsMap] = await Promise.all([
      convexClient.query(api.quotes.getPublicBundleByToken, {
        accessToken: viewer.decoded.accessToken,
      }),
      convexClient.query(api.crm.listContracts, {}),
      loadEcontractTemplates(convexClient, api),
      loadEcontractDocs(convexClient, api),
    ]);

    if (!bundle || Number(bundle.project?.projectId) !== projectId) {
      return res.status(404).json({ error: "견적 및 고객 정보를 찾을 수 없습니다." });
    }

    const expectedName = normalizeName(bundle.project.customerName);
    if (expectedName && normalizeName(signerName) !== expectedName) {
      return res.status(400).json({
        error: `계약자 성명(${bundle.project.customerName})과 일치하게 입력해 주세요.`,
      });
    }

    const contract = (contractsRes?.contracts || []).find(
      (c) => c.contractNo === contractNo && Number(c.projectId) === projectId
    );
    if (!contract) {
      return res.status(404).json({ error: "해당 고객의 전자계약서를 찾을 수 없습니다." });
    }
    if (contract.status === "signed" || contract.status === "completed") {
      return res.status(400).json({ error: "이미 전자서명이 완료된 계약서입니다." });
    }
    if (contract.status === "cancelled") {
      return res.status(400).json({ error: "취소된 계약서입니다." });
    }

    const nowIso = new Date().toISOString();
    const kstNow = new Date(Date.now() + 9 * 3600 * 1000)
      .toISOString()
      .replace("T", " ")
      .slice(0, 19);

    const existingDoc = docsMap[contractNo] || {};
    const tpl =
      templates.find((t) => t.id === existingDoc.templateId) ||
      templates.find((t) => t.isDefault) ||
      templates[0];

    let siteAddress = bundle.project?.address || "";
    if (!siteAddress && bundle.quote?.metaJson) {
      try {
        siteAddress = JSON.parse(bundle.quote.metaJson)?.site_address || "";
      } catch {}
    }

    const frozenBodyHtml =
      existingDoc.frozenBodyHtml ||
      renderEcontractHtml(tpl?.body || "", {
        customerName: contract.customerName || bundle.project.customerName,
        customerPhone: contract.customerPhone || bundle.project.customerPhone,
        siteAddress,
        contractNo,
        quoteNo: bundle.quote?.title || `Q-${bundle.quote?.version || 1}`,
        productName: bundle.project?.product || "KCC 홈씨씨 창호",
        totalAmount: contract.totalAmount,
        depositAmount: contract.depositAmount,
        balanceAmount: contract.balanceAmount,
        contractDate: contract.contractDate || kstNow.slice(0, 10),
        scheduledDate: existingDoc.scheduledDate || "",
        specialTerms: existingDoc.specialTerms ?? tpl?.defaultSpecialTerms ?? "",
        partnerName: bundle.project?.partnerName || "(주)라이프앤조이",
      });

    await convexClient.mutation(api.crm.upsertContract, {
      contractNo: contract.contractNo,
      projectId,
      customerName: contract.customerName,
      customerPhone: contract.customerPhone,
      status: "signed",
      totalAmount: Number(contract.totalAmount || 0),
      depositAmount: Number(contract.depositAmount || 0),
      balanceAmount: Number(contract.balanceAmount || 0),
      contractDate: contract.contractDate || kstNow.slice(0, 10),
      signedAt: kstNow,
    });

    docsMap[contractNo] = {
      ...existingDoc,
      contractNo,
      projectId,
      templateId: tpl?.id || "tpl_kcc_window_std",
      templateName: existingDoc.templateName || tpl?.name || "KCC홈씨씨 창호 시공 전자계약서",
      status: "signed",
      signedAt: kstNow,
      signedAtIso: nowIso,
      signedByName: signerName,
      signatureDataUrl,
      frozenBodyHtml,
      agreedAt: kstNow,
      signedUserAgent: String(req.headers?.["user-agent"] || "").slice(0, 200),
      updatedAt: nowIso,
    };
    await saveEcontractDocs(convexClient, api, docsMap);

    // Update project status to 시공예정 when e-signature completes
    try {
      await convexClient.mutation(api.crm.updateProject, {
        projectId,
        status: "시공예정",
        userName: `${signerName} (고객 전자서명)`,
      });
    } catch (projErr) {
      console.warn("[contract-sign] updateProject warning:", projErr?.message || projErr);
    }

    const updatedContract = {
      ...contract,
      status: "signed",
      signedAt: kstNow,
    };
    const updatedProject = {
      ...bundle.project,
      status: "시공예정",
    };

    return res.json({
      success: true,
      signedAt: kstNow,
      econtract: buildMobileContractPayload({
        project: updatedProject,
        quote: bundle.quote,
        contract: updatedContract,
        doc: docsMap[contractNo],
        templates,
      }),
      progress: buildMobileProgressPayload({
        project: updatedProject,
        quote: bundle.quote,
        contract: updatedContract,
        doc: docsMap[contractNo],
      }),
    });
  } catch (err) {
    console.error("[Vercel Convex] POST /api/public/quotes/contract-sign error:", err);
    return res.status(500).json({ error: "전자서명 저장 중 오류가 발생했습니다." });
  }
}
