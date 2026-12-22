import { motion } from 'framer-motion';
import Breadcrumbs from './Breadcrumbs.jsx';
import Icon from './Icon.jsx';
import Magnetic from './Magnetic.jsx';
import { Link } from '../router/Router.jsx';

export default function PageHero({
  breadcrumbs,
  kicker,
  icon,
  title,
  lead,
  tags,
  primaryCta,
  secondaryCta,
  specs,
  metaLabel,
}) {
  return (
    <header className="page-hero" id="top">
      <div className="wrap">
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <div className={`page-hero-grid ${specs ? '' : 'single'}`}>
          <motion.div
            className="page-hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="eb">
              {icon ? <Icon name={icon} size={15} stroke={1.9} /> : <i />}
              <span>{kicker}</span>
            </div>
            <h1>{title}</h1>
            {lead && <p className="sub">{lead}</p>}
            {tags && tags.length > 0 && (
              <div className="ph-tags">
                {tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            )}
            {(primaryCta || secondaryCta) && (
              <div className="acts">
                {primaryCta && (
                  <Magnetic>
                    <Link className="btn accent" to={primaryCta.to}>
                      {primaryCta.label} <Icon name="arrow" size={17} />
                    </Link>
                  </Magnetic>
                )}
                {secondaryCta && (
                  <Magnetic>
                    {secondaryCta.external ? (
                      <a className="btn o" href={secondaryCta.to} target="_blank" rel="noopener noreferrer">
                        {secondaryCta.label}
                      </a>
                    ) : (
                      <Link className="btn o" to={secondaryCta.to}>
                        {secondaryCta.label}
                      </Link>
                    )}
                  </Magnetic>
                )}
              </div>
            )}
          </motion.div>

          {specs && specs.length > 0 && (
            <motion.aside
              className="ph-card"
              aria-label={metaLabel || 'At a glance'}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="ph-card-kicker">{metaLabel || 'At a glance'}</span>
              <dl>
                {specs.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </motion.aside>
          )}
        </div>
      </div>
    </header>
  );
}
