import { useT } from "../../i18n";
import { waLink, hasWhatsApp } from "../../config/site";
import { trackEvent } from "../../lib/api";

export const WaIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 2.4 1 2.9.8 3.4.7.5-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
  </svg>
);

// Any WhatsApp link on the site. Uses the configured number; until one is set it opens the contact page.
export const WaAnchor = ({ text, location, className, children, testId }) => {
  const t = useT();
  const ext = hasWhatsApp();
  return (
    <a href={waLink(text || t.wa.message, t.prefix)} data-testid={testId} className={className}
      {...(ext ? { target: "_blank", rel: "noreferrer" } : {})} onClick={() => trackEvent("whatsapp_click", { location })}>
      {children}
    </a>
  );
};

export const WhatsAppFab = () => {
  const t = useT();
  return (
    <WaAnchor location="fab" testId="whatsapp-fab" className="group fixed bottom-5 end-5 z-40 flex items-center gap-3">
      <span className="hidden rounded-xl bg-white px-4 py-2 text-sm font-semibold text-[var(--navy)] shadow-[var(--shadow-raised)] transition-opacity duration-300 sm:block sm:opacity-0 sm:group-hover:opacity-100">{t.wa.chat}</span>
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[var(--teal-strong)] text-white shadow-[var(--shadow-raised)]" aria-label={t.wa.chat}>
        <WaIcon className="h-7 w-7" />
      </span>
    </WaAnchor>
  );
};
