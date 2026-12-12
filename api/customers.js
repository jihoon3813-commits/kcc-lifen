import { api } from "../convex/_generated/api.js";
import {
  convexClient,
  setCors,
  parseBody,
  authenticateRequest,
} from "./_lib/authHelper.js";
import { isPartnerAllowed, formatKstDateSlice, parseQuoteInquiry, resolveProjectAttribution, summarizeProjectNotes } from "./_lib/crmHelper.js";
import { notifyNewCustomer } from "./_lib/discordHelper.js";
import { sendCustomerReceiptNotification } from "../server/utils/messagingService.js";

export default async function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(204).end();

  const auth = await authenticateRequest(req);
  if (!auth) {
    return res.status(401).json({ error: "로그인이 필요하거나 세션이 만료되었습니다." });
  }

  if (req.method === "GET") {
    try {
      const { q, stage, product, partner, period, sort } = req.query || {};
      const data = await convexClient.query(api.crm.listCustomersData, {});
      const { projects, quotes, landingLinks, quoteViews, quoteDispatches, organizations, quoteInquiries = [], consultations } = data;

      const linkById = new Map(landingLinks.map((l) => [Number(l.linkId), l]));
      const linkByCode = new Map(landingLinks.map((l) => [l.code, l]));

      const inquiriesByProj = new Map();
      for (const inq of quoteInquiries) {
        if (!inquiriesByProj.has(inq.projectId)) inquiriesByProj.set(inq.projectId, []);
        inquiriesByProj.get(inq.projectId).push(parseQuoteInquiry(inq));
      }

      const hasConsultationsList = Array.isArray(consultations);
      const consultsByProj = new Map();
      if (hasConsultationsList) {
        for (const cn of consultations) {
          const pid = Number(cn.projectId);
          if (!consultsByProj.has(pid)) consultsByProj.set(pid, []);
          consultsByProj.get(pid).push(cn);
        }
      }

      const viewsByProj = new Map();
      for (const v of quoteViews) {
        viewsByProj.set(v.projectId, (viewsByProj.get(v.projectId) || 0) + 1);
      }
      const dispatchesByProj = new Map();
      for (const d of quoteDispatches) {
        dispatchesByProj.set(d.projectId, (dispatchesByProj.get(d.projectId) || 0) + 1);
      }

      const quotesByProj = new Map();
      for (const qt of quotes) {
        if (!quotesByProj.has(qt.projectId)) quotesByProj.set(qt.projectId, []);
        let qtProgramType = "standard";
        let qtUpfrontDiscount = 0;
        if (qt.metaJson) {
          try {
            const pm = JSON.parse(qt.metaJson);
            if (pm?.program_type === "greenhome") qtProgramType = "greenhome";
            qtUpfrontDiscount = Math.max(0, Number(pm?.upfront_discount || pm?.editor_state?.upfrontDiscount || 0));
          } catch {}
        }
        const pagePath = qtProgramType === "greenhome" ? "/quote-green.html" : "/quote.html";
        quotesByProj.get(qt.projectId).push({
          id: qt.version,
          version: qt.version,
          title: qt.title,
          quoteType: qt.quoteType || "가견적",
          programType: qtProgramType,
          upfrontDiscount: qtUpfrontDiscount,
          supplyCost: qt.supplyCost || 0,
          totalCost: qt.totalCost || 0,
          originalPrice: qt.originalPrice || qt.totalPrice || 0,
          totalPrice: qt.totalPrice || 0,
          discountAmount: qt.discountAmount || 0,
          materialSubtotal: qt.materialSubtotal || 0,
          extraSubtotal: qt.extraSubtotal || 0,
          salePrice: qt.salePrice || 0,
          vat: qt.vat || 0,
          marginRate: qt.marginRate || 100,
          token: qt.accessToken || "",
          url: qt.accessToken ? `${pagePath}?token=${qt.accessToken}` : "",
          date: formatKstDateSlice(qt.publishedAt || qt.createdAt),
          createdAt: qt.createdAt || "",
          updatedAt: qt.updatedAt || "",
          publishedAt: qt.publishedAt || "",
          viewed: (viewsByProj.get(qt.projectId) || 0) > 0,
        });
      }
      for (const arr of quotesByProj.values()) {
        const asc = [...arr].sort((a, b) => (Number(a.version) || 0) - (Number(b.version) || 0));
        const counts = new Map();
        for (const qt of asc) {
          const t = qt.quoteType || "가견적";
          const tv = (counts.get(t) || 0) + 1;
          counts.set(t, tv);
          qt.typeVersion = tv;
        }
        arr.sort((a, b) => b.version - a.version);
      }

      let filtered = projects.filter((p) => isPartnerAllowed(auth, p, organizations));
      if (partner && partner !== "all") {
        filtered = filtered.filter((p) => p.partnerName === partner);
      }
      if (stage && stage !== "all") {
        filtered = filtered.filter((p) => p.status === stage);
      }
      if (product && product !== "all") {
        filtered = filtered.filter((p) => p.product === product);
      }
      if (q && String(q).trim()) {
        const term = String(q).trim().toLowerCase();
        filtered = filtered.filter(
          (p) =>
            (p.customerName || "").toLowerCase().includes(term) ||
            (p.customerPhone || "").includes(term) ||
            (p.customerAddress || "").toLowerCase().includes(term) ||
            (p.note || "").toLowerCase().includes(term) ||
            String(p.projectId).includes(term)
        );
      }
      if (period === "today" || period === "7" || period === "30") {
        const nowMs = Date.now();
        const todayKst = formatKstDateSlice(new Date(nowMs).toISOString());
        filtered = filtered.filter((p) => {
          const pDate = formatKstDateSlice(p.createdAt);
          if (period === "today") return pDate === todayKst;
          const days = Number(period);
          const cutoff = formatKstDateSlice(new Date(nowMs - days * 86400000).toISOString());
          return pDate >= cutoff;
        });
      }

      const customers = filtered.map((p) => {
        const pQuotes = quotesByProj.get(p.projectId) || [];
        const latestQ = pQuotes[0] || null;
        const roughQ = pQuotes.find((qt) => qt.quoteType === "가견적") || null;
        const finalQ = pQuotes.find((qt) => qt.quoteType === "최종견적") || null;
        const attr = resolveProjectAttribution(p, linkById, linkByCode);
        const noteSummary = summarizeProjectNotes(
          p,
          hasConsultationsList ? (consultsByProj.get(Number(p.projectId)) || []) : undefined
        );

        const linkedObj = p.landingLinkId ? linkById.get(Number(p.landingLinkId)) : (p.source ? linkByCode.get(p.source) : null);
        const isGreenLead =
          p.product === "그린리모델링" ||
          p.source === "green_remodeling" ||
          String(linkedObj?.targetUrl || "").includes("/green") ||
          String(p.note || "").includes("[그린리모델링]") ||
          String(p.title || "").includes("그린리모델링");

        return {
          id: p.projectId,
          customerId: p.projectId,
          name: p.customerName,
          phone: p.customerPhone,
          address: p.customerAddress,
          product: isGreenLead ? "그린리모델링" : p.product,
          status: p.status,
          label: p.label,
          source: p.source,
          adChannel: attr.adChannel,
          adCampaign: attr.adCampaign,
          landingLinkId: attr.landingLinkId,
          landingLinkCode: attr.landingLinkCode,
          partner: p.partnerName,
          owner: p.ownerName,
          date: formatKstDateSlice(p.createdAt),
          createdAt: p.createdAt || "",
          updatedAt: p.updatedAt || "",
          note: noteSummary.note,
          noteMeta: noteSummary.noteMeta,
          feedback: noteSummary.feedback,
          feedbackMeta: noteSummary.feedbackMeta,
          ...(Array.isArray(noteSummary.notes) ? { notes: noteSummary.notes } : {}),
          measure: p.measureDate || "",
          build: p.buildDate || "",
          roughQuoteUrl: p.roughQuoteUrl || (roughQ ? roughQ.url : ""),
          finalQuoteUrl: p.finalQuoteUrl || (finalQ ? finalQ.url : ""),
          roughQuote: roughQ,
          finalQuote: finalQ,
          publishedQuotes: pQuotes,
          drawing: p.drawingUrl || "",
          quote: latestQ ? latestQ.totalPrice : 0,
          token: latestQ ? latestQ.token : "",
          quoteType: latestQ ? latestQ.quoteType : "가견적",
          dispatchCount: dispatchesByProj.get(p.projectId) || 0,
          viewed: (viewsByProj.get(p.projectId) || 0) > 0,
          quoteInquiries: inquiriesByProj.get(p.projectId) || [],
        };
      });

      if (sort === "old") {
        customers.sort((a, b) => a.id - b.id);
      } else if (sort === "quote") {
        customers.sort((a, b) => (b.quote || 0) - (a.quote || 0));
      } else {
        customers.sort((a, b) => b.id - a.id);
      }

      return res.status(200).json({ customers });
    } catch (err) {
      console.error("Vercel GET /api/customers error:", err);
      return res.status(500).json({ error: "Convex 서버에서 고객 목록을 불러오지 못했습니다." });
    }
  }

  if (req.method === "POST") {
    const body = parseBody(req);
    if (!body) return res.status(400).json({ error: "올바르지 않은 JSON 데이터입니다." });

    const { name, phone, address, product, owner, partner, source, adCampaign, landingLinkId, note } = body;
    if (!name || !phone || !address) {
      return res.status(400).json({ error: "고객명, 연락처, 공사 주소는 필수입니다." });
    }

    try {
      let partnerName = partner || "직영";
      let targetOrgId = 1;
      if (auth.user.role === "partner") {
        targetOrgId = auth.user.org_id || 1;
        partnerName = auth.user.org_name || partnerName;
      }

      const result = await convexClient.mutation(api.crm.createCustomerProject, {
        name: String(name),
        phone: String(phone),
        address: String(address),
        product: product ? String(product) : "창호",
        owner: owner ? String(owner) : "미배정",
        partner: partnerName,
        orgId: targetOrgId,
        source: source ? String(source) : "직접등록",
        adCampaign: adCampaign ? String(adCampaign) : undefined,
        landingLinkId: landingLinkId ? Number(landingLinkId) : undefined,
        note: note ? String(note) : "",
        authorName: auth.user.name || "관리자",
      });

      const resolvedProduct = product ? String(product) : "창호";
      await Promise.allSettled([
        notifyNewCustomer({
          category: "신규 고객 직접 등록",
          receiptId: result?.projectId,
          customerName: String(name),
          phone: String(phone),
          address: String(address),
          product: resolvedProduct,
          channel: source ? String(source) : "직접등록",
          partner: partnerName,
          owner: owner ? String(owner) : "미배정",
          note: note ? String(note) : "",
        }),
        sendCustomerReceiptNotification(
          {
            customerName: String(name),
            phone: String(phone),
            receiptId: result?.projectId,
            product: resolvedProduct,
            address: String(address),
          },
          { convexClient, api }
        ),
      ]);

      return res.status(201).json({
        id: result.projectId,
        message: "고객이 Convex 운영 서버에 등록되었습니다.",
      });
    } catch (err) {
      console.error("Vercel POST /api/customers error:", err);
      return res.status(500).json({ error: "Convex 서버에 고객을 등록하지 못했습니다." });
    }
  }

  return res.status(405).json({ error: "Method Not Allowed" });
}
