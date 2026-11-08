import Link from "next/link";
import { site } from "@/data/site";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} – accueil`}>
      <span className="grid h-11 w-11 place-items-center rounded-md bg-accent-400 font-display text-lg font-extrabold text-brand-950">
        {site.name.slice(0, 2)}
      </span>
      <span className="leading-tight">
        <span
          className={`block font-display text-xl font-extrabold tracking-tight ${
            light ? "text-white" : "text-brand-950"
          }`}
        >
          {site.name}
        </span>
        <span
          className={`block max-w-[14rem] text-[11px] uppercase tracking-wide ${
            light ? "text-brand-200" : "text-slate-500"
          }`}
        >
          {site.fullName}
        </span>
      </span>
    </Link>
  );
}
