import Link from 'next/link';
import { site, waLink, telLink } from '@/lib/site';
import { services } from '@/lib/content';
import { Icon } from './ui';

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div>
            <Link href="/" className="ftr-logo" aria-label="Home">
              <img src="/brand/emblem.webp" alt={site.logoAlt} width="64" height="63" loading="lazy" />
              <span><b className="serif gold-text" style={{ fontSize: '1.3rem', letterSpacing: '.12em', display: 'block' }}>GOLDEN GATE</b>
                <small style={{ letterSpacing: '.22em', fontSize: '.62rem' }}>FACILITIES MANAGEMENT SERVICES</small></span>
            </Link>
            <p>Facilities management, HR management and manpower supply for UAE businesses — and ethical, zero-fee recruitment from India.</p>
            <div className="socials">
              {[['in', 'linkedin', 'LinkedIn'], ['ig', 'instagram', 'Instagram'], ['fb', 'facebook', 'Facebook']].map(([i, k, l]) =>
                <a key={k} className="icon-btn" href={site.socials[k]} aria-label={l} rel="noopener"><Icon n={i} /></a>)}
              <a className="icon-btn" href={waLink('your services')} aria-label="WhatsApp" target="_blank" rel="noopener"><Icon n="wa" fill /></a>
            </div>
          </div>
          <div><h4>Company</h4><ul>
            <li><Link href="/about">About Us</Link></li><li><Link href="/industries">Industries</Link></li><li><Link href="/insights">Insights</Link></li><li><Link href="/contact">Contact</Link></li></ul></div>
          <div><h4>Services</h4><ul>
            {Object.entries(services).map(([s, v]) => <li key={s}><Link href={`/services/${s}`}>{v.name}</Link></li>)}</ul></div>
          <div><h4>Quick Links</h4><ul>
            <li><Link href="/hire-manpower">Hire Manpower</Link></li><li><Link href="/recruitment">Recruitment India → UAE</Link></li><li><Link href="/careers">Current Openings</Link></li>
            <li><Link href="/privacy-policy">Privacy Policy</Link></li><li><Link href="/terms">Terms & Conditions</Link></li><li><Link href="/cookie-policy">Cookie Policy</Link></li></ul></div>
          <div><h4>Contact</h4>
            <address style={{ fontStyle: 'normal' }}><ul>
              <li>{site.address.street}</li>
              <li><a href={telLink}>{site.phone}</a></li>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li>{site.hours}</li></ul></address></div>
        </div>
        <div className="ftr-bottom">
          <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span>{site.licence} · Dubai, UAE</span>
        </div>
      </div>
    </footer>
  );
}
