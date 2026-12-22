import PageHero from '../components/PageHero.jsx';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import CtaBanner from '../sections/CtaBanner.jsx';
import { Link, usePageMeta } from '../router/Router.jsx';
import { BRAND, INDUSTRIES, SERVICES, waLink } from '../data/content.js';

export default function IndustriesIndexPage() {
  usePageMeta(
    `Industries — ${BRAND.name}`,
    'Empowering businesses across Manufacturing, Healthcare, Poultry & Agriculture, Education, Retail & E-Commerce, Logistics, Startups and Professional Services.'
  );

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Industries' }]}
        kicker="08 Sectors"
        title={<>Empowering businesses <em>across industries</em></>}
        lead="Every industry has its own regulations, margins, field conditions and vocabulary. We build software around how your sector actually operates."
        primaryCta={{ label: 'Discuss Your Sector', to: '/contact' }}
        secondaryCta={{ label: 'Chat on WhatsApp', to: waLink(), external: true }}
        specs={[
          { label: 'Sectors Covered', value: '8 core industry verticals' },
          { label: 'Field-Ready', value: 'Offline sync & mobile-first ops' },
          { label: 'Integration', value: 'ERP, Tally, GST & WhatsApp ready' },
          { label: 'Coverage', value: 'Kolkata, Pan-India & Global' },
        ]}
      />

      <section className="sec">
        <div className="wrap">
          <SectionHead
            index="01"
            kicker="All Industries"
            title={<>Select your <span className="acc">industry</span></>}
            text="Each page outlines real operational challenges, tailored solutions, expected outcomes and relevant engineering services."
          />

          <div className="hub-grid hub-grid-4">
            {INDUSTRIES.map((ind, i) => (
              <Reveal key={ind.slug} delay={(i % 4) * 0.05}>
                <Link className="hub-card" to={`/industries/${ind.slug}`}>
                  <div className="hub-card-top">
                    <span className="hub-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="hub-ic pine"><Icon name={ind.icon} size={24} stroke={1.6} /></span>
                  </div>
                  <h3>{ind.name}</h3>
                  <p>{ind.tagline}</p>
                  <span className="hub-link">Explore solutions <Icon name="arrow" size={16} /></span>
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
            kicker="Cross-Sector Stack"
            title={<>Powered by <span className="acc">7 core services</span></>}
            text="Every industry engagement draws on the exact mix of mobile, web, AI, cloud, ERP, analytics and API skills it needs."
          />
          <div className="all-pills light">
            {SERVICES.map((s) => (
              <Link className="pill-link" key={s.slug} to={`/services/${s.slug}`}>
                <Icon name={s.icon} size={15} /> {s.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
