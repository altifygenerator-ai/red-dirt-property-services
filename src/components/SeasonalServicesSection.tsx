import Link from "next/link";
import { seasonalServices } from "@/data/seasonalServices";
export default function SeasonalServicesSection() {
  return <section id="seasonal-services" className="section bg-[#211915] scroll-mt-24"><div className="container">
    <p className="eyebrow mb-4">Seasonal &amp; scheduled work</p>
    <h2 className="text-4xl font-bold text-white md:text-5xl">Keep your place in shape all year.</h2>
    <p className="mt-4 max-w-3xl text-lg leading-8 text-white/70">Leaves piling up, a washed-out drive or a cabin that needs checking on? We can quote smaller maintenance jobs as well as the big cleanups.</p>
    <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {seasonalServices.map(service => <Link key={service.slug} href={"/services/"+service.slug} className="rounded-2xl border border-white/10 bg-white/[0.045] p-5 transition hover:border-[#d8c2a5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d8c2a5]">
        <p className="text-xs font-bold uppercase tracking-wide text-[#e1b48c]">{service.season}</p><h3 className="mt-2 text-2xl font-bold text-white">{service.title}</h3><p className="mt-3 leading-7 text-white/70">{service.summary}</p><span className="mt-4 inline-block font-bold text-[#e1b48c]">Service details &amp; quote</span>
      </Link>)}
    </div><Link href="/#quote-form" className="btn btn-primary mt-8">Get a Free Quote</Link>
  </div></section>;
}
