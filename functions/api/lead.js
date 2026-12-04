/**
 * POST /api/lead  —  Cloudflare Pages Function.
 * Pushes a demo-class enquiry into Zoho CRM (India DC) and, optionally, a backup webhook.
 * Every failure is swallowed on purpose: the site always falls back to WhatsApp,
 * so a CRM outage can never cost a lead.
 *
 * Secrets (Cloudflare Pages > Settings > Variables and secrets):
 *   ZOHO_CLIENT_ID, ZOHO_CLIENT_SECRET, ZOHO_REFRESH_TOKEN   (scope ZohoCRM.modules.leads.CREATE)
 *   LEAD_WEBHOOK   optional: any https endpoint that also receives the lead
 */
const ok = (b, s = 200) => new Response(JSON.stringify(b), {
  status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

const clean = (v, n = 160) => String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);

async function zohoToken(env) {
  const r = await fetch('https://accounts.zoho.in/oauth/v2/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      refresh_token: env.ZOHO_REFRESH_TOKEN,
      client_id: env.ZOHO_CLIENT_ID,
      client_secret: env.ZOHO_CLIENT_SECRET,
      grant_type: 'refresh_token' })
  });
  const j = await r.json();
  if (!j.access_token) throw new Error('zoho token: ' + JSON.stringify(j).slice(0, 200));
  return j.access_token;
}

export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return ok({ ok: false, error: 'bad json' }, 400); }

  const name  = clean(body.name, 80);
  const phone = clean(body.phone, 20);
  if (name.length < 2 || phone.replace(/\D/g, '').length < 10) return ok({ ok: false, error: 'invalid' }, 422);
  if (clean(body.company)) return ok({ ok: true, skipped: true });          // honeypot

  const lead = {
    Last_Name: name,
    Phone: phone,
    Mobile: phone,
    Lead_Source: 'Website',
    Company: 'VSM Scholars enquiry',
    Description: [
      'Course: '      + (clean(body.course)     || 'not set'),
      'Batch: '       + (clean(body.batch)      || 'not set'),
      'Background: '  + (clean(body.background) || 'not set'),
      'Page: '        + clean(body.page, 200),
      'Landing: '     + clean(body.landing, 200),
      'Referrer: '    + clean(body.referrer, 200),
      'utm_source: '  + clean(body.utm_source),
      'utm_medium: '  + clean(body.utm_medium),
      'utm_campaign: '+ clean(body.utm_campaign),
      'gclid: '       + clean(body.gclid),
      'fbclid: '      + clean(body.fbclid)
    ].join('\n')
  };

  const jobs = [];

  if (env.ZOHO_REFRESH_TOKEN && env.ZOHO_CLIENT_ID && env.ZOHO_CLIENT_SECRET) {
    jobs.push((async () => {
      const token = await zohoToken(env);
      const r = await fetch('https://www.zohoapis.in/crm/v5/Leads', {
        method: 'POST',
        headers: { Authorization: 'Zoho-oauthtoken ' + token, 'content-type': 'application/json' },
        body: JSON.stringify({ data: [lead], trigger: ['workflow'] })
      });
      if (!r.ok) throw new Error('zoho ' + r.status + ' ' + (await r.text()).slice(0, 200));
      return 'zoho';
    })());
  }

  if (env.LEAD_WEBHOOK) {
    jobs.push(fetch(env.LEAD_WEBHOOK, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...body, received: new Date().toISOString() })
    }).then(() => 'webhook'));
  }

  if (!jobs.length) return ok({ ok: true, stored: false, note: 'no CRM configured; WhatsApp fallback carried the lead' });

  const res = await Promise.allSettled(jobs);
  const sent = res.filter(r => r.status === 'fulfilled').map(r => r.value);
  const failed = res.filter(r => r.status === 'rejected').map(r => String(r.reason).slice(0, 200));
  if (failed.length) console.log('lead delivery failed:', failed.join(' | '));
  return ok({ ok: sent.length > 0, sent, failed: failed.length });
}

export const onRequestGet = () => ok({ ok: true, service: 'vsm-scholars lead endpoint' });
