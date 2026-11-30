// Optional Google Ads integration. No customer information is sent.
const redDirtAdsId = "AW-18602703759";
export const googleAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || redDirtAdsId;
type Event = "quote_submit" | "call_click" | "text_click";
const labels: Record<Event,string|undefined> = {
  quote_submit: process.env.NEXT_PUBLIC_GOOGLE_ADS_QUOTE_LABEL ||
    (googleAdsId === redDirtAdsId ? "Q_dwCO6wsMIdEI_3uqZF" : undefined),
  call_click: process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL,
  text_click: process.env.NEXT_PUBLIC_GOOGLE_ADS_TEXT_LABEL,
};
export function trackAdsConversion(event: Event) {
  if (typeof window === "undefined" || window.location.pathname.startsWith("/office")) return;
  // Do not count development or Vercel preview traffic as real leads.
  if (!/^(www\.)?reddirtpropertyservicesar\.com$/i.test(window.location.hostname)) return;
  const label = labels[event];
  if (!/^AW-\d+$/.test(googleAdsId) || !label || !/^[\w-]+$/.test(label)) return;
  const w = window as Window & {gtag?: (...args:unknown[])=>void};
  w.gtag?.("event","conversion",{send_to:googleAdsId+"/"+label});
}
