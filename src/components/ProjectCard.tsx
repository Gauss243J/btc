import Link from "next/link";
import type { Project } from "@/lib/types";
import { sectorById } from "@/data/sectors";
import { Icon } from "./Icon";
import { SafeImage } from "./SafeImage";

export function ProgressBar({ value }: { value: number }) {
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-xs font-semibold">
        <span className="text-slate-500">Taux d&apos;exécution</span>
        <span className={value === 100 ? "text-emerald-600" : "text-brand-700"}>{value} %</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full ${value === 100 ? "bg-emerald-500" : "bg-accent-400"}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export function StatusBadge({ status }: { status: Project["status"] }) {
  return (
    <span
      className={`rounded px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${
        status === "Achevé" ? "bg-emerald-500 text-white" : "bg-accent-400 text-brand-950"
      }`}
    >
      {status}
    </span>
  );
}

export function ExampleBadge() {
  return (
    <span className="rounded bg-red-700 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
      Exemple
    </span>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const sector = sectorById(project.sector);
  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/projets/${project.slug}/`} className="relative block aspect-[16/10] overflow-hidden">
        <SafeImage
          src={project.cover}
          alt={project.title}
          className="h-full w-full transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          <span className="flex items-center gap-1.5 rounded bg-brand-950/85 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
            <Icon name={sector.icon} className="h-3.5 w-3.5 text-accent-400" />
            {sector.label}
          </span>
        </div>
        {project.example && (
          <div className="absolute bottom-3 left-3">
            <ExampleBadge />
          </div>
        )}
        <div className="absolute right-3 top-3">
          <StatusBadge status={project.status} />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-3 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <Icon name="pin" className="h-3.5 w-3.5" /> {project.province}
          </span>
          <span className="flex items-center gap-1">
            <Icon name="calendar" className="h-3.5 w-3.5" /> {project.year}
          </span>
        </div>
        <h3 className="text-lg font-bold leading-snug">
          <Link href={`/projets/${project.slug}/`} className="hover:text-brand-700">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{project.summary}</p>

        <div className="mt-auto space-y-4 pt-5">
          <ProgressBar value={project.progress} />
          <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
            <span className="text-slate-500">
              {project.funder ? (
                <>
                  Financement : <strong className="text-slate-700">{project.funder}</strong>
                </>
              ) : (
                <>
                  Client : <strong className="text-slate-700">{project.clientType}</strong>
                </>
              )}
            </span>
            <Link
              href={`/projets/${project.slug}/`}
              className="flex items-center gap-1 font-semibold text-brand-700 hover:text-brand-900"
            >
              Détails <Icon name="arrow" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
