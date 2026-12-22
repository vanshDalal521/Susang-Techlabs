import PageHero from '../components/PageHero.jsx';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';
import CtaBanner from '../sections/CtaBanner.jsx';
import { Link, usePageMeta } from '../router/Router.jsx';
import { BRAND, INDUSTRIES, SERVICES, getIndustryBySlug, industryWaLink } from '../data/content.js';

export default function IndustryDetailPage({ slug }) {
  const industry = getIndustryBySlug(slug);
  if (!industry) return null;

  const idx = INDUSTRIES.findIndex((i) => i.slug === slug);
  const prev = INDUSTRIES[(idx - 1 + INDUSTRIES.length) % INDUSTRIES.length];
  const next = INDUSTRIES[(idx + 1) % INDUSTRIES.length];
  const relatedServices = SERVICES.filter((s) => industry.services.includes(s.slug));

  usePageMeta(
    `${industry.name} Software Solutions — ${BRAND.name}`,
    industry.lead
  );

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Industries', to: '/industries' },
          { label: industry.name },
        ]}
        icon={industry.icon}
        kicker={`Industry ${String(idx + 1).padStart(2, '0')} / ${String(INDUSTRIES.length).padStart(2, '0')}`}
        title={industry.headline}
        lead={industry.lead}
        primaryCta={{ label: `Build for ${industry.name}`, to: `/contact?industry=${encodeURIComponent(industry.name)}` }}
        secondaryCta={{ label: 'WhatsApp Us', to: industryWaLink(industry.name), external: true }}
        metaLabel="Sector Snapshot"
        specs={[
          { label: 'Industry', value: industry.name },
          { label: 'Solutions Built', value: `${industry.solutions.length} tailored solution modules` },
          { label: 'Key Services', value: relatedServices.map((s) => s.shortTitle).join(' · ') },
          { label: 'Delivery', value: 'Custom, scalable & client-owned' },
        ]}
      />

      {/* Sector Overview */}
      <section className="sec">
        <div className="wrap overview-split">
          <Reveal className="overview-left">
            <span className="shead-idx">01 · Sector Context</span>
            <h2>Built for how <span className="acc">{industry.name}</span> really runs</h2>
          </Reveal>
          <Reveal className="overview-right" delay={0.08}>
            {industry.overview.map((p, i) => <p key={i}>{p}</p>)}
          </Reveal>
        </div>
      </section>

      {/* Challenges -> Solutions */}
      <section className="sec sand">
        <div className="wrap">
          <SectionHead
            index="02"
            kicker="Challenges We Solve"
            title={<>From bottlenecks to <span className="acc">clarity</span></>}
            text="Common operational friction points and how purpose-built software resolves them."
          />
          <div className="challenge-list">
            {industry.challenges.map((ch, i) => (
              <Reveal className="challenge-row" key={ch.problem} delay={i * 0.06}>
                <span className="ch-n">{String(i + 1).padStart(2, '0')}</span>
                <div className="ch-prob">
                  <small>Challenge</small>
                  <b>{ch.problem}</b>
                </div>
                <div className="ch-arr" aria-hidden="true"><Icon name="arrowRight" size={18} /></div>
                <div className="ch-sol">
                  <small>How we solve it</small>
                  <p>{ch.solution}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions We Build */}
      <section className="sec">
        <div className="wrap">
          <SectionHead
            index="03"
            kicker="Tailored Solutions"
            title={<>Systems we build for <span className="acc">{industry.name}</span></>}
            text="Modular applications that can launch individually or unify into one connected platform."
          />
          <div className="cap-grid">
            {industry.solutions.map((sol, i) => (
              <Reveal className="cap-card" key={sol.title} delay={(i % 3) * 0.06}>
                <span className="cap-n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{sol.title}</h3>
                <p>{sol.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes & Related Services */}
      <section className="sec ink">
        <div className="wrap split-dark">
          <Reveal>
            <div className="shead-meta"><span className="shead-idx" style={{ color: 'var(--brass)' }}>04</span><span className="shead-kicker" style={{ color: 'var(--cream-70)' }}>Outcomes</span><span className="shead-rule" style={{ background: 'var(--cream-line)' }} /></div>
            <h2 className="dark-h2">What teams <em>gain</em></h2>
            <ul className="deliv-list">
              {industry.outcomes.map((o) => (
                <li key={o}>
                  <span className="deliv-ic"><Icon name="check" size={15} stroke={2.4} /></span>
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="shead-meta"><span className="shead-idx" style={{ color: 'var(--brass)' }}>05</span><span className="shead-kicker" style={{ color: 'var(--cream-70)' }}>Recommended Services</span><span className="shead-rule" style={{ background: 'var(--cream-line)' }} /></div>
            <h2 className="dark-h2">Services behind <em>this sector</em></h2>
            <div className="dark-svc-list">
              {relatedServices.map((s) => (
                <Link className="dark-svc-link" key={s.slug} to={`/services/${s.slug}`}>
                  <span className="ds-ic"><Icon name={s.icon} size={18} /></span>
                  <span className="ds-tx"><b>{s.title}</b><small>{s.tags}</small></span>
                  <Icon name="arrow" size={16} />
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQs */}
      <section className="sec sand">
        <div className="wrap faq-layout">
          <SectionHead
            index="06"
            kicker="Sector FAQ"
            title={<>Questions from <span className="acc">{industry.name}</span> teams</>}
            text="Practical answers before you start planning."
          />
          <Reveal>
            <FaqAccordion items={industry.faqs} label={`${industry.name} FAQs`} />
          </Reveal>
        </div>
      </section>

      {/* Sibling Switcher */}
      <section className="sec switcher-sec">
        <div className="wrap">
          <div className="prev-next">
            <Link className="pn-card" to={`/industries/${prev.slug}`}>
              <small><Icon name="arrowLeft" size={14} /> Previous Industry</small>
              <b>{prev.name}</b>
            </Link>
            <Link className="pn-card next" to={`/industries/${next.slug}`}>
              <small>Next Industry <Icon name="arrowRight" size={14} /></small>
              <b>{next.name}</b>
            </Link>
          </div>
          <div className="all-pills">
            <span className="all-pills-label">All 8 industries:</span>
            {INDUSTRIES.map((i) => (
              <Link
                key={i.slug}
                to={`/industries/${i.slug}`}
                className={`pill-link ${i.slug === slug ? 'active' : ''}`}
                aria-current={i.slug === slug ? 'page' : undefined}
              >
                {i.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        kicker={industry.name}
        title={<>Let’s digitize your <em>{industry.name.toLowerCase()}</em> workflow</>}
        text="Tell us what slows your team down today — we’ll map out a clean, practical software solution."
        primaryLabel="Book a Consultation"
        primaryTo={`/contact?industry=${encodeURIComponent(industry.name)}`}
        whatsappHref={industryWaLink(industry.name)}
      />
    </>
  );
}
