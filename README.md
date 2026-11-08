# Site vitrine – Bureau d'études & construction

Site statique **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4**, exporté en HTML pur (`output: "export"`).

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # génère le site statique dans /out
npm start        # prévisualise /out
```

Le dossier `out/` peut être déposé sur n'importe quel hébergement (cPanel, Netlify, Vercel, GitHub Pages, etc.).

## Pages

| URL | Contenu |
| --- | --- |
| `/` | Carrousel des projets phares, chiffres clés, domaines, réalisations filtrables, répartition sectorielle, blocs, partenaires |
| `/projets/` | Toutes les réalisations, avec filtres (secteur, client, province, statut). Accepte `?secteur=education` |
| `/projets/[slug]/` | Fiche projet : description, chiffres clés, galerie, fiche technique, taux d'exécution |
| `/services/` | Services et méthode de travail |
| `/vente-de-blocs/` | Catalogue des blocs et pavés, avec commande par WhatsApp |
| `/a-propos/` | Présentation, mission, équipe, références |
| `/contact/` | Coordonnées, formulaire (via `mailto`), carte |

## Modifier le contenu (sans toucher aux composants)

Tout se trouve dans `src/data/` :

- **`site.ts`** : nom, slogan, téléphone, e-mail, WhatsApp, adresse, réseaux sociaux, chiffres clés
- **`projects.ts`** : les réalisations. Copiez un bloc pour en ajouter une ; `featured: true` l'affiche dans le carrousel
- **`sectors.ts`** : les domaines d'intervention
- **`services.ts`** : les services, les produits (blocs) et les partenaires
- **`images.ts`** : images d'illustration provisoires (Unsplash)

### Photos réelles

Déposez les photos dans `public/images/` (par ex. `public/images/ecole-kikwit.jpg`),
puis indiquez `cover: "/images/ecole-kikwit.jpg"` dans `projects.ts`.

### Couleurs

Elles sont définies dans `src/app/globals.css` (`--color-brand-*` pour le bleu, `--color-accent-*` pour le jaune).

## Étapes suivantes

- Formulaire : brancher Formspree ou Web3Forms (voir `src/components/ContactForm.tsx`)
- Section actualités / blog, appels d'offres
- Back-office (CMS headless : Sanity, Strapi, Decap CMS...) pour que l'équipe publie elle-même ses projets
