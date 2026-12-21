import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { INDUSTRIES } from '../data/content.js';

export default function Industries() {
  return (
    <section id="industries" className="sec ink">
      <div className="wrap">
        <SectionHead
          dark
          index="03"
          kicker="Industries"
          title={<>Empowering Businesses <span className="acc">Across Industries</span></>}
          text="Domain-aware solutions built around how your sector really works."
        />
        <div className="ind-grid">
          {INDUSTRIES.map((x, i) => (
            <Reveal key={x.name} className="ind-cell" delay={(i % 4) * 0.06}>
              <div className="ind-top">
                <span className="ind-n">{String(i + 1).padStart(2, '0')}</span>
                <Icon name={x.icon} size={32} stroke={1.4} />
              </div>
              <div className="ind-name">{x.name}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
