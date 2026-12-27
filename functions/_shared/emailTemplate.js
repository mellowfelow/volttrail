import { SITE, CONTACT } from './config.js';

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])
  );
}

export function buildEmailHtml(opts) {
  const rowsHtml = (opts.rows || [])
    .filter((r) => r.value || r.html)
    .map(
      (r) => `
      <tr>
        <td style="padding:12px 14px;border-bottom:1px solid #E8E8E8;font-family:Arial,Helvetica,sans-serif;font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#1A1A1A;vertical-align:top;width:120px;background:#F7F7F7;">${escapeHtml(r.label)}</td>
        <td style="padding:12px 14px;border-bottom:1px solid #E8E8E8;font-family:${r.mono ? "'Courier New',Courier,monospace" : 'Arial,Helvetica,sans-serif'};font-size:14px;line-height:1.6;color:#333333;word-break:break-word;">${r.html ?? escapeHtml(r.value || '').replace(/\n/g, '<br>')}</td>
      </tr>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeHtml(opts.heading)}</title>
<style>@media only screen and (max-width:480px){.vt-label-cell{display:block!important;width:100%!important;padding-bottom:4px!important;border-bottom:0!important}.vt-value-cell{display:block!important;width:100%!important;padding-top:0!important}}</style>
</head>
<body style="margin:0;padding:0;background:#F4F4F4;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F4F4;">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#FFFFFF;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.06);">
          <tr>
            <td style="background:#1A1A1A;padding:24px 32px;">
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#AAFF00;">⚡ ${escapeHtml(SITE.name)}</div>
              <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#999;margin-top:4px;">The UK's Electric Off-Road Specialists · ${escapeHtml(SITE.domain)}</div>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <h1 style="margin:0 0 8px;font-family:Arial,Helvetica,sans-serif;font-size:20px;font-weight:800;color:#1A1A1A;">${escapeHtml(opts.heading)}</h1>
              ${opts.intro ? `<p style="margin:0 0 24px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#666;">${escapeHtml(opts.intro)}</p>` : ''}
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #E8E8E8;border-radius:8px;overflow:hidden;">${rowsHtml}</table>
              ${opts.afterRows || ''}
              ${
                opts.ctaHref || opts.replyTo
                  ? `<a href="${escapeHtml(opts.ctaHref || `mailto:${opts.replyTo}`)}" style="display:inline-block;margin-top:24px;background:#1A1A1A;color:#AAFF00;text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;padding:14px 26px;border-radius:8px;">${escapeHtml(opts.ctaLabel || 'Reply directly →')}</a>`
                  : ''
              }
              ${
                opts.secondaryCta
                  ? `<a href="${escapeHtml(opts.secondaryCta.url)}" style="display:inline-block;margin-top:12px;margin-left:8px;color:#1A1A1A;text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:600;">${escapeHtml(opts.secondaryCta.label)} →</a>`
                  : ''
              }
            </td>
          </tr>
          <tr>
            <td style="background:#F7F7F7;padding:20px 32px;border-top:1px solid #E8E8E8;">
              <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:11px;line-height:1.6;color:#999;">${escapeHtml(SITE.name)} · ${escapeHtml(CONTACT.email)}<br>${escapeHtml(CONTACT.phone)} · WhatsApp ${escapeHtml(CONTACT.whatsapp)}</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
