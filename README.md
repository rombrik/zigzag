# Zigzag, jeux de file

Site statique : aucun serveur, aucune compilation.

## Mise en ligne
1. Créer un dépôt public sur GitHub, par exemple `zigzag`.
2. Add file > Upload files : déposer tous les fichiers de ce dossier à la racine, puis Commit.
3. Settings > Pages > Deploy from a branch > `main`, `/ (root)` > Save.
4. Le site répond après une à deux minutes sur `https://VOTRE-COMPTE.github.io/zigzag/`.

## Modifier
- Les mots, énigmes et chansons sont au début du script de `index.html`.
- Les vidéos du blind test automatique sont dans `VIDS` : le titre exact de la chanson, puis l'identifiant YouTube (après `v=` dans l'adresse).
- Les thèmes du blind test sont dans `themes.js`, une ligne par morceau : `identifiant YouTube|titre|artiste|autre réponse;autre réponse`.
- Les grilles du bingo, les missions secrètes et les écrans des jeux de cartes et de lettres sont dans `plus.js`. Les règles et l'ordinateur sont dans `cartes.js` (Coinche, Ça pique !) et `lettres.js` (Compte Triple, Compte Double).
- Les questions, les mots à deviner, les thèmes de finale et les règles de Chelem sont dans `chelem.js`, une ligne par élément.
- Le tutoriel de coinche est dans `tuto.js` : une ligne par étape. Il s'ouvre directement avec `#tuto-coinche` au bout de l'adresse.
- Après une modification, augmenter le numéro `zigzag-6` au début de `sw.js`.

## Tables à plusieurs téléphones
Le téléphone qui crée la table mène la partie. Les messages passent par des relais MQTT publics et gratuits, chiffrés avec le code de la table. Sans garantie de disponibilité : la liste est dans `BR`, au milieu de `plus.js`.

## Sources
`mots.js` : dictionnaire tiré de an-array-of-french-words (MIT), Dicollecte (MPL 2.0) et wordfreq (CC BY-SA 4.0). Ce n'est pas un dictionnaire officiel de tournoi.

`qrcode.js` : qrcode-generator de Kazuhiko Arase, licence MIT.
