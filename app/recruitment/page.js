import { Explore, Linkify } from '@/components/links';
import Link from 'next/link';
import { PageHero, Head, Faq, Glance } from '@/components/ui';
import EnquiryForm from '@/components/client/EnquiryForm';
import { jobCategories } from '@/lib/content';
import { meta } from '@/lib/seo';
import { site } from '@/lib/site';
export const metadata = meta({ title: 'Recruitment Agency India to UAE', description: 'Ethical overseas recruitment from India to the UAE. Jobs in Dubai for Indians with zero fees, visa support and a transparent process.', path: '/recruitment' });
const STEPS = [['Apply', 'Submit your CV online or through our India partners.'], ['Screening', 'Phone interview, document check and shortlisting.'], ['Interview & Trade Test', 'Meet the employer and prove your skills.'], ['Offer Letter', 'Written offer with salary, benefits and contract terms.'], ['Medical & Documents', 'GAMCA medical, attestation and eMigrate clearance.'], ['Visa & Travel', 'UAE work visa issued; flight arranged by the employer.'], ['Arrival & Onboarding', 'Airport pickup, accommodation, Emirates ID and induction.']];
const FAQS = [
  ['How do Indian candidates get hired for jobs in Dubai?', 'Candidates apply with their CV, pass screening, an interview and a trade test, then receive a written offer. After medicals and document checks, the employer applies for the UAE work visa. Once issued, the candidate travels and completes Emirates ID and onboarding in Dubai.'],
  ['Do I have to pay any fee to Golden Gate?', 'No. We never charge candidates a recruitment, visa, processing or placement fee. Employers pay all recruitment costs. If anyone asks you for money in our name, report it immediately.'],
  ['How long does the process take?', 'Typically 4–8 weeks from interview to arrival, depending on documents, attestation and visa processing times.'],
  ['Who pays for the visa and flight?', 'The employer. Under UAE law, recruitment and visa costs are the employer\'s responsibility.'],
  ['What documents do I need?', 'A valid passport, photographs, educational and trade certificates, experience letters and, for ECR passports, emigration clearance. See our full document guide in Insights.'],
  ['Will I get accommodation in the UAE?', 'Most of our roles include accommodation and transport or an allowance. The offer letter states exactly what is provided.'],
];
export default function Recruitment() {
  return (<>
    <PageHero eyebrow="Recruitment · India → UAE" title="Jobs in Dubai for Indians — The Ethical Way" lead="We recruit skilled and semi-skilled professionals from across India for verified employers in the UAE. No fees. No false promises." crumbs={[['Recruitment', '/recruitment']]}>
      <div className="btn-row"><a className="btn btn-gold" href="#apply">Apply Now</a><Link className="btn btn-line" href="/careers">View Openings</Link></div>
    </PageHero>
    <section className="light"><div className="wrap split" style={{ alignItems: 'start' }}>
      <div className="prose rv"><p className="eyebrow">How It Works</p><h2>How does overseas recruitment from India to the UAE work?</h2>
        <p className="answer">Overseas recruitment from India to the UAE links Indian job seekers with UAE employers through a licensed process: screening, interview, written offer, medical tests, emigration clearance and a UAE work visa. Ethical recruiters charge candidates nothing — the employer covers recruitment, visa and travel costs.</p></div>
      <aside className="rv"><Glance items={[['Candidate fee', 'ZERO — always'], ['Typical timeline', '4–8 weeks'], ['Destinations', 'Dubai, Sharjah, Abu Dhabi, Ajman'], ['Support', 'Documents, visa, travel, onboarding']]} /></aside>
    </div></section>
    <section className="dark"><div className="wrap"><Head eyebrow="Step by Step" title="Your Journey to the UAE" />
      <ol className="steps" style={{ listStyle: 'none' }}>{STEPS.map(([t, d]) => <li key={t} className="step rv"><h3>{t}</h3><p className="muted">{d}</p></li>)}</ol></div></section>
    <section className="char"><div className="wrap"><Head eyebrow="Job Categories" title="Roles We Recruit For" />
      <div className="grid g3">{jobCategories.map((c) => <Link key={c} href="/careers" className="card rv" style={{ padding: 24 }}><h3 style={{ margin: 0 }}>{c}</h3></Link>)}</div></div></section>
    <section className="light"><div className="wrap grid g2">
      <div className="rv"><p className="eyebrow">Documentation & Visa</p><h2>We Support Every Document</h2>
        <ul className="ticks"><li>Passport validity and ECR/ECNR guidance</li><li>Certificate attestation (HRD, MEA, UAE Embassy)</li><li>GAMCA medical appointment</li><li>eMigrate emigration clearance</li><li>UAE entry permit, residence visa and Emirates ID</li></ul>
        <p style={{ marginTop: 16 }}>Read: <Link href="/insights/documents-required-to-work-in-dubai-from-india" style={{ color: '#8A6A1F' }}>Documents required to work in Dubai from India</Link>.</p></div>
      <div className="rv"><p className="eyebrow">Our Promise</p><h2>Ethical Recruitment</h2>
        <ul className="ticks"><li><b>No fees charged to candidates</b> — ever</li><li>Transparent written offers before any travel</li><li>Contracts that match the offer you accepted</li><li>You keep your own passport in the UAE</li><li>Grievance support throughout your contract</li></ul></div>
    </div></section>
    <section className="dark"><div className="wrap"><div className="alert rv" role="note">
      <h2 style={{ fontSize: '1.5rem' }}>⚠ Fraud Alert</h2>
      <p>Golden Gate does <b>not</b> charge job seekers any money and does not use personal email or unofficial WhatsApp numbers to make offers. Our only official contacts are <b>{site.email}</b> and <b>{site.phone}</b>. If anyone asks you for payment in our name, do not pay — report it to us and to local police. <Link href="/insights/how-to-spot-fake-overseas-job-offers" style={{ color: '#F3D98B' }}>How to spot fake job offers →</Link></p>
    </div></div></section>
    <section className="char skyline-bg" id="apply"><div className="wrap split">
      <div className="rv"><p className="eyebrow">Apply</p><h2>Submit Your Application</h2><p className="lead">Upload your CV and our recruitment team will contact you when a suitable role opens.</p></div>
      <div className="rv"><EnquiryForm variant="candidate" /></div>
    </div></section>
    <Faq items={FAQS} title="Recruitment FAQs" />
  <Explore k="recruitment" cls="char" />
  </>);
}
