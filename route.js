// Jeux pour la voiture : le téléphone lit tout à voix haute, un passager touche l'écran, le conducteur ne fait que parler.
// Textes : une ligne par élément, étoile au début = plus difficile.
{
const li=s=>s.trim().split("\n").map(x=>x.trim()).filter(Boolean).map(x=>{const h=x[0]==="*",p=(h?x.slice(1):x).split("|");p.h=h;return p});
// question|réponse|petit plus
const QUIZ=li(`
Quel est le plus grand océan du monde ?|L'océan Pacifique|Il couvre près d'un tiers de la planète.
Combien de pattes a une araignée ?|Huit|Les insectes, eux, en ont six.
Quelle planète est surnommée la planète rouge ?|Mars|Sa couleur vient de la rouille.
Quel animal est le plus rapide sur la terre ferme ?|Le guépard|Il dépasse les 100 kilomètres heure, mais pas longtemps.
Dans quel pays se trouve la ville de Venise ?|L'Italie|
Quelle est la capitale de l'Espagne ?|Madrid|
Quel fruit utilise-t-on pour faire du guacamole ?|L'avocat|Oui, l'avocat est un fruit.
Qui a peint la Joconde ?|Léonard de Vinci|
Comment s'appelle le petit de la jument ?|Le poulain|
Comment s'appelle la maison des Inuits, faite de blocs de neige ?|L'igloo|
Quel est le plus grand animal du monde ?|La baleine bleue|Elle peut mesurer près de 30 mètres.
Combien de jours compte une année bissextile ?|366|
Quel gaz les plantes absorbent-elles pour grandir ?|Le dioxyde de carbone|On dit aussi le gaz carbonique.
Dans quel sport marque-t-on des essais ?|Le rugby|
Quel héros vole aux riches pour donner aux pauvres ?|Robin des Bois|
Quel est le meilleur ami d'Astérix ?|Obélix|
Comment s'appelle le chien d'Obélix ?|Idéfix|
Quel insecte fabrique le miel ?|L'abeille|
Quelle est la capitale de l'Allemagne ?|Berlin|
De quelle couleur est l'émeraude ?|Verte|
Combien de côtés a un hexagone ?|Six|
Quel fleuve traverse Paris ?|La Seine|
Quel fleuve traverse Lyon avec la Saône ?|Le Rhône|
Quel oiseau est le symbole de la paix ?|La colombe|
Quel pays a le kangourou pour emblème ?|L'Australie|
Quel est l'ingrédient principal du houmous ?|Le pois chiche|
Quel instrument a des touches noires et blanches ?|Le piano|L'accordéon à clavier compte aussi.
Quelle étoile est la plus proche de la Terre ?|Le Soleil|
Quel métal est liquide à température ambiante ?|Le mercure|
Combien y a-t-il de joueurs d'une équipe de football sur le terrain ?|Onze|
Comment s'appelle le sorcier à lunettes et à cicatrice en forme d'éclair ?|Harry Potter|
Quel dessert italien contient du café et du mascarpone ?|Le tiramisu|
Quel animal dort la tête en bas ?|La chauve-souris|
Quelle ville française est célèbre pour son pont à moitié détruit et sa chanson ?|Avignon|
Quel est le pays des pharaons et des pyramides de Gizeh ?|L'Égypte|
Quel est le contraire du mot « rare » ?|Fréquent|Courant est accepté.
Que fabrique un luthier ?|Des instruments à cordes|Violons ou guitares, par exemple.
Quel personnage a un nez qui s'allonge quand il ment ?|Pinocchio|
Quelle est la monnaie du Japon ?|Le yen|
Dans quelle ville se trouve la statue de la Liberté offerte par la France ?|New York|
Quel roi de France était surnommé le Roi-Soleil ?|Louis XIV|
Quel est le pluriel du mot « cheval » ?|Chevaux|
Quelle est la plus haute montagne du monde ?|L'Everest|
Avec quoi mesure-t-on la température ?|Un thermomètre|
Quel continent est entièrement autour du pôle Sud ?|L'Antarctique|
Combien de zéros y a-t-il dans un million ?|Six|
Quel dinosaure avait de tout petits bras et d'énormes dents ?|Le tyrannosaure|
Quelle ville accueille le siège du Parlement européen, en Alsace ?|Strasbourg|
Combien de cordes a un violon ?|Quatre|
Quelle est la note de musique entre fa et la ?|Sol|
Quel fromage à trous fait-on souvent goûter aux souris dans les dessins animés ?|L'emmental|Le gruyère français a aussi de petits trous.
Quel est le plus petit pays du monde ?|Le Vatican|
Quel animal change de couleur selon son humeur ?|Le caméléon|
*Quelle est la capitale de l'Australie ?|Canberra|Ce n'est ni Sydney ni Melbourne.
*Quelle est la capitale du Canada ?|Ottawa|
*Qui a écrit Les Misérables ?|Victor Hugo|
*Quel est le symbole chimique de l'or ?|A, u|Du latin aurum.
*En quelle année est tombé le mur de Berlin ?|1989|
*Quel pays a la forme d'une botte ?|L'Italie|
*Quel est l'os le plus long du corps humain ?|Le fémur|
*Quelle planète est la plus grande du système solaire ?|Jupiter|
*Qui a découvert la pénicilline ?|Alexander Fleming|C'était en 1928.
*Quel peintre a coupé une partie de son oreille ?|Vincent van Gogh|
*Quel est le plus long fleuve de France ?|La Loire|
*Quelle est la capitale de la Turquie ?|Ankara|Ce n'est pas Istanbul.
*Qui a composé Les Quatre Saisons ?|Vivaldi|
*Combien de points vaut un essai au rugby à quinze, sans la transformation ?|Cinq|
*Quel philosophe grec a bu la ciguë ?|Socrate|
*Quel organe produit l'insuline ?|Le pancréas|
*Quelle fleur donne le safran ?|Le crocus|
*Dans quelle ville se trouve le tableau La Naissance de Vénus, de Botticelli ?|Florence|Au musée des Offices.
*Quel écrivain a créé le capitaine Nemo ?|Jules Verne|
*Quel est le seul mammifère capable de vraiment voler ?|La chauve-souris|
*Quelle reine a été l'épouse de Louis XVI ?|Marie-Antoinette|
*Quelle est la capitale de la Suisse ?|Berne|Officiellement, on dit « ville fédérale ».
*Combien de cœurs a une pieuvre ?|Trois|Et son sang est bleu.
*Quel détroit sépare l'Espagne du Maroc ?|Le détroit de Gibraltar|
*Quel gaz est le plus présent dans l'air que nous respirons ?|L'azote|Environ 78 pour cent.
*Quel pays a inventé le jeu de go ?|La Chine|
*Quelle bataille Napoléon a-t-il perdue en Belgique, en 1815 ?|Waterloo|
*Comment appelle-t-on un mot qui se lit dans les deux sens, comme « kayak » ?|Un palindrome|
*Quelle mer sépare l'Europe de l'Afrique ?|La Méditerranée|
*Quel sport pratiquait Zinédine Zidane ?|Le football|
*Quel est le nom du cheval d'Alexandre le Grand ?|Bucéphale|
*Quel est le plus grand désert chaud du monde ?|Le Sahara|
*Quelle scientifique a reçu deux prix Nobel, en physique et en chimie ?|Marie Curie|
*Quel est le plat hongrois à base de bœuf et de paprika ?|Le goulache|
*Combien font 7 fois 8 ?|56|
*Quel département porte le numéro 42 ?|La Loire|
*Quel département porte le numéro 29 ?|Le Finistère|
*Quel animal est représenté sur le logo de Ferrari ?|Un cheval cabré|
*Quel chanteur était la voix du groupe Queen ?|Freddie Mercury|
*Quel fruit sec trouve-t-on au centre d'un Ferrero Rocher ?|La noisette|
*Combien de temps met la lumière du Soleil pour arriver jusqu'à nous, à une minute près ?|Huit minutes|
*Quelle ville était ensevelie avec Herculanum par le Vésuve ?|Pompéi|
*Qui était la déesse grecque de la sagesse ?|Athéna|
`);
// affirmation|V ou F|explication
const VF=li(`
Les autruches mettent la tête dans le sable quand elles ont peur.|F|Elles baissent la tête pour s'occuper de leurs œufs, posés au sol.
La tour Eiffel est plus haute en été qu'en hiver.|V|La chaleur dilate le métal, de plusieurs centimètres.
Un poisson rouge n'a que trois secondes de mémoire.|F|Il peut se souvenir pendant des mois.
La banane est une baie, au sens des botanistes.|V|Et la fraise n'en est pas une.
La Grande Muraille de Chine se voit à l'œil nu depuis la Lune.|F|Elle est bien trop étroite.
Une journée sur Vénus dure plus longtemps qu'une année sur Vénus.|V|Elle tourne très lentement sur elle-même.
Les chauves-souris sont aveugles.|F|Elles voient, et s'aident aussi des échos.
Le miel peut se conserver des années sans pourrir.|V|Il est trop sucré et trop sec pour les microbes.
La foudre ne tombe jamais deux fois au même endroit.|F|La tour Eiffel la reçoit plusieurs fois par an.
Les croissants ont été inventés en Bretagne.|F|Leur ancêtre est le kipferl, venu d'Autriche.
Les escargots ont des dents.|V|Des milliers, toutes petites, sur la langue.
Un caméléon a une langue plus longue que son corps.|V|C'est vrai pour beaucoup d'espèces.
Napoléon était minuscule pour son époque.|F|Il mesurait environ 1 mètre 69, plutôt dans la moyenne haute.
Les ours polaires mangent des manchots.|F|Les ours vivent au nord, les manchots au sud.
Le son va plus vite dans l'eau que dans l'air.|V|Environ quatre fois plus vite.
Les Vikings portaient des casques à cornes au combat.|F|C'est une invention d'artistes du dix-neuvième siècle.
La girafe a autant de vertèbres dans le cou que nous.|V|Sept, mais très longues.
Les crottes de wombat sont en forme de cube.|V|Cet animal australien est le seul connu à faire ça.
Le Mont-Saint-Michel est en Bretagne.|F|Il est en Normandie.
On n'utilise que dix pour cent de notre cerveau.|F|On l'utilise en entier.
Le cœur d'une crevette se trouve dans sa tête.|V|Ou juste derrière, dans la partie que l'on prend pour la tête.
Les taureaux sont énervés par la couleur rouge.|F|C'est le mouvement de la cape qui les attire.
Il existe un village nommé Y, en France.|V|Il est dans la Somme.
La Russie est plus grande que Pluton.|F|C'est très proche : environ 17 millions de kilomètres carrés, juste sous la surface de Pluton.
Les flamants sont roses à cause de ce qu'ils mangent.|V|Des algues et de petites crevettes.
Un éternuement peut faire sortir les yeux de leurs orbites.|F|Rassurez-vous, ils tiennent bien.
Les loutres de mer se tiennent parfois la patte en dormant.|V|Pour ne pas dériver.
Les frites ont été inventées par les Romains.|F|La pomme de terre est arrivée d'Amérique bien plus tard.
Le Soleil est une étoile.|V|Il paraît gros parce qu'il est proche.
La Suisse a une marine de guerre.|F|Elle a en revanche des bateaux militaires sur ses lacs.
Un marathon fait exactement quarante kilomètres.|F|42 kilomètres et 195 mètres.
Il y a des volcans éteints en Auvergne.|V|La chaîne des Puys en compte environ 80.
La tomate est un fruit.|V|Pour les botanistes, oui. Pour le cuisinier, c'est un légume.
Les cheveux et les ongles continuent de pousser après la mort.|F|C'est la peau qui se rétracte.
Le drapeau suisse est carré.|V|Comme celui du Vatican.
Les abeilles meurent toujours après avoir piqué.|F|L'abeille à miel, souvent. Beaucoup d'autres espèces, non.
`);
// question|réponse|unité dite après le nombre
const NOMBRES=li(`
Combien mesure la tour Eiffel avec ses antennes, en mètres ?|330|mètres
Combien d'os a un adulte ?|206|os
Combien de touches a un piano classique ?|88|touches
Combien de cartes y a-t-il dans un jeu de tarot ?|78|cartes
Combien de cases a un échiquier ?|64|cases
Combien de départements y a-t-il en France, outre-mer compris ?|101|départements
Combien de pays compte l'Union européenne ?|27|pays
Combien de secondes y a-t-il dans une journée ?|86400|secondes
Quelle est l'altitude de l'Everest, en mètres ?|8849|mètres
Quelle est la longueur de la Loire, en kilomètres ?|1006|kilomètres environ
Quelle est la distance moyenne de la Terre à la Lune, en kilomètres ?|384400|kilomètres
Combien de kilomètres fait le tour de la Terre à l'équateur ?|40075|kilomètres
En quelle année le Titanic a-t-il coulé ?|1912|
En quelle année la tour Eiffel a-t-elle été inaugurée ?|1889|
En quelle année l'homme a-t-il marché sur la Lune pour la première fois ?|1969|
En quelle année les pièces en euros sont-elles arrivées dans nos poches ?|2002|
En quelle année le premier iPhone est-il sorti ?|2007|
En quelle année est paru le premier Harry Potter, en anglais ?|1997|
En quelle année le tunnel sous la Manche a-t-il été inauguré ?|1994|
Quelle est la longueur du tunnel sous la Manche, en kilomètres ?|50|kilomètres environ
Quelle est la hauteur totale du viaduc de Millau, en mètres ?|343|mètres
Quel est le record de vitesse du TGV, en kilomètres heure ?|575|kilomètres heure environ
Combien de mois dure la grossesse d'une éléphante ?|22|mois environ
Jusqu'à quel âge a vécu Jeanne Calment ?|122|ans
Pendant combien d'années Louis XIV a-t-il été roi ?|72|ans
Combien y a-t-il de marches jusqu'au sommet de la tour Eiffel ?|1665|marches
Combien mesure la tour Burj Khalifa, à Dubaï, en mètres ?|828|mètres
En quelle année Tintin est-il apparu pour la première fois ?|1929|
En quelle année est paru le premier album d'Astérix ?|1961|
En quelle année Disneyland Paris a-t-il ouvert ?|1992|
En quelle année Europa-Park a-t-il ouvert ?|1975|
Quelle est la hauteur du Silver Star, à Europa-Park, en mètres ?|73|mètres
Combien d'étoiles y a-t-il sur le drapeau des États-Unis ?|50|étoiles
Combien de cordes a une grande harpe de concert ?|47|cordes
Combien de pays y a-t-il en Afrique, d'après l'ONU ?|54|pays
Quelle est la température à la surface du Soleil, en degrés ?|5500|degrés environ
Combien mesure la statue de la Liberté de New York avec son socle, en mètres ?|93|mètres
En quelle année Christophe Colomb a-t-il atteint l'Amérique ?|1492|
En quelle année a eu lieu la prise de la Bastille ?|1789|
En quelle année Charlemagne a-t-il été couronné empereur ?|800|
Combien de dents a un adulte, avec les dents de sagesse ?|32|dents
Combien de minutes dure un match de rugby, sans les arrêts ?|80|minutes
Combien de minutes y a-t-il dans une semaine ?|10080|minutes
Combien de fuseaux horaires la France utilise-t-elle avec tous ses territoires ?|12|fuseaux
Combien d'années dure un mandat de sénateur en France ?|6|ans
En quelle année est sorti le premier film Star Wars ?|1977|
En quelle année les femmes ont-elles obtenu le droit de vote en France ?|1944|
En quelle année la France a-t-elle gagné sa première Coupe du monde de football ?|1998|
Combien de lettres compte le mot « anticonstitutionnellement » ?|25|lettres
Combien de points y a-t-il en tout sur un dé à six faces ?|21|points
`);
// titre|histoire|indice|solution
const MYST=li(`
Le client pressé|Un homme entre dans un café et demande un verre d'eau. Le serveur pousse un grand cri. L'homme dit merci et s'en va, très content. Pourquoi ?|L'homme n'avait pas vraiment soif.|Il avait le hoquet. Le serveur l'a compris et lui a fait peur pour le guérir.
L'ascenseur|Une petite fille habite au dixième étage. Le matin, elle descend en ascenseur jusqu'en bas. Le soir, elle monte jusqu'au sixième et finit à pied. Sauf les jours de pluie, où elle monte jusqu'au dixième. Pourquoi ?|Les jours de pluie, elle a quelque chose dans la main.|Elle est trop petite pour atteindre le bouton du dixième. Les jours de pluie, elle appuie dessus avec son parapluie.
Le champ|Au milieu d'un champ, au printemps, on trouve une carotte, un vieux chapeau et deux boutons. Personne ne les a jetés là. Que s'est-il passé ?|Il faisait beaucoup plus froid quelques semaines avant.|C'était un bonhomme de neige. Il a fondu.
Pile à l'heure|Deux personnes jouent cinq parties d'échecs. Chacune en gagne cinq. Aucune ne triche, et il n'y a pas de partie nulle. Comment est-ce possible ?|Relisez bien : que sait-on des deux joueurs ?|Elles ne jouaient pas l'une contre l'autre.
La panne|Un homme pousse sa voiture jusqu'à un hôtel. En arrivant, il perd tout son argent. Que s'est-il passé ?|La voiture est vraiment toute petite.|Il joue au Monopoly.
Dans le noir|Une femme lit tranquillement dans une pièce totalement noire. Pas de lampe, pas de bougie, pas d'écran. Comment fait-elle ?|Elle ne se sert pas de ses yeux.|Elle est aveugle et lit en braille.
Le camion coincé|Un camion est coincé sous un pont, trop haut de deux centimètres. Les pompiers cherchent pendant des heures. Une enfant passe et trouve la solution en dix secondes. Laquelle ?|Regardez plutôt en bas qu'en haut.|Dégonfler un peu les pneus.
Le plongeon|Une femme saute d'un immeuble de vingt étages, sans parachute ni filet. Elle se relève sans une égratignure. Pourquoi ?|On ne sait pas d'où elle a sauté exactement.|Elle a sauté de la fenêtre du rez-de-chaussée.
L'anniversaire|Avant-hier, Hugo avait dix ans. L'année prochaine, il en aura treize. Comment est-ce possible ?|Deux dates très proches l'une de l'autre comptent.|On est le premier janvier, et son anniversaire est le 31 décembre. Avant-hier il avait 10 ans, hier 11, il en aura 12 cette année et 13 l'année prochaine.
Sous la pluie|Un homme marche une heure sous une pluie battante, sans parapluie, sans capuche et sans chapeau. Pas un seul de ses cheveux n'est mouillé. Pourquoi ?|Observez bien l'homme.|Il est chauve.
La photo|Un homme regarde un portrait et dit : je n'ai ni frère ni sœur, mais le père de cet homme est le fils de mon père. Qui est sur le portrait ?|Qui est « le fils de mon père » s'il n'a pas de frère ?|Son propre fils.
Les jumelles qui n'en sont pas|Deux filles sont nées le même jour, la même année, de la même mère et du même père. Pourtant, elles ne sont pas jumelles. Pourquoi ?|Elles ne sont pas venues seules.|Ce sont des triplées. Il y a un troisième enfant.
Le gardien|Un gardien de nuit dit à son patron : ne prenez pas l'avion demain, j'ai rêvé cette nuit qu'il aurait un problème. Il avait raison. Le patron le remercie, puis le renvoie. Pourquoi ?|Pensez au métier de cet homme.|S'il a rêvé, c'est qu'il dormait pendant son travail.
Le restaurant|Deux pères et deux fils vont au restaurant. Chacun mange une pizza entière. Pourtant, on n'a servi que trois pizzas. Pourquoi ?|Une même personne peut avoir deux rôles.|Ils sont trois : un grand-père, un père et son fils.
La traversée|Un homme marche sur un lac pendant deux heures, sans bateau et sans se mouiller. Ce n'est pas un magicien. Comment fait-il ?|Quelle saison est-ce ?|Le lac est gelé.
Le musée|Une femme entre dans un musée, met un tableau célèbre sous son bras et sort devant les gardiens. Personne ne l'arrête, et elle ne travaille pas là. Pourquoi ?|Elle est passée par une autre pièce, avec une caisse.|C'est une affiche, achetée à la boutique du musée.
Le silence|Dans une grande salle pleine de monde, un homme agite un bâton. Quand il s'arrête, tout devient silencieux, puis des centaines de personnes tapent des mains. Qui est-il ?|Il tourne le dos au public.|C'est un chef d'orchestre.
L'homme masqué|Un homme masqué attend. Un autre homme court vers lui aussi vite que possible. Quand il arrive, il est furieux d'avoir perdu. Où sont-ils ?|C'est un sport américain.|Sur un terrain de baseball. L'homme masqué est le receveur, et il avait la balle.
La boîte|Plus on enlève de choses, plus elle devient grande. Un chien vient d'en faire une dans le jardin, et le voisin est furieux. Qu'est-ce que c'est ?|On peut tomber dedans.|Un trou.
Le réveil|Une femme appelle la chambre voisine de son hôtel au milieu de la nuit. Quelqu'un répond. Elle raccroche sans parler et s'endort aussitôt. Pourquoi ?|Elle n'arrivait pas à dormir à cause d'un bruit.|Son voisin ronflait. En le réveillant, elle a arrêté le bruit.
Le chauffeur|Un chauffeur de taxi prend un sens interdit devant une policière. Elle le regarde, lui sourit et le laisse passer. Pourquoi ?|Comment se déplaçait-il ?|Il était à pied.
`);
const CLAND="cornichon,parapluie,girafe,trampoline,dentiste,sorcière,fromage de chèvre,pingouin,aspirateur,moustache,Napoléon,chaussette,volcan,saxophone,escargot,ketchup,licorne,brouette,karaté,confiture,pharaon,tondeuse,castor,piscine,pyjama,boomerang,raclette,cactus,trompette,sous-marin,grand-mère,marmotte,perruque,yaourt,dinosaure,échelle,pastèque,cowboy,toboggan,savon,hérisson,champignon,accordéon,poubelle,astronaute,moutarde,baignoire,pirate,hibou,lasagnes,mammouth,tournevis,coccinelle,carnaval,radis,chameau,banquise,crêpe,vampire,bigoudi".split(",");
const SUJETS="les vacances idéales,le pire repas de votre vie,ce que vous feriez avec un million d'euros,l'école,les animaux de la famille,la maison de vos rêves,votre plus grosse bêtise,ce que vous mangerez en arrivant,le meilleur manège du monde,les films à voir en famille,les super-pouvoirs utiles,le métier de vos rêves,les cadeaux ratés,ce que vous emporteriez sur une île déserte,le futur dans cent ans,vos souvenirs de voyage".split(",");
const NON=li(`
Tu es bien installé, là ?
Tu as déjà mangé une araignée ?
Tu t'appelles bien Gérard ?
Tu es sûr ?
Il fait beau aujourd'hui ?
Tu aimes les épinards ?
Tu as déjà menti à quelqu'un dans cette voiture ?
Tu entends bien ma voix ?
Deux et deux font quatre, d'accord ?
Tu sais nager ?
Tu as répondu trop vite, là, tu ne trouves pas ?
Tu ronfles la nuit ?
Tu voudrais une glace ?
Tu as déjà vu un fantôme ?
On est bientôt arrivés ?
Tu chantes sous la douche ?
Tu préfères le chocolat, hein ?
Tu triches un petit peu au Monopoly ?
Tu as un chameau à la maison ?
Tu hésites, là ?
Tu as compris la règle ?
Tu voudrais recommencer ?
Tu es allé sur la Lune ?
Tu te laves les dents tous les soirs ?
Tu as peur des clowns ?
Je t'ai déjà posé cette question ?
Tu sais faire du vélo ?
Tu as oublié quelque chose à la maison ?
Tu veux que j'arrête ?
Tu es plus fort que les autres à ce jeu ?
Tu as déjà mis tes chaussettes à l'envers ?
Tu parles chinois ?
Tu aimes ma voix ?
Tu es déjà tombé de ton lit ?
C'est bien ton vrai nez ?
Tu as faim ?
Tu voudrais vivre dans un château ?
Tu as déjà mangé des croquettes pour chien ?
Tu trouves ça facile ?
Tu as déjà embrassé une grenouille ?
Tu veux un indice ?
Tu connais la chanson du lapin ?
Tu te souviens de ma première question ?
Tu as déjà raté un train ?
Tu sais siffler ?
Tu es fatigué ?
Tu as dit le mot interdit, non ?
Tu trouves que je parle trop ?
`);

window.ZROUTE=Z=>{
const{V,A,GAMES,$,esc,seg,fs,top,hold,render,save,wake,gens,partir,ajoute,mix}=Z;
const N={rq:"Radio quiz",rj:"Au plus près",rh:"Histoires louches",rm:"Mots clandestins",rn:"Ni oui ni non"},IDS=Object.keys(N);
const MINI={rq:1,rj:2,rh:2,rm:2,rn:2};
const base=`<li><b>Un passager tient le téléphone.</b> Le conducteur écoute et parle, il ne touche et ne regarde jamais l'écran.</li><li>Un passage délicat sur la route ? Touchez <b>Silence</b>.</li>`,son=`<p>Reliez ce téléphone au Bluetooth de la voiture pour que tout le monde entende.</p>`;
GAMES.push(
{id:"rq",cat:"route",n:N.rq,d:"Le téléphone pose les questions dans les haut-parleurs.",w:"1 à 8 joueurs, le conducteur aussi",r:`<ul>${base}<li><b>Avec les points :</b> chaque question est pour un joueur. S'il se trompe, les autres peuvent répondre. On touche le nom de celui qui a trouvé : 1 point.</li><li><b>En continu :</b> le téléphone enchaîne questions et réponses tout seul, comme à la radio. Personne n'a rien à toucher.</li></ul>${son}`},
{id:"rj",cat:"route",n:N.rj,d:"Une question, un nombre chacun. Le plus proche gagne.",w:"2 à 8 joueurs, le conducteur aussi",r:`<ul>${base}<li>Chacun dit un nombre à voix haute. Le passager les note, y compris celui du conducteur.</li><li>Le plus proche marque 1 point, ou 2 s'il tombe pile. À égalité, chacun marque.</li></ul>${son}`},
{id:"rh",cat:"route",n:N.rh,d:"Une histoire bizarre à éclaircir par oui ou non.",w:"2 à 8 joueurs, le conducteur enquête",r:`<ul>${base}<li>Le téléphone raconte une histoire étrange. Un passager, le gardien, lit la solution en secret.</li><li>Les autres lui posent des questions. Il répond seulement par <b>oui</b>, <b>non</b> ou <b>sans importance</b>.</li><li>Celui qui comprend l'histoire marque 2 points, ou 1 si l'indice a servi. Si personne ne trouve, le gardien marque 1 point.</li></ul>${son}`},
{id:"rm",cat:"route",n:N.rm,d:"Glisse ton mot secret sans alerter le conducteur.",w:"2 à 8 joueurs, le conducteur est le détective",r:`<ul>${base}<li>Chaque passager reçoit un mot secret. Passez-vous le téléphone, sans le montrer.</li><li>Le téléphone lance un sujet de conversation. Chacun essaie de placer son mot l'air de rien.</li><li><b>Placé :</b> dix secondes après, personne n'a rien remarqué. 2 points pour le passager.</li><li><b>Démasqué :</b> le conducteur a dit « Clandestin ! » et le bon mot. 2 points pour lui.</li><li>Le conducteur a droit à trois fausses alertes par manche.</li></ul>${son}`},
{id:"rn",cat:"route",n:N.rn,d:"Le téléphone t'interroge. Deux mots sont interdits.",w:"2 à 8 joueurs, le conducteur aussi",r:`<ul>${base}<li>Chacun son tour, on répond aux questions du téléphone sans dire « oui » ni « non ». « Ouais » et « nan » comptent aussi, et il faut répondre vite.</li><li>Un passager touche « Question suivante » après chaque réponse, ou « Perdu ! ».</li><li>1 point par question réussie, 10 au plus.</li></ul>${son}`});
const css=document.createElement("style");css.textContent=`
body[data-g=rq]{--bg:#0b4f8a;--ink:#fff;--soft:#083b68;--on:#ffc629;--onink:#2f1440}
body[data-g=rj]{--bg:#ffd76a;--ink:#2f1440;--soft:#f2c040;--on:#2f1440;--onink:#fff}
body[data-g=rh]{--bg:#33305e;--ink:#fff;--soft:#474380;--on:#ffc629;--onink:#2f1440}
body[data-g=rm]{--bg:#1f6b5c;--ink:#fff;--soft:#165044;--on:#fff;--onink:#165044}
body[data-g=rn]{--bg:#b3262e;--ink:#fff;--soft:#8c1a21;--on:#fff;--onink:#8c1a21}
.g-rq{background:#0b4f8a}.game.g-rj{background:#ffd76a;color:#2f1440}.g-rh{background:#33305e}.g-rm{background:#1f6b5c}.g-rn{background:#b3262e}.game.g-rb{background:#8ce0b4;color:#2f1440}
.rt{font-size:23px;font-weight:600;line-height:1.35}.rr{font:400 34px/1.1 "Lilita One",sans-serif}
.rnb{display:grid;grid-template-columns:1fr 130px;gap:8px;align-items:center}`;document.head.append(css);

// ---------- État ----------
// S.ro : g = jeu affiché, j = parties en cours, tas = éléments restants (pas de répétition d'une partie à l'autre)
const Ro=()=>{const r=Z.S.ro??={};r.j??={};r.tas??={};r.o={voix:1,niv:1,vf:1,suite:0,...r.o};return r},J=()=>Ro().j[Ro().g];
const LISTE={quiz:()=>QUIZ,vf:()=>VF,nb:()=>NOMBRES,my:()=>MYST,cl:()=>CLAND,su:()=>SUJETS,no:()=>NON};
const pioche=(k,ok)=>{const L=LISTE[k](),t=Ro().tas;let l=(t[k]||[]).filter(i=>i<L.length);let i=l.findIndex(x=>!ok||ok(L[x]));
 if(i<0){l=l.concat(mix(L.map((_,x)=>x).filter(x=>!l.includes(x))));i=l.findIndex(x=>!ok||ok(L[x]))}const[x]=l.splice(i,1);t[k]=l;return x};
const conduc=()=>{const l=Z.S.set.names,c=Ro().o.cond;return c===""&&Ro().g!=="rm"?"":l.includes(c)?c:l[0]||""};

// ---------- Voix ----------
const sy=window.speechSynthesis;let tour=0,tm=0,garde=[];
const voixFr=()=>{const l=(sy?.getVoices()||[]).filter(v=>/^fr/i.test(v.lang)),f=l.filter(v=>/^fr[-_]FR/i.test(v.lang)),c=f.length?f:l;return c.find(v=>v.localService)||c[0]};
try{sy?.getVoices()}catch{}
const tais=()=>{tour++;clearTimeout(tm);tm=0;garde=[];try{sy?.cancel()}catch{}};
// Lit les phrases une par une, puis appelle « fin ». Sans voix, « fin » arrive après un temps de lecture.
const dis=(txt,fin)=>{const occ=sy?.speaking||sy?.pending;tais();const n=tour,ph=(String(txt).replace(/[«»]/g,"").match(/[^.!?…]+[.!?…]*/g)||[]).map(x=>x.trim()).filter(x=>/[\wÀ-ÿ]/.test(x)),lent=ph.join(" ").length*75+900;
 if(!Ro().o.voix||!sy){if(fin)tm=setTimeout(()=>n===tour&&fin(),lent);return}
 let i=0;const suite=()=>{if(n!==tour)return;clearTimeout(tm);if(i>=ph.length){fin?.();return}const u=new SpeechSynthesisUtterance(ph[i++]);let ok=0;const f=()=>{if(!ok){ok=1;suite()}};u.lang="fr-FR";const v=voixFr();if(v)u.voice=v;u.rate=.97;u.onend=f;u.onerror=f;garde.push(u);
  // Certains téléphones ne signalent jamais la fin d'une phrase
  tm=setTimeout(f,u.text.length*130+5000);sy.speak(u)};
 // iPhone : la première phrase doit partir pendant le toucher
 if(occ)setTimeout(suite,60);else suite()};
const attends=(s,f)=>{const n=tour;tm=setTimeout(()=>n===tour&&f(),s*1000)};

// ---------- Morceaux d'écran ----------
const jeu=()=>Ro().g,scores=j=>{const mx=Math.max(...j.sc);return`<div class="score">${j.names.map((n,i)=>`<div class="${mx&&j.sc[i]===mx?"lead":""}">${esc(n)}${n===j.cond?" 🚗":""}<b>${j.sc[i]}</b></div>`).join("")}</div>`};
const go=(t,a,v)=>`<button class="go" data-a="${a}" ${v!=null?`data-v="${v}"`:""}>${t}</button>`;
const barre=()=>`<div class="two"><button data-a="rrep">Répéter</button><button data-a="rsil">Silence</button></div>`;
const qui=(t,l,a)=>fs(t,`<div class="seg q">${l.map(([i,n])=>`<button data-a="${a}" data-v="${i}">${esc(n)}</button>`).join("")}</div>`);
const bas=j=>`<div class="two"><button data-a="rann" ${j.av?"":"disabled"}>Annuler</button><button data-a="rfin">Finir la partie</button></div>`;
const tous=j=>j.names.map((n,i)=>[i,n]),lu=t=>`<div class="info"><p class="rt">${esc(t)}</p></div>`;
const tourDe=j=>j.names[(j.r-1)%j.names.length];
const passagers=j=>j.names.map((n,i)=>[i,n]).filter(([,n])=>n!==j.cond);
const gardien=j=>{const l=passagers(j);return l[(j.r-1)%l.length]};
const rep=j=>j.vf?(VF[j.i][1]==="V"?"Vrai":"Faux"):QUIZ[j.i][1];
const plus=j=>(j.vf?VF[j.i]:QUIZ[j.i])[2]||"";
const quest=j=>(j.vf?"Vrai ou faux ? ":"")+(j.vf?VF[j.i]:QUIZ[j.i])[0];

// Ce que dit le téléphone à cette étape
const texte=j=>{const g=jeu();
 if(j.ph==="fin"){const mx=Math.max(...j.sc),w=j.names.filter((_,i)=>j.sc[i]===mx);return mx?`La partie est finie. ${w.length>1?"Égalité entre "+w.join(" et "):"Bravo "+w[0]} ! ${mx} point${mx>1?"s":""}.`:"La partie est finie. Personne n'a marqué."}
 if(g==="rq")return j.ph==="q"?(j.suite?"Question suivante. ":`Question pour ${tourDe(j)}. `)+quest(j):`La réponse était : ${rep(j)}. ${plus(j)}`;
 if(g==="rj"){const q=NOMBRES[j.i];return j.ph==="q"?`Question ${j.r}. ${q[0]} ${tourDe(j)}, tu commences.`:`La réponse était : ${(q[1]+" "+q[2]).trim()}. ${j.w.length?(j.w.length>1?"Les plus proches : ":"Le plus proche : ")+j.w.map(i=>j.names[i]).join(" et ")+(j.pile?", pile dessus !":"."):""}`}
 if(g==="rh"){const m=MYST[j.i];return j.ph==="a"?`Voici la solution. ${m[3]}`:j.dit==="ind"?`Voici l'indice. ${m[2]}`:`Voici l'histoire. ${m[0]}. ${m[1]}`}
 if(g==="rm")return j.ph==="parle"?`Attention, les clandestins sont à bord. Parlez de ce sujet : ${SUJETS[j.su]}.`:"";
 if(g==="rn")return j.ph==="pret"?`C'est au tour de ${tourDe(j)}. Ni oui, ni non.`:j.ph==="q"?`${NON[j.i][0]}`:`Terminé pour ${tourDe(j)}. ${j.ok} point${j.ok>1?"s":""}.`;return""};
const parle=fin=>{const j=J();if(j)dis(texte(j),fin)};
// Radio quiz en continu : question, douze secondes, réponse, question suivante
const enchaine=()=>{const j=J();if(!j?.suite||j.pause||Z.S.v!=="rjeu"||jeu()!=="rq")return;parle(()=>attends(j.ph==="q"?12:4,()=>{if(Z.S.v!=="rjeu"||J()!==j||j.pause)return;if(j.ph==="q")j.ph="a";else suivant(j);render();enchaine()}))};
const suivant=j=>{const o=Ro().o,g=jeu();j.r++;j.dit="";
 if(g==="rq"){j.vf=o.vf===2||o.vf===1&&Math.random()<.3;const niv=q=>o.niv===1||(o.niv===0?!q.h:q.h);j.i=pioche(j.vf?"vf":"quiz",j.vf?null:niv);j.ph="q"}
 if(g==="rj"){j.i=pioche("nb");j.n={};j.w=[];j.pile=0;j.ph="q"}
 if(g==="rh"){j.i=pioche("my");j.ind=0;j.ph="q"}
 if(g==="rm"){j.mots={};j.fait={};j.al=0;for(const[i]of passagers(j))j.mots[i]=pioche("cl");j.su=pioche("su");j.k=0;j.ph="mots"}
 if(g==="rn"){j.ok=0;j.ph="pret"}};
const garderAvant=j=>{const{av,...x}=j;j.av=JSON.stringify(x)};

// ---------- Écrans ----------
V.rset=()=>{const g=jeu(),o=Ro().o,l=Z.S.set.names,c=conduc(),j=Ro().j[g];let h=top(N[g]);
 if(j&&j.ph!=="fin")h+=go("Reprendre la partie","rrp")+`<p>Ou commencez-en une nouvelle :</p>`;
 h+=gens(l,MINI[g],8,g==="rm"||g==="rh"?"Ajoutez tout le monde, le conducteur aussi.":"Le conducteur joue aussi. Touche un prénom pour le retirer.");
 if(l.length)h+=fs("Qui conduit ?",`<div class="seg q">${l.map(n=>`<button data-a="rcond" data-v="${esc(n)}" class="${n===c?"on":""}" aria-pressed="${n===c}">${esc(n)}</button>`).join("")}${g==="rm"?"":`<button data-a="rcond" data-v="" class="${c===""?"on":""}" aria-pressed="${c===""}">Personne</button>`}</div>`);
 if(g==="rq")h+=fs("Partie",seg("r.suite",[[0,"Avec les points"],[1,"En continu, comme la radio"]],o.suite,"q"))+fs("Questions",seg("r.vf",[[1,"Mélange"],[0,"Quiz"],[2,"Vrai ou faux"]],o.vf))+(o.vf===2?"":fs("Niveau",seg("r.niv",[[0,"Facile"],[1,"Mélange"],[2,"Difficile"]],o.niv)));
 h+=fs("Voix du téléphone",seg("r.voix",[[1,"Oui, dans la voiture"],[0,"Non, un passager lit"]],o.voix,"q"));
 if(o.voix)h+=sy?`<button data-a="ressai">Essayer le son</button>`:`<p>Ce navigateur ne sait pas lire à voix haute. Un passager lira les textes.</p>`;
 return h+partir("rgo",MINI[g],l)};
V.rjeu=()=>{const g=jeu(),j=J();if(!j)return V.rset();let h=top(N[g]);
 if(j.ph==="fin")return h+scores(j)+lu(texte(j))+go("Nouvelle partie","rnew");
 if(!j.suite)h+=scores(j);
 if(g==="rq"){
  h+=`<p><b>${j.suite?"Question "+j.r:"Pour "+esc(tourDe(j))}</b></p>`+lu(quest(j));
  if(j.ph==="a")h+=`<div class="card" style="min-height:120px"><div><p class="rr">${esc(rep(j)==="A, u"?"Au":rep(j))}</p><p>${esc(plus(j))}</p></div></div>`;
  if(j.suite)return h+(j.pause?go("Reprendre","rpause"):go("Pause","rpause"))+`<button data-a="rfin">Arrêter</button>`;
  return h+(j.ph==="q"?go("Donner la réponse","rrepq"):qui("Qui a trouvé ?",[...tous(j),[-1,"Personne"]],"rpt"))+barre()+bas(j)}
 if(g==="rj"){const q=NOMBRES[j.i];h+=lu(q[0]);
  if(j.ph==="q")h+=fs(`Les nombres annoncés, ${esc(tourDe(j))} commence`,tous(j).map(([i,n])=>`<label class="rnb"><span>${esc(n)}</span><input data-rn="${i}" inputmode="decimal" autocomplete="off" maxlength="12" value="${esc(j.n[i]??"")}"></label>`).join(""))+go("Voir qui est le plus proche","rnver");
  else h+=`<div class="card" style="min-height:120px"><p class="rr">${(+q[1]>=3000?(+q[1]).toLocaleString("fr-FR"):q[1])} ${esc(q[2])}</p></div><p role="status"><b>${j.w.length?j.w.map(i=>esc(j.names[i])).join(" et ")+(j.pile?" : pile, 2 points":" : 1 point"):"Aucun nombre noté."}</b></p>`+go("Question suivante","rsuiv");
  return h+barre()+bas(j)}
 if(g==="rh"){const m=MYST[j.i],[gi,gn]=gardien(j);h+=`<p>Gardien de la solution : <b>${esc(gn)}</b></p><h3 style="font-size:28px">${esc(m[0])}</h3>`+lu(m[1]);
  if(j.ind)h+=`<p><b>Indice :</b> ${esc(m[2])}</p>`;
  if(j.ph==="q")return h+hold(`Solution, pour ${esc(gn)} seulement`,`<span style="font-size:19px;font-weight:600">${esc(m[3])}</span>`)+(j.ind?"":`<button data-a="rind">Donner l'indice à voix haute</button>`)+go("Dire la solution à tous","rrepq")+barre()+bas(j);
  return h+lu(m[3])+qui("Qui a compris ?",[...tous(j).filter(([i])=>i!==gi),[-1,"Personne"]],"rpt")+barre()+bas(j)}
 if(g==="rm"){const P=passagers(j);
  if(j.ph==="mots"){const[i,n]=P[j.k];return h+`<p>Passe le téléphone à <b>${esc(n)}</b>. ${esc(j.cond)}, regarde la route !</p>`+hold(`Mot secret : ${esc(n)}`,`<span class="word">${esc(CLAND[j.mots[i]])}</span>`)+go(j.k<P.length-1?"Vu, au suivant":"Vu, on démarre","rvu")}
  h+=`<div class="info"><p>Sujet de conversation</p><p class="rt">${esc(SUJETS[j.su])}</p></div>`+P.map(([i,n])=>j.fait[i]?`<p><b>${esc(n)}</b> : « ${esc(CLAND[j.mots[i]])} », ${j.fait[i]===1?"placé":"démasqué"}.</p>`:fs(esc(n),`<div class="two"><button data-a="rpla" data-v="${i}">Placé, +2</button><button data-a="rdem" data-v="${i}">Démasqué</button></div>`)).join("");
  const reste=P.some(([i])=>!j.fait[i]);
  h+=reste?`<button data-a="ral" ${j.al>2?"disabled":""}>Fausse alerte de ${esc(j.cond)} (${j.al} sur 3)</button><button data-a="rmot">Revoir les mots</button>`:"";
  return h+(reste?`<button data-a="rsuiv">Manche suivante</button>`:go("Manche suivante","rsuiv"))+barre()+bas(j)}
 h+=`<p>Au tour de <b>${esc(tourDe(j))}</b></p>`;
 if(j.ph==="pret")return h+lu("Ni oui, ni non. Réponds vite à chaque question.")+go("Première question","rnq")+bas(j);
 if(j.ph==="q")return h+`<p>Réussies : <b>${j.ok} sur 10</b></p>`+lu(NON[j.i][0])+go("Bien répondu","rnq")+`<button data-a="rperd" style="min-height:62px">Perdu !</button>`+barre();
 return h+lu(texte(j))+go("Joueur suivant","rsuiv")+bas(j)};

// ---------- Actions ----------
const lancer=()=>{const j=J();if(j.suite)enchaine();else parle()};
Object.assign(A,{
 rcond(v){Ro().o.cond=v},
 ressai(){dis("Bonjour à tous ! Si vous m'entendez dans la voiture, tout est prêt. Bonne route.");return 1},
 rgo(){const g=jeu(),S=Z.S;ajoute(S.gn);if(S.set.names.length<MINI[g])return;const o=Ro().o,c=conduc(),j={names:[...S.set.names],cond:c,sc:S.set.names.map(()=>0),r:0,suite:g==="rq"?o.suite:0};Ro().j[g]=j;suivant(j);S.v="rjeu";wake();lancer()},
 rrp(){Z.S.v="rjeu";wake();const j=J();if(j)j.pause=j.suite?1:0},
 rrg(v){tais();Ro().g=v;A.rrp()},
 rnew(){delete Ro().j[jeu()];Z.S.v="rset"},
 rrep(){parle();return 1},rsil(){tais();return 1},
 rpause(){const j=J();j.pause=j.pause?0:1;if(j.pause)tais();else enchaine()},
 rrepq(){J().ph="a";parle()},
 rind(){const j=J();j.ind=1;j.dit="ind";parle()},
 rpt(v){const j=J(),i=+v;garderAvant(j);if(jeu()==="rh"){if(i>=0)j.sc[i]+=j.ind?1:2;else j.sc[gardien(j)[0]]++}else if(i>=0)j.sc[i]++;suivant(j);parle()},
 rsuiv(){const j=J();garderAvant(j);suivant(j);parle()},
 rnver(){const j=J(),b=+NOMBRES[j.i][1];garderAvant(j);const e=j.names.map((_,i)=>{const t=String(j.n[i]??"").replace(/\s/g,"").replace(",",".");return t&&Number.isFinite(+t)?Math.abs(+t-b):Infinity}),m=Math.min(...e);j.w=m<Infinity?j.names.map((_,i)=>i).filter(i=>e[i]===m):[];j.pile=m===0?1:0;for(const i of j.w)j.sc[i]+=j.pile?2:1;j.ph="a";parle()},
 rvu(){const j=J();if(++j.k>=passagers(j).length){j.ph="parle";if(!j.vu)parle();j.vu=0}},
 rmot(){const j=J();j.ph="mots";j.k=0;j.vu=1},
 rpla(v){const j=J();garderAvant(j);j.sc[v]+=2;j.fait[v]=1},
 rdem(v){const j=J();garderAvant(j);j.sc[j.names.indexOf(j.cond)]+=2;j.fait[v]=2},
 ral(){J().al++},
 rnq(){const j=J();if(j.ph==="q"&&++j.ok>=10)return A.rperd();j.i=pioche("no");j.ph="q";parle()},
 rperd(){const j=J();garderAvant(j);j.sc[(j.r-1)%j.names.length]+=j.ok;j.ph="bilan";parle()},
 rann(){const j=J();if(!j.av)return;tais();Ro().j[jeu()]=JSON.parse(j.av)},
 rfin(){const j=J();if(j.suite){tais();delete Ro().j[jeu()];Z.S.v="rset";return}garderAvant(j);j.ph="fin";parle()},
 rbingo(){Z.S.x??={};A.open("bingo");if(Z.S.v==="xset")A.opt("route","x.bingo.th")}
});
document.addEventListener("input",e=>{const k=e.target.dataset?.rn;if(k!=null&&J()){J().n[k]=e.target.value;save()}});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)return;const j=Z.S.v==="rjeu"&&J();tais();if(j?.suite){j.pause=1;render()}});
return{ids:IDS,vues:["rset","rjeu"],
 ouvre(g){tais();Ro().g=g;Z.S.v="rset"},
 opt(v,k){Ro().o[k.slice(2)]=+v},
 theme:()=>Ro().g||"rq",
 // Appelé à chaque affichage : la voix se tait dès qu'on quitte les jeux de voiture
 tour(){if(!["rset","rjeu"].includes(Z.S.v)&&(tour||tm))tais()},
 cle(){const j=J();return j&&Z.S.v==="rjeu"?[jeu(),j.r,j.ph,j.k].join(":"):""},
 reprises(){const r=Ro();return IDS.filter(g=>r.j[g]&&r.j[g].ph!=="fin").map(g=>["rrg",N[g],g])},
 menage(){const j=J();if(j?.suite)j.pause=1;if(Z.S.v==="rjeu"&&!j)Z.S.v="home"},
 T:{QUIZ,VF,NOMBRES,MYST,NON}};
};
}
