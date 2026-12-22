import PageHero from '../components/PageHero.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import FaqAccordion from '../components/FaqAccordion.jsx';
import Contact from '../sections/Contact.jsx';
import { usePageMeta, useRouter } from '../router/Router.jsx';
import { BRAND, HOME_FAQS, waLink } from '../data/content.js';

const NEXT_STEPS = [
  { n: '01', title: 'Quick Reply', text: `We review your message and respond within ${BRAND.responseTime.toLowerCase()} to confirm scope and schedule a call.` },
  { n: '02', title: 'Discovery Call', text: 'A focused 30-minute conversation about your goals, users, existing tools, timeline and target budget.' },
  { n: '03', title: 'Clear Proposal', text: 'You receive a structured roadmap with recommended architecture, milestone schedule and transparent pricing.' },
];

export default function ContactPage() {
  const { params } = useRouter();
  const service = params.get('service') || '';
  const industry = params.get('industry') || '';

  usePageMeta(
    `Contact Us — ${BRAND.name}`,
    `Start your project with Susang TechLabs in ${BRAND.location}. Reach us by form, email (${BRAND.email}) or WhatsApp (${BRAND.phone}).`
  );

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
        kicker="Let’s Talk"
        title={<>Let’s build <em>something great</em> together!</>}
        lead="Tell us what you want to build, modernize or automate. Send the form by email or jump straight into WhatsApp — no obligation, just a practical engineering conversation."
        secondaryCta={{ label: 'Message on WhatsApp', to: waLink(), external: true }}
        specs={[
          { label: 'Phone / WhatsApp', value: BRAND.phone },
          { label: 'Email', value: BRAND.email },
          { label: 'Hours', value: BRAND.hours },
          { label: 'Location', value: BRAND.location },
        ]}
      />

      <Contact preselectedService={service} preselectedIndustry={industry} showHead={false} />

      <section className="sec sand">
        <div className="wrap">
          <SectionHead
            index="01"
            kicker="What Happens Next"
            title={<>From message to <span className="acc">action plan</span></>}
            text="A straightforward three-step kickoff with zero sales pressure."
          />
          <div className="three-grid">
            {NEXT_STEPS.map((st, i) => (
              <Reveal className="info-card" key={st.n} delay={i * 0.08}>
                <span className="info-kicker">Step {st.n}</span>
                <h3>{st.title}</h3>
                <p>{st.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap faq-layout">
          <SectionHead
            index="02"
            kicker="Before You Reach Out"
            title={<>Quick <span className="acc">answers</span></>}
            text="A few details clients often ask prior to our first call."
          />
          <Reveal>
            <FaqAccordion items={HOME_FAQS.slice(0, 4)} label="Contact FAQs" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
