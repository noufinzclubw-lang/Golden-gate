import { Explore, Linkify } from '@/components/links';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero, Head, Faq, CtaBanner, Icon, JsonLd, Glance, ServiceCard } from '@/components/ui';
import EnquiryForm, { QuoteButton } from '@/components/client/EnquiryForm';
import { services, industries } from '@/lib/content';
import { meta } from '@/lib/seo';
import { abs, waLink, site } from '@/lib/site';

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(services).map((slug) => ({ slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params; const s = services[slug];
  return s ? meta({ title: s.title, description: s.meta, path: `/services/${slug}` }) : {};
}
const PROCESS = [['Site survey & needs analysis', 'We visit your site, map assets and roles, and understand operating hours, risks and expectations.'], ['Tailored proposal', 'You receive a clear scope, staffing plan, SLA and transparent, all-inclusive pricing.'], ['Mobilisation', 'We recruit or assign the team, complete inductions and hand over tools, uniforms and schedules.'], ['Delivery & reporting', 'Supervisors audit quality on every shift, and you get monthly KPI reports and reviews.']];

export default async function ServicePage({ params }) {
  const { slug } = await params; const s = services[slug];
  if (!s) notFound();
  const parent = s.parent && services[s.parent];
  const related = Object.entries(services).filter(([k, v]) => k !== slug && (v.parent === slug || v.parent === s.parent || k === s.parent)).slice(0, 3);
  const crumbs = [['Services', '/services'], ...(parent ? [[parent.name, `/services/${s.parent}`]] : []), [s.name, `/services/${slug}`]];
  return (<>
    <PageHero eyebrow={s.name} title={s.title} lead={s.lead} crumbs={crumbs}>
      <div className="btn-row"><QuoteButton service={s.name}>Request a Quote</QuoteButton><a className="btn btn-line" href={waLink(s.name)} target="_blank" rel="noopener">WhatsApp Us</a></div>
    </PageHero>
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: s.name, serviceType: s.name, description: s.meta, url: abs(`/services/${slug}`), provider: { '@id': abs('/#org') }, areaServed: { '@type': 'Country', name: 'United Arab Emirates' } }} />

    <section className="light"><div className="wrap split" style={{ alignItems: 'start' }}>
      <article className="prose rv">
        <p className="eyebrow">Overview</p>
        <h2>{s.q}</h2>
        <p className="answer">{s.a}</p>
        {s.body.map((p, i) => <p key={i} style={{ marginTop: 16 }}><Linkify text={p} self={`/services/${slug}`} /></p>)}
        <h3 style={{ marginTop: 32 }}>Why choose Golden Gate for {s.name.toLowerCase()}?</h3>
        <p><Linkify self={`/services/${slug}`} text={`Unlike vendors who subcontract their staff, Golden Gate recruits, trains and manages its own people. Our ${s.name.toLowerCase()} teams are selected through interviews and trade tests, inducted on safety and service standards, and supervised by experienced team leaders. Because we also provide manpower supply and HR management, leave cover and replacements are handled internally, so your service never drops. Every contract includes a named account manager, agreed KPIs and transparent monthly reporting.`} /></p>
        <h3 style={{ marginTop: 24 }}>Who is this service for?</h3>
        <p>Property owners, facility managers, hotel operators, retailers, hospitals, schools, contractors and corporate offices across Dubai, Sharjah, Ajman and Abu Dhabi. Whether you need a single site covered or a multi-site portfolio, we scale the team, the schedule and the reporting to match. <Link href="/industries" className="inlink">See the industries we serve</Link> or <Link href="/contact" className="inlink">request a free site survey</Link>.</p>
        <p style={{ marginTop: 16 }}>Looking for something broader? See our <Link href="/services/facilities-management" style={{ color: '#8A6A1F' }}>facilities management</Link>, <Link href="/services/hr-management" style={{ color: '#8A6A1F' }}>HR management</Link> and <Link href="/services/manpower-supply" style={{ color: '#8A6A1F' }}>manpower supply</Link> services, or read our <Link href="/insights" style={{ color: '#8A6A1F' }}>insights</Link>.</p>
      </article>
      <aside className="rv">
        <Glance items={[['Service', s.name], ['Coverage', 'Dubai · Sharjah · Ajman · Abu Dhabi'], ['Contract', 'One-off, monthly or annual'], ['Response', 'Proposal within 1 business day'], ['Contact', site.phone]]} />
      </aside>
    </div></section>

    <section className="dark"><div className="wrap split" style={{ alignItems: 'start' }}>
      <div className="rv"><p className="eyebrow">What&apos;s Included</p><h2>Scope of Service</h2><ul className="ticks">{s.included.map((x) => <li key={x}>{x}</li>)}</ul></div>
      <div className="rv"><p className="eyebrow">Benefits</p><h2>Why It Matters</h2>
        <div className="grid" style={{ gap: 18 }}>{s.benefits.map(([t, d]) => <div key={t} className="card"><h3 className="gold-text">{t}</h3><p className="muted">{d}</p></div>)}</div></div>
    </div></section>

    <section className="char"><div className="wrap">
      <Head eyebrow="Process" title={`How Our ${s.name} Service Works`} />
      <ol className="steps" style={{ listStyle: 'none' }}>{PROCESS.map(([t, d]) => <li key={t} className="step rv"><h3>{t}</h3><p className="muted">{d}</p></li>)}</ol>
    </div></section>

    <section className="light"><div className="wrap">
      <Head eyebrow="Industries" title="Sectors We Serve" />
      <div className="grid g3">{industries.filter((i) => s.industries.includes(i.slug)).map((i) => <div key={i.slug} className="card rv"><h3>{i.name}</h3><p className="muted">{i.text}</p></div>)}</div>
    </div></section>

    <Faq items={s.faqs} title={`${s.name} FAQs`} cls="dark" />

    {related.length > 0 && <section className="char"><div className="wrap"><Head eyebrow="Related" title="Related Services" /><div className="grid g3">{related.map(([k]) => <ServiceCard key={k} slug={k} />)}</div></div></section>}

    <section className="dark skyline-bg"><div className="wrap split">
      <div className="rv"><p className="eyebrow">Get a Quote</p><h2>Discuss Your {s.name} Requirements</h2><p className="lead">Share a few details and our team will prepare a tailored proposal.</p></div>
      <div className="rv"><EnquiryForm service={s.name} /></div>
    </div></section>
  <Explore k={slug === 'facilities-management' ? 'fm' : slug === 'hr-management' ? 'hr' : slug === 'manpower-supply' ? 'mp' : 'sub'} />
  </>);
}
