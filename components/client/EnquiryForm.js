'use client';
import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import { track } from '@/lib/track';
import { jobCategories } from '@/lib/content';

const SERVICES = ['Facilities Management', 'HR Management', 'Manpower Supply', 'Recruitment', 'Other'];
const CODES = [['+971', 'UAE +971'], ['+91', 'India +91'], ['+966', 'KSA +966'], ['+974', 'Qatar +974'], ['+968', 'Oman +968'], ['+973', 'Bahrain +973'], ['+965', 'Kuwait +965'], ['+44', 'UK +44'], ['+1', 'US +1']];
const SITEKEY = process.env.NEXT_PUBLIC_HCAPTCHA_SITEKEY;

function F({ name, label, type = 'text', req, err, as, children, ...rest }) {
  const props = { id: `f-${name}`, name, required: req, 'aria-invalid': !!err, 'aria-describedby': err ? `e-${name}` : undefined, placeholder: ' ', ...rest };
  return (
    <div className={`fl ${err ? 'bad' : ''} ${as === 'textarea' ? 'full' : ''}`}>
      {as === 'select' ? <select {...props}>{children}</select> : as === 'textarea' ? <textarea {...props} /> : <input type={type} {...props} />}
      <label htmlFor={`f-${name}`}>{label}{req && ' *'}</label>
      {err && <span className="err" id={`e-${name}`} role="alert">{err}</span>}
    </div>
  );
}

function validate(fd, variant) {
  const e = {};
  const v = (k) => (fd.get(k) || '').toString().trim();
  if (v('name').length < 2) e.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) e.email = 'Please enter a valid email address.';
  if (!/^[\d\s-]{6,15}$/.test(v('phone'))) e.phone = 'Please enter a valid phone number.';
  if (variant === 'candidate') {
    if (!v('category')) e.category = 'Choose a job category.';
    if (!v('experience')) e.experience = 'Select your experience.';
    if (!v('location')) e.location = 'Enter your current state / country.';
    const cv = fd.get('cv');
    if (!cv || !cv.size) e.cv = 'Please attach your CV.';
    else if (cv.size > 5 * 1024 * 1024) e.cv = 'CV must be 5 MB or smaller.';
    else if (!/\.(pdf|docx?)$/i.test(cv.name)) e.cv = 'CV must be a PDF or DOC file.';
  } else {
    if (!v('service')) e.service = 'Choose a service.';
    if (v('message').length < 10) e.message = 'Tell us a little more (10+ characters).';
  }
  if (!fd.get('consent')) e.consent = 'Please accept to continue.';
  return e;
}

export default function EnquiryForm({ variant = 'enquiry', service = '', job = '', title }) {
  const [errs, setErrs] = useState({});
  const [state, setState] = useState('idle');
  const ref = useRef();
  const cand = variant === 'candidate';

  async function submit(ev) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const e = validate(fd, variant);
    setErrs(e);
    if (Object.keys(e).length) { ref.current.querySelector('[aria-invalid="true"]')?.focus(); return; }
    setState('sending');
    fd.set('variant', variant); fd.set('page', location.pathname);
    try {
      const r = await fetch('/api/enquiry', { method: 'POST', body: fd });
      const j = await r.json();
      if (!r.ok) { setErrs(j.errors || {}); throw new Error(j.error || 'failed'); }
      track(cand ? 'job_apply' : 'generate_lead', { form: variant, service: fd.get('service') || fd.get('category') });
      setState('done');
    } catch { setState('error'); }
  }

  if (state === 'done') return (
    <div className="form-card done" role="status" aria-live="polite">
      <svg viewBox="0 0 90 90" fill="none" stroke="#D4AF37" strokeWidth="3"><circle cx="45" cy="45" r="38" /><path d="M28 46l12 12 22-26" strokeLinecap="round" strokeLinejoin="round" /></svg>
      <h3 className="serif gold-text" style={{ fontSize: '1.8rem' }}>Thank You</h3>
      <p>{cand ? 'Your application has been received. Our recruitment team will review your CV and contact you if your profile matches an opening. We never charge candidates any fee.' : 'Your enquiry has been received. A member of our Dubai team will contact you within one business day. A confirmation has been sent to your email.'}</p>
    </div>
  );

  return (
    <form ref={ref} className="form-card" onSubmit={submit} noValidate encType="multipart/form-data" aria-label={title || (cand ? 'Candidate application form' : 'Enquiry form')}>
      {SITEKEY && <Script src="https://js.hcaptcha.com/1/api.js" async defer />}
      {title && <h3 className="serif" style={{ fontSize: '1.6rem', marginBottom: 22 }}>{title}</h3>}
      <div className="fgrid">
        <F name="name" label="Full Name" req err={errs.name} autoComplete="name" />
        {!cand && <F name="company" label="Company Name" autoComplete="organization" />}
        <F name="email" label="Email" type="email" req err={errs.email} autoComplete="email" />
        <div className={`fl ${errs.phone ? 'bad' : ''}`}>
          <div className="phone">
            <div className="fl"><select name="code" id="f-code" defaultValue={cand ? '+91' : '+971'} aria-label="Country code">{CODES.map(([c, l]) => <option key={c} value={c}>{l}</option>)}</select><label htmlFor="f-code">Code</label></div>
            <div className="fl"><input id="f-phone" name="phone" type="tel" placeholder=" " required aria-invalid={!!errs.phone} autoComplete="tel-national" /><label htmlFor="f-phone">Phone *</label></div>
          </div>
          {errs.phone && <span className="err" role="alert">{errs.phone}</span>}
        </div>
        {cand ? (<>
          <F name="location" label="Current State / Country" req err={errs.location} />
          <F name="category" label="Job Category" as="select" req err={errs.category} defaultValue={job ? jobCategories.find((c) => job.includes(c)) || '' : ''}>
            <option value="" disabled hidden></option>{jobCategories.map((c) => <option key={c}>{c}</option>)}<option>Other</option>
          </F>
          <F name="experience" label="Experience" as="select" req err={errs.experience} defaultValue="">
            <option value="" disabled hidden></option><option>Fresher</option><option>1–2 years</option><option>3–5 years</option><option>5–10 years</option><option>10+ years</option>
          </F>
          {job && <input type="hidden" name="job" value={job} />}
          <div className={`full file ${errs.cv ? 'bad' : ''}`}>
            <label htmlFor="f-cv">Upload CV * <small>(PDF / DOC, max 5 MB)</small></label>
            <input id="f-cv" name="cv" type="file" accept=".pdf,.doc,.docx" aria-invalid={!!errs.cv} />
            {errs.cv && <span className="err" role="alert" style={{ color: '#ff9b8a', fontSize: '.78rem' }}>{errs.cv}</span>}
          </div>
        </>) : (<>
          <F name="service" label="Service Required" as="select" req err={errs.service} defaultValue={SERVICES.find((s) => service && service.toLowerCase().includes(s.toLowerCase().split(' ')[0])) || ''}>
            <option value="" disabled hidden></option>{SERVICES.map((s) => <option key={s}>{s}</option>)}
          </F>
          <F name="staff" label="Number of Staff Required" type="number" min="0" />
          <F name="contact_pref" label="Preferred Contact Method" as="select" defaultValue="Phone"><option>Phone</option><option>Email</option><option>WhatsApp</option></F>
          <F name="message" label="Message" as="textarea" req err={errs.message} />
        </>)}
        <input className="hp" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        {SITEKEY && <div className="full h-captcha" data-sitekey={SITEKEY} data-theme="dark" />}
        <div className="full">
          <label className="check"><input type="checkbox" name="consent" value="yes" aria-invalid={!!errs.consent} /> <span>I agree to be contacted and accept the <a href="/privacy-policy" style={{ color: '#D4AF37' }}>Privacy Policy</a>.</span></label>
          {errs.consent && <span className="err" role="alert" style={{ color: '#ff9b8a', fontSize: '.78rem' }}>{errs.consent}</span>}
        </div>
        <div className="full">
          <button className="btn btn-gold" type="submit" disabled={state === 'sending'} style={{ width: '100%' }}>{state === 'sending' ? 'Sending…' : cand ? 'Submit Application' : 'Send Enquiry'}</button>
          {state === 'error' && <p role="alert" style={{ color: '#ff9b8a', marginTop: 10, fontSize: '.9rem' }}>Something went wrong. Please try again or contact us on WhatsApp.</p>}
        </div>
      </div>
    </form>
  );
}

export function QuoteButton({ service = '', children = 'Get a Quote', className = 'btn btn-gold' }) {
  return <button type="button" className={className} onClick={() => window.dispatchEvent(new CustomEvent('gg:quote', { detail: service }))}>{children}</button>;
}

export function QuoteModal() {
  const [open, setOpen] = useState(null);
  const box = useRef();
  useEffect(() => {
    const on = (e) => setOpen({ s: e.detail || '' });
    const key = (e) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('gg:quote', on); window.addEventListener('keydown', key);
    return () => { window.removeEventListener('gg:quote', on); window.removeEventListener('keydown', key); };
  }, []);
  useEffect(() => { if (open) { document.body.style.overflow = 'hidden'; box.current?.querySelector('input')?.focus(); } else document.body.style.overflow = ''; }, [open]);
  if (!open) return null;
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label="Request a quote" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
      <div ref={box} style={{ width: '100%', maxWidth: 760, position: 'relative' }}>
        <button className="icon-btn x" style={{ position: 'absolute', right: 14, top: 14, zIndex: 2 }} aria-label="Close" onClick={() => setOpen(null)}>✕</button>
        <EnquiryForm service={open.s} title="Request a Quote" />
      </div>
    </div>
  );
}
