# Site vitrine – TS-01 Sarl (Transformations et Services 01)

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
| `/` | Carrousel des métiers, chiffres clés, domaines, réalisations filtrables, mission, matériaux, clients |
| `/projets/` | Toutes les réalisations, avec filtres (secteur, client, province, statut). Accepte `?secteur=education` |
| `/projets/[slug]/` | Fiche projet : description, chiffres clés, galerie, fiche technique, taux d'exécution |
| `/services/` | Services et méthode de travail |
| `/vente-de-blocs/` | Catalogue des blocs et pavés, avec commande par WhatsApp |
| `/a-propos/` | Présentation, vision, mission, valeurs, organisation, informations administratives |
| `/contact/` | Coordonnées, formulaire (via `mailto`), carte |

## Modifier le contenu (sans toucher aux composants)

Tout se trouve dans `src/data/` :

- **`site.ts`** : nom, slogan, téléphones, e-mail, WhatsApp, adresses, identifiants administratifs, réseaux sociaux, chiffres clés
- **`company.ts`** : carrousel d'accueil, vision, mission, valeurs, organisation, types de clients
- **`projects.ts`** : les réalisations. Les fiches actuelles sont fictives (`example: true` affiche la mention « Exemple ») : remplacez-les par les vrais projets, sans ce champ
- **`sectors.ts`** : les domaines d'intervention
- **`services.ts`** : les services et les produits (blocs, pavés, gravier)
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
