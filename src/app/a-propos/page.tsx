import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { SafeImage } from "@/components/SafeImage";
import { StatsCounter } from "@/components/StatsCounter";
import { CtaBand, PageHeader, SectionHeading } from "@/components/ui";
import { img } from "@/data/images";
import { clients, mission, organisation, values, vision } from "@/data/company";
import { branchCities, site } from "@/data/site";

export const metadata: Metadata = {
  title: "À propos",
  description: `Présentation de ${site.name} : mission, vision, valeurs et organisation.`,
};

export default function AboutPage() {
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
                Créée en {site.founded}, {site.name} est une entreprise congolaise qui intervient dans le
                Bâtiment et les Travaux Publics (BTP), l&apos;hydraulique et la production de matériaux de
                construction. Son siège est à {site.city}, dans la province du Nord-Kivu, avec des
                succursales à {branchCities()}.
              </p>
              <p>
                Nous accompagnons les particuliers, les entreprises privées, les organisations non
                gouvernementales, les institutions publiques et les partenaires au développement dans
                leurs projets de construction et d&apos;aménagement.
              </p>
              <p>
                Notre équipe d&apos;ingénieurs, d&apos;architectes, de techniciens et de personnel
                administratif s&apos;efforce de fournir des services de qualité, durables et adaptés aux
                besoins de chaque client.
              </p>
            </div>
          </div>
          <SafeImage src={img.ouvriers} alt="Équipe sur chantier" className="aspect-[4/3] w-full rounded-lg" />
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border-t-4 border-accent-400 bg-white p-8 shadow-sm">
            <Icon name="building" className="h-10 w-10 text-brand-700" />
            <h2 className="mt-4 text-xl font-bold">Notre vision</h2>
            <div className="mt-3 space-y-3 text-slate-600">
              {vision.map((v) => (
                <p key={v}>{v}</p>
              ))}
            </div>
          </div>
          <div className="rounded-lg border-t-4 border-accent-400 bg-white p-8 shadow-sm">
            <Icon name="compass" className="h-10 w-10 text-brand-700" />
            <h2 className="mt-4 text-xl font-bold">Notre mission</h2>
            <ul className="mt-3 space-y-2 text-slate-600">
              {mission.map((m) => (
                <li key={m} className="flex gap-2">
                  <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-emerald-500" strokeWidth={3} />
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <SectionHeading center eyebrow="Nos valeurs" title="Ce qui guide notre travail" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="rounded-lg border border-slate-200 p-6">
                <Icon name={v.icon} className="h-8 w-8 text-accent-500" />
                <h3 className="mt-4 font-bold">{v.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200">
        <div className="container-x">
          <StatsCounter stats={site.stats} />
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <SectionHeading center eyebrow="Organisation" title="Une structure claire" />
          <p className="mt-4 text-center text-slate-600">
            {site.manager.role} : <strong className="text-brand-950">{site.manager.name}</strong>
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {organisation.map((o) => (
              <div key={o.title} className="rounded-lg border border-slate-200 p-6">
                <h3 className="font-bold">{o.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{o.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <div className="rounded-lg bg-white p-8 shadow-sm">
            <h2 className="text-xl font-bold">Nos clients</h2>
            <ul className="mt-4 space-y-3">
              {clients.map((c) => (
                <li key={c.label} className="flex items-center gap-3">
                  <Icon name={c.icon} className="h-5 w-5 text-brand-700" />
                  {c.label}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg bg-white p-8 shadow-sm">
            <h2 className="text-xl font-bold">Informations administratives</h2>
            <dl className="mt-4 divide-y divide-slate-100 text-sm">
              {site.legal.map((l) => (
                <div key={l.label} className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-500">{l.label}</dt>
                  <dd className="text-right font-semibold text-slate-800">{l.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
