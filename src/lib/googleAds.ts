// Optional Google Ads integration. No customer information is sent.
export const googleAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "";
type Event = "quote_submit" | "call_click" | "text_click";
const labels: Record<Event,string|undefined> = {
  quote_submit: process.env.NEXT_PUBLIC_GOOGLE_ADS_QUOTE_LABEL,
  call_click: process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL,
  text_click: process.env.NEXT_PUBLIC_GOOGLE_ADS_TEXT_LABEL,
};
export function trackAdsConversion(event: Event) {
  if (typeof window === "undefined" || window.location.pathname.startsWith("/office")) return;
  const label = labels[event];
  if (!/^AW-\d+$/.test(googleAdsId) || !label || !/^[\w-]+$/.test(label)) return;
  const w = window as Window & {gtag?: (...args:unknown[])=>void};
  w.gtag?.("event","conversion",{send_to:googleAdsId+"/"+label});
}
