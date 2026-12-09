import { Outlet } from "react-router-dom";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { WhatsAppFab } from "./WhatsAppFab";

export default function Layout() {
  return (
    <div className="grain min-h-screen bg-[var(--ivory)]">
      <Nav />
      <main><Outlet /></main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
