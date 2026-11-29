"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { googleAdsId } from "@/lib/googleAds";
export default function GoogleAdsTag() {
  const pathname=usePathname();
  if (!/^AW-\d+$/.test(googleAdsId) || pathname.startsWith("/office")) return null;
  return <>
    <Script id="red-dirt-google-tag-config" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config',${JSON.stringify(googleAdsId)},{send_page_view:false});`}</Script>
    <Script src={`https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`} strategy="afterInteractive"/>
  </>;
}
