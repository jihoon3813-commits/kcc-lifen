import express from 'express';
import { convexClient, api } from '../convex.js';
import { requireAuth, requireMenu } from '../middleware/auth.js';
import {
  getSmsHistoryPayload,
  resendSmsOutboxItems,
} from '../../api/_lib/smsHistoryHelper.js';
import { notifyInboundSmsInquiry } from '../../api/_lib/discordHelper.js';

const router = express.Router();

function extractSecret(req) {
  return String(req.headers['x-bridge-secret'] || req.body?.secret || '').trim();
}

function requireInquiriesOrSettings(req, res, next) {
  const user = req.user;
  if (!user) return res.status(401).json({ ok: false, error: '로그인이 필요합니다.' });
  const menus = Array.isArray(user.allowed_menus) ? user.allowed_menus : [];
  if (user.role === 'hq_admin' || menus.includes('inquiries') || menus.includes('settings')) {
    return next();
  }
  return res.status(403).json({ ok: false, error: '문의관리 메뉴 접근 권한이 없습니다.' });
}

function normalizeSyncItems(body) {
  const rawItems = Array.isArray(body?.items)
    ? body.items
    : Array.isArray(body?.messages)
      ? body.messages
      : [];
  return rawItems
    .map((it) => ({
      direction: String(it?.direction || 'inbound') === 'outbound' ? 'outbound' : 'inbound',
      phone: String(it?.phone || it?.address || '').trim(),
      message: String(it?.message || it?.body || '').trim(),
      timestamp: Number(it?.timestamp || 0) > 0 ? Number(it.timestamp) : undefined,
    }))
    .filter((it) => it.phone && it.message);
}

router.post('/poll', async (req, res) => {
  try {
    const body = req.body || {};
    const result = await convexClient.mutation(api.smsBridge.pollOutbox, {
      secret: extractSecret(req),
      deviceName: typeof body.deviceName === 'string' ? body.deviceName.trim() : undefined,
      appVersion: typeof body.appVersion === 'string' ? body.appVersion.trim() : undefined,
    });
    return res.status(result.ok ? 200 : 401).json(result);
  } catch (err) {
    return res.status(500).json({ ok: false, error: err?.message || 'Poll failed', jobs: [] });
  }
});

router.post('/ack', async (req, res) => {
  try {
    const body = req.body || {};
    const outboxId = String(body.outboxId || '').trim();
    if (!outboxId) {
      return res.status(400).json({ ok: false, error: 'outboxId is required' });
    }
    const result = await convexClient.mutation(api.smsBridge.ackOutbox, {
      secret: extractSecret(req),
      outboxId,
      success: Boolean(body.success),
      errorMessage: typeof body.errorMessage === 'string' ? body.errorMessage : undefined,
    });
    return res.status(result.ok ? 200 : 401).json(result);
  } catch (err) {
    return res.status(500).json({ ok: false, error: err?.message || 'Ack failed' });
  }
});

router.post('/sync', async (req, res) => {
  try {
    const body = req.body || {};
    const items = normalizeSyncItems(body);
    const deviceName = typeof body.deviceName === 'string' ? body.deviceName.trim() : undefined;
    const result = await convexClient.mutation(api.smsBridge.syncMessages, {
      secret: extractSecret(req),
      deviceName,
      count: items.length,
      items,
    });
    if (result?.ok && Array.isArray(result.newInboundItems) && result.newInboundItems.length > 0) {
      for (const inb of result.newInboundItems.slice(0, 5)) {
        await notifyInboundSmsInquiry({
          phone: inb.phone,
          customerName: inb.customerName,
          projectId: inb.projectId,
          message: inb.message,
          deviceName,
        });
      }
    }
    return res.status(result.ok ? 200 : 401).json(result);
  } catch (err) {
    return res.status(500).json({ ok: false, synced: 0, error: err?.message || 'Sync failed' });
  }
});

router.get('/threads', requireAuth, requireInquiriesOrSettings, async (req, res) => {
  try {
    const limit = Number(req.query.limit || 150);
    const data = await convexClient.query(api.smsBridge.listThreads, { limit });
    return res.json({ ok: true, ...data });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err?.message || 'Threads fetch failed' });
  }
});

router.get('/messages', requireAuth, requireInquiriesOrSettings, async (req, res) => {
  try {
    const phone = String(req.query.phone || '').trim();
    const limit = Number(req.query.limit || 200);
    const data = await convexClient.query(api.smsBridge.listThreadMessages, { phone, limit });
    return res.json({ ok: true, ...data });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err?.message || 'Messages fetch failed' });
  }
});

router.post('/mark-read', requireAuth, requireInquiriesOrSettings, async (req, res) => {
  try {
    const phone = String(req.body?.phone || '').trim();
    const result = await convexClient.mutation(api.smsBridge.markThreadRead, { phone });
    return res.json(result);
  } catch (err) {
    return res.status(500).json({ ok: false, error: err?.message || 'Mark read failed' });
  }
});

router.post('/send', requireAuth, requireInquiriesOrSettings, async (req, res) => {
  try {
    const body = req.body || {};
    const result = await convexClient.mutation(api.smsBridge.sendInquiryMessage, {
      phone: String(body.phone || '').trim(),
      message: String(body.message || '').trim(),
      senderName: req.user?.name || req.user?.username || '문의관리',
      recipientName: typeof body.recipientName === 'string' ? body.recipientName.trim() : undefined,
      projectId: Number(body.projectId || 0) > 0 ? Number(body.projectId) : undefined,
    });
    return res.status(result.ok ? 200 : 400).json(result);
  } catch (err) {
    return res.status(500).json({ ok: false, error: err?.message || 'Send failed' });
  }
});

router.get('/status', requireAuth, requireMenu('settings'), async (req, res) => {
  try {
    const status = await convexClient.query(api.smsBridge.getBridgeStatus, {});
    return res.json({ ok: true, ...status });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err?.message || 'Status fetch failed' });
  }
});

router.get('/history', requireAuth, requireMenu('settings'), async (req, res) => {
  try {
    const limit = Number(req.query.limit || 200);
    const payload = await getSmsHistoryPayload(convexClient, limit);
    return res.json(payload);
  } catch (err) {
    return res.status(500).json({ ok: false, error: err?.message || 'History fetch failed' });
  }
});

router.post('/resend', requireAuth, requireMenu('settings'), async (req, res) => {
  try {
    const body = req.body || {};
    const ids = Array.isArray(body.outboxIds) ? body.outboxIds : [body.outboxId];
    const result = await resendSmsOutboxItems(convexClient, ids);
    return res.status(result.status || (result.ok ? 200 : 400)).json(result);
  } catch (err) {
    return res.status(500).json({ ok: false, error: err?.message || 'Resend failed' });
  }
});

router.post('/mark-sent', requireAuth, requireMenu('settings'), async (req, res) => {
  try {
    const body = req.body || {};
    const outboxId = String(body.outboxId || '').trim();
    if (!outboxId) {
      return res.status(400).json({ ok: false, error: 'outboxId가 필요합니다.' });
    }
    const nextStatus = ['sent', 'failed', 'pending'].includes(body.status) ? body.status : 'sent';
    const result = await convexClient.mutation(api.smsBridge.markOutboxStatus, {
      outboxId,
      status: nextStatus,
      errorMessage: nextStatus === 'failed' ? body.errorMessage : undefined,
    });
    return res.status(result.ok ? 200 : 400).json(result);
  } catch (err) {
    return res.status(500).json({ ok: false, error: err?.message || 'Status update failed' });
  }
});

router.post('/delete', requireAuth, requireMenu('settings'), async (req, res) => {
  try {
    const body = req.body || {};
    const outboxId = String(body.outboxId || '').trim();
    if (!outboxId) {
      return res.status(400).json({ ok: false, error: 'outboxId가 필요합니다.' });
    }
    const result = await convexClient.mutation(api.smsBridge.deleteOutboxItem, { outboxId });
    return res.status(result.ok ? 200 : 400).json(result);
  } catch (err) {
    return res.status(500).json({ ok: false, error: err?.message || 'Delete failed' });
  }
});

export default router;
