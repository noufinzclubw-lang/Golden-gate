'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { waLink, telLink } from '@/lib/site';
import { track } from '@/lib/track';
import { Icon } from '../ui';

const ctxName = (p) => p === '/' ? 'your services' : p.split('/').filter(Boolean).pop().replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

export default function Floating() {
  const path = usePathname();
  const [cookie, setCookie] = useState(false);
  useEffect(() => { setCookie(!localStorage.getItem('gg-cookie')); }, []);
  // Expose cookie-bar height as --cb so floating buttons and hero UI sit above it (no overlap)
  useEffect(() => {
    const el = document.querySelector('.cookie'), root = document.documentElement;
    if (!cookie || !el) { root.style.setProperty('--cb', '0px'); return; }
    const set = () => root.style.setProperty('--cb', el.offsetHeight + 'px');
    set(); const ro = new ResizeObserver(set); ro.observe(el); return () => ro.disconnect();
  }, [cookie]);
  // Global: scroll reveals + click tracking for WhatsApp / call links
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rv:not(.in)').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  useEffect(() => {
    const on = (e) => { const a = e.target.closest('a'); if (!a) return;
      if (a.href.includes('wa.me')) track('whatsapp_click', { page: location.pathname });
      else if (a.href.startsWith('tel:')) track('call_click', { page: location.pathname }); };
    document.addEventListener('click', on);
    return () => document.removeEventListener('click', on);
  }, []);
  const accept = (v) => { localStorage.setItem('gg-cookie', v); setCookie(false); if (v === 'all') window.gtag?.('consent', 'update', { analytics_storage: 'granted', ad_storage: 'granted' }); };
  return (<>
    <a className="wa-float" href={waLink(ctxName(path))} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp"><Icon n="wa" fill /><span className="tip">Chat with us on WhatsApp</span></a>
    <a className="call-float" href={telLink} aria-label="Call Golden Gate"><Icon n="phone" /></a>
    {cookie && <div className="cookie" role="region" aria-label="Cookie notice">
      <span>We use cookies to improve your experience and measure site performance. See our <a href="/cookie-policy" style={{ color: '#D4AF37' }}>Cookie Policy</a>.</span>
      <button className="btn btn-gold" onClick={() => accept('all')}>Accept</button>
      <button className="btn btn-line" onClick={() => accept('essential')}>Essential only</button>
    </div>}
  </>);
}
