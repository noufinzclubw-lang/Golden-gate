import { Explore, Linkify } from '@/components/links';
import { PageHero, Head, CtaBanner, Faq } from '@/components/ui';
import { industries, services } from '@/lib/content';
import { meta } from '@/lib/seo';
import Link from 'next/link';
export const metadata = meta({ title: 'Industries We Serve in the UAE', description: 'Facilities management and outsourced manpower in the UAE for hospitality, real estate, healthcare, retail, construction, offices, education and logistics.', path: '/industries' });
export default function Industries() {
  return (<>
    <PageHero eyebrow="Industries" title="Sector Expertise Across the UAE" lead="Every industry has its own standards, risks and rhythms. Our teams are trained for yours." crumbs={[['Industries', '/industries']]} />
    <section className="dark"><div className="wrap prose rv">
      <p className="eyebrow">Overview</p><h2>Which industries need facilities management and manpower supply?</h2>
      <p className="answer">Almost every UAE sector relies on outsourced facilities and workforce services. Hotels need housekeeping and engineering crews, property managers need MEP maintenance and security, hospitals need infection-control cleaning, and contractors and warehouses need skilled and semi-skilled manpower that can scale with each project or season.</p>
      <p>Golden Gate builds sector-specific teams: staff are trained for the standards, risks and customer expectations of your industry before they set foot on site. Below is how we support each sector. Every service can be delivered alone or as part of an <Link href="/services/facilities-management">integrated facilities management</Link> contract.</p>
    </div></section>
    <section className="light"><div className="wrap grid g2">
      {industries.map((i) => {
        const rel = Object.entries(services).filter(([, s]) => s.industries.includes(i.slug)).slice(0, 4);
        return (<article key={i.slug} id={i.slug} className="card rv">
          <h2 style={{ fontSize: '1.6rem' }}>{i.name}</h2><p className="muted">{i.text}</p>
          <p style={{ marginTop: 14 }}>{rel.map(([k, s]) => <Link key={k} href={`/services/${k}`} className="tag">{s.name}</Link>)}</p>
        </article>);
      })}
    </div></section>
    <Faq cls="dark" items={[
      ['Do you train staff for specific industries?', 'Yes. Hospitality staff learn guest-service and grooming standards, healthcare cleaners follow infection-control protocols, and construction workers receive site safety induction before deployment.'],
      ['Can you support multi-site portfolios?', 'Yes. We manage teams across multiple buildings and emirates with one account manager and consolidated reporting.'],
      ['Do you provide seasonal manpower for hotels and retail?', 'Yes. We scale hospitality, retail and logistics teams up for peak seasons, events and sales, and back down afterwards.'],
      ['Which emirates do you cover?', 'Dubai, Sharjah, Ajman and Abu Dhabi, with manpower deployable across the UAE.'],
    ]} />
    <CtaBanner title="Need Sector-Specific Support?" />
  <Explore k="industries" />
  </>);
}
