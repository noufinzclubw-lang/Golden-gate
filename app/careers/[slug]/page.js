import { Explore, Linkify } from '@/components/links';
import { notFound } from 'next/navigation';
import { PageHero, JsonLd, Glance } from '@/components/ui';
import EnquiryForm from '@/components/client/EnquiryForm';
import { jobs } from '@/lib/content';
import { meta } from '@/lib/seo';
import { site, abs } from '@/lib/site';
export const dynamicParams = false;
export const generateStaticParams = () => jobs.map((j) => ({ slug: j.slug }));
const get = async (p) => { const { slug } = await p; return jobs.find((j) => j.slug === slug); };
export async function generateMetadata({ params }) {
  const j = await get(params);
  return j ? meta({ title: `${j.title} Job in ${j.location}`, description: `${j.title} vacancy in ${j.location}, UAE. ${j.expLabel} experience, AED ${j.salary[0]}–${j.salary[1]}/month. Apply free with Golden Gate.`, path: `/careers/${j.slug}` }) : {};
}
export default async function Job({ params }) {
  const j = await get(params); if (!j) notFound();
  const valid = new Date(new Date(j.posted).getTime() + 60 * 864e5).toISOString().slice(0, 10);
  return (<>
    <PageHero eyebrow={j.category} title={`${j.title} — ${j.location}`} lead={j.desc} crumbs={[['Careers', '/careers'], [j.title, `/careers/${j.slug}`]]} />
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'JobPosting', title: j.title, description: `<p>${j.desc}</p><p>Accommodation, transport, visa and medical insurance provided. No recruitment fees charged to candidates.</p>`,
      datePosted: j.posted, validThrough: valid, employmentType: j.type, directApply: true, url: abs(`/careers/${j.slug}`),
      hiringOrganization: { '@type': 'Organization', name: site.name, sameAs: site.url, logo: abs('/brand/logo-full.png') },
      jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: j.location, addressCountry: 'AE' } },
      applicantLocationRequirements: { '@type': 'Country', name: 'India' },
      baseSalary: { '@type': 'MonetaryAmount', currency: 'AED', value: { '@type': 'QuantitativeValue', minValue: j.salary[0], maxValue: j.salary[1], unitText: 'MONTH' } } }} />
    <section className="light"><div className="wrap split" style={{ alignItems: 'start' }}>
      <div className="prose rv">
        <h2>About the Role</h2><p>{j.desc}</p>
        <h2>Benefits</h2><ul><li>Employment visa and medical insurance</li><li>Shared accommodation and transport (or allowance)</li><li>Overtime as per UAE Labour Law</li><li>Annual leave and air ticket as per contract</li><li><b>Zero recruitment fee</b></li></ul>
        <h2>Requirements</h2><ul><li>{j.expLabel} relevant experience</li><li>Passport valid 2+ years</li><li>Relevant certificates (where applicable)</li><li>Basic English communication</li></ul>
        <div style={{ marginTop: 24 }}><Glance items={[['Location', `${j.location}, UAE`], ['Salary', `AED ${j.salary[0].toLocaleString()}–${j.salary[1].toLocaleString()} / month`], ['Experience', j.expLabel], ['Posted', j.posted]]} /></div>
      </div>
      <div className="rv" id="apply"><EnquiryForm variant="candidate" job={j.title} title="Apply Now" /></div>
    </div></section>
  <Explore k="job" />
  </>);
}
