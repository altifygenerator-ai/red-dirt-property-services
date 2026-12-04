// Google Ads measurement. No quote/customer fields are sent with these events.
export const googleAdsId = "AW-18602703759";
export const googleTagContainerId = "GTM-NJN7LMHX";

type Event = "quote_submit" | "call_click" | "text_click";
const labels: Record<Event, string | undefined> = {
  quote_submit: "Q_dwCO6wsMIdEI_3uqZF",
  call_click: process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL,
  text_click: process.env.NEXT_PUBLIC_GOOGLE_ADS_TEXT_LABEL,
};

export function trackAdsConversion(event: Event) {
  if (typeof window === "undefined" || window.location.pathname.startsWith("/office")) return;
  if (!/^(www\.)?reddirtpropertyservicesar\.com$/i.test(window.location.hostname)) return;
  const label = labels[event];
  if (!/^AW-\d+$/.test(googleAdsId) || !label || !/^[\w-]+$/.test(label)) return;

  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag !== "function") {
    console.warn("[Red Dirt Ads] Google tag did not initialize; conversion was not queued:", event);
    return;
  }
  try {
    w.gtag("event", "conversion", {
      send_to: googleAdsId + "/" + label,
    });
    if (new URLSearchParams(window.location.search).has("ads_debug")) {
      console.info("[Red Dirt Ads] Conversion command queued:", event, googleAdsId + "/" + label);
    }
  } catch {
    console.warn("[Red Dirt Ads] Conversion command failed:", event);
  }
}
