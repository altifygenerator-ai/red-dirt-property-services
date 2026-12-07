import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteData } from "@/data/site";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Quote Request Received",
  description: "Thank you for contacting Red Dirt Property Services.",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function QuoteConfirmation() {
  return (
    <main>
      <Header />
      <section className="container flex min-h-[75vh] items-center pb-16 pt-32">
        <div className="mx-auto w-full max-w-2xl rounded-[1.75rem] border border-white/14 bg-[#171717] p-8 text-center shadow-2xl sm:p-12">
          <p className="eyebrow mb-4">Request Received</p>
          <h1 className="text-4xl font-bold text-white sm:text-5xl">Thanks for reaching out.</h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-white/75">
            We received your quote request and will be in touch. If you have photos of the job, feel free to text them to us. For urgent requests, give us a call.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a className="btn btn-primary" href={`tel:${siteData.phoneHref}`}>Call {siteData.phone}</a>
            <a className="btn btn-secondary" href={`sms:${siteData.phoneHref}`}>Text job photos</a>
          </div>
          <a href="/" className="mt-8 inline-block text-sm font-bold text-[#d8c2a5]">Back to Red Dirt</a>
        </div>
      </section>
      <Footer />
    </main>
  );
}
