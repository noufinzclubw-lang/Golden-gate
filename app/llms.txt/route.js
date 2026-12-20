import { services, posts } from '@/lib/content';
import { site, abs } from '@/lib/site';
export const dynamic = 'force-static';
export function GET() {
  const t = `# ${site.name}

> Dubai-based company providing facilities management, HR management and manpower supply across the UAE, and ethical zero-fee recruitment of skilled and semi-skilled workers from India for UAE employers.

Contact: ${site.phone} · ${site.email} · ${site.address.street} · ${site.hours}

## Services
${Object.entries(services).map(([k, s]) => `- [${s.name}](${abs(`/services/${k}`)}): ${s.meta}`).join('\n')}

## Recruitment & Careers
- [Recruitment India to UAE](${abs('/recruitment')}): How Indian candidates are hired for UAE jobs. No fees charged to candidates.
- [Current Openings](${abs('/careers')})
- [Hire Manpower](${abs('/hire-manpower')})

## Insights
${posts.map((p) => `- [${p.title}](${abs(`/insights/${p.slug}`)}): ${p.desc}`).join('\n')}

## Company
- [About](${abs('/about')}) · [Industries](${abs('/industries')}) · [Contact](${abs('/contact')})
`;
  return new Response(t, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
