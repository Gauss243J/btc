import type { IconName } from "@/lib/types";
import { img } from "./images";

// Contenu institutionnel (source : « Présentation de TS 01 Sarl », novembre 2026).

export interface Slide {
  id: string;
  tag: string;
  title: string;
  text: string;
  image: string;
  href: string;
  cta: string;
}

/** Carrousel de la page d'accueil */
export const slides: Slide[] = [
  {
    id: "batiment",
    tag: "Bâtiment",
    title: "Nous transformons vos visions en ouvrages d'excellence",
    text: "Maisons d'habitation, bâtiments commerciaux et administratifs, écoles et centres de santé : constructions neuves, rénovations et entretien.",
    image: img.chantier,
    href: "/services/",
    cta: "Découvrir nos services",
  },
  {
    id: "travaux-publics",
    tag: "Travaux publics",
    title: "Des infrastructures solides et adaptées aux communautés",
    text: "Terrassement, caniveaux, murs de soutènement, ouvrages en béton, drainage et aménagement des espaces publics.",
    image: img.grue,
    href: "/services/",
    cta: "Voir les travaux publics",
  },
  {
    id: "hydraulique",
    tag: "Hydraulique",
    title: "Améliorer l'accès à l'eau et l'assainissement",
    text: "Réseaux d'adduction d'eau, captage de sources, réservoirs, systèmes de pompage, bornes-fontaines et évacuation des eaux.",
    image: img.ingenieur,
    href: "/services/",
    cta: "Voir l'offre hydraulique",
  },
  {
    id: "materiaux",
    tag: "Matériaux",
    title: "Blocs ciment, pavés et gravier produits à Goma",
    text: "Des matériaux fiables, proposés aux particuliers, aux entreprises, aux organisations et à tous les acteurs de la construction.",
    image: img.briques,
    href: "/vente-de-blocs/",
    cta: "Voir les matériaux",
  },
];

export const vision = [
  "Devenir une entreprise de référence dans les secteurs du BTP, de l'hydraulique et de la production de matériaux de construction en République démocratique du Congo, particulièrement dans la région des Grands Lacs.",
  "Contribuer au développement des infrastructures locales en réalisant des ouvrages solides, accessibles, durables et respectueux de l'environnement.",
];

export const mission = [
  "Concevoir et réaliser des ouvrages de qualité dans les délais convenus",
  "Fournir des matériaux de construction fiables et adaptés aux différents projets",
  "Proposer des solutions techniques efficaces en BTP et en hydraulique",
  "Contribuer à l'amélioration des conditions de vie des populations",
  "Favoriser l'emploi local et le développement des compétences",
  "Respecter les normes de sécurité, de qualité et de protection de l'environnement",
];

export const values: { icon: IconName; title: string; text: string }[] = [
  { icon: "hardhat", title: "Professionnalisme", text: "Réaliser chaque projet avec sérieux, compétence et respect des normes techniques." },
  { icon: "shield", title: "Intégrité", text: "Maintenir des relations fondées sur la transparence, l'honnêteté et la confiance." },
  { icon: "check", title: "Qualité", text: "Rechercher en permanence des résultats conformes, solides et durables." },
  { icon: "clock", title: "Respect des délais", text: "Planifier et suivre les projets avec rigueur afin de tenir les engagements pris." },
  { icon: "clipboard", title: "Sécurité", text: "Protéger les travailleurs, les bénéficiaires, les biens et l'environnement du chantier." },
  { icon: "compass", title: "Innovation", text: "Adopter des méthodes et des solutions adaptées aux réalités locales." },
  { icon: "water", title: "Responsabilité environnementale", text: "Réduire autant que possible les effets négatifs des activités sur l'environnement." },
  { icon: "users", title: "Esprit d'équipe", text: "Encourager la collaboration et la bonne communication entre employés, services et partenaires." },
];

export const organisation = [
  { title: "Direction Générale", text: "Supervision de la stratégie et de la gestion de l'entreprise." },
  { title: "Direction Technique", text: "Coordination des projets et gestion des équipes techniques (ingénieurs, architectes)." },
  { title: "Direction Administrative et Financière", text: "Gestion des budgets et conformité réglementaire." },
  { title: "Direction Commerciale et de Production", text: "Stratégies de vente et organisation de la production." },
  { title: "Chefs de projet", text: "Planification et exécution des projets." },
  { title: "Équipe de soutien", text: "Techniciens de production, service client, ressources humaines et logistique." },
];

export const clients: { icon: IconName; label: string }[] = [
  { icon: "home", label: "Particuliers" },
  { icon: "building", label: "Entreprises privées" },
  { icon: "users", label: "Organisations non gouvernementales" },
  { icon: "clipboard", label: "Institutions publiques" },
  { icon: "shield", label: "Partenaires au développement" },
];
