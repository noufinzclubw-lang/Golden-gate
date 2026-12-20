import Link from 'next/link';
import { abs, waLink } from '@/lib/site';
import { services } from '@/lib/content';
import { QuoteButton } from './client/EnquiryForm';

const P = {
  tower: 'M4 21V9l4-2v14M10 21V3l4 2v16M16 21v-9l4 2v7M2 21h20',
  people: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 20c0-3 3-5 6-5s6 2 6 5M14 15.5c.6-.3 1.3-.5 2-.5 3 0 6 2 6 5',
  crew: 'M12 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM5 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm14 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM7 21l-2-9 4 3 3 6 3-6 4-3-2 9',
  sparkle: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm7.4-3a7.4 7.4 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14.5 3h-4l-.4 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6a7.4 7.4 0 0 0 0 2.4l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2l.4 2.6h4l.4-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2Z',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Zm-3 9 2 2 4-4',
  leaf: 'M5 19c0-9 6-14 15-14 0 9-5 15-14 15M5 19l8-8',
  palm: 'M12 22V10M12 10c-2-4-6-4-9-2 3 0 6 1 9 2Zm0 0c2-4 6-4 9-2-3 0-6 1-9 2Zm0 0c-1-4-4-7-7-7 2 2 4 4 7 7Zm0 0c1-4 4-7 7-7-2 2-4 4-7 7Z',
  wa: 'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.8-.1 1.3Z',
  phone: 'M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  pin: 'M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v5l3 2',
  menu: 'M3 7h18M3 12h18M3 17h18', x: 'M6 6l12 12M18 6 6 18',
  in: 'M4 9h4v11H4zM6 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm4 5h4v1.6c.6-1 1.9-1.9 3.6-1.9 3.4 0 4.4 2.2 4.4 5.3V20h-4v-5.4c0-1.4-.3-2.6-1.8-2.6s-2.2 1.1-2.2 2.6V20h-4z',
  ig: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h0',
  fb: 'M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8Z',
};
export function Icon({ n, fill }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" fill={fill ? 'currentColor' : 'none'} stroke={fill ? 'none' : 'currentColor'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={P[n]} /></svg>;
}

export const JsonLd = ({ data }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;

export function Crumbs({ items }) {
  const all = [['Home', '/'], ...items];
  return (<>
    <nav aria-label="Breadcrumb"><ol className="crumbs">{all.map(([n, h], i) => <li key={h}>{i < all.length - 1 ? <Link href={h}>{n}</Link> : <span aria-current="page">{n}</span>}</li>)}</ol></nav>
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: all.map(([n, h], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(h) })) }} />
  </>);
}

export function PageHero({ eyebrow, title, lead, crumbs, children }) {
  return (
    <header className="phero skyline-bg"><div className="wrap">
      <Crumbs items={crumbs} />
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {lead && <p className="lead" style={{ marginTop: 20 }}>{lead}</p>}
      {children}
    </div></header>
  );
}

export const Head = ({ eyebrow, title, lead, center = true }) => (
  <div className={`rv ${center ? 'center' : ''}`} style={{ marginBottom: 50 }}>
    <p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{lead && <p className="lead">{lead}</p>}
  </div>
);

export function Faq({ items, title = 'Frequently Asked Questions', cls = 'light' }) {
  return (
    <section className={cls}><div className="wrap" style={{ maxWidth: 900 }}>
      <Head eyebrow="FAQ" title={title} />
      <div className="faq">{items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }} />
    </div></section>
  );
}

export const Swoosh = ({ color = '#F7F4EC' }) => (
  <svg className="swoosh" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
    <path d="M0 80 C480 10 960 0 1440 40 V80 Z" fill={color} />
    <path d="M0 78 C480 8 960 -2 1440 38" fill="none" stroke="url(#sg)" strokeWidth="2" />
    <defs><linearGradient id="sg"><stop offset="0" stopColor="#8A6A1F" stopOpacity="0" /><stop offset=".5" stopColor="#F3D98B" /><stop offset="1" stopColor="#D4AF37" /></linearGradient></defs>
  </svg>
);

export function CtaBanner({ context = 'your services', title = 'Ready to Elevate Your Workplace?' }) {
  return (
    <section className="char skyline-bg"><div className="wrap center rv">
      <p className="eyebrow">Get Started</p>
      <h2>{title}</h2>
      <p className="lead">Tell us what you need and receive a tailored proposal within one business day.</p>
      <div className="btn-row">
        <QuoteButton service={context}>Request a Quote</QuoteButton>
        <a className="btn btn-line" href={waLink(context)} target="_blank" rel="noopener" data-wa>WhatsApp Us</a>
      </div>
    </div></section>
  );
}

export function ServiceCard({ slug }) {
  const s = services[slug];
  return (
    <Link href={`/services/${slug}`} className="card rv">
      <div className="icon"><Icon n={s.icon} /></div>
      <h3>{s.name}</h3><p className="muted">{s.lead}</p><span className="more">Explore →</span>
    </Link>
  );
}

export const Glance = ({ items }) => (
  <dl className="glance">{items.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
);
