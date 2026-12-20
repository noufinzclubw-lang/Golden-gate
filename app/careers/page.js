import { Explore, Linkify } from '@/components/links';
import Link from 'next/link';
import { PageHero, Head, Faq } from '@/components/ui';
import JobsList from '@/components/client/JobsList';
import { jobs } from '@/lib/content';
import { meta } from '@/lib/seo';
export const metadata = meta({ title: 'Careers & Jobs in Dubai for Indians', description: 'Current job openings in Dubai and the UAE: technicians, electricians, plumbers, housekeeping, security, drivers and more. Zero recruitment fees.', path: '/careers' });
export default function Careers() {
  return (<>
    <PageHero eyebrow="Careers" title="Current Openings in the UAE" lead="Verified roles with UAE employers. Apply free — we never charge candidates." crumbs={[['Careers', '/careers']]} />
    <section className="light"><div className="wrap"><JobsList jobs={jobs} /></div></section>
    <section className="dark"><div className="wrap">
      <Head eyebrow="How to Apply" title="Three Simple Steps" lead="Applying is free. We never charge candidates any fee — not for the job, the visa or the ticket." />
      <ol className="steps" style={{ listStyle: 'none' }}>
        <li className="step rv"><h3>Choose a role</h3><p className="muted">Filter by role, location and experience, then open the job details.</p></li>
        <li className="step rv"><h3>Upload your CV</h3><p className="muted">Click Apply Now and attach your CV (PDF/DOC, max 5 MB).</p></li>
        <li className="step rv"><h3>Interview & offer</h3><p className="muted">Shortlisted candidates are called for interview and trade test, then receive a written offer.</p></li>
      </ol>
      <p className="center" style={{ marginTop: 30 }}>Not sure which role fits? <Link href="/recruitment#apply" className="inlink" style={{ color: '#F3D98B' }}>Send a general application</Link> · Read <Link href="/insights/documents-required-to-work-in-dubai-from-india" style={{ color: '#F3D98B' }}>documents needed to work in Dubai</Link></p>
    </div></section>
    <Faq items={[
      ['Are these jobs in Dubai for Indians?', 'Yes. Most openings are recruited from India for employers in Dubai and across the UAE. Candidates already in the UAE may also apply.'],
      ['Is there any fee to apply?', 'No. Golden Gate never charges candidates. If anyone asks you for money in our name, report it immediately.'],
      ['What salary and benefits are offered?', 'Each listing shows the monthly salary range in AED. Most roles include visa, medical insurance, accommodation and transport, confirmed in your written offer.'],
      ['How long does hiring take?', 'Usually 4–8 weeks from interview to arrival, depending on documents and visa processing.'],
      ['Can freshers apply?', 'Yes, for helper, housekeeping and some hospitality roles. Skilled trades normally need 2+ years of experience.'],
    ]} />
  <Explore k="careers" />
  </>);
}
