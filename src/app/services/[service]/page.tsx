import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceLandingPage from "@/components/ServiceLandingPage";
import { coreAreaServed, type ServicePageData } from "@/data/seoPages";
import { seasonalServices } from "@/data/seasonalServices";
type Props = { params: Promise<{ service: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return seasonalServices.map(({slug}) => ({ service: slug })); }
async function getService({params}: Props) {
  const { service } = await params;
  const item = seasonalServices.find(s => s.slug === service);
  if (!item) notFound();
  return item;
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const item = await getService(props);
  const description = item.summary + " Free estimates in Amity, Glenwood, Hot Springs, Mount Ida and nearby Arkansas communities.";
  return {title: item.title + " in Southwest Arkansas", description, alternates: {canonical: "/services/" + item.slug}, openGraph: {title:item.title + " | Red Dirt",description,url:"/services/"+item.slug,images:[item.image]}, twitter:{title:item.title+" | Red Dirt",description,images:[item.image]}};
}
export default async function SeasonalServicePage(props: Props) {
  const item = await getService(props);
  const page: ServicePageData = {
    slug:"services/"+item.slug,title:item.title,description:item.summary,ogTitle:item.title,ogDescription:item.summary,heroImage:item.image,heroAlt:"Red Dirt property work in Arkansas",eyebrow:"Local property work • "+item.season,h1:item.title,intro:item.intro,primaryCta:"Call or Text Photos",secondaryCta:"Request a Free Quote",
    overviewEyebrow:"What we can help with",overviewTitle:item.summary,overviewText:[item.intro],cards:item.cards,
    detailImage:item.image,detailAlt:"Red Dirt equipment and property work",detailEyebrow:"Getting an estimate",detailTitle:"A few photos and the location help us price it right.",detailText:[item.quoteHint,"We confirm scope, access, equipment needs, travel, materials and disposal before scheduling."],
    areaTitle:"Serving Amity, Glenwood, Hot Springs and nearby Arkansas communities.",areaText:"We also quote suitable work around Mount Ida, Kirby, Arkadelphia, Lake Hamilton and nearby rural areas. Travel and access affect the estimate.",
    schemaName:item.title,schemaDescription:item.summary,serviceType:[item.title],areaServed:[...coreAreaServed,"Lake Hamilton AR","Hot Springs Village AR"],
    related:[{label:"Related property services",href:item.parentHref,text:"Explore our related property services."},...seasonalServices.filter(s=>s.slug!==item.slug).map(s=>({label:s.title,href:"/services/"+s.slug,text:s.summary}))]
  };
  return <ServiceLandingPage page={page} quoteService={item.quoteService} quoteHint={item.quoteHint} />;
}
