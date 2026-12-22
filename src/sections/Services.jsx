import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { Link } from '../router/Router.jsx';
import { SERVICES } from '../data/content.js';

export default function Services() {
  return (
    <section id="services" className="sec">
      <div className="wrap">
        <SectionHead
          index="02"
          kicker="Our Services"
          title={<>Seven practices, <span className="acc">one expert team</span></>}
          text="Everything from consumer mobile apps and modern web platforms to cloud DevOps, AI, custom ERP, analytics and API integrations — each backed by its own dedicated page."
        />

        <div className="svc-list svc-rich-list">
          {SERVICES.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 0.04}>
              <article className="svc-rich-card">
                <div className="svc-rich-top">
                  <div className="svc-rich-id">
                    <span className="svc-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="svc-ic"><Icon name={s.icon} size={24} stroke={1.7} /></span>
                    <div>
                      <h3><Link to={`/services/${s.slug}`}>{s.title}</Link></h3>
                      <div className="svc-tags">
                        {s.tags.split(' | ').map((t) => <span key={t}>{t}</span>)}
                      </div>
                    </div>
                  </div>
                  <span className="svc-time">{s.timeline}</span>
                </div>

                <div className="svc-rich-body">
                  <p className="svc-rich-lead">{s.lead}</p>
                  <ul className="svc-rich-caps">
                    {s.capabilities.slice(0, 4).map((c) => (
                      <li key={c.title}>
                        <Icon name="check" size={14} stroke={2.4} />
                        <span><b>{c.title}</b> — {c.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="svc-rich-foot">
                  <span className="svc-platforms">{s.platforms}</span>
                  <Link className="svc-open-link" to={`/services/${s.slug}`}>
                    Explore full {s.shortTitle} page <Icon name="arrow" size={15} />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="svc-cta" delay={0.1}>
          <div>
            <h3>Not sure which service fits best?</h3>
            <p>Explore the full service comparison or tell us your goal and we’ll recommend the smartest architecture and roadmap.</p>
          </div>
          <div className="svc-cta-acts">
            <Link className="btn svc-ghost" to="/services">View All 7 Services</Link>
            <Link className="btn" to="/contact">Talk to us <Icon name="arrow" size={17} /></Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
