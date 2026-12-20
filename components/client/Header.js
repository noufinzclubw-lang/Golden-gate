'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { services } from '@/lib/content';
import { waLink } from '@/lib/site';
import { Icon } from '../ui';
import { QuoteButton } from './EnquiryForm';

const NAV = [['Home', '/'], ['About Us', '/about'], ['Services', '/services'], ['Industries', '/industries'], ['Recruitment', '/recruitment'], ['Careers', '/careers'], ['Insights', '/insights'], ['Contact', '/contact']];
const SV = Object.entries(services);

export default function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40 || path !== '/');
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [path]);
  useEffect(() => { setOpen(false); setDd(false); }, [path]);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; }, [open]);
  const cur = (h) => (h === '/' ? path === '/' : path.startsWith(h)) ? 'page' : undefined;

  return (
    <header className={`hdr ${solid ? 'solid' : ''}`}>
      <div className="wrap">
        <Link href="/" className="brand" aria-label="Golden Gate Facilities Management Services — Home">
          <img src="/brand/emblem.webp" alt="" width="46" height="46" />
          <span><b className="gold-text">GOLDEN GATE</b><small>FACILITIES MANAGEMENT</small></span>
        </Link>
        <nav className="nav" aria-label="Main">
          {NAV.map(([n, h]) => h === '/services' ? (
            <div key={h} className={`dd ${dd ? 'open' : ''}`} onMouseLeave={() => setDd(false)}>
              <button aria-expanded={dd} aria-haspopup="true" onClick={() => setDd(!dd)} aria-current={cur(h)}>Services ▾</button>
              <div className="dd-menu">
                <Link href="/services">All Services</Link>
                {SV.map(([s, v]) => <Link key={s} href={`/services/${s}`} className={v.parent ? 'sub' : ''}>{v.name}</Link>)}
                <Link href="/hire-manpower">Hire Manpower</Link>
              </div>
            </div>
          ) : <Link key={h} href={h} aria-current={cur(h)}>{n}</Link>)}
        </nav>
        <div className="hdr-cta">
          <a className="icon-btn" href={waLink('your services')} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" data-wa><Icon n="wa" fill /></a>
          <QuoteButton />
          <button className="icon-btn burger" aria-label="Open menu" aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(true)}><Icon n="menu" /></button>
        </div>
      </div>
      <div id="mnav" className={`mnav ${open ? 'open' : ''}`} aria-hidden={!open} inert={!open ? '' : undefined}>
        <button className="icon-btn close" aria-label="Close menu" onClick={() => setOpen(false)}><Icon n="x" /></button>
        <nav aria-label="Mobile">
          {NAV.map(([n, h]) => (<div key={h}><Link href={h}>{n}</Link>
            {h === '/services' && SV.map(([s, v]) => <Link key={s} className="sub" href={`/services/${s}`}>{v.name}</Link>)}</div>))}
          <Link href="/hire-manpower">Hire Manpower</Link>
        </nav>
        <div className="btn-row"><QuoteButton /><a className="btn btn-line" href={waLink('your services')} data-wa>WhatsApp</a></div>
      </div>
    </header>
  );
}
