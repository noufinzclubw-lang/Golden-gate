import { Explore, Linkify } from '@/components/links';
import { PageHero, Head, CtaBanner, Glance } from '@/components/ui';
import { meta } from '@/lib/seo';
import { site } from '@/lib/site';
export const metadata = meta({ title: 'About Us – Dubai FM & Manpower Company', description: 'About Golden Gate Facilities Management Services: our story, mission, values, leadership, licences and safety standards in Dubai, UAE.', path: '/about' });
const VALUES = [['Integrity', 'Honest pricing, ethical recruitment and zero fees for candidates.'], ['Excellence', 'Written standards, trained teams and measured results.'], ['Care', 'Respect for our workers, clients and every building we serve.'], ['Reliability', 'Every shift covered, every promise kept.']];
export default function About() {
  return (<>
    <PageHero eyebrow="About Us" title="The Gate to Excellence in Dubai" lead="A Dubai company built to connect great buildings with great people." crumbs={[['About Us', '/about']]} />
    <section className="light"><div className="wrap split" style={{ alignItems: 'start' }}>
      <div className="prose rv">
        <p className="eyebrow">Our Story</p><h2>Built Around People</h2>
        <p>Golden Gate Facilities Management Services was founded in Dubai with a clear idea: the quality of any building service depends on the quality of the people delivering it. Too many facilities contracts failed not because of process, but because of staffing — unfilled shifts, untrained teams and high turnover.</p>
        <p>So we built a company that controls the whole chain. Our recruitment team sources skilled and semi-skilled talent from across India; our HR team handles visas, payroll and welfare; and our operations team deploys, supervises and measures those people on client sites across the UAE.</p>
        <p>Today we serve hotels, property managers, malls, offices, hospitals, schools, contractors and logistics operators — and we have helped thousands of candidates begin careers in the UAE without paying a single dirham in recruitment fees.</p>
      </div>
      <aside className="rv"><Glance items={[['Founded', String(site.founded)], ['Headquarters', 'Dubai, UAE'], ['Services', 'Facilities · HR · Manpower Supply'], ['Recruitment corridor', 'India → UAE'], ['Licence', site.licence]]} /></aside>
    </div></section>
    <section className="dark"><div className="wrap grid g2">
      <div className="card rv"><p className="eyebrow">Mission</p><h3>To deliver dependable facilities and workforce solutions that let UAE businesses focus on what they do best — while creating fair, safe and rewarding careers for the people we employ.</h3></div>
      <div className="card rv"><p className="eyebrow">Vision</p><h3>To be the UAE&apos;s most trusted name in integrated facilities management and ethical manpower supply.</h3></div>
    </div></section>
    <section className="char"><div className="wrap"><Head eyebrow="Values" title="What We Stand For" />
      <div className="grid g4">{VALUES.map(([t, d]) => <div key={t} className="rv"><h3 className="gold-text">{t}</h3><p className="muted">{d}</p></div>)}</div></div></section>
    <section className="light"><div className="wrap prose rv" style={{ margin: '0 auto' }}>
      <p className="eyebrow">Leadership Message</p><h2>A Word from Our Managing Director</h2>
      <blockquote className="quote" style={{ fontSize: '1.3rem' }}>“Every building we manage and every person we place carries our name. We earn trust one shift at a time — by showing up, doing the work properly and treating our people with dignity. That is the Golden Gate standard.”</blockquote>
      <p className="quote-by" style={{ color: '#8A6A1F' }}>[Name], Managing Director — PLACEHOLDER</p>
    </div></section>
    <section className="dark"><div className="wrap grid g2">
      <div className="rv"><p className="eyebrow">Licences & Compliance</p><h2>Licensed, Accountable, Transparent</h2>
        <ul className="ticks"><li>{site.licence} (PLACEHOLDER)</li><li>Operations aligned with UAE Labour Law and MOHRE regulations</li><li>WPS-compliant payroll for every employee</li><li>India-side recruitment via eMigrate-registered partners (RA licence: PLACEHOLDER)</li><li>Zero recruitment fees charged to candidates</li></ul></div>
      <div className="rv"><p className="eyebrow">Safety & Quality</p><h2>Standards on Every Site</h2>
        <ul className="ticks"><li>HSE inductions and toolbox talks for all staff</li><li>Permit-to-work, safe isolation and work-at-height procedures</li><li>Summer midday-break compliance and heat-stress management</li><li>Quality audits, checklists and monthly KPI reporting</li><li>Management systems aligned with ISO 9001, 14001 and 45001 principles</li></ul></div>
    </div></section>
    <CtaBanner />
  <Explore k="about" />
  </>);
}
