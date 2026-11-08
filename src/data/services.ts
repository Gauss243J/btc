import type { BlockProduct, Partner, Service } from "@/lib/types";
import { img } from "./images";

export const services: Service[] = [
  {
    title: "Études & conception",
    description:
      "Plans architecturaux, études structurelles, géotechniques et topographiques, devis quantitatifs et estimatifs.",
    icon: "compass",
    points: ["Plans 2D / 3D", "Calcul béton armé", "Études de sol", "DQE & métrés"],
  },
  {
    title: "Construction & réhabilitation",
    description:
      "Exécution de travaux de bâtiment et de génie civil, du terrassement aux finitions, en respectant délais et budget.",
    icon: "hardhat",
    points: ["Gros œuvre", "Second œuvre", "Électricité & plomberie", "Clés en main"],
  },
  {
    title: "Contrôle & surveillance",
    description:
      "Maîtrise d'œuvre, surveillance de chantiers et contrôle qualité pour le compte de l'État, des ONG et des bailleurs.",
    icon: "clipboard",
    points: ["Missions de contrôle", "Rapports d'avancement", "Réception des travaux", "Suivi environnemental"],
  },
  {
    title: "Travaux publics",
    description:
      "Routes, ouvrages d'art, drainage et aménagements urbains en milieu urbain comme rural.",
    icon: "road",
    points: ["Routes en terre", "Dalots & ponceaux", "Caniveaux", "Pavage"],
  },
  {
    title: "Eau & assainissement (WASH)",
    description:
      "Latrines, forages, adductions d'eau et dispositifs d'hygiène pour écoles, centres de santé et communautés.",
    icon: "water",
    points: ["Latrines VIP", "Forages solaires", "Bornes-fontaines", "Lavage des mains"],
  },
  {
    title: "Fabrication & vente de blocs",
    description:
      "Production de blocs ciment vibrés et de pavés autobloquants dans notre propre unité, avec livraison sur chantier.",
    icon: "brick",
    points: ["Blocs creux & pleins", "Pavés", "Hourdis", "Livraison"],
  },
];

export const blockProducts: BlockProduct[] = [
  {
    name: "Bloc creux 15 cm",
    dimensions: "40 × 20 × 15 cm",
    usage: "Murs intérieurs, cloisons, clôtures",
    resistance: "≥ 4 MPa",
    image: img.briques,
  },
  {
    name: "Bloc creux 20 cm",
    dimensions: "40 × 20 × 20 cm",
    usage: "Murs porteurs et façades",
    resistance: "≥ 5 MPa",
    image: img.briques,
  },
  {
    name: "Bloc plein 15 cm",
    dimensions: "40 × 20 × 15 cm",
    usage: "Fondations, soubassements",
    resistance: "≥ 8 MPa",
    image: img.briques,
  },
  {
    name: "Hourdis 16 cm",
    dimensions: "50 × 20 × 16 cm",
    usage: "Planchers à poutrelles",
    resistance: "Normalisé",
    image: img.briques,
  },
  {
    name: "Pavé autobloquant",
    dimensions: "20 × 10 × 8 cm",
    usage: "Cours, parkings, voiries",
    resistance: "≥ 25 MPa",
    image: img.route,
  },
  {
    name: "Bordure de trottoir",
    dimensions: "100 × 25 × 12 cm",
    usage: "Voiries et aménagements",
    resistance: "≥ 20 MPa",
    image: img.route,
  },
];

// ⚠️ Remplacez par les vrais partenaires (et ajoutez leurs logos si autorisé).
export const partners: Partner[] = [
  { name: "Ministère de l'EPST", type: "Gouvernement", initials: "EPST" },
  { name: "Ministère de la Santé", type: "Gouvernement", initials: "MSP" },
  { name: "Ministère des Infrastructures", type: "Gouvernement", initials: "ITP" },
  { name: "Gouvernement provincial", type: "Gouvernement", initials: "GP" },
  { name: "UNICEF", type: "ONG / Agence internationale", initials: "UNICEF" },
  { name: "Banque mondiale", type: "ONG / Agence internationale", initials: "BM" },
  { name: "Union européenne", type: "ONG / Agence internationale", initials: "UE" },
  { name: "BAD", type: "ONG / Agence internationale", initials: "BAD" },
  { name: "ONG WASH partenaire", type: "ONG / Agence internationale", initials: "WASH" },
  { name: "ONG médicale", type: "ONG / Agence internationale", initials: "MED" },
  { name: "Promoteurs immobiliers", type: "Privé", initials: "IMMO" },
  { name: "Particuliers", type: "Privé", initials: "PRIV" },
];
