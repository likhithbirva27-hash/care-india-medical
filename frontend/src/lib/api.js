import axios from "axios";
import { SITE } from "../config/site";

export const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || "";
export const enquiryMode = () => (SITE.enquiryMode === "auto" ? (BACKEND_URL ? "backend" : "php") : SITE.enquiryMode);
export const BACKEND_ENABLED = enquiryMode() === "backend";

export const api = axios.create({
  baseURL: `${BACKEND_URL}/api`,
  withCredentials: true,
});

export function formatApiError(detail) {
  if (detail == null) return "Something went wrong. Please try again.";
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) return detail.map((e) => (typeof e?.msg === "string" ? e.msg.replace(/^Value error, /, "") : "")).filter(Boolean).join(" ");
  if (typeof detail?.msg === "string") return detail.msg;
  return String(detail);
}

const GA_ID = SITE.gaId;

// Sends the enquiry (multipart form with optional report files) to the backend or to the PHP mailer.
export async function submitEnquiry(formData) {
  const backend = enquiryMode() === "backend";
  const url = backend ? `${BACKEND_URL}/api/enquiries` : SITE.phpEndpoint;
  let body = formData;
  if (!backend) {
    // PHP needs "files[]" to receive several files under one name
    body = new FormData();
    formData.forEach((v, k) => body.append(k === "files" ? "files[]" : k, v));
  }
  const res = await fetch(url, { method: "POST", body });
  let data = {};
  try { data = await res.json(); } catch { data = {}; }
  if (!res.ok || !data.ok) throw new Error(formatApiError(data.detail ?? data.error));
  return data;
}

export function initAnalytics() {
  if (!GA_ID || window.gtag) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { send_page_view: false });
}

export function trackPage(path) {
  if (GA_ID && window.gtag) window.gtag("event", "page_view", { page_path: path });
}

export function trackEvent(name, params = {}) {
  if (GA_ID && window.gtag) window.gtag("event", name, params);
}
