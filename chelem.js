// Chelem, façon Slam : questions dont la réponse est une lettre, mots croisés, thèmes de finale et déroulement. Aucun affichage.
// Une ligne = un élément. Une étoile au début : réservé au niveau « Pour tous ».
(()=>{
const R=Math.random,mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const lire=s=>s.trim().split("\n").map(x=>{const h=x[0]==="*",[a,b]=(h?x.slice(1):x).split("|");return{a:a.trim(),b:b.trim(),h}});
// ---------- Questions : la réponse est la lettre du début de ligne ----------
const QU=lire(`
A|Première lettre de l'alphabet
A|Initiale du pays dont la capitale est Berlin
A|Place-la devant « mande » pour obtenir un fruit sec
A|Initiale de la bête à huit pattes qui tisse sa toile
A|La vitamine des carottes
A|Initiale du mois des poissons et des farces
A|Initiale du petit Gaulois à moustache qui boit de la potion magique
A|Initiale de la ville où l'on danse sur un pont
A|Sur les feuilles d'imprimante, elle est suivie d'un 4
*A|Elle précède le 6 et le 7 sur la route du Soleil
*A|Symbole de l'ampère
*A|La note « la » chez les Anglais
*A|Initiale du prénom d'Einstein
*A|Rimbaud la voit noire dans « Voyelles »
B|Deuxième lettre de l'alphabet
B|Elle remplace le P de « pain » quand on va se laver
B|La solution de secours : le plan…
B|Initiale du fruit jaune préféré des singes
B|Initiale du pays dont la capitale est Bruxelles
B|Initiale du plus grand animal de la planète, qui vit dans l'océan
B|Initiale du pays du carnaval de Rio
B|Initiale de l'outil magique des sorciers
*B|Symbole chimique du bore
*B|La note « si » chez les Anglais
*B|Le groupe sanguin qui n'est ni A, ni AB, ni O
*B|Initiale du compositeur devenu sourd, auteur de « L'Hymne à la joie »
C|La vitamine des oranges
C|La seule lettre qui porte parfois une cédille
C|Le 100 des Romains
C|Initiale de l'animal du désert qui a deux bosses
C|Initiale du pays de la Grande Muraille
C|Initiale du petit fruit rouge qu'on accroche aux oreilles
C|Initiale de la jeune fille qui a perdu sa pantoufle au bal
C|Troisième lettre de l'alphabet
*C|Symbole chimique du carbone
*C|La note « do » chez les Anglais
*C|Elle suit les degrés sur nos thermomètres
D|Le 500 des Romains
D|Initiale du jour qui suit le samedi
D|Initiale du mois de Noël
D|Elle suit le 3 au cinéma quand on met des lunettes
D|La vitamine que l'on fabrique au soleil
D|Initiale du petit cube à six faces qu'on lance
D|Initiale des grands reptiles disparus, comme le tricératops
D|Initiale de l'animal marin joueur qui saute hors de l'eau
D|Initiale de l'animal imaginaire qui crache du feu
*D|La note « ré » chez les Anglais
*D|Avec une boîte automatique, elle fait avancer la voiture
*D|La combine des débrouillards : le système…
*D|Initiale du pays dont la capitale est Copenhague
E|La lettre la plus utilisée en français
E|Initiale du pays dont la capitale est Madrid
E|Initiale du plus gros animal terrestre
E|Initiale du nom de la grande tour de Paris
E|Elle termine « école », « classe » et « élève »
E|Sur la boussole, elle montre le côté du soleil levant
E|Initiale du petit animal qui porte sa maison sur son dos
E|Initiale de la saison des grandes vacances
E|Initiale de l'animal roux qui cache des noisettes
E|Elle porte un chapeau dans « fête » et dans « tête »
E|Cinquième lettre de l'alphabet
*E|La note « mi » chez les Anglais
*E|Georges Perec a écrit tout un roman sans elle
*E|Pour Einstein, elle est égale à mc²
F|Initiale du pays dont la capitale est Paris
F|Initiale du mois le plus court
F|Sixième lettre de l'alphabet
F|Initiale du fruit rouge couvert de petits grains
F|Initiale de la voisine pas prêteuse de la cigale
F|Initiale de l'engin qui emmène les astronautes dans l'espace
F|Initiale du revenant qui se cache sous un drap
*F|Symbole chimique du fluor
*F|La note « fa » chez les Anglais
*F|Elle suit les degrés sur les thermomètres américains
*F|Sur une partition, elle demande de jouer fort
G|Septième lettre de l'alphabet
G|Initiale de l'animal au plus long cou
G|Initiale du pays dont la capitale est Athènes
G|Initiale du contraire de « droite »
G|Initiale du dessert froid qu'on mange en cornet
G|Symbole du gramme
G|Initiale du dessert sur lequel on souffle des bougies
*G|La note « sol » chez les Anglais
*G|Elle suit le 4 ou le 5 quand le téléphone capte bien
*G|Elle représente la pesanteur, environ 9,81
H|On l'écrit sans l'entendre au début de « homme » et de « heure »
H|Avec le C, elle fait le premier son de « chocolat »
H|Le moment décisif : l'heure…
H|Huitième lettre de l'alphabet
H|Initiale de la saison la plus froide
H|Initiale du petit animal du jardin couvert de piquants
H|Elle sépare les heures des minutes, comme dans « 8 … 30 »
H|Sur un panneau routier, elle annonce un hôpital
H|Initiale du jeune sorcier à la cicatrice en forme d'éclair
*H|Symbole chimique de l'hydrogène
*H|Dans la formule de l'eau, elle est suivie d'un petit 2
*H|Initiale du nom de l'auteur des « Misérables »
I|On met les points dessus
I|Le 1 des Romains
I|Initiale du pays en forme de botte
I|Initiale d'une terre entourée d'eau
I|La seule voyelle de « riz », de « lit » et de « nid »
I|Initiale de la maison de glace des Inuits
I|En majuscule, c'est la plus mince des voyelles
I|Initiale du réseau où l'on surfe sans planche
*I|Symbole chimique de l'iode
*I|Rimbaud la voit rouge dans « Voyelles »
*I|Initiale du pays dont la capitale est Dublin
J|Le grand jour : le jour…
J|Initiale du premier mois de l'année
J|Initiale du pays des sushis et des mangas
J|Dixième lettre de l'alphabet
J|Initiale de la couleur du citron
J|Avec le i, c'est la seule minuscule qui porte un point
J|Initiale du jour qui suit le mercredi
*J|Symbole du joule
*J|Elle marque le valet sur les cartes anglaises
K|Initiale de l'animal qui saute avec son petit dans la poche
K|Initiale du fruit à la peau brune et poilue
K|Initiale de l'animal gris qui se régale d'eucalyptus
K|Première lettre criée quand le boxeur ne se relève pas
K|Initiale de la petite voiture de course sans toit
K|Onzième lettre de l'alphabet
*K|Symbole chimique du potassium
*K|Elle marque le roi sur les cartes anglaises
*K|Devant « g » ou « m », elle multiplie par mille
L|Le 50 des Romains
L|La taille de vêtement juste au-dessus du M
L|Symbole du litre
L|Dis son nom : on croit entendre ce qui permet aux oiseaux de voler
L|Initiale du roi des animaux
L|Initiale du jour qui suit le dimanche
L|Initiale de l'astre qui brille la nuit
L|Initiale de l'animal aux grandes oreilles qui aime les carottes
L|Initiale du prénom du roi qui a fait bâtir le château de Versailles
L|Elle est doublée dans « ballon » et dans « ville »
*L|Initiale de la grande ville où se rejoignent le Rhône et la Saône
M|Le 1 000 des Romains
M|Dis son nom : c'est aussi ce que l'on dit quand on adore, « j'… »
M|La taille entre S et L
M|Symbole du mètre
M|Initiale du mois de la fête du Travail
M|Initiale de l'insecte qui pique et bourdonne la nuit
M|Initiale du plombier moustachu à casquette rouge
M|Elle est suivie d'un 6 dans le nom d'une chaîne de télé
M|Initiale du chien blanc de Tintin
M|Initiale de la planète rouge
*M|La lettre qui désigne le chef de James Bond
*M|Initiale du prénom de Curie, qui a reçu deux prix Nobel
N|Sur la boussole, elle s'oppose au S
N|Initiale de la fête du 25 décembre
N|Initiale de ce qui tombe, blanc et froid, en hiver
N|Initiale de l'empereur des Français sacré en 1804
N|Initiale de l'endroit où l'oiseau pond ses œufs
N|Initiale du mois qui vient juste avant décembre
N|En espagnol, elle porte parfois une petite vague
N|Tourne un Z d'un quart de tour : tu obtiens…
N|Initiale de l'organe qui sent les odeurs
*N|Symbole chimique de l'azote
*N|Charles Trenet a chanté cette route des vacances : la … 7
*N|Initiale du pays dont la capitale est Oslo
O|Elle ressemble à un zéro
O|On l'entend dans « eau » et dans « haut »
O|Initiale du fruit rond qui porte le nom de sa couleur
O|Initiale du gros animal brun qui aime le miel et dort l'hiver
O|Initiale du mois d'Halloween
O|Initiale du meilleur ami d'Astérix
O|Sur la boussole française, elle montre le soleil couchant
O|La seule voyelle de « mot », de « bol » et de « dos »
O|Initiale de la pluie quand elle vient avec des éclairs
*O|Symbole chimique de l'oxygène
*O|Le groupe sanguin des donneurs universels
*O|Rimbaud la voit bleue dans « Voyelles »
P|Blanche sur un panneau bleu, elle indique où se garer
P|Initiale du pays dont la capitale est Lisbonne
P|Initiale du pantin dont le nez s'allonge
P|Initiale de l'oiseau qui fait la roue
P|Initiale du prénom du garçon qui ne veut pas grandir
P|Initiale de la capitale de la France
P|Initiale du plat rond venu d'Italie
P|Initiale de la saison où tout refleurit
P|Initiale du fruit que la reine offre à Blanche-Neige
P|Initiale du marin à la recherche d'un trésor
*P|Symbole chimique du phosphore
*P|Sur une partition, elle demande de jouer doucement
Q|Elle est presque toujours suivie d'un U
Q|Initiale du nombre qui suit trois
Q|Elle manque à « …ui », à « …uand » et à « …uoi »
Q|Initiale des objets que l'on renverse au bowling
Q|Initiale de la tarte salée venue de Lorraine
Q|Au début d'une question, elle fait la paire avec le R de la réponse
*Q|L'inventeur des gadgets de James Bond
*Q|Elle marque la dame sur les cartes anglaises
R|Dis son nom : on croit entendre ce que l'on respire
R|Initiale de l'animal rusé qui a volé le fromage du corbeau
R|Initiale de la couleur des camions de pompiers
R|Initiale de la capitale de l'Italie
R|Initiale de l'amoureux de Juliette
R|Initiale du poisson dont on craint l'aileron
R|Elle ouvre « rue », « route » et « rivière »
R|Initiale de la fleur à épines du Petit Prince
R|Initiale de l'animal qui tire le traîneau du père Noël
*R|Première lettre du train express qui traverse Paris et sa banlieue
*R|Sur le levier de vitesses, elle fait reculer
S|On l'ajoute à presque tous les noms au pluriel
S|Elle a la forme d'un serpent
S|La petite taille, juste avant le M
S|Initiale de l'astre qui nous chauffe
S|Initiale du jour qui suit le vendredi
S|Symbole de la seconde
S|Initiale du mois de la rentrée
S|Sur la boussole, elle s'oppose au N
S|Initiale de l'arbre de Noël
S|Elle orne la poitrine de Superman
S|Initiale du pays du chocolat, des montres et des quatre langues
S|Initiale du petit rongeur qui fuit le chat
*S|Symbole chimique du soufre
T|Dis son nom : on croit entendre une boisson chaude
T|Elle complète le nom du maillot à manches courtes : …-shirt
T|Initiale de l'animal lent qui porte une carapace
T|Initiale du reporter à la houppette
T|Initiale du grand félin rayé
T|Symbole de la tonne
T|Première lettre du train le plus rapide de France
T|On la glisse au milieu de « a-…-il »
T|Initiale de la planète où l'on vit
T|Initiale du fruit rouge qu'on prend pour un légume
*T|Vingtième lettre de l'alphabet
*T|Elle précède 1000 dans le nom du robot de « Terminator 2 »
U|Elle suit presque toujours le Q
U|Initiale du premier de tous les nombres entiers après zéro
U|Elle a la forme d'un fer à cheval
U|La seule voyelle de « mur », de « jus » et de « bus »
U|En voiture, on fait demi-tour en…
U|Première lettre du sigle de l'Union européenne
*U|Symbole chimique de l'uranium
*U|Rimbaud la voit verte dans « Voyelles »
*U|La tension électrique dans la loi d'Ohm
V|Le 5 des Romains
V|On la fait avec deux doigts quand on a gagné
V|Initiale du jour qui suit le jeudi
V|Initiale de l'animal qui fait « meuh »
V|Initiale de l'engin à pédales et à deux roues
V|Les oies sauvages la dessinent en volant
V|Initiale de la montagne qui crache de la lave
V|Initiale de la ville italienne des gondoles
V|Initiale du contraire de « faux »
V|Initiale du buveur de sang qui craint l'ail
*V|Symbole du volt
W|Un M la tête en bas
W|On la tape trois fois au début des adresses de sites
W|Initiale des deux jours de repos en fin de semaine
W|Initiale de la voiture tirée par une locomotive
W|Initiale de la connexion à Internet sans fil
*W|Symbole du watt
*W|Symbole chimique du tungstène
X|Le 10 des Romains
X|Les rayons qui montrent les os
X|L'inconnue préférée des équations
X|Elle termine « bijoux », « cailloux » et « choux »
X|Sur la carte des pirates, elle marque le trésor
X|Initiale de l'instrument à lames que l'on frappe avec des baguettes
*X|On la met devant le L pour s'habiller plus grand
Y|La voyelle que l'on dit « grecque »
Y|Initiale du dessert au lait vendu en petits pots
Y|Avant-dernière lettre de l'alphabet
Y|Initiale du jouet qui monte et descend au bout d'un fil
Y|La seule lettre commune à « stylo », « pyjama » et « pays »
Y|Initiale du bateau de luxe
*Y|Le chromosome qui fait les garçons
*Y|Un village de la Somme ne porte que cette lettre pour nom
Z|Dernière lettre de l'alphabet
Z|La signature de Zorro
Z|Initiale de l'animal rayé noir et blanc
Z|Initiale du chiffre qui ne vaut rien
Z|Dans les BD, on la répète quand quelqu'un dort
Z|Initiale du parc où l'on va voir des animaux
Z|Elle est doublée dans « pizza » et dans « jazz »
`).map(x=>({l:x.a,t:x.b,h:x.h}));
// ---------- Mots des grilles, avec leur définition ----------
const MO=lire(`
ABEILLE|Elle butine et fabrique du miel
AIGLE|Grand rapace aux serres puissantes
ANE|Il brait et porte de longues oreilles
AUTRUCHE|Le plus gros des oiseaux, mais il ne vole pas
BALEINE|Géante des mers qui chante sous l'eau
CASTOR|Il construit des barrages avec ses dents
CERF|Ses bois tombent chaque année
CHAMOIS|Acrobate des montagnes
CHOUETTE|Oiseau de nuit, ou synonyme de « super »
CRABE|Il marche de côté
CROCODILE|Il verse de fausses larmes
CYGNE|Vilain petit canard devenu grand
FOURMI|Travailleuse de la fable
GUEPARD|Le plus rapide des animaux terrestres
HERISSON|Boule de piquants du jardin
HOMARD|Il a deux grosses pinces et rougit à la cuisson
KOALA|Il passe sa vie dans les eucalyptus
LAMA|Quand il est fâché, il crache
LOUP|Il souffle sur la maison des trois petits cochons
LOUTRE|Elle nage sur le dos et adore le poisson
MOUCHE|Insecte, ou centre de la cible
MOUETTE|Voleuse de frites au bord de la mer
OURS|Il fait des réserves, puis dort tout l'hiver
PAON|Il fait la roue sans être gymnaste
PIEUVRE|Elle crache de l'encre pour s'enfuir
PIGEON|Habitué des places et des statues
POULPE|Il a huit bras et trois cœurs
RENARD|Le rusé de la forêt
REQUIN|Il a plusieurs rangées de dents
SINGE|Il fait des grimaces et aime les bananes
TAUPE|Elle creuse des galeries et voit très mal
TORTUE|Elle a battu le lièvre à la course
VIPERE|Serpent venimeux de nos régions
ZEBRE|Cheval en pyjama
MAMMOUTH|Cousin laineux et disparu de l'éléphant
LICORNE|Cheval imaginaire avec une corne
DRAGON|Créature qui crache du feu
PERROQUET|Oiseau qui répète tout
MOUSTIQUE|Il gâche les nuits d'été
ARAIGNEE|Huit pattes et une toile
SANGLIER|Plat préféré d'Obélix
AIL|Il éloigne les vampires
ANANAS|Fruit à la coiffure en bataille
AVOCAT|Fruit vert, ou défenseur au tribunal
BAGUETTE|Pain long, ou outil du sorcier
BEURRE|On l'étale sur la tartine
BONBON|Sucrerie que l'on déballe
BRETZEL|Nœud salé que l'on mange en Alsace
CAROTTE|Nez du bonhomme de neige
CERISE|On la pose sur le gâteau pour finir
CHOCOLAT|Noir, au lait ou blanc
CITRON|Fruit jaune qui fait grimacer
CREPE|On la fait sauter à la Chandeleur
EPINARD|Légume préféré de Popeye
FRAISE|Fruit rouge, ou outil du dentiste
FRITE|Bâtonnet de pomme de terre passé à l'huile
FROMAGE|Le corbeau l'a laissé tomber
GATEAU|On souffle les bougies dessus
GAUFRE|Elle a des petits carreaux et se mange au sucre
GLACE|Elle fond dans son cornet
HARICOT|Sa version magique mène Jack jusqu'au ciel
KETCHUP|Sauce rouge des hamburgers
KIWI|Fruit poilu, ou oiseau de Nouvelle-Zélande
MIEL|Péché mignon de Winnie l'ourson
MOUTARDE|Elle monte au nez
NOISETTE|Trésor de l'écureuil
OEUF|Il faut le casser pour faire une omelette
OIGNON|Il fait pleurer le cuisinier
OLIVE|Petit fruit vert ou noir des pizzas
PIZZA|Elle arrive dans un carton carré
POIVRE|Il fait éternuer, à côté du sel
POMME|Celle de Blanche-Neige était empoisonnée
RADIS|Petit légume rose à croquer avec du beurre
RAISIN|Fruit des vendanges
SALADE|Elle se mange en vinaigrette
SEL|On en trouve dans la mer et sur les frites
SOUPE|Elle fait grandir, paraît-il
SUCRE|Morceau qui fond dans le café
TARTINE|Elle tombe toujours du côté de la confiture
TOMATE|Rouge et ronde, on la croit légume
YAOURT|Dessert au lait dans un petit pot
RACLETTE|Fromage fondu des soirées d'hiver
VANILLE|Parfum de glace très classique
AIMANT|Il attire le fer
ARMOIRE|Meuble où l'on range les vêtements
BALAI|Véhicule de sorcière
BOUGIE|Petite flamme des anniversaires
BOUSSOLE|Elle indique toujours le nord
BROSSE|Pour les dents ou pour les cheveux
CADENAS|Il ferme le vélo ou le casier
CARTABLE|Sac de l'écolier
CHAISE|Elle a quatre pieds mais ne marche pas
CISEAUX|Ils battent le papier, mais pas la pierre
CLE|Elle ouvre la serrure
COUSSIN|Munition des batailles de salon
COUTEAU|Il coupe, à droite de l'assiette
ECHELLE|On la monte barreau par barreau
GOMME|Elle efface les erreurs au crayon
HORLOGE|Elle fait tic-tac
LAMPE|Aladin la frotte
LIVRE|On le dévore sans le manger
LUNETTES|Deux verres posés sur le nez
MARTEAU|Il tape sur les clous
MIROIR|Il te renvoie ton image
MONTRE|Elle donne l'heure au poignet
OREILLER|On y pose la tête pour dormir
PARAPLUIE|Il s'ouvre quand les gouttes tombent
PEIGNE|Il a des dents mais ne mord pas
PINCEAU|Outil du peintre
SAVON|Il glisse sous la douche
TABLEAU|La maîtresse écrit dessus
TAPIS|Il vole dans l'histoire d'Aladin
TELEPHONE|Tu en as peut-être un dans la main
VALISE|On la remplit avant de partir
VELO|Il a des pédales et deux roues
TROUSSE|Maison des stylos
STYLO|Il a de l'encre et un bouchon
REVEIL|Il sonne trop tôt le matin
ROBOT|Machine qui obéit à un programme
CASQUE|Il protège la tête du cycliste
CEINTURE|On la boucle en voiture
ARBRE|Il a des feuilles mais n'écrit pas
AUTOMNE|La saison où les feuilles tombent
AVALANCHE|Neige qui dévale la montagne
CACTUS|Plante qui pique et boit peu
CASCADE|Chute d'eau, ou acrobatie de cinéma
CIEL|Il est bleu quand il fait beau
DESERT|Beaucoup de sable et peu d'eau
ECLAIR|Il précède le tonnerre, ou se mange au chocolat
ETOILE|On fait un vœu quand elle file
FLEUR|Elle a des pétales
FLEUVE|Il se jette dans la mer
FORET|On s'y promène entre les arbres
FOUDRE|Elle peut tomber pendant l'orage
GLACIER|Fleuve gelé, ou marchand de cornets
GROTTE|Logement de chauve-souris
ILE|Terre entourée d'eau
LAC|Étendue d'eau, comme le Léman
LAVE|Elle coule du volcan
LUNE|On y a marché en 1969
MER|On y nage avec des vagues
NEIGE|Elle tombe en silence
NUAGE|Mouton du ciel
OCEAN|L'Atlantique en est un
ORAGE|Pluie, éclairs et tonnerre
PLAGE|On y bâtit des châteaux
PLANETE|Mars ou Jupiter
PLUIE|Elle remplit les flaques
ROSE|Fleur à épines du Petit Prince
SAPIN|Il perd ses aiguilles après Noël
SOLEIL|Il se lève à l'est
TEMPETE|Vent violent sur la mer
TORNADE|Entonnoir de vent qui emporte tout
TREFLE|À quatre feuilles, il porte bonheur
VENT|Il fait tourner les éoliennes
VOLCAN|Montagne qui se met parfois en colère
COMETE|Boule de glace à longue chevelure
ARC|Il lance des flèches
MANEGE|Chevaux de bois qui font des tours
FILE|On y attend son tour, et on y joue à Zigzag
TICKET|Il faut le montrer à l'entrée
WAGON|Il roule derrière la locomotive
TRAIN|Il entre en gare
AVION|Il décolle et il atterrit
BATEAU|Il flotte et craint les icebergs
FUSEE|Elle s'envole après le compte à rebours
FANTOME|Il traverse les murs sous un drap blanc
SORCIERE|Elle a un chaudron et un chat noir
VAMPIRE|Il n'aime ni l'ail ni le soleil
PIRATE|Marin avec un perroquet sur l'épaule
TRESOR|Il est enterré sous la croix de la carte
CHATEAU|Fort au Moyen Âge, de sable à la plage
CHEVALIER|Il combat en armure
PRINCESSE|Un petit pois l'empêche de dormir
CLOWN|Nez rouge et grandes chaussures
CIRQUE|Chapiteau, acrobates et pitreries
MAGIE|L'art de sortir un lapin d'un chapeau
MASQUE|Il cache le visage au carnaval
MOMIE|Égyptienne enroulée dans des bandelettes
PYRAMIDE|Tombeau de pharaon
NINJA|Guerrier japonais discret
TOBOGGAN|On le descend sur les fesses
BALLON|On le gonfle pour jouer au foot
BILLE|Petite boule de la cour de récré
ECHECS|Jeu où l'on protège son roi
DAME|La plus forte des pièces sur l'échiquier
PUZZLE|Il manque toujours la dernière pièce
PARACHUTE|Il vaut mieux qu'il s'ouvre
PISCINE|On y nage en bonnet
SURF|Sport qui se pratique debout sur les vagues
SKI|On l'attache au pied pour dévaler la piste
JUDO|Sport où l'on gagne des ceintures
TENNIS|Sport où l'on compte 15, 30, 40
PENALTY|Face-à-face entre le tireur et le gardien
MEDAILLE|Elle est d'or, d'argent ou de bronze
GARDIEN|Le seul joueur de foot qui utilise ses mains
ARBITRE|Il a un sifflet et des cartons
DANSE|On la pratique en rythme
GUITARE|Elle a six cordes
PIANO|Touches noires et touches blanches
TAMBOUR|On tape dessus en défilant
VIOLON|Il se joue avec un archet
FLUTE|On souffle dedans en cours de musique
CINEMA|Popcorn et grand écran
PHOTO|On dit « ouistiti » juste avant
DESSIN|Œuvre aux crayons de couleur
BRAS|Il relie l'épaule à la main
CERVEAU|Il commande tout dans ta tête
COEUR|Il bat plus vite quand on court
COUDE|Pli du bras
DENT|La petite souris la remplace par une pièce
EPAULE|On la hausse quand on ne sait pas
GENOU|Il plie au milieu de la jambe
LANGUE|On la tire devant le docteur
NEZ|Il sent, et parfois il coule
OREILLE|Elle entend et porte des boucles
ORTEIL|Doigt de pied
POUCE|Le plus gros doigt de la main
SOURCIL|Au-dessus de l'œil, on le fronce
VENTRE|Il gargouille quand on a faim
COUSIN|Fils de ton oncle
FRERE|Garçon qui a les mêmes parents que toi
MAMIE|La maman d'un parent
JUMEAU|Frère né le même jour
VOISIN|Il habite à côté
DENTISTE|On ouvre grand la bouche devant lui
POMPIER|Il éteint les incendies
FACTEUR|Il apporte le courrier
BOULANGER|Il se lève tôt pour faire du pain
PILOTE|Il est aux commandes de l'avion
CUISINIER|Il porte une toque
ROI|Il porte une couronne
REINE|Elle vit au château ou dans la ruche
ECOLE|On y va avec un cartable
DICTEE|Exercice où les fautes coûtent cher
VACANCES|Elles passent toujours trop vite
CANTINE|On y déjeune entre deux cours
ALPHABET|Il compte 26 lettres
CAHIER|On y écrit ses leçons
CALCUL|Addition ou soustraction
NOEL|On y déballe des paquets au pied du sapin
CADEAU|Il se cache sous un joli papier
JANVIER|Le mois des bonnes résolutions
LUNDI|Le jour le moins aimé de la semaine
HIVER|La saison du ski et des écharpes
ETE|La saison des glaces et des tongs
MINUIT|L'heure limite de Cendrillon
SECRET|Il ne faut pas le répéter
REVE|Film que l'on voit en dormant
BLAGUE|Histoire pour faire rire
BISOU|Il claque sur la joue
ECHARPE|Elle tient chaud au cou
BONNET|Il couvre les oreilles en hiver
GANT|Il a cinq doigts mais pas d'os
CHAUSSON|Il garde les pieds au chaud à la maison
CHEMISE|Elle a un col et des boutons
JUPE|Écossaise et pour homme, on l'appelle kilt
PYJAMA|Tenue de nuit
CRAVATE|Elle serre le cou des hommes élégants
BOTTE|Le Chat de Perrault en a une paire
POCHE|On y met les mains et les mouchoirs
CODE|Suite de chiffres à ne pas oublier
ECRAN|On le fixe au cinéma comme au téléphone
SOURIS|Elle mange du fromage ou fait des clics
CLAVIER|On tape dessus pour écrire
INTERNET|On y surfe sans se mouiller
ROUGE|Le feu qui oblige à s'arrêter
VERT|Couleur de l'herbe
JAUNE|Couleur du citron et du poussin
BLEU|Couleur du ciel, ou trace d'un coup
ORANGE|Une couleur et un fruit à la fois
DEUX|La moitié de quatre
SEPT|Le nombre de nains dans le conte
DIX|Le nombre de doigts de tes deux mains
CENT|Dix fois dix
ZERO|Tout seul, il ne vaut rien
*ACCORDEON|Piano à bretelles
*ALIBI|Il prouve qu'on était ailleurs
*AMPOULE|Au plafond elle éclaire, au pied elle fait mal
*ANCRE|Elle retient le navire
*AUBE|Elle se lève avant le soleil
*AVRIL|Le mois où il ne faut pas se découvrir d'un fil
*BAIL|Il lie le locataire au propriétaire
*BANQUE|Elle prête, mais avec intérêt
*BOUCHON|Il bloque la bouteille ou l'autoroute
*CANAPE|On s'y affale, ou on l'avale à l'apéritif
*CARIE|Petit trou qui coûte cher
*CHEQUE|En bois, il est refusé
*COMPTOIR|On s'y accoude au café
*DETTE|Elle se rembourse
*DIVORCE|Fin de contrat pour les époux
*DOUANE|On y déclare ses achats
*ECHO|Il a toujours le dernier mot
*ENIGME|Le Sphinx en posait une à Œdipe
*EPEE|Arme du mousquetaire
*ESPION|Il travaille dans l'ombre
*FACTURE|Elle arrive toujours trop tôt
*FAUTEUIL|Siège à bras
*GREVE|Arrêt de travail, ou plage de galets
*GRIPPE|Elle nous cloue au lit en hiver
*HAMAC|Lit suspendu entre deux arbres
*IMPOT|Il remplit les caisses de l'État
*INDICE|Il met l'enquêteur sur la piste
*JURY|Il délibère avant de décider
*LOTO|On y rêve de tous les bons numéros
*LOYER|On le paie chaque mois sans devenir propriétaire
*MAIRE|Il porte l'écharpe tricolore
*MARATHON|Un peu plus de 42 kilomètres
*MENSONGE|Il est parfois pieux
*METEO|Elle se trompe parfois sur le temps
*METRO|Il passe sous la ville
*MOUSSE|Au chocolat, sur la bière ou à bord d'un bateau
*MUSEE|La Joconde y habite
*NOTAIRE|Il officialise les ventes et les successions
*OPERA|On y meurt en chantant
*ORCHESTRE|Il suit la baguette du chef
*PANNE|Arrêt imprévu au bord de la route
*PARFUM|Il a des notes, mais pas de musique
*PATIENCE|Vertu utile dans une file d'attente
*PEAGE|On y ralentit pour payer
*PERCEUSE|Voisine bruyante du dimanche matin
*POKER|Jeu où l'on bluffe
*PREFACE|Elle se lit avant le livre
*PROVERBE|Petite phrase pleine de sagesse
*RADAR|Il flashe sans demander de sourire
*RECETTE|Elle se suit en cuisine et se compte à la caisse
*REGIME|De bananes, ou sans chocolat
*RETRAITE|On la prend après des années de travail
*RIDEAU|Il se lève au théâtre
*ROMAN|Longue histoire inventée
*RUMEUR|Elle court sans jambes
*SERRURE|Elle a un trou pour les curieux
*SIESTE|Petit somme d'après-midi
*SOLDE|Au pluriel, période de bonnes affaires
*SONDAGE|Il donne l'opinion en pourcentages
*TAXI|Voiture avec chauffeur et compteur
*TENOR|La voix de Pavarotti
*THEATRE|On y frappe trois coups
*TIMBRE|Il voyage collé dans un coin
*TOAST|On le porte ou on le beurre
*TRAC|Peur d'avant la scène
*TUNNEL|On finit par en voir le bout
*USINE|On y travaille à la chaîne
*VERDICT|Il tombe à la fin du procès
*VERTIGE|Malaise au-dessus du vide
*VIRUS|Il s'attaque aux gens comme aux ordinateurs
*VOTE|Il se fait dans l'isoloir
*VOYAGE|Il forme la jeunesse
*YOGA|On y salue le soleil en respirant
*ZESTE|Petit morceau de peau de citron
*TANGO|Danse argentine à deux
*RADEAU|Embarcation de la Méduse
*QUIZ|Jeu de questions
*PHARE|Il guide les marins la nuit
*ORACLE|Il prédisait l'avenir à Delphes
*MIRAGE|Oasis qui disparaît quand on approche
*LOUPE|Accessoire de Sherlock Holmes
*KIOSQUE|On y achète le journal
*JOKER|Carte qui remplace les autres
*IDEE|Une ampoule la dessine au-dessus de la tête
*HAIE|Clôture verte, ou obstacle du coureur
*GALAXIE|La Voie lactée en est une
*FABLE|Histoire à morale de La Fontaine
*ECLIPSE|La Lune y cache le Soleil
*DIVAN|Le psy y fait parler
*CANICULE|Grosse chaleur d'été
*BIJOU|Il brille et prend un X au pluriel
`).map(x=>({w:x.a,c:x.b,h:x.h}));
// ---------- Thèmes de finale ----------
const TH=lire(`
À la ferme|VACHE POULE COCHON MOUTON TRACTEUR GRANGE FERMIER LAPIN CANARD FOIN CHEVRE ETABLE COQ
À l'école|CARTABLE CAHIER TABLEAU CRAIE ELEVE MAITRESSE CANTINE LIVRE GOMME REGLE TROUSSE COUR CLASSE
Au bord de la mer|PLAGE SABLE VAGUE PHARE MOUETTE ALGUE MAREE SEAU PARASOL CRABE BATEAU BOUEE
En hiver|NEIGE BONNET ECHARPE LUGE GLACE SAPIN FROID GANT SKI MOUFLE FLOCON RHUME
Au parc d'attractions|MANEGE TICKET FILE CHUTE WAGON CARROUSEL FRISSON CRI VITESSE GLACE PELUCHE TRAIN
Les fruits|POMME POIRE BANANE CERISE FRAISE ORANGE MELON ANANAS KIWI RAISIN CITRON PECHE PRUNE
Les légumes|CAROTTE POIREAU NAVET RADIS SALADE HARICOT OIGNON COURGE CHOU EPINARD POIVRON
Dans la savane|LION ZEBRE GIRAFE ELEPHANT HYENE GUEPARD GAZELLE BUFFLE LEOPARD AUTRUCHE SINGE VAUTOUR
Le corps humain|TETE BRAS JAMBE GENOU COUDE ORTEIL EPAULE VENTRE POUCE NEZ OREILLE CHEVILLE DOS
Les couleurs|ROUGE BLEU VERT JAUNE ORANGE VIOLET ROSE MARRON BLANC NOIR GRIS TURQUOISE BEIGE
Les instruments de musique|PIANO GUITARE VIOLON FLUTE TAMBOUR HARPE TROMPETTE BATTERIE TRIANGLE ORGUE SAXOPHONE
Les sports|TENNIS JUDO RUGBY FOOT NATATION ESCRIME HANDBALL BOXE GOLF VOLLEY SURF KARATE BASKET
À Noël|SAPIN CADEAU GUIRLANDE LUTIN RENNE TRAINEAU BOULE DINDE BUCHE NEIGE CHEMINEE ETOILE
Dans les contes|FEE OGRE SORCIERE PRINCE DRAGON LUTIN CHATEAU LOUP GEANT NAIN BAGUETTE CARROSSE
Chez les pirates|TRESOR ILE CARTE BATEAU CANON PERROQUET SABRE CAPITAINE CROCHET RHUM VOILE COFFRE
Dans l'espace|FUSEE LUNE ETOILE PLANETE SOLEIL COMETE ORBITE GALAXIE TERRE MARS SATELLITE
Au petit déjeuner|LAIT PAIN BEURRE CONFITURE CEREALE CHOCOLAT TARTINE MIEL JUS CROISSANT BOL BRIOCHE CAFE
Les transports|VOITURE TRAIN AVION VELO BATEAU METRO BUS MOTO CAMION TRAMWAY TAXI FUSEE
À la piscine|MAILLOT BONNET PLONGEON SERVIETTE BOUEE BRASSE DOUCHE BASSIN CRAWL LUNETTES EAU TOBOGGAN
Dans la cuisine|FOUR POELE CASSEROLE ASSIETTE COUTEAU FRIGO EVIER CUILLERE TABLE VERRE RECETTE FOUET
Halloween|FANTOME BONBON SORCIERE VAMPIRE SQUELETTE MASQUE MONSTRE MOMIE BALAI CHAUDRON NUIT ARAIGNEE
Les métiers|POMPIER MEDECIN FACTEUR DENTISTE BOUCHER PILOTE MACON COIFFEUR POLICIER ACTEUR JUGE AVOCAT
La météo|PLUIE VENT ORAGE NUAGE SOLEIL NEIGE BRUME ECLAIR GRELE TEMPETE FROID TONNERRE
Les vêtements|JUPE ROBE PANTALON CHEMISE PULL VESTE MANTEAU SHORT CRAVATE BONNET ECHARPE CEINTURE
Les pays d'Europe|FRANCE ITALIE ESPAGNE SUISSE BELGIQUE GRECE PORTUGAL POLOGNE IRLANDE SUEDE AUTRICHE NORVEGE
Dans la forêt|ARBRE CHENE SANGLIER CERF SENTIER MOUSSE FEUILLE RENARD ECUREUIL HIBOU GLAND FOUGERE
Les insectes|FOURMI ABEILLE GUEPE MOUCHE PAPILLON MOUSTIQUE SCARABEE CRIQUET CIGALE LIBELLULE TERMITE PUCE
Au cinéma|ACTEUR ECRAN POPCORN SEANCE BILLET CAMERA SCENARIO FAUTEUIL COSTUME AFFICHE HEROS FILM
Les desserts|TARTE GLACE MOUSSE CREPE GAUFRE ECLAIR FLAN SORBET GATEAU COMPOTE MACARON BEIGNET
En voyage|VALISE PASSEPORT BILLET HOTEL AVION PLAGE CARTE GUIDE BAGAGE GARE SOUVENIR MUSEE
Le football|BALLON BUT GARDIEN PENALTY ARBITRE CARTON CORNER MAILLOT EQUIPE STADE DRIBBLE TACLE
À la montagne|SOMMET GLACIER CHALET SKI RANDONNEE MARMOTTE NEIGE TORRENT CHAMOIS SAPIN PISTE REFUGE
Au Moyen Âge|CHATEAU CHEVALIER ARMURE EPEE ROI REINE DONJON TOURNOI BOUCLIER BOUFFON CATAPULTE SEIGNEUR
Les jeux et jouets|DOMINO ECHECS CARTE PUZZLE LOTO BILLE MARELLE POUPEE TOUPIE PELUCHE YOYO BALLON
*Les capitales|PARIS ROME MADRID BERLIN LONDRES TOKYO ATHENES LISBONNE DUBLIN OSLO VIENNE PRAGUE
*Une enquête policière|INDICE ALIBI COUPABLE TEMOIN CRIME EMPREINTE SUSPECT VICTIME JUGE LOUPE ENIGME MOBILE
*Au restaurant|MENU SERVEUR ADDITION ENTREE DESSERT CARAFE POURBOIRE NAPPE CHEF PLAT CAVE ASSIETTE
*Un mariage|BAGUE MAIRE TEMOIN ROBE GATEAU ALLIANCE INVITE BOUQUET VOILE EGLISE DANSE AMOUR
*Au théâtre|RIDEAU SCENE ACTEUR COMEDIE DRAME DECOR LOGE TRAC COULISSE COSTUME PUBLIC TIRADE
*Les fromages|BRIE COMTE ROQUEFORT CAMEMBERT REBLOCHON CHEVRE EMMENTAL MUNSTER GRUYERE CANTAL FETA
*Les danses|TANGO VALSE SALSA ROCK ZUMBA SAMBA TWIST POLKA MENUET FLAMENCO RUMBA
*La mythologie grecque|ZEUS ULYSSE ATHENA POSEIDON PEGASE CYCLOPE MEDUSE SIRENE OLYMPE ICARE TITAN
`).map(x=>({n:x.a,w:x.b.split(" "),h:x.h}));

// ---------- Mots croisés ----------
// L : [{w,c}]. Rend {W,H,c:"lettres, . = vide",w:[{w,c,p:[cases],e:0 à trouver | 1 trouvé | 2 bloqué,par}]}
const grille=(L,nb,N)=>{let best=null;for(let e=0;e<70;e++){const g=Array(N*N).fill(""),ws=[],M=mix(L).filter(x=>x.w.length<=N);
  const put=(x,st,d)=>{ws.push({...x,p:[...x.w].map((_,i)=>st+i*d)});[...x.w].forEach((c,i)=>g[st+i*d]=c)};
  const f=M.splice(Math.max(0,M.findIndex(x=>x.w.length>=6)),1)[0];put(f,(N>>1)*N+((N-f.w.length)>>1),1);
  for(const x of M){if(ws.length>=nb)break;const o=[],n=x.w.length;for(let i=0;i<n;i++)for(let p=0;p<N*N;p++)if(g[p]===x.w[i])for(const d of[1,N]){const py=Math.floor(p/N),px=p%N,sy=d===1?py:py-i,sx=d===1?px-i:px;if(sy<0||sx<0||(d===1?sx+n:sy+n)>N)continue;const G=(a,b)=>a<0||b<0||a>=N||b>=N?"":g[a*N+b];
      if(d===1?G(sy,sx-1)||G(sy,sx+n):G(sy-1,sx)||G(sy+n,sx))continue;let ok=true,cr=0;for(let k=0;k<n&&ok;k++){const a=d===1?sy:sy+k,b=d===1?sx+k:sx,c=G(a,b);if(c){if(c!==x.w[k])ok=false;else cr++}else if(d===1?G(a-1,b)||G(a+1,b):G(a,b-1)||G(a,b+1))ok=false}
      if(ok&&cr<n)o.push([sy*N+sx,d,cr])}
   if(o.length){const m=Math.max(...o.map(z=>z[2])),k=o.filter(z=>z[2]===m);put(x,...k[Math.floor(R()*k.length)].slice(0,2))}}
  const cs=ws.flatMap(w=>w.p),ys=cs.map(p=>Math.floor(p/N)),xs=cs.map(p=>p%N),y0=Math.min(...ys),x0=Math.min(...xs),H=Math.max(...ys)-y0+1,W=Math.max(...xs)-x0+1,sc=ws.length*1000-W*H;
  if(!best||sc>best.sc){const t=p=>(Math.floor(p/N)-y0)*W+p%N-x0,c=Array(W*H).fill(".");cs.forEach(p=>c[t(p)]=g[p]);best={sc,W,H,c:c.join(""),w:ws.map(w=>({w:w.w,c:w.c,p:w.p.map(t),e:0,par:-1})).sort((a,b)=>a.p[0]-b.p[0])}}
  if(ws.length>=nb&&e>12)break}
 delete best.sc;if(best.H>best.W){const{W,H,c}=best,t=p=>p%W*H+Math.floor(p/W);best.c=Array.from({length:W*H},(_,q)=>c[q%H*W+Math.floor(q/H)]).join("");best.W=H;best.H=W;best.w.forEach(w=>w.p=w.p.map(t));best.w.sort((a,b)=>a.p[0]-b.p[0])}
 return best};

// ---------- Déroulement ----------
// T.ph : q (question) · mot (choisir) · def (répondre) · res (résultat) · last (plus de questions) · slam · finm (fin de manche) · num, fin (finale) · over
const DU={mot:[0,20,40],def:[0,30,60],slam:[0,120,240],fin:[0,90,150],q:[0,45,90],bz:[0,12,25]};
const pas=(T,ph,d)=>{T.ph=ph;T.t0=Date.now();T.du=d?DU[d][T.ch]:0;T.no=(T.no||0)+1;T.pl=null};
const reste=T=>T.G.w.filter(w=>w.e!==1);
const E={QU,MO,TH,grille,reste,
 neuf(o){const T={g:"che",n:2,lv:1,r:1,nm:1,ch:1,vq:[],vm:[],bo:[],...o,ma:0};T.sc=Array(T.n).fill(0);E.manche(T);return T},
 manche(T){const nb=T.nm===1?9:T.ma?10:8;let l=MO.filter(x=>(T.lv>1||!x.h)&&!T.vm.includes(x.w));if(l.length<90)l=MO.filter(x=>T.lv>1||!x.h);T.G=grille(mix(l).slice(0,70),nb,10);T.vm=T.vm.concat(T.G.w.map(w=>w.w)).slice(-110);T.let="";T.qi=0;T.nq=T.G.w.length+2;T.gm=Array(T.n).fill(0);T.res=null;E.question(T)},
 dispo:T=>{const n={};T.G.w.filter(w=>!w.e).forEach(w=>new Set(w.w).forEach(c=>{if(!T.let.includes(c))n[c]=(n[c]||0)+1}));return n},
 question(T){const n=E.dispo(T),k=Object.keys(n);T.who=-1;T.k=-1;if(!reste(T).length)return pas(T,"finm");if(T.qi>=T.nq||!k.length)return pas(T,"last");
  let t=R()*k.reduce((a,c)=>a+n[c],0),l=k[0];for(const c of k){t-=n[c];if(t<=0){l=c;break}}
  const niv=i=>QU[i].l===l&&(T.lv>1||!QU[i].h),ids=QU.map((_,i)=>i).filter(niv),neuf=ids.filter(i=>!T.vq.includes(i)),i=neuf.length?neuf[Math.floor(R()*neuf.length)]:ids.sort((a,b)=>T.vq.lastIndexOf(a)-T.vq.lastIndexOf(b))[0];
  T.vq=T.vq.filter(x=>x!==i).concat(i).slice(-150);T.qi++;T.q={l,t:QU[i].t};T.out=[];T.bz=-1;T.rat=null;pas(T,"q","q")},
 // Lettre visible dans la case p ?
 vu:(T,p)=>T.ph==="finm"||T.ph==="over"||T.let.includes(T.G.c[p])||T.G.w.some(w=>w.e===1&&w.p.includes(p)),
 choix:T=>T.G.w.map((w,i)=>!w.e&&w.w.includes(T.q.l)?i:-1).filter(i=>i>=0),
 sortir(T,s,l){T.out.push(s);if(l)T.rat={s,l};if(T.bz>=0){T.t0+=Date.now()-T.gel;T.bz=-1;T.no++;T.du=DU.q[T.ch]}if(T.out.length>=T.n){T.res={k:"perdu",l:T.q.l};pas(T,"res")}return true},
 // actions : {bz} buzzer (téléphone partagé), {l} lettre, {pq} je ne sais pas, {sl} chelem, {w} mot choisi, {r} réponse, {g} grille remplie, {num} numéro, {go:no} suite, {to:no} temps écoulé
 act(T,s,a){if(a.go!==undefined){if(a.go!==T.no)return false;if(T.ph==="res"){E.question(T);return true}if(T.ph==="last"){T.res=null;pas(T,"finm");return true}if(T.ph==="finm"){T.ma++;if(T.ma<T.nm)E.manche(T);else E.finale(T);return true}return false}
  if(a.to!==undefined){if(a.to!==T.no)return false;if(T.ph==="q"){if(T.bz>=0)return E.sortir(T,T.bz);T.res={k:"perdu",l:T.q.l};pas(T,"res");return true}
   if(T.ph==="mot"){const c=E.choix(T).sort((x,y)=>T.G.w[y].w.length-T.G.w[x].w.length);T.k=c[0];pas(T,"def","def");return true}if(T.ph==="def")return E.rep(T,"");if(T.ph==="slam")return E.chelem(T,"");if(T.ph==="fin")return E.bilan(T,"");return false}
  if(T.ph==="q"){if(T.out.includes(s))return false;if(a.bz){if(T.bz>=0)return false;T.bz=s;T.gel=Date.now();T.no++;T.du=DU.bz[T.ch];return true}
   if(T.bz>=0&&T.bz!==s)return false;if(a.sl){if(T.bz>=0)return false;T.who=s;pas(T,"slam","slam");return true}
   if(a.pq)return E.sortir(T,s);if(!a.l)return false;if(a.l!==T.q.l)return E.sortir(T,s,a.l);
   T.let+=a.l;T.who=s;T.bz=-1;const c=E.choix(T);if(c.length===1){T.k=c[0];pas(T,"def","def")}else pas(T,"mot","mot");return true}
  if(T.ph==="last"&&a.sl){T.who=s;pas(T,"slam","slam");return true}
  if(s!==T.who)return false;
  if(T.ph==="mot"&&a.w!==undefined){if(!E.choix(T).includes(a.w))return false;T.k=a.w;pas(T,"def","def");return true}
  if(T.ph==="def"&&a.r!==undefined)return E.rep(T,a.r);
  if(T.ph==="slam"&&a.g!==undefined)return E.chelem(T,a.g);
  if(T.ph==="num"&&a.num!==undefined){const F=T.fi;if(F.ch.includes(a.num)||!F.num[a.num])return false;F.ch.push(a.num);if(F.ch.length===5){T.let=F.ch.map(i=>F.num[i]).join("");pas(T,"fin","fin")}return true}
  if(T.ph==="fin"&&a.g!==undefined)return E.bilan(T,a.g);return false},
 rep(T,r){const w=T.G.w[T.k],ok=String(r).toUpperCase()===w.w;w.e=ok?1:2;if(ok){w.par=T.who;T.sc[T.who]+=w.w.length;T.gm[T.who]+=w.w.length}T.res={k:ok?"ok":"rate",s:T.who,i:T.k,pts:ok?w.w.length:0,r:String(r).slice(0,12)};pas(T,"res");return true},
 chelem(T,g){const pts=reste(T).reduce((a,w)=>a+w.w.length,0),ok=[...T.G.c].every((c,p)=>c==="."||E.vu(T,p)||g[p]===c),s=T.who;
  if(ok){T.sc[s]+=pts;T.gm[s]+=pts;reste(T).forEach(w=>{w.e=1;w.par=s})}else T.sc.forEach((_,i)=>{if(i!==s){T.sc[i]+=pts;T.gm[i]+=pts}});T.res={k:"slam",s,ok,pts};pas(T,"finm");return true},
 finale(T){const hs=T.sc.map((_,i)=>i).filter(i=>!T.bo[i]),l=hs.length?hs:T.sc.map((_,i)=>i);T.who=l.reduce((a,b)=>T.sc[b]>T.sc[a]?b:a);
  const t=mix(TH.filter(x=>(T.lv>1||!x.h)&&!T.vm.includes("#"+x.n)))[0]||mix(TH)[0];T.vm.push("#"+t.n);T.G=grille(t.w.map(w=>({w,c:""})),7,10);T.let="";
  const n={};[...T.G.c].forEach(c=>{if(c!==".")n[c]=(n[c]||0)+1});const o=mix(Object.keys(n)).sort((a,b)=>n[b]-n[a]);T.fi={th:t.n,num:mix(o.slice(0,5).concat(mix(o.slice(5)).slice(0,3))),ch:[]};T.res=null;pas(T,"num")},
 bilan(T,g){const F=T.fi;F.ok=T.G.w.map((w,i)=>w.p.every(p=>T.let.includes(T.G.c[p])||g[p]===T.G.c[p])?i:-1).filter(i=>i>=0);F.pts=F.ok.length===T.G.w.length?1000:F.ok.length*100;F.ok.forEach(i=>{T.G.w[i].e=1;T.G.w[i].par=T.who});pas(T,"over");return true},
 // ---------- Ordinateur et chronomètre : prochain coup automatique {s,a,ms} ----------
 auto(T,seats){T.bo=seats.map(s=>s.k==="bot");const el=Date.now()-T.t0,r=T.r-1,bots=T.bo.map((b,i)=>b?i:-1).filter(i=>i>=0),fin=(s,d)=>T.du?{s,a:{to:T.no},ms:Math.max(0,T.du*1000+d-el)}:null;
  if(T.ph==="q"){if(T.bz>=0)return T.du?{s:T.bz,a:{to:T.no},ms:Math.max(0,T.du*1000+600-(Date.now()-T.gel))}:null;
   const vis=T.G.c.split("").filter((c,p)=>c!=="."),part=[...T.G.c].filter((c,p)=>c!=="."&&E.vu(T,p)).length/vis.length;
   T.pl??=bots.map(s=>{const sait=R()<[.35,.5,.75][r],d=[[14,26],[10,20],[7,14]][r],ms=(d[0]+R()*(d[1]-d[0]))*1000;if(part>[.9,.8,.72][r]&&part<1&&R()<[.06,.1,.14][r])return{s,ms:ms*.8,a:{sl:1}};return sait?{s,ms,a:{l:T.q.l}}:R()<.4?{s,ms:ms+1500,a:{l:mix([..."ABCDEFGHILMNOPRSTV"].filter(c=>c!==T.q.l))[0]}}:{s,ms:ms+4000,a:{pq:1}}});
   const seuls=T.bo.every((b,i)=>b||T.out.includes(i)),o=T.pl.filter(x=>!T.out.includes(x.s)&&T.bo[x.s]).map(x=>({...x,ms:Math.max(seuls?900:0,Math.min(x.ms-el,seuls?1400:1e9))})),f=fin(0,0);if(f)o.push(f);return o.sort((a,b)=>a.ms-b.ms)[0]||null}
  if(T.ph==="res")return{s:0,a:{go:T.no},ms:Math.max(0,(T.res.k==="ok"?2400:3000)-el)};
  if(T.ph==="last"){T.pl??=bots.filter(()=>R()<[.1,.25,.5][r]);return T.pl.length?{s:T.pl[0],a:{sl:1},ms:Math.max(0,9000-el)}:null}
  if(!["mot","def","slam","num","fin"].includes(T.ph))return null;const s=T.who;if(!T.bo[s])return T.ph==="num"?null:fin(s,1800);
  const cache2=w=>w.p.filter(p=>!E.vu(T,p)).length;
  if(T.ph==="mot"){const c=E.choix(T).sort((x,y)=>T.G.w[y].w.length-T.G.w[x].w.length);return{s,a:{w:c[Math.floor(R()*Math.min(2,c.length))]},ms:Math.max(0,1500-el)}}
  if(T.ph==="def"){T.pl??={ms:2800+R()*2200};const w=T.G.w[T.k],p=[.45,.65,.85][r]+.35*(1-cache2(w)/w.w.length);return{s,a:{r:R()<p?w.w:""},ms:Math.max(0,T.pl.ms-el)}}
  if(T.ph==="slam")return{s,a:{g:R()<[.55,.72,.9][r]?T.G.c:""},ms:Math.max(0,4500-el)};
  if(T.ph==="num")return{s,a:{num:mix(range8.filter(i=>!T.fi.ch.includes(i)))[0]},ms:700};
  return{s,a:{g:T.G.c},ms:Math.max(0,5000-el)}},
 tour:()=>-1};
const range8=[0,1,2,3,4,5,6,7];
globalThis.ZCHELEM=E;
})();
