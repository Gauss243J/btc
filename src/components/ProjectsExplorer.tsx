"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { ClientType, Project, SectorId } from "@/lib/types";
import { sectors } from "@/data/sectors";
import { Icon } from "./Icon";
import { ProjectCard } from "./ProjectCard";

const clientTypes: ClientType[] = ["Gouvernement", "ONG / Agence internationale", "Privé"];

export function ProjectsExplorer({
  projects,
  showFilters = true,
  limit,
}: {
  projects: Project[];
  showFilters?: boolean;
  limit?: number;
}) {
  const params = useSearchParams();
  const [sector, setSector] = useState<SectorId | "all">("all");
  const [client, setClient] = useState<ClientType | "all">("all");
  const [province, setProvince] = useState<string>("all");
  const [status, setStatus] = useState<string>("all");

  // Lecture du filtre depuis l'URL (?secteur=education)
  useEffect(() => {
    const s = params.get("secteur");
    if (s && sectors.some((x) => x.id === s)) setSector(s as SectorId);
  }, [params]);

  const provinces = useMemo(
    () => Array.from(new Set(projects.map((p) => p.province))).sort(),
    [projects],
  );

  const filtered = projects.filter(
    (p) =>
      (sector === "all" || p.sector === sector) &&
      (client === "all" || p.clientType === client) &&
      (province === "all" || p.province === province) &&
      (status === "all" || p.status === status),
  );
  const shown = limit ? filtered.slice(0, limit) : filtered;

  const reset = () => {
    setSector("all");
    setClient("all");
    setProvince("all");
    setStatus("all");
  };

  const chip = (active: boolean) =>
    `flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
      active
        ? "border-brand-800 bg-brand-800 text-white"
        : "border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-700"
    }`;

  const select =
    "rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-brand-500 focus:outline-none";

  return (
    <div>
      {/* Filtres secteur */}
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        <button type="button" className={chip(sector === "all")} onClick={() => setSector("all")}>
          Tous les secteurs
        </button>
        {sectors.map((s) => (
          <button
            key={s.id}
            type="button"
            className={chip(sector === s.id)}
            onClick={() => setSector(s.id)}
          >
            <Icon name={s.icon} className="h-4 w-4" />
            {s.label}
          </button>
        ))}
      </div>

      {showFilters && (
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg bg-slate-50 p-4">
          <label className="sr-only" htmlFor="f-client">Type de client</label>
          <select id="f-client" className={select} value={client} onChange={(e) => setClient(e.target.value as ClientType | "all")}>
            <option value="all">Tous les clients</option>
            {clientTypes.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <label className="sr-only" htmlFor="f-province">Province</label>
          <select id="f-province" className={select} value={province} onChange={(e) => setProvince(e.target.value)}>
            <option value="all">Toutes les provinces</option>
            {provinces.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          <label className="sr-only" htmlFor="f-status">Statut</label>
          <select id="f-status" className={select} value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">Tous les statuts</option>
            <option value="Achevé">Achevés</option>
            <option value="En cours">En cours</option>
          </select>
          <span className="ml-auto text-sm text-slate-500">
            <strong className="text-brand-800">{filtered.length}</strong> projet(s)
          </span>
          <button type="button" onClick={reset} className="text-sm font-semibold text-brand-700 hover:underline">
            Réinitialiser
          </button>
        </div>
      )}

      {shown.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-lg border border-dashed border-slate-300 p-12 text-center text-slate-500">
          Aucun projet ne correspond à ces critères.{" "}
          <button type="button" onClick={reset} className="font-semibold text-brand-700 hover:underline">
            Voir tous les projets
          </button>
        </div>
      )}
    </div>
  );
}
