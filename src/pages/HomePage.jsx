import Hero from '../sections/Hero.jsx';
import TopicMarquee from '../sections/TopicMarquee.jsx';
import StudioOverview from '../sections/StudioOverview.jsx';
import Process from '../sections/Process.jsx';
import Services from '../sections/Services.jsx';
import Industries from '../sections/Industries.jsx';
import Why from '../sections/Why.jsx';
import TechEcosystem from '../sections/TechEcosystem.jsx';
import HomeFaq from '../sections/HomeFaq.jsx';
import CtaBanner from '../sections/CtaBanner.jsx';
import Contact from '../sections/Contact.jsx';
import { usePageMeta } from '../router/Router.jsx';
import { BRAND } from '../data/content.js';

export default function HomePage() {
  usePageMeta(
    `${BRAND.name} — ${BRAND.tagline}`,
    'Susang TechLabs builds mobile apps, web platforms, cloud & DevOps, AI & ML, enterprise software (ERP/CRM/HRMS), data analytics and API integrations across 8 industries. Kolkata, India.'
  );

  return (
    <>
      <Hero />
      <TopicMarquee />
      <StudioOverview />
      <Process />
      <Services />
      <Industries />
      <Why />
      <TechEcosystem />
      <HomeFaq />
      <CtaBanner />
      <Contact index="08" />
    </>
  );
}
