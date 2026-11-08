import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { SafeImage } from "@/components/SafeImage";
import { CtaBand, PageHeader, SectionHeading } from "@/components/ui";
import { img } from "@/data/images";
import { blockProducts } from "@/data/services";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Vente de blocs ciment",
  description:
    "Blocs creux, blocs pleins, hourdis, pavés autobloquants et bordures : fabrication locale et livraison sur chantier.",
};

export default function BlocsPage() {
  return (
    <>
      <PageHeader
        title="Vente de blocs ciment & pavés"
        intro="Fabrication locale, dosage contrôlé, séchage maîtrisé. Livraison sur chantier possible."
        image={img.briques}
        crumbs={[{ label: "Vente de blocs" }]}
      />

      <section className="py-20">
        <div className="container-x">
          <SectionHeading
            eyebrow="Nos produits"
            title="Des matériaux conformes pour des ouvrages solides"
            intro="Les prix varient selon la quantité et le lieu de livraison. Contactez-nous pour recevoir un devis."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blockProducts.map((b) => (
              <article key={b.name} className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
                <SafeImage src={b.image} alt={b.name} className="aspect-[16/10] w-full" />
                <div className="p-6">
                  <h2 className="text-lg font-bold">{b.name}</h2>
                  <dl className="mt-4 space-y-2 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Dimensions</dt>
                      <dd className="font-semibold">{b.dimensions}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Résistance</dt>
                      <dd className="font-semibold">{b.resistance}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Usage</dt>
                      <dd className="text-right font-semibold">{b.usage}</dd>
                    </div>
                  </dl>
                  <a
                    href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Bonjour, je souhaite un devis pour : ${b.name}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary mt-6 w-full"
                  >
                    <Icon name="whatsapp" className="h-4 w-4" /> Commander / devis
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {[
            ["shield", "Qualité contrôlée", "Dosage précis et essais de résistance réguliers."],
            ["road", "Livraison sur chantier", "Camions disponibles à Goma et environs."],
            ["users", "Grandes quantités", "Tarifs dégressifs pour entreprises et projets."],
          ].map(([icon, title, text]) => (
            <div key={title} className="flex gap-4 rounded-lg bg-white p-6">
              <Icon name={icon as "shield"} className="h-8 w-8 shrink-0 text-accent-500" />
              <div>
                <h3 className="font-bold">{title}</h3>
                <p className="mt-1 text-sm text-slate-600">{text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="container-x mt-10 text-center">
          <Link href="/contact/" className="btn btn-primary">
            Demander un devis matériaux
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
