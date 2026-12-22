import Logo from './Logo.jsx';
import { Link } from '../router/Router.jsx';
import { BRAND, SERVICES, INDUSTRIES } from '../data/content.js';

export default function Footer() {
  const tel = BRAND.phone.replace(/\s/g, '');
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="fg fg-5">
          <div className="fg-brand">
            <Logo to="/" />
            <p>{BRAND.tagline}. {BRAND.badge} — mobile, web, cloud, AI and enterprise engineering from {BRAND.location}.</p>
            <span className="foot-motto">{BRAND.motto}</span>
          </div>

          <div>
            <h4>Services</h4>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.slug}><Link to={`/services/${s.slug}`}>{s.title}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Industries</h4>
            <ul>
              {INDUSTRIES.map((i) => (
                <li key={i.slug}><Link to={`/industries/${i.slug}`}>{i.name}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">All Services</Link></li>
              <li><Link to="/industries">All Industries</Link></li>
              <li><Link to="/process">How We Work</Link></li>
              <li><Link to="/why-us">Why Susang TechLabs</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={`tel:${tel}`}>{BRAND.phone}</a></li>
              <li><a href={`mailto:${BRAND.email}`}>{BRAND.email}</a></li>
              <li>{BRAND.website}</li>
              <li>{BRAND.location}</li>
              <li className="foot-hours">{BRAND.hours}</li>
            </ul>
          </div>
        </div>

        <div className="cp">
          <span>© {new Date().getFullYear()} {BRAND.name}® · {BRAND.location}</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
