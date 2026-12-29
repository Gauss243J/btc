import Link from "next/link";
import { Suspense } from "react";
import { HeroSlider } from "@/components/HeroSlider";
import { Icon } from "@/components/Icon";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { SafeImage } from "@/components/SafeImage";
import { StatsCounter } from "@/components/StatsCounter";
import { CtaBand, SectionHeading } from "@/components/ui";
import { img } from "@/data/images";
import { clients, mission, slides } from "@/data/company";
import { projects } from "@/data/projects";
import { sectors } from "@/data/sectors";
import { blockProducts } from "@/data/services";
import { site } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <HeroSlider slides={slides} />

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
            title="Bâtiment, travaux publics et hydraulique"
            intro="Nous accompagnons particuliers, entreprises, ONG et institutions publiques dans leurs projets de construction et d'aménagement."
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
              intro="Bâtiments, travaux publics et hydraulique : découvrez nos chantiers livrés et en cours."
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

      {/* Mission */}
      <section className="bg-brand-950 py-20 text-white">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            light
            eyebrow="Notre mission"
            title="Des solutions fiables, adaptées à vos besoins"
            intro="La sécurité, le respect des délais et la satisfaction des bénéficiaires occupent une place importante dans notre manière de travailler."
          />
          <ul className="space-y-4">
            {mission.map((m) => (
              <li key={m} className="flex gap-3 rounded-lg bg-white/5 p-4">
                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-accent-400" strokeWidth={3} />
                {m}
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
                {new Date().getFullYear() - site.founded}
              </div>
              <div className="text-sm font-semibold text-brand-900">ans d&apos;expérience</div>
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Pourquoi nous choisir"
              title="Un partenaire fiable pour vos ouvrages"
              intro="Une équipe d'ingénieurs, d'architectes et de techniciens, une logistique propre et notre production de matériaux au service de vos chantiers."
            />
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {[
                ["shield", "Qualité & normes", "Des résultats conformes, solides et durables."],
                ["clipboard", "Transparence", "Des relations fondées sur l'honnêteté et la confiance."],
                ["users", "Emploi local", "Emploi et développement des compétences locales."],
                ["clock", "Respect des délais", "Planification et suivi rigoureux des projets."],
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
              title="Blocs ciment, pavés & gravier"
              intro="Notre site de production de Goma fournit des matériaux fiables aux particuliers, aux entreprises et aux organisations."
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

      {/* Clients */}
      <section className="py-20">
        <div className="container-x">
          <SectionHeading center eyebrow="Nos clients" title="Qui accompagnons-nous ?" />
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {clients.map((c) => (
              <div
                key={c.label}
                className="flex h-32 flex-col items-center justify-center gap-3 rounded-lg border border-slate-200 bg-white p-3 text-center"
              >
                <Icon name={c.icon} className="h-8 w-8 text-brand-700" />
                <span className="text-sm font-semibold leading-tight text-brand-950">{c.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
