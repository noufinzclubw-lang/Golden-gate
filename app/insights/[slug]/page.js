import { Explore, Linkify } from '@/components/links';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero, JsonLd, CtaBanner } from '@/components/ui';
import { posts } from '@/lib/content';
import { meta } from '@/lib/seo';
import { abs, site } from '@/lib/site';
export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));
const get = async (p) => { const { slug } = await p; return posts.find((x) => x.slug === slug); };
export async function generateMetadata({ params }) {
  const p = await get(params);
  return p ? meta({ title: p.title.length > 58 ? p.title.split(':')[0] : p.title, description: p.desc, path: `/insights/${p.slug}`, type: 'article' }) : {};
}
const AUTHOR = 'Golden Gate Editorial Team'; // PLACEHOLDER: replace with named author + bio
const Block = ([t, c], self) => t === 'p' ? <p><Linkify text={c} self={self} /></p> : t === 'h2' ? <h2>{c}</h2> : t === 'ul' ? <ul>{c.map((x) => <li key={x}>{x}</li>)}</ul> : t === 'ol' ? <ol>{c.map((x) => <li key={x}>{x}</li>)}</ol> :
  <table><thead><tr>{c[0].map((h) => <th key={h}>{h}</th>)}</tr></thead><tbody>{c.slice(1).map((r) => <tr key={r[0]}>{r.map((d, i) => <td key={i}>{d}</td>)}</tr>)}</tbody></table>;
export default async function Post({ params }) {
  const p = await get(params); if (!p) notFound();
  return (<>
    <PageHero eyebrow="Insights" title={p.title} lead={p.desc} crumbs={[['Insights', '/insights'], [p.title, `/insights/${p.slug}`]]}>
      <p className="byline">By {AUTHOR} · Published {p.date} · Last updated <time dateTime={p.updated}>{p.updated}</time> · {p.read} min read</p>
    </PageHero>
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: p.title, description: p.desc, datePublished: p.date, dateModified: p.updated, image: abs('/og-image.jpg'), mainEntityOfPage: abs(`/insights/${p.slug}`), author: { '@type': 'Organization', name: AUTHOR, url: site.url }, publisher: { '@id': abs('/#org') } }} />
    <section className="light"><article className="wrap prose">{p.body.map((b, i) => <div key={i}>{Block(b, `/insights/${p.slug}`)}</div>)}
      <hr className="rule" /><p>Related: {posts.filter((x) => x.slug !== p.slug).slice(0, 3).map((x) => <span key={x.slug}><Link href={`/insights/${x.slug}`} style={{ color: '#8A6A1F' }}>{x.title}</Link> · </span>)}<Link href="/services" style={{ color: '#8A6A1F' }}>Our services</Link></p>
    </article></section>
    <CtaBanner />
  <Explore k="post" />
  </>);
}
