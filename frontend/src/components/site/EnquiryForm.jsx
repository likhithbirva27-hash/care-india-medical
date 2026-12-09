import { useState } from "react";
import { useLocation } from "react-router-dom";
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { api, formatApiError, trackEvent } from "../../lib/api";
import { COUNTRY_OPTIONS, TREATMENT_OPTIONS, waLink } from "../../data/content";
import { WaIcon } from "./WhatsAppFab";

const EMPTY = { name: "", country: "", whatsapp: "", email: "", treatment: "", message: "", has_reports: false, website: "" };
const field = "h-12 rounded-xl border-slate-300 bg-white text-base text-slate-900 focus-visible:ring-[var(--teal)]";

const Field = ({ label, children, id }) => (
  <div className="space-y-2">
    <Label htmlFor={id} className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-600">{label}</Label>
    {children}
  </div>
);

export const EnquiryForm = ({ defaultTreatment = "" }) => {
  const { pathname } = useLocation();
  const [f, setF] = useState({ ...EMPTY, treatment: defaultTreatment });
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");
  const set = (k) => (v) => setF((p) => ({ ...p, [k]: v?.target ? v.target.value : v }));

  const submit = async (e) => {
    e.preventDefault();
    if (!f.country || !f.treatment) { setError("Please choose your country and treatment."); return; }
    setState("loading"); setError("");
    try {
      await api.post("/enquiries", { ...f, source_page: pathname });
      trackEvent("generate_lead", { treatment: f.treatment, country: f.country });
      setState("done");
    } catch (err) {
      setError(formatApiError(err.response?.data?.detail) || err.message);
      setState("idle");
    }
  };

  if (state === "done") {
    const text = `Hello HealthCoCare, I just sent an enquiry.\nName: ${f.name}\nCountry: ${f.country}\nTreatment: ${f.treatment}\n${f.message}`;
    return (
      <div className="rounded-3xl bg-white p-8 text-slate-900" data-testid="enquiry-success">
        <CheckCircle2 className="h-12 w-12 text-[var(--teal)]" />
        <h3 className="font-display mt-4 text-3xl text-[var(--navy)]">Thank you, {f.name.split(" ")[0]}.</h3>
        <p className="mt-3 text-slate-600">We have received your enquiry and our team will contact you soon. To share your reports faster, continue on WhatsApp.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={waLink(text)} target="_blank" rel="noreferrer" data-testid="enquiry-success-whatsapp" onClick={() => trackEvent("whatsapp_click", { location: "form_success" })}
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-semibold text-white transition-transform hover:-translate-y-0.5">
            <WaIcon className="h-5 w-5" /> Send reports on WhatsApp
          </a>
          <button data-testid="enquiry-new-button" onClick={() => { setF({ ...EMPTY }); setState("idle"); }} className="rounded-full border border-slate-300 px-6 py-3 font-medium text-[var(--navy)] hover:bg-slate-50">New enquiry</button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-5 rounded-3xl bg-white p-6 text-slate-900 sm:grid-cols-2 sm:p-8" data-testid="enquiry-form">
      <Field label="Patient name" id="name"><Input id="name" required value={f.name} onChange={set("name")} className={field} placeholder="Full name" data-testid="enquiry-name-input" /></Field>
      <Field label="Country" id="country">
        <Select value={f.country} onValueChange={set("country")}>
          <SelectTrigger id="country" className={field} data-testid="enquiry-country-select"><SelectValue placeholder="Select country" /></SelectTrigger>
          <SelectContent>{COUNTRY_OPTIONS.map((c) => <SelectItem key={c} value={c} data-testid={`country-option-${c}`}>{c}</SelectItem>)}</SelectContent>
        </Select>
      </Field>
      <Field label="WhatsApp / phone" id="whatsapp"><Input id="whatsapp" required value={f.whatsapp} onChange={set("whatsapp")} className={field} placeholder="+880 1XXX XXXXXX" data-testid="enquiry-whatsapp-input" /></Field>
      <Field label="Email (optional)" id="email"><Input id="email" type="email" value={f.email} onChange={set("email")} className={field} placeholder="you@email.com" data-testid="enquiry-email-input" /></Field>
      <div className="sm:col-span-2">
        <Field label="Treatment needed" id="treatment">
          <Select value={f.treatment} onValueChange={set("treatment")}>
            <SelectTrigger id="treatment" className={field} data-testid="enquiry-treatment-select"><SelectValue placeholder="Select treatment" /></SelectTrigger>
            <SelectContent>{TREATMENT_OPTIONS.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
          </Select>
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field label="Tell us about the condition" id="message"><Textarea id="message" rows={4} value={f.message} onChange={set("message")} className="rounded-xl border-slate-300 text-base" placeholder="Diagnosis, current doctor's advice, preferred travel month…" data-testid="enquiry-message-input" /></Field>
      </div>
      <input type="text" name="website" value={f.website} onChange={set("website")} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
      <label className="flex items-center gap-3 text-sm text-slate-700 sm:col-span-2">
        <Checkbox checked={f.has_reports} onCheckedChange={(v) => setF((p) => ({ ...p, has_reports: !!v }))} data-testid="enquiry-reports-checkbox" />
        I have medical reports ready to share
      </label>
      {error && <p className="text-sm font-medium text-[var(--red)] sm:col-span-2" data-testid="enquiry-error">{error}</p>}
      <button type="submit" disabled={state === "loading"} data-testid="enquiry-submit-button"
        className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[var(--navy)] px-8 text-base font-semibold text-white transition-colors duration-300 hover:bg-[var(--teal)] disabled:opacity-60 sm:col-span-2">
        {state === "loading" ? <Loader2 className="h-5 w-5 animate-spin" /> : <>Send my enquiry <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" /></>}
      </button>
      <p className="text-xs text-slate-500 sm:col-span-2">Your details are shared only with the HealthCoCare team and the hospitals you choose to consult.</p>
    </form>
  );
};
