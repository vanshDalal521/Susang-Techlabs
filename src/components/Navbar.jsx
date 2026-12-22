import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Logo from './Logo.jsx';
import Icon from './Icon.jsx';
import Magnetic from './Magnetic.jsx';
import { Link, useRouter } from '../router/Router.jsx';
import { INDUSTRIES, SERVICES, TOP_NAV } from '../data/content.js';

export default function Navbar() {
  const { path } = useRouter();
  const [solid, setSolid] = useState(false);
  const [openMenu, setOpenMenu] = useState(null); // 'services' | 'industries' | null
  const [pinnedMenu, setPinnedMenu] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState(null); // 'services' | 'industries' | null
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus whenever route changes
  useEffect(() => {
    setOpenMenu(null);
    setPinnedMenu(null);
    setDrawerOpen(false);
    setMobileGroup(null);
  }, [path]);

  // Escape & outside-click close desktop mega dropdowns
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setPinnedMenu(null);
        setDrawerOpen(false);
      }
    };
    const onClick = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
        setPinnedMenu(null);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, []);

  // Lock body scroll briefly when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  const isActive = (to) => {
    if (to === '/') return path === '/';
    return path === to || path.startsWith(`${to}/`);
  };

  const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;

  const handleEnter = (key) => {
    if (canHover()) setOpenMenu(key);
  };

  const handleLeave = (key) => {
    if (canHover() && pinnedMenu !== key) setOpenMenu(null);
  };

  const handleTriggerClick = (key) => {
    if (openMenu === key && pinnedMenu === key) {
      setOpenMenu(null);
      setPinnedMenu(null);
    } else {
      setOpenMenu(key);
      setPinnedMenu(key);
    }
  };

  const handleFocusOut = (e) => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) {
      setOpenMenu(null);
      setPinnedMenu(null);
    }
  };

  const closeAll = () => {
    setOpenMenu(null);
    setPinnedMenu(null);
    setDrawerOpen(false);
  };

  return (
    <header className={`nav ${solid || openMenu || drawerOpen ? 'solid' : ''}`} ref={navRef}>
      <div className="wrap nav-in">
        <Logo to="/" />

        <nav className="site-nav" aria-label="Primary">
          <ul className="nav-links">
            {TOP_NAV.map((item) => {
              if (!item.dropdown) {
                const active = isActive(item.to);
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className={`nav-link ${active ? 'on' : ''}`}
                      aria-current={active ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              }

              const key = item.dropdown;
              const isOpen = openMenu === key;
              const active = isActive(item.to);

              return (
                <li
                  key={key}
                  className="nav-drop"
                  onPointerEnter={(e) => e.pointerType !== 'touch' && handleEnter(key)}
                  onPointerLeave={(e) => e.pointerType !== 'touch' && handleLeave(key)}
                  onBlur={handleFocusOut}
                >
                  <button
                    type="button"
                    className={`nav-link nav-trigger ${active ? 'on' : ''} ${isOpen ? 'open' : ''}`}
                    aria-expanded={isOpen}
                    aria-controls={`mega-${key}`}
                    onClick={() => handleTriggerClick(key)}
                  >
                    <span>{item.label}</span>
                    <Icon name="chevron" size={14} stroke={2} className="nav-chev" />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        id={`mega-${key}`}
                        className="mega-wrap"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="mega-panel">
                          {key === 'services' ? (
                            <div className="mega-inner">
                              <div className="mega-side">
                                <span className="mega-kicker">07 Core Services</span>
                                <p className="mega-title">End-to-end engineering built to drive growth.</p>
                                <Link className="mega-all" to="/services" onClick={closeAll}>
                                  All services overview <Icon name="arrow" size={15} />
                                </Link>
                              </div>
                              <ul className="mega-grid mega-grid-svc">
                                {SERVICES.map((s) => (
                                  <li key={s.slug}>
                                    <Link
                                      className={`mega-item ${path === `/services/${s.slug}` ? 'curr' : ''}`}
                                      to={`/services/${s.slug}`}
                                      onClick={closeAll}
                                      aria-current={path === `/services/${s.slug}` ? 'page' : undefined}
                                    >
                                      <span className="mega-ic"><Icon name={s.icon} size={18} stroke={1.7} /></span>
                                      <span className="mega-tx">
                                        <b>{s.title}</b>
                                        <small>{s.tags}</small>
                                      </span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ) : (
                            <div className="mega-inner">
                              <div className="mega-side">
                                <span className="mega-kicker">08 Industries</span>
                                <p className="mega-title">Domain-aware solutions across every sector we serve.</p>
                                <Link className="mega-all" to="/industries" onClick={closeAll}>
                                  All industries overview <Icon name="arrow" size={15} />
                                </Link>
                              </div>
                              <ul className="mega-grid mega-grid-ind">
                                {INDUSTRIES.map((ind) => (
                                  <li key={ind.slug}>
                                    <Link
                                      className={`mega-item ${path === `/industries/${ind.slug}` ? 'curr' : ''}`}
                                      to={`/industries/${ind.slug}`}
                                      onClick={closeAll}
                                      aria-current={path === `/industries/${ind.slug}` ? 'page' : undefined}
                                    >
                                      <span className="mega-ic ind"><Icon name={ind.icon} size={18} stroke={1.6} /></span>
                                      <span className="mega-tx">
                                        <b>{ind.name}</b>
                                        <small>{ind.tagline}</small>
                                      </span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-actions">
          <Magnetic strength={0.22}>
            <Link className="btn sm nav-cta" to="/contact" aria-current={isActive('/contact') ? 'page' : undefined}>
              Let’s Talk
            </Link>
          </Magnetic>
          <button
            type="button"
            className={`burger ${drawerOpen ? 'x' : ''}`}
            onClick={() => setDrawerOpen((v) => !v)}
            aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
          >
            <span /><span />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {drawerOpen && (
          <motion.nav
            id="mobile-drawer"
            className="drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link to="/" className={isActive('/') ? 'on' : ''} onClick={closeAll}>Home</Link>

            <div className="dr-group">
              <button
                type="button"
                className="dr-trigger"
                aria-expanded={mobileGroup === 'services'}
                onClick={() => setMobileGroup((g) => (g === 'services' ? null : 'services'))}
              >
                <span>Services <small>(7)</small></span>
                <Icon name="chevron" size={16} className={mobileGroup === 'services' ? 'rot' : ''} />
              </button>
              {mobileGroup === 'services' && (
                <ul className="dr-sub">
                  <li><Link to="/services" onClick={closeAll} className="dr-all">All Services Overview →</Link></li>
                  {SERVICES.map((s) => (
                    <li key={s.slug}>
                      <Link to={`/services/${s.slug}`} onClick={closeAll}>
                        <Icon name={s.icon} size={15} /> {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="dr-group">
              <button
                type="button"
                className="dr-trigger"
                aria-expanded={mobileGroup === 'industries'}
                onClick={() => setMobileGroup((g) => (g === 'industries' ? null : 'industries'))}
              >
                <span>Industries <small>(8)</small></span>
                <Icon name="chevron" size={16} className={mobileGroup === 'industries' ? 'rot' : ''} />
              </button>
              {mobileGroup === 'industries' && (
                <ul className="dr-sub">
                  <li><Link to="/industries" onClick={closeAll} className="dr-all">All Industries Overview →</Link></li>
                  {INDUSTRIES.map((ind) => (
                    <li key={ind.slug}>
                      <Link to={`/industries/${ind.slug}`} onClick={closeAll}>
                        <Icon name={ind.icon} size={15} /> {ind.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <Link to="/process" className={isActive('/process') ? 'on' : ''} onClick={closeAll}>How We Work</Link>
            <Link to="/why-us" className={isActive('/why-us') ? 'on' : ''} onClick={closeAll}>Why Us</Link>
            <Link className="btn accent" to="/contact" onClick={closeAll}>
              Let’s Talk <Icon name="arrow" size={16} />
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
