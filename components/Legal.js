import { PageHero } from './ui';
import { site } from '@/lib/site';
export default function Legal({ title, path, sections }) {
  return (<>
    <PageHero eyebrow="Legal" title={title} lead={`Last updated: 20 December 2026`} crumbs={[[title, path]]} />
    <section className="light"><div className="wrap prose">
      {sections.map(([h, p]) => <div key={h}><h2>{h}</h2><p>{p}</p></div>)}
      <h2>Contact</h2><p>{site.name}, {site.address.street}. Email: {site.email}. Phone: {site.phone}.</p>
      <p><em>This is a template and should be reviewed by a qualified UAE legal adviser before publication.</em></p>
    </div></section>
  </>);
}
