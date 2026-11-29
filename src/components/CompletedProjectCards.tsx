import Image from "next/image";
import Link from "next/link";
import { completedProjects } from "@/data/completedProjects";
export default function CompletedProjectCards({ slugs }: { slugs?: string[] } = {}) {
 const items=completedProjects.filter(p=>!slugs||slugs.includes(p.slug));
 if(!items.length)return null;
 return <section className="section"><div className="container">
  <p className="eyebrow mb-3">Real local work</p><h2 className="text-4xl font-bold text-white md:text-5xl">Completed projects</h2>
  <div className="mt-6 grid gap-5 md:grid-cols-2">{items.map(p=><article key={p.slug} className="overflow-hidden rounded-2xl border border-white/10 bg-[#211915]">
   {p.photos.length>0?<div className="grid grid-cols-2 gap-1">{[p.photos[0],p.photos.find(x=>x.label.startsWith("After"))||p.photos[0]].map((photo,i)=><figure key={photo.src+i}><Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 768px) 50vw, 25vw" className="aspect-[4/3] w-full object-cover"/><figcaption className="px-3 py-2 text-sm text-white/75">{photo.label}</figcaption></figure>)}</div>:<div className="px-6 pt-6"><p className="text-5xl font-bold text-[#d8c2a5]">18 acres</p></div>}
   <div className="p-6"><p className="eyebrow mb-2">{p.town}, Arkansas</p><h3 className="text-3xl font-bold text-white">{p.title}</h3><p className="mt-3 leading-7 text-white/75">{p.summary}</p><Link href={"/projects/"+p.slug} className="btn btn-secondary mt-5">View project</Link></div>
  </article>)}</div><Link href="/projects" className="mt-6 inline-block text-[#d8c2a5] underline">All completed projects</Link>
 </div></section>;
}
