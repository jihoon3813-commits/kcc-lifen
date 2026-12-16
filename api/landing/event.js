import { api } from "../../convex/_generated/api.js";
import { convexClient as client } from "../_lib/authHelper.js";

function resolveEventDevice(req, bodyDevice) {
  if (bodyDevice === "모바일" || bodyDevice === "PC") return bodyDevice;
  const ua = String(req.headers?.["user-agent"] || "");
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|Tablet/i.test(ua)
    ? "모바일"
    : "PC";
}

function isPrefetchOrBot(req) {
  const purpose = String(req.headers?.["sec-purpose"] || req.headers?.["purpose"] || req.headers?.["x-moz"] || "").toLowerCase();
  if (purpose.includes("prefetch") || purpose.includes("prerender")) return true;
  const ua = String(req.headers?.["user-agent"] || "");
  return /bot|crawl|spider|slurp|headless|lighthouse|pingdom|uptimerobot|prerender/i.test(ua);
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ success: false, recorded: false, error: "Method Not Allowed" });
  }

  if (isPrefetchOrBot(req)) {
    return res.status(200).json({ success: true, recorded: false, ignored: true });
  }

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const rawCode = body.ch ? String(body.ch).trim() : (body.link ? String(body.link).trim() : undefined);
    const requestId = body.requestId ? String(body.requestId).trim() : (req.headers?.["x-request-id"] ? String(req.headers["x-request-id"]).trim() : (req.headers?.["x-page-view-id"] ? String(req.headers["x-page-view-id"]).trim() : undefined));
    const result = await client.mutation(api.crm.recordLandingEvent, {
      eventType: String(body.event_type || "page_view"),
      productName: body.product_name ? String(body.product_name) : "KCC 홈씨씨 창호",
      ch: rawCode,
      channel: rawCode || (body.utm_source ? String(body.utm_source).trim() : undefined),
      partnerName: body.partner ? String(body.partner) : "직영",
      campaignName: body.utm_campaign ? String(body.utm_campaign) : undefined,
      utmSource: body.utm_source ? String(body.utm_source) : undefined,
      utmMedium: body.utm_medium ? String(body.utm_medium) : undefined,
      utmCampaign: body.utm_campaign ? String(body.utm_campaign) : undefined,
      utmContent: body.utm_content ? String(body.utm_content) : undefined,
      device: resolveEventDevice(req, body.device ? String(body.device).trim() : ""),
      requestId,
    });
    return res.status(200).json({
      success: true,
      recorded: Boolean(result?.recorded),
      deduplicated: Boolean(result?.deduplicated),
    });
  } catch (err) {
    console.error("Landing event record error:", err?.code || err?.name || "MUTATION_FAILED");
    return res.status(500).json({ success: false, recorded: false, error: "이벤트 기록 실패" });
  }
}
