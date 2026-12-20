'use client';
import { useEffect, useState } from 'react';
// G emblem draws itself in gold strokes (ring + skyline bars), the real emblem fades in, then the loader fades into the hero.
export default function Preloader() {
  const [hide, setHide] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem('gg-loaded')) { setGone(true); return; }
    const t = setTimeout(() => { setHide(true); sessionStorage.setItem('gg-loaded', '1'); }, 2000);
    const t2 = setTimeout(() => setGone(true), 2900);
    return () => { clearTimeout(t); clearTimeout(t2); };
  }, []);
  if (gone) return null;
  return (
    <div className={`loader ${hide ? 'hide' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" fill="none" stroke="url(#lg)" strokeWidth="5" strokeLinecap="round">
        <defs><linearGradient id="lg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#8A6A1F" /><stop offset=".5" stopColor="#F3D98B" /><stop offset="1" stopColor="#D4AF37" /></linearGradient></defs>
        <path className="ring" d="M160 60 A75 75 0 1 0 170 120 H115" />
        {[60, 75, 90, 105].map((x, i) => <rect key={x} className="bar" x={x} y={140 - (i + 1) * 22} width="8" height={(i + 1) * 22} fill="#D4AF37" stroke="none" style={{ animationDelay: `${0.4 + i * 0.12}s` }} />)}
      </svg>
      <img src="/brand/emblem.webp" alt="" width="150" height="147" />
    </div>
  );
}
