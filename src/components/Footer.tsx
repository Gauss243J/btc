import Link from "next/link";
import { branchCities, navigation, site, telHref } from "@/data/site";
import { sectors } from "@/data/sectors";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-brand-950 text-brand-100">
      <div className="h-1.5 bg-gradient-to-r from-accent-400 via-accent-500 to-accent-400" />
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-5">
          <Logo light />
          <p className="text-sm leading-relaxed text-brand-200">{site.description}</p>
          <div className="flex gap-3">
            {site.socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                aria-label={s.name}
                className="grid h-9 w-9 place-items-center rounded-md bg-white/10 hover:bg-accent-400 hover:text-brand-950"
              >
                <Icon name={s.name} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">Navigation</h3>
          <ul className="space-y-2.5 text-sm">
            {navigation.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-accent-400">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">Domaines</h3>
          <ul className="space-y-2.5 text-sm">
            {sectors.map((s) => (
              <li key={s.id}>
                <Link href={`/projets/?secteur=${s.id}`} className="hover:text-accent-400">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">Contact</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <Icon name="pin" className="mt-0.5 h-5 w-5 shrink-0 text-accent-400" />
              <span>
                <strong className="text-white">Siège :</strong> {site.address}
                <br />
                <strong className="text-white">Succursales :</strong>{" "}
                {branchCities()}
              </span>
            </li>
            <li className="flex gap-3">
              <Icon name="phone" className="mt-0.5 h-5 w-5 shrink-0 text-accent-400" />
              <span className="space-y-1">
                {site.phones.map((p) => (
                  <a key={p} href={telHref(p)} className="block hover:text-accent-400">
                    {p}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Icon name="mail" className="mt-0.5 h-5 w-5 shrink-0 text-accent-400" />
              <a href={`mailto:${site.email}`} className="break-all hover:text-accent-400">
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Icon name="clock" className="mt-0.5 h-5 w-5 shrink-0 text-accent-400" />
              {site.hours}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-brand-300 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} – {site.fullName}. Tous droits réservés.
          </p>
          <p>
            {site.legal.slice(0, 3).map((l) => `${l.label} : ${l.value}`).join(" · ")}
          </p>
        </div>
      </div>
    </footer>
  );
}
