import { api } from "../../convex/_generated/api.js";
import {
  convexClient,
  setCors,
  parseBody,
  authenticateRequest,
} from "../_lib/authHelper.js";

export default async function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(204).end();

  const auth = await authenticateRequest(req);
  if (!auth) {
    return res.status(401).json({ error: "로그인이 필요하거나 세션이 만료되었습니다." });
  }

  try {
    if (req.method === "GET") {
      const storageId = String(req.query?.storageId || "").trim();
      if (!storageId) {
        return res.status(400).json({ error: "storageId가 필요합니다." });
      }
      const url = await convexClient.query(api.settings.getStorageFileUrl, { storageId });
      if (!url) {
        return res.status(404).json({ error: "첨부 파일을 찾을 수 없습니다." });
      }
      if (String(req.query?.redirect || "") === "1") {
        return res.redirect(302, url);
      }
      return res.status(200).json({ ok: true, storageId, url });
    }

    if (req.method === "POST") {
      const body = parseBody(req) || {};
      const storageId = String(body.storageId || "").trim();
      if (storageId) {
        const url = await convexClient.query(api.settings.getStorageFileUrl, { storageId });
        if (!url) {
          return res.status(404).json({ error: "업로드된 파일 URL을 조회할 수 없습니다." });
        }
        return res.status(200).json({ ok: true, storageId, url });
      }
      const uploadUrl = await convexClient.mutation(api.settings.generateUploadUrl, {});
      return res.status(200).json({ ok: true, uploadUrl });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error("[Convex] /api/contracts/upload-doc error:", err);
    return res.status(500).json({ error: "첨부파일 처리 중 오류가 발생했습니다." });
  }
}
