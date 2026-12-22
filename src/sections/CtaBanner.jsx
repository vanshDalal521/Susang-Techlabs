import Icon from '../components/Icon.jsx';
import Magnetic from '../components/Magnetic.jsx';
import Reveal from '../components/Reveal.jsx';
import { Link } from '../router/Router.jsx';
import { waLink } from '../data/content.js';

export default function CtaBanner({
  kicker = 'Innovate · Transform · Succeed',
  title = <>Let’s build <em>something great</em> together!</>,
  text = 'Share your idea and we’ll shape it into a reliable digital product built to scale with your business.',
  primaryLabel = 'Get Started',
  primaryTo = '/contact',
  whatsappHref,
}) {
  return (
    <section className="cta">
      <div className="wrap">
        <Reveal>
          <span className="cta-kicker">{kicker}</span>
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="cta-acts">
            <Magnetic>
              <Link className="btn" to={primaryTo}>
                {primaryLabel} <Icon name="arrow" size={17} />
              </Link>
            </Magnetic>
            <Magnetic>
              <a className="btn wa-o" href={whatsappHref || waLink()} target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
