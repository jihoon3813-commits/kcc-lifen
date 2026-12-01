import { api } from "../../convex/_generated/api.js";
import { parseNotifyPrefs } from "./notifyPrefsHelper.js";
import {
  resolveMessagingConfig,
  getMessagingChannelStatus,
  dispatchMessage,
} from "../../server/utils/messagingService.js";

function cleanDigits(val) {
  return String(val || "").replace(/\D/g, "");
}

/**
 * Fetch SMS dispatch history from Convex together with auto-loaded
 * non-partner staff recipient list and per-recipient delivery tracking.
 */
export async function getSmsHistoryPayload(convexClient, limit = 200) {
  let history = null;
  let needsConvexDeploy = false;

  const [historyRes, users, cfg] = await Promise.all([
    convexClient.query(api.smsBridge.listHistory, { limit }).catch(async (err) => {
      const msg = String(err?.message || err || "");
      if (msg.includes("Could not find public function") || msg.includes("listHistory")) {
        needsConvexDeploy = true;
        const fallback = await convexClient.query(api.smsBridge.getBridgeStatus, {});
        const recent = Array.isArray(fallback?.recent) ? fallback.recent : [];
        let sent = 0;
        let failed = 0;
        let pending = 0;
        for (const r of recent) {
          if (r.status === "sent") sent += 1;
          else if (r.status === "failed") failed += 1;
          else pending += 1;
        }
        return {
          heartbeat: fallback?.heartbeat || null,
          counts: {
            total: recent.length,
            pending: Math.max(Number(fallback?.pendingCount || 0), pending),
            processing: 0,
            sent,
            failed,
          },
          items: recent.map((r) => ({
            ...r,
            title: "문자 알림",
            message: "",
            provider: "phone_bridge",
            updatedAt: r.sentAt || r.createdAt,
          })),
        };
      }
      throw err;
    }),
    convexClient.query(api.auth.listUsers, { includeInactive: false }),
    resolveMessagingConfig(convexClient, api),
  ]);
  history = historyRes;

  const items = history?.items || [];
  const itemsByPhone = new Map();
  for (const item of items) {
    const digits = cleanDigits(item.receiverPhone);
    if (!digits) continue;
    if (!itemsByPhone.has(digits)) itemsByPhone.set(digits, []);
    itemsByPhone.get(digits).push(item);
  }

  const recipients = (users || [])
    .filter((u) => u && u.active !== false && u.role !== "partner")
    .map((u) => {
      const digits = cleanDigits(u.phone);
      const prefs = parseNotifyPrefs(u.notifyPrefs, u.role);
      const matched = digits ? itemsByPhone.get(digits) || [] : [];
      let sentCount = 0;
      let pendingCount = 0;
      let failedCount = 0;
      for (const row of matched) {
        if (row.status === "sent") sentCount += 1;
        else if (row.status === "failed") failedCount += 1;
        else pendingCount += 1;
      }
      const latestItem = matched[0] || null;
      return {
        userId: u.userId || 0,
        username: u.username,
        name: u.name || u.username || "담당자",
        role: u.role || "consultant",
        orgName: u.orgName || "라이프앤조이",
        phone: u.phone || "",
        phoneDigits: digits,
        hasPhone: digits.length >= 10,
        notifyPrefs: prefs,
        smsEnabledCount:
          (prefs.newCustomer?.sms ? 1 : 0) +
          (prefs.newQuote?.sms ? 1 : 0) +
          (prefs.roughQuoteRequest?.sms ? 1 : 0) +
          (prefs.finalQuoteRequest?.sms ? 1 : 0),
        totalCount: matched.length,
        sentCount,
        pendingCount,
        failedCount,
        latestItem: latestItem
          ? {
              outboxId: latestItem.outboxId,
              status: latestItem.status,
              title: latestItem.title,
              provider: latestItem.provider,
              errorMessage: latestItem.errorMessage,
              createdAt: latestItem.createdAt,
              sentAt: latestItem.sentAt,
            }
          : null,
      };
    });

  const channelStatus = getMessagingChannelStatus(cfg);
  return {
    ok: true,
    needsConvexDeploy,
    heartbeat: history?.heartbeat || null,
    counts: history?.counts || { total: 0, pending: 0, processing: 0, sent: 0, failed: 0 },
    items,
    recipients,
    messaging: {
      enabled: channelStatus.enabled,
      smsProvider: channelStatus.smsProvider,
      smsReady: channelStatus.smsReady,
    },
  };
}

/**
 * Manually resend one or more queued/failed SMS outbox items using current messaging config.
 */
export async function resendSmsOutboxItems(convexClient, outboxIds = []) {
  const ids = (Array.isArray(outboxIds) ? outboxIds : [outboxIds])
    .map((x) => String(x || "").trim())
    .filter(Boolean);
  if (!ids.length) {
    return { ok: false, status: 400, error: "재발송할 항목을 선택해 주세요." };
  }

  const cfg = await resolveMessagingConfig(convexClient, api);
  const channelStatus = getMessagingChannelStatus(cfg);
  if (!cfg.enabled || !channelStatus.smsReady) {
    return {
      ok: false,
      status: 400,
      error: "문자 실발송 설정이 비활성화되어 있거나 연동 정보가 부족합니다. [설정 > 외부 연동]을 확인해 주세요.",
    };
  }

  let succeeded = 0;
  let failed = 0;
  const errors = [];

  for (const outboxId of ids) {
    const doc = await convexClient.query(api.smsBridge.getOutboxItem, { outboxId });
    if (!doc) {
      failed += 1;
      errors.push(`${outboxId}: 이력을 찾을 수 없습니다.`);
      continue;
    }

    if (cfg.smsProvider === "phone_bridge") {
      const res = await convexClient.mutation(api.smsBridge.markOutboxStatus, {
        outboxId,
        status: "pending",
        provider: "phone_bridge",
        incrementAttempts: true,
      });
      if (res?.ok) succeeded += 1;
      else {
        failed += 1;
        errors.push(res?.error || "대기열 재등록 실패");
      }
      continue;
    }

    const res = await dispatchMessage(
      cfg,
      {
        channel: "sms",
        to: doc.receiverPhone,
        recipientName: doc.recipientName || "담당자",
        message: doc.message,
        projectId: doc.projectId || 0,
        quoteId: doc.quoteId || 0,
        quoteType: "수동재발송",
        _skipHistoryLog: true,
      },
      { convexClient, api }
    );

    if (res?.ok && !res?.simulated) {
      await convexClient.mutation(api.smsBridge.markOutboxStatus, {
        outboxId,
        status: "sent",
        provider: res.provider || cfg.smsProvider,
        incrementAttempts: true,
      });
      succeeded += 1;
    } else {
      const errMsg = res?.error || "문자 발송 실패";
      await convexClient.mutation(api.smsBridge.markOutboxStatus, {
        outboxId,
        status: "failed",
        provider: res?.provider || cfg.smsProvider,
        errorMessage: errMsg,
        incrementAttempts: true,
      });
      failed += 1;
      errors.push(errMsg);
    }
  }

  return {
    ok: succeeded > 0,
    status: succeeded > 0 ? 200 : 502,
    smsProvider: cfg.smsProvider,
    succeeded,
    failed,
    message:
      cfg.smsProvider === "phone_bridge"
        ? `${succeeded}건을 폰 브릿지 발송 대기열에 다시 등록했습니다.`
        : `${succeeded}건 재발송 완료${failed ? ` (${failed}건 실패)` : ""}`,
    error: failed && !succeeded ? errors[0] || "재발송에 실패했습니다." : undefined,
  };
}
