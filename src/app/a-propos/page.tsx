import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { SafeImage } from "@/components/SafeImage";
import { StatsCounter } from "@/components/StatsCounter";
import { CtaBand, PageHeader, SectionHeading } from "@/components/ui";
import { img } from "@/data/images";
import { partners } from "@/data/services";
import { branchCities, site } from "@/data/site";

export const metadata: Metadata = {
  title: "À propos",
  description: `Présentation de ${site.name} : mission, vision, valeurs et équipe.`,
};

// ⚠️ Remplacez par la vraie équipe.
const team = [
  { name: "Nom Prénom", role: "Directeur général – Ingénieur civil" },
  { name: "Nom Prénom", role: "Directeur technique" },
  { name: "Nom Prénom", role: "Architecte principal" },
  { name: "Nom Prénom", role: "Responsable administratif & financier" },
];

export default function AboutPage() {
  const groups = ["Gouvernement", "ONG / Agence internationale", "Privé"] as const;
  return (
    <>
      <PageHeader
        title={`À propos de ${site.name}`}
        intro={site.slogan}
        image={img.chantier}
        crumbs={[{ label: "À propos" }]}
      />

      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow="Qui sommes-nous" title={site.fullName} />
            <div className="mt-6 space-y-4 leading-relaxed text-slate-600">
              <p>
                Fondé en {site.founded}, {site.name} est un bureau d&apos;études et une entreprise de
                construction dont le siège est à {site.city} (Nord-Kivu). Avec nos succursales de{" "}
                {branchCities()}, nous intervenons dans toute la RDC pour la conception, la
                construction et la réhabilitation d&apos;infrastructures.
              </p>
              <p>
                Nos clients : les ministères et gouvernements provinciaux, les agences des Nations unies,
                les ONG nationales et internationales, les entreprises et les particuliers.
              </p>
              <p>
                Notre équipe pluridisciplinaire d&apos;ingénieurs, d&apos;architectes, de techniciens et
                d&apos;ouvriers qualifiés garantit la qualité de chaque ouvrage.
              </p>
            </div>
          </div>
          <SafeImage src={img.ouvriers} alt="Équipe sur chantier" className="aspect-[4/3] w-full rounded-lg" />
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {[
            ["compass", "Mission", "Concevoir et réaliser des infrastructures durables qui améliorent les conditions de vie des populations."],
            ["building", "Vision", "Devenir une référence nationale de la construction, reconnue pour sa qualité et son intégrité."],
            ["shield", "Valeurs", "Intégrité, qualité, sécurité, respect des délais, engagement communautaire."],
          ].map(([icon, title, text]) => (
            <div key={title} className="rounded-lg border-t-4 border-accent-400 bg-white p-8 shadow-sm">
              <Icon name={icon as "shield"} className="h-10 w-10 text-brand-700" />
              <h2 className="mt-4 text-xl font-bold">{title}</h2>
              <p className="mt-2 text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200">
        <div className="container-x">
          <StatsCounter stats={site.stats} />
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <SectionHeading center eyebrow="Notre équipe" title="La direction" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <div key={i} className="rounded-lg border border-slate-200 p-6 text-center">
                <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-brand-50 text-brand-700">
                  <Icon name="users" className="h-10 w-10" />
                </div>
                <h3 className="mt-4 font-bold">{m.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container-x">
          <SectionHeading center eyebrow="Références" title="Ils nous ont fait confiance" />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {groups.map((g) => (
              <div key={g} className="rounded-lg bg-white p-6">
                <h3 className="border-b border-slate-100 pb-3 font-bold text-brand-800">{g}</h3>
                <ul className="mt-4 space-y-2 text-sm">
                  {partners
                    .filter((p) => p.type === g)
                    .map((p) => (
                      <li key={p.name} className="flex items-center gap-2">
                        <Icon name="check" className="h-4 w-4 text-emerald-500" strokeWidth={3} />
                        {p.name}
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
