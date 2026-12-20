// Analytics events → GA4 (gtag) + Meta Pixel (fbq). Safe no-op when IDs are not set.
export function track(name, params = {}) {
  if (typeof window === 'undefined') return;
  window.gtag?.('event', name, params);
  const fb = { generate_lead: 'Lead', whatsapp_click: 'Contact', call_click: 'Contact', job_apply: 'SubmitApplication' }[name];
  if (fb) window.fbq?.('track', fb, params);
}
