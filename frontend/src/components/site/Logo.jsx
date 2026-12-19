import { Link } from "react-router-dom";
import { LOGO_URL } from "../../config/site";

// Full logo as supplied; only the empty white margin of the file is trimmed. Brand minimum width is 280px.
const SRC_W = 1272, BOX = { x: 46, y: 85, w: 1213, h: 476 };

export const BrandLogo = ({ width = 280, link = true, to = "/", testId = "brand-logo" }) => {
  const s = width / BOX.w;
  const img = (
    <span className="block overflow-hidden bg-white" style={{ width, height: BOX.h * s }}>
      <img src={LOGO_URL} alt="HealthCoCare – We Serve With Integrity – Medical Treatment in India" className="max-w-none"
        style={{ width: SRC_W * s, marginLeft: -BOX.x * s, marginTop: -BOX.y * s }} />
    </span>
  );
  return link ? <Link to={to} data-testid={testId} aria-label="HealthCoCare home" className="block shrink-0" dir="ltr">{img}</Link> : <span data-testid={testId} className="block">{img}</span>;
};
