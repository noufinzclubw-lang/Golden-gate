'use client';
import { useEffect, useRef, useState } from 'react';
export default function Counter({ to, suffix = '' }) {
  const ref = useRef(); const [n, setN] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now(); const tick = (t) => { const p = Math.min(1, (t - t0) / 1600); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
    io.observe(ref.current); return () => io.disconnect();
  }, [to]);
  return <b ref={ref} className="gold-text">{n.toLocaleString()}{suffix}</b>;
}
