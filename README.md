# Zigzag, jeux de file

Site statique : aucun serveur, aucune compilation.

## Mise en ligne
1. Créer un dépôt public sur GitHub, par exemple `zigzag`.
2. Add file > Upload files : déposer tous les fichiers de ce dossier à la racine, puis Commit.
3. Settings > Pages > Deploy from a branch > `main`, `/ (root)` > Save.
4. Le site répond après une à deux minutes sur `https://VOTRE-COMPTE.github.io/zigzag/`.

## Modifier
- Les mots, énigmes et chansons sont au début du script de `index.html`.
- Les cartes pouvoirs de Pile Poil sont dans `POUV`, et leurs effets sur les points dans `gains` (`index.html`).
- Les vidéos du blind test automatique sont dans `VIDS` : le titre exact de la chanson, puis l'identifiant YouTube (après `v=` dans l'adresse).
- Les thèmes du blind test sont dans `themes.js`, une ligne par morceau : `identifiant YouTube|titre|artiste|autre réponse;autre réponse`.
- Les grilles du bingo, les missions secrètes et les écrans des jeux de cartes et de lettres sont dans `plus.js`. Les règles et l'ordinateur sont dans `cartes.js` (Coinche, Ça pique !) et `lettres.js` (Compte Triple, Compte Double).
- Les questions, les mots à deviner, les thèmes de finale et les règles de Chelem sont dans `chelem.js`, une ligne par élément.
- Les habitudes de jeu de l'ordinateur à la coinche (faire tomber les atouts, passer ses as, charger, appels) sont dans la fonction `usage` de `cartes.js`.
- Les mots et les règles de Mots espions sont dans `espions.js` (`FACILE`, `CORSE`, `PARC`), ses écrans dans `plus.js`.
- Les cinq jeux de société (À l'échelle, Indice unique, Stop ou encore, Petit Total, La Mine d'or) sont dans `societe.js` : thèmes dans `THEMES`, puis règles, ordinateur et écrans.
- Le blind test à la voix est dans `voix.js` : reconnaissance des réponses, règles de la table et micro. Ses écrans sont dans `plus.js`.
- Les jeux pour la voiture sont dans `route.js` : questions, vrai ou faux, nombres, histoires et mots, une ligne par élément. Le téléphone lit les textes avec la voix du système.
- Le tutoriel de coinche est dans `tuto.js` : huit leçons, une ligne par étape. Il s'ouvre directement avec `#tuto-coinche` au bout de l'adresse.
- L'aventure « Le phare des Veuves » est une page à part, `aventure.html`. Histoire, cartes, énigmes, indices et dessins sont dans `aventure-phare.js` (attention, il contient les solutions), le moteur dans `aventure.js`.
- Après une modification, augmenter le numéro `zigzag-13` au début de `sw.js`.

## Tables à plusieurs téléphones
Le téléphone qui crée la table mène la partie. Chacun donne son prénom en arrivant, et un bandeau prévient tout le monde (`annonce`, dans `plus.js`). On garde la même table en changeant de jeu.

Pour les jeux de cartes et de lettres, l'état complet circule. Pour les jeux de mots, chaque téléphone retrouve ses mots avec le code, et seul un petit état circule : manche, scores, joueurs (`TB`, dans `index.html`).

Sans réseau, les jeux de mots se jouent avec un QR code qui contient le code et les prénoms, par exemple `#LION45.1~Léa~Tom`. Chacun passe alors les manches sur son téléphone.

Les messages passent par des relais MQTT publics et gratuits, chiffrés avec le code de la table. Sans garantie de disponibilité : la liste est dans `BR`, au milieu de `plus.js`.

## Micro
Le blind test à la voix utilise la reconnaissance vocale du navigateur : Chrome et Samsung Internet sur Android, Safari sur iPhone. Le son est transcrit par le fabricant du navigateur (Google ou Apple). Zigzag ne reçoit que le texte et ne garde rien. Sans micro, on répond au clavier ou avec sa dictée.

## Sources
`mots.js` : dictionnaire tiré de an-array-of-french-words (MIT), Dicollecte (MPL 2.0) et wordfreq (CC BY-SA 4.0). Ce n'est pas un dictionnaire officiel de tournoi.

`qrcode.js` : qrcode-generator de Kazuhiko Arase, licence MIT.
