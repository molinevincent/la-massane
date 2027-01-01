# La Massane

- `public/` : le site (page, photos, polices).
- `lib/` : la logique du formulaire et du calendrier, commune aux deux hébergeurs.
- `api/` et `vercel.json` : liaison avec Vercel.
- `netlify/` et `netlify.toml` : liaison avec Netlify.

## Variables à créer chez l'hébergeur (jamais dans ces fichiers)

| Nom | Contenu |
| --- | --- |
| RESEND_API_KEY | clé Resend |
| FROM_EMAIL | adresse d'envoi validée dans Resend |
| OWNER_EMAIL_1, OWNER_EMAIL_2 | adresses qui reçoivent les demandes |
| AIRBNB_ICAL_URL | lien d'export du calendrier Airbnb |
| ABRITEL_ICAL_URL | lien d'export du calendrier Abritel |

## Changer l'adresse du site

`node scripts/changer-domaine.mjs https://www.exemple.fr`

## Changer les tarifs

Dans `public/app.js` : `PRICE_DEFAULT`, `CLEANING` et `MIN_NIGHTS`. Le prix affiché dans `public/index.html` se change à part.
