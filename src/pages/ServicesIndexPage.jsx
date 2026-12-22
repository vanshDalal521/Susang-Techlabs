import PageHero from '../components/PageHero.jsx';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import CtaBanner from '../sections/CtaBanner.jsx';
import { Link, usePageMeta } from '../router/Router.jsx';
import { BRAND, ENGAGEMENT_MODELS, SERVICES, waLink } from '../data/content.js';

export default function ServicesIndexPage() {
  usePageMeta(
    `Services — ${BRAND.name}`,
    'Explore all seven digital engineering services by Susang TechLabs: Mobile Apps, Web Apps, Cloud & DevOps, AI & ML, Enterprise Software, Data Analytics & Automation, and System Integration.'
  );

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
        kicker="07 Core Services"
        title={<>Digital engineering <em>built to drive growth</em></>}
        lead="Every capability on our studio roster operates as a focused practice — backed by senior engineers, modern architecture and transparent sprint delivery."
        primaryCta={{ label: 'Start a Project', to: '/contact' }}
        secondaryCta={{ label: 'Chat on WhatsApp', to: waLink(), external: true }}
        specs={[
          { label: 'Practices', value: '7 dedicated engineering areas' },
          { label: 'Approach', value: 'Innovate • Transform • Succeed' },
          { label: 'Ownership', value: '100% source code & IP transfer' },
          { label: 'Location', value: BRAND.location },
        ]}
      />

      <section className="sec">
        <div className="wrap">
          <SectionHead
            index="01"
            kicker="All Capabilities"
            title={<>Explore each <span className="acc">service</span></>}
            text="Select any practice below for full capabilities, delivery workflow, deliverables, tech stack and FAQs."
          />

          <div className="hub-grid">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 0.05}>
                <Link className="hub-card" to={`/services/${s.slug}`}>
                  <div className="hub-card-top">
                    <span className="hub-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="hub-ic"><Icon name={s.icon} size={24} stroke={1.7} /></span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <div className="hub-tags">
                    {s.tags.split(' | ').map((t) => <span key={t}>{t}</span>)}
                  </div>
                  <span className="hub-meta">{s.timeline}</span>
                  <span className="hub-link">View full service page <Icon name="arrow" size={16} /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sand">
        <div className="wrap">
          <SectionHead
            index="02"
            kicker="Engagement Models"
            title={<>Flexible ways to <span className="acc">work together</span></>}
            text="Pick the collaboration structure that matches your stage, scope clarity and timeline."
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

      <CtaBanner />
    </>
  );
}
