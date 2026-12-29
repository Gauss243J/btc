import type { BlockProduct, Service } from "@/lib/types";
import { img } from "./images";

export const services: Service[] = [
  {
    title: "Construction de bâtiments",
    description:
      "Constructions neuves réalisées selon les besoins du client, les exigences techniques et les réalités du terrain.",
    icon: "building",
    points: [
      "Maisons d'habitation",
      "Bâtiments commerciaux et administratifs",
      "Écoles, centres de santé, infrastructures sociales",
      "Fondations et travaux d'élévation",
      "Maçonnerie, bétonnage et ferraillage",
      "Toitures et finitions",
    ],
  },
  {
    title: "Rénovation & aménagement",
    description:
      "Remise en état et entretien des bâtiments et infrastructures existants, et mise en valeur de leurs abords.",
    icon: "home",
    points: [
      "Rénovation et entretien de bâtiments",
      "Réhabilitation d'écoles et de centres de santé",
      "Réhabilitation d'infrastructures existantes",
      "Aménagement de cours, jardins et espaces extérieurs",
    ],
  },
  {
    title: "Travaux publics",
    description:
      "Réalisation et amélioration d'infrastructures publiques et communautaires solides et fonctionnelles.",
    icon: "road",
    points: [
      "Terrassement",
      "Caniveaux et ouvrages d'assainissement",
      "Murs de soutènement",
      "Ouvrages en béton",
      "Cours, parkings et espaces publics",
    ],
  },
  {
    title: "Hydraulique",
    description:
      "Conception, installation et maintenance d'ouvrages destinés à améliorer l'accès à l'eau.",
    icon: "water",
    points: [
      "Étude et installation de réseaux d'adduction d'eau",
      "Conduites et accessoires hydrauliques",
      "Captage et aménagement de sources",
      "Réservoirs et systèmes de pompage",
      "Bornes-fontaines et points d'eau",
      "Réhabilitation et maintenance des ouvrages",
    ],
  },
  {
    title: "Assainissement & drainage",
    description: "Solutions pour une meilleure gestion des eaux usées et pluviales dans les communautés.",
    icon: "compass",
    points: [
      "Drainage des eaux pluviales",
      "Réseaux d'évacuation des eaux usées et pluviales",
      "Ouvrages d'assainissement",
    ],
  },
  {
    title: "Production & vente de matériaux",
    description:
      "Matériaux produits sur notre site de Goma, pour les particuliers, les entreprises et les organisations.",
    icon: "brick",
    points: ["Blocs ciment", "Pavés", "Gravier"],
  },
];

// ⚠️ Formats et dimensions à confirmer avec la production.
export const blockProducts: BlockProduct[] = [
  {
    name: "Bloc creux 15 cm",
    dimensions: "40 × 20 × 15 cm",
    usage: "Murs intérieurs, cloisons, clôtures",
    image: img.briques,
  },
  {
    name: "Bloc creux 20 cm",
    dimensions: "40 × 20 × 20 cm",
    usage: "Murs porteurs et façades",
    image: img.briques,
  },
  {
    name: "Bloc plein 15 cm",
    dimensions: "40 × 20 × 15 cm",
    usage: "Fondations, soubassements",
    image: img.briques,
  },
  {
    name: "Hourdis 16 cm",
    dimensions: "50 × 20 × 16 cm",
    usage: "Planchers à poutrelles",
    image: img.briques,
  },
  {
    name: "Pavé autobloquant",
    dimensions: "20 × 10 × 8 cm",
    usage: "Cours, parkings, voiries",
    image: img.route,
  },
  {
    name: "Bordure de trottoir",
    dimensions: "100 × 25 × 12 cm",
    usage: "Voiries et aménagements",
    image: img.route,
  },
  {
    name: "Gravier",
    dimensions: "Selon besoin",
    usage: "Béton et travaux de construction",
    image: img.chantier,
  },
];
