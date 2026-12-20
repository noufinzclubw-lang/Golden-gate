import { Explore, Linkify } from '@/components/links';
import { PageHero, Icon, Faq } from '@/components/ui';
import EnquiryForm from '@/components/client/EnquiryForm';
import { meta } from '@/lib/seo';
import { site, waLink, telLink } from '@/lib/site';
export const metadata = meta({ title: 'Contact Golden Gate FMS Dubai', description: 'Contact Golden Gate Facilities Management Services in Dubai by phone, email or WhatsApp, or send an enquiry for FM, HR or manpower supply.', path: '/contact' });
export default function Contact() {
  const items = [['pin', 'Office', site.address.street], ['phone', 'Phone', <a key="p" href={telLink}>{site.phone}</a>], ['mail', 'Email', <a key="m" href={`mailto:${site.email}`}>{site.email}</a>], ['wa', 'WhatsApp', <a key="w" href={waLink('a general enquiry')} target="_blank" rel="noopener">Chat with us</a>], ['clock', 'Hours', site.hours]];
  return (<>
    <PageHero eyebrow="Contact" title="Let's Talk" lead="Call, message or send an enquiry — our Dubai team replies within one business day." crumbs={[['Contact', '/contact']]} />
    <section className="dark skyline-bg"><div className="wrap split" style={{ alignItems: 'start' }}>
      <div className="rv">
        <div className="grid" style={{ gap: 18 }}>{items.map(([i, l, v]) => <div key={l} style={{ display: 'flex', gap: 16, alignItems: 'center' }}><div className="icon" style={{ margin: 0 }}><Icon n={i} fill={i === 'wa'} /></div><div><p className="eyebrow" style={{ margin: 0 }}>{l}</p><p>{v}</p></div></div>)}</div>
        <div className="btn-row"><a className="btn btn-gold" href={waLink('a general enquiry')} target="_blank" rel="noopener">WhatsApp Us</a><a className="btn btn-line" href={telLink}>Call Now</a></div>
      </div>
      <div className="rv"><EnquiryForm title="Send an Enquiry" /></div>
    </div></section>
    <section style={{ padding: 0 }}><iframe title="Golden Gate office location in Dubai" src={site.mapEmbed} width="100%" height="420" style={{ border: 0, display: 'block', filter: 'grayscale(1) invert(.9) contrast(.9)' }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></section>
    <Faq items={[
      ['How quickly will you respond?', 'We reply to enquiries within one business day, and usually within a few hours on WhatsApp during office hours.'],
      ['Can you visit our site before quoting?', 'Yes. We offer a free site survey for facilities management and large manpower requirements in Dubai and the northern emirates.'],
      ['I am a job seeker — who should I contact?', 'Please apply through our Careers or Recruitment pages so your CV reaches the recruitment team directly. We never charge candidates any fee.'],
    ]} title="Contact FAQs" />
  <Explore k="contact" />
  </>);
}
