import PageHero from '../components/PageHero.jsx';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';
import CtaBanner from '../sections/CtaBanner.jsx';
import { Link, usePageMeta } from '../router/Router.jsx';
import { BRAND, INDUSTRIES, SERVICES, getServiceBySlug, serviceWaLink } from '../data/content.js';

export default function ServiceDetailPage({ slug }) {
  const service = getServiceBySlug(slug);
  if (!service) return null;

  const idx = SERVICES.findIndex((s) => s.slug === slug);
  const prev = SERVICES[(idx - 1 + SERVICES.length) % SERVICES.length];
  const next = SERVICES[(idx + 1) % SERVICES.length];
  const relatedIndustries = INDUSTRIES.filter((i) => service.industries.includes(i.slug));

  usePageMeta(
    `${service.title} — ${BRAND.name}`,
    `${service.lead} ${service.tags.replaceAll(' | ', ', ')}.`
  );

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
        icon={service.icon}
        kicker={`Service ${String(idx + 1).padStart(2, '0')} / ${String(SERVICES.length).padStart(2, '0')}`}
        title={service.headline}
        lead={service.lead}
        tags={service.tags.split(' | ')}
        primaryCta={{ label: 'Discuss This Service', to: `/contact?service=${encodeURIComponent(service.title)}` }}
        secondaryCta={{ label: 'WhatsApp Us', to: serviceWaLink(service.title), external: true }}
        metaLabel="Service Snapshot"
        specs={[
          { label: 'Practice', value: service.title },
          { label: 'Typical Timeline', value: service.timeline },
          { label: 'Delivery Model', value: service.delivery },
          { label: 'Core Focus', value: service.platforms },
        ]}
      />

      {/* Overview */}
      <section className="sec">
        <div className="wrap overview-split">
          <Reveal className="overview-left">
            <span className="shead-idx">01 · Overview</span>
            <h2>Built for <span className="acc">real-world reliability</span></h2>
          </Reveal>
          <Reveal className="overview-right" delay={0.08}>
            {service.overview.map((p, i) => <p key={i}>{p}</p>)}
          </Reveal>
        </div>
      </section>

      {/* Capabilities */}
      <section className="sec sand">
        <div className="wrap">
          <SectionHead
            index="02"
            kicker="Capabilities"
            title={<>What we build in <span className="acc">{service.shortTitle}</span></>}
            text={`Focused sub-capabilities engineered by our ${service.title.toLowerCase()} team.`}
          />
          <div className="cap-grid">
            {service.capabilities.map((c, i) => (
              <Reveal className="cap-card" key={c.title} delay={(i % 3) * 0.06}>
                <span className="cap-n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tailored 4-step process */}
      <section className="sec">
        <div className="wrap">
          <SectionHead
            index="03"
            kicker="Delivery Workflow"
            title={<>How we <span className="acc">deliver it</span></>}
            text="Structured milestones with visible demos and quality checks at every stage."
          />
          <div className="four-steps">
            {service.process.map((st, i) => (
              <Reveal className="fstep" key={st.title} delay={i * 0.07}>
                <span className="fstep-n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables + Stack */}
      <section className="sec ink">
        <div className="wrap split-dark">
          <Reveal>
            <div className="shead-meta"><span className="shead-idx" style={{ color: 'var(--brass)' }}>04</span><span className="shead-kicker" style={{ color: 'var(--cream-70)' }}>Deliverables</span><span className="shead-rule" style={{ background: 'var(--cream-line)' }} /></div>
            <h2 className="dark-h2">What you <em>walk away with</em></h2>
            <ul className="deliv-list">
              {service.deliverables.map((d) => (
                <li key={d}>
                  <span className="deliv-ic"><Icon name="check" size={15} stroke={2.4} /></span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="shead-meta"><span className="shead-idx" style={{ color: 'var(--brass)' }}>05</span><span className="shead-kicker" style={{ color: 'var(--cream-70)' }}>Technology Stack</span><span className="shead-rule" style={{ background: 'var(--cream-line)' }} /></div>
            <h2 className="dark-h2">Tools &amp; <em>technologies</em></h2>
            <div className="stack-groups">
              {service.stack.map((grp) => (
                <div className="stack-group" key={grp.group}>
                  <span className="stack-label">{grp.group}</span>
                  <div className="stack-chips">
                    {grp.items.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related industries */}
      <section className="sec">
        <div className="wrap">
          <SectionHead
            index="06"
            kicker="Industries Served"
            title={<>Where we apply <span className="acc">{service.shortTitle}</span></>}
            text="Explore how this capability adapts to real operational workflows across sectors."
          />
          <div className="rel-ind-grid">
            {relatedIndustries.map((ind) => (
              <Link className="rel-ind-card" key={ind.slug} to={`/industries/${ind.slug}`}>
                <span className="rel-ic"><Icon name={ind.icon} size={22} stroke={1.6} /></span>
                <span className="rel-tx">
                  <b>{ind.name}</b>
                  <small>{ind.tagline}</small>
                </span>
                <Icon name="arrow" size={16} className="rel-arr" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="sec sand">
        <div className="wrap faq-layout">
          <SectionHead
            index="07"
            kicker="Service FAQ"
            title={<>Common <span className="acc">questions</span></>}
            text={`Quick answers about our ${service.title.toLowerCase()} engagement.`}
          />
          <Reveal>
            <FaqAccordion items={service.faqs} label={`${service.title} FAQs`} />
          </Reveal>
        </div>
      </section>

      {/* Sibling Switcher */}
      <section className="sec switcher-sec">
        <div className="wrap">
          <div className="prev-next">
            <Link className="pn-card" to={`/services/${prev.slug}`}>
              <small><Icon name="arrowLeft" size={14} /> Previous Service</small>
              <b>{prev.title}</b>
            </Link>
            <Link className="pn-card next" to={`/services/${next.slug}`}>
              <small>Next Service <Icon name="arrowRight" size={14} /></small>
              <b>{next.title}</b>
            </Link>
          </div>
          <div className="all-pills">
            <span className="all-pills-label">All 7 services:</span>
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className={`pill-link ${s.slug === slug ? 'active' : ''}`}
                aria-current={s.slug === slug ? 'page' : undefined}
              >
                {s.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        kicker={service.title}
        title={<>Ready to start your <em>{service.shortTitle.toLowerCase()}</em> project?</>}
        text="Share your goals or requirements and our engineering team will respond with a practical plan and timeline."
        primaryLabel="Request a Proposal"
        primaryTo={`/contact?service=${encodeURIComponent(service.title)}`}
        whatsappHref={serviceWaLink(service.title)}
      />
    </>
  );
}
