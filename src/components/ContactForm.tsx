"use client";

import { useState } from "react";
import { site } from "@/data/site";
import { sectors } from "@/data/sectors";

/**
 * Site statique : pas de serveur. Le formulaire ouvre le logiciel de messagerie
 * de l'utilisateur avec le message pré-rempli.
 * 👉 Plus tard : brancher Formspree, Web3Forms ou une API (remplacer handleSubmit).
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = `Demande de devis – ${d.get("type")} – ${d.get("name")}`;
    const body = [
      `Nom : ${d.get("name")}`,
      `Organisation : ${d.get("org") || "-"}`,
      `Téléphone : ${d.get("phone")}`,
      `E-mail : ${d.get("email")}`,
      `Type de projet : ${d.get("type")}`,
      "",
      String(d.get("message")),
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field =
    "mt-1.5 w-full rounded-md border border-slate-300 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100";
  const label = "text-sm font-semibold text-slate-700";

  return (
    <form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={label}>Nom complet *</label>
        <input id="name" name="name" required className={field} />
      </div>
      <div>
        <label htmlFor="org" className={label}>Organisation / Entreprise</label>
        <input id="org" name="org" className={field} />
      </div>
      <div>
        <label htmlFor="phone" className={label}>Téléphone *</label>
        <input id="phone" name="phone" type="tel" required className={field} />
      </div>
      <div>
        <label htmlFor="email" className={label}>E-mail *</label>
        <input id="email" name="email" type="email" required className={field} />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="type" className={label}>Type de projet *</label>
        <select id="type" name="type" required className={field} defaultValue="">
          <option value="" disabled>Choisir…</option>
          {sectors.map((s) => (
            <option key={s.id}>{s.label}</option>
          ))}
          <option>Achat de blocs / pavés</option>
          <option>Étude technique uniquement</option>
          <option>Autre</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>Votre message *</label>
        <textarea id="message" name="message" rows={6} required className={field} placeholder="Décrivez votre projet : lieu, surface, délais, budget estimatif…" />
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary w-full sm:w-auto">
          Envoyer la demande
        </button>
        {sent && (
          <p className="mt-3 text-sm text-emerald-600">
            Votre messagerie s&apos;est ouverte avec le message pré-rempli. Si rien ne se passe, écrivez-nous à {site.email}.
          </p>
        )}
      </div>
    </form>
  );
}
