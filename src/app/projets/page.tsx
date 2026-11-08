import type { Metadata } from "next";
import { Suspense } from "react";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { CtaBand, PageHeader } from "@/components/ui";
import { img } from "@/data/images";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Nos réalisations",
  description:
    "Écoles, hôpitaux, latrines, routes, immeubles et logements : découvrez les projets réalisés par notre bureau d'études.",
};

export default function ProjetsPage() {
  const sorted = [...projects].sort((a, b) => b.year - a.year);
  return (
    <>
      <PageHeader
        title="Nos réalisations"
        intro="Filtrez par secteur, type de client, province ou statut pour découvrir nos chantiers achevés et en cours."
        image={img.grue}
        crumbs={[{ label: "Réalisations" }]}
      />
      <section className="py-16">
        <div className="container-x">
          <Suspense>
            <ProjectsExplorer projects={sorted} />
          </Suspense>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
