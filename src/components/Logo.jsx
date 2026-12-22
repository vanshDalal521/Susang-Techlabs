import { Link } from '../router/Router.jsx';

export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path
        d="M52 15C30 4 8 14 16 28c6 10 28 8 32 20 4 12-20 15-36 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="10.5"
        strokeLinecap="round"
      />
      <rect x="44" y="1" width="6" height="6" rx="1.4" fill="#c2471f" />
      <rect x="52" y="1" width="6" height="6" rx="1.4" fill="#c79a54" />
      <rect x="52" y="9" width="6" height="6" rx="1.4" fill="currentColor" opacity=".5" />
    </svg>
  );
}

export default function Logo({ to = '/' }) {
  return (
    <Link className="logo" to={to} aria-label="Susang TechLabs — home">
      <LogoMark />
      <span className="wm">
        <b>SUSANG</b>
        <small>TECH<em>LABS</em></small>
      </span>
    </Link>
  );
}
