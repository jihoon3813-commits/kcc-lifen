import { api } from "../../convex/_generated/api.js";
import {
  authenticateRequest,
  convexClient,
  parseBody,
  setCors,
} from "../_lib/authHelper.js";
import {
  loadEcontractTemplates,
  saveEcontractTemplates,
} from "../_lib/econtractHelper.js";

export default async function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(204).end();

  const auth = await authenticateRequest(req);
  if (!auth) {
    return res.status(401).json({ error: "로그인이 필요하거나 세션이 만료되었습니다." });
  }

  if (req.method === "GET") {
    try {
      const templates = await loadEcontractTemplates(convexClient, api);
      return res.json({ templates });
    } catch (err) {
      console.error("[Vercel Convex] GET /api/contracts/templates error:", err);
      return res.status(500).json({ error: "전자계약 양식을 불러오지 못했습니다." });
    }
  }

  if (req.method === "POST" || req.method === "PUT") {
    const body = parseBody(req) || {};
    const name = String(body.name || "").trim();
    const contentBody = String(body.body || "").trim();
    if (!name) {
      return res.status(400).json({ error: "양식 이름을 입력해 주세요." });
    }
    if (!contentBody) {
      return res.status(400).json({ error: "계약서 본문 내용을 입력해 주세요." });
    }

    try {
      const templates = await loadEcontractTemplates(convexClient, api);
      const id = String(body.id || "").trim() || `tpl_${Date.now()}`;
      const isDefault = Boolean(body.isDefault);
      const idx = templates.findIndex((t) => t.id === id);
      const nowIso = new Date().toISOString();

      const nextItem = {
        id,
        name,
        category: String(body.category || "창호").trim() || "창호",
        version: idx >= 0 ? Number(templates[idx].version || 1) + 1 : 1,
        isDefault,
        active: body.active !== false,
        defaultSpecialTerms: String(body.defaultSpecialTerms || ""),
        body: contentBody,
        updatedAt: nowIso,
      };

      let nextList = templates.map((t) =>
        isDefault ? { ...t, isDefault: false } : { ...t }
      );
      if (idx >= 0) {
        nextList[idx] = nextItem;
      } else {
        nextList.push(nextItem);
      }
      if (!nextList.some((t) => t.isDefault)) {
        nextList[0].isDefault = true;
      }

      const saved = await saveEcontractTemplates(convexClient, api, nextList);
      return res.json({ success: true, template: nextItem, templates: saved });
    } catch (err) {
      console.error("[Vercel Convex] POST /api/contracts/templates error:", err);
      return res.status(500).json({ error: "전자계약 양식 저장에 실패했습니다." });
    }
  }

  if (req.method === "DELETE") {
    const id = String(req.query?.id || "").trim();
    if (!id) {
      return res.status(400).json({ error: "삭제할 양식 ID가 필요합니다." });
    }
    try {
      const templates = await loadEcontractTemplates(convexClient, api);
      if (templates.length <= 1) {
        return res.status(400).json({ error: "최소 1개 이상의 기본 양식은 유지되어야 합니다." });
      }
      const nextList = templates.filter((t) => t.id !== id);
      if (!nextList.some((t) => t.isDefault) && nextList.length > 0) {
        nextList[0].isDefault = true;
      }
      const saved = await saveEcontractTemplates(convexClient, api, nextList);
      return res.json({ success: true, templates: saved });
    } catch (err) {
      console.error("[Vercel Convex] DELETE /api/contracts/templates error:", err);
      return res.status(500).json({ error: "전자계약 양식 삭제에 실패했습니다." });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
