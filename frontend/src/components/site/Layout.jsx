import { Outlet } from "react-router-dom";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { WhatsAppFab } from "./WhatsAppFab";
import { OrgSchema } from "./Seo";
import { LangProvider } from "../../i18n";

export default function Layout({ lang }) {
  return (
    <LangProvider lang={lang}>
      <div className="min-h-screen bg-[var(--surface)] text-[var(--ink)]" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
        <OrgSchema />
        <Nav />
        <main><Outlet /></main>
        <Footer />
        <WhatsAppFab />
      </div>
    </LangProvider>
  );
}
