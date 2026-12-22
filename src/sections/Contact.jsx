import { useEffect, useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { BRAND, INDUSTRIES, SERVICES, waLink } from '../data/content.js';

const INFO = [
  { icon: 'phone', label: 'Phone / WhatsApp', value: BRAND.phone, href: `tel:${BRAND.phone.replace(/\s/g, '')}` },
  { icon: 'mail', label: 'Email', value: BRAND.email, href: `mailto:${BRAND.email}` },
  { icon: 'web', label: 'Website', value: BRAND.website },
  { icon: 'pin', label: 'Location', value: BRAND.location },
  { icon: 'clock', label: 'Business Hours', value: BRAND.hours },
];

function validate(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your name';
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Please enter a valid email';
  if (f.message.trim().length < 10) e.message = 'Tell us a little more (at least 10 characters)';
  return e;
}

const compose = (f) =>
  `Hello Susang TechLabs,\n\nName: ${f.name}\nEmail: ${f.email}\nPhone: ${f.phone || 'Not provided'}\nService: ${f.service || 'Not sure yet'}\nIndustry: ${f.industry || 'Not specified'}\n\nProject details:\n${f.message}`;

export default function Contact({ preselectedService = '', preselectedIndustry = '', index = '06', showHead = true }) {
  const uid = useId();
  const makeInitial = () => ({
    name: '',
    email: '',
    phone: '',
    service: preselectedService,
    industry: preselectedIndustry,
    message: '',
  });

  const [f, setF] = useState(makeInitial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState('');

  useEffect(() => {
    if (preselectedService || preselectedIndustry) {
      setF((prev) => ({
        ...prev,
        service: preselectedService || prev.service,
        industry: preselectedIndustry || prev.industry,
      }));
    }
  }, [preselectedService, preselectedIndustry]);

  const set = (k) => (e) => {
    setF({ ...f, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };

  const submit = (channel) => (e) => {
    e.preventDefault();
    const v = validate(f);
    setErrors(v);
    if (Object.keys(v).length) return;
    if (channel === 'wa') {
      window.open(waLink(compose(f)), '_blank', 'noopener,noreferrer');
    } else {
      const subject = encodeURIComponent(`Project enquiry from ${f.name}`);
      window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${encodeURIComponent(compose(f))}`;
    }
    setSent(channel);
    setF(makeInitial());
  };

  return (
    <section id="contact" className="sec">
      <div className="wrap">
        {showHead && (
          <SectionHead
            index={index}
            kicker="Contact"
            title={<>Let’s talk about <span className="acc">your project</span></>}
            text="Send your enquiry by email or straight to WhatsApp — whichever you prefer. We reply within one business day."
          />
        )}
        <div className="cg">
          <Reveal>
            <form onSubmit={submit('mail')} noValidate>
              <div className="f-row">
                <label htmlFor={`${uid}-name`}>Your name
                  <input id={`${uid}-name`} name="name" value={f.name} onChange={set('name')} placeholder="Jane Doe" autoComplete="name" aria-invalid={!!errors.name} />
                  {errors.name && <span className="err">{errors.name}</span>}
                </label>
                <label htmlFor={`${uid}-email`}>Email
                  <input id={`${uid}-email`} name="email" type="email" value={f.email} onChange={set('email')} placeholder="you@company.com" autoComplete="email" aria-invalid={!!errors.email} />
                  {errors.email && <span className="err">{errors.email}</span>}
                </label>
              </div>
              <div className="f-row">
                <label htmlFor={`${uid}-phone`}>Phone / WhatsApp (optional)
                  <input id={`${uid}-phone`} name="phone" type="tel" value={f.phone} onChange={set('phone')} placeholder="+91 98XXX XXXXX" autoComplete="tel" />
                </label>
                <label htmlFor={`${uid}-industry`}>Industry
                  <select id={`${uid}-industry`} name="industry" value={f.industry} onChange={set('industry')}>
                    <option value="">Select an industry</option>
                    {INDUSTRIES.map((i) => <option key={i.slug} value={i.name}>{i.name}</option>)}
                    <option value="Other">Other</option>
                  </select>
                </label>
              </div>
              <label htmlFor={`${uid}-service`}>What do you need?
                <select id={`${uid}-service`} name="service" value={f.service} onChange={set('service')}>
                  <option value="">Select a service</option>
                  {SERVICES.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
                  <option value="Something else">Something else</option>
                </select>
              </label>
              <label htmlFor={`${uid}-message`}>Project details
                <textarea id={`${uid}-message`} name="message" rows="4" value={f.message} onChange={set('message')} placeholder="Tell us about your goals, users, timeline or current challenges..." aria-invalid={!!errors.message} />
                {errors.message && <span className="err">{errors.message}</span>}
              </label>
              <div className="fa">
                <button className="btn" type="submit">Send by Email <Icon name="arrow" size={16} /></button>
                <button className="btn wa" type="button" onClick={submit('wa')}>Send on WhatsApp</button>
              </div>
              <AnimatePresence>
                {sent && (
                  <motion.p className="ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    {sent === 'wa' ? 'WhatsApp opened with your message — just hit send.' : 'Your email app opened with your message ready to send.'}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>

          <Reveal className="ci" delay={0.12}>
            <div className="ci-head">
              <span className="ci-kicker">Direct line</span>
              <h3>Prefer to reach out directly?</h3>
              <p className="ci-sub">Typical response: {BRAND.responseTime}</p>
            </div>
            <div className="ci-rows">
              {INFO.map((c) => (
                <div className="crow" key={c.label}>
                  <span className="crow-ic"><Icon name={c.icon} size={20} /></span>
                  <span className="crow-tx">
                    <small>{c.label}</small>
                    {c.href ? <a href={c.href}><b>{c.value}</b></a> : <b>{c.value}</b>}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
