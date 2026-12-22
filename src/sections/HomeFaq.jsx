import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';
import { HOME_FAQS } from '../data/content.js';

export default function HomeFaq() {
  return (
    <section id="faq" className="sec sand">
      <div className="wrap faq-layout">
        <SectionHead
          index="07"
          kicker="Questions"
          title={<>Frequently asked <span className="acc">questions</span></>}
          text="Straightforward answers on timelines, ownership, integrations, pricing models and post-launch support."
        />
        <Reveal delay={0.08}>
          <FaqAccordion items={HOME_FAQS} label="General frequently asked questions" />
        </Reveal>
      </div>
    </section>
  );
}
