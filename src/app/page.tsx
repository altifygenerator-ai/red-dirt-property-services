import type { Metadata } from "next";
import Header from "@/components/Header";
import HotSpringsProjectCard from "@/components/HotSpringsProjectCard";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import GoogleReviews from "@/components/GoogleReviews";
import ServicesSection from "@/components/ServicesSection";
import SeasonalServicesSection from "@/components/SeasonalServicesSection";
import VideoProofSection from "@/components/VideoProofSection";
import PricingNote from "@/components/PricingNote";
import HowItWorks from "@/components/HowItWorks";
import WhoWeHelp from "@/components/WhoWeHelp";
import ServiceArea from "@/components/ServiceArea";
import AboutSection from "@/components/AboutSection";
import GalleryPreview from "@/components/GalleryPreview";
import FAQSection from "@/components/FAQSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import BeforeAfterSection from "@/components/BeforeAfterSection";
import HotSpringsSeoSection from "@/components/HotSpringsSeoSection";

export const metadata: Metadata = {
  title:
    "Red Dirt Property Services LLC | Dirt Work, Cleanup & Hauling in Southwest Arkansas",
  description:
    "Licensed and insured Red Dirt Property Services LLC handles mini excavator dirt work, driveway grading and drainage help, property cleanup, junk removal, brush hogging, stump grinding, cleanouts, hauling, storm cleanup, light demolition, gutter cleaning, and exterior window cleaning around Amity, Glenwood, Hot Springs, Arkadelphia, Mount Ida, Kirby, and nearby Arkansas towns.",
  keywords: [
    "Red Dirt Property Services LLC",
    "dirt work Amity AR",
    "dirt work Glenwood AR",
    "mini excavator Glenwood AR",
    "mini excavator Amity AR",
    "driveway grading Glenwood AR",
    "culvert work Amity AR",
    "property cleanup Amity AR",
    "junk removal Glenwood AR",
    "brush hogging Hot Springs AR",
    "bush hogging Arkadelphia AR",
    "cleanouts Southwest Arkansas",
    "hauling near me",
    "storm cleanup Arkansas",
    "light demolition Arkansas",
    "stump grinding Arkansas",
    "gutter cleaning Glenwood AR",
    "gutter cleaning Hot Springs AR",
    "exterior window cleaning Glenwood AR",
    "exterior window cleaning Hot Springs AR",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Red Dirt Property Services LLC | Dirt Work, Cleanup & Hauling",
    description:
      "Licensed and insured local mini excavator dirt work, driveway help, property cleanup, junk removal, brush hogging, hauling, stump grinding, cleanouts, storm cleanup, and light demolition across Southwest Arkansas.",
    url: "/",
    images: ["/images/cover.png"],
  },
  twitter: {
    title:
      "Red Dirt Property Services LLC | Dirt Work, Cleanup & Hauling",
    description:
      "Licensed and insured local mini excavator dirt work, driveway help, property cleanup, junk removal, brush hogging, hauling, stump grinding, cleanouts, storm cleanup, and light demolition across Southwest Arkansas.",
    images: ["/images/cover.png"],
  },
};

export default function Home() {
  return (
    <main className="rd-light-home">
      <Header />
      <Hero />
      <div className="rd-home-light rd-home-white"><TrustStrip /></div>
      <div className="rd-home-light rd-home-paper"><GoogleReviews /></div>
      <div className="rd-home-light rd-home-white"><SeasonalServicesSection /></div>
      <div className="rd-home-light rd-home-paper"><ServicesSection /></div>
      <VideoProofSection />
      <div className="rd-home-light rd-home-white"><BeforeAfterSection /></div>
      <GalleryPreview />
      <div className="rd-home-light rd-home-paper"><HotSpringsProjectCard /></div>
      <div className="rd-home-light rd-home-white"><PricingNote /></div>
      <div className="rd-home-light rd-home-paper"><HowItWorks /></div>
      <div className="rd-home-light rd-home-white"><WhoWeHelp /></div>
      <div className="rd-home-light rd-home-paper"><ServiceArea /></div>
      <HotSpringsSeoSection compact />
      <div className="rd-home-light rd-home-white"><AboutSection /></div>
      <div className="rd-home-light rd-home-paper"><FAQSection /></div>
      <FinalCTA />
      <Footer />
    </main>
  );
}
