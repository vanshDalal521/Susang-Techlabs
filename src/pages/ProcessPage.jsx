import PageHero from '../components/PageHero.jsx';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';
import CtaBanner from '../sections/CtaBanner.jsx';
import { usePageMeta } from '../router/Router.jsx';
import { BRAND, ENGAGEMENT_MODELS, HOME_FAQS, LIFECYCLE_STAGES, STEPS, waLink } from '../data/content.js';

export default function ProcessPage() {
  usePageMeta(
    `How We Work — ${BRAND.name}`,
    'Discover Susang TechLabs’ Agile, milestone-driven delivery process: Innovate, Transform, Succeed across 6 transparent engineering stages.'
  );

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Process' }]}
        kicker="How We Work"
        title={<>Innovate. Transform. <em>Succeed.</em></>}
        lead="Software projects succeed when there are no black boxes. Our milestone-driven Agile lifecycle gives you clear expectations, working demos every sprint and 100% transparency from kickoff to launch."
        primaryCta={{ label: 'Plan Your Project', to: '/contact' }}
        secondaryCta={{ label: 'Chat on WhatsApp', to: waLink(), external: true }}
        specs={[
          { label: 'Cadence', value: '2-week Agile sprints' },
          { label: 'Visibility', value: 'Live staging links & sprint demos' },
          { label: 'Communication', value: 'Direct WhatsApp, Email & Calls' },
          { label: 'Handover', value: 'Full code, docs & IP ownership' },
        ]}
      />

      <section className="sec">
        <div className="wrap">
          <SectionHead
            index="01"
            kicker="Three Core Pillars"
            title={<>The rhythm behind <span className="acc">every release</span></>}
            text="Whether it is a 4-week MVP or a multi-phase ERP rollout, every engagement moves through these three phases."
          />
          <div className="three-grid">
            {STEPS.map((s, i) => (
              <Reveal className="info-card" key={s.n} delay={i * 0.08}>
                <span className="info-kicker">{s.n} · {s.subtitle}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul className="mini-checks">
                  {s.points.map((pt) => (
                    <li key={pt}><Icon name="check" size={14} stroke={2.4} /> <span>{pt}</span></li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sand">
        <div className="wrap">
          <SectionHead
            index="02"
            kicker="6-Stage Lifecycle"
            title={<>Step by step, <span className="acc">no surprises</span></>}
            text="Every stage produces concrete deliverables you review and approve before moving forward."
          />
          <div className="lifecycle-list">
            {LIFECYCLE_STAGES.map((st, i) => (
              <Reveal className="life-row" key={st.n} delay={(i % 3) * 0.06}>
                <div className="life-head">
                  <span className="life-n">{st.n}</span>
                  <span className="life-dur">{st.duration}</span>
                </div>
                <div className="life-body">
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                </div>
                <div className="life-out">
                  <small>Key Outputs</small>
                  <ul>
                    {st.outputs.map((o) => <li key={o}>{o}</li>)}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead
            index="03"
            kicker="Engagement Models"
            title={<>Choose how we <span className="acc">collaborate</span></>}
            text="Start small with a discovery sprint, lock a fixed-scope milestone build or embed a dedicated product team."
          />
          <div className="three-grid">
            {ENGAGEMENT_MODELS.map((m, i) => (
              <Reveal className="info-card" key={m.title} delay={i * 0.08}>
                <span className="info-kicker">{m.tag}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
                <ul className="mini-checks">
                  {m.points.map((pt) => (
                    <li key={pt}><Icon name="check" size={14} stroke={2.4} /> <span>{pt}</span></li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sand">
        <div className="wrap faq-layout">
          <SectionHead
            index="04"
            kicker="FAQ"
            title={<>Delivery <span className="acc">questions</span></>}
            text="Clear answers about how we scope, communicate and hand off."
          />
          <Reveal>
            <FaqAccordion items={HOME_FAQS} label="Process and delivery FAQs" />
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
