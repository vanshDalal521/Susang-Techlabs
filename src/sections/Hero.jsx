import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Icon from '../components/Icon.jsx';
import { LogoMark } from '../components/Logo.jsx';
import Magnetic from '../components/Magnetic.jsx';
import Reveal from '../components/Reveal.jsx';
import { Link } from '../router/Router.jsx';
import { TRUST } from '../data/content.js';

const BARS = [[40, 70], [62, 38], [48, 80], [78, 52], [58, 90], [92, 60], [70, 84]];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } };
const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 70, damping: 18 });
  const sy = useSpring(my, { stiffness: 70, damping: 18 });
  const rotateY = useTransform(sx, [0, 1], [-14, 2]);
  const rotateX = useTransform(sy, [0, 1], [7, -5]);

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };

  return (
    <>
      <header className="hero" id="top">
        <div className="wrap">
          <div className="hero-grid" onPointerMove={onMove}>
            <motion.div className="hero-copy" variants={container} initial="hidden" animate="show">
              <motion.div variants={item} className="eb"><i />Innovating Digital Excellence</motion.div>
              <motion.h1 variants={item}>We build <em>digital solutions</em> that drive growth</motion.h1>
              <motion.div variants={item} className="rib">
                <span>Innovate</span><i /><span>Transform</span><i /><span>Succeed</span>
              </motion.div>
              <motion.p variants={item} className="sub">
                Turning ideas into impactful solutions — mobile apps, web platforms, cloud infrastructure, AI systems and custom enterprise software built to scale across eight key industries.
              </motion.p>
              <motion.div variants={item} className="acts">
                <Magnetic><Link className="btn accent" to="/contact">Start Your Project <Icon name="arrow" size={17} /></Link></Magnetic>
                <Magnetic><Link className="btn o" to="/services">Explore All Services</Link></Magnetic>
              </motion.div>
            </motion.div>

            <div className="hero-stage">
              <motion.div
                className="stamp"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9, type: 'spring', stiffness: 200, damping: 16 }}
              >
                <motion.svg
                  className="stamp-ring"
                  viewBox="0 0 120 120"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
                  aria-hidden="true"
                >
                  <defs>
                    <path id="circ" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
                  </defs>
                  <text>
                    <textPath href="#circ" textLength="270" lengthAdjust="spacing">
                      TURNING IDEAS INTO IMPACTFUL SOLUTIONS •
                    </textPath>
                  </text>
                </motion.svg>
                <LogoMark size={34} />
              </motion.div>

              <motion.div className="ftag ft1" animate={{ y: [0, -9, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}>
                <span className="ftag-ic"><Icon name="mobile" size={19} /></span>
                <span className="ftag-tx"><small>Build</small><b>Mobile Apps</b></span>
              </motion.div>
              <motion.div className="ftag ft2" animate={{ y: [0, -9, 0] }} transition={{ duration: 6, delay: 2, repeat: Infinity, ease: 'easeInOut' }}>
                <span className="ftag-ic"><Icon name="ai" size={19} /></span>
                <span className="ftag-tx"><small>Build</small><b>AI &amp; ML</b></span>
              </motion.div>

              <motion.div
                className="mock-tilt"
                style={{ rotateX, rotateY, transformPerspective: 1600 }}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="win">
                  <div className="win-bar"><i /><i /><i /><span>susang — delivery.os</span></div>
                  <div className="win-body">
                    <div className="win-head">
                      <div><small>Project overview</small><b>Sprint 14 · Product build</b></div>
                      <span className="win-pill">On track</span>
                    </div>
                    <div className="win-kpis">
                      <div className="kpi"><small>Velocity</small><b>92%</b></div>
                      <div className="kpi"><small>Releases</small><b>14</b></div>
                      <div className="kpi"><small>Uptime</small><b>99.9%</b></div>
                    </div>
                    <div className="win-charts">
                      <div className="bars">
                        {BARS.map(([a, b], i) => (
                          <motion.i
                            key={i}
                            initial={{ height: '8%' }}
                            animate={{ height: [`${a}%`, `${b}%`, `${a}%`] }}
                            transition={{ duration: 3 + i * 0.35, repeat: Infinity, ease: 'easeInOut' }}
                          />
                        ))}
                      </div>
                      <div className="donut"><div className="donut-ring" /><b>72%</b></div>
                    </div>
                    <div className="win-rows">
                      <div className="wrow">
                        <span className="wrow-ic"><Icon name="mobile" size={14} /></span>
                        <div className="wrow-info"><b>Mobile app build</b><span className="wrow-track"><i style={{ width: '82%' }} /></span></div>
                        <span className="wrow-pct">82%</span>
                      </div>
                      <div className="wrow">
                        <span className="wrow-ic"><Icon name="link" size={14} /></span>
                        <div className="wrow-info"><b>API integration</b><span className="wrow-track"><i style={{ width: '64%' }} /></span></div>
                        <span className="wrow-pct">64%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div className="phone" animate={{ y: [0, -10, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}>
                <div className="phone-screen">
                  <div className="phone-top">
                    <span className="phone-time">9:41</span>
                    <b>Hello.</b>
                    <small>2 projects on track</small>
                  </div>
                  <div className="phone-list">
                    <div className="phone-card"><span className="pc-ic"><Icon name="mobile" size={12} /></span><span><b>Mobile App</b><small>In review</small></span></div>
                    <div className="phone-card"><span className="pc-ic alt"><Icon name="ai" size={12} /></span><span><b>AI Module</b><small>Building</small></span></div>
                  </div>
                  <div className="phone-dots"><i /><i /><i /></div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </header>

      <div className="str">
        <div className="wrap str-in">
          {TRUST.map((t) => (
            <Reveal key={t.title} className="str-item" delay={0.08}>
              <span className="str-ic"><Icon name={t.icon} size={22} /></span>
              <span><b>{t.title}</b><small>{t.text}</small></span>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
