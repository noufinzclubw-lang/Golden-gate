import Link from 'next/link';
import { Head } from './ui';

// Phrase → URL map for contextual internal links (first match per paragraph, never to the current page).
const MAP = [
  [/integrated facilities management|facilities management|integrated FM/i, '/services/facilities-management'],
  [/HR management|HR department|payroll/i, '/services/hr-management'],
  [/manpower supply|outsourced manpower|manpower supplier/i, '/services/manpower-supply'],
  [/housekeeping|cleaning/i, '/services/cleaning-housekeeping'],
  [/MEP|HVAC|chillers?/i, '/services/mep-maintenance'],
  [/security guards?|manned guarding/i, '/services/security-services'],
  [/pest control|pest management/i, '/services/pest-control'],
  [/landscap\w+|irrigation/i, '/services/landscaping'],
  [/recruit\w* (?:from|in|across) India|India to (?:the )?UAE|recruitment corridor/i, '/recruitment'],
  [/job offers?|job openings?|current openings/i, '/careers'],
  [/documents?|attestation|eMigrate/i, '/insights/documents-required-to-work-in-dubai-from-india'],
  [/fake|scam|fraud\w*/i, '/insights/how-to-spot-fake-overseas-job-offers'],
  [/direct hiring|hire staff directly/i, '/insights/manpower-supply-vs-direct-hiring-uae'],
  [/hotels?|malls?|hospitals?|construction|logistics|warehous\w+/i, '/industries'],
  [/request a quote|proposal|site survey/i, '/contact'],
];

export function Linkify({ text, self = '', max = 2 }) {
  const out = []; let rest = text, used = 0; const seen = new Set([self]);
  while (used < max) {
    let best = null;
    for (const [re, href] of MAP) {
      if (seen.has(href)) continue;
      const m = rest.match(re);
      if (m && (!best || m.index < best.m.index)) best = { m, href };
    }
    if (!best) break;
    const { m, href } = best; seen.add(href);
    out.push(rest.slice(0, m.index), <Link key={used} href={href} className="inlink">{m[0]}</Link>);
    rest = rest.slice(m.index + m[0].length); used++;
  }
  out.push(rest);
  return <>{out}</>;
}

// Page-to-page "Explore more" link sets
const L = {
  fm: ['/services/facilities-management', 'Facilities Management', 'Integrated FM under one SLA'],
  hr: ['/services/hr-management', 'HR Management', 'Payroll, visas and compliance'],
  mp: ['/services/manpower-supply', 'Manpower Supply', 'Skilled workers on demand'],
  rec: ['/recruitment', 'Recruitment India → UAE', 'Ethical, zero-fee hiring'],
  car: ['/careers', 'Current Openings', 'Jobs in Dubai for Indians'],
  hire: ['/hire-manpower', 'Hire Manpower', 'Employer request form'],
  ind: ['/industries', 'Industries', 'Sector-specific teams'],
  ins: ['/insights', 'Insights', 'Guides and articles'],
  abt: ['/about', 'About Us', 'Our story and standards'],
  con: ['/contact', 'Contact', 'Call, WhatsApp or email'],
  docs: ['/insights/documents-required-to-work-in-dubai-from-india', 'Documents for UAE Jobs', 'Candidate checklist'],
  fake: ['/insights/how-to-spot-fake-overseas-job-offers', 'Spot Fake Job Offers', 'Protect yourself'],
  vs: ['/insights/manpower-supply-vs-direct-hiring-uae', 'Manpower vs Direct Hiring', 'Cost & risk compared'],
  what: ['/insights/what-is-facilities-management-uae', 'What Is FM?', 'A guide for UAE businesses'],
};
export const EXPLORE = {
  about: ['fm', 'hr', 'mp', 'rec'], services: ['ind', 'hire', 'what', 'vs'], industries: ['fm', 'mp', 'hire', 'con'],
  recruitment: ['car', 'docs', 'fake', 'abt'], careers: ['rec', 'docs', 'fake', 'con'], hire: ['mp', 'hr', 'vs', 'ind'],
  insights: ['fm', 'mp', 'rec', 'con'], contact: ['fm', 'mp', 'rec', 'car'], job: ['car', 'rec', 'docs', 'fake'],
  fm: ['mp', 'hr', 'what', 'ind'], hr: ['mp', 'fm', 'vs', 'hire'], mp: ['hire', 'rec', 'vs', 'hr'], sub: ['fm', 'mp', 'ind', 'con'],
  post: ['fm', 'mp', 'rec', 'car'],
};
export function Explore({ k, cls = 'char', title = 'Explore More' }) {
  return (
    <section className={`${cls} explore`}><div className="wrap">
      <Head eyebrow="Keep Exploring" title={title} />
      <nav aria-label="Related pages" className="grid g4">{EXPLORE[k].map((x) => { const [h, t, d] = L[x];
        return <Link key={h} href={h} className="card rv"><h3 className="gold-text">{t}</h3><p className="muted">{d}</p><span className="more">Visit →</span></Link>; })}</nav>
    </div></section>
  );
}
