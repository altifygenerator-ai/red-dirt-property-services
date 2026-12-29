import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import { siteData } from "@/data/site";

const serviceLinks = [
  ["Property Cleanup", "/property-cleanup"],
  ["Dirt Work", "/dirt-work"],
  ["Tree Work", "/tree-work"],
  ["Stump Grinding", "/stump-grinding"],
  ["Hauling", "/junk-removal"],
  ["Light Demo", "/light-demolition"],
] as const;

export default function Hero() {
  return (
    <>
      <section className="rd-fresh-hero" aria-labelledby="home-headline">
        <div className="container rd-fresh-hero-grid">
          <div className="rd-fresh-hero-copy">
            <p className="eyebrow mb-4">
              Licensed &amp; Insured • Based in the Amity &amp; Glenwood Area • Serving Rural Arkansas
            </p>
            <h1 id="home-headline">Property Problems Don&apos;t Fix Themselves.</h1>
            <p className="rd-fresh-service-line">Property Cleanup · Junk Removal · Dirt Work · Hauling</p>
            <p className="rd-fresh-hero-description">
              From overgrown brush and storm debris to rental cleanouts, dirt
              work, tree cleanup, stump grinding, hauling, old sheds, gutter cleaning, exterior windows, and property
              messes that have gotten out of hand, Red Dirt Property Services LLC helps
              Arkansas property owners get things cleaned up and moving forward.
            </p>
            <div className="rd-fresh-hero-actions">
              <Link href="#quote-form" className="btn btn-primary">Get a Free Quote</Link>
              <a href={`sms:${siteData.phoneHref}`} className="btn btn-secondary">Text Job Photos</a>
              <a href={`tel:${siteData.phoneHref}`} className="rd-hero-call">Call {siteData.phone}</a>
            </div>
            <div className="rd-fresh-service-links" aria-label="Explore our services">
              {serviceLinks.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            </div>
          </div>
          <figure className="rd-fresh-hero-figure">
            <picture>
              <source media="(max-width: 640px)" srcSet="/images/recent/hero-branded-truck-portrait.webp" />
              {/* Genuine customer-provided photograph, with responsive art direction. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/recent/hero-branded-truck-wide.webp" alt="Red Dirt's branded work truck and loaded hauling trailer at a local job" width={1440} height={1007} fetchPriority="high" decoding="async" />
            </picture>
            <figcaption><span>LOCAL WORK. DONE RIGHT.</span><span>Actual Red Dirt job photo</span></figcaption>
          </figure>
        </div>
      </section>
      <section className="rd-home-quote-band">
        <div className="container rd-home-quote-grid">
          <div className="rd-home-quote-copy">
            <p className="eyebrow mb-4">Free estimates</p>
            <h2>Send a few details.<br />We&apos;ll take a look.</h2>
            <p>Tell us where the property is, what you need done, and whether access is tight. A few photos help us understand the job and give you a fair quote.</p>
            <a className="btn btn-secondary" href={`sms:${siteData.phoneHref}`}>Text Job Photos</a>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}
