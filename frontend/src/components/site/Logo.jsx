import { Link } from "react-router-dom";
import { LOGO_URL } from "../../data/content";

export const LogoWordmark = ({ width = 168 }) => (
  <Link to="/" data-testid="nav-logo-link" aria-label="HealthCoCare home" className="block overflow-hidden" style={{ width, height: width * 0.215 }}>
    <img src={LOGO_URL} alt="HealthCoCare logo" style={{ width, marginTop: -width * 0.055 }} className="max-w-none mix-blend-multiply" />
  </Link>
);

export const LogoFull = ({ className = "" }) => (
  <img src={LOGO_URL} alt="HealthCoCare – We Serve With Integrity – Medical Treatment in India" className={className} />
);
