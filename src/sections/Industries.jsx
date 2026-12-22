import Icon from '../components/Icon.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHead from '../components/SectionHead.jsx';
import { Link } from '../router/Router.jsx';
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
          text="Domain-aware software built around how your sector actually runs — from factories and farms to hospitals, campuses and high-growth startups."
        />
        <div className="ind-grid">
          {INDUSTRIES.map((x, i) => (
            <Reveal key={x.slug} delay={(i % 4) * 0.05}>
              <Link className="ind-cell ind-cell-link" to={`/industries/${x.slug}`}>
                <div className="ind-top">
                  <span className="ind-n">{String(i + 1).padStart(2, '0')}</span>
                  <Icon name={x.icon} size={32} stroke={1.4} />
                </div>
                <div className="ind-body">
                  <div className="ind-name">{x.name}</div>
                  <p className="ind-desc">{x.tagline}</p>
                  <ul className="ind-sols">
                    {x.solutions.slice(0, 3).map((sol) => (
                      <li key={sol.title}>{sol.title}</li>
                    ))}
                  </ul>
                  <span className="ind-more">Explore solutions <Icon name="arrow" size={14} /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="sec-more" delay={0.1}>
          <Link className="btn btn-dark-o" to="/industries">
            View all 8 industry solutions <Icon name="arrow" size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
