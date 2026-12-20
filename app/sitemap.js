import { services, jobs, posts } from '@/lib/content';
import { abs } from '@/lib/site';
export default function sitemap() {
  const now = new Date();
  const s = ['/', '/about', '/services', '/industries', '/recruitment', '/careers', '/hire-manpower', '/insights', '/contact', '/privacy-policy', '/terms', '/cookie-policy'];
  const lang = (u) => ({ languages: { 'en-AE': u, 'en-IN': u } });
  return [
    ...s.map((p) => ({ url: abs(p), lastModified: now, changeFrequency: 'monthly', priority: p === '/' ? 1 : 0.7, alternates: lang(abs(p)) })),
    ...Object.keys(services).map((k) => ({ url: abs(`/services/${k}`), lastModified: now, priority: 0.9, alternates: lang(abs(`/services/${k}`)) })),
    ...jobs.map((j) => ({ url: abs(`/careers/${j.slug}`), lastModified: new Date(j.posted), priority: 0.6 })),
    ...posts.map((p) => ({ url: abs(`/insights/${p.slug}`), lastModified: new Date(p.updated), priority: 0.6 })),
  ];
}
