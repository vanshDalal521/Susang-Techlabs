import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { Link } from '../router/Router.jsx';
import { ENGAGEMENT_MODELS, LIFECYCLE_STAGES, SERVICES } from '../data/content.js';

export default function TechEcosystem() {
  const [activeSlug, setActiveSlug] = useState(SERVICES[0].slug);
  const current = SERVICES.find((s) => s.slug === activeSlug) || SERVICES[0];

  return (
    <>
      <section id="capabilities" className="sec sand">
        <div className="wrap">
          <SectionHead
            index="05"
            kicker="Technology & Architecture"
            title={<>Modern stack across <span className="acc">every layer</span></>}
            text="Switch between any of our seven practices to inspect the tools, platforms and deliverables behind our work."
          />

          <div className="eco-tabs" role="tablist" aria-label="Service technology stacks">
            {SERVICES.map((s) => {
              const active = s.slug === activeSlug;
              return (
                <button
                  key={s.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`eco-panel-${s.slug}`}
                  className={`eco-tab ${active ? 'on' : ''}`}
                  onClick={() => setActiveSlug(s.slug)}
                >
                  <Icon name={s.icon} size={16} stroke={1.8} />
                  <span>{s.shortTitle}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.slug}
              id={`eco-panel-${current.slug}`}
              role="tabpanel"
              className="eco-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="eco-left">
                <span className="eco-kicker">{current.tags}</span>
                <h3>{current.title}</h3>
                <p>{current.lead}</p>
                <div className="eco-meta">
                  <div>
                    <small>Typical Timeline</small>
                    <b>{current.timeline}</b>
                  </div>
                  <div>
                    <small>Delivery Model</small>
                    <b>{current.delivery}</b>
                  </div>
                </div>
                <Link className="btn" to={`/services/${current.slug}`}>
                  Open {current.shortTitle} page <Icon name="arrow" size={16} />
                </Link>
              </div>

              <div className="eco-right">
                <div className="eco-stacks">
                  {current.stack.map((grp) => (
                    <div className="eco-grp" key={grp.group}>
                      <span className="eco-grp-label">{grp.group}</span>
                      <div className="eco-chips">
                        {grp.items.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="eco-deliv">
                  <span className="eco-grp-label">Key Deliverables</span>
                  <ul>
                    {current.deliverables.slice(0, 4).map((d) => (
                      <li key={d}>
                        <Icon name="check" size={14} stroke={2.4} />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section id="delivery" className="sec">
        <div className="wrap">
          <SectionHead
            index="06"
            kicker="Delivery & Engagement"
            title={<>Built around <span className="acc">your roadmap</span></>}
            text="Start small, lock a milestone build or embed a dedicated team — backed by our six-stage transparent engineering lifecycle."
          />

          <div className="eng-grid">
            {ENGAGEMENT_MODELS.map((m, i) => (
              <Reveal className="eng-card" key={m.title} delay={i * 0.07}>
                <span className="eng-tag">{m.tag}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
                <ul className="mini-checks">
                  {m.points.map((pt) => (
                    <li key={pt}><Icon name="check" size={14} stroke={2.4} /><span>{pt}</span></li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <div className="mini-life">
            <div className="mini-life-head">
              <span>6-Stage Engineering Lifecycle</span>
              <Link to="/process">View full process <Icon name="arrow" size={14} /></Link>
            </div>
            <div className="mini-life-grid">
              {LIFECYCLE_STAGES.map((st) => (
                <Reveal className="mini-life-item" key={st.n} delay={0.04}>
                  <div className="ml-top">
                    <span className="ml-n">{st.n}</span>
                    <small>{st.duration}</small>
                  </div>
                  <b>{st.title}</b>
                  <p>{st.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
