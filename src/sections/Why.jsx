import Icon from '../components/Icon.jsx';
import Magnetic from '../components/Magnetic.jsx';
import Reveal from '../components/Reveal.jsx';
import { WHY } from '../data/content.js';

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
          <p className="lead">Whether it’s a mobile app or an enterprise platform, the same four standards apply to every project we take on.</p>
          <div className="mt">
            <Magnetic><a className="btn" href="#contact">Work With Us <Icon name="arrow" size={17} /></a></Magnetic>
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
