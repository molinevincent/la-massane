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

Dans `lib/tarifs.js` uniquement. Chaque année, ajoutez une ligne dans `annees` et les périodes spéciales. Le texte « À partir de 250 € » est dans `public/index.html` (2 endroits), et dans `public/en/`, `public/nl/` et `public/de/` (`index.html`, 2 endroits chacun).

## Langues

Le français est dans `public/`, l'anglais dans `public/en/`, le néerlandais dans `public/nl/`, l'allemand dans `public/de/`. Une information changée dans une langue est à changer dans les quatre. Les messages du calendrier et du formulaire sont en haut de `public/app.js`, les erreurs d'envoi dans `lib/langues.js`.

## Offre week-end

La liste des week-ends encore libres et les étoiles du calendrier se mettent à jour toutes seules : `lib/weekends.js` les calcule à partir des plannings et de `lib/tarifs.js`. Si un planning ne peut pas être lu, la liste est remplacée par un message.

Le séjour minimum et le supplément sont dans `lib/tarifs.js` (`nuitsMin`, `supplementWeekend`). Les prix 575 et 665 € sont aussi écrits dans les quatre pages d'accueil et les quatre pages « week-end » : à changer avec les tarifs.

L'offre est fermée pendant les vacances scolaires et les week-ends prolongés. Ces dates sont dans la liste `sansWeekend`, une ligne par période : supprimez une ligne pour rouvrir l'offre, ajoutez-en une pour la fermer.

## À revoir chaque année

- Les tarifs (`lib/tarifs.js`).
- Les dates sans offre week-end (`sansWeekend` et `weekendsJusquAu`, dans `lib/tarifs.js`), dès que le ministère publie l'année scolaire suivante. Calendrier 2027-2028 déjà saisi.
- La taxe de séjour (`public/app.js`, chercher « 5.5 »), selon le guide de l'hébergeur de Terre d'Auge.
- Les pages « événements 2027 », dans les quatre langues.
