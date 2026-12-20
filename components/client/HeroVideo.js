'use client';
import { useEffect, useRef, useState } from 'react';
import { QuoteButton } from './EnquiryForm';

/*
 * ───────── SCROLL-DRIVEN HERO ─────────
 * The hero pins for 4 viewport-heights. Scrolling moves through five clips: each one
 * cross-fades in and slowly zooms in step with scroll progress (scrubbed), while the headline changes by stage.
 * Clips live in /public/video/hero-1.mp4 … hero-5.mp4 (stock footage, Mixkit free licence, 720p).
 * To swap in custom footage, replace those files (keep each under ~6 MB), or edit CLIPS below.
 * Only clip 1 (and the next one) load up front; later clips load as the user scrolls near them.
 */
const CLIPS = [
  { src: '/video/hero-1.mp4', label: 'Dubai Skyline', stage: 0 },
  { src: '/video/hero-2.mp4', label: 'Hospitality & Housekeeping', stage: 1 },
  { src: '/video/hero-3.mp4', label: 'MEP & HVAC Systems', stage: 1 },
  { src: '/video/hero-4.mp4', label: 'Skilled Technical Workforce', stage: 2 },
  { src: '/video/hero-5.mp4', label: 'Dubai · Where It Comes Together', stage: 3 },
];
const N = CLIPS.length;

const STAGES = [
  ['Where Excellence Opens Every Door.', 'Integrated facilities, HR and manpower solutions for the UAE\'s most demanding properties.'],
  ['Facilities Managed. Standards Elevated.', 'Cleaning, MEP maintenance, security and landscaping — one partner, one standard.'],
  ['Skilled Manpower, Trusted Across the UAE.', 'Trained technicians, housekeeping, security and hospitality teams deployed on your timeline.'],
  ['India\'s Finest Talent. Dubai\'s Leading Businesses.', 'Ethical, zero-fee recruitment connecting skilled Indian professionals with UAE employers.'],
];

export default function HeroVideo() {
  const root = useRef(), bar = useRef(), emblem = useRef();
  const layers = useRef([]), vids = useRef([]);
  const [clip, setClip] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    // Runs on every screen size. Phones/tablets get a lighter effect (no blur, smaller zoom).
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = matchMedia('(max-width: 1024px)').matches;
    setReduced(calm);
    let scrub = calm; // true = drive frames from scroll position instead of autoplay
    const V = vids.current;
    const load = (i) => {
      const v = V[i]; if (!v || v.src) return;
      // Mobile browsers only autoplay when muted + playsinline are real attributes (React omits `muted` in SSR HTML)
      v.muted = true; v.defaultMuted = true; v.playsInline = true;
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
      v.preload = 'auto'; v.src = CLIPS[i].src; v.load();
    };
    const play = (i) => V.forEach((v, j) => {
      if (!v) return;
      if (j === i || j === i - 1) { load(j); if (!scrub) v.play().catch(() => { scrub = true; }); } else v.pause();
    });
    load(0); load(1); play(0);
    // Autoplay blocked (e.g. iOS Low Power Mode)? Retry on the first touch / click.
    const kick = () => { if (calm) return; scrub = false; play(cur); };
    window.addEventListener('touchstart', kick, { once: true, passive: true });
    window.addEventListener('pointerdown', kick, { once: true });

    let ctx, killed = false, cur = 0, raf = 0;
    const seek = (p) => { // scroll-scrubbed fallback for the active clip
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const local = Math.min(1, Math.max(0, p * N - cur)), v = V[cur];
        if (v && v.duration && v.readyState >= 1) v.currentTime = local * (v.duration - 0.1);
      });
    };
    (async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (killed) return;
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.config({ ignoreMobileResize: true }); // avoid jumps when the mobile address bar shows/hides
      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: root.current, start: 'top top', end: `+=${N * (small ? 70 : 85)}%`, pin: true, scrub: small ? 0.5 : 0.8, anticipatePin: 1, invalidateOnRefresh: true,
            onUpdate: (s) => {
              if (!bar.current) return; // unmounted (route change)
              bar.current.style.width = `${s.progress * 100}%`;
              const i = Math.min(N - 1, Math.floor(s.progress * N + 0.12));
              if (i !== cur) { cur = i; setClip(i); play(i); load(i + 1); }
              if (scrub) seek(s.progress);
            },
          },
        });
        const z = calm ? 1 : small ? 1.12 : 1.22;
        layers.current.forEach((el, i) => {
          // Scroll-linked slow zoom across each clip's segment
          tl.fromTo(el, { scale: z }, { scale: 1, duration: 1.3 }, Math.max(0, i - 0.3));
          // Cross-fade the next clip in over the previous one (blur only on desktop: cheaper on phones)
          if (i > 0) tl.fromTo(el, { opacity: 0, filter: small || calm ? 'none' : 'blur(8px) brightness(1.4)' }, { opacity: 1, filter: small || calm ? 'none' : 'blur(0px) brightness(1)', duration: 0.3 }, i - 0.3);
        });
        tl.fromTo(emblem.current, { opacity: 0, scale: 0.85, y: 30 }, { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'power2.out' }, N - 0.55);
      }, root);
    })();
    return () => { killed = true; cancelAnimationFrame(raf); window.removeEventListener('touchstart', kick); window.removeEventListener('pointerdown', kick); ctx?.revert(); };
  }, []);

  const stage = CLIPS[clip].stage;
  return (
    // Stable React-owned wrapper: GSAP inserts its pin-spacer *inside* this div, so React can always unmount it cleanly.
    <div className="hero-wrap">
    <section ref={root} className="hero" aria-label="Introduction">
      <div className="layers" aria-hidden="true">
        {CLIPS.map((c, i) => (
          <div key={c.src} className="layer" ref={(el) => (layers.current[i] = el)} style={{ opacity: i === 0 ? 1 : 0 }}>
            <video ref={(el) => (vids.current[i] = el)} muted loop={!reduced} playsInline preload="none" poster={`/video/poster-${i + 1}.webp`} />
          </div>
        ))}
      </div>
      <div className="shade" />
      <img ref={emblem} className="hero-emblem" src="/brand/emblem.webp" alt="" aria-hidden="true" width="160" height="157" />
      <div ref={bar} className="progress" aria-hidden="true" />
      <div className="wrap hero-inner">
        <div className="stages">
          {STAGES.map(([h, p], i) => {
            const T = i === 0 ? 'h1' : 'h2';
            return (
              <div key={i} className={`stage ${i === stage ? 'on' : ''}`} aria-hidden={i !== stage}>
                <p className="eyebrow">Golden Gate · Dubai</p>
                <T style={{ fontSize: 'clamp(2.2rem,5.5vw,4.4rem)' }}>{h.split(' ').map((w, j, a) => j >= a.length - 2 ? <span key={j} className="gold-text">{w} </span> : w + ' ')}</T>
                <p>{p}</p>
                <div className="btn-row">
                  <QuoteButton>Request a Quote</QuoteButton>
                  <a className="btn btn-line" href="/careers" tabIndex={i === stage ? 0 : -1}>Apply for Jobs</a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {<>
        <div className="clip-meta" aria-hidden="true"><b>{String(clip + 1).padStart(2, '0')}</b><span>/ {String(N).padStart(2, '0')}</span><i>{CLIPS[clip].label}</i></div>
        <ol className="clip-dots" aria-hidden="true">{CLIPS.map((c, i) => <li key={c.src} className={i === clip ? 'on' : i < clip ? 'past' : ''} />)}</ol>
      </>}
      <div className="scroll-ind" aria-hidden="true" />
      <p className="ticker">Facilities • Human Resources • Manpower Supply</p>
    </section>
    </div>
  );
}
