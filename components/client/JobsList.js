'use client';
import { useState } from 'react';
import Link from 'next/link';
export default function JobsList({ jobs }) {
  const [f, setF] = useState({ category: '', location: '', exp: '' });
  const opts = (k) => [...new Set(jobs.map((j) => j[k]))];
  const list = jobs.filter((j) => Object.entries(f).every(([k, v]) => !v || j[k] === v));
  const sel = (k, label, labelOf = (x) => x) => (
    <label><span className="sr">{label}</span>
      <select value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })}><option value="">All {label}</option>{opts(k).map((o) => <option key={o} value={o}>{labelOf(o)}</option>)}</select></label>);
  return (<>
    <div className="filters" role="search">{sel('category', 'Roles')}{sel('location', 'Locations')}{sel('exp', 'Experience', (o) => jobs.find((j) => j.exp === o).expLabel)}</div>
    <p className="muted" aria-live="polite" style={{ marginBottom: 20 }}>{list.length} opening{list.length !== 1 && 's'}</p>
    <div className="grid g3">{list.map((j) => (
      <Link key={j.slug} href={`/careers/${j.slug}`} className="card hover">
        <span className="tag">{j.category}</span><span className="tag">{j.location}</span>
        <h3 style={{ marginTop: 10 }}>{j.title}</h3><p className="muted">{j.desc}</p>
        <p style={{ marginTop: 10, fontSize: '.9rem' }}>Experience: {j.expLabel} · AED {j.salary[0].toLocaleString()}–{j.salary[1].toLocaleString()}/month</p>
        <span className="more">View & Apply →</span>
      </Link>))}</div>
  </>);
}
