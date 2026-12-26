# Pli Pli Hop !

La grande tournée du facteur en papier : un jeu de course en 3D, original, sans publicité et sans achat. 6 mondes, 30 niveaux, une tournée sans fin et un tournoi de 2 à 4 joueurs.

Ce dossier est le site complet. Il n'y a rien à fabriquer ni à installer sur le serveur.

## Mettre en ligne sur Netlify

1. Ouvrir https://app.netlify.com/drop et se connecter (le compte gratuit suffit).
2. Déposer ce dossier, ou le fichier zip.
3. L'adresse se change dans les réglages du projet.

Pour mettre à jour le jeu, déposer la nouvelle version du dossier dans le même projet.

## Mettre en ligne sur GitHub Pages

1. Créer un dépôt public et y envoyer tous les fichiers de ce dossier.
2. Dans le dépôt : Settings, Pages, « Deploy from a branch », branche `main`, dossier `/ (root)`, Save.
3. L'adresse est `https://VOTRE-NOM.github.io/NOM-DU-DEPOT/`.

## Installer sur une tablette

Ouvrir l'adresse du jeu, toucher Partager puis « Sur l'écran d'accueil ». Lancer le jeu une première fois depuis son icône avec le réseau. Le message « C'est prêt » confirme qu'il marche ensuite sans réseau.

## Fichiers

- `index.html` : le jeu entier (code, images, police et musiques fabriquées en direct)
- `sw.js` : garde le jeu sur l'appareil pour jouer sans réseau
- `manifest.webmanifest`, `icones/` : nom et icône de l'appli installée
- `_headers`, `netlify.toml` : réglages pour Netlify
- `LICENCES.txt` : licences de three.js (MIT) et de la police Grandstander (OFL)
