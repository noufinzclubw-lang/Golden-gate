import { Explore, Linkify } from '@/components/links';
import Link from 'next/link';
import { PageHero } from '@/components/ui';
import { posts } from '@/lib/content';
import { meta } from '@/lib/seo';
export const metadata = meta({ title: 'Insights: FM, Manpower & UAE Recruitment', description: 'Guides on facilities management, manpower supply, UAE work visas and overseas recruitment from India — from the Golden Gate team in Dubai.', path: '/insights' });
export default async function Insights({ searchParams }) {
  const q = ((await searchParams)?.q || '').toLowerCase();
  const list = posts.filter((p) => !q || (p.title + p.desc).toLowerCase().includes(q));
  return (<>
    <PageHero eyebrow="Insights" title="Guides for UAE Businesses and Job Seekers" lead="Practical advice on facilities management, manpower supply, UAE work visas and safe overseas recruitment — written by the Golden Gate team in Dubai." crumbs={[['Insights', '/insights']]}>
      <form action="/insights" role="search" style={{ marginTop: 24, maxWidth: 420 }} className="fl"><input name="q" defaultValue={q} placeholder=" " id="s" /><label htmlFor="s">Search articles</label></form>
    </PageHero>
    <section className="light"><div className="wrap grid g3">
      {list.map((p) => <Link key={p.slug} href={`/insights/${p.slug}`} className="card hover"><p className="byline">{p.date} · {p.read} min read</p><h2 style={{ fontSize: '1.35rem', marginTop: 8 }}>{p.title}</h2><p className="muted">{p.desc}</p><span className="more">Read →</span></Link>)}
      {!list.length && <p>No articles match “{q}”.</p>}
    </div></section>
  <Explore k="insights" cls="dark" />
  </>);
}
