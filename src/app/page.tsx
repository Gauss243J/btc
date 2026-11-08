import Link from "next/link";
import { Suspense } from "react";
import { HeroSlider } from "@/components/HeroSlider";
import { Icon } from "@/components/Icon";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { SafeImage } from "@/components/SafeImage";
import { StatsCounter } from "@/components/StatsCounter";
import { CtaBand, SectionHeading } from "@/components/ui";
import { img } from "@/data/images";
import { projects } from "@/data/projects";
import { sectors } from "@/data/sectors";
import { blockProducts, partners } from "@/data/services";
import { site } from "@/data/site";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured).slice(0, 4);
  const total = projects.length;
  const bySector = sectors.map((s) => {
    const count = projects.filter((p) => p.sector === s.id).length;
    return { ...s, count, pct: Math.round((count / total) * 100) };
  });

  return (
    <>
      <HeroSlider slides={featured} />

      {/* Chiffres clés */}
      <section className="relative z-10 -mt-px border-b border-slate-200 bg-white">
        <div className="container-x">
          <StatsCounter stats={site.stats} />
        </div>
      </section>

      {/* Domaines d'intervention */}
      <section className="bg-slate-50 py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Nos domaines d'intervention"
            title="De l'étude à la remise des clés"
            intro="Nous concevons et construisons des infrastructures utiles aux communautés, aux côtés de l'État, des ONG et des investisseurs privés."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((s) => (
              <Link
                key={s.id}
                href={`/projets/?secteur=${s.id}`}
                className="group relative overflow-hidden rounded-lg border border-slate-200 bg-white p-7 transition hover:border-brand-200 hover:shadow-lg"
              >
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-accent-400 transition group-hover:scale-x-100" />
                <span className="grid h-14 w-14 place-items-center rounded-lg bg-brand-50 text-brand-700 transition group-hover:bg-brand-800 group-hover:text-accent-400">
                  <Icon name={s.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-5 text-xl font-bold">{s.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                  Voir les réalisations <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Réalisations */}
      <section className="py-20">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Portefeuille"
              title="Nos réalisations récentes"
              intro="Écoles, hôpitaux, latrines, routes, logements : découvrez les chantiers livrés et en cours."
            />
            <Link href="/projets/" className="btn btn-secondary shrink-0">
              Tous les projets <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10">
            <Suspense>
              <ProjectsExplorer projects={projects} showFilters={false} limit={6} />
            </Suspense>
          </div>
        </div>
      </section>

      {/* Répartition sectorielle */}
      <section className="bg-brand-950 py-20 text-white">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              light
              eyebrow="Répartition sectorielle"
              title="Un savoir-faire multisectoriel"
              intro={`${site.stats[0].value}+ projets réalisés dans ${site.stats[1].value} provinces pour le compte de ministères, de gouvernements provinciaux, d'agences des Nations unies, d'ONG et de clients privés.`}
            />
            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              {(["Gouvernement", "ONG / Agence internationale", "Privé"] as const).map((t) => (
                <div key={t} className="rounded-lg bg-white/5 p-4">
                  <div className="font-display text-3xl font-extrabold text-accent-400">
                    {projects.filter((p) => p.clientType === t).length}
                  </div>
                  <div className="mt-1 text-xs text-brand-200">{t}</div>
                </div>
              ))}
            </div>
          </div>
          <ul className="space-y-5">
            {bySector.map((s) => (
              <li key={s.id}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 font-semibold">
                    <Icon name={s.icon} className="h-4 w-4 text-accent-400" /> {s.label}
                  </span>
                  <span className="text-brand-200">
                    {s.count} projet(s) · {s.pct} %
                  </span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-accent-400" style={{ width: `${s.pct}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pourquoi nous */}
      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <SafeImage src={img.ingenieur} alt="Ingénieurs sur un chantier" className="aspect-[4/3] w-full rounded-lg" />
            <div className="absolute -bottom-6 -right-2 rounded-lg bg-accent-400 p-6 shadow-xl sm:-right-6">
              <div className="font-display text-4xl font-extrabold text-brand-950">
                {new Date().getFullYear() - site.founded}+
              </div>
              <div className="text-sm font-semibold text-brand-900">ans d&apos;expérience</div>
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Pourquoi nous choisir"
              title="Un partenaire fiable pour vos ouvrages"
              intro="Notre bureau d'études intégré et nos équipes de chantier garantissent la qualité, la transparence et le respect des délais."
            />
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {[
                ["shield", "Qualité & normes", "Contrôle qualité à chaque étape, matériaux testés."],
                ["clipboard", "Transparence", "Rapports d'avancement réguliers pour les bailleurs."],
                ["users", "Main-d'œuvre locale", "Recrutement et formation dans les communautés."],
                ["clock", "Respect des délais", "Planification rigoureuse et logistique maîtrisée."],
              ].map(([icon, title, text]) => (
                <li key={title} className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-brand-50 text-brand-700">
                    <Icon name={icon as "shield"} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link href="/a-propos/" className="btn btn-secondary mt-8">
              En savoir plus sur nous
            </Link>
          </div>
        </div>
      </section>

      {/* Vente de blocs */}
      <section className="bg-slate-50 py-20">
        <div className="container-x grid gap-10 lg:grid-cols-5 lg:items-center">
          <div className="lg:col-span-2">
            <SectionHeading
              eyebrow="Vente de matériaux"
              title="Blocs ciment & pavés de qualité"
              intro="Notre unité de production fabrique des blocs vibrés et des pavés autobloquants, disponibles pour particuliers et entreprises, avec livraison sur chantier."
            />
            <Link href="/vente-de-blocs/" className="btn btn-primary mt-8">
              Voir les produits <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-3">
            {blockProducts.map((b) => (
              <div key={b.name} className="rounded-lg border border-slate-200 bg-white p-5">
                <Icon name="brick" className="h-8 w-8 text-accent-500" />
                <h3 className="mt-3 text-sm font-bold">{b.name}</h3>
                <p className="mt-1 text-xs text-slate-500">{b.dimensions}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partenaires */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading center eyebrow="Ils nous font confiance" title="Nos partenaires & clients" />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {partners.map((p) => (
              <div
                key={p.name}
                className="flex h-28 flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-3 text-center grayscale transition hover:border-brand-200 hover:shadow-md hover:grayscale-0"
              >
                <span className="font-display text-xl font-extrabold text-brand-800">{p.initials}</span>
                <span className="mt-1 text-[11px] leading-tight text-slate-500">{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
