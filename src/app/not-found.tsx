import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-7xl font-extrabold text-accent-400">404</p>
      <h1 className="mt-4 text-3xl font-extrabold">Page introuvable</h1>
      <p className="mt-3 text-slate-600">Cette page n&apos;existe pas ou a été déplacée.</p>
      <Link href="/" className="btn btn-secondary mt-8">
        Retour à l&apos;accueil
      </Link>
    </section>
  );
}
