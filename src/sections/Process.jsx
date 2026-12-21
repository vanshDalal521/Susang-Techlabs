import { motion } from 'framer-motion';
import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { STEPS } from '../data/content.js';

export default function Process() {
  return (
    <section id="process" className="sec">
      <div className="wrap">
        <SectionHead
          index="01"
          kicker="How we work"
          title={<>Innovate. Transform. <span className="acc">Succeed.</span></>}
          text="How every project moves from the first conversation to a product that drives growth."
        />
        <div className="steps">
          <motion.i
            className="line"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.3, ease: 'easeOut' }}
          />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} className="step" delay={i * 0.16}>
              <span className="dot" />
              <div className="n">{s.n}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
