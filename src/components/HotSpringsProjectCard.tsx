import Image from "next/image";
import Link from "next/link";

export default function HotSpringsProjectCard() {
  return <section className="section bg-[#211915]">
    <div className="container grid gap-6 lg:grid-cols-2 lg:items-center">
      <div className="rd-project-duo grid grid-cols-2 gap-2">
        {[
          {file:"tree-limbs-property-site.webp",label:"Before cleanup",alt:"Large branch and debris pile on a Hot Springs property"},
          {file:"cleanup-residential-yard-finished.webp",label:"After cleanup",alt:"Hot Springs yard after debris was removed"},
        ].map(photo=><figure key={photo.file} className="rd-project-photo overflow-hidden rounded-xl border border-white/10 bg-[#171717]">
          <Image src={"/images/real-work/"+photo.file} alt={photo.alt} width={960} height={1280} sizes="(max-width: 1024px) 50vw, 25vw" className="aspect-[3/4] w-full object-cover"/>
          <figcaption className="p-3 text-sm text-white/80">{photo.label}</figcaption>
        </figure>)}
      </div>
      <div>
        <p className="eyebrow mb-3">Recent work · Hot Springs, Arkansas</p>
        <h2 className="text-4xl font-bold text-white md:text-5xl">Fallen tree and property debris cleanup</h2>
        <p className="mt-4 text-lg leading-8 text-white/75">Logs, brush piles, loose bricks and other debris needed hauled away. See the actual job photos and what our customer had to say.</p>
        <Link href="/projects/hot-springs-tree-and-debris-cleanup" className="btn btn-secondary mt-6">See the completed project</Link>
      </div>
    </div>
  </section>;
}
