import Icon from '../components/Icon.jsx';
import Magnetic from '../components/Magnetic.jsx';
import Reveal from '../components/Reveal.jsx';
import { Link } from '../router/Router.jsx';
import { PRINCIPLES, WHY } from '../data/content.js';

export default function Why() {
  return (
    <section id="why" className="sec">
      <div className="wrap why-grid">
        <Reveal className="why-intro">
          <div className="shead-meta">
            <span className="shead-idx">04</span>
            <span className="shead-kicker">Why us</span>
            <span className="shead-rule" />
          </div>
          <h2>Why choose <span className="acc">Susang TechLabs</span></h2>
          <p className="lead">Whether it’s a customer mobile app, an AI workflow or a multi-branch enterprise platform, the same four engineering standards govern every project we deliver.</p>

          <div className="why-principles">
            {PRINCIPLES.map((p) => (
              <div className="why-prin" key={p.title}>
                <b>{p.title}</b>
                <p>{p.text}</p>
              </div>
            ))}
          </div>

          <div className="mt acts">
            <Magnetic><Link className="btn" to="/why-us">Our Standards &amp; Story <Icon name="arrow" size={17} /></Link></Magnetic>
            <Magnetic><Link className="btn o" to="/contact">Work With Us</Link></Magnetic>
          </div>
        </Reveal>

        <div className="why-list">
          {WHY.map((w, i) => (
            <Reveal key={w.title} className="why-item" delay={i * 0.08}>
              <div className="why-item-top">
                <span className="why-n">{String(i + 1).padStart(2, '0')}</span>
                <Icon name={w.icon} size={30} stroke={1.5} />
              </div>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
              <ul className="mini-checks">
                {w.details.map((d) => (
                  <li key={d}><Icon name="check" size={14} stroke={2.4} /><span>{d}</span></li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
