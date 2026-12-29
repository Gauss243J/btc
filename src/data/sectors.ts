import type { Sector, SectorId } from "@/lib/types";

export const sectors: Sector[] = [
  {
    id: "education",
    label: "Éducation",
    short: "Écoles",
    description:
      "Construction et réhabilitation d'écoles, des fondations aux travaux de finition.",
    icon: "school",
  },
  {
    id: "sante",
    label: "Santé",
    short: "Centres de santé",
    description:
      "Construction et réhabilitation de centres de santé et d'autres infrastructures sociales.",
    icon: "hospital",
  },
  {
    id: "eau-assainissement",
    label: "Eau & assainissement",
    short: "Hydraulique",
    description:
      "Adduction d'eau, captage de sources, réservoirs, pompage, bornes-fontaines, drainage et évacuation des eaux usées et pluviales.",
    icon: "water",
  },
  {
    id: "batiment",
    label: "Bâtiments",
    short: "Bâtiments",
    description:
      "Bâtiments commerciaux et administratifs : maçonnerie, bétonnage, ferraillage, toiture et finitions.",
    icon: "building",
  },
  {
    id: "habitat",
    label: "Habitat & maisons",
    short: "Maisons",
    description:
      "Construction, rénovation et entretien de maisons d'habitation, avec aménagement des cours et des jardins.",
    icon: "home",
  },
  {
    id: "travaux-publics",
    label: "Travaux publics",
    short: "Ouvrages",
    description:
      "Terrassement, caniveaux, murs de soutènement, ouvrages en béton et aménagement de parkings et d'espaces publics.",
    icon: "road",
  },
];

export const sectorById = (id: SectorId): Sector =>
  sectors.find((s) => s.id === id) ?? sectors[0];
