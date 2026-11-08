import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { CtaBand, PageHeader, SectionHeading } from "@/components/ui";
import { img } from "@/data/images";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Nos services",
  description:
    "Études techniques, construction, réhabilitation, contrôle de travaux, travaux publics, WASH et vente de blocs ciment.",
};

const steps = [
  ["Écoute & diagnostic", "Visite du site, analyse des besoins et des contraintes du maître d'ouvrage."],
  ["Études & devis", "Plans, études techniques et devis détaillé (DQE) transparents."],
  ["Exécution", "Mobilisation des équipes, approvisionnement et réalisation des travaux."],
  ["Suivi & contrôle", "Rapports d'avancement, contrôle qualité et sécurité sur chantier."],
  ["Réception", "Réception provisoire puis définitive, garantie et accompagnement."],
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Nos services"
        intro="Une offre complète, de la conception à la livraison, pour des ouvrages durables."
        image={img.plans}
        crumbs={[{ label: "Services" }]}
      />

      <section className="py-20">
        <div className="container-x grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article key={s.title} className="rounded-lg border border-slate-200 bg-white p-8 transition hover:shadow-lg">
              <span className="grid h-14 w-14 place-items-center rounded-lg bg-brand-800 text-accent-400">
                <Icon name={s.icon} className="h-7 w-7" />
              </span>
              <h2 className="mt-5 text-xl font-bold">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.description}</p>
              <ul className="mt-5 space-y-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-slate-700">
                    <Icon name="check" className="h-4 w-4 text-emerald-500" strokeWidth={3} /> {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-brand-950 py-20">
        <div className="container-x">
          <SectionHeading light center eyebrow="Notre méthode" title="Comment nous travaillons" />
          <ol className="mt-14 grid gap-8 md:grid-cols-5">
            {steps.map(([title, text], i) => (
              <li key={title} className="relative text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent-400 font-display text-xl font-extrabold text-brand-950">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm text-brand-200">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
