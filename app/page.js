import Link from 'next/link';
import HeroVideo from '@/components/client/HeroVideo';
import Counter from '@/components/client/Counter';
import EnquiryForm from '@/components/client/EnquiryForm';
import { Swoosh, Head, ServiceCard, Faq, Icon } from '@/components/ui';
import { core, industries, homeFaqs } from '@/lib/content';
import { meta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = { ...meta({ title: 'Facilities Management & Manpower Supply Dubai | Golden Gate', description: 'Facilities management company in Dubai providing integrated FM, HR management, manpower supply and ethical recruitment of skilled workers from India.', path: '/' }), title: { absolute: 'Facilities Management & Manpower Supply Dubai | Golden Gate' } };

const WHY = [['Years of Experience', new Date().getFullYear() - site.founded, '+'], ['Workforce Deployed', 2500, '+'], ['Corporate Clients', 120, '+'], ['Nationalities Served', 15, '+']]; // PLACEHOLDER figures
const STEPS = [['Consult', 'We understand your site, roles, hours and budget.'], ['Propose', 'A clear scope, SLA and all-inclusive pricing.'], ['Recruit & Mobilise', 'We source, screen, onboard and deploy the team.'], ['Manage & Report', 'Supervision, KPIs and monthly performance reviews.']];
const TESTI = [ // PLACEHOLDER testimonials – replace with approved client quotes
  ['Golden Gate took over cleaning and MEP across our two towers and the difference was visible within a month. Reporting is clear and the team is always on time.', 'Facilities Director, Property Developer, Dubai'],
  ['We needed 60 hospitality staff before the season opened. Golden Gate delivered trained, well-presented people on schedule.', 'HR Manager, 5-Star Hotel, Dubai'],
  ['Transparent, ethical and fast. Their India recruitment team understands exactly what UAE site work demands.', 'Operations Head, Contracting Company, Sharjah'],
];

function Pipeline() {
  return (
    <div className="pipe rv" role="img" aria-label="Recruitment pipeline: skilled candidates flow from India to employers in Dubai along the Golden Gate swoosh">
      <svg viewBox="0 0 1000 230">
        <defs><linearGradient id="pg"><stop offset="0" stopColor="#8A6A1F" /><stop offset=".5" stopColor="#F3D98B" /><stop offset="1" stopColor="#D4AF37" /></linearGradient></defs>
        <path d="M60,170 C300,20 600,20 940,150" fill="none" stroke="url(#pg)" strokeWidth="3" />
        <circle cx="60" cy="170" r="10" fill="#D4AF37" /><circle cx="940" cy="150" r="10" fill="#D4AF37" />
        <text x="20" y="215" className="lbl">INDIA</text><text x="880" y="200" className="lbl">DUBAI</text>
        <text x="410" y="140" className="lbl2" fill="#a4a19a">SOURCE · SCREEN · VISA · DEPLOY</text>
        {[0, 1, 2].map((i) => (
          <g key={i} className="walker"><circle cx="0" cy="-30" r="7" fill="#F3D98B" /><circle cx="-14" cy="-24" r="5" fill="#D4AF37" /><circle cx="14" cy="-24" r="5" fill="#D4AF37" />
            <path d="M-8 -20 L0 -4 L8 -20 M-20 -18 L-12 -6 M20 -18 L12 -6" stroke="#D4AF37" strokeWidth="4" strokeLinecap="round" fill="none" /></g>))}
      </svg>
    </div>
  );
}

export default function Home() {
  return (<>
    <HeroVideo />
    <Swoosh />
    <section className="light" aria-labelledby="who"><div className="wrap split">
      <div className="rv">
        <p className="eyebrow">Who We Are</p>
        <h2 id="who">A Dubai Partner for Buildings and the People Who Run Them</h2>
        <p className="lead">Golden Gate Facilities Management Services is a Dubai-based company delivering integrated facilities management, HR management and manpower supply to businesses across the UAE.</p>
        <p style={{ marginTop: 16 }}>We combine on-site service delivery with our own recruitment pipeline from India — so every cleaner, technician, guard and supervisor we deploy has been selected, trained and supported by us. One partner, one standard, from the first interview to the final inspection.</p>
        <div className="btn-row"><Link className="btn btn-line" href="/about">Our Story</Link></div>
      </div>
      <div className="rv" style={{ display: 'grid', placeItems: 'center' }}>
        <img src="/brand/logo-full.webp" alt={site.logoAlt} width="560" height="315" loading="lazy" style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,.25))', background: '#0A0A0B', borderRadius: 16, padding: 24 }} />
      </div>
    </div></section>

    <section className="dark skyline-bg"><div className="wrap">
      <Head eyebrow="Core Services" title="Three Pillars. One Golden Standard." lead="Facilities management, human resources and manpower supply — delivered separately or as one integrated solution." />
      <div className="grid g3">{core.map((s) => <ServiceCard key={s} slug={s} />)}</div>
    </div></section>

    <section className="char"><div className="wrap">
      <Head eyebrow="Why Choose Us" title="Built on Reliability" lead="Numbers that reflect a simple promise: the right people, in the right place, every shift." />
      <div className="grid g4">{WHY.map(([l, n, s]) => <div key={l} className="stat rv"><Counter to={n} suffix={s} /><span>{l}</span></div>)}</div>
      <div className="grid g4" style={{ marginTop: 40 }}>
        {[['Licensed & compliant', 'Fully licensed in Dubai with MOHRE-aligned practices.'], ['Zero-fee recruitment', 'Candidates never pay us. Ever.'], ['Rapid deployment', 'UAE-based staff in days, overseas hires in weeks.'], ['One accountable team', 'A single account manager and SLA.']].map(([t, d]) =>
          <div key={t} className="rv"><h3 className="gold-text">{t}</h3><p className="muted">{d}</p></div>)}
      </div>
    </div></section>

    <section className="dark"><div className="wrap">
      <Head eyebrow="India → UAE" title="The Golden Gate Recruitment Pipeline" lead="Skilled and semi-skilled talent sourced across India, screened and trade-tested, visa-processed and deployed to UAE employers — ethically and at zero cost to candidates." />
      <Pipeline />
      <div className="btn-row center" style={{ justifyContent: 'center' }}><Link className="btn btn-gold" href="/recruitment">How Recruitment Works</Link><Link className="btn btn-line" href="/hire-manpower">Hire Manpower</Link></div>
    </div></section>

    <section className="light"><div className="wrap">
      <Head eyebrow="Industries" title="Trusted Across Sectors" />
      <div className="grid g4">{industries.map((i) => <div key={i.slug} className="card rv"><h3 style={{ fontSize: '1.1rem' }}>{i.name}</h3><p className="muted" style={{ fontSize: '.95rem' }}>{i.text}</p></div>)}</div>
      <div className="btn-row center" style={{ justifyContent: 'center' }}><Link className="btn btn-line" href="/industries">All Industries</Link></div>
    </div></section>

    <section className="dark"><div className="wrap">
      <Head eyebrow="Our Process" title="From Brief to Boots on the Ground" />
      <div className="steps">{STEPS.map(([t, d]) => <div key={t} className="step rv"><h3>{t}</h3><p className="muted">{d}</p></div>)}</div>
    </div></section>

    <section className="char"><div className="wrap">
      <Head eyebrow="Testimonials" title="What Our Clients Say" />
      <div className="grid g3">{TESTI.map(([q, b]) => <figure key={b} className="card rv"><blockquote className="quote">“{q}”</blockquote><figcaption className="quote-by">{b}</figcaption></figure>)}</div>
      <hr className="rule" />
      <p className="eyebrow" style={{ justifyContent: 'center' }}>Trusted By</p>
      <div className="logos" aria-label="Client logos (placeholders)">{['CLIENT ONE', 'CLIENT TWO', 'CLIENT THREE', 'CLIENT FOUR', 'CLIENT FIVE'].map((c) => <span key={c}>{c}</span>)}</div>
    </div></section>

    <Faq items={homeFaqs} />

    <section className="dark skyline-bg" id="enquire"><div className="wrap split">
      <div className="rv">
        <p className="eyebrow">Enquire</p>
        <h2>Let&apos;s Build Your <span className="gold-text">Golden Standard</span></h2>
        <p className="lead">Request a proposal for facilities management, HR services or manpower supply. We reply within one business day.</p>
        <ul className="ticks" style={{ marginTop: 24 }}><li>Free site survey for FM contracts</li><li>All-inclusive manpower rates</li><li>Dedicated account manager</li></ul>
      </div>
      <div className="rv"><EnquiryForm /></div>
    </div></section>
  </>);
}
