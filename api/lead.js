/**
 * POST /api/lead  —  Vercel serverless function (Node).
 * Same job as functions/api/lead.js (Cloudflare Pages); only the handler shape differs.
 * Vercel ignores the functions/ folder, Cloudflare ignores this one — keep both.
 *
 * Environment variables (Vercel > Project > Settings > Environment Variables):
 *   ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_REFRESH_TOKEN   (scope ZohoCRM.modules.leads.CREATE)
 *   LEAD_WEBHOOK   optional: any https endpoint that also receives the lead
 */
const clean = (v, n = 160) =>
  String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);

async function zohoToken() {
  const r = await fetch('https://accounts.zoho.in/oauth/v2/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      refresh_token: process.env.ZOHO_REFRESH_TOKEN,
      client_id: process.env.ZOHO_CLIENT_ID,
      client_secret: process.env.ZOHO_CLIENT_SECRET,
      grant_type: 'refresh_token'
    })
  });
  const j = await r.json();
  if (!j.access_token) throw new Error('zoho token: ' + JSON.stringify(j).slice(0, 200));
  return j.access_token;
}

module.exports = async (req, res) => {
  res.setHeader('cache-control', 'no-store');
  if (req.method === 'GET') return res.status(200).json({ ok: true, service: 'vsm-scholars lead endpoint' });
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'method' });

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = null; } }
  if (!body) return res.status(400).json({ ok: false, error: 'bad json' });

  const name = clean(body.name, 80);
  const phone = clean(body.phone, 20);
  if (name.length < 2 || phone.replace(/\D/g, '').length < 10)
    return res.status(422).json({ ok: false, error: 'invalid' });
  if (clean(body.company)) return res.status(200).json({ ok: true, skipped: true });   // honeypot

  const lead = {
    Last_Name: name,
    Phone: phone,
    Mobile: phone,
    Lead_Source: 'Website',
    Company: 'VSM Scholars enquiry',
    Description: [
      'Course: '       + (clean(body.course)     || 'not set'),
      'Batch: '        + (clean(body.batch)      || 'not set'),
      'Background: '   + (clean(body.background) || 'not set'),
      'Page: '         + clean(body.page, 200),
      'Landing: '      + clean(body.landing, 200),
      'Referrer: '     + clean(body.referrer, 200),
      'utm_source: '   + clean(body.utm_source),
      'utm_medium: '   + clean(body.utm_medium),
      'utm_campaign: ' + clean(body.utm_campaign),
      'gclid: '        + clean(body.gclid),
      'fbclid: '       + clean(body.fbclid)
    ].join('\n')
  };

  const jobs = [];

  if (process.env.ZOHO_REFRESH_TOKEN && process.env.ZOHO_CLIENT_ID && process.env.ZOHO_CLIENT_SECRET) {
    jobs.push((async () => {
      const token = await zohoToken();
      const r = await fetch('https://www.zohoapis.in/crm/v5/Leads', {
        method: 'POST',
        headers: { Authorization: 'Zoho-oauthtoken ' + token, 'content-type': 'application/json' },
        body: JSON.stringify({ data: [lead], trigger: ['workflow'] })
      });
      if (!r.ok) throw new Error('zoho ' + r.status + ' ' + (await r.text()).slice(0, 200));
      return 'zoho';
    })());
  }

  if (process.env.LEAD_WEBHOOK) {
    jobs.push(fetch(process.env.LEAD_WEBHOOK, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...body, received: new Date().toISOString() })
    }).then(() => 'webhook'));
  }

  if (!jobs.length)
    return res.status(200).json({ ok: true, stored: false, note: 'no CRM configured; WhatsApp fallback carried the lead' });

  const out = await Promise.allSettled(jobs);
  const sent = out.filter(r => r.status === 'fulfilled').map(r => r.value);
  const failed = out.filter(r => r.status === 'rejected').map(r => String(r.reason).slice(0, 200));
  if (failed.length) console.log('lead delivery failed:', failed.join(' | '));
  return res.status(200).json({ ok: sent.length > 0, sent, failed: failed.length });
};
