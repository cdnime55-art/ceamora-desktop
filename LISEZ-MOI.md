# Ceamora, application de bureau

`src/main.js` : mettre l'adresse du site, puis `electron .`

| Fichier | Rôle |
|---|---|
| `application.js` | assemble tout : ouverture, site, copie, réseau, Mes vidéos |
| `ouverture.js`, `ouverture.html`, `preload-ouverture.js`, `CeamoraOuverture.mjs` | l'ouverture animée |
| `CeamoraHorsLigne.mjs`, `hors-ligne.html`, `hors-ligne.mjs` | l'écran hors ligne, Mes vidéos et la vague qui passe quand le réseau tombe ou revient |
| `copie.js` | la copie locale du site (1 Go au plus) |
| `reseau.js` | demande au site s'il répond, deux échecs avant de dire « hors ligne » |
| `videos.js` | la liste des fichiers de l'utilisateur, jamais copiés ni supprimés |
| `preload-site.js` | cache l'intro du site au premier lancement, et donne les fonctions à l'écran hors ligne seulement |
| `StreamoraLecteur.mjs` | le lecteur v8, sans changement |

## Comment ça marche
- En ligne, le site charge normalement. `copie.js` garde à côté une copie des pages, scripts, styles, images et réponses JSON.
- Hors ligne, les mêmes adresses sont servies depuis la copie. Une page jamais vue ouvre la page d'accueil du site gardée, et le site affiche sa route.
- Sans aucune copie, l'écran hors ligne s'ouvre.
- Jamais gardé : ce qui part avec un en-tête Authorization, les adresses de connexion, de jeton et d'administration, les vidéos et les flux. La liste est dans `NON`, en haut de `copie.js`.
- `sonde` (option de `lance`) : une adresse légère à interroger, par exemple `/api/sante`.
- Les connexions Firestore ne passent pas par la copie : activer le cache local de Firestore dans le site.

## Essayé
Electron 45 sous Linux, avec un site d'essai et un vrai serveur coupé puis relancé. À vérifier sur un vrai Windows, un vrai Mac et le vrai site.
