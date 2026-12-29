import Link from "next/link";
import { site } from "@/data/site";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} – accueil`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={site.logo}
        alt=""
        width={343}
        height={206}
        className={`h-14 w-auto shrink-0 ${light ? "rounded-md bg-white p-1" : ""}`}
      />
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
