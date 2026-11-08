import Link from "next/link";
import { Icon } from "./Icon";
import { SafeImage } from "./SafeImage";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
  light = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p
        className={`mb-3 flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-accent-500 ${
          center ? "justify-center" : ""
        }`}
      >
        <span className="h-[3px] w-8 bg-accent-400" />
        {eyebrow}
      </p>
      <h2 className={`text-3xl font-extrabold sm:text-4xl ${light ? "text-white" : ""}`}>{title}</h2>
      {intro && (
        <p className={`mt-4 text-lg leading-relaxed ${light ? "text-brand-100" : "text-slate-600"}`}>
          {intro}
        </p>
      )}
    </div>
  );
}

export function PageHeader({
  title,
  intro,
  image,
  crumbs = [],
}: {
  title: string;
  intro?: string;
  image: string;
  crumbs?: { href?: string; label: string }[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-950">
      <SafeImage src={image} alt="" className="absolute inset-0 -z-10 h-full w-full opacity-30" priority />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950 via-brand-950/90 to-brand-900/60" />
      <div className="container-x py-16 sm:py-20">
        <nav aria-label="Fil d'Ariane" className="mb-4 flex flex-wrap items-center gap-2 text-sm text-brand-200">
          <Link href="/" className="hover:text-white">Accueil</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-2">
              <span>/</span>
              {c.href ? (
                <Link href={c.href} className="hover:text-white">{c.label}</Link>
              ) : (
                <span className="text-accent-400">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="max-w-4xl text-3xl font-extrabold text-white sm:text-5xl">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg text-brand-100">{intro}</p>}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="bg-accent-400">
      <div className="container-x flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-extrabold sm:text-3xl">Vous avez un projet de construction ?</h2>
          <p className="mt-2 text-brand-900">
            État, ONG, entreprise ou particulier : parlons-en. Étude et devis gratuits.
          </p>
        </div>
        <Link href="/contact/" className="btn btn-secondary shrink-0">
          Demander un devis <Icon name="arrow" className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
