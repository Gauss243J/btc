import type { Sector, SectorId } from "@/lib/types";

export const sectors: Sector[] = [
  {
    id: "education",
    label: "Éducation",
    short: "Écoles",
    description:
      "Construction et réhabilitation d'écoles primaires et secondaires, salles de classe, bureaux administratifs et mobilier scolaire.",
    icon: "school",
  },
  {
    id: "sante",
    label: "Santé",
    short: "Hôpitaux",
    description:
      "Centres de santé, hôpitaux généraux de référence, maternités, blocs opératoires et laboratoires aux normes.",
    icon: "hospital",
  },
  {
    id: "eau-assainissement",
    label: "Eau & assainissement",
    short: "Latrines",
    description:
      "Blocs de latrines (écoles, marchés, centres de santé), forages, adductions d'eau, bornes-fontaines et dispositifs de lavage des mains.",
    icon: "water",
  },
  {
    id: "batiment",
    label: "Bâtiments & immeubles",
    short: "Buildings",
    description:
      "Immeubles R+n, bâtiments administratifs, bureaux, entrepôts et ouvrages commerciaux : du gros œuvre aux finitions.",
    icon: "building",
  },
  {
    id: "habitat",
    label: "Habitat & maisons",
    short: "Maisons",
    description:
      "Maisons individuelles clés en main, logements sociaux et cités résidentielles pour particuliers et institutions.",
    icon: "home",
  },
  {
    id: "travaux-publics",
    label: "Travaux publics",
    short: "Routes & ouvrages",
    description:
      "Routes en terre et pavées, ouvrages d'art, dalots, caniveaux, aménagements urbains et voiries.",
    icon: "road",
  },
];

export const sectorById = (id: SectorId): Sector =>
  sectors.find((s) => s.id === id) ?? sectors[0];
