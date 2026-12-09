import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";
import { completedProjects } from "@/data/completedProjects";
import { siteData } from "@/data/site";

type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return completedProjects.map(p=>({slug:p.slug}));}
export const dynamicParams=false;
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {slug}=await params;const p=completedProjects.find(x=>x.slug===slug);if(!p)return {};
 const path="/projects/"+p.slug;
 return {title:p.title,description:p.summary,alternates:{canonical:path},openGraph:{title:p.title,description:p.summary,url:path,...(p.photos[0]?{images:[p.photos[0].src]}:{})}};
}
export default async function Project({params}:Props){
 const {slug}=await params;const p=completedProjects.find(x=>x.slug===slug);if(!p)notFound();
 return <main><Header/><section className="section pt-32"><div className="container">
 <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/70"><Link href="/">Home</Link> / <Link href="/projects">Completed projects</Link> / {p.town}</nav>
 <p className="eyebrow mb-4">Completed project · {p.town}, Arkansas</p><h1 className="max-w-4xl text-5xl font-bold leading-tight text-white md:text-7xl">{p.title}</h1><p className="mt-6 max-w-3xl text-lg leading-8 text-white/75">{p.summary}</p>
 <div className="mt-7 flex flex-wrap gap-3"><a href={`tel:${siteData.phoneHref}`} className="btn btn-primary">Call {siteData.phone}</a><a href={`sms:${siteData.phoneHref}`} className="btn btn-secondary">Text job photos</a><a href="#quote-form" className="btn btn-secondary">Request a quote</a></div></div></section>
 {p.photos.length>0?<section className="section bg-[#211915]"><div className="container"><p className="eyebrow mb-3">Actual job photos</p><h2 className="text-4xl font-bold text-white">Before and after cleanup</h2><div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{p.photos.map(photo=><figure key={photo.src} className="overflow-hidden rounded-2xl border border-white/10 bg-[#171717]"><Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="h-auto w-full"/><figcaption className="p-4 text-white/80">{photo.label}</figcaption></figure>)}</div></div></section>:null}
 <section className="section"><div className="container max-w-4xl"><h2 className="text-4xl font-bold text-white">About the job</h2>{p.details.map(t=><p key={t} className="mt-4 text-lg leading-8 text-white/75">{t}</p>)}<h2 className="mt-10 text-3xl font-bold text-white">Need similar work?</h2><div className="mt-5 flex flex-wrap gap-3">{p.links.map(l=><Link key={l.href} href={l.href} className="btn btn-secondary">{l.label}</Link>)}</div></div></section>
 <section className="section bg-[#211915]"><div className="container max-w-3xl"><QuoteForm defaultService={p.service} jobHint={p.hint}/></div></section><Footer/></main>;
}
