import { Explore, Linkify } from '@/components/links';
import { PageHero, Glance, Head, Faq } from '@/components/ui';
import { services } from '@/lib/content';
import EnquiryForm from '@/components/client/EnquiryForm';
import { meta } from '@/lib/seo';
export const metadata = meta({ title: 'Hire Skilled Workers in Dubai', description: 'Hire skilled workers in Dubai and outsourced manpower in the UAE. Request technicians, housekeeping, security, drivers and helpers from Golden Gate.', path: '/hire-manpower' });
export default function Hire() {
  return (<>
    <PageHero eyebrow="For Employers" title="Hire Skilled Manpower in Dubai" lead="Tell us the roles, numbers and start date. We'll send a shortlist and an all-inclusive rate." crumbs={[['Hire Manpower', '/hire-manpower']]} />
    <section className="dark skyline-bg"><div className="wrap split" style={{ alignItems: 'start' }}>
      <div className="rv">
        <h2>Outsourced Manpower, Without the Overhead</h2>
        <ul className="ticks"><li>UAE-based workers in 2–7 days</li><li>Recruitment from India in 4–8 weeks</li><li>Visa, insurance, accommodation and transport included</li><li>Interview and trade-test candidates before they join</li><li>Free replacement as per contract</li></ul>
        <div style={{ marginTop: 30 }}><Glance items={[['Roles', 'Technicians · Electricians · Plumbers · Housekeeping · Security · Drivers · Hospitality · Helpers · Supervisors'], ['Contracts', 'Daily · Monthly · Project · Long-term']]} /></div>
      </div>
      <div className="rv"><EnquiryForm variant="employer" service="Manpower Supply" title="Employer Request" /></div>
    </div></section>
    <section className="light"><div className="wrap">
      <Head eyebrow="Process" title="How Hiring Manpower Works" />
      <ol className="steps" style={{ listStyle: 'none' }}>
        {[['Share requirements', 'Roles, headcount, start date, site and shift pattern.'], ['Receive shortlist & rate', 'CVs and an all-inclusive monthly rate within 48 hours.'], ['Interview & trade test', 'You select the candidates who join your site.'], ['Deploy & manage', 'We handle visas, payroll, housing, transport and replacements.']].map(([t, d]) => <li key={t} className="step rv"><h3>{t}</h3><p className="muted">{d}</p></li>)}
      </ol>
    </div></section>
    <Faq cls="dark" items={services['manpower-supply'].faqs} title="Hiring Manpower FAQs" />
  <Explore k="hire" />
  </>);
}
