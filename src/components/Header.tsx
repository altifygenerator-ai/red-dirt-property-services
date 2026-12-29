"use client";

import Image from "next/image";
import Link from "next/link";
import { areaNavLinks, serviceNavLinks, siteData } from "@/data/site";

export default function Header() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#171717]/86 backdrop-blur-xl">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3" aria-label="Red Dirt Property Services LLC home">
          <Image
            src="/images/logo2.png"
            alt="Red Dirt Property Services LLC logo"
            width={85}
            height={85}
            className="h-14 w-auto"
            priority
          />
          <span className="rd-header-brand" aria-hidden="true"><strong>RED DIRT</strong><span>PROPERTY SERVICES LLC</span></span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-bold text-white/78 lg:flex">
          <div className="group relative">
            <Link
              href="/#services"
              className="flex items-center gap-1 py-7 transition hover:text-white"
            >
              Services
              <span className="text-xs text-[#d8c2a5] transition group-hover:rotate-180">
                ▾
              </span>
            </Link>

            <div className="invisible absolute left-1/2 top-full w-[580px] -translate-x-1/2 translate-y-3 rounded-2xl border border-white/10 bg-[#171717]/96 p-3 opacity-0 shadow-2xl backdrop-blur-xl transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="grid grid-cols-2 gap-1">
                {serviceNavLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-xl px-4 py-3 transition hover:bg-white/[0.06]"
                  >
                    <span className="block text-sm font-black uppercase tracking-wide text-white">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-xs font-medium leading-5 text-white/52">
                      {item.description}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="group relative">
            <Link
              href="/#area"
              className="flex items-center gap-1 py-7 transition hover:text-white"
            >
              Areas
              <span className="text-xs text-[#d8c2a5] transition group-hover:rotate-180">
                ▾
              </span>
            </Link>

            <div className="invisible absolute left-1/2 top-full w-[820px] -translate-x-1/2 translate-y-3 rounded-2xl border border-white/10 bg-[#171717]/96 p-3 opacity-0 shadow-2xl backdrop-blur-xl transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="grid grid-cols-3 gap-1">
                {areaNavLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-xl px-4 py-3 transition hover:bg-white/[0.06]"
                  >
                    <span className="block text-sm font-black uppercase tracking-wide text-white">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-xs font-medium leading-5 text-white/52">
                      {item.description}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link href="/#quote" className="transition hover:text-white">
            Pricing
          </Link>

          <Link href="/#about" className="transition hover:text-white">
            About
          </Link>
        </nav>

        <div className="rd-header-actions">
          <details className="rd-mobile-nav lg:hidden" onKeyDown={(event) => { if (event.key === "Escape" && event.currentTarget.open) { event.currentTarget.open = false; event.currentTarget.querySelector("summary")?.focus(); } }}>
            <summary aria-label="Open navigation menu">Menu</summary>
            <nav className="rd-mobile-nav-panel" aria-label="Mobile navigation" onClick={(event) => { if ((event.target as Element).closest("a")) event.currentTarget.closest("details")?.removeAttribute("open"); }}>
              <Link href="/#services">Services</Link>
              <Link href="/#area">Service Areas</Link>
              <Link href="/#gallery">Recent Work</Link>
              <Link href="/#quote">Pricing</Link>
              <Link href="/#about">About</Link>
              <Link href="/#quote-form">Get a Free Quote</Link>
              <a href={`sms:${siteData.phoneHref}`}>Text Job Photos</a>
            </nav>
          </details>
          <Link href={`tel:${siteData.phoneHref}`} className="btn btn-primary rd-header-call">Call Us</Link>
        </div>
      </div>
    </header>
  );
}
