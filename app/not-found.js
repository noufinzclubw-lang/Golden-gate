import Link from 'next/link';
export const metadata = { title: 'Page Not Found', robots: { index: false } };
export default function NotFound() {
  return (
    <section className="dark skyline-bg" style={{ minHeight: '100svh', display: 'grid', placeItems: 'center' }}><div className="wrap center">
      <img src="/brand/emblem.webp" alt="" width="120" height="118" style={{ margin: '0 auto 20px' }} />
      <p className="eyebrow">Error 404</p>
      <h1>This Door Is <span className="gold-text">Closed</span></h1>
      <p className="lead" style={{ marginTop: 16 }}>The page you are looking for has moved or no longer exists. Every other gate is open.</p>
      <div className="btn-row"><Link className="btn btn-gold" href="/">Back to Home</Link><Link className="btn btn-line" href="/contact">Contact Us</Link></div>
    </div></section>
  );
}
