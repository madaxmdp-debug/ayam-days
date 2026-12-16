# AYAM — refonte mobile

Application web mobile-first pour afficher les jours blancs (13, 14 et 15 du mois hégirien).

## Déploiement Vercel

1. Remplacer les fichiers du dépôt GitHub par le contenu de ce dossier (`index.html`, `api/calendar.js`, `sw.js`, `manifest.webmanifest`, `icon.svg`, `vercel.json`).
2. Conserver `api/calendar.js` dans un dossier `api` à la racine du dépôt.
3. Vercel détecte automatiquement la fonction serverless `api/calendar.js`.
4. Aucun package npm, aucune commande de build et aucune variable d'environnement ne sont nécessaires.
5. Chaque commit sur la branche connectée déclenche un nouveau déploiement.

## Synchronisation

Le navigateur interroge `/api/calendar`. La fonction Vercel appelle AlAdhan avec la méthode Muslim World League et un point de référence en France métropolitaine. La réponse est mise en cache sur le réseau Vercel pendant 6 heures, avec stale-while-revalidate pendant 24 heures. Le client réessaie à l'ouverture, au retour au premier plan et toutes les 6 heures lorsque la page est visible.

Les données sont des prévisions astronomiques. Il n'existe pas dans cette version de flux automatique d'annonces officielles d'observation lunaire en France. Le statut reste donc « Prévisionnelle ».

## Rappels

AYAM génère un fichier `.ics` contenant des alarmes aux heures choisies. L'utilisateur doit importer ce fichier dans Calendrier (iPhone) ou Google Agenda. Les alarmes sont ensuite gérées par l'application de calendrier, même quand AYAM est fermé. Les notifications Push natives du site ne sont pas incluses : elles nécessiteraient un service Push, des clés VAPID et un stockage persistant des abonnements.

## Notes

- Interface mobile uniquement, une seule page avec défilement.
- Thème clair/sombre : suit le réglage du système par défaut, avec bascule manuelle.
- Les préférences de rappel sont conservées localement sur l'appareil.
- Le calendrier affiche les dates grégoriennes et hégiriennes fournies par AlAdhan.
