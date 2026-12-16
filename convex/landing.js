import { mutation, query } from "./_generated/server.js";
import { v } from "convex/values";

// 1. 랜딩페이지 상담 신청 접수
export const submitConsultation = mutation({
  args: {
    name: v.string(),
    phone: v.string(),
    region: v.string(),
    district: v.optional(v.string()),
    apartment: v.optional(v.string()),
    size: v.optional(v.string()),
    scope: v.optional(v.string()),
    purpose: v.optional(v.string()),
    product: v.optional(v.string()),
    partner: v.optional(v.string()),
    ch: v.optional(v.string()),
    utm_source: v.optional(v.string()),
    utm_medium: v.optional(v.string()),
    utm_campaign: v.optional(v.string()),
    gh60RequestId: v.optional(v.string()),
    gh60Consent: v.optional(v.string()),
    gh60Content: v.optional(v.string()),
    gh60Term: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const gh = args.gh60RequestId !== undefined;
    if (gh && (!/^[a-f0-9]{32}$/.test(args.gh60RequestId) ||
        args.gh60Consent !== 'gh60-20261213-v1' || !['cost', 'measure'].includes(args.purpose))) {
      throw new Error('Invalid GreenHome request');
    }
    const cleanName = args.name.trim();
    const rawDigits = args.phone.replace(/\D/g, "");
    const cleanPhone = rawDigits.length === 11
      ? `${rawDigits.slice(0, 3)}-${rawDigits.slice(3, 7)}-${rawDigits.slice(7)}`
      : `${rawDigits.slice(0, 3)}-${rawDigits.slice(3, 6)}-${rawDigits.slice(6)}`;
    const cleanRegion = args.region.trim();

    const addressParts = [cleanRegion];
    if (args.district && args.district.trim()) addressParts.push(args.district.trim());
    if (args.apartment && args.apartment.trim()) addressParts.push(args.apartment.trim());
    const fullAddress = addressParts.join(" ");

    const now = new Date().toISOString();
    const isMeasure = args.purpose === "measure";
    const purposeLabel = isMeasure ? "무료 방문실측 예약" : "월 납입금 견적상담";

    // 1-1. 중복 접수 체크 (최근 60초 이내 동일 전화번호)
    const sixtySecAgo = new Date(Date.now() - 60000).toISOString();
    const recentProjects = await ctx.db
      .query("projects")
      .withIndex("by_customerPhone", (q) => q.eq("customerPhone", cleanPhone))
      .collect();

    // Retry after a lost response can arrive later than the ordinary 60-second window.
    const retry = gh && recentProjects.find(p => p.gh60RequestId === args.gh60RequestId);
    const recent = retry || recentProjects.find((p) => (p.createdAt || "") >= sixtySecAgo);
    if (gh && recent && (!recent.gh60RequestId || recent.customerName !== cleanName)) {
      return {success:false, recentConflict:true};
    }
    if (recent) {
      return {
        success: true,
        alreadySubmitted: true,
        ...(gh ? {programType:'greenhome'} : {}),
        receiptId: recent.projectId,
        customerName: cleanName,
        phone: cleanPhone,
        purpose: purposeLabel,
        partnerName: recent.partnerName || "직영",
        channel: recent.adChannel || recent.source || "기본 랜딩(직접유입)",
        campaign: recent.adCampaign || args.utm_campaign || "",
        message: "이미 상담 신청이 접수되었습니다. 담당자가 순차적으로 연락드리겠습니다.",
      };
    }

    // 1-2. 고객 정보 조회 및 생성/업데이트
    const existingCustomer = await ctx.db
      .query("customers")
      .withIndex("by_phone", (q) => q.eq("phone", cleanPhone))
      .first();

    if (existingCustomer) {
      await ctx.db.patch(existingCustomer._id, {
        name: cleanName,
        address: fullAddress.length > (existingCustomer.address?.length || 0) ? fullAddress : existingCustomer.address,
        updatedAt: now,
      });
    } else {
      await ctx.db.insert("customers", {
        name: cleanName,
        phone: cleanPhone,
        address: fullAddress,
        marketingAgreed: gh ? false : true,
        createdAt: now,
        updatedAt: now,
      });
    }

    // 1-3. 다음 프로젝트 ID 채번 (최대값 + 1, 최소 3101)
    const allProjects = await ctx.db.query("projects").collect();
    let maxId = 3100;
    for (const p of allProjects) {
      if (p.projectId && p.projectId > maxId) {
        maxId = p.projectId;
      }
    }
    const nextProjectId = maxId + 1;

    // 파트너명 및 유입 채널 결정
    const cleanCh = args.ch ? String(args.ch).trim() : "";
    let matchedLink = null;
    if (cleanCh) {
      matchedLink = await ctx.db
        .query("landingLinks")
        .withIndex("by_code", (q) => q.eq("code", cleanCh))
        .first();
      if (!matchedLink) {
        const allLinks = await ctx.db.query("landingLinks").collect();
        matchedLink =
          allLinks.find((l) => String(l.code || "").trim().toLowerCase() === cleanCh.toLowerCase()) || null;
      }
    } else if (gh) {
      const uSource = String(args.utm_source || "").trim().toLowerCase();
      const uMedium = String(args.utm_medium || "").trim().toLowerCase();
      const uCampaign = String(args.utm_campaign || "").trim().toLowerCase();
      const uContent = String(args.gh60Content || "").trim().toLowerCase();
      if (uSource === "instagram" && uMedium === "paid_social" && uCampaign === "greenhome60" && uContent) {
        const contentMap = {
          ig01_monthly: "vxx25",
          ig02_plan24: "vhxfk",
          ig03_split60: "uf7w9",
          ig04_winter: "j4qkg",
          ig05_measure: "smbca",
          ig06_split60_budget: "atpg6",
          ig07_split60_draft: "kb4n2",
          ig08_split60_move: "pfwzz",
          ig09_plan34: "6ewbg",
        };
        const mappedCode = contentMap[uContent];
        if (mappedCode) {
          matchedLink = await ctx.db
            .query("landingLinks")
            .withIndex("by_code", (q) => q.eq("code", mappedCode))
            .first();
        }
        if (!matchedLink) {
          const allLinks = await ctx.db.query("landingLinks").collect();
          const byUrl = allLinks.filter((l) => String(l.targetUrl || "").toLowerCase().includes(`utm_content=${uContent}`));
          if (byUrl.length === 1) matchedLink = byUrl[0];
        }
      }
    }
    const partnerName = gh && matchedLink?.partnerName ? matchedLink.partnerName
      : args.partner && args.partner !== "직영"
      ? args.partner
      : (matchedLink?.partnerName || "직영");
    const hasAnyGhTracking = Boolean(cleanCh || args.utm_source || args.utm_medium || args.utm_campaign || args.gh60Content);
    let channel = gh ? (hasAnyGhTracking ? "소재 미확인" : "직접 유입") : "기본 랜딩(직접유입)";
    if (matchedLink?.channel) {
      channel = matchedLink.channel;
    } else if (!gh) {
      if (args.utm_source) {
        channel = args.utm_source;
      } else if (cleanCh) {
        channel = cleanCh;
      } else if (partnerName !== "직영") {
        channel = "파트너 전용링크";
      }
    }
    const campaign = matchedLink
      ? (matchedLink.name || matchedLink.campaign || args.utm_campaign || "greenhome60")
      : (gh ? (hasAnyGhTracking ? "소재 미확인" : "직접 유입") : (args.utm_campaign || ""));
    const channelDisplay = campaign && campaign !== channel ? `${channel} (${campaign})` : channel;

    const noteLines = [
      gh ? "[그린홈 60] 온라인 접수" : "[랜딩페이지 온라인 접수]",
      ...(gh ? [
        "• 상담 개인정보 동의: " + now + " (" + args.gh60Consent + ")",
        ...(args.utm_medium ? ["• 매체: " + args.utm_medium] : []),
        ...(args.gh60Content ? ["• 소재: " + args.gh60Content] : []),
        ...(args.gh60Term ? ["• 검색어/그룹: " + args.gh60Term] : [])
      ] : []),
      `• 유입 광고채널: ${channelDisplay}`,
      `• 신청 유형: ${purposeLabel}`,
      `• 고객 성함: ${cleanName}`,
      `• 연락처: ${cleanPhone}`,
      `• 설치 지역: ${fullAddress}`,
      `• 희망 평형: ${args.size || "미선택 / 상담 후 결정"}`,
      `• 교체 공간: ${args.scope || "미선택 / 전체 상담"}`
    ];
    if (partnerName !== "직영") {
      noteLines.push(`• 귀속 파트너: ${partnerName}`);
    }
    const noteText = noteLines.join("\n");

    const isGreen =
      !gh && (
        args.product === "그린리모델링" ||
        cleanCh === "green_remodeling" ||
        (String(matchedLink?.targetUrl || "").includes("/green") && !String(matchedLink?.targetUrl || "").includes("/green60")) ||
        String(args.scope || "").includes("[그린리모델링]")
      );
    const productCategory = gh ? "그린홈60" : args.product ? String(args.product).trim() : (isGreen ? "그린리모델링" : "창호");

    // 1-4. projects 테이블 삽입
    await ctx.db.insert("projects", {
      projectId: nextProjectId,
      customerName: cleanName,
      customerPhone: cleanPhone,
      customerAddress: fullAddress,
      ...(gh ? {gh60RequestId:args.gh60RequestId, gh60Consent:args.gh60Consent, gh60ConsentedAt:now} : {}),
      title: gh ? `[그린홈 60] ${cleanName} 고객 ${isMeasure ? "실측 상담" : "분납·할인 상담"}` : `${cleanName} 고객 ${productCategory === "그린리모델링" ? "그린리모델링 상담" : `창호 ${isMeasure ? "실측예약" : "렌탈상담"}`}`,
      product: productCategory,
      status: "신규접수",
      label: isMeasure ? "실측요청" : "상담요청",
      source: matchedLink?.code || cleanCh || channel,
      adChannel: channel,
      adCampaign: campaign || undefined,
      landingLinkId: matchedLink?.linkId,
      partnerName: partnerName,
      ownerName: "미배정",
      note: noteText,
      createdAt: now,
      updatedAt: now,
    });

    // 1-5. consultations 메모 삽입
    await ctx.db.insert("consultations", {
      projectId: nextProjectId,
      authorName: "랜딩시스템",
      type: "notes",
      content: `${gh ? "[그린홈 60] " : ""}${purposeLabel} 온라인 접수 완료\n유입 채널: ${channelDisplay}\n지역: ${fullAddress}\n희망평형: ${args.size || "미정"}\n희망공간: ${args.scope || "미정"}`,
      isImportant: true,
      createdAt: now,
    });

    // 1-6. customerConsultRequests 삽입
    await ctx.db.insert("customerConsultRequests", {
      name: cleanName,
      phone: cleanPhone,
      address: fullAddress,
      product: productCategory,
      status: "신규접수",
      source: channelDisplay,
      createdAt: now,
    });

    return {
      success: true,
      receiptId: nextProjectId,
      ...(gh ? {programType:'greenhome', alreadySubmitted:false} : {}),
      customerName: cleanName,
      phone: cleanPhone,
      purpose: purposeLabel,
      partnerName,
      channel,
      campaign,
      message: "상담 신청이 성공적으로 접수되었습니다. 담당자가 빠른 시일 내에 연락드리겠습니다.",
    };
  },
});

// 2. 기본 정보 조회
export const getInfo = query({
  args: {
    partner: v.optional(v.string()),
    ch: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const cleanCh = args.ch ? String(args.ch).trim() : "";
    let matchedLink = null;
    if (cleanCh) {
      matchedLink = await ctx.db
        .query("landingLinks")
        .withIndex("by_code", (q) => q.eq("code", cleanCh))
        .first();
    }

    const resolvedPartnerName =
      args.partner && args.partner !== "직영"
        ? args.partner
        : (matchedLink?.partnerName && matchedLink.partnerName !== "직영"
            ? matchedLink.partnerName
            : undefined);

    let partnerObj = null;
    if (resolvedPartnerName) {
      const org = await ctx.db
        .query("organizations")
        .withIndex("by_name", (q) => q.eq("name", resolvedPartnerName))
        .first();
      if (org) {
        partnerObj = {
          name: org.name,
          code: org.code,
          phone: org.phone,
        };
      }
    }

    return {
      brand: "KCC 홈씨씨 창호 렌탈",
      company: "(주)라이프앤조이",
      tel: "1588-0883",
      partner: partnerObj || (resolvedPartnerName ? { name: resolvedPartnerName } : null),
      channel: matchedLink?.channel || cleanCh || "기본 랜딩",
    };
  },
});
