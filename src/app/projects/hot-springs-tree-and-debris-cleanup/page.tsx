import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";
import { siteData } from "@/data/site";

const path = "/projects/hot-springs-tree-and-debris-cleanup";
const title = "Fallen Tree & Property Debris Cleanup in Hot Springs, AR";
const description = "See a real Red Dirt property cleanup in Hot Springs, Arkansas: fallen tree and log removal, brush piles, bricks and debris hauled away, with job photos and customer feedback.";
const photos = [
  {file:"tree-trunk-after-cutting.webp",label:"Before: fallen tree",alt:"Fallen tree trunk and broken standing trunk on a Hot Springs property"},
  {file:"tree-limbs-property-site.webp",label:"Before: brush pile",alt:"Large pile of fallen branches and woody debris before cleanup"},
  {file:"tree-cutting-trunk-site.webp",label:"During: tree work",alt:"Cut sections of fallen tree during property cleanup"},
  {file:"tree-cleanup-trailer-loaded.webp",label:"During: hauling",alt:"Red Dirt dump trailer loaded with yard and miscellaneous debris"},
  {file:"cleanup-residential-yard-finished.webp",label:"After: cleared yard",alt:"Residential yard after the debris pile was removed"},
  {file:"cleanup-yard-open-after.webp",label:"Cleanup progress",alt:"Opened ground and remaining natural leaf cover on the wooded property"},
];
export const metadata: Metadata = {
  title,
  description,
  alternates:{canonical:path},
  openGraph:{title,description,url:path,images:["/images/real-work/cleanup-residential-yard-finished.webp"]},
};
export default function HotSpringsCleanupProject(){
  return <main className="rd-light-page rd-project-light">
    <Header/>
    <section className="section pt-32">
      <div className="container">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/70"><Link href="/">Home</Link> / <Link href="/hot-springs-ar">Hot Springs</Link> / Completed project</nav>
        <p className="eyebrow mb-4">Completed project · Hot Springs, Arkansas</p>
        <h1 className="max-w-4xl text-5xl font-bold leading-tight text-white md:text-7xl">{title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-white/75">This residential property needed more than a simple yard cleanup. There was a fallen tree, cut logs, piles of limbs and brush, loose brick and miscellaneous debris scattered around the property. We took care of the cleanup and hauling to leave the area more open and usable.</p>
        <div className="mt-7 flex flex-wrap gap-3"><a href={`tel:${siteData.phoneHref}`} className="btn btn-primary">Call {siteData.phone}</a><a href={`sms:${siteData.phoneHref}`} className="btn btn-secondary">Text job photos</a><a href="#quote-form" className="btn btn-secondary">Request a quote</a></div>
      </div>
    </section>
    <section className="section bg-[#211915]">
      <div className="container">
        <p className="eyebrow mb-3">Actual job photos</p>
        <h2 className="text-4xl font-bold text-white md:text-5xl">From fallen trees to a cleaner property</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map(photo=><figure key={photo.file} className="overflow-hidden rounded-2xl border border-white/10 bg-[#171717]"><Image src={"/images/real-work/"+photo.file} alt={photo.alt} width={960} height={1280} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="h-auto w-full"/><figcaption className="p-4 text-white/80">{photo.label}</figcaption></figure>)}
        </div>
      </div>
    </section>
    <section className="section">
      <div className="container max-w-4xl">
        <p className="eyebrow mb-4">Customer feedback</p>
        <blockquote className="rounded-2xl border border-white/10 bg-white/[0.045] p-6 md:p-9"><p className="text-xl leading-8 text-white">“These guys did great work. Showed up when they said they would and completed the work for a fair price. I highly recommend them!”</p><footer className="mt-5 text-sm text-white/70">Richard · Hot Springs customer · Facebook comment</footer></blockquote>
        <h2 className="mt-10 text-3xl font-bold text-white">Need similar work done?</h2>
        <p className="mt-4 text-lg leading-8 text-white/75">We handle <Link href="/hot-springs-property-cleanup" className="underline">property cleanup</Link>, <Link href="/hot-springs-tree-removal" className="underline">tree and limb cleanup</Link> and <Link href="/hot-springs-junk-removal" className="underline">junk removal and hauling</Link> in Hot Springs and nearby communities. Send photos, the location and a description of what needs removed so we can price the work appropriately.</p>
      </div>
    </section>
    <section className="section bg-[#211915]"><div className="container max-w-3xl"><QuoteForm defaultService="Property cleanup" jobHint="Describe the fallen trees, brush, debris, access and approximate amount."/></div></section>
    <Footer/>
  </main>;
}
