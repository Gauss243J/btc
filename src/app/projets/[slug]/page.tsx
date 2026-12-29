import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { ExampleBadge, ProgressBar, ProjectCard, StatusBadge } from "@/components/ProjectCard";
import { SafeImage } from "@/components/SafeImage";
import { CtaBand, PageHeader } from "@/components/ui";
import { getProject, projects } from "@/data/projects";
import { sectorById } from "@/data/sectors";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const sector = sectorById(project.sector);
  const related = projects
    .filter((p) => p.slug !== project.slug && p.sector === project.sector)
    .concat(projects.filter((p) => p.slug !== project.slug && p.sector !== project.sector))
    .slice(0, 3);

  const facts: [string, string | undefined][] = [
    ["Maître d'ouvrage", project.client],
    ["Type de client", project.clientType],
    ["Financement", project.funder],
    ["Localisation", `${project.location}, ${project.province}`],
    ["Année", String(project.year)],
    ["Durée", project.duration],
    ["Montant", project.budget],
  ];

  return (
    <>
      <PageHeader
        title={project.title}
        image={project.cover}
        crumbs={[{ href: "/projets/", label: "Réalisations" }, { label: sector.label }]}
      />

      <section className="py-16">
        <div className="container-x grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SafeImage src={project.cover} alt={project.title} className="aspect-[16/9] w-full rounded-lg" priority />

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-1.5 rounded bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-800">
                <Icon name={sector.icon} className="h-4 w-4" /> {sector.label}
              </span>
              <StatusBadge status={project.status} />
              {project.example && <ExampleBadge />}
            </div>
            {project.example && (
              <p className="mt-4 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                Fiche fictive, présentée à titre d&apos;exemple : elle ne correspond pas à une
                réalisation de {site.name}.
              </p>
            )}

            <p className="mt-6 text-xl leading-relaxed text-slate-700">{project.summary}</p>
            <div className="mt-6 space-y-4 leading-relaxed text-slate-600">
              {project.description.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {project.keyFigures && (
              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {project.keyFigures.map((k) => (
                  <div key={k.label} className="rounded-lg border-t-4 border-accent-400 bg-slate-50 p-5 text-center">
                    <div className="font-display text-2xl font-extrabold text-brand-800">{k.value}</div>
                    <div className="mt-1 text-xs text-slate-500">{k.label}</div>
                  </div>
                ))}
              </div>
            )}

            {project.gallery && project.gallery.length > 0 && (
              <div className="mt-12">
                <h2 className="text-2xl font-bold">Galerie du chantier</h2>
                <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {project.gallery.map((src, i) => (
                    <SafeImage key={i} src={src} alt={`${project.title} – photo ${i + 1}`} className="aspect-square w-full rounded-lg" />
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold">Fiche du projet</h2>
              <dl className="mt-4 divide-y divide-slate-100 text-sm">
                {facts
                  .filter(([, v]) => v)
                  .map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 py-3">
                      <dt className="text-slate-500">{k}</dt>
                      <dd className="text-right font-semibold text-slate-800">{v}</dd>
                    </div>
                  ))}
              </dl>
              <div className="mt-4">
                <ProgressBar value={project.progress} />
              </div>
            </div>
            <div className="rounded-lg bg-brand-950 p-6 text-white">
              <h2 className="text-lg font-bold text-white">Un projet similaire ?</h2>
              <p className="mt-2 text-sm text-brand-200">
                Contactez-nous pour une étude et un devis gratuits.
              </p>
              <Link href="/contact/" className="btn btn-primary mt-5 w-full">
                Demander un devis
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="container-x">
          <h2 className="text-2xl font-bold">Autres réalisations</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
