import { query, mutation } from "./_generated/server.js";
import { v } from "convex/values";

const MESSAGING_SETTING_KEY = "integrations_messaging";
const HEARTBEAT_SETTING_KEY = "sms_bridge_heartbeat";

function normalizePhoneDigits(raw) {
  let digits = String(raw || "").replace(/\D/g, "");
  if (digits.startsWith("82") && digits.length >= 11) {
    digits = "0" + digits.slice(2);
  } else if (digits.startsWith("10") && (digits.length === 9 || digits.length === 10)) {
    digits = "0" + digits;
  }
  return digits;
}

function formatPhoneDisplay(raw) {
  const d = normalizePhoneDigits(raw);
  if (!d) return String(raw || "").trim();
  if (d.length === 11) return `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
  if (d.length === 10 && d.startsWith("02")) return `${d.slice(0, 2)}-${d.slice(2, 6)}-${d.slice(6)}`;
  if (d.length === 10) return `${d.slice(0, 3)}-${d.slice(3, 6)}-${d.slice(6)}`;
  if (d.length === 9 && d.startsWith("02")) return `${d.slice(0, 2)}-${d.slice(2, 5)}-${d.slice(5)}`;
  if (d.length === 8) return `${d.slice(0, 4)}-${d.slice(4)}`;
  return d;
}

async function upsertSmsThread(ctx, { phone, message, direction, timestamp, deviceName, incrementUnread }) {
  const normPhone = normalizePhoneDigits(phone);
  if (!normPhone) return null;
  const now = Date.now();
  const existing = await ctx.db
    .query("smsThreads")
    .withIndex("by_phone", (q) => q.eq("phone", normPhone))
    .first();

  if (existing) {
    const isNewer = timestamp >= (existing.lastTimestamp || 0);
    await ctx.db.patch(existing._id, {
      displayPhone: formatPhoneDisplay(normPhone),
      lastMessage: isNewer ? message : existing.lastMessage,
      lastDirection: isNewer ? direction : existing.lastDirection,
      lastTimestamp: isNewer ? timestamp : existing.lastTimestamp,
      unreadCount: incrementUnread ? (existing.unreadCount || 0) + 1 : (existing.unreadCount || 0),
      deviceName: deviceName || existing.deviceName,
      updatedAt: now,
    });
    return existing._id;
  }

  return await ctx.db.insert("smsThreads", {
    phone: normPhone,
    displayPhone: formatPhoneDisplay(normPhone),
    lastMessage: message,
    lastDirection: direction,
    lastTimestamp: timestamp,
    unreadCount: incrementUnread ? 1 : 0,
    deviceName: deviceName || undefined,
    updatedAt: now,
  });
}

async function syncSmsMessageToThread(ctx, {
  phone,
  rawPhone,
  direction,
  message,
  source,
  status,
  outboxId,
  senderName,
  deviceName,
  errorMessage,
  timestamp,
}) {
  const normPhone = normalizePhoneDigits(phone);
  const trimmedMsg = String(message || "").trim();
  if (!normPhone || normPhone.length < 8 || !trimmedMsg) return null;

  const ts = Number(timestamp || 0) > 0 ? Number(timestamp) : Date.now();
  const now = Date.now();

  await ctx.db.insert("smsMessages", {
    phone: normPhone,
    rawPhone: rawPhone ? String(rawPhone).trim() : undefined,
    direction,
    message: trimmedMsg,
    source,
    status,
    outboxId: outboxId || undefined,
    senderName: senderName || undefined,
    deviceName: deviceName || undefined,
    errorMessage: errorMessage || undefined,
    timestamp: ts,
    createdAt: now,
  });

  await upsertSmsThread(ctx, {
    phone: normPhone,
    message: trimmedMsg,
    direction,
    timestamp: ts,
    deviceName,
    incrementUnread: direction === "inbound",
  });

  return normPhone;
}

async function readBridgeSecret(ctx) {
  const doc = await ctx.db
    .query("appSettings")
    .withIndex("by_key", (q) => q.eq("key", MESSAGING_SETTING_KEY))
    .first();
  if (!doc?.value) return "";
  try {
    const parsed = JSON.parse(doc.value);
    return String(parsed?.bridgeSecret || "").trim();
  } catch {
    return "";
  }
}

async function upsertHeartbeat(ctx, { deviceName, appVersion, now }) {
  const existing = await ctx.db
    .query("appSettings")
    .withIndex("by_key", (q) => q.eq("key", HEARTBEAT_SETTING_KEY))
    .first();
  const payload = JSON.stringify({
    deviceName: deviceName || existing?.deviceName || "Android Phone",
    appVersion: appVersion || "",
    lastPollAt: now,
  });
  const iso = new Date(now).toISOString();
  if (existing) {
    await ctx.db.patch(existing._id, { value: payload, updatedAt: iso });
  } else {
    await ctx.db.insert("appSettings", {
      key: HEARTBEAT_SETTING_KEY,
      value: payload,
      updatedAt: iso,
    });
  }
}

export const enqueueOutbox = mutation({
  args: {
    receiverPhone: v.string(),
    title: v.optional(v.string()),
    message: v.string(),
    projectId: v.optional(v.number()),
    quoteId: v.optional(v.number()),
    recipientName: v.optional(v.string()),
    createdBy: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const id = await ctx.db.insert("smsOutbox", {
      receiverPhone: String(args.receiverPhone || "").trim(),
      title: args.title ? String(args.title).trim() : undefined,
      message: String(args.message || "").trim(),
      status: "pending",
      provider: "phone_bridge",
      projectId: args.projectId,
      quoteId: args.quoteId,
      recipientName: args.recipientName,
      createdBy: args.createdBy,
      attempts: 0,
      createdAt: now,
      updatedAt: now,
    });
    await syncSmsMessageToThread(ctx, {
      phone: args.receiverPhone,
      rawPhone: args.receiverPhone,
      direction: "outbound",
      message: args.message,
      source: "web_outbound",
      status: "pending",
      outboxId: String(id),
      senderName: args.createdBy || "웹 발송",
      timestamp: now,
    });
    return { outboxId: String(id), status: "pending", createdAt: now };
  },
});

export const pollOutbox = mutation({
  args: {
    secret: v.string(),
    deviceName: v.optional(v.string()),
    appVersion: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const configured = await readBridgeSecret(ctx);
    const incoming = String(args.secret || "").trim();
    if (!configured || incoming !== configured) {
      return {
        ok: false,
        error: "브릿지 시크릿 키가 일치하지 않습니다.",
        jobs: [],
        serverNow: now,
        recentOutbounds: [],
      };
    }

    await upsertHeartbeat(ctx, {
      deviceName: args.deviceName ? String(args.deviceName).trim() : "",
      appVersion: args.appVersion ? String(args.appVersion).trim() : "",
      now,
    });

    // Stale processing recovery (> 60s)
    const staleProcessing = await ctx.db
      .query("smsOutbox")
      .withIndex("by_status", (q) => q.eq("status", "processing"))
      .take(10);
    for (const row of staleProcessing) {
      if (now - (row.updatedAt || row.createdAt || 0) > 60_000) {
        if ((row.attempts || 0) >= 3) {
          await ctx.db.patch(row._id, {
            status: "failed",
            errorMessage: "폰 브릿지 응답 시간 초과",
            updatedAt: now,
          });
        } else {
          await ctx.db.patch(row._id, {
            status: "pending",
            updatedAt: now,
          });
        }
      }
    }

    const pending = await ctx.db
      .query("smsOutbox")
      .withIndex("by_status", (q) => q.eq("status", "pending"))
      .take(5);

    const jobs = [];
    for (const job of pending) {
      await ctx.db.patch(job._id, {
        status: "processing",
        attempts: (job.attempts || 0) + 1,
        deviceName: args.deviceName ? String(args.deviceName).trim() : job.deviceName,
        updatedAt: now,
      });
      const msgDoc = await ctx.db
        .query("smsMessages")
        .withIndex("by_outboxId", (q) => q.eq("outboxId", String(job._id)))
        .first();
      if (msgDoc) {
        await ctx.db.patch(msgDoc._id, {
          status: "processing",
          deviceName: args.deviceName ? String(args.deviceName).trim() : msgDoc.deviceName,
        });
      }
      jobs.push({
        outboxId: String(job._id),
        receiverPhone: job.receiverPhone,
        title: job.title || "",
        message: job.message,
      });
    }

    const recentSent = await ctx.db
      .query("smsOutbox")
      .withIndex("by_createdAt")
      .order("desc")
      .take(60);
    const recentOutbounds = recentSent
      .filter((r) => r.status === "sent" && (r.sentAt || r.createdAt))
      .slice(0, 30)
      .map((r) => ({
        phone: normalizePhoneDigits(r.receiverPhone),
        sentAt: r.sentAt || r.createdAt,
      }))
      .filter((r) => r.phone.length >= 8);

    return {
      ok: true,
      error: null,
      jobs,
      serverNow: now,
      recentOutbounds,
    };
  },
});

export const ackOutbox = mutation({
  args: {
    secret: v.string(),
    outboxId: v.string(),
    success: v.boolean(),
    errorMessage: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const configured = await readBridgeSecret(ctx);
    const incoming = String(args.secret || "").trim();
    if (!configured || incoming !== configured) {
      return { ok: false, error: "브릿지 시크릿 키가 일치하지 않습니다." };
    }

    const normalizedId = ctx.db.normalizeId("smsOutbox", String(args.outboxId || "").trim());
    if (!normalizedId) {
      return { ok: false, error: "유효하지 않은 outboxId입니다." };
    }

    const doc = await ctx.db.get(normalizedId);
    if (!doc) {
      return { ok: false, error: "대기열 항목을 찾을 수 없습니다." };
    }

    await ctx.db.patch(normalizedId, {
      status: args.success ? "sent" : "failed",
      sentAt: args.success ? now : doc.sentAt,
      errorMessage: args.success
        ? undefined
        : String(args.errorMessage || "휴대폰 발송 실패").trim(),
      updatedAt: now,
    });

    const msgDoc = await ctx.db
      .query("smsMessages")
      .withIndex("by_outboxId", (q) => q.eq("outboxId", String(normalizedId)))
      .first();
    if (msgDoc) {
      await ctx.db.patch(msgDoc._id, {
        status: args.success ? "sent" : "failed",
        errorMessage: args.success
          ? undefined
          : String(args.errorMessage || "휴대폰 발송 실패").trim(),
      });
    }

    return { ok: true };
  },
});

export const syncMessages = mutation({
  args: {
    secret: v.string(),
    deviceName: v.optional(v.string()),
    count: v.optional(v.number()),
    items: v.optional(
      v.array(
        v.object({
          direction: v.string(),
          phone: v.string(),
          message: v.string(),
          timestamp: v.optional(v.number()),
        })
      )
    ),
  },
  handler: async (ctx, args) => {
    const configured = await readBridgeSecret(ctx);
    const incoming = String(args.secret || "").trim();
    if (!configured || incoming !== configured) {
      return { ok: false, synced: 0, error: "브릿지 시크릿 키가 일치하지 않습니다." };
    }

    const now = Date.now();
    const deviceName = args.deviceName ? String(args.deviceName).trim() : undefined;
    const list = Array.isArray(args.items) ? args.items : [];
    let synced = 0;
    const newInboundItems = [];

    for (const item of list) {
      const normPhone = normalizePhoneDigits(item.phone);
      const trimmedMsg = String(item.message || "").trim();
      if (!normPhone || normPhone.length < 8 || !trimmedMsg) continue;

      const direction = item.direction === "outbound" ? "outbound" : "inbound";
      const ts = Number(item.timestamp || 0) > 0 ? Number(item.timestamp) : now;

      const nearby = await ctx.db
        .query("smsMessages")
        .withIndex("by_phone_and_timestamp", (q) =>
          q.eq("phone", normPhone).gte("timestamp", ts - 120_000).lte("timestamp", ts + 120_000)
        )
        .take(30);

      const isDup = nearby.some(
        (m) => m.direction === direction && m.message.trim() === trimmedMsg
      );
      if (isDup) continue;

      await syncSmsMessageToThread(ctx, {
        phone: normPhone,
        rawPhone: item.phone,
        direction,
        message: trimmedMsg,
        source: direction === "inbound" ? "phone_inbound" : "phone_outbound",
        status: direction === "inbound" ? "received" : "sent",
        deviceName,
        timestamp: ts,
      });
      synced += 1;

      if (direction === "inbound") {
        const formatted =
          normPhone.length === 11
            ? `${normPhone.slice(0, 3)}-${normPhone.slice(3, 7)}-${normPhone.slice(7)}`
            : normPhone.length === 10
              ? `${normPhone.slice(0, 3)}-${normPhone.slice(3, 6)}-${normPhone.slice(6)}`
              : normPhone;
        const matchedProj =
          (await ctx.db
            .query("projects")
            .withIndex("by_customerPhone", (q) => q.eq("customerPhone", formatted))
            .first()) ||
          (await ctx.db
            .query("projects")
            .withIndex("by_customerPhone", (q) => q.eq("customerPhone", normPhone))
            .first());
        newInboundItems.push({
          phone: formatted,
          rawPhone: item.phone,
          message: trimmedMsg,
          customerName: matchedProj?.customerName || "",
          projectId: matchedProj?.projectId || null,
          timestamp: ts,
        });
      }
    }

    return { ok: true, synced, newInboundItems };
  },
});

export const getBridgeStatus = query({
  args: {},
  handler: async (ctx) => {
    const hbDoc = await ctx.db
      .query("appSettings")
      .withIndex("by_key", (q) => q.eq("key", HEARTBEAT_SETTING_KEY))
      .first();

    let heartbeat = null;
    if (hbDoc?.value) {
      try {
        heartbeat = JSON.parse(hbDoc.value);
      } catch {
        heartbeat = null;
      }
    }

    const pendingRows = await ctx.db
      .query("smsOutbox")
      .withIndex("by_status", (q) => q.eq("status", "pending"))
      .take(50);

    const recentRows = await ctx.db
      .query("smsOutbox")
      .withIndex("by_createdAt")
      .order("desc")
      .take(10);

    return {
      heartbeat,
      pendingCount: pendingRows.length,
      recent: recentRows.map((r) => ({
        outboxId: String(r._id),
        receiverPhone: r.receiverPhone,
        recipientName: r.recipientName || "",
        status: r.status,
        errorMessage: r.errorMessage || "",
        createdAt: r.createdAt,
        sentAt: r.sentAt || null,
      })),
    };
  },
});

export const logDirectSms = mutation({
  args: {
    receiverPhone: v.string(),
    title: v.optional(v.string()),
    message: v.string(),
    status: v.string(), // 'sent' | 'failed'
    provider: v.optional(v.string()),
    errorMessage: v.optional(v.string()),
    projectId: v.optional(v.number()),
    quoteId: v.optional(v.number()),
    recipientName: v.optional(v.string()),
    createdBy: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const safeStatus = args.status === "sent" ? "sent" : "failed";
    const id = await ctx.db.insert("smsOutbox", {
      receiverPhone: String(args.receiverPhone || "").trim(),
      title: args.title ? String(args.title).trim() : undefined,
      message: String(args.message || "").trim(),
      status: safeStatus,
      provider: args.provider ? String(args.provider).trim() : "api",
      errorMessage: args.errorMessage ? String(args.errorMessage).trim() : undefined,
      projectId: args.projectId,
      quoteId: args.quoteId,
      recipientName: args.recipientName,
      createdBy: args.createdBy,
      attempts: 1,
      createdAt: now,
      updatedAt: now,
      sentAt: safeStatus === "sent" ? now : undefined,
    });
    return { outboxId: String(id), status: safeStatus, createdAt: now };
  },
});

export const listHistory = query({
  args: {
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = Math.min(Math.max(Number(args.limit || 200), 1), 300);
    const hbDoc = await ctx.db
      .query("appSettings")
      .withIndex("by_key", (q) => q.eq("key", HEARTBEAT_SETTING_KEY))
      .first();

    let heartbeat = null;
    if (hbDoc?.value) {
      try {
        heartbeat = JSON.parse(hbDoc.value);
      } catch {
        heartbeat = null;
      }
    }

    const rows = await ctx.db
      .query("smsOutbox")
      .withIndex("by_createdAt")
      .order("desc")
      .take(limit);

    const counts = {
      total: rows.length,
      pending: 0,
      processing: 0,
      sent: 0,
      failed: 0,
    };

    const items = rows.map((r) => {
      const st = r.status || "pending";
      if (st === "pending") counts.pending += 1;
      else if (st === "processing") counts.processing += 1;
      else if (st === "sent") counts.sent += 1;
      else if (st === "failed") counts.failed += 1;
      return {
        outboxId: String(r._id),
        receiverPhone: r.receiverPhone,
        recipientName: r.recipientName || "",
        title: r.title || "",
        message: r.message || "",
        status: st,
        provider: r.provider || "phone_bridge",
        projectId: r.projectId ?? null,
        quoteId: r.quoteId ?? null,
        createdBy: r.createdBy || "",
        deviceName: r.deviceName || "",
        errorMessage: r.errorMessage || "",
        attempts: r.attempts || 0,
        createdAt: r.createdAt,
        updatedAt: r.updatedAt,
        sentAt: r.sentAt || null,
      };
    });

    return {
      heartbeat,
      counts,
      items,
    };
  },
});

export const getOutboxItem = query({
  args: {
    outboxId: v.string(),
  },
  handler: async (ctx, args) => {
    const normalizedId = ctx.db.normalizeId("smsOutbox", String(args.outboxId || "").trim());
    if (!normalizedId) return null;
    const doc = await ctx.db.get(normalizedId);
    if (!doc) return null;
    return {
      outboxId: String(doc._id),
      receiverPhone: doc.receiverPhone,
      recipientName: doc.recipientName || "",
      title: doc.title || "",
      message: doc.message || "",
      status: doc.status,
      provider: doc.provider || "phone_bridge",
      projectId: doc.projectId ?? null,
      quoteId: doc.quoteId ?? null,
      createdBy: doc.createdBy || "",
      attempts: doc.attempts || 0,
      createdAt: doc.createdAt,
      updatedAt: doc.updatedAt,
      sentAt: doc.sentAt || null,
    };
  },
});

export const markOutboxStatus = mutation({
  args: {
    outboxId: v.string(),
    status: v.string(),
    provider: v.optional(v.string()),
    errorMessage: v.optional(v.string()),
    incrementAttempts: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const normalizedId = ctx.db.normalizeId("smsOutbox", String(args.outboxId || "").trim());
    if (!normalizedId) {
      return { ok: false, error: "유효하지 않은 outboxId입니다." };
    }
    const doc = await ctx.db.get(normalizedId);
    if (!doc) {
      return { ok: false, error: "발송 이력을 찾을 수 없습니다." };
    }
    const now = Date.now();
    const safeStatus = ["pending", "processing", "sent", "failed"].includes(args.status)
      ? args.status
      : "pending";
    const patch = {
      status: safeStatus,
      updatedAt: now,
    };
    if (args.provider) patch.provider = args.provider;
    if (args.incrementAttempts) patch.attempts = (doc.attempts || 0) + 1;
    if (safeStatus === "sent") {
      patch.sentAt = now;
      patch.errorMessage = undefined;
    } else if (safeStatus === "pending") {
      patch.errorMessage = undefined;
    } else if (args.errorMessage !== undefined) {
      patch.errorMessage = String(args.errorMessage || "").trim() || undefined;
    }
    await ctx.db.patch(normalizedId, patch);
    const msgDoc = await ctx.db
      .query("smsMessages")
      .withIndex("by_outboxId", (q) => q.eq("outboxId", String(normalizedId)))
      .first();
    if (msgDoc) {
      await ctx.db.patch(msgDoc._id, {
        status: safeStatus,
        errorMessage: safeStatus === "sent" || safeStatus === "pending" ? undefined : patch.errorMessage,
      });
    }
    return { ok: true, outboxId: String(normalizedId), status: safeStatus };
  },
});

export const deleteOutboxItem = mutation({
  args: {
    outboxId: v.string(),
  },
  handler: async (ctx, args) => {
    const normalizedId = ctx.db.normalizeId("smsOutbox", String(args.outboxId || "").trim());
    if (!normalizedId) {
      return { ok: false, error: "유효하지 않은 outboxId입니다." };
    }
    const doc = await ctx.db.get(normalizedId);
    if (!doc) {
      return { ok: false, error: "발송 이력을 찾을 수 없습니다." };
    }
    await ctx.db.delete(normalizedId);
    return { ok: true, deleted: true };
  },
});

export const listThreads = query({
  args: {
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = Math.min(Math.max(Number(args.limit || 150), 1), 300);
    const hbDoc = await ctx.db
      .query("appSettings")
      .withIndex("by_key", (q) => q.eq("key", HEARTBEAT_SETTING_KEY))
      .first();

    let heartbeat = null;
    if (hbDoc?.value) {
      try {
        heartbeat = JSON.parse(hbDoc.value);
      } catch {
        heartbeat = null;
      }
    }

    const rows = await ctx.db
      .query("smsThreads")
      .withIndex("by_lastTimestamp")
      .order("desc")
      .take(limit);

    let totalUnread = 0;
    const threads = rows.map((t) => {
      const unread = Number(t.unreadCount || 0);
      totalUnread += unread;
      return {
        id: String(t._id),
        phone: t.phone,
        displayPhone: t.displayPhone || formatPhoneDisplay(t.phone),
        lastMessage: t.lastMessage || "",
        lastDirection: t.lastDirection || "inbound",
        lastTimestamp: t.lastTimestamp || t.updatedAt,
        unreadCount: unread,
        deviceName: t.deviceName || "",
        updatedAt: t.updatedAt,
      };
    });

    return { threads, totalUnread, heartbeat };
  },
});

export const listThreadMessages = query({
  args: {
    phone: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const normPhone = normalizePhoneDigits(args.phone);
    if (!normPhone) return { phone: "", displayPhone: "", messages: [] };
    const limit = Math.min(Math.max(Number(args.limit || 200), 1), 400);

    const rows = await ctx.db
      .query("smsMessages")
      .withIndex("by_phone_and_timestamp", (q) => q.eq("phone", normPhone))
      .order("desc")
      .take(limit);

    const messages = rows.reverse().map((m) => ({
      id: String(m._id),
      phone: m.phone,
      direction: m.direction,
      message: m.message,
      source: m.source,
      status: m.status,
      outboxId: m.outboxId || null,
      senderName: m.senderName || "",
      deviceName: m.deviceName || "",
      errorMessage: m.errorMessage || "",
      timestamp: m.timestamp,
    }));

    return {
      phone: normPhone,
      displayPhone: formatPhoneDisplay(normPhone),
      messages,
    };
  },
});

export const markThreadRead = mutation({
  args: {
    phone: v.string(),
  },
  handler: async (ctx, args) => {
    const normPhone = normalizePhoneDigits(args.phone);
    if (!normPhone) return { ok: false };
    const thread = await ctx.db
      .query("smsThreads")
      .withIndex("by_phone", (q) => q.eq("phone", normPhone))
      .first();
    if (thread && (thread.unreadCount || 0) > 0) {
      await ctx.db.patch(thread._id, { unreadCount: 0 });
    }
    return { ok: true, phone: normPhone };
  },
});

export const sendInquiryMessage = mutation({
  args: {
    phone: v.string(),
    message: v.string(),
    senderName: v.optional(v.string()),
    recipientName: v.optional(v.string()),
    projectId: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const normPhone = normalizePhoneDigits(args.phone);
    const trimmedMsg = String(args.message || "").trim();
    if (!normPhone || normPhone.length < 8) {
      return { ok: false, error: "올바른 수신 전화번호를 입력해 주세요." };
    }
    if (!trimmedMsg) {
      return { ok: false, error: "문자 내용을 입력해 주세요." };
    }

    const now = Date.now();
    const displayPhone = formatPhoneDisplay(normPhone);
    const outboxId = await ctx.db.insert("smsOutbox", {
      receiverPhone: displayPhone,
      message: trimmedMsg,
      status: "pending",
      provider: "phone_bridge",
      projectId: args.projectId,
      recipientName: args.recipientName,
      createdBy: args.senderName || "문의관리",
      attempts: 0,
      createdAt: now,
      updatedAt: now,
    });

    await syncSmsMessageToThread(ctx, {
      phone: normPhone,
      rawPhone: displayPhone,
      direction: "outbound",
      message: trimmedMsg,
      source: "web_outbound",
      status: "pending",
      outboxId: String(outboxId),
      senderName: args.senderName || "문의관리",
      timestamp: now,
    });

    // Ensure thread unreadCount is cleared when admin replies
    const thread = await ctx.db
      .query("smsThreads")
      .withIndex("by_phone", (q) => q.eq("phone", normPhone))
      .first();
    if (thread && (thread.unreadCount || 0) > 0) {
      await ctx.db.patch(thread._id, { unreadCount: 0 });
    }

    return {
      ok: true,
      outboxId: String(outboxId),
      phone: normPhone,
      displayPhone,
      createdAt: now,
    };
  },
});
