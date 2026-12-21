import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { SERVICES } from '../data/content.js';

export default function Services() {
  return (
    <section id="services" className="sec sand">
      <div className="wrap">
        <SectionHead
          index="02"
          kicker="Services"
          title={<>Our <span className="acc">Services</span></>}
          text="Seven areas of expertise, one team — from the first sketch to a product that scales."
        />
        <div className="svc-list">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} className="svc-row" delay={(i % 4) * 0.05}>
              <span className="svc-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="svc-ic"><Icon name={s.icon} size={24} stroke={1.7} /></span>
              <div className="svc-main">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
              <div className="svc-tags">
                {s.tags.split(' | ').map((t) => <span key={t}>{t}</span>)}
              </div>
              <span className="svc-arrow" aria-hidden="true"><Icon name="arrow" size={19} /></span>
            </Reveal>
          ))}
        </div>
        <Reveal className="svc-cta" delay={0.1}>
          <div>
            <h3>Have an idea?</h3>
            <p>Tell us what you want to build and we’ll take it from there.</p>
          </div>
          <a className="btn" href="#contact">Talk to us <Icon name="arrow" size={17} /></a>
        </Reveal>
      </div>
    </section>
  );
}
