import { motion } from 'framer-motion';
import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { Link } from '../router/Router.jsx';
import { STEPS } from '../data/content.js';

export default function Process() {
  return (
    <section id="process" className="sec sand">
      <div className="wrap">
        <SectionHead
          index="01"
          kicker="How we work"
          title={<>Innovate. Transform. <span className="acc">Succeed.</span></>}
          text="Every project follows a transparent, milestone-driven rhythm — from first workshop to launch and continuous growth."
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
            <Reveal key={s.n} className="step" delay={i * 0.14}>
              <span className="dot" />
              <div className="n">{s.n}</div>
              <h3>{s.title}</h3>
              <p className="step-sub">{s.subtitle}</p>
              <p>{s.text}</p>
              <ul className="mini-checks">
                {s.points.slice(0, 3).map((pt) => (
                  <li key={pt}><Icon name="check" size={14} stroke={2.4} /> <span>{pt}</span></li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="sec-more" delay={0.12}>
          <Link className="btn o" to="/process">
            See full 6-stage engineering process <Icon name="arrow" size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
