import Icon from '../components/Icon.jsx';
import Magnetic from '../components/Magnetic.jsx';
import Reveal from '../components/Reveal.jsx';
import { waLink } from '../data/content.js';

export default function CtaBanner() {
  return (
    <section className="cta">
      <div className="wrap">
        <Reveal>
          <span className="cta-kicker">Innovate · Transform · Succeed</span>
          <h2>Let’s build <em>something great</em> together!</h2>
          <p>Share your idea and we’ll shape it into a digital product your customers love.</p>
          <div className="cta-acts">
            <Magnetic><a className="btn" href="#contact">Get Started <Icon name="arrow" size={17} /></a></Magnetic>
            <Magnetic><a className="btn wa-o" href={waLink()} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
