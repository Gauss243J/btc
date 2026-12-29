// Images d'illustration provisoires (Unsplash).
// 👉 Remplacez-les par les vraies photos des chantiers : déposez-les dans
//    /public/images/ et utilisez un chemin comme "/images/ecole-kikwit.jpg".
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

export const img = {
  chantier: u("photo-1504307651254-35680f356dfd"),
  grue: u("photo-1541888946425-d81bb19240f5"),
  plans: u("photo-1503387762-592deb58ef4e"),
  immeuble: u("photo-1486406146926-c627a92ad1ab"),
  ecole: u("photo-1580582932707-520aed937b7b"),
  hopital: u("photo-1519494026892-80bbd2d6fd0d"),
  maison: u("photo-1564013799919-ab600027ffc6"),
  maison2: u("photo-1600585154340-be6161a56a0c"),
  ingenieur: u("photo-1621905251189-08b45d6a269e"),
  ouvriers: u("photo-1621905251189-08b45d6a269e"),
  route: u("photo-1541888946425-d81bb19240f5"),
  briques: u("photo-1508450859948-4e04fabaa4ea"),
  eau: u("photo-1621905251189-08b45d6a269e"),
};
