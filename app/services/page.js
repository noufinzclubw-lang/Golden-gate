import { Explore, Linkify } from '@/components/links';
import Link from 'next/link';
import { PageHero, Head, ServiceCard, CtaBanner } from '@/components/ui';
import { core, services } from '@/lib/content';
import { meta } from '@/lib/seo';

export const metadata = meta({ title: 'Facility Management Services UAE', description: 'Facility management services in the UAE, HR management and manpower supply from Golden Gate, Dubai. Explore cleaning, MEP, security, pest control and landscaping.', path: '/services' });

export default function Services() {
  const subs = Object.entries(services).filter(([, v]) => v.parent);
  return (<>
    <PageHero eyebrow="Our Services" title="Facilities, People and Manpower — Delivered as One" lead="Choose a single service or combine them into an integrated contract with one SLA and one point of contact." crumbs={[['Services', '/services']]} />
    <section className="dark"><div className="wrap">
      <Head eyebrow="Core Services" title="Three Pillars" />
      <div className="grid g3">{core.map((s) => <ServiceCard key={s} slug={s} />)}</div>
    </div></section>
    <section className="light"><div className="wrap">
      <Head eyebrow="Specialist Services" title="Facilities Management Specialisms" />
      <div className="grid g3">{subs.map(([s]) => <ServiceCard key={s} slug={s} />)}</div>
      <table className="table" style={{ marginTop: 60 }}>
        <caption className="sr">Service comparison</caption>
        <thead><tr><th>Service</th><th>Best for</th><th>Contract options</th></tr></thead>
        <tbody>
          <tr><td><Link href="/services/facilities-management">Facilities Management</Link></td><td>Owners & operators of buildings</td><td>Integrated / single-service AMC</td></tr>
          <tr><td><Link href="/services/hr-management">HR Management</Link></td><td>Growing companies, large blue-collar workforces</td><td>Per-employee monthly fee</td></tr>
          <tr><td><Link href="/services/manpower-supply">Manpower Supply</Link></td><td>Projects, peaks, operational roles</td><td>Daily, monthly, long-term</td></tr>
        </tbody>
      </table>
    </div></section>
    <CtaBanner />
  <Explore k="services" cls="dark" />
  </>);
}
