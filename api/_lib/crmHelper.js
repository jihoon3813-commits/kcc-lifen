export function isPartnerAllowed(auth, project, organizations = []) {
  if (!auth?.user || auth.user.role !== "partner") return true;
  const partnerOrgId = auth.user.org_id;
  if (project.orgId && Number(project.orgId) === Number(partnerOrgId)) return true;

  const myOrg = organizations.find((o) => Number(o.orgId) === Number(partnerOrgId));
  const allowedNames = new Set(
    organizations
      .filter((o) => Number(o.parentId) === Number(partnerOrgId))
      .map((o) => o.name)
  );
  if (myOrg) allowedNames.add(myOrg.name);
  if (auth.user.org_name) allowedNames.add(auth.user.org_name);

  return allowedNames.has(project.partnerName);
}

export function formatKstDateSlice(isoStr) {
  if (!isoStr) return "";
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return String(isoStr).slice(0, 10);
  const kst = new Date(d.getTime() + 9 * 60 * 60 * 1000);
  return kst.toISOString().slice(0, 10);
}

export function formatShortKst(isoStr) {
  if (!isoStr) return "";
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return String(isoStr);
  const kst = new Date(d.getTime() + 9 * 60 * 60 * 1000);
  const mm = String(kst.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(kst.getUTCDate()).padStart(2, "0");
  const hh = String(kst.getUTCHours()).padStart(2, "0");
  const mi = String(kst.getUTCMinutes()).padStart(2, "0");
  return `${mm}.${dd} ${hh}:${mi}`;
}

export function parseQuoteInquiry(doc) {
  const raw = String(doc?.content || "");
  const extractSegment = (label, nextLabels) => {
    const startToken = `${label}:`;
    const startIdx = raw.indexOf(startToken);
    if (startIdx === -1) return "";
    const valueStart = startIdx + startToken.length;
    let endIdx = raw.length;
    for (const next of nextLabels) {
      const idx = raw.indexOf(` · ${next}:`, valueStart);
      if (idx !== -1 && idx < endIdx) endIdx = idx;
    }
    return raw.slice(valueStart, endIdx).trim();
  };

  const planSummary = extractSegment("선택 조건", ["문의 항목", "희망 연락시간", "고객 메모"]);
  const tStr = extractSegment("문의 항목", ["희망 연락시간", "고객 메모"]);
  const topics = tStr ? tStr.split(",").map((t) => t.trim()).filter(Boolean) : [];
  const preferredTime = extractSegment("희망 연락시간", ["고객 메모"]) || "상관없음";
  const memo = extractSegment("고객 메모", []);

  return {
    id: doc?._id ? String(doc._id) : `${doc?.projectId || 0}-${doc?.createdAt || ""}`,
    projectId: Number(doc?.projectId || 0),
    authorName: doc?.authorName || "",
    planSummary,
    topics,
    preferredTime,
    memo,
    createdAt: doc?.createdAt || "",
    createdAtText: formatShortKst(doc?.createdAt || ""),
    rawContent: raw,
  };
}

/** Map a raw Convex consultation document to the CRM client note shape. */
export function mapConsultationNote(doc, idx = 0) {
  const type = doc?.type === "feedback" ? "feedback" : "notes";
  const createdAt = doc?.createdAt || "";
  return {
    id: idx + 1,
    noteId: doc?._id ? String(doc._id) : "",
    by: doc?.authorName || "관리자",
    type,
    text: doc?.content || "",
    important: doc?.isImportant ? 1 : 0,
    date: formatShortKst(createdAt),
    createdAt,
  };
}

/**
 * Group newest-first mapped consultations for a project into summary fields and log array.
 */
export function summarizeProjectNotes(project, rawConsults) {
  if (!Array.isArray(rawConsults)) {
    return {
      note: project?.note || "",
      noteMeta: null,
      feedback: "",
      feedbackMeta: null,
      notes: undefined,
    };
  }

  const mapped = rawConsults
    .slice()
    .sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")))
    .map((n, idx) => mapConsultationNote(n, idx));

  const latestConsult = mapped.find((n) => n.type !== "feedback" && String(n.text || "").trim());
  const latestFeedback = mapped.find((n) => n.type === "feedback" && String(n.text || "").trim());
  const fallbackBy = project?.ownerName && project.ownerName !== "미배정" ? project.ownerName : "시스템";
  const fallbackDate = formatShortKst(project?.createdAt || "");

  return {
    note: latestConsult ? latestConsult.text : (project?.note || ""),
    noteMeta: latestConsult
      ? { date: latestConsult.date, by: latestConsult.by }
      : (project?.note ? { date: fallbackDate, by: fallbackBy } : null),
    feedback: latestFeedback ? latestFeedback.text : "",
    feedbackMeta: latestFeedback ? { date: latestFeedback.date, by: latestFeedback.by } : null,
    notes: mapped,
  };
}

export const RENTAL_STATUS_LABELS = {
  received: "접수 완료",
  review: "서류 확인 중",
  reviewing: "서류 확인 중",
  needs_info: "보완 요청",
  supplement: "보완 요청",
  screening: "심사 중",
  confirmed: "계약 확정",
  approved: "계약 확정",
  rejected: "진행 불가",
  cancelled: "취소",
};

const KR_TO_RENTAL_CODE = {
  "신규 접수": "received",
  "접수 완료": "received",
  "접수완료": "received",
  "서류 확인 중": "review",
  "서류검토": "review",
  "보완 요청": "needs_info",
  "보완요청": "needs_info",
  "서류보완": "needs_info",
  "심사 중": "screening",
  "심사중": "screening",
  "계약 확정": "confirmed",
  "심사승인": "confirmed",
  "약정완료": "confirmed",
  "진행 불가": "rejected",
  "심사반려": "rejected",
  "반려": "rejected",
  "취소": "cancelled",
  "부결": "cancelled",
};

export function normalizeRentalStatusCode(input) {
  const s = String(input || "").trim();
  if (!s) return "received";
  if (s === "reviewing") return "review";
  if (s === "supplement") return "needs_info";
  if (s === "approved") return "confirmed";
  if (RENTAL_STATUS_LABELS[s]) return s;
  return KR_TO_RENTAL_CODE[s] || "received";
}

export function getRentalStatusLabel(input) {
  const code = normalizeRentalStatusCode(input);
  return RENTAL_STATUS_LABELS[code] || String(input || "접수 완료");
}

export function maskBirthDate(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.length >= 6) {
    const yy = digits.length === 8 ? digits.slice(0, 4) : digits.slice(0, 2);
    return `${yy}-**-**`;
  }
  return "****-**-**";
}

export function resolveProjectAttribution(project, linkById, linkByCode) {
  const src = String(project?.source || "").trim();
  const rawAdCh = String(project?.adChannel || "").trim();
  const ll =
    (project?.landingLinkId ? linkById?.get(Number(project.landingLinkId)) : null) ||
    (src ? linkByCode?.get(src) : null) ||
    (rawAdCh ? linkByCode?.get(rawAdCh) : null) ||
    null;

  const isUnresolvedOrCode =
    !rawAdCh ||
    (ll?.code && rawAdCh === ll.code) ||
    rawAdCh === "랜딩페이지" ||
    rawAdCh === "기본 랜딩(직접유입)" ||
    rawAdCh === "기본 랜딩(미분류)";

  let resolvedChannel = rawAdCh;
  if (isUnresolvedOrCode && ll?.channel) {
    resolvedChannel = ll.channel;
  } else if (!resolvedChannel) {
    resolvedChannel =
      ll?.channel ||
      (src === "랜딩페이지" ? "기본 랜딩(미분류)" : src || "직접등록");
  }

  return {
    link: ll,
    adChannel: resolvedChannel,
    adCampaign: project?.adCampaign || ll?.name || "",
    landingLinkId: project?.landingLinkId || ll?.linkId || null,
    landingLinkCode: ll?.code || "",
  };
}

export function resolveProjectProduct(project, linkById, linkByCode) {
  const src = String(project?.source || "").trim();
  const linkedObj =
    (project?.landingLinkId ? linkById?.get(Number(project.landingLinkId)) : null) ||
    (src ? linkByCode?.get(src) : null) ||
    null;
  const targetUrl = String(linkedObj?.targetUrl || "");

  const isGreen60Lead =
    project?.product === "그린홈60" ||
    Boolean(project?.gh60RequestId) ||
    targetUrl.includes("/green60") ||
    String(project?.note || "").includes("[그린홈 60]") ||
    String(project?.title || "").includes("[그린홈 60]");
  if (isGreen60Lead) return "그린홈60";

  const isGreenLead =
    project?.product === "그린리모델링" ||
    project?.source === "green_remodeling" ||
    (targetUrl.includes("/green") && !targetUrl.includes("/green60")) ||
    String(project?.note || "").includes("[그린리모델링]") ||
    String(project?.title || "").includes("그린리모델링");
  if (isGreenLead) return "그린리모델링";

  return project?.product || "창호";
}

export function inAnalyticsPeriod(isoStr, period, nowMs = Date.now()) {
  if (period === "all") return true;
  const dateStr = formatKstDateSlice(isoStr);
  if (!dateStr) return false;
  const nowKst = formatKstDateSlice(new Date(nowMs).toISOString());
  if (period === "1") return dateStr === nowKst;
  const days = Math.max(1, parseInt(period, 10) || 30);
  const cutoff = formatKstDateSlice(new Date(nowMs - (days - 1) * 86400000).toISOString());
  return dateStr >= cutoff;
}

export function buildAnalyticsOverview({
  period = "30",
  allProjects = [],
  allEvents = [],
  allLinks = [],
  allContracts = [],
  publishedQuotes = [],
  quoteViews = [],
  isProjectAllowed = () => true,
  isEventAllowed = () => true,
  nowMs = Date.now(),
}) {
  const projects = allProjects.filter((p) => isProjectAllowed(p) && inAnalyticsPeriod(p.createdAt, period, nowMs));
  const events = allEvents.filter((e) => isEventAllowed(e) && inAnalyticsPeriod(e.createdAt, period, nowMs));

  const projectIds = new Set(projects.map((p) => Number(p.projectId)));
  const contracts = allContracts.filter(
    (c) => projectIds.has(Number(c.projectId)) || (isProjectAllowed === (() => true) && inAnalyticsPeriod(c.createdAt, period, nowMs))
  );
  const contractedProjectIds = new Set(contracts.map((c) => Number(c.projectId)));
  const quotedProjectIds = new Set(
    publishedQuotes.filter((q) => projectIds.has(Number(q.projectId))).map((q) => Number(q.projectId))
  );
  const viewedProjectIds = new Set(
    quoteViews.filter((v) => quotedProjectIds.has(Number(v.projectId))).map((v) => Number(v.projectId))
  );

  const isPageView = (e) => e.eventType === "page_view" || e.eventType === "view";
  const pageViewEvents = events.filter(isPageView);
  const totalViews = pageViewEvents.length;
  const totalCustomers = projectIds.size;
  const quotedCustomers = quotedProjectIds.size;
  const viewedCustomers = viewedProjectIds.size;
  const totalContracts = contracts.length;
  const paidContracts = contracts.filter((c) => c.status === "signed" || c.status === "completed").length;
  const totalRevenue = contracts
    .filter((c) => c.status !== "cancelled")
    .reduce((sum, c) => sum + Number(c.totalAmount || 0), 0);

  const trendDays = period === "1" ? 1 : period === "7" ? 7 : 14;
  const trend = [];
  for (let i = trendDays - 1; i >= 0; i--) {
    const day = formatKstDateSlice(new Date(nowMs - i * 86400000).toISOString());
    trend.push({
      day,
      label: day.slice(5),
      views: allEvents.filter((e) => isEventAllowed(e) && isPageView(e) && formatKstDateSlice(e.createdAt) === day).length,
      leads: new Set(
        allProjects
          .filter((p) => isProjectAllowed(p) && formatKstDateSlice(p.createdAt) === day)
          .map((p) => Number(p.projectId))
      ).size,
    });
  }

  const linkById = new Map(allLinks.map((l) => [Number(l.linkId), l]));
  const linkByCode = new Map(allLinks.map((l) => [String(l.code || "").trim(), l]));
  const channelMap = new Map();

  for (const p of projects) {
    const ch = resolveProjectAttribution(p, linkById, linkByCode).adChannel || "직접 유입";
    if (!channelMap.has(ch)) {
      channelMap.set(ch, { channel: ch, views: 0, leads: 0, quotes: 0, contracts: 0 });
    }
    const entry = channelMap.get(ch);
    entry.leads += 1;
    const pid = Number(p.projectId);
    if (quotedProjectIds.has(pid)) entry.quotes += 1;
    if (contractedProjectIds.has(pid)) entry.contracts += 1;
  }

  for (const e of pageViewEvents) {
    const evLink =
      (e.landingLinkId ? linkById.get(Number(e.landingLinkId)) : null) ||
      (e.channel ? linkByCode.get(String(e.channel).trim()) : null) ||
      null;
    const ch = evLink?.channel || e.channel || e.utmSource || "직접 유입";
    if (!channelMap.has(ch)) {
      channelMap.set(ch, { channel: ch, views: 0, leads: 0, quotes: 0, contracts: 0 });
    }
    channelMap.get(ch).views += 1;
  }

  const channels = Array.from(channelMap.values()).map((c) => ({
    ...c,
    conversionRate: c.views > 0 ? Number(((c.leads / c.views) * 100).toFixed(1)) : null,
    sharePct: totalCustomers > 0 ? Math.round((c.leads / totalCustomers) * 100) : 0,
  }));

  const landingLinks = allLinks.map((ll) => {
    const llId = Number(ll.linkId);
    const llCode = String(ll.code || "").trim();
    const linkProjs = projects.filter(
      (p) => Number(p.landingLinkId) === llId || String(p.source || "").trim() === llCode
    );
    const uniqueLeadIds = new Set(linkProjs.map((p) => Number(p.projectId)));
    const views = pageViewEvents.filter(
      (e) => Number(e.landingLinkId) === llId || (!e.landingLinkId && String(e.channel || "").trim() === llCode)
    ).length;
    const leads = uniqueLeadIds.size;
    const quotes = Array.from(uniqueLeadIds).filter((pid) => quotedProjectIds.has(pid)).length;
    const linkContracts = Array.from(uniqueLeadIds).filter((pid) => contractedProjectIds.has(pid)).length;
    const conversionRate = views > 0 ? Number(((leads / views) * 100).toFixed(1)) : null;

    return {
      id: ll.linkId,
      code: ll.code,
      name: ll.name,
      channel: ll.channel,
      medium: "",
      productName: "KCC 홈씨씨 창호",
      productCategory: String(ll.targetUrl || "").includes("/green60") ? "그린홈60" : "창호",
      partnerName: ll.partnerName || "직영",
      targetUrl: ll.targetUrl || "/landing/",
      isActive: Boolean(ll.active),
      views,
      leads,
      quotes,
      contracts: linkContracts,
      conversionRate,
    };
  });

  const recentEvents = allEvents
    .filter(isEventAllowed)
    .slice(-20)
    .reverse()
    .map((ev, idx) => {
      const evLink =
        (ev.landingLinkId ? linkById.get(Number(ev.landingLinkId)) : null) ||
        (ev.channel ? linkByCode.get(String(ev.channel).trim()) : null) ||
        null;
      const chName = evLink?.channel || ev.channel || ev.utmSource || "직접 유입";
      const rawName = evLink?.name || ev.campaignName || ev.utmCampaign || "";
      const displayCampaign = evLink?.name && evLink?.channel && !String(evLink.name).startsWith(evLink.channel)
        ? `${evLink.channel} / ${evLink.name}`
        : rawName;

      return {
        id: idx + 1,
        createdAt: ev.createdAt,
        productName: ev.productName || "KCC 홈씨씨 창호",
        channel: chName,
        campaignName: displayCampaign,
        partnerName: evLink?.partnerName || ev.partnerName || "직영",
        ipMasked: "-",
        device: ev.device || "미분류(웹)",
        eventType: ev.eventType,
        eventLabel: isPageView(ev) ? "페이지 방문" : ev.eventType,
      };
    });

  const mobileViews = pageViewEvents.filter((e) => e.device === "모바일").length;
  const pcViews = pageViewEvents.filter((e) => e.device === "PC").length;
  const unknownViews = Math.max(0, totalViews - mobileViews - pcViews);
  const devices = [
    {
      device: "모바일",
      views: mobileViews,
      sharePct: totalViews ? Math.round((mobileViews / totalViews) * 100) : 0,
    },
    {
      device: "PC",
      views: pcViews,
      sharePct: totalViews ? Math.round((pcViews / totalViews) * 100) : 0,
    },
    ...(unknownViews > 0
      ? [
          {
            device: "기존(미분류)",
            views: unknownViews,
            sharePct: totalViews ? Math.round((unknownViews / totalViews) * 100) : 0,
          },
        ]
      : []),
  ];

  return {
    period,
    summary: {
      totalViews,
      totalCustomers,
      quotedCustomers,
      viewedCustomers,
      totalContracts,
      paidContracts,
      totalRevenue,
    },
    trend,
    channels,
    landingLinks,
    products: [],
    devices,
    recentEvents,
  };
}
