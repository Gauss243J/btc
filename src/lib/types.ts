export type SectorId =
  | "education"
  | "sante"
  | "eau-assainissement"
  | "batiment"
  | "habitat"
  | "travaux-publics";

export type ClientType = "Gouvernement" | "ONG / Agence internationale" | "Privé";

export type ProjectStatus = "Achevé" | "En cours";

export interface Sector {
  id: SectorId;
  label: string;
  short: string;
  description: string;
  icon: IconName;
}

export interface Project {
  slug: string;
  title: string;
  sector: SectorId;
  client: string;
  clientType: ClientType;
  funder?: string;
  province: string;
  location: string;
  year: number;
  status: ProjectStatus;
  /** Taux d'exécution physique en % */
  progress: number;
  budget?: string;
  duration?: string;
  summary: string;
  description: string[];
  keyFigures?: { label: string; value: string }[];
  cover: string;
  gallery?: string[];
  featured?: boolean;
}

export interface Service {
  title: string;
  description: string;
  icon: IconName;
  points: string[];
}

export interface BlockProduct {
  name: string;
  dimensions: string;
  usage: string;
  resistance: string;
  image: string;
}

export interface Partner {
  name: string;
  type: ClientType;
  initials: string;
}

export type IconName =
  | "school"
  | "hospital"
  | "water"
  | "building"
  | "home"
  | "road"
  | "compass"
  | "hardhat"
  | "clipboard"
  | "brick"
  | "shield"
  | "users"
  | "phone"
  | "mail"
  | "pin"
  | "clock"
  | "arrow"
  | "check"
  | "menu"
  | "close"
  | "calendar"
  | "facebook"
  | "linkedin"
  | "whatsapp"
  | "youtube";
