// ⚠️ À PERSONNALISER : toutes les informations de l'entreprise sont ici.
export const site = {
  name: "BETC",
  fullName: "Bureau d'Études et de Travaux de Construction",
  slogan: "Bâtir durable, bâtir pour tous",
  description:
    "Bureau d'études et entreprise de construction : bâtiments publics, écoles, centres de santé, latrines, logements, travaux publics et fabrication de blocs ciment. Partenaire de l'État, des ONG et des particuliers.",
  url: "https://www.exemple.cd",
  founded: 2012,
  city: "Goma",
  address: "Entrée Présidentielle, Goma, Nord-Kivu – RD Congo",
  phone: "+243 974 928 000",
  whatsapp: "243974928000",
  // Succursales : ajoutez simplement une ligne pour une nouvelle ville.
  branches: [
    { city: "Beni", province: "Nord-Kivu" },
    { city: "Butembo", province: "Nord-Kivu" },
    { city: "Bunia", province: "Ituri" },
    { city: "Kisangani", province: "Tshopo" },
    { city: "Kinshasa", province: "Kinshasa" },
    { city: "Bukavu", province: "Sud-Kivu" },
    { city: "Uvira", province: "Sud-Kivu" },
    { city: "Kolwezi", province: "Lualaba" },
    { city: "Lubumbashi", province: "Haut-Katanga" },
  ],
  email: "contact@exemple.cd",
  hours: "Lun – Ven : 8h00 – 17h00 · Sam : 8h00 – 13h00",
  rccm: "RCCM : CD/KNG/RCCM/00-B-00000",
  idNat: "Id. Nat. : 00-000-N00000X",
  socials: {
    facebook: "https://facebook.com/",
    linkedin: "https://linkedin.com/",
    youtube: "https://youtube.com/",
  },
  stats: [
    { value: 150, suffix: "+", label: "Projets réalisés" },
    { value: 14, suffix: "", label: "Provinces couvertes" },
    { value: 25, suffix: "+", label: "Partenaires ONG & bailleurs" },
    { value: 12, suffix: "", label: "Années d'expérience" },
  ],
} as const;

/** "Beni, Butembo et Bunia" */
export const branchCities = () => {
  const c = site.branches.map((b) => b.city);
  return c.length > 1 ? `${c.slice(0, -1).join(", ")} et ${c[c.length - 1]}` : c.join("");
};

export const navigation = [
  { href: "/", label: "Accueil" },
  { href: "/projets/", label: "Réalisations" },
  { href: "/services/", label: "Services" },
  { href: "/vente-de-blocs/", label: "Vente de blocs" },
  { href: "/a-propos/", label: "À propos" },
  { href: "/contact/", label: "Contact" },
] as const;
