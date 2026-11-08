"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation, site } from "@/data/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <header className="sticky top-0 z-50">
      {/* Barre supérieure */}
      <div className="hidden bg-brand-950 text-xs text-brand-100 md:block">
        <div className="container-x flex h-10 items-center justify-between">
          <div className="flex items-center gap-6">
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-white">
              <Icon name="phone" className="h-3.5 w-3.5" /> {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:text-white">
              <Icon name="mail" className="h-3.5 w-3.5" /> {site.email}
            </a>
            <span className="hidden items-center gap-2 lg:flex">
              <Icon name="clock" className="h-3.5 w-3.5" /> {site.hours}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a href={site.socials.facebook} aria-label="Facebook" className="hover:text-white">
              <Icon name="facebook" className="h-4 w-4" />
            </a>
            <a href={site.socials.linkedin} aria-label="LinkedIn" className="hover:text-white">
              <Icon name="linkedin" className="h-4 w-4" />
            </a>
            <a href={site.socials.youtube} aria-label="YouTube" className="hover:text-white">
              <Icon name="youtube" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Navigation principale */}
      <div
        className={`border-b border-slate-200 bg-white/95 backdrop-blur transition-shadow ${
          scrolled ? "shadow-md" : ""
        }`}
      >
        <div className="container-x flex h-20 items-center justify-between gap-6">
          <Logo />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive(item.href)
                    ? "text-brand-700 after:absolute after:inset-x-3 after:-bottom-[22px] after:h-[3px] after:bg-accent-400"
                    : "text-slate-700 hover:text-brand-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link href="/contact/" className="btn btn-primary">
              Demander un devis
            </Link>
          </div>

          <button
            type="button"
            className="rounded-md p-2 text-brand-950 lg:hidden"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "close" : "menu"} className="h-7 w-7" />
          </button>
        </div>

        {/* Menu mobile */}
        {open && (
          <nav className="border-t border-slate-200 bg-white lg:hidden" aria-label="Navigation mobile">
            <div className="container-x flex flex-col py-3">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`border-l-4 px-4 py-3 font-semibold ${
                    isActive(item.href)
                      ? "border-accent-400 bg-brand-50 text-brand-700"
                      : "border-transparent text-slate-700"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/contact/" className="btn btn-primary mt-3">
                Demander un devis
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
