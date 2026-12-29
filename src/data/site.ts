// Informations de l'entreprise (source : « Présentation de TS 01 Sarl », novembre 2026).
const founded = 2021;

export const site = {
  name: "TS-01 Sarl",
  fullName: "Transformations et Services 01",
  slogan: "Nous transformons vos visions en ouvrages d'excellence",
  description:
    "Entreprise congolaise de Bâtiment et Travaux Publics, d'hydraulique et de production de matériaux de construction, basée à Goma. Au service des particuliers, des entreprises, des ONG et des institutions publiques.",
  url: "https://www.exemple.cd", // ⚠️ À remplacer par le vrai nom de domaine
  logo: "/images/logo-ts01.jpg",
  founded,
  city: "Goma",
  address: "Av. du Fleuve n° 10, quartier Katindo, commune de Karisimbi, Goma",
  // Les trois adresses de l'entreprise à Goma
  locations: [
    {
      label: "Siège social",
      address: "Av. du Fleuve n° 10, quartier Katindo, commune de Karisimbi, Goma",
    },
    {
      label: "Bureau",
      address: "Rue Désiré Lumbu Lumbu n° 1, quartier Katoyi, commune de Karisimbi, Goma",
      landmark: "Entrée Président",
    },
    {
      label: "Site de production",
      address: "Av. Bilati n° 82, quartier Kasika, commune de Karisimbi, Goma",
      landmark: "Église adventiste de Kibwe",
    },
  ] as { label: string; address: string; landmark?: string }[],
  phones: ["+243 994 145 051", "+243 974 928 000"],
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
  email: "transservices001@gmail.com",
  hours: "Lun – Ven : 8h00 – 17h00 · Sam : 8h00 – 13h00",
  manager: { name: "Ir Kakule Kabuyaya Gratien", role: "Manager" },
  // Identifiants administratifs
  legal: [
    { label: "RCCM", value: "CD/GOM/RCCM/23-B-00247" },
    { label: "Id. Nat.", value: "19-F4200-N40937S" },
    { label: "N° Impôt", value: "A2322276P" },
    { label: "Agrément national ITPR", value: "0782/EC-C/02-24/KN" },
    { label: "Affiliation CNSS", value: "1020012100" },
    { label: "Immatriculation INPP", value: "15558.61" },
  ],
  // Ajoutez une ligne par page officielle, ex. { name: "facebook", href: "https://facebook.com/..." }
  socials: [] as { name: "facebook" | "linkedin" | "youtube"; href: string }[],
  stats: [
    { value: new Date().getFullYear() - founded, suffix: "", label: "Années d'expérience" },
    { value: 3, suffix: "", label: "Métiers : BTP, hydraulique, matériaux" },
    { value: 6, suffix: "", label: "Domaines d'intervention" },
    { value: 3, suffix: "", label: "Sites à Goma" },
  ],
};

/** "+243 994 145 051" -> "tel:+243994145051" */
export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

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
