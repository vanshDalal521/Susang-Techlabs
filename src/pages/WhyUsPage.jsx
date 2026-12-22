import PageHero from '../components/PageHero.jsx';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import CtaBanner from '../sections/CtaBanner.jsx';
import { Link, usePageMeta } from '../router/Router.jsx';
import { BRAND, INDUSTRIES, PRINCIPLES, SERVICES, STUDIO_HIGHLIGHTS, WHY, waLink } from '../data/content.js';

export default function WhyUsPage() {
  usePageMeta(
    `Why Us — ${BRAND.name}`,
    'Quality & Security, Scalable Solutions, Expert Team and On-Time Delivery — discover the standards and principles behind Susang TechLabs.'
  );

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Why Us' }]}
        kicker="About & Standards"
        title={<>Why businesses choose <em>Susang TechLabs</em></>}
        lead="We combine engineering rigor, thoughtful design and honest communication — turning ideas into impactful digital solutions you can rely on for years."
        primaryCta={{ label: 'Work With Us', to: '/contact' }}
        secondaryCta={{ label: 'Chat on WhatsApp', to: waLink(), external: true }}
        specs={[
          { label: 'Headquarters', value: BRAND.location },
          { label: 'Tagline', value: BRAND.tagline },
          { label: 'Motto', value: BRAND.motto },
          { label: 'Promise', value: '100% transparent milestone delivery' },
        ]}
      />

      <section className="sec">
        <div className="wrap">
          <div className="stat-strip">
            {STUDIO_HIGHLIGHTS.map((h, i) => (
              <Reveal className="stat-card" key={h.label} delay={i * 0.06}>
                <span className="stat-val">{h.value}</span>
                <b>{h.label}</b>
                <p>{h.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec sand">
        <div className="wrap">
          <SectionHead
            index="01"
            kicker="Our Four Standards"
            title={<>Built into <span className="acc">every single project</span></>}
            text="These are not marketing slogans — they are concrete engineering commitments verified before every launch."
          />
          <div className="why-deep-grid">
            {WHY.map((w, i) => (
              <Reveal className="why-deep-card" key={w.title} delay={(i % 2) * 0.08}>
                <div className="why-item-top">
                  <span className="why-n">{String(i + 1).padStart(2, '0')}</span>
                  <Icon name={w.icon} size={32} stroke={1.5} />
                </div>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
                <ul className="mini-checks">
                  {w.details.map((d) => (
                    <li key={d}><Icon name="check" size={14} stroke={2.4} /> <span>{d}</span></li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <SectionHead
            index="02"
            kicker="How We Think"
            title={<>Principles that guide <span className="acc">our work</span></>}
            text="Decisions we make early so your software stays resilient long after launch day."
          />
          <div className="cap-grid cap-grid-2">
            {PRINCIPLES.map((p, i) => (
              <Reveal className="cap-card" key={p.title} delay={i * 0.06}>
                <span className="cap-n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec ink">
        <div className="wrap split-dark">
          <Reveal>
            <h2 className="dark-h2">07 core <em>services</em></h2>
            <p className="dark-lead">Full-stack engineering covering everything from mobile apps and cloud to AI and enterprise software.</p>
            <div className="all-pills dark">
              {SERVICES.map((s) => (
                <Link className="pill-link" key={s.slug} to={`/services/${s.slug}`}>{s.title}</Link>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="dark-h2">08 industries <em>served</em></h2>
            <p className="dark-lead">Domain-specific systems tailored to operations, compliance and growth across eight sectors.</p>
            <div className="all-pills dark">
              {INDUSTRIES.map((i) => (
                <Link className="pill-link" key={i.slug} to={`/industries/${i.slug}`}>{i.name}</Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
