import { api } from "../../convex/_generated/api.js";
import {
  convexClient,
  setCors,
  authenticateRequest,
} from "../_lib/authHelper.js";
import { isPartnerAllowed, buildAnalyticsOverview } from "../_lib/crmHelper.js";

export default async function handler(req, res) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "GET") return res.status(405).json({ error: "Method Not Allowed" });

  const auth = await authenticateRequest(req);
  if (!auth) {
    return res.status(401).json({ error: "로그인이 필요하거나 세션이 만료되었습니다." });
  }

  try {
    const rawPeriod = String(req.query?.period || "30");
    const period = ["all", "1", "7", "30"].includes(rawPeriod) ? rawPeriod : "30";

    const [analytics, custData] = await Promise.all([
      convexClient.query(api.crm.getAnalyticsData, {}),
      convexClient.query(api.crm.listCustomersData, {}),
    ]);

    const { projects: allProjects, landingEvents: allEvents, landingLinks: allLinks, contracts: allContracts } = analytics;
    const { quotes: publishedQuotes, quoteViews, organizations } = custData;

    const isPartner = auth?.user?.role === "partner";
    const allowedPartnerNames = isPartner
      ? (() => {
          const allowed = new Set();
          const partnerOrgId = auth.user.org_id;
          const mainOrg = organizations.find((o) => Number(o.orgId) === Number(partnerOrgId));
          if (mainOrg) allowed.add(mainOrg.name);
          if (auth.user.org_name) allowed.add(auth.user.org_name);
          for (const o of organizations) {
            if (Number(o.parentId) === Number(partnerOrgId)) allowed.add(o.name);
          }
          return allowed;
        })()
      : null;

    const overview = buildAnalyticsOverview({
      period,
      allProjects,
      allEvents,
      allLinks,
      allContracts,
      publishedQuotes,
      quoteViews,
      isProjectAllowed: (p) => isPartnerAllowed(auth, p, organizations),
      isEventAllowed: (e) => !allowedPartnerNames || allowedPartnerNames.has(e.partnerName),
    });

    return res.status(200).json(overview);
  } catch (err) {
    console.error("Vercel GET /api/analytics/overview error:", err?.message || "UNKNOWN");
    return res.status(500).json({ error: "Convex 분석 데이터를 불러오지 못했습니다." });
  }
}
