import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { Link } from '../router/Router.jsx';
import { BUILT_SOLUTIONS, STUDIO_HIGHLIGHTS } from '../data/content.js';

export default function StudioOverview() {
  return (
    <section className="sec overview-sec">
      <div className="wrap">
        <SectionHead
          index="00"
          kicker="About Susang TechLabs"
          title={<>Turning ideas into <span className="acc">impactful solutions</span></>}
          text="Based in Kolkata, we partner with founders, growing enterprises and traditional industries to design, engineer and scale dependable software."
        />

        <div className="stat-strip">
          {STUDIO_HIGHLIGHTS.map((h, i) => (
            <Reveal className="stat-card" key={h.label} delay={i * 0.06}>
              <span className="stat-val">{h.value}</span>
              <b>{h.label}</b>
              <p>{h.text}</p>
            </Reveal>
          ))}
        </div>

        <div className="built-grid">
          {BUILT_SOLUTIONS.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.06}>
              <Link className="built-card" to={b.to}>
                <span className="built-kicker">{b.label}</span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
                <span className="built-link">Explore capability <Icon name="arrow" size={15} /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
