"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Project } from "@/lib/types";
import { sectorById } from "@/data/sectors";
import { Icon } from "./Icon";
import { SafeImage } from "./SafeImage";

export function HeroSlider({ slides }: { slides: Project[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, [paused, slides.length]);

  const current = slides[index];

  return (
    <section
      className="relative isolate overflow-hidden bg-brand-950"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carrousel"
    >
      {/* Image de fond */}
      <div key={current.slug} className="animate-fade-in absolute inset-0 -z-10">
        <SafeImage src={current.cover} alt="" className="h-full w-full" priority />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950/95 via-brand-950/80 to-brand-950/30" />

      <div className="container-x flex min-h-[560px] flex-col justify-center py-20 lg:min-h-[640px]">
        <div key={`txt-${current.slug}`} className="animate-fade-in max-w-2xl">
          <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider">
            <span className="rounded bg-accent-400 px-2.5 py-1 text-brand-950">
              {sectorById(current.sector).label}
            </span>
            <span className="flex items-center gap-1.5 text-brand-200">
              <Icon name="pin" className="h-4 w-4" /> {current.location}, {current.province}
            </span>
            <span className="text-brand-200">· {current.year}</span>
          </div>
          <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
            {current.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-brand-100">{current.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/projets/${current.slug}/`} className="btn btn-primary">
              Voir le projet <Icon name="arrow" className="h-4 w-4" />
            </Link>
            <Link href="/projets/" className="btn btn-outline-light">
              Toutes nos réalisations
            </Link>
          </div>
        </div>
      </div>

      {/* Miniatures / indicateurs */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="container-x grid grid-cols-2 gap-px md:grid-cols-4">
          {slides.map((s, i) => (
            <button
              key={s.slug}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Afficher : ${s.title}`}
              aria-current={i === index}
              className={`group hidden border-t-4 px-4 py-4 text-left text-xs transition-colors md:block ${
                i === index
                  ? "border-accent-400 bg-brand-950/80 text-white"
                  : "border-white/20 bg-brand-950/40 text-brand-200 hover:bg-brand-950/70"
              }`}
            >
              <span className="block font-semibold uppercase tracking-wider text-accent-400">
                {sectorById(s.sector).short}
              </span>
              <span className="mt-1 line-clamp-1">{s.title}</span>
            </button>
          ))}
        </div>
        <div className="flex justify-center gap-2 pb-6 md:hidden">
          {slides.map((s, i) => (
            <button
              key={s.slug}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Diapositive ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-8 bg-accent-400" : "w-2 bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
