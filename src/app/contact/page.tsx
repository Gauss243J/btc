import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/Icon";
import { PageHeader } from "@/components/ui";
import { img } from "@/data/images";
import { site, telHref } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact & devis",
  description: `Contactez ${site.name} pour vos projets de construction ou commandes de blocs.`,
};

export default function ContactPage() {
  const items = [
    ...site.locations.map((l) => ({
      icon: "pin" as const,
      label: l.label,
      value: l.landmark ? `${l.address} (réf. ${l.landmark})` : l.address,
      href: undefined,
    })),
    ...site.phones.map((p) => ({ icon: "phone" as const, label: "Téléphone", value: p, href: telHref(p) })),
    { icon: "mail" as const, label: "E-mail", value: site.email, href: `mailto:${site.email}` },
    { icon: "clock" as const, label: "Horaires", value: site.hours, href: undefined },
  ];

  return (
    <>
      <PageHeader
        title="Contactez-nous"
        intro="Une question, un projet, une demande de devis ? Notre équipe vous répond rapidement."
        image={img.plans}
        crumbs={[{ label: "Contact" }]}
      />

      <section className="py-20">
        <div className="container-x grid gap-12 lg:grid-cols-5">
          <div className="space-y-5 lg:col-span-2">
            {items.map((it) => (
              <div key={it.label} className="flex gap-4 rounded-lg border border-slate-200 p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-brand-800 text-accent-400">
                  <Icon name={it.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500">{it.label}</div>
                  {it.href ? (
                    <a href={it.href} className="mt-1 block break-words font-semibold text-brand-950 hover:text-brand-700">
                      {it.value}
                    </a>
                  ) : (
                    <div className="mt-1 font-semibold text-brand-950">{it.value}</div>
                  )}
                </div>
              </div>
            ))}
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn w-full bg-emerald-500 text-white hover:bg-emerald-600"
            >
              <Icon name="whatsapp" className="h-5 w-5" /> Écrire sur WhatsApp
            </a>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-sm lg:col-span-3">
            <h2 className="text-2xl font-bold">Demande de devis</h2>
            <p className="mt-2 text-sm text-slate-500">Les champs marqués * sont obligatoires.</p>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="container-x">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Notre réseau en RDC</h2>
          <p className="mt-2 text-slate-600">
            Siège à {site.city} et {site.branches.length} succursales pour être au plus près de vos chantiers.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            <div className="rounded-lg bg-brand-800 p-5 text-white">
              <Icon name="building" className="h-6 w-6 text-accent-400" />
              <div className="mt-3 font-bold">{site.city}</div>
              <div className="text-xs text-brand-200">Siège social · Nord-Kivu</div>
            </div>
            {site.branches.map((b) => (
              <div key={b.city} className="rounded-lg border border-slate-200 bg-white p-5">
                <Icon name="pin" className="h-6 w-6 text-accent-500" />
                <div className="mt-3 font-bold text-brand-950">{b.city}</div>
                <div className="text-xs text-slate-500">Succursale · {b.province}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <iframe
          title="Localisation du siège à Goma"
          src="https://www.openstreetmap.org/export/embed.html?bbox=29.19%2C-1.71%2C29.27%2C-1.65&layer=mapnik"
          className="h-96 w-full border-0"
          loading="lazy"
        />
      </section>
    </>
  );
}
