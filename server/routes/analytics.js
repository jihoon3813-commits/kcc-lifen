import express from 'express';
import { convexClient, api } from '../convex.js';
import { requireAuth, checkPartnerAccess } from '../middleware/auth.js';
import { buildAnalyticsOverview } from '../../api/_lib/crmHelper.js';

const router = express.Router();

router.get('/overview', requireAuth, checkPartnerAccess, async (req, res) => {
  try {
    const rawPeriod = String(req.query.period || '30');
    const period = ['all', '1', '7', '30'].includes(rawPeriod) ? rawPeriod : '30';

    const [analytics, custData] = await Promise.all([
      convexClient.query(api.crm.getAnalyticsData, {}),
      convexClient.query(api.crm.listCustomersData, {}),
    ]);

    const { projects: allProjects, landingEvents: allEvents, landingLinks: allLinks, contracts: allContracts } = analytics;
    const { quotes: publishedQuotes, quoteViews, organizations } = custData;

    const partnerNameFilter = req.partnerOrgId
      ? (() => {
          const allowed = new Set();
          const mainOrg = organizations.find((o) => Number(o.orgId) === Number(req.partnerOrgId));
          if (mainOrg) allowed.add(mainOrg.name);
          if (req.user?.org_name) allowed.add(req.user.org_name);
          for (const o of organizations) {
            if (Number(o.parentId) === Number(req.partnerOrgId)) allowed.add(o.name);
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
      isProjectAllowed: (p) => !partnerNameFilter || partnerNameFilter.has(p.partnerName),
      isEventAllowed: (e) => !partnerNameFilter || partnerNameFilter.has(e.partnerName),
    });

    res.json(overview);
  } catch (err) {
    console.error('[Convex] Analytics overview error:', err?.message || 'UNKNOWN');
    res.status(500).json({ error: 'Convex 분석 데이터를 불러오지 못했습니다.' });
  }
});

export default router;
