import Logo from './Logo.jsx';
import { BRAND, SERVICES, INDUSTRIES } from '../data/content.js';

export default function Footer() {
  const tel = BRAND.phone.replace(/\s/g, '');
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="fg">
          <div>
            <Logo />
            <p>{BRAND.tagline}. Turning ideas into impactful solutions.</p>
          </div>
          <div>
            <h4>Services</h4>
            <ul>{SERVICES.map((s) => <li key={s.title}><a href="#services">{s.title}</a></li>)}</ul>
          </div>
          <div>
            <h4>Industries</h4>
            <ul>{INDUSTRIES.slice(0, 6).map((i) => <li key={i.name}><a href="#industries">{i.name}</a></li>)}</ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={`tel:${tel}`}>{BRAND.phone}</a></li>
              <li><a href={`mailto:${BRAND.email}`}>{BRAND.email}</a></li>
              <li>{BRAND.website}</li>
              <li>{BRAND.location}</li>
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
