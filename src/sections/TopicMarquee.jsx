import Icon from '../components/Icon.jsx';
import { Link } from '../router/Router.jsx';
import { INDUSTRIES, SERVICES } from '../data/content.js';

const ITEMS = [
  ...SERVICES.map((s) => ({ label: s.title, icon: s.icon, to: `/services/${s.slug}`, type: 'svc' })),
  ...INDUSTRIES.map((i) => ({ label: i.name, icon: i.icon, to: `/industries/${i.slug}`, type: 'ind' })),
];

export default function TopicMarquee() {
  return (
    <div className="ticker" aria-label="Explore all services and industries">
      <div className="ticker-track">
        {[0, 1].map((dup) => (
          <div className="ticker-group" key={dup} aria-hidden={dup === 1}>
            {ITEMS.map((item, idx) => (
              <Link
                key={`${dup}-${item.to}-${idx}`}
                className={`ticker-item ${item.type}`}
                to={item.to}
                tabIndex={dup === 1 ? -1 : undefined}
              >
                <Icon name={item.icon} size={14} stroke={1.9} />
                <span>{item.label}</span>
                <i className="ticker-dot" aria-hidden="true" />
              </Link>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
