import { api } from "../../convex/_generated/api.js";
import {
  authenticateRequest,
  convexClient,
  parseBody,
  setCors,
} from "../_lib/authHelper.js";
import {
  loadEcontractDocs,
  loadEcontractTemplates,
  renderEcontractHtml,
  saveEcontractDocs,
} from "../_lib/econtractHelper.js";
import {
  dispatchMessage,
  resolveMessagingConfig,
} from "../../server/utils/messagingService.js";

function nowKstDate() {
  return new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
}

export default async function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(204).end();

  const auth = await authenticateRequest(req);
  if (!auth) {
    return res.status(401).json({ error: "로그인이 필요하거나 세션이 만료되었습니다." });
  }

  if (req.method === "GET") {
    try {
      const [data, templates, docsMap] = await Promise.all([
        convexClient.query(api.crm.listContracts, {}),
        loadEcontractTemplates(convexClient, api),
        loadEcontractDocs(convexClient, api),
      ]);

      const projectMap = new Map((data.projects || []).map((p) => [Number(p.projectId), p]));
      const isPartner = auth.user.role === "partner" && auth.user.org_name;

      const list = (data.contracts || [])
        .map((c) => {
          const p = projectMap.get(Number(c.projectId));
          const doc = docsMap[c.contractNo] || null;
          if (isPartner && p?.partnerName !== auth.user.org_name) return null;
          // Exclude pure rental applications unless they have an e-contract doc
          if (String(c.contractNo || "").startsWith("R-") && !doc) return null;

          const tpl =
            templates.find((t) => t.id === doc?.templateId) ||
            templates.find((t) => t.isDefault) ||
            templates[0];

          return {
            contractNo: c.contractNo,
            projectId: Number(c.projectId),
            customerName: c.customerName || p?.customerName || "",
            customerPhone: c.customerPhone || p?.customerPhone || "",
            address: p?.address || "",
            product: p?.product || "창호",
            partnerName: p?.partnerName || "직영",
            projectStatus: p?.status || "",
            status: c.status || "pending",
            totalAmount: Number(c.totalAmount || 0),
            depositAmount: Number(c.depositAmount || 0),
            balanceAmount: Number(c.balanceAmount || 0),
            contractDate: c.contractDate || (c.createdAt ? c.createdAt.slice(0, 10) : ""),
            signedAt: c.signedAt || doc?.signedAt || "",
            signedByName: doc?.signedByName || "",
            signatureDataUrl: doc?.signatureDataUrl || "",
            templateId: doc?.templateId || tpl?.id || "tpl_kcc_window_std",
            templateName: doc?.templateName || tpl?.name || "실내건축·창호 공사 표준계약서 (공정위 제10079호)",
            contractType: doc?.contractType || (String(c.contractNo || "").startsWith("R-") ? "rental" : "lump_sum"),
            quoteNo: doc?.quoteNo || "",
            rentalUpfront: Number(doc?.rentalUpfront ?? c.depositAmount ?? 0),
            rentalMonthly: Number(doc?.rentalMonthly ?? 0),
            rentalMonths: Number(doc?.rentalMonths ?? 60),
            extraNotice: doc?.extraNotice || "",
            scheduledDate: doc?.scheduledDate || "",
            specialTerms: doc?.specialTerms ?? tpl?.defaultSpecialTerms ?? "",
            smsStatus: doc?.smsStatus || "",
            smsSentAt: doc?.smsSentAt || "",
            smsSentCount: Number(doc?.smsSentCount || 0),
            smsLastError: doc?.smsLastError || "",
            renderedBodyHtml:
              doc?.frozenBodyHtml ||
              renderEcontractHtml(tpl?.body || "", {
                customerName: c.customerName || p?.customerName || "",
                customerPhone: c.customerPhone || p?.customerPhone || "",
                siteAddress: p?.address || "",
                contractNo: c.contractNo,
                quoteNo: `P-${c.projectId}`,
                productName: p?.product || "KCC 홈씨씨 창호",
                contractType: doc?.contractType || "lump_sum",
                totalAmount: c.totalAmount,
                depositAmount: c.depositAmount,
                balanceAmount: c.balanceAmount,
                rentalUpfront: doc?.rentalUpfront ?? c.depositAmount ?? 0,
                rentalMonthly: doc?.rentalMonthly ?? 0,
                rentalMonths: doc?.rentalMonths ?? 60,
                extraNotice: doc?.extraNotice || "",
                contractDate: c.contractDate || "",
                scheduledDate: doc?.scheduledDate || "",
                specialTerms: doc?.specialTerms ?? tpl?.defaultSpecialTerms ?? "",
                partnerName: p?.partnerName || "(주)라이프앤조이",
              }),
            hasDoc: Boolean(doc),
            createdAt: c.createdAt || "",
            updatedAt: doc?.updatedAt || c.updatedAt || "",
          };
        })
        .filter(Boolean)
        .sort((a, b) =>
          String(b.updatedAt || b.createdAt || "").localeCompare(
            String(a.updatedAt || a.createdAt || "")
          )
        );

      return res.json({ econtracts: list, templates });
    } catch (err) {
      console.error("[Vercel Convex] GET /api/contracts/econtracts error:", err);
      return res.status(500).json({ error: "전자계약 목록을 불러오지 못했습니다." });
    }
  }

  if (req.method === "POST") {
    const body = parseBody(req) || {};

    if (body.mode === "preview_sms" || body.mode === "send_sms") {
      const nos = Array.isArray(body.contractNos)
        ? body.contractNos.map((x) => String(x || "").trim()).filter(Boolean)
        : [];
      if (!nos.length) {
        return res.status(400).json({ error: "문자를 발송할 전자계약을 선택해 주세요." });
      }
      try {
        const [data, docsMap, msgCfg] = await Promise.all([
          convexClient.query(api.crm.listContracts, {}),
          loadEcontractDocs(convexClient, api),
          resolveMessagingConfig(convexClient, api),
        ]);
        const contractMap = new Map((data.contracts || []).map((c) => [c.contractNo, c]));
        const projectMap = new Map((data.projects || []).map((p) => [Number(p.projectId), p]));
        const baseOrigin =
          req.headers?.origin ||
          (req.headers?.host
            ? `${req.headers["x-forwarded-proto"] || "http"}://${req.headers.host}`
            : "https://www.lifenjoy-kcc.com");
        const rawTpl =
          msgCfg?.msgTemplateEcontract ||
          "[KCC홈씨씨] #{고객명} 고객님, 시공 전자계약서가 발행되었습니다.\n\n■ 계약번호: #{계약번호}\n■ 계약방식: #{계약방식}\n■ 총 공사금액: #{계약금액} (부가세 포함)\n■ 시공예정일: #{시공예정일}\n\n아래 링크에서 표준계약서 내용을 확인하시고 간편하게 전자서명을 진행해 주세요.\n(서명 완료 후 사업자등록증·법인통장이 첨부된 계약서 PDF를 바로 내려받으실 수 있습니다.)\n\n▼ 전자계약서 확인 및 서명하기\n#{계약링크}\n\n※ 열람 시 고객님 본인 성함(#{고객명})과 휴대폰 번호로 로그인해 주세요.\n■ 대표문의: #{대표번호}";

        const previews = [];
        for (const no of nos) {
          const c = contractMap.get(no);
          if (!c) continue;
          const p = projectMap.get(Number(c.projectId));
          const doc = docsMap[no] || {};
          const pQuotes = await convexClient.query(api.quotes.listByProject, {
            projectId: Number(c.projectId),
          });
          const pubQuote = (pQuotes || []).find((q) => q.status === "published" && q.accessToken);
          const contractLink = pubQuote?.accessToken
            ? `${baseOrigin}/quote.html?token=${encodeURIComponent(pubQuote.accessToken)}&open=contract`
            : `${baseOrigin}/quote.html?open=contract`;
          const cType = doc.contractType || "lump_sum";
          const typeLabel =
            cType === "rental" ? "렌탈" : cType === "green" ? "그린리모델링" : "일시불";
          const totalAmt = Number(c.totalAmount || doc.totalAmount || 0);
          const sched = doc.scheduledDate || "별도 협의";
          const custName = c.customerName || p?.customerName || "고객";
          const custPhone = c.customerPhone || p?.customerPhone || "";
          const msgText = rawTpl
            .replace(/#\{고객명\}/g, custName)
            .replace(/#\{계약번호\}/g, no)
            .replace(/#\{계약방식\}/g, typeLabel)
            .replace(/#\{계약금액\}/g, `${Math.round(totalAmt).toLocaleString("ko-KR")}원`)
            .replace(/#\{시공예정일\}/g, sched)
            .replace(/#\{계약링크\}/g, contractLink)
            .replace(/#\{대표번호\}/g, msgCfg?.senderPhone || "1588-0883");

          previews.push({
            contractNo: no,
            projectId: Number(c.projectId),
            customerName: custName,
            customerPhone: custPhone,
            contractTypeLabel: typeLabel,
            message: msgText,
            contractLink,
          });
        }

        if (body.mode === "preview_sms") {
          return res.json({ previews });
        }

        const customMessage =
          nos.length === 1 && typeof body.customMessage === "string" && body.customMessage.trim()
            ? body.customMessage.trim()
            : "";
        const phoneOverrides =
          body.phoneOverrides && typeof body.phoneOverrides === "object"
            ? body.phoneOverrides
            : {};

        let sentCount = 0;
        let failCount = 0;
        const kstNow = new Date(Date.now() + 9 * 3600 * 1000)
          .toISOString()
          .replace("T", " ")
          .slice(0, 16);

        for (const item of previews) {
          const targetPhone = String(
            phoneOverrides[item.contractNo] ?? item.customerPhone ?? ""
          ).trim();
          if (!targetPhone) {
            failCount += 1;
            docsMap[item.contractNo] = {
              ...(docsMap[item.contractNo] || {}),
              smsStatus: "failed",
              smsLastError: "연락처 없음",
              updatedAt: new Date().toISOString(),
            };
            continue;
          }
          try {
            const sendRes = await dispatchMessage(
              msgCfg,
              {
                channel: "sms",
                to: targetPhone,
                recipientName: item.customerName,
                message: customMessage || item.message,
                projectId: item.projectId,
                quoteType: "전자계약서",
                sentBy: auth.user.name || auth.user.username || "관리자",
              },
              { convexClient, api }
            );
            if (sendRes?.ok === false) {
              failCount += 1;
              docsMap[item.contractNo] = {
                ...(docsMap[item.contractNo] || {}),
                smsStatus: "failed",
                smsLastError: sendRes?.error || "발송 실패",
                updatedAt: new Date().toISOString(),
              };
            } else {
              sentCount += 1;
              const prevCnt = Number(docsMap[item.contractNo]?.smsSentCount || 0);
              docsMap[item.contractNo] = {
                ...(docsMap[item.contractNo] || {}),
                smsStatus: "sent",
                smsSentAt: kstNow,
                smsSentCount: prevCnt + 1,
                smsLastError: sendRes?.simulated ? "시뮬레이션(문자 연동 설정 꺼짐)" : "",
                updatedAt: new Date().toISOString(),
              };
            }
          } catch (sendErr) {
            failCount += 1;
            docsMap[item.contractNo] = {
              ...(docsMap[item.contractNo] || {}),
              smsStatus: "failed",
              smsLastError: sendErr?.message || "발송 오류",
              updatedAt: new Date().toISOString(),
            };
          }
        }
        await saveEcontractDocs(convexClient, api, docsMap);
        return res.json({ success: true, sentCount, failCount });
      } catch (err) {
        console.error("[Vercel Convex] econtracts SMS error:", err);
        return res.status(500).json({ error: "전자계약 문자 처리 중 오류가 발생했습니다." });
      }
    }

    const projectId = Number(body.projectId || body.cid || 0);
    if (!projectId) {
      return res.status(400).json({ error: "공사건(고객)을 선택해 주세요." });
    }

    try {
      const [custDetail, templates, docsMap, contractsRes] = await Promise.all([
        convexClient.query(api.crm.getCustomerDetail, { projectId }),
        loadEcontractTemplates(convexClient, api),
        loadEcontractDocs(convexClient, api),
        convexClient.query(api.crm.listContracts, {}),
      ]);

      const project = custDetail?.project;
      if (!project) {
        return res.status(404).json({ error: "해당 고객 공사건을 찾을 수 없습니다." });
      }

      const tplId = String(body.templateId || "").trim();
      const tpl =
        templates.find((t) => t.id === tplId) ||
        templates.find((t) => t.isDefault) ||
        templates[0];

      const contractType = String(body.contractType || "lump_sum").trim();
      const quoteNo = String(body.quoteNo || `P-${projectId}`).trim();
      const totalAmount = Number(body.totalAmount ?? project.quoteAmount ?? 0);
      const depositAmount =
        contractType === "green"
          ? 0
          : contractType === "rental"
          ? Number(body.rentalUpfront ?? body.depositAmount ?? 0)
          : Number(body.depositAmount ?? Math.round(totalAmount * 0.5));
      const balanceAmount =
        contractType === "green" || contractType === "rental"
          ? 0
          : Number(body.balanceAmount ?? Math.max(0, totalAmount - depositAmount));
      const rentalUpfront = Number(body.rentalUpfront ?? depositAmount ?? 0);
      const rentalMonthly = Number(body.rentalMonthly ?? 0);
      const rentalMonths = Number(body.rentalMonths ?? 60);
      const extraNotice = String(body.extraNotice || "").trim();
      const contractDate = String(body.contractDate || nowKstDate()).slice(0, 10);
      const scheduledDate = String(body.scheduledDate || project.buildDate || project.build || "").trim();
      const specialTerms =
        body.specialTerms !== undefined
          ? String(body.specialTerms)
          : tpl?.defaultSpecialTerms || "";

      const existingSame = (contractsRes?.contracts || []).find(
        (c) => c.contractNo === String(body.contractNo || "").trim()
      );
      const contractNo =
        String(body.contractNo || "").trim() ||
        `EC-${contractDate.replace(/-/g, "")}-${String(Date.now()).slice(-4)}`;

      const status =
        existingSame?.status === "signed" || existingSame?.status === "completed"
          ? existingSame.status
          : String(body.status || "pending");

      await convexClient.mutation(api.crm.upsertContract, {
        contractNo,
        projectId,
        customerName: project.customerName,
        customerPhone: project.customerPhone,
        status,
        totalAmount,
        depositAmount,
        balanceAmount,
        contractDate,
        signedAt: existingSame?.signedAt || "",
      });

      const renderedBodyHtml = renderEcontractHtml(tpl?.body || "", {
        customerName: project.customerName,
        customerPhone: project.customerPhone,
        siteAddress: project.address || "",
        contractNo,
        quoteNo,
        productName: project.product || "KCC 홈씨씨 창호",
        contractType,
        totalAmount,
        depositAmount,
        balanceAmount,
        rentalUpfront,
        rentalMonthly,
        rentalMonths,
        extraNotice,
        contractDate,
        scheduledDate,
        specialTerms,
        partnerName: project.partnerName || "(주)라이프앤조이",
      });

      const nowIso = new Date().toISOString();
      docsMap[contractNo] = {
        ...(docsMap[contractNo] || {}),
        contractNo,
        projectId,
        templateId: tpl?.id || "tpl_kcc_window_std",
        templateName: tpl?.name || "실내건축·창호 공사 표준계약서 (공정위 제10079호)",
        status,
        contractType,
        quoteNo,
        totalAmount,
        depositAmount,
        balanceAmount,
        rentalUpfront,
        rentalMonthly,
        rentalMonths,
        extraNotice,
        contractDate,
        scheduledDate,
        specialTerms,
        frozenBodyHtml: status === "signed" ? docsMap[contractNo]?.frozenBodyHtml || renderedBodyHtml : "",
        issuedBy: auth.user.name || auth.user.username || "관리자",
        updatedAt: nowIso,
      };
      await saveEcontractDocs(convexClient, api, docsMap);

      if (scheduledDate && scheduledDate !== String(project.buildDate || project.build || "").trim()) {
        await convexClient
          .mutation(api.crm.updateProject, {
            projectId,
            build: scheduledDate,
            userName: auth.user.name || auth.user.username || "관리자",
          })
          .catch(() => {});
      }

      // Update project status to '전자계약 발송' when pending e-contract is issued
      if (status === "pending") {
        try {
          await convexClient.mutation(api.crm.updateProject, {
            projectId,
            status: "전자계약 발송",
            userName: auth.user.name || auth.user.username || "관리자",
          });
        } catch (projErr) {
          console.warn("[econtracts POST] updateProject warning:", projErr?.message || projErr);
        }

        // Auto-send e-contract SMS if enabled in messaging settings
        try {
          const msgCfg = await resolveMessagingConfig(convexClient, api);
          if (msgCfg?.econtractAutoSmsEnabled && project.customerPhone) {
            const pQuotes = await convexClient.query(api.quotes.listByProject, { projectId });
            const pubQuote = (pQuotes || []).find((q) => q.status === "published" && q.accessToken);
            const baseOrigin =
              req.headers?.origin ||
              (req.headers?.host ? `https://${req.headers.host}` : "https://www.lifenjoy-kcc.com");
            const contractLink = pubQuote?.accessToken
              ? `${baseOrigin}/quote.html?token=${encodeURIComponent(pubQuote.accessToken)}&open=contract`
              : `${baseOrigin}/quote.html?open=contract`;
            const typeLabel =
              contractType === "rental"
                ? "렌탈"
                : contractType === "green"
                ? "그린리모델링"
                : "일시불";
            const rawTpl =
              msgCfg.msgTemplateEcontract ||
              "[KCC홈씨씨] #{고객명} 고객님, 시공 전자계약서가 발행되었습니다.\n\n■ 계약번호: #{계약번호}\n■ 계약방식: #{계약방식}\n■ 총 공사금액: #{계약금액} (부가세 포함)\n■ 시공예정일: #{시공예정일}\n\n▼ 전자계약서 확인 및 서명하기\n#{계약링크}\n\n■ 대표문의: #{대표번호}";
            const msgText = rawTpl
              .replace(/#\{고객명\}/g, project.customerName || "고객")
              .replace(/#\{계약번호\}/g, contractNo)
              .replace(/#\{계약방식\}/g, typeLabel)
              .replace(/#\{계약금액\}/g, `${Math.round(totalAmount).toLocaleString("ko-KR")}원`)
              .replace(/#\{시공예정일\}/g, scheduledDate || "별도 협의")
              .replace(/#\{계약링크\}/g, contractLink)
              .replace(/#\{대표번호\}/g, msgCfg.senderPhone || "1588-0883");

            const sendRes = await dispatchMessage(
              msgCfg,
              {
                channel: "sms",
                to: project.customerPhone,
                recipientName: project.customerName,
                message: msgText,
                projectId,
                quoteType: "전자계약서",
                sentBy: auth.user.name || auth.user.username || "관리자",
              },
              { convexClient, api }
            );
            const kstNow = new Date(Date.now() + 9 * 3600 * 1000)
              .toISOString()
              .replace("T", " ")
              .slice(0, 16);
            docsMap[contractNo] = {
              ...(docsMap[contractNo] || {}),
              smsStatus: sendRes?.ok === false ? "failed" : "sent",
              smsSentAt: sendRes?.ok === false ? docsMap[contractNo]?.smsSentAt || "" : kstNow,
              smsSentCount:
                sendRes?.ok === false
                  ? Number(docsMap[contractNo]?.smsSentCount || 0)
                  : Number(docsMap[contractNo]?.smsSentCount || 0) + 1,
              smsLastError: sendRes?.ok === false ? sendRes?.error || "발송 실패" : "",
            };
            await saveEcontractDocs(convexClient, api, docsMap);
          }
        } catch (smsErr) {
          console.warn("[econtracts POST] auto SMS warning:", smsErr?.message || smsErr);
        }
      }

      return res.status(existingSame ? 200 : 201).json({
        success: true,
        contractNo,
        status,
      });
    } catch (err) {
      console.error("[Vercel Convex] POST /api/contracts/econtracts error:", err);
      return res.status(500).json({ error: "전자계약서 발행 중 오류가 발생했습니다." });
    }
  }

  if (req.method === "DELETE") {
    const body = parseBody(req) || {};
    const singleNo = String(req.query?.contractNo || body.contractNo || "").trim();
    const listNos = Array.isArray(body.contractNos)
      ? body.contractNos.map((x) => String(x || "").trim()).filter(Boolean)
      : singleNo
      ? [singleNo]
      : [];

    if (!listNos.length) {
      return res.status(400).json({ error: "삭제할 전자계약 번호를 선택해 주세요." });
    }

    try {
      const docsMap = await loadEcontractDocs(convexClient, api);
      let deletedCount = 0;
      const userName = auth.user.name || auth.user.username || "관리자";

      for (const contractNo of listNos) {
        try {
          await convexClient.mutation(api.crm.deleteContract, {
            contractNo,
            userName,
          });
          deletedCount += 1;
        } catch (delErr) {
          console.warn(`[econtracts DELETE] ${contractNo}:`, delErr?.message || delErr);
        }
        if (docsMap[contractNo]) {
          delete docsMap[contractNo];
        }
      }
      await saveEcontractDocs(convexClient, api, docsMap);
      return res.json({ success: true, deletedCount });
    } catch (err) {
      console.error("[Vercel Convex] DELETE /api/contracts/econtracts error:", err);
      return res.status(500).json({ error: "전자계약 삭제 중 오류가 발생했습니다." });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
