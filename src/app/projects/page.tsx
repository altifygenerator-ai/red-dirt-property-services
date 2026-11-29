import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HotSpringsProjectCard from "@/components/HotSpringsProjectCard";
import CompletedProjectCards from "@/components/CompletedProjectCards";
export const metadata:Metadata={title:"Completed Property Cleanup & Brush Hogging Projects",description:"Real Red Dirt jobs in Hot Springs, Bonnerdale and Southwest Arkansas. View completed junk removal, fallen tree cleanup and acreage mowing projects.",alternates:{canonical:"/projects"}};
export default function Projects(){return <main><Header/><section className="section pt-32"><div className="container"><p className="eyebrow mb-4">Our work</p><h1 className="text-5xl font-bold text-white md:text-7xl">Completed projects</h1><p className="mt-4 max-w-3xl text-lg text-white/75">See what Red Dirt has been working on around Southwest Arkansas. Real jobs, real locations and actual photos where available.</p></div></section><CompletedProjectCards/><HotSpringsProjectCard/><Footer/></main>;}
