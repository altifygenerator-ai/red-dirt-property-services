// Google Ads measurement. No quote/customer fields are sent with these events.
export const googleAdsId = "AW-18602703759";
export const googleTagContainerId = "GTM-NJN7LMHX";

type Event = "quote_submit" | "call_click" | "text_click";
const labels: Record<Event, string | undefined> = {
  quote_submit: "Q_dwCO6wsMIdEI_3uqZF",
  call_click: process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL,
  text_click: process.env.NEXT_PUBLIC_GOOGLE_ADS_TEXT_LABEL,
};

export function trackAdsConversion(event: Event, onComplete?: () => void) {
  if (typeof window === "undefined") return;
  const label = labels[event];
  if (window.location.pathname.startsWith("/office") ||
      !/^(www\.)?reddirtpropertyservicesar\.com$/i.test(window.location.hostname) ||
      !/^AW-\d+$/.test(googleAdsId) || !label || !/^[\w-]+$/.test(label)) {
    onComplete?.();
    return;
  }

  const w = window as Window & { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag !== "function") {
    console.warn("[Red Dirt Ads] Google tag did not initialize; conversion was not queued:", event);
    onComplete?.();
    return;
  }

  // Give the existing manual event time to process before leaving the form.
  // Tracking blockers must never prevent customers reaching the confirmation page.
  let completed = false;
  let timer: number | undefined;
  const finish = () => {
    if (completed) return;
    completed = true;
    if (timer !== undefined) window.clearTimeout(timer);
    onComplete?.();
  };
  if (onComplete) timer = window.setTimeout(finish, 1500);
  try {
    w.gtag("event", "conversion", {
      send_to: googleAdsId + "/" + label,
      ...(onComplete ? { event_callback: finish, event_timeout: 1200 } : {}),
    });
    if (new URLSearchParams(window.location.search).has("ads_debug")) {
      console.info("[Red Dirt Ads] Conversion command queued:", event, googleAdsId + "/" + label);
    }
  } catch {
    console.warn("[Red Dirt Ads] Conversion command failed:", event);
    finish();
  }
}
