// Jeux ajoutés : bingo du parc, missions secrètes, Ça pique !, coinche stéphanoise, Chelem, jeux de lettres, blind test à la voix. Affichage et parties à plusieurs téléphones.
window.ZPLUS=Z=>{
const{V,A,GAMES,$,esc,seg,fs,range,top,hold,render,WEB,wake,pl,gens,partir,ajoute,TB,ANIMAUX}=Z,{C,P,mix}=ZCARTES,{S:L}=ZLETTRES,H=ZCHELEM,ES=ZESPIONS,SO=ZSOC,{B:VT,M:MIC}=ZVOIX,BT=Z.BT;
const X=()=>{const s=Z.S;s.x??={};s.x.set??={};s.x.id??=Math.random().toString(36).slice(2,10);
 // Ancienne version pour petits : réglages et parties en cours oubliés
 if(!s.x.v){s.x.v=1;if(!s.x.jr?.net)delete s.x.jr;delete s.x.set.jr}
 // Coinche : les enchères de 5 en 5 remplacent celles de 10 en 10 par défaut
 if(s.x.v<2){s.x.v=2;if(s.x.set.coin?.pas===10)s.x.set.coin.pas=5}
 // Tutoriel de coinche : une leçon ajoutée en sixième place
 if(s.x.v<3){s.x.v=3;const t=s.x.tu,d=i=>i>4?i+1:i;if(t){t.fait=t.fait.map(d);t.c=t.c==null?t.c:d(t.c);t.pc=t.pc==null?t.pc:d(t.pc)}}return s.x};
const DEF={bingo:{th:"parc",c:4},miss:{},pim:{tel:"one",n:4,h:1,mis:1},coin:{tel:"one",h:1,duo:1,but:1000,ann:1,anc:1,pas:5,sa:1,aide:0},scr:{tel:"one",n:2,h:1,lv:2},jr:{tel:"one",n:2,h:1,lv:2},che:{tel:"one",n:3,h:1,nv:1,lv:2,man:2,ch:1},bv:{rep:"x",jh:1},mx:{tel:"one",eq:2,lv:1,c:24},dix:{tel:"one",len:5},uni:{tel:"one",len:7,lv:1},flp:{tel:"one",n:4,h:1,but:200,ri:0},sky:{tel:"one",n:3,h:1,but:100},mine:{tel:"one",n:5,h:1,man:3}};
// « nm » : les prénoms des joueurs de ce téléphone. Personne : on joue seul contre l'ordinateur
const maxi=g=>g==="mx"?12:g==="dix"||g==="mine"?10:g==="coin"||["scr","jr","che"].includes(g)?4:8;
const st=g=>{const o=X().set[g]={...DEF[g],...X().set[g]};if(!Array.isArray(o.nm))o.nm=[];if(DEF[g].h){o.h=Math.max(1,o.nm.length);if(o.n&&o.tel!=="new")o.n=Math.max(o.n,o.nm.length)}return o};
const jeuT=B=>!!B&&TB.jeux.includes(B.g),nomJ=g=>NG[g]||GAMES.find(x=>x.id===g)?.n||"Table";
const IDS=Object.keys(DEF),li=s=>s.trim().split("\n").map(x=>x.trim()).filter(Boolean);

// ============================== CONTENUS ==============================
const BINGO={parc:li(`une casquette perdue
quelqu'un qui dort debout
un enfant en larmes
un poncho encore mouillé
un t-shirt de super-héros
un bretzel géant
un couple habillé pareil
un sac à dos plus gros que son porteur
quelqu'un qui double
une peluche énorme
des oreilles d'animal sur une tête
un papa qui porte tous les sacs
quelqu'un qui filme tout
une poussette pleine de manteaux
un maillot de foot
un selfie à cinq ou plus
quelqu'un qui parle allemand
quelqu'un qui parle italien
une mascotte
un plan du parc à l'envers
une barbe à papa
quelqu'un qui dit « j'ai mal aux pieds »
quelqu'un qui dit « c'est encore long ? »
un cri plus fort que les autres
des cheveux colorés
des chaussettes dépareillées
un pigeon effronté
quelqu'un qui court
un téléphone à l'écran cassé
une photo ratée
un bébé hilare
quelqu'un qui sort tout blanc d'un manège
une file plus courte que la vôtre
un bonnet à pompon
un groupe avec un drapeau
des lunettes de soleil sans soleil
quelqu'un qui mange en marchant
un ado collé à son téléphone
un parapluie ouvert pour rien
un drapeau français
quelqu'un qui chante
un panneau « 60 minutes »
un gobelet oublié
un enfant sur des épaules
un pull de Noël
un employé qui sourit
quelqu'un qui refait son lacet
des frites`),route:li(`un camion rouge
une caravane
une plaque allemande
une plaque suisse
un château
une voiture jaune
un panneau avec un animal
des vaches
un tracteur
une moto
une station-service
un pont
un tunnel
une éolienne
un avion
un train
un clocher
une voiture avec un coffre de toit
quelqu'un qui chante dans sa voiture
un chien dans une voiture
un radar
une rivière
un camion de pompiers
un bus
un chantier
une montgolfière ou un parapente
des chevaux
un rond-point décoré
une voiture sans enjoliveur
un oiseau sur un panneau
quelqu'un qui bâille dans la voiture
quelqu'un qui demande « on arrive quand ? »
une voiture de police
une remorque
une aire de jeux
un panneau « Europa-Park »`)};
const MISS=li(`1|Fais dire « saucisse » à quelqu'un sans le dire toi-même.
1|Fais-toi offrir une bouchée de quelque chose.
1|Fais regarder tout le monde en l'air pour rien.
1|Obtiens un « tope là » de chaque membre du groupe.
1|Fais dire « j'ai froid » ou « j'ai chaud » à quelqu'un.
1|Fredonne un air jusqu'à ce que quelqu'un d'autre le fredonne aussi.
1|Glisse le mot « crocodile » dans une conversation sérieuse.
1|Fais bâiller quelqu'un.
1|Marche au même pas qu'un membre du groupe pendant une minute, sans qu'il le remarque.
1|Fais rire quelqu'un sans dire un mot.
1|Pose trois fois la même question à la même personne, à cinq minutes d'intervalle.
1|Fais dire « quoi ? » trois fois de suite à la même personne.
1|Commence trois phrases de suite par « Personnellement ».
1|Fais compter quelqu'un à voix haute jusqu'à dix.
1|Fais dire « dinosaure » à quelqu'un.
1|Complimente les chaussures de quatre personnes du groupe.
2|Échange un accessoire avec quelqu'un : bonnet, écharpe ou lunettes.
2|Fais prendre une photo de groupe où tout le monde tire la langue.
2|Raconte une fausse anecdote et fais-la croire jusqu'au prochain manège.
2|Fais dire « je t'aime » à quelqu'un du groupe.
2|Fais imiter un animal à quelqu'un, sans dire que c'est ta mission.
2|Fais applaudir au moins deux personnes.
2|Place une réplique de film sans que personne ne la relève.
2|Fais porter ton sac à quelqu'un pendant cinq minutes.
2|Convaincs quelqu'un de changer l'ordre des manèges.
2|Parle avec un léger accent pendant cinq minutes sans te faire remarquer.
2|Obtiens que deux personnes du groupe se disputent pour rire sur un sujet absurde.
2|Fais chanter une chanson entière, ou presque, à quelqu'un.
2|Fais dire « tu as raison » deux fois à la même personne.
2|Réponds uniquement par des questions pendant trois minutes.
2|Fais-toi raconter un souvenir d'enfance.
2|Fais dire le nom d'un légume à trois personnes différentes.
3|Fais danser quelqu'un dans une file d'attente.
3|Fais croire qu'un manège est fermé, puis avoue avant d'arriver.
3|Lance une ola qui réunit tout le groupe.
3|Fais faire la même pose que toi à tout le monde, sans la demander.
3|Convaincs quelqu'un de monter une deuxième fois dans le même manège.
3|Fais deviner ta mission à quelqu'un sans qu'il comprenne que c'en est une.
3|Fais parler tout le groupe en chuchotant pendant une minute.
3|Organise un pierre-feuille-ciseaux entre deux personnes pour décider de quelque chose.`).map(x=>{const[p,t]=x.split("|");return{p:+p,t}});
const BOTS={coin:["Dédé","Josette","Marius"],pim:["Paprika","Cayenne","Espelette","Curry","Harissa","Moutarde","Raifort"],scr:["Robot Zig","Robot Zag","Robot Zou"],jr:["Robot Zig","Robot Zag","Robot Zou"],che:["Robot Zig","Robot Zag","Robot Zou"]};
const NG={bingo:"Bingo du parc",miss:"Missions secrètes",pim:"Ça pique !",coin:"Coinche stéphanoise",scr:"Compte Triple",jr:"Compte Double",che:"Chelem",bv:"Blind test à la voix",mx:"Mots espions",...SO.NOMS};
for(const g of["flp","sky","mine"])BOTS[g]=SO.BOTS;
// Jeux où l'on peut arriver et repartir en cours de partie, sans robot
const libre=g=>g==="bv"||g==="mx"||coop(g),coop=g=>g==="dix"||g==="uni";
const tel=`<li><b>Un seul téléphone :</b> contre l'ordinateur, ou à plusieurs en se passant le téléphone. L'écran se cache entre deux joueurs.</li>${WEB?`<li><b>Chacun le sien :</b> partage le code ou le QR code. Chacun donne son prénom en arrivant, et tout le monde est prévenu. Il faut du réseau, et le téléphone qui a créé la table doit rester ouvert. L'ordinateur complète si vous n'êtes pas assez.</li>`:""}`;
GAMES.push(
{id:"mx",cat:"mots",n:NG.mx,d:"Un seul indice pour faire trouver plusieurs mots.",w:"2 à 12 joueurs, façon Codenames",r:`<ul><li>Sur la grille se cachent les <b>agents</b> des Rouges, ceux des Bleus, des <b>passants</b> et une <b>bombe</b>. Seuls les deux maîtres-espions voient le plan.</li><li><b>L'indice :</b> à son tour, le maître-espion donne <b>un seul mot</b> et <b>un nombre</b>. « Animal, 3 » veut dire que trois mots de son équipe vont avec « animal ». Il ne dit rien d'autre et ne fait pas de grimace.</li><li>L'indice ne peut pas être un mot encore visible sur la grille, ni un mot de sa famille.</li><li><b>L'équipe</b> en discute, puis révèle les mots un par un. Elle peut en révéler un de plus que le nombre, et s'arrêter quand elle veut après le premier.</li><li><b>Un agent à vous :</b> continuez. <b>Un passant ou un agent adverse :</b> le tour s'arrête. <b>La bombe :</b> vous perdez tout de suite.</li><li>La première équipe qui a trouvé tous ses agents gagne. Celle qui commence en a un de plus.</li><li><b>À deux ou trois, ou tous ensemble :</b> une seule équipe. À la fin de chaque tour, l'ennemi trouve un de ses agents. Finissez avant lui.</li><li><b>Un seul téléphone :</b> le maître-espion le prend pour voir le plan et donner son indice, puis le rend à son équipe.</li>${WEB?`<li><b>Chacun le sien :</b> chacun choisit son équipe, et le plan ne s'affiche que chez les maîtres-espions. Il faut du réseau, et le téléphone qui a créé la table doit rester ouvert. On peut arriver en cours de partie.</li>`:""}</ul>`},
{id:"coin",cat:"cartes",n:NG.coin,d:"Enchères sur six cartes, annonces et contrats.",w:"1 à 4 joueurs, l'ordinateur complète",r:`<p>Règles reprises du règlement du club <b>La Coinche stéphanoise</b>. Deux équipes de deux, face à face, 32 cartes.</p><ul><li><b>Enchères sur six cartes.</b> Les deux dernières arrivent une fois le contrat fixé. Minimum 82, puis de 5 en 5 : 85, 90, 95, 100… Le jeu tourne vers la droite.</li><li><b>Coincher</b> se fait à son tour. Les suivants peuvent encore monter, passer ou surcoincher. Le capot arrête les enchères.</li><li><b>À la carte :</b> on fournit la couleur. À l'atout on monte, même sur son partenaire. Sans la couleur, on coupe, sauf si son partenaire est maître. Si on ne peut pas surcouper, on joue ce qu'on veut.</li><li><b>Annonces :</b> tierce 20, cinquante 50, cent 100, carrés 100 à 200, belote 20. Seule l'équipe qui a la meilleure annonce marque les siennes. À égalité parfaite, elles s'annulent.</li><li><b>Contrat réussi :</b> contrat, plus points faits, plus annonces. Un 82 compte pour 80.</li><li><b>Contrat chuté :</b> zéro, et l'adversaire marque 160, plus le contrat, plus ses annonces.</li><li><b>Coinché :</b> le gagnant marque 160, plus deux fois le contrat, et l'autre rien. Surcoinché : quatre fois.</li><li><b>Sans-atout :</b> le contrat compte double, l'as vaut 19, pas de belote.</li><li><b>Capot :</b> 250 de contrat, plus 250 de points.</li><li>La partie s'arrête à 5 points de l'objectif : 1995 vaut 2000.</li><li><b>Habitudes de l'ordinateur :</b> l'équipe qui a pris fait tomber les atouts, puis joue ses as. La défense évite l'atout et passe ses as tôt. On charge le pli de son partenaire, et une petite carte défaussée annonce l'as de sa couleur.</li>${tel}</ul><p style="margin-bottom:10px">Chez toi, on enchérit de 10 en 10 ou au point près, ou les annonces n'aident pas à faire le contrat ? Change-le dans « Règles de la table ».</p>`},
{id:"pim",cat:"cartes",n:NG.pim,d:"Parie ton nombre de plis. Chaque erreur coûte un piment.",w:"1 à 8 joueurs, façon Pili Pili",r:`<ul><li>55 cartes numérotées, sans couleur. La plus haute gagne le pli, et on n'est jamais obligé de suivre.</li><li>À chaque manche, une <b>mission</b> change une règle et le nombre de cartes.</li><li>Chacun <b>parie</b> son nombre de plis. Le total des paris ne peut jamais tomber juste : le dernier à parler est souvent coincé.</li><li>Chaque pli d'écart avec ton pari te donne <b>un piment</b>.</li><li><b>Le joker</b> vaut 0 ou 56, au choix de celui qui le joue.</li><li>Dès qu'un joueur a 7 piments, c'est fini : le moins pimenté gagne.</li>${tel}</ul>`},
{id:"che",cat:"lettres",n:NG.che,d:"Une lettre gagnée, un mot à deviner, et la grille à finir.",w:"1 à 4 joueurs, façon Slam",r:`<ul><li><b>La question :</b> la réponse est toujours une lettre. Le premier qui la trouve la fait apparaître partout dans la grille. Celui qui se trompe laisse la place aux autres.</li><li><b>Le mot :</b> choisis un mot qui contient cette lettre, lis sa définition et écris-le. Bon : un point par lettre. Raté : le mot devient gris et reste bloqué.</li><li><b>Personne ne trouve la lettre ?</b> Elle est perdue et n'apparaît pas dans la grille.</li><li><b>Le Chelem :</b> quand tu veux, tente de remplir tout le reste de la grille, sans définition. Réussi : tu prends tous les points qui restent. Raté : chaque adversaire les prend.</li><li><b>La finale :</b> le meilleur humain choisit cinq numéros sur huit. Chacun cache une lettre. Il reste à remplir une grille de sept mots sur un thème : 100 points par mot, 1 000 pour la grille entière.</li><li>À la télé, un candidat est éliminé à chaque manche. Ici, tout le monde joue jusqu'au bout.</li><li><b>Un seul téléphone :</b> contre l'ordinateur, ou posé au milieu, avec un buzzer par joueur.</li>${WEB?"<li><b>Chacun le sien :</b> partage le code ou le QR code. Il faut du réseau, et le téléphone qui a créé la table doit rester ouvert.</li>":""}</ul>`},
{id:"scr",cat:"lettres",n:NG.scr,d:"Croise les mots et vise les cases rouges.",w:"1 à 4 joueurs, façon Scrabble",r:`<ul><li>Touche une case de départ, puis tes lettres : elles se posent à la suite. Touche la même case pour changer de sens, ou une lettre posée pour la reprendre.</li><li>Le premier mot passe par le centre, les suivants touchent une lettre déjà posée.</li><li>Bleu : lettre double ou triple. Rose et rouge : mot double ou triple. Sept lettres d'un coup : 50 points de plus.</li><li>Le <b>joker</b> prend la lettre de ton choix et vaut 0.</li><li>Le dictionnaire compte environ 315 000 mots, mais ce n'est pas l'officiel. S'il refuse un mot que vous jugez bon, touche « L'accepter quand même ».</li><li>La partie finit quand un joueur n'a plus de lettres et que le sac est vide, ou après deux tours sans mot.</li>${tel}</ul>`},
{id:"jr",cat:"lettres",n:NG.jr,d:"Une grille plus petite et un robot qui s'adapte.",w:"1 à 4 joueurs, dès 8 ans",r:`<ul><li>Même jeu que ${NG.scr}, en plus rapide : 11 cases sur 11, 60 lettres, et un sac avec moins de lettres difficiles.</li><li>Touche une case de départ, puis tes lettres : elles se posent à la suite. Touche la même case pour changer de sens, ou une lettre posée pour la reprendre.</li><li>Le premier mot passe par le centre, les suivants touchent une lettre déjà posée.</li><li>Bleu : lettre double ou triple. Rose et rouge : mot double ou triple.</li><li><b>Les longs mots rapportent plus :</b> 5 lettres posées d'un coup, 5 points de plus. 6 lettres, 10 points. 7 lettres, 30 points.</li><li><b>Coup de pouce :</b> d'abord un indice sur un mot possible. Touche encore pour le voir, trois fois par partie.</li><li><b>Le robot :</b> facile, à ton niveau (il suit ton score) ou fort.</li>${tel}</ul>`},
{id:"bingo",cat:"jour",n:NG.bingo,d:"Repère un pigeon effronté, un bonnet à pompon…",w:"Chacun sa grille, toute la journée",r:`<ul><li>Chacun ouvre le jeu sur son téléphone : la grille est différente à chaque fois.</li><li>Tu vois quelque chose de ta grille ? Touche la case. Les autres doivent l'avoir vu aussi.</li><li>Une ligne, une colonne ou une diagonale : crie « Ligne ! ». Tout rempli : « Bingo ! »</li><li>La grille reste enregistrée si tu fermes la page.</li></ul>`},
{id:"miss",cat:"jour",n:NG.miss,d:"Un défi discret à réussir sans te faire prendre.",w:"1 à 8 joueurs, toute la journée",r:`<ul><li>Chacun a trois missions secrètes, de 1 à 3 points. Réussis-les dans la journée, l'air de rien.</li><li><b>Réussie :</b> tu marques les points et une nouvelle mission arrive.</li><li><b>Grillé :</b> si quelqu'un devine ta mission, tu perds 1 point et elle change.</li><li>On peut tout jouer sur un seul téléphone, ou chacun sur le sien, sans ajouter de prénom.</li><li>Restez gentils avec les inconnus et les employés du parc.</li></ul>`});

GAMES.push(...SO.JEUX(tel,WEB));

// ============================== STYLE ==============================
const css=document.createElement("style");css.textContent=`
body[data-g=coin]{--bg:#14284b;--ink:#fff;--soft:#223d6b;--on:#ffc629;--onink:#2f1440}
body[data-g=mx]{--bg:#4a4f2b;--ink:#fff;--soft:#5d6338;--on:#ffc629;--onink:#2f1440}
body[data-g=pim]{--bg:#b9d84a;--ink:#2f1440;--soft:#a3c234;--on:#2f1440;--onink:#fff}
body[data-g=scr]{--bg:#7b3f1d;--ink:#fff;--soft:#5f2f14;--on:#ffe3b0;--onink:#4a230e}
body[data-g=che]{--bg:#5a4be0;--ink:#fff;--soft:#4335bd;--on:#ffc629;--onink:#2f1440}
body[data-g=jr]{--bg:#8fd8f6;--ink:#2f1440;--soft:#6cc3e8;--on:#2f1440;--onink:#fff}
body[data-g=bingo]{--bg:#8ce0b4;--ink:#2f1440;--soft:#6acb99;--on:#2f1440;--onink:#fff}
body[data-g=miss]{--bg:#2b2733;--ink:#fff;--soft:#423c50;--on:#ffc629;--onink:#2f1440}
.g-coin{background:#14284b}.g-mx{background:#4a4f2b}.game.g-pim{background:#b9d84a;color:#2f1440}.g-scr{background:#7b3f1d}.game.g-jr{background:#8fd8f6;color:#2f1440}.g-che{background:#5a4be0}.game.g-bingo{background:#8ce0b4;color:#2f1440}.g-miss{background:#2b2733}
.pc{background:#fff;color:#2f1440;border-radius:9px;box-shadow:0 1px 3px #0006;font:400 23px/1 "Lilita One",sans-serif;display:flex;flex-direction:column;align-items:flex-start;gap:3px;padding:8px 7px;width:62px;height:88px;min-height:0;position:relative;text-align:left}
.pc.r{color:#c7361f}.pc small{font:400 22px/1 system-ui,sans-serif}.pc.sm{width:50px;height:68px;font-size:20px;padding:6px;border-radius:8px}.pc.sm small{font-size:18px}
.pc.num{align-items:center;justify-content:center;font-size:29px;padding:4px}.pc.num.sm{font-size:22px}
.main{display:flex;padding-right:calc(62px - (100% - 62px)/7);margin-top:12px}.main .pc{flex:1 1 0;width:auto;overflow:visible;background:none;box-shadow:none;padding:0;height:92px}
.main .pc>span{position:absolute;inset:0 auto auto 0;width:62px;height:88px;background:#fff;border-radius:9px;box-shadow:-1px 1px 4px #0007;display:flex;flex-direction:column;align-items:flex-start;gap:3px;padding:8px 6px;transition:transform .12s}
.main .pc:disabled{opacity:1}.main .pc:disabled>span{background:#c9c4cf}.main .pc.sel>span{transform:translateY(-12px)}.main .num>span{align-items:center;padding-top:12px}
.main .pc:focus-visible{outline:none}.main .pc:focus-visible>span{outline:3px solid #ffc629}
.tab{display:grid;grid-template:"a h b" auto "g m d" auto "e s f" auto/1fr 1fr 1fr;gap:6px;justify-items:center;align-items:center;background:var(--soft);border-radius:20px;padding:12px 8px}
.pl{display:grid;justify-items:center;gap:5px;text-align:center;font-size:14px;font-weight:800;line-height:1.15;width:100%}.pl .v{width:50px;height:68px;border-radius:8px;border:2px dashed #ffffff40}.pl .t{padding:3px 9px;border-radius:9px;max-width:100%;overflow:hidden;text-overflow:ellipsis}.pl.on2 .t{background:var(--on);color:var(--onink)}.pl .bu{background:#fff;color:#2f1440;border-radius:10px;padding:6px 9px;font-size:15px;min-height:30px}.pl .bu.r{color:#c7361f}
.new{animation:zin .22s ease-out}@keyframes zin{from{transform:translateY(16px);opacity:.2}}
.step{display:grid;grid-template-columns:56px 1fr 56px;gap:8px;align-items:center;text-align:center;font:400 40px/1 "Lilita One",sans-serif}.step button{font-size:26px}
.co{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.co button{background:#fff;color:#2f1440;font-size:26px;padding:4px}.co button.r{color:#c7361f}.co button.on{background:var(--on)!important}.co button:last-child{font-size:15px;line-height:1.1}
.jr2{display:grid;grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:8px}.jo{background:var(--soft);border-radius:14px;padding:8px;display:grid;justify-items:center;gap:4px;text-align:center;font-weight:800;font-size:15px;line-height:1.2}.jo.on2{outline:3px solid var(--on)}.jo .v{width:50px;height:68px;border:2px dashed #2f144040;border-radius:8px}.jo em{font-style:normal;font-weight:600;font-size:13.5px}
.res{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}.res td,.res th{padding:7px 6px;text-align:right;border-top:1px solid #0002}.res td:first-child{text-align:left}.res tr:last-child{font-weight:800}
.bw{border-radius:10px;background:#3d1c0b;padding:3px;overflow:auto;-webkit-overflow-scrolling:touch}.bd{display:grid;gap:1.5px}.bw.z .bd{width:190%}.bw.z{max-height:66vh}
.bd button{padding:0;min-height:0;aspect-ratio:1;border-radius:3px;background:#f3e2c1;color:#4a230e;font:400 10px/1 "Lilita One",sans-serif;display:grid;place-items:center;position:relative;overflow:hidden}
.bd .mt{background:#d8432b;color:#fff}.bd .md{background:#f4a6a6}.bd .lt{background:#2f74c9;color:#fff}.bd .ld{background:#a9d3f0}
.bd .L,.rk .L{background:#fffaf0;color:#2f1440}.bd .L{font-size:clamp(13px,4.2vw,25px);box-shadow:inset 0 -2px 0 #d9c69c}.bw.z .L{font-size:clamp(22px,7.6vw,40px)}.bd .L i,.rk i{position:absolute;right:2px;bottom:1px;font:700 7px/1 Figtree,sans-serif}.bw.z .L i{font-size:11px}
.bd .P{background:#ffc629}.bd .D{background:#ffe59a}.bd .J{color:#c7361f}.bd .cur{outline:3px solid #ffc629;outline-offset:-3px;z-index:1}
.rk{display:grid;grid-template-columns:repeat(7,1fr);gap:5px}.rk button{position:relative;padding:0;min-height:50px;font:400 25px/1 "Lilita One",sans-serif;border-radius:8px;box-shadow:inset 0 -3px 0 #d9c69c}.rk i{font-size:10px;right:4px;bottom:5px}.rk .off{visibility:hidden}.rk .sel{background:#ffc629}
.bw.z.m .bd{width:150%}
.cg{display:grid;container-type:inline-size;gap:2px;background:#2b2182;padding:5px;border-radius:12px;margin:0 auto;width:100%}.cg button{position:relative;padding:0;min-height:0;aspect-ratio:1;border-radius:4px;background:#d9d5ff;color:#2f1440;font:400 18px/1 "Lilita One",sans-serif;font-size:calc(60cqw/var(--w))}.cg button sup{position:absolute;left:2px;top:1px;font:700 8.5px/1 Figtree,sans-serif}
.cg .k{background:#fff}.cg .v{background:#a7a5b8}.cg .ch{background:#fff0bf}.cg .w{background:#ffe59a}.cg .n{box-shadow:inset 0 0 0 3px #c7361f}
.q0{background:#1d57b5!important;color:#fff!important}.q1{background:#ffb38a!important;color:#2f1440!important}.q2{background:#19704a!important;color:#fff!important}.q3{background:#a3165f!important;color:#fff!important}
.cj{gap:6px}.cj b{font-size:23px}.score.cj div{padding:5px 9px;font-size:14px;white-space:nowrap}body[data-g=che] #app .wrap:has(.cg){gap:10px;padding-top:8px}
.kb{display:grid;gap:5px}.kb div{display:flex;gap:4px;justify-content:center}.kb button{flex:0 1 calc(10% - 4px);padding:0;min-height:46px;border-radius:8px;background:#fff;color:#2f1440;font:400 21px/1 "Lilita One",sans-serif}.kb .w{flex-basis:calc(20% - 4px)}
.qt{font-weight:800;font-size:19px;line-height:1.3;text-wrap:balance}.mo{letter-spacing:.14em;font:400 21px/1.2 "Lilita One",sans-serif}.mots{display:grid;grid-template-columns:1fr 1fr;gap:8px}.mots button{background:#fff0bf;color:#2f1440;padding:8px 4px}.mots small{font:800 13px/1 Figtree,sans-serif;letter-spacing:0;margin-right:5px}
.lt2{display:flex;gap:3px;justify-content:center}.lt2 i{flex:0 1 38px;height:44px;border-radius:7px;background:#fff;color:#2f1440;display:grid;place-items:center;font:400 25px/1 "Lilita One",sans-serif}.lt2 .p{background:#ffc629}.lt2 .n{outline:3px solid #ffc629}
.nums{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.nums button{min-height:64px;font:400 28px/1 "Lilita One",sans-serif;background:#fff;color:#2f1440}.nums button:disabled{opacity:1;background:#ffc629}
.tps{display:flex;gap:10px;align-items:center}.tps .bar{flex:1}.tps b{min-width:34px;text-align:right;font-variant-numeric:tabular-nums}
.ml{display:grid;gap:6px;margin:0;padding:0;list-style:none;font-size:16px;line-height:1.35}
.bg{display:grid;gap:6px}.bg button{aspect-ratio:1;padding:5px;font-size:clamp(11px,3.3vw,16px);line-height:1.15;overflow-wrap:anywhere;hyphens:auto;border-radius:12px;background:#ffffffc0;color:#2f1440}.bg .on{background:#2f1440!important;color:#fff!important}.bg .ln{background:#c7361f!important;color:#fff!important}
.alp{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}.alp button{padding:0}
.tut{display:grid;gap:10px;font-size:18px}.tut h3{font-size:27px}.tut ul,.tut ol{margin:0;padding-left:22px;display:grid;gap:8px}
.tt{padding:8px;gap:4px}.tt .pc.sm,.tt .v{width:43px;height:56px}.tt .pc.sm{font-size:18px;padding:4px 5px}.tt .pl{gap:3px}.tt .t{padding:1px 8px}
.tuf{background:#fff;color:#2f1440;border-radius:16px;padding:12px 14px;line-height:1.4;border-left:8px solid #c7361f}.tuf.ok{border-color:#19a05c}
.tul{display:flex;gap:14px;align-items:center;text-align:left;font-weight:600;line-height:1.25;min-height:62px}.tul .big{flex:0 0 40px;height:40px;border-radius:12px;background:#ffffff1f;display:grid;place-items:center;font-size:22px}.tul.ok .big{background:#ffc629;color:#2f1440}
.tue{display:grid;grid-template-columns:repeat(8,1fr);gap:4px;background:var(--soft);border-radius:16px;padding:10px 6px;text-align:center}.tue div{display:grid;gap:4px;justify-items:center}.tue .pc{width:100%;max-width:50px;height:60px;padding:5px 4px;font-size:18px}
.tum{display:flex;gap:5px;align-items:flex-start;height:104px}.tum b{flex:1;background:var(--soft);border-radius:9px 9px 0 0;text-align:center;padding:7px 0;align-self:stretch}.tum b:nth-child(n+3){opacity:.9}
.zo{display:grid;gap:16px}.zo:empty{display:none}.mic{width:100%;min-height:132px;border-radius:24px;background:var(--on);color:var(--onink);display:grid;place-content:center;justify-items:center;gap:6px;text-align:center;padding:14px}.mic b{font:400 34px/1.05 "Lilita One",sans-serif}.mic span{font-weight:700;font-size:17px;line-height:1.25;overflow-wrap:anywhere}.mic.on{background:#ffc629;color:#2f1440}
.lig{font-weight:600;text-align:center}.jo{position:relative}.jo .ote{position:absolute;right:0;top:0;min-height:36px;padding:4px 10px;background:none;font-size:14px}
#ann{position:fixed;pointer-events:none;z-index:50;left:50%;top:max(10px,env(safe-area-inset-top));transform:translateX(-50%);width:max-content;max-width:min(92vw,520px);background:#19704a;color:#fff;border:3px solid #fff;border-radius:18px;padding:12px 18px;font-weight:800;font-size:18px;line-height:1.25;text-align:center;box-shadow:0 6px 24px #0006;animation:zan .3s ease-out}#ann.bye{background:#423c50}#ann:empty{display:none}@keyframes zan{from{transform:translate(-50%,-120%)}}.cat{font-size:24px;margin-top:10px}
@media(max-width:380px){.pc{width:56px}}
.mx{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}@media(min-width:640px){.mx.g24{grid-template-columns:repeat(6,minmax(0,1fr))}}
.mx>*{container-type:inline-size;position:relative;display:grid;place-items:center;text-align:center;min-height:54px;padding:3px 1px;border-radius:10px;background:#fff8e3;color:#2f1440;font-weight:800;line-height:1.1;overflow:hidden;text-transform:uppercase}.mx button:disabled{opacity:1}
.mx .c0{background:#c7361f;color:#fff}.mx .c1{background:#1d57b5;color:#fff}.mx .c2{background:#c9b88a;color:#2f1440}.mx .c3{background:#17131c;color:#fff}
.mx .vu{opacity:.5!important;text-decoration:line-through}.mx .nv{outline:3px solid #ffc629;outline-offset:1px;opacity:1!important}.mx .sel{outline:4px solid #ffc629;outline-offset:-1px}
.mx i{position:absolute;top:1px;right:4px;font-style:normal;font-size:11px}.mx em{position:absolute;inset:auto 0 0;background:#2f1440;color:#fff;font-style:normal;font-size:10.5px;text-transform:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 3px}
.mx2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.mx2>div{border-radius:16px;padding:10px 12px;color:#fff;font-weight:600;line-height:1.35;align-content:start;display:grid}.mx2 .c0,.mxs .c0{background:#c7361f;color:#fff}.mx2 .c1,.mxs .c1{background:#1d57b5;color:#fff}.mxs{gap:8px}.mxs div{padding:5px 10px;font-size:14px}.mxs b{font-size:25px}
.mxi{text-align:center;background:var(--soft);border-radius:14px;padding:8px 12px}.mxi b{font:400 27px/1.1 "Lilita One",sans-serif;overflow-wrap:anywhere}
${SO.CSS}`;document.head.append(css);
// Bandeau « Léa a rejoint la partie », le même sur tous les téléphones
const ann=document.createElement("div");ann.id="ann";ann.setAttribute("role","status");document.body.append(ann);let anT=0,anQ=[],anD=0;
// Un message reste 3,6 s, ou 1,5 s quand un autre attend
const file=()=>{if(!anT)return suivante();clearTimeout(anT);anT=setTimeout(suivante,Math.max(0,1500-Date.now()+anD))};
const liste=l=>l.length>1?l.slice(0,-1).join(", ")+" et "+l.at(-1):l[0];
const annonce=(l,bye)=>{if(!l.length)return;const m=anQ.at(-1);if(m&&m.bye===!!bye&&!m.vu)m.l.push(...l);else anQ.push({l:[...l],bye:!!bye});file()};
const suivante=()=>{const m=anQ.shift();clearTimeout(anT);anT=0;if(!m){ann.textContent="";return}m.vu=1;ann.className=m.bye?"bye":"";ann.textContent=m.t||`${liste(m.l)} ${m.l.length>1?"ont":"a"} ${m.bye?"quitté":"rejoint"} la partie`;ann.style.animation="none";void ann.offsetWidth;ann.style.animation="";try{navigator.vibrate?.(m.bye?40:[60,60,60])}catch{}anD=Date.now();anT=setTimeout(suivante,anQ.length?1500:3600)};
const dis=t=>{anQ.push({l:[],t,bye:true});file()};

// ============================== CONDUITE DES PARTIES ==============================
let U={},tm=0;
// Blind test à la voix : seul le téléphone qui passe la musique connaît le morceau
const BV={tour:VT.tour,morceau:()=>{const Q=X().bv,d=Q?.d;if(d)d.r=Math.min(Q.T.r,d.len);return BT.titre(d)},act:(T,s,a)=>VT.act(T,s,a,{chanson:BV.morceau})};
const eng=Q=>SO.E[Q.g]||(Q.g==="bv"?BV:Q.g==="mx"?ES:Q.g==="coin"?C:Q.g==="pim"?P:Q.g==="che"?H:L);
const cur=()=>{const g=Z.S.v;return X()[g]?.T?X()[g]:null};
const hum=Q=>Q.seats.map((s,i)=>s.k==="hum"?i:-1).filter(i=>i>=0);
const moi=Q=>Q.net?Q.net.me:hum(Q).length===1?hum(Q)[0]:Q.seen??-1;
const tourne=Q=>{const t=eng(Q).tour(Q.T);return Q.g==="pim"&&Q.T.ph==="over"?-1:t};
const cache=Q=>{const t=tourne(Q);return!Q.net&&t>=0&&Q.seats[t].k==="hum"&&hum(Q).length>1&&Q.seen!==t};
const nom=(Q,s)=>s===moi(Q)&&(Q.net||hum(Q).length===1)?"Toi":esc(Q.seats[s].n);
const suite=()=>{clearTimeout(tm);const Q=cur();if(!Q||document.hidden)return;if(Q.g==="che"){tic();tc||=setInterval(tic,250)}if(Q.net&&!Q.net.host)return;
 if(Q.g==="bv"){if(Object.keys(Q.T.ec).length)tm=setTimeout(()=>{if(cur()===Q&&VT.vieux(Q.T)){Net.etat();render()}else suite()},3000);return}
 // Chelem : n'importe qui peut agir, le moteur donne le prochain coup automatique et son délai
 if(Q.g==="che"){const n=H.auto(Q.T,Q.seats);if(n)tm=setTimeout(()=>{if(cur()===Q&&!joue(n.s,n.a))suite()},n.ms);return}
 const E=eng(Q),t=E.tour(Q.T);
 if(t>=0&&Q.seats[t].k==="bot")tm=setTimeout(()=>{if(cur()===Q)joue(t,E.bot(Q.T,t))},["scr","jr"].includes(Q.g)?800:SO.E[Q.g]?1100:Q.T.ph==="bid"?750:650);
 else if(t<0&&Q.T.ph==="pli")tm=setTimeout(()=>{if(cur()===Q&&Q.T.ph==="pli")joue(0,{go:1})},1700)};
const joue=(s,a)=>{const Q=cur();if(!Q)return false;if(Q.net&&!Q.net.host){Net.agit(Q,a);return true}
 if(!eng(Q).act(Q.T,s,a))return false;Q.v=(Q.v||0)+1;if(Q.net)Net.etat();render();return true};
const lance=(g,T,seats,net)=>{U={};X()[g]={g,T,seats,v:1,seen:-1,...(net?{net}:{})};Z.S.v=g;wake()};
const dep=(g,o)=>SO.E[g]?SO.E[g].neuf({...o,un:o.tel!=="new"||!WEB,vu:X()[g+"v"]||[]}):g==="mx"?ES.neuf({n:o.n,c:o.c,lv:o.lv,eq:o.eq,un:o.tel!=="new"||!WEB,vu:X().mxv||[]}):g==="coin"?C.neuf({but:o.but,ann:o.ann,anc:o.anc,pas:o.pas,sa:o.sa}):g==="pim"?P.neuf({n:o.n,mis:o.mis}):g==="che"?H.neuf({n:o.n,lv:o.nv,r:o.lv,nm:o.man,ch:o.ch,vq:X().vuq||[],vm:X().vum||[]}):L.neuf({g,n:o.n,lv:o.lv});
const places=(g,o,nh)=>{const n=g==="coin"?4:o.n,b=[...BOTS[g]],hs=g==="coin"&&nh===2&&o.duo?[0,2]:range(0,nh-1).map(x=>x[0]);let k=0;return range(0,n-1).map(([i])=>hs.includes(i)?{k:"hum",n:nh>1?o.nm[k++]:"Toi"}:{k:"bot",n:b.shift()||"Robot"})};
// Dictionnaire : chargé à la première partie de lettres
let dicP;const dico=()=>L.charge()?Promise.resolve():dicP??=new Promise((r,n)=>{const s=document.createElement("script");s.src="mots.js";s.onload=()=>{L.charge();r()};s.onerror=()=>{dicP=null;s.remove();n()};document.head.append(s)});

// ============================== PLUSIEURS TÉLÉPHONES ==============================
// Le téléphone qui crée la table mène la partie. Les messages passent, chiffrés avec le code, par des relais MQTT publics.
const BR=globalThis.ZRELAIS||["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],ALP="23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const te=new TextEncoder,td=new TextDecoder,u16=n=>[n>>8,n&255],chaine=s=>{const b=te.encode(s);return[...u16(b.length),...b]};
const trame=(t,...parts)=>{const b=parts.flatMap(p=>[...p]);let n=b.length;const l=[];do{let d=n%128;n=Math.floor(n/128);if(n)d|=128;l.push(d)}while(n);return new Uint8Array([t,...l,...b])};
const salle=t=>{if(!WEB)return null;const s=String(t||"").toUpperCase().normalize("NFD").replace(/[^A-Z0-9]/g,""),w=s.slice(0,-4),k=s.slice(-4);return ANIMAUX.includes(w)&&[...k].every(c=>ALP.includes(c))?w+"-"+k:null};
const Net={code:"",ws:[],host:false,cle:null,tp:"",vus:new Set,att:null,
 async ouvre(code,host){if(this.code===code&&this.host===host)return;this.ferme();this.code=code;this.host=host;this.last=0;this.ep=null;const k=await crypto.subtle.importKey("raw",te.encode(code),"PBKDF2",false,["deriveBits"]),b=new Uint8Array(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:te.encode("zigzag-table"),iterations:120000},k,384));if(this.code!==code)return;
  this.cle=await crypto.subtle.importKey("raw",b.slice(0,32),"AES-GCM",false,["encrypt","decrypt"]);this.tp="zigzag/"+[...b.slice(32)].map(x=>x.toString(16).padStart(2,"0")).join("");BR.forEach((_,i)=>this.lie(i,code));clearInterval(this.iv);this.iv=setInterval(()=>this.bat(),12000)},
 lie(i,code){if(this.code!==code||!code)return;let w;try{w=new WebSocket(BR[i],"mqtt")}catch{return}w.binaryType="arraybuffer";let buf=new Uint8Array(0);this.ws[i]=w;
  w.onopen=()=>w.send(trame(0x10,chaine("MQTT"),[4,2,0,45],chaine("zz"+Math.random().toString(36).slice(2,14))));
  w.onmessage=e=>{const n=new Uint8Array(e.data),b=new Uint8Array(buf.length+n.length);b.set(buf);b.set(n,buf.length);buf=b;for(;;){if(buf.length<2)return;let l=0,m=1,p=1,d;do{if(p>=buf.length)return;d=buf[p++];l+=(d&127)*m;m*=128}while(d&128);if(buf.length<p+l)return;const t=buf[0]>>4,x=buf.slice(p,p+l);buf=buf.slice(p+l);
    if(t===2){if(x[1])w.close();else w.send(trame(0x82,u16(1),chaine(this.tp+(this.host?"/h":"/c")),[0]))}else if(t===9){w.pret=true;this.pret()}else if(t===3)this.recu(x.slice(2+(x[0]<<8|x[1])))}};
  w.onclose=()=>{w.pret=false;if(this.ws[i]===w&&this.code===code){affNet();setTimeout(()=>{if(!document.hidden&&this.ws[i]===w)this.lie(i,code)},2500+Math.random()*2000)}}},
 get ok(){return this.ws.some(w=>w?.pret&&w.readyState===1)},
 pret(){affNet();if(this.host)this.etat();else this.salut()},
 async envoie(d,o){const{cle,tp,ws}=this;if(!cle)return;const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},cle,te.encode(JSON.stringify(o)))),m=trame(0x30,chaine(tp+"/"+d),iv,c);for(const w of ws)if(w?.pret&&w.readyState===1)w.send(m)},
 async recu(b){let o;try{o=JSON.parse(td.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:b.slice(0,12)},this.cle,b.slice(12))))}catch{return}this.host?this.chezHote(o):this.chezInvite(o)},
 salut(){if(X().nom)this.envoie("h",{t:"hi",id:X().id,n:X().nom})},
 bat(){for(const w of this.ws)if(w?.pret&&w.readyState===1)w.send(new Uint8Array([0xC0,0]));if(this.host)this.etat();else{const T=X().lob;if(!T?.recu||Date.now()-T.recu>30000)this.salut()}},
 // --- côté créateur ---
 etat(){const B=X().lob;if(!B?.host||!this.host)return;B.vu=Date.now();B.v=(B.v||0)+1;const jt=jeuT(B),Q=B.on&&!jt?X()[B.g]:null,T=Q?Q.T:jt&&B.on?TB.vue(B):null;this.envoie("c",{t:"st",ep:B.ep,v:B.v,g:B.g,on:!!T,max:B.max,seats:Q?Q.seats:B.seats,T,hn:X().nom||"",now:Date.now()})},
 chezHote(o){const B=X().lob;if(!B?.host)return;const jt=jeuT(B),Q=B.on&&!jt?X()[B.g]:null;
  if(o.t==="hi"){const l=Q?Q.seats:B.seats,n=String(o.n||"").replace(/\s+/g," ").trim().slice(0,16)||"Invité",d=l.find(s=>s.id===o.id);let neuf=!d;
   // Deux « Léa » à la même table : la deuxième devient « Léa 2 »
   const seul=()=>{let x=n,k=2;while(l.some(s=>s!==d&&s.n.toLowerCase()===x.toLowerCase()))x=n.slice(0,14)+" "+k++;return x};
   if(d){if((d.dit||d.n)!==n)d.n=seul();d.dit=n;if(Q&&libre(Q.g)){const i=l.indexOf(d);neuf=Q.T.off.includes(i);if(eng(Q).revient){if(neuf)eng(Q).revient(Q.T,i)}else Q.T.off=Q.T.off.filter(x=>x!==i)}}
   else{const s={k:"net",id:o.id,n:seul(),dit:n};if(Q&&!libre(Q.g)){const b=l.find(s=>s.k==="bot");if(b)Object.assign(b,s);else neuf=false}else if(l.length<B.max){l.push(s);if(Q&&eng(Q).entre)eng(Q).entre(Q.T);else if(Q)Q.T.sc.push(0)}else neuf=false}
   if(neuf)annonce([l.find(s=>s.id===o.id).n]);this.etat();if(["xlob",B.g].includes(Z.S.v)&&!(jt&&B.on))render()}
  if(o.t==="bye"){const s=(Q?Q.seats:B.seats).find(s=>s.id===o.id);if(!s||s.k!=="net")return;const n=s.n;if(Q&&eng(Q).part){const i=Q.seats.indexOf(s);if(Q.T.off.includes(i))return;eng(Q).part(Q.T,i)}else if(Q?.g==="bv"){const i=Q.seats.indexOf(s);if(Q.T.off.includes(i))return;Q.T.off.push(i);delete Q.T.ec[i];if(Q.T.ph==="joue")VT.tous(Q.T,{chanson:BV.morceau})}else if(Q){s.k="bot";s.n+=" (robot)";delete s.id;delete s.dit}else B.seats=B.seats.filter(x=>x!==s);annonce([n],1);this.etat();if(!(jt&&B.on))render()}
  if(o.t==="act"&&jt){if(B.on&&!this.vus.has(o.a)){this.vus.add(o.a);if(TB.acte(B,o.id,o.x)&&TB.ici(B))render()}this.etat()}
  if(o.t==="act"&&Q){if(this.vus.has(o.a))return this.etat();this.vus.add(o.a);const s=Q.seats.findIndex(s=>s.id===o.id);if(s<0)return;if(eng(Q).act(Q.T,s,o.x)){Q.v++;this.etat();if(Z.S.v===Q.g)render()}else this.etat()}},
 // --- côté invité ---
 chezInvite(o){const B=X().lob;if(!B||B.host)return;if(o.t==="fin"){dis("La table est fermée");oublie(B);this.ferme();render();return}
  if(o.t!=="st")return;if(B.ep===o.ep&&o.v<=(B.v||0)&&B.recu){B.recu=Date.now();return}const jt=jeuT(o),ici=TB.ici(B),neuf=!B.on&&o.on||jt&&o.on&&B.T?.code!==o.T.code;
  // Qui vient d'arriver, qui est parti
  const off=o.T?.off||[],la=o.seats.filter((s,i)=>s.id&&!(libre(o.g)&&off.includes(i))).map(s=>({id:s.id,n:s.n}));if(B.recu&&B.la){const x=X().id;annonce(la.filter(s=>s.id!==x&&!B.la.some(y=>y.id===s.id)).map(s=>s.n));annonce(B.la.filter(s=>s.id!==x&&!la.some(y=>y.id===s.id)).map(s=>s.n),1)}
  if(B.on&&!o.on&&!o.seats.some(s=>s.id===X().id))this.salut();
  if(!o.on&&(ici||IDS.includes(Z.S.v)&&X()[Z.S.v]?.net)){if(!ici)X()[Z.S.v]=null;Z.S.v="xlob"}
  const tj=JSON.stringify([o.on,o.g,o.seats,o.T]),pareil=jt&&tj===B.tj;Object.assign(B,{ep:o.ep,v:o.v,g:o.g,on:o.on,max:o.max,seats:o.seats,hn:o.hn,la,tj,T:jt?o.T:null,recu:Date.now()});this.att=null;clearTimeout(this.rt);affNet();if(pareil)return;
  if(o.on&&jt){const v=TB.recoit(B,o.T,X().id);if(v&&(neuf||Z.S.v==="xlob")){U={};Z.S.v=v}else if(!v&&ici)Z.S.v="xlob"}
  else if(o.on){const me=o.seats.findIndex(s=>s.id===X().id);if(me>=0){X()[o.g]={g:o.g,T:o.T,seats:o.seats,v:o.v,dt:o.now?Date.now()-o.now:0,net:{code:this.code,host:false,me}};if(neuf||Z.S.v==="xlob"){U={};Z.S.v=o.g}}}
  if(["xlob",o.g].includes(Z.S.v)||TB.ici(B))render()},
 agit(Q,x){const m={t:"act",id:X().id,a:Math.random().toString(36).slice(2),x};this.att=m;this.envoie("h",m);clearTimeout(this.rt);let k=0;const re=()=>{if(this.att===m&&k++<6){this.envoie("h",m);this.rt=setTimeout(re,2500)}};this.rt=setTimeout(re,2500);affNet()},
 ferme(){clearInterval(this.iv);clearTimeout(this.rt);const w=this.ws;this.code="";this.ws=[];this.cle=null;this.att=null;this.vus.clear();w.forEach(x=>{if(x)x.onmessage=null});setTimeout(()=>w.forEach(x=>{try{x.close()}catch{}}),400)}};
const affNet=()=>{const e=$("xnet");if(e)e.textContent=etatNet();const s=$("xsans");if(s)s.hidden=Net.ok};
const etatNet=()=>Net.att?"Envoi…":Net.ok?"Connecté":navigator.onLine?"Connexion…":"Pas de réseau";
const ligneT=c=>`<div class="row" style="flex-wrap:nowrap"><p style="flex:2">Table <b>${c}</b> : <span id="xnet" role="status">${etatNet()}</span></p><button data-a="inv" data-v="${c}">Inviter</button></div>`,ligneNet=Q=>Q.net?ligneT(Q.net.code):"";
// Jeux de mots à plusieurs téléphones : bas de l'écran, et ce qu'attend chacun
const sur=()=>Date.now()-(U.sur2||0)<4000;
const SUITE={pile:h=>`${h} note les points et passe les manches.`,duel:h=>`${h} note les points et passe les manches.`,blind:h=>`${h} passe au morceau suivant.`,bac:h=>`${h} lance la manche pour tout le monde.`,qui:h=>`${h} passe au tour suivant.`,intrus:h=>`${h} note les votes et passe les manches.`,emission:h=>`${h} mène la partie et compte les points.`};
const bas=(d,sans)=>{const B=X().lob;if(!B||B.code!==d.tb)return`<p>Cette table est fermée.</p>`;if(d.lead||B.host)return`<button data-a="tfin">${sur()?"Touche encore pour arrêter la partie":"Arrêter et revenir à la table"}</button>`;const h=B.hn?`<b>${esc(B.hn)}</b>`:"Le téléphone qui a créé la partie";
 return`<p class="lig">${d.r>(d.len||(B.ge==="pile"?d.n*2:1e9))?`${h} peut relancer une partie.`:SUITE[B.ge]?.(h)||""}</p>${sans?`<button id="xsans" data-a="${sans}" ${Net.ok?"hidden":""}>Pas de réseau : continuer sans attendre</button>`:""}<button data-a="tquit">${sur()?"Touche encore pour quitter":"Quitter la partie"}</button>`};
// Qui a déjà envoyé ses points
const rendu=(d,un,des)=>{const but=d.g==="bac"?Math.min(d.r,d.len+1)-1:d.r,o=d.names.map((n,i)=>i!==d.me-1&&(d.fa?.[i]||0)>=but?esc(n):"").filter(Boolean),t=d.names.length-(d.me<=d.names.length);return t>0?`<p class="lig" role="status">${o.length===t?"Tout le monde "+un:o.length?`${liste(o)} ${o.length>1?des:un}`:"On attend les autres"}.</p>`:""};
// Ferme ce qui dépend de la table
const vide=B=>{const g=B.g;if(X()[g]?.net)X()[g]=null;for(const k of["p","d","b","q","u","e","k"])if(Z.S[k]?.tb===B.code)Z.S[k]=null;X().lob=null;Z.S.v="home"},oublie=B=>{vide(B);Z.sansLien()};
const partT=()=>{const B=X().lob;if(!B)return;if(B.host)Net.envoie("c",{t:"fin"});else Net.envoie("h",{t:"bye",id:X().id});oublie(B)};
// Créer une table, ou garder celle qu'on a déjà quand on change de jeu
const garde2=()=>{const B=X().lob;return B?.host?B:null};
const table=(g,max,joue)=>{const s={k:"hum",id:X().id,n:X().nom||"Hôte"};let B=garde2();const l=B?B.seats.filter(x=>x.id!==s.id):[];if(B&&l.length+joue<=max){if(B.on){if(X()[B.g]?.net)X()[B.g]=null;encore()}Object.assign(B,{g,max,ge:null,seats:joue?[s,...l]:l})}
 else{if(X().lob){const v=Z.S.v;partT();Z.S.v=v}const code=ANIMAUX[Math.floor(Math.random()*ANIMAUX.length)]+"-"+[...crypto.getRandomValues(new Uint8Array(4))].map(x=>ALP[x%ALP.length]).join("");B=X().lob={code,host:true,g,max,seats:joue?[s]:[],on:false,v:0,ep:Math.random().toString(36).slice(2)}}
 Net.ouvre(B.code,true);wake();Z.S.v="xlob";Net.etat()};
// Places à la table : autant que de joueurs, ou le nombre choisi si l'ordinateur complète
const placeT=B=>B.g==="coin"?4:Math.max(st(B.g).n||2,B.seats.length);
const libT=(t="Créer la partie")=>{const B=garde2();return B&&B.seats.length?`${B.on?"Changer de jeu à":"Revenir à"} la table ${B.code}`:t};
document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(tm);return}if(Net.code){BR.forEach((_,i)=>{const w=Net.ws[i];if(!w||w.readyState>1)Net.lie(i,Net.code)});if(!Net.host)Net.salut()}suite()});

// ============================== ÉCRANS DE RÉGLAGE ==============================
const xs=(g,k,o,c)=>seg(`x.${g}.${k}`,o,st(g)[k],c);
const inNom=(ph="Ton prénom")=>fs(ph,`<input data-x="nom" maxlength="16" autocomplete="off" placeholder="Prénom" enterkeyhint="go" value="${esc(X().nom||"")}">`);
// Bouton qui attend un prénom
const goN=(t,a,bl)=>`<button class="go" data-a="${a}" data-nom="1" ${bl?'data-bl="1"':""} ${bl||!X().nom?"disabled":""}>${t}</button>`;
const valide=()=>{for(const b of document.querySelectorAll("#app [data-nom]"))b.disabled=!!b.dataset.bl||!X().nom};
const go=(t,a,d)=>`<button class="go" data-a="${a}" ${d?"disabled":""}>${t}</button>`;
V.xset=()=>{const g=X().g,o=st(g);let h=top(NG[g]);
 if(g==="bingo")return h+fs("Grille",xs(g,"th",[["parc","Dans le parc"],["route","Sur la route"]],"q"))+fs("Taille",xs(g,"c",[[3,"3 × 3, rapide"],[4,"4 × 4"]],"q"))+go("Nouvelle grille","xgo");
 if(g==="miss")return h+gens(o.nm,0,8,o.nm.length>1?"Touche un prénom pour le retirer.":"Seul sur ce téléphone, n'ajoute personne : les missions sont pour toi. À plusieurs, ajoutez tout le monde.")+go("Distribuer les missions","xgo");
 if(WEB)h+=fs("Téléphones",xs(g,"tel",[["one","Un seul"],["new","Chacun le sien"]],"q"));const nu=WEB&&o.tel==="new";
 if(coop(g)){if(!nu)h+=gens(o.nm,3,maxi(g),"Vous vous passez le téléphone, et l'écran se cache entre deux joueurs.");h+=g==="dix"?fs("Manches",xs(g,"len",[[3,"3, rapide"],[5,"5"],[8,"8"]])):fs("Mots",xs(g,"lv",[[1,"Dès 8 ans"],[2,"Plus variés"],[3,"Parc"]]))+fs("Manches",xs(g,"len",[[5,"5, rapide"],[7,"7"],[13,"13"]]))}else if(g==="mx")h+=fs("Équipes",xs(g,"eq",[[2,"Rouges contre Bleus"],[1,"Tous ensemble, dès 2"]],"q"))+(nu&&o.eq===2?"<p>À deux ou trois, vous jouez tous ensemble.</p>":"")+fs("Mots",xs(g,"lv",[[1,"Dès 8 ans"],[2,"Plus variés"],[3,"Parc"]]))+fs("Grille",xs(g,"c",[[16,"16 mots, rapide"],[24,"24 mots"]],"q"));else{
 if(g!=="coin")h+=fs(nu?"L'ordinateur complète jusqu'à":"Joueurs, ordinateur compris",xs(g,"n",range(g==="pim"||g==="mine"?3:2,SO.E[g]?maxi(g):g==="pim"?8:4),"n"));const nm=g==="coin"?4:o.n;
 const k=o.nm.length;if(!nu)h+=gens(o.nm,0,maxi(g),k<2?"Tu joues contre l'ordinateur"+(g==="coin"?", avec un partenaire robot":"")+". Vous êtes plusieurs ? Ajoutez tout le monde, toi aussi.":(g==="che"?"Posez le téléphone au milieu : chacun a son buzzer":"Vous vous passez le téléphone")+(k<nm?", et l'ordinateur complète.":".")+(g==="coin"&&k>2?` <b>Équipe A :</b> ${esc(o.nm[0])} et ${esc(o.nm[2])}. <b>Équipe B :</b> ${esc(o.nm[1])} et ${esc(o.nm[3]||"un robot")}.`:""));
 }if(g==="coin"){h=h.replace("</h2><button data-a=\"rules\">Règles</button></div>",x=>x+`<button data-a="tuto" style="background:#fff;color:#14284b">Apprendre à jouer, pas à pas</button>`);if(!nu&&o.h===2)h+=fs("Vous êtes",xs(g,"duo",[[1,"Partenaires"],[0,"Adversaires"]],"q"));h+=fs("Partie en",xs(g,"but",[[500,"500"],[1000,"1000"],[2000,"2000"]]))+fs("Conseils pour débutants, sur ce téléphone",xs(g,"aide",[[0,"Non"],[1,"Oui"]],"q"))+`<details ${U.det?"open":""} data-det><summary style="font-weight:800;min-height:44px;cursor:pointer">Règles de la table</summary><div style="display:grid;gap:14px">${fs("Enchères",xs(g,"pas",[[5,"82, 85, 90…"],[10,"82, 90, 100…"],[1,"Au point près"]]))}${fs("Tierces, cinquantes, cents, carrés",xs(g,"ann",[[1,"Avec"],[0,"Sans"]],"q"))}${o.ann?fs("Les annonces aident à faire le contrat",xs(g,"anc",[[1,"Oui"],[0,"Non"]],"q")):""}${fs("Sans-atout",xs(g,"sa",[[1,"Autorisé"],[0,"Non"]],"q"))}</div></details>`}
 if(g==="flp")h+=fs("Partie en",xs(g,"but",[[100,"100, rapide"],[200,"200"]],"q"))+fs("Afficher le risque de doublon",xs(g,"ri",[[0,"Non"],[1,"Oui"]],"q"));
 if(g==="sky")h+=fs("On s'arrête à",xs(g,"but",[[0,"1 manche"],[50,"50 points"],[100,"100 points"]]));
 if(g==="mine")h+=fs("Manches",xs(g,"man",[[1,"1, rapide"],[3,"3"]],"q"));
 if(g==="pim")h+=fs("Missions",xs(g,"mis",[[1,"Une par manche"],[0,"Sans, pour apprendre"]],"q"));
 if(g==="che")h+=fs("Questions et mots",xs(g,"nv",[[1,"Dès 10 ans"],[2,"Plus difficiles"]],"q"));
 if(["scr","jr","che"].includes(g)&&(nu||o.h<o.n))h+=fs("Niveau de l'ordinateur",xs(g,"lv",[[1,"Facile"],[2,g==="jr"?"À ton niveau":"Moyen"],[3,g==="scr"?"Expert":"Fort"]]));
 if(g==="che")h+=fs("Manches avant la finale",xs(g,"man",[[1,"1, environ 7 min"],[2,"2, environ 12 min"]],"q"))+fs("Chronomètre",xs(g,"ch",[[1,"Normal"],[2,"Long"],[0,"Sans"]]));
 return h+(nu?inNom()+`<p>Il faut du réseau. Garde ce téléphone ouvert : c'est lui qui mène la partie.</p>`+(garde2()?.seats.length>maxi(g)?`<p><b>Vous êtes ${garde2().seats.length} à la table ${garde2().code}, et ${NG[g]} se joue à ${maxi(g)} au plus.</b> Choisis un autre jeu, ou un seul téléphone.</p>`:goN(libT("Créer la table"),"xtable")):coop(g)?partir("xgo",3,o.nm):go("Commencer","xgo"))};
V.xlob=()=>{const B=X().lob;if(!B)return top("Table");let h=top(nomJ(B.g));const l=B.seats||[],id=X().id,jt=jeuT(B),eq=B.g==="coin"||B.g==="briques",ici=l.some(s=>s.id===id);
 if(!B.host&&!B.recu)return h+`<div class="info"><h2>${B.code}</h2><p>On cherche la table… <span id="xnet" role="status">${etatNet()}</span></p></div><p>Le téléphone qui a créé la table doit être allumé, avec Zigzag ouvert.</p><button data-a="xquit">Annuler</button>`;
 if(!B.host&&!ici)return h+`<div class="info"><h2>${l.length>=B.max?"Cette table est complète":B.on?"La partie est en cours":"Tu n'es plus à la table"}</h2><p>${B.on&&l.length<B.max?"Reste ici : tu auras ta place à la prochaine partie. À table : ":""}${l.map(s=>esc(s.n)).join(", ")}${B.on&&l.length<B.max?".":""}</p></div>${l.length>=B.max||B.on?"":go("Reprendre ma place","tsalut")}<button data-a="xquit">Quitter la table</button>`;
 if(B.g==="bv")h+=B.host?`<p class="lig">${BT.THS&&Z.S.set.src==="auto"?"Thème : <b>"+esc(BT.THS.find(x=>x[0]===(Z.S.set.sel==="pl"?"pl":Z.S.set.th||"base"))?.[1]||"")+"</b>. ":""}Ce téléphone passe la musique${st("bv").jh?" et joue aussi":""}.</p>`:"";
 else if(jt&&B.host&&!ici)h+=`<p class="lig">Ce téléphone passe la musique et montre les réponses.</p>`;
 if(B.on&&!B.host)h+=`<div class="info"><h2>La partie est en cours</h2><p>Tu joues dès la prochaine manche.</p></div>`;
 h+=`<div class="info"><span>Code de la table</span><div class="big code" style="font-size:clamp(34px,11vw,52px)">${B.code}</div><button class="go" data-a="inv" data-v="${B.code}">Inviter : QR code, WhatsApp</button></div><p class="lig"><span id="xnet" role="status">${etatNet()}</span>, ${pl(l.length,"joueur")} sur ${B.max}</p><div class="jr2">${l.map((s,i)=>`<div class="jo">${esc(s.n)}${s.id===id?" (toi)":""}${eq?`<em>${B.g==="coin"?i%2?"Équipe B":"Équipe A":i%2?"Bleus":"Rouges"}</em>`:""}${B.host&&s.id!==id?`<button class="ote" data-a="tote" data-v="${s.id}" aria-label="Retirer ${esc(s.n)}">✕</button>`:""}</div>`).join("")}</div>`;
 if(B.g==="bv")h+=essaiMic();const chg=`<button data-a="treg">Changer de jeu ou de réglages</button>`;
 if(B.host&&B.g==="bv")h+=`<p>${l.length?"On peut encore arriver en cours de partie.":"Invite au moins une personne : ce téléphone ne fait que passer la musique."}</p>`+go("Commencer","xstart",!l.length)+chg;
 else if(B.host&&jt){const min=TB.min({...Z.S.set,g:B.g}),mq=min-l.length;h+=(eq&&l.length>2?`<button data-a="xmix">Changer les équipes</button>`:"")+`<p>${mq>0?`Il faut encore ${pl(mq,"joueur")}. Chacun scanne le QR code et donne son prénom.`:"On peut encore arriver en cours de partie."}</p>`+go("Commencer","xstart",mq>0)+chg}
 else if(B.host&&B.g==="mx")h+=`<p>${l.length<2?"Il faut encore un joueur. Chacun scanne le QR code et donne son prénom.":"Vous choisirez les équipes à l'écran suivant. On peut encore arriver en cours de partie."}</p>`+go("Commencer","xstart",l.length<2)+chg;
 else if(B.host&&coop(B.g))h+=`<p>${l.length<3?`Il faut encore ${pl(3-l.length,"joueur")}. Chacun scanne le QR code et donne son prénom.`:"On peut encore arriver en cours de partie."}</p>`+go("Commencer","xstart",l.length<3)+chg;
 else if(B.host)h+=(eq&&l.length>1?`<button data-a="xmix">Changer les équipes</button>`:"")+`<p>${l.length<placeT(B)?`L'ordinateur jouera ${placeT(B)-l.length>1?`à ${placeT(B)-l.length} places`:"à une place"}. Quelqu'un peut encore la prendre en cours de partie.`:l.length<B.max?"Attends que tout le monde soit là : ce jeu n'accepte personne en cours de partie.":"Tout le monde est là."}</p>`+go("Commencer","xstart")+chg;else if(!B.on)h+=`<p>On attend que ${B.hn?`<b>${esc(B.hn)}</b>`:"le créateur de la table"} lance la partie.</p>`;
 return h+`<button data-a="xquit">Quitter la table</button>`};
// Suite de l'écran de réglage des jeux de mots, quand chacun a son téléphone
const creer=s=>{const en=TB.enceinte(s);return(en?"":inNom())+`<p>${en?"Ce téléphone sert d'enceinte : il lance la musique et montre les réponses. Les autres écrivent sur le leur.":"Les autres scannent le QR code ou tapent le code, puis donnent leur prénom. Ce téléphone mène la partie : garde-le ouvert."} Il faut du réseau.</p>`+(en?go(libT(),"tcree"):goN(libT(),"tcree")+`<button data-a="opt" data-k="hl" data-v="1">Pas de réseau ? Jouer avec un QR code</button>`)};
const cover=(Q,t)=>`<div class="card" style="min-height:46vh"><div><p class="word">Passe à ${esc(Q.seats[t].n)}</p><p>Les cartes sont cachées. À toi quand tu as le téléphone en main.</p></div></div><button class="go" data-a="xvu" style="min-height:84px">C'est moi, ${esc(Q.seats[t].n)}</button>`;

// ============================== COINCHE ==============================
const rouge=c=>[1,2].includes(c>>3),NR=["sept","huit","neuf","dix","valet","dame","roi","as"];
const carte=(c,k="")=>`<div class="pc ${k} ${rouge(c)?"r":""}" role="img" aria-label="${NR[c&7]} de ${C.NCOUL[c>>3]}">${C.RANG[c&7]}<small>${C.COUL[c>>3]}\uFE0E</small></div>`;
const tri=(h,t)=>{const o=[0,1,3,2];return[...h].sort((a,b)=>o.indexOf(a>>3)-o.indexOf(b>>3)||C.fo(b,t??9,b>>3)-C.fo(a,t??9,a>>3))};
const larg=n=>`style="padding-right:calc(62px - (100% - 62px)/${Math.max(4,n-1)});${n<5?`width:${62*n+20}px;margin-inline:auto`:""}"`;
const ctx=k=>k?`${k.cap?"Capot":k.n} ${k.t===4?"sans-atout":C.COUL[k.t]+"\uFE0E"}${k.x>1?k.x>2?", surcoinché":", coinché":""}`:"";
V.coin=()=>{const Q=cur();if(!Q)return top(NG.coin)+go("Nouvelle partie","xnew");const T=Q.T,t=tourne(Q),m0=moi(Q),m=m0<0?0:m0,k=T.ct,me=m0>=0&&!cache(Q),E=m&1,eq=e=>[0,1,2,3].filter(s=>(s&1)===e).map(s=>nom(Q,s)).join(" et ");
 let h=top("Coinche")+`<div class="score">${[E,1-E].map(e=>`<div class="${T.sc[e]>T.sc[1-e]?"lead":""}">${eq(e)}<b>${T.sc[e]}</b></div>`).join("")}</div>`+ligneNet(Q);
 if(T.ph==="over")return h+`<div class="card"><div><p class="word">${eq(T.res.win)}</p><p>${T.res.win===E&&(Q.net||hum(Q).length===1)?"Bravo, c'est gagné !":"remportent la partie."}</p></div></div>`+(Q.net&&!Q.net.host?"":go("Rejouer","xnew"));
 if(cache(Q))return h+(T.ph==="bid"&&T.bids.length?`<p class="lig">${T.bids.slice(-3).map(b=>esc(Q.seats[b.s].n)+" : "+mise(b)).join(", ")}</p>`:k?`<p class="lig">Contrat : <b>${ctx(k)}</b> par ${esc(Q.seats[k.s].n)}</p>`:"")+cover(Q,t);
 if(T.ph==="fin"){const r=T.res,A2=[E,1-E],li2=(n,f)=>`<tr><td>${n}</td>${A2.map(e=>`<td>${f(e)}</td>`).join("")}</tr>`;return h+`<div class="card" style="min-height:0"><div style="width:100%"><p class="word" style="font-size:32px">${ctx(k)} ${r.fait?"réussi":"chuté"}</p><p>Demandé par ${nom(Q,k.s)}</p><table class="res" style="margin-top:12px"><tr><th></th>${A2.map(e=>`<th>${eq(e)}</th>`).join("")}</tr>${li2("Points",e=>r.p[e])}${T.ann?li2("Annonces",e=>r.a[e]):""}${li2("Belote",e=>r.b[e])}${li2("Marqué",e=>"+"+r.g[e])}</table></div></div>`+go(r.win>=0?"Voir le résultat":"Donne suivante","xsuite")}
 // Table : moi en bas, le joueur suivant à droite
 const pos=[[m,"s"],[(m+1)%4,"d"],[(m+2)%4,"h"],[(m+3)%4,"g"]],voir=U.der&&T.der?T.der:T.pli,lastB=s=>T.bids.filter(b=>b.s===s).at(-1);
 const place=([s,z])=>{const c=voir.find(x=>x.s===s),b=T.ph==="bid"?lastB(s):null,bel=c&&s===T.bel&&c.c>>3===k?.t&&[5,6].includes(c.c&7)&&!U.der;const nw=!U.der&&T.pli.at(-1)?.s===s;
  return`<div class="pl ${t===s?"on2":""}" style="grid-area:${z}"><span class="t">${nom(Q,s)}${s===T.don?" (donne)":""}</span>${T.ph==="bid"?(b?`<span class="bu ${b.t===1||b.t===2?"r":""}">${mise(b)}</span>`:`<span style="min-height:30px"></span>`):c?`<div class="${nw?"new":""}">${carte(c.c,"sm")}</div>`:`<div class="v"></div>`}${bel?`<b>${T.belv>1?"Rebelote !":"Belote !"}</b>`:""}</div>`};
 h+=`<div class="tab">${pos.map(place).join("")}<div style="grid-area:m;text-align:center;line-height:1.25">${k?`<b class="big" style="font-size:24px">${ctx(k)}</b><br><span style="font-size:14px">${nom(Q,k.s)}</span>`:T.ph==="bid"?`<span style="font-size:14px;font-weight:600">${T.redo?"Tout le monde a passé, on redonne":"Enchères"}</span>`:""}${U.der?`<br><b>Dernier pli</b>`:""}</div></div>`;
 if(T.ph!=="bid"&&T.ann&&T.np<2){const an=T.an.flatMap((l,s)=>l.map(a=>[s,a]));if(an.length)h+=`<p class="lig">${T.ga<0?"Annonces à égalité : elles s'annulent.":"Annonces : "+an.filter(([s])=>(s&1)===T.ga).map(([s,a])=>`${nom(Q,s)}, ${a.n.toLowerCase()} (${a.v})`).join(" ; ")}</p>`}
 if(T.ph!=="bid")h+=`<div class="row" style="flex-wrap:nowrap"><p style="flex:2">Plis : ${T.lev[E]} à ${T.lev[1-E]}, points : ${T.pts[E]} à ${T.pts[1-E]}</p>${T.der?`<button data-a="xder">${U.der?"Retour":"Dernier pli"}</button>`:""}</div>`;
 if(!me)return h;const my=T.h[m],moiJ=t===m;
 if(T.ph==="bid"&&moiJ){const mn=C.min(T),pe=C.ok(T,m,{b:"x"});U.b=Math.max(U.b||0,mn);if(U.t==null)U.t=k&&(k.s&1)===(m&1)?k.t:-1;const mont=mn<500;
  h+=conseil(Q,m)+`<div class="main" ${larg(my.length)}>${tri(my,U.t>=0?U.t:null).map(c=>mainC(c,true)).join("")}</div>`+(mont?`<div class="step"><button data-a="xb" data-v="-1" aria-label="Moins" ${U.b<=mn?"disabled":""}>−</button><span>${U.b}</span><button data-a="xb" data-v="1" aria-label="Plus">+</button></div><div class="co">${[0,1,3,2].map(s=>`<button data-a="xt" data-v="${s}" class="${s===1||s===2?"r":""} ${U.t===s?"on":""}" aria-pressed="${U.t===s}" aria-label="${C.NCOUL[s]}">${C.COUL[s]}\uFE0E</button>`).join("")}<button data-a="xt" data-v="4" class="${U.t===4?"on":""}" aria-pressed="${U.t===4}" ${T.sa?"":"disabled"}>Sans atout</button></div>`:"")+`<div class="two">${mont?`<button class="go" data-a="xbid" ${U.t<0?"disabled":""}>${U.t<0?"Choisis l'atout":`Dire ${U.b} ${U.t===4?"SA":C.COUL[U.t]+"\uFE0E"}`}</button>`:""}<button class="${mont?"":"go"}" style="min-height:62px;font-size:20px" data-a="xpas">Je passe</button>${mont?`<button data-a="xcap" ${U.t<0?"disabled":""}>Capot</button>`:""}${pe?`<button data-a="xcoin" style="background:#c7361f;color:#fff">${k.x>1?"Surcoincher":"Coincher"}</button>`:""}</div>`;return h}
 const ok=T.ph==="play"&&moiJ?C.permis(my,T.pli,k.t,m):null;
 if(ok)h+=conseil(Q,m);
 h+=`<p class="lig" role="status">${T.ph==="bid"?`${nom(Q,t)} réfléchit…`:T.ph==="pli"?`${nom(Q,T.gp)} ${nom(Q,T.gp)==="Toi"?"ramasses":"ramasse"} le pli`:moiJ?"À toi de jouer":`Au tour de ${nom(Q,t)}`}</p><div class="main" ${larg(my.length)}>${tri(my,k?.t).map(c=>mainC(c,ok?ok.includes(c):true,ok)).join("")}</div>`;return h};
// Pourquoi ces cartes et pas les autres : même règles que C.permis, en une phrase
const deR=c=>["du 7","du 8","du 9","du 10","du valet","de la dame","du roi","de l'as"][c&7];
const raison=(h,pli,t,s)=>{if(!pli.length)return"Tu entames : joue la carte que tu veux.";const l=pli[0].c>>3,n=C.NCOUL[l],L=C.permis(h,pli,t,s),b=C.best(pli,t),plus=L.every(c=>C.fo(c,t,l)>C.fo(b.c,t,l)),mate=(b.s&1)===(s&1);
 if(h.some(c=>c>>3===l))return l!==t?`Tu as du ${n} : tu dois en fournir.`:plus?`On joue atout : tu dois monter au-dessus ${deR(b.c)}${mate?", même s'il est à ton partenaire":""}.`:"On joue atout : tu dois en fournir, mais tu ne peux pas monter.";
 if(mate)return`Tu n'as pas de ${n}, et ton partenaire tient le pli : joue ce que tu veux. Une carte qui vaut cher lui rapporte.`;
 if(t===4||!h.some(c=>c>>3===t))return`Tu n'as ${t===4?`pas de ${n}`:`ni ${n} ni atout`} : joue ce que tu veux, plutôt une carte sans valeur.`;
 if(b.c>>3===t)return plus?`Un adversaire a coupé : tu dois surcouper, au-dessus ${deR(b.c)}.`:"Un adversaire a coupé et tu ne peux pas passer au-dessus : joue ce que tu veux.";
 return`Tu n'as pas de ${n}, et un adversaire tient le pli : tu dois couper avec un atout.`};
const conseil=(Q,m)=>{if(!st("coin").aide)return"";const T=Q.T,k=T.ct,bid=T.ph==="bid",t=bid?(!k?"Tu peux parler à partir de 82, ou passer.":k.cap?"Après un capot, tu peux seulement passer ou coincher.":`Pour parler, dis au moins ${C.min(T)}. Sinon, passe.`):T.pli.length||k.t===4?raison(T.h[m],T.pli,k.t,m):(m&1)===(k.s&1)?"Tu entames, et ton camp a pris : fais tomber les atouts, puis joue tes as.":"Tu entames, et les autres ont pris : évite l'atout, passe tes as avant qu'ils soient coupés.";
 return`<div class="info" style="padding:10px 14px"><p>${t}</p>${U.con?.v===Q.v?`<p><b>${U.con.t}</b></p>`:`<button data-a="xcon" style="background:#ffffff1c">Que ferait l'ordinateur ?</button>`}</div>`};
const mise=b=>b.b==="p"?"Passe":b.b==="x"?"Coinche !":b.b==="cap"?"Capot "+(b.t===4?"SA":C.COUL[b.t]+"\uFE0E"):b.b+" "+(b.t===4?"SA":C.COUL[b.t]+"\uFE0E");
const mainC=(c,ok,act)=>`<button class="pc ${rouge(c)?"r":""}" data-a="xc" data-v="${c}" ${ok?"":"disabled"} ${act?"":"tabindex=-1"} aria-label="${NR[c&7]} de ${C.NCOUL[c>>3]}"><span>${C.RANG[c&7]}<small>${C.COUL[c>>3]}\uFE0E</small></span></button>`;

// ============================== ÇA PIQUE ! ==============================
const teinte=c=>c===0?"#7a2fb5":`hsl(${Math.round(125-c*2.25)} 78% ${c<14?30:c<30?31:38}%)`;
const num=(c,k="",v)=>`<div class="pc num ${k}" style="color:${teinte(c)}">${c===0?`★${v!=null?`<small style="font-size:14px">${v}</small>`:""}`:c}</div>`;
const pim=n=>n?`${n} 🌶️`:"0 piment";
V.pim=()=>{const Q=cur();if(!Q)return top(NG.pim)+go("Nouvelle partie","xnew");const T=Q.T,t=tourne(Q),m=moi(Q),M=P.M(T),K=P.plis(T),cc=cache(Q);let h=top(NG.pim)+ligneNet(Q);
 if(T.ph==="over"){const mn=Math.min(...T.pil);return h+`<div class="card"><div><p class="word">${T.pil.map((x,i)=>x===mn?nom(Q,i):0).filter(Boolean).join(" et ")}</p><p>avec ${pim(mn)}, la bouche la plus fraîche !</p></div></div><div class="jr2">${T.pil.map((x,i)=>`<div class="jo">${nom(Q,i)}<em>${pim(x)}</em></div>`).join("")}</div>`+(Q.net&&!Q.net.host?"":go("Rejouer","xnew"))}
 h+=`<div class="info" style="padding:12px 16px"><p><b class="big" style="font-size:23px">${T.mis?M.n:"Manche "+T.r}</b></p><p style="line-height:1.35">${M.d}</p></div>`;
 if(cc)return h+cover(Q,t);const vis=i=>M.ouv&&T.ph!=="don"||M.fr&&i!==m;
 h+=`<div class="jr2">${T.pil.map((x,i)=>{const c=T.pli.find(y=>y.s===i),nw=T.pli.at(-1)?.s===i;return`<div class="jo ${t===i?"on2":""}">${nom(Q,i)}<em>${pim(x)}</em>${["play","pli"].includes(T.ph)?(c?`<div class="${nw?"new":""}">${num(c.c,"sm",c.v)}</div>`:vis(i)&&M.fr&&T.h[i].length?num(T.h[i][0],"sm"):`<div class="v"></div>`):M.fr&&vis(i)?num(T.h[i][0],"sm"):""}<em>${T.par[i]==null?(T.ph==="bid"?(t===i?"parie…":"pas encore"):""):`pari ${T.par[i]}, ${pl(T.won[i],"pli")}`}</em>${M.ouv&&i!==m&&T.ph!=="fin"?`<em>${T.h[i].map(c=>c||"★").join(" ")}</em>`:""}${T.ph==="fin"?`<b>${T.gain[i]>0?`+${T.gain[i]} 🌶️`:T.gain[i]<0?`${T.gain[i]} 🌶️`:"Pile !"}</b>`:""}</div>`}).join("")}</div>`;
 if(T.ph==="fin")return h+go(T.pil.some(x=>x>=T.fin)?"Voir le résultat":"Manche suivante","xsuite");
 if(m<0)return h;const my=T.h[m],moiJ=t===m,aveugle=M.fr||M.av&&T.par[m]==null&&T.ph==="bid";
 const msg=T.ph==="don"?(moiJ?(M.sw===9?"Mémorise ta main avant qu'elle parte.":"Choisis deux cartes à donner."):`${nom(Q,t)} prépare son cadeau…`):T.ph==="bid"?(moiJ?`Combien de plis sur ${K} vas-tu gagner ?`:`${nom(Q,t)} parie…`):T.ph==="pli"?`${nom(Q,T.gp)} ${nom(Q,T.gp)==="Toi"?"gagnes":"gagne"} le pli`:moiJ?`À toi de jouer. ${T.par[m]-T.won[m]>0?`Il te manque ${pl(T.par[m]-T.won[m],"pli")}.`:T.par[m]===T.won[m]?"Tu as ton compte, évite les plis !":"Trop de plis…"}`:`Au tour de ${nom(Q,t)}`;
 h+=`<p class="lig" role="status">${msg}</p>`;
 if(T.ph==="bid"&&moiJ){const dit=T.par.filter(x=>x!=null),s=dit.reduce((a,b)=>a+b,0);h+=`<div class="bricks" style="grid-template-columns:repeat(${Math.min(8,K+1)},1fr)">${range(0,K).map(([i])=>`<button data-a="xpar" data-v="${i}" ${P.parOk(T,m,i)?"":"disabled"}>${i}</button>`).join("")}</div>${dit.length===T.n-1?`<p>Tu parles en dernier : le total des paris est de ${s}, il ne doit pas arriver à ${K}.</p>`:""}`}
 const jo=T.ph==="play"&&moiJ?P.jouOk(T,m):null;if(U.jok&&(!jo||!jo.includes(0)))U.jok=0;
 if(U.jok)return h+`<div class="info"><h3>Ton joker vaut…</h3><div class="two"><button class="go" data-a="xjok" data-v="0">0, tout en bas</button><button class="go" data-a="xjok" data-v="56">56, imbattable</button></div><button data-a="xjok" data-v="">Garder le joker</button></div>`;
 h+=`<div class="main" ${larg(my.length)}>${my.map(c=>aveugle?`<button class="pc num" data-a="xc" data-v="${c}" ${jo?"":"disabled"} aria-label="Carte cachée"><span style="background:#2f1440;color:#b9d84a">?</span></button>`:`<button class="pc num ${U.sel?.includes(c)?"sel":""}" data-a="xc" data-v="${c}" ${jo&&!jo.includes(c)?"disabled":""} aria-label="${c||"joker"}" style="color:${teinte(c)}"><span>${c||"★"}</span></button>`).join("")}</div>`;
 if(T.ph==="don"&&moiJ)h+=M.sw===9?go("C'est mémorisé, envoyer","xdon"):go(`Donner ${U.sel?.length===2?U.sel.map(c=>c||"★").join(" et "):"deux cartes"}`,"xdon",U.sel?.length!==2);
 return h};

// ============================== MOTS ESPIONS ==============================
const EQ=["Rouges","Bleus"],SY=["▲","●","","✸"],taille=w=>Math.round(132/Math.max(4,w.length)*10)/10; // en % de la largeur de la case
const mxVal=()=>{const Q=cur();if(Q?.g!=="mx")return;const r=ES.refus(Q.T,U.mi||""),e=$("mxr"),b=$("mxok");if(e)e.textContent=r;if(b)b.disabled=!!r||!U.mn};
V.mx=()=>{const Q=cur();if(!Q)return top(NG.mx)+go("Nouvelle partie","xnew");const T=Q.T,m=moi(Q),un=!!T.un,host=!Q.net||Q.net.host,N=i=>i===m?"Toi":esc(Q.seats[i]?.n||"?"),mt=un?-1:T.eq[m],ma=!un&&T.ma[mt]===m;
 let h=top(NG.mx)+ligneNet(Q);const fin=un?"":`<button data-a="${host?"mxfin":"tquit"}">${sur()?`Touche encore pour ${host?"arrêter la partie":"quitter"}`:host?"Arrêter et revenir à la table":"Quitter la partie"}</button>`;
 const vic=T.vic[0]+T.vic[1]?`<p class="lig">Grilles gagnées : ${T.nb===1?`vous ${T.vic[0]}, l'ennemi ${T.vic[1]}`:`Rouges ${T.vic[0]}, Bleus ${T.vic[1]}`}.</p>`:"";
 // Le maître-espion est parti : un équipier peut prendre sa place
 const orphelin=(!un&&T.ph!=="prep"&&ES.renfort(T,m)?`<button data-a="mxe" data-v="${1-mt}">Il manque du monde chez les ${EQ[1-mt]} : les rejoindre</button>`:"")+(!un&&!ma&&!ES.la(T,T.ma[mt])?`<button data-a="mxma">Votre maître-espion est parti : prendre sa place</button>`:"");
 if(T.ph==="prep"){const eq=t=>`<div class="c${t}"><b class="big" style="font-size:23px">${T.nb===1?"Votre équipe":EQ[t]}</b>${ES.gens(T,t).map(i=>`<span>${T.ma[t]===i?`🕵️ <b>${N(i)}</b>`:N(i)}</span>`).join("")||"<span>Personne</span>"}</div>`;
  return h+vic+(T.nb===1?`<div class="mx2" style="grid-template-columns:1fr">${eq(0)}</div>`:`<div class="mx2">${eq(0)}${eq(1)}</div>`)+`<p>🕵️ Le maître-espion voit le plan et donne les indices. Les autres devinent.${T.nb===1&&T.veut===2?" À partir de quatre joueurs, vous ferez deux équipes.":""}</p>`+(ma?"":`<button data-a="mxma">Être le maître-espion</button>`)+(T.nb===2?`<button data-a="mxe" data-v="${1-mt}">Passer chez les ${EQ[1-mt]}</button>`:"")+(host?go("Montrer la grille","mxgo",!ES.pret(T))+(ES.pret(T)?"":`<p>Il faut au moins deux joueurs par équipe.</p>`):`<p class="lig">On attend que ${esc(Q.seats[0].n)} lance la grille.</p>`)+fin}
 const ov=T.ph==="over",ind=T.ph==="ind",t=T.t,parle=ES.parle(T,m),ch=ES.cherche(T,m);
 h+=`<div class="score mxs">${[0,1].map(e=>`<div class="c${e} ${!ov&&e===t?"lead":""}">${T.nb===1?e?"L'ennemi":"Vous":EQ[e]}${e===mt&&T.nb===2?" (toi)":""}<b>${ES.reste(T,e)}</b></div>`).join("")}</div>`;
 // Ce qui vient d'être révélé
 const d=T.der,QC=["un agent rouge","un agent bleu","un passant","la bombe"],bien=d&&d.c===d.t,dit=d?`« ${esc(T.w[d.i])} » : ${bien?"bien vu, ":""}${QC[d.c]}${bien||d.c===3?" !":"."}`:"",enn=T.en!=null?` L'ennemi trouve « ${esc(T.w[T.en])} ».`:"";
 const plan=ov||(un?ind&&U.pl:ma&&!U.ca),montre=(clic)=>`<div class="mx g${T.c}">${T.w.map((w,i)=>{const o=T.o[i],c=o||plan?+T.k[i]:-1,pr=o?[]:Object.keys(T.p).filter(k=>T.p[k]===i&&+k!==m).map(k=>N(+k)),k=`${c>=0?"c"+c:""} ${o?"vu":""} ${d?.i===i||T.en===i?"nv":""} ${clic&&U.s===i?"sel":""}`,x=`<span style="font-size:min(15px,${taille(w)}cqi)">${esc(w)}</span>${c>=0&&SY[c]?`<i aria-hidden="true">${SY[c]}</i>`:""}${pr.length?`<em>${pr.join(", ")}</em>`:""}`,lb=esc(w)+(c>=0?", "+["rouge","bleu","passant","bombe"][c]:"")+(o?", révélé":"");return clic&&!o?`<button class="${k}" data-a="mxc" data-v="${i}" aria-pressed="${U.s===i}" aria-label="${lb}">${x}</button>`:`<div class="${k}" role="img" aria-label="${lb}">${x}</div>`}).join("")}</div>`;
 const J=T.j.length?`<details ${U.det?"open":""} data-det><summary style="font-weight:800;min-height:44px;cursor:pointer">Indices déjà donnés</summary>${T.j.map(x=>`<p>${T.nb===2?`<b>${EQ[x.t]}</b> : `:""}${x.m?esc(x.m):"à voix haute"}, ${x.n}${x.r?` (${[...x.r].filter(c=>+c===x.t).length} trouvé${[...x.r].filter(c=>+c===x.t).length>1?"s":""})`:""}</p>`).join("")}</details>`:"";
 if(U.s!=null&&(!ch||T.o[U.s]))U.s=null;
 if(ov){const g=T.fin.g,b=T.fin.why==="bombe",ti=T.nb===1?g?b?"Boum !":"L'ennemi a fini avant vous":"Mission réussie !":`Les ${EQ[g]} gagnent\u00a0!`;
  return h+`<div class="card" style="min-height:110px"><div><p class="word" style="font-size:34px">${ti}</p><p>${b?`« ${esc(T.w[d.i])} » cachait la bombe.`:T.nb===1?g?"Tous ses agents sont en place.":`Tous vos agents trouvés en ${pl(T.tr,"tour")}.`:"Tous leurs agents sont trouvés."}</p></div></div>`+vic+montre()+(host?go("Nouvelle grille","mxre")+(un?`<button data-a="xnew">Changer les réglages</button>`:""):`<p class="lig">${esc(Q.seats[0].n)} peut lancer une nouvelle grille.</p>`)+J+fin}
 if(ind){const qui=T.nb===1?"":` des ${EQ[t]}`;
  if(un&&!U.pl)return h+(dit||enn?`<p class="lig" role="status">${dit}${enn}</p>`:"")+`<div class="info" style="text-align:center"><p class="big" style="font-size:25px">Passe le téléphone au maître-espion${qui}</p><p>Le plan va s'afficher. Les autres ne regardent pas.</p></div>`+go("Je suis seul à regarder, montrer le plan","mxpl")+montre()+J;
  if(parle){const r=ES.refus(T,U.mi||"");return h+`<div data-z="m">${!un&&(dit||enn)?`<p class="lig" role="status">${dit}${enn}</p>`:""}<p class="lig">${un?`Maître-espion${qui}`:"À toi"} : un mot, et combien de mots il vise.</p></div>`+`<div data-z="g">${montre()}</div>`+`<input id="mxt" maxlength="24" autocomplete="off" autocorrect="off" enterkeyhint="done" aria-label="Ton indice" placeholder="Ton indice, ou dis-le à voix haute" value="${esc(U.mi||"")}"><p id="mxr" role="status">${r}</p><div data-z="n">${`<div class="bricks" style="grid-template-columns:repeat(${Math.min(9,ES.reste(T,t))},1fr)">${range(1,Math.min(9,ES.reste(T,t))).map(([i])=>`<button data-a="mxn" data-v="${i}" aria-pressed="${U.mn===i}" class="${U.mn===i?"on":""}">${i}</button>`).join("")}</div>`}</div><button class="go" id="mxok" data-a="mxd" ${r||!U.mn?"disabled":""}>Donner l'indice</button>`+(un?"":`<button data-a="mxca">${U.ca?"Montrer le plan":"Cacher le plan"}</button>`)+`<div data-z="j">${J}</div>`+fin}
  return h+(dit||enn?`<p class="lig" role="status">${dit}${enn}</p>`:"")+`<p class="lig" role="status"><b>${N(T.ma[t])}</b> cherche un indice${T.nb===2?` pour les ${EQ[t]}`:""}…</p>`+montre()+(ma?`<button data-a="mxca">${U.ca?"Montrer le plan":"Cacher le plan"}</button>`:"")+orphelin+J+fin}
 const I=T.ind,res=I.n+1-T.es;h+=`<div class="mxi" role="status">${T.nb===2?`<span>Indice pour les ${EQ[t]}</span><br>`:""}<b>${I.m?esc(I.m):"Indice donné à voix haute"}, ${I.n}</b></div>`+(dit?`<p class="lig" role="status">${dit}</p>`:"");
 if(!ch)return h+`<p class="lig">${ma&&mt===t?"Ton équipe cherche. Ne dis rien !":`Les ${EQ[t]} cherchent.`}</p>`+montre()+(ma?`<button data-a="mxca">${U.ca?"Montrer le plan":"Cacher le plan"}</button>`:"")+orphelin+J+fin;
 return h+montre(1)+go(U.s!=null?`Révéler « ${esc(T.w[U.s])} »`:"Touchez un mot","mxr",U.s==null)+`<p class="lig">${res>1?`Encore ${pl(res,"mot")} au plus.`:"Dernier mot possible."}</p><button data-a="mxst" ${T.es?"":"disabled"}>On s'arrête là</button>`+orphelin+J+fin};

// ============================== JEUX DE LETTRES ==============================
const VA=(T,l,j)=>j?0:L.cfg(T).val[l];
const plateau=(Q,m)=>{const T=Q.T,c=L.cfg(T),N=c.N,ps=U.ps||[],mid=(N*N-1)/2,LB={mt:"M3",md:"M2",lt:"L3",ld:"L2"};
 return`<div class="bw ${U.z?"z":""} ${N<15?"m":""}" id="xbw"><div class="bd" style="grid-template-columns:repeat(${N},1fr)">${T.b.map((t,p)=>{const q=ps.find(x=>x.p===p),k=q||t;const cu=U.cur===p?" cur":"";return k?`<button data-a="xp" data-v="${p}" class="L ${q?"P":T.der?.p?.includes(p)?"D":""} ${k.j?"J":""}${cu}" aria-label="${k.l}">${k.l}<i>${VA(T,k.l,k.j)||""}</i></button>`:`<button data-a="xp" data-v="${p}" class="${c.pr[p]||""}${cu}" aria-label="Case ${p%N+1}, ${Math.floor(p/N)+1}">${U.cur===p?(U.dir===N?"▼":"▶"):p===mid?"★":LB[c.pr[p]]||""}</button>`}).join("")}</div></div>`};
const chevalet=(T,h)=>{const pris=new Set((U.ps||[]).map(x=>x.i)),o=U.ord?.length===h.length&&[...U.ord].sort((a,b)=>a-b).every((x,i)=>x===i)?U.ord:h.map((_,i)=>i);return`<div class="rk">${o.map(i=>`<button data-a="xl" data-v="${i}" class="L ${pris.has(i)?"off":""} ${U.ech?.includes(i)?"sel":""}" aria-label="${h[i]==="?"?"joker":h[i]}">${h[i]==="?"?"★":h[i]}<i>${VA(T,h[i])||""}</i></button>`).join("")}</div>`};
const derL=Q=>{const d=Q.T.der;if(!d)return"";const n=nom(Q,d.s),v=(a,b)=>n==="Toi"?a:b;return d.pas?`${n} ${v("passes","passe")} son tour.`.replace("Toi passes son","Tu passes ton"):d.ech?`${n==="Toi"?"Tu échanges":n+" échange"} ${pl(d.ech,"lettre")}.`:`${n==="Toi"?"Tu poses":n+" pose"} <b>${d.w}</b> : ${pl(d.pts,"point")}${d.bonus?`, dont ${d.bonus} de bonus !`:""}`};
V.scr=V.jr=()=>{const g=Z.S.v,Q=cur();if(!Q)return top(NG[g])+go("Nouvelle partie","xnew");const T=Q.T,t=tourne(Q),m=moi(Q),mx=Math.max(...T.sc);let h=top(NG[g])+`<div class="score">${T.sc.map((x,i)=>`<div class="${T.ph==="over"?x===mx?"lead":"":t===i?"lead":""}">${nom(Q,i)}<b>${x}</b></div>`).join("")}</div>`+ligneNet(Q);
 if(!L.charge())return h+`<p role="status">${U.derr?"Le dictionnaire n'a pas pu se charger. Vérifie le réseau, puis touche « Réessayer ».":"Chargement du dictionnaire…"}</p>${U.derr?go("Réessayer","xdic"):""}`;
 if(T.ph==="over")return h+`<div class="card" style="min-height:130px"><p class="word">${T.sc.map((x,i)=>x===mx?nom(Q,i):0).filter(Boolean).join(" et ")}, bravo !</p>${T.top?`<p>Meilleur coup : <b>${T.top.w}</b>, ${pl(T.top.pts,"point")} pour ${nom(Q,T.top.s).replace(/^Toi$/,"toi")}</p>`:""}</div>`+plateau(Q)+(Q.net&&!Q.net.host?"":go("Rejouer","xnew"));
 h+=`<p class="lig" role="status">${derL(Q)||"Le premier mot passe par l'étoile."}</p>`;if(cache(Q))return h+plateau({...Q})+cover(Q,t);
 h+=plateau(Q,m);if(m<0)return h;return h+saisie(Q,m,t)};
const saisie=(Q,m,t)=>{const T=Q.T,jr=T.g==="jr",ps=U.ps||[],my=T.h[m],moiJ=t===m;let h="";
 if(U.jl!=null)return`<div class="info"><h3>Ton joker devient…</h3><div class="alp">${[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map(l=>`<button data-a="xjl" data-v="${l}">${l}</button>`).join("")}</div></div>`;
 if(U.ech)return`<p>Touche les lettres à remettre dans le sac. Échanger prend ton tour.</p>${chevalet(T,my)}<div class="two">${go(`Échanger ${U.ech.length||""}`,"xech",!U.ech.length)}<button data-a="xechoff">Annuler</button></div>`;
 const r=ps.length?L.pose(T,ps):null;h+=r?`<p class="lig" role="status">${r.err||(r.faux.length?`« ${r.faux.join(" », « ")} » n'est pas dans le dictionnaire.`:`<b>${r.mots[0].w}</b> vaut ${pl(r.pts,"point")}.`)}</p>`:`<p class="lig">${moiJ?(U.cur==null?"Touche une case, puis tes lettres.":"Touche tes lettres. Même case : changer de sens."):`Au tour de ${nom(Q,t)}. Prépare déjà ton mot.`}</p>`;
 h+=chevalet(T,my);const bon=r&&!r.err&&!r.faux.length;
 h+=`<div class="two">${go(moiJ?"Valider":"Pas encore ton tour","xval",!bon||!moiJ)}<button style="min-height:62px" data-a="xrep" ${ps.length?"":"disabled"}>Reprendre mes lettres</button></div>`;
 if(r&&!r.err&&r.faux.length&&moiJ)h+=`<button data-a="xown">L'accepter quand même</button>`;
 const mi=jr?1:7;if(U.ai)h+=`<div class="info" role="status"><p>${U.ai}</p></div>`;h+=`<div class="two"><button data-a="xz">${U.z?"Réduire":"Agrandir"}</button><button data-a="xmel">Mélanger</button><button data-a="${T.sac.length>=mi?"xechon":"xpass"}" ${moiJ?"":"disabled"}>${T.sac.length>=mi?"Échanger":"Passer"}</button><button data-a="xaide" ${moiJ&&(Q.aide?.[m]||0)<3?"":"disabled"}>${jr?U.ai?"Voir le mot":"Coup de pouce":"Une idée"} (${3-(Q.aide?.[m]||0)})</button></div><p style="font-size:15px">Encore ${pl(T.sac.length,"lettre")} dans le sac.</p>`;return h};

// ============================== CHELEM ==============================
let tc=0;const CLAV=["AZERTYUIOP","QSDFGHJKLM","WXCVBN"];
const fr=t=>esc(t).replace(/« /g,"«\u00a0").replace(/ ([»?!:;…])/g,"\u00a0$1");
const seul=Q=>!!Q.net||hum(Q).length===1; // un écran par joueur : pas besoin de buzzer
// Place dont on attend un geste sur cet écran, -1 sinon
const actif=Q=>{const T=Q.T,q=T.ph==="q";if(!["q","mot","def","slam","num","fin"].includes(T.ph))return-1;if(seul(Q)){const m=moi(Q);return q?(T.out.includes(m)||T.bz>=0&&T.bz!==m?-1:m):T.who===m?m:-1}const s=q?T.bz:T.who;return s>=0&&Q.seats[s].k==="hum"?s:-1};
const tic=()=>{const Q=cur();if(Q?.g!=="che"){clearInterval(tc);tc=0;return}if(document.hidden)return;const T=Q.T,n=Date.now();
 // Page fermée ou en arrière-plan : le chronomètre s'est arrêté avec elle
 if(!Q.net||Q.net.host){const d=n-(T.tic||n);T.tic=n;if(d>2500){T.t0+=d;if(T.gel)T.gel+=d;if(Q.net)Net.etat()}}
 const e=$("xch");if(!T.du||!e)return;const r=Math.max(0,T.du*1000-(n-(Q.dt||0)-(T.ph==="q"&&T.bz>=0?T.gel:T.t0)));e.style.width=Math.min(100,r/T.du/10)+"%";$("xcs").textContent=Math.min(T.du,Math.ceil(r/1000));
 if(r<=0&&U.fini!==T.no&&actif(Q)>=0&&["def","slam","fin"].includes(T.ph)){U.fini=T.no;envoiC(Q)}};
// Saisie : U.g lettres tapées par case, U.cw mot en cours, U.cp case en cours
const trous=(T,i)=>T.G.w[i].p.filter(p=>!H.vu(T,p)),vides=(T,i)=>trous(T,i).filter(p=>!U.g[p]);
const sai=T=>{if(U.gk===T.no)return;U.gk=T.no;U.g={};U.cw=T.ph==="def"?T.k:Math.max(0,T.G.w.findIndex((w,i)=>trous(T,i).length));U.cp=trous(T,U.cw)[0]};
const manque=T=>T.G.w.reduce((a,_,i)=>a+(T.ph!=="def"||i===T.k?vides(T,i).length:0),0);
const envoiC=Q=>{const T=Q.T;sai(T);const l=p=>H.vu(T,p)?T.G.c[p]:U.g[p]||" ",a=T.ph==="def"?{r:T.G.w[T.k].p.map(l).join("")}:{g:[...T.G.c].map((c,p)=>c==="."?".":l(p)).join("")};joue(actif(Q),a)};
const motif=(T,w)=>w.p.map(p=>H.vu(T,p)?T.G.c[p]:"•").join("");
const croix=(Q,ed)=>{const T=Q.T,G=T.G,bo=H.vu,act=T.ph==="def"?T.k:ed&&T.ph!=="q"&&T.ph!=="mot"&&T.ph!=="num"?U.cw:-1,ch=T.ph==="mot"?H.choix(T):[];
 return`<div class="cg" style="grid-template-columns:repeat(${G.W},1fr);max-width:min(${G.W*44}px,calc(max(200px,100svh - 470px)*${(G.W/G.H).toFixed(2)}));--w:${G.W}">${[...G.c].map((c,p)=>{if(c===".")return"<i></i>";const ws=G.w.map((w,i)=>w.p.includes(p)?i:-1).filter(i=>i>=0),ok=ws.find(i=>G.w[i].e===1),t=ed&&U.g?.[p],v=bo(T,p),nu=G.w.map((w,i)=>w.p[0]===p?i+1:0).filter(Boolean).join("·");
  const k=act>=0&&ws.includes(act)?"w":ok!=null?"q"+G.w[ok].par:ws.some(i=>ch.includes(i))?"ch":ws.every(i=>G.w[i].e===2)?"v":v?"k":"";
  return`<button data-a="xcel" data-v="${p}" class="${k} ${ed&&U.cp===p&&act>=0?"n":""}" aria-label="${v?c:t||"case vide"}">${v?c:t||""}${nu?`<sup>${nu}</sup>`:""}</button>`}).join("")}</div>`};
const clavier=(gris,eff)=>`<div class="kb">${CLAV.map((r,i)=>`<div>${[...r].map(l=>`<button data-a="xq" data-v="${l}" ${gris.includes(l)?"disabled":""}>${l}</button>`).join("")}${i===2&&eff?`<button data-a="xqd" class="w" aria-label="Effacer">⌫</button>`:""}</div>`).join("")}</div>`;
const buzzers=(Q,a,t)=>`<div class="two">${hum(Q).filter(s=>Q.T.ph!=="q"||!Q.T.out.includes(s)).map(s=>`<button class="buzz q${s}" data-a="${a}" data-v="${s}" style="min-height:70px">${t}${esc(Q.seats[s].n)}</button>`).join("")}</div>`;
V.che=()=>{const Q=cur();if(!Q)return top(NG.che)+go("Nouvelle partie","xnew");const T=Q.T,G=T.G,un=seul(Q),m=un?moi(Q):-1,ac=actif(Q),mx=Math.max(...T.sc),ph=T.ph,N=s=>nom(Q,s),toi=(s,a,b)=>N(s)==="Toi"?"Tu "+a:N(s)+" "+b,hote=!Q.net||Q.net.host;
 if(ac>=0&&["def","slam","fin"].includes(ph))sai(T);
 let h=top(NG.che)+`<div class="score cj">${T.sc.map((x,i)=>`<div class="q${i} ${ph==="over"?x===mx?"lead":"":(ph==="q"?T.bz:["last","finm"].includes(ph)?-1:T.who)===i?"lead":""}">${N(i)}<b>${x}</b></div>`).join("")}</div>`+ligneNet(Q);
 const tps=T.du?`<div class="tps">${ph==="q"?`<span style="font-size:14px">Question ${T.qi}/${T.nq}</span>`:""}<div class="bar"><i id="xch" style="width:100%"></i></div><b id="xcs"></b></div>`:"",rs=H.reste(T),pts=rs.reduce((a,w)=>a+w.w.length,0);
 const chelem=()=>un?(m>=0&&(ph==="last"||!T.out.includes(m))?`<button data-a="xsl" data-v="${m}">Chelem : ${pts} pts</button>`:""):U.ch?`<p class="lig">Qui tente le Chelem, pour ${pl(pts,"point")} ?</p>${buzzers(Q,"xsl","")}<button data-a="xch2">Annuler</button>`:`<button data-a="xch2">Chelem : ${pts} pts</button>`;
 if(ph==="over"){const F=T.fi,g=T.sc.map((x,i)=>x===mx?N(i):0).filter(Boolean),tot=G.w.length;return h+`<div class="card" style="min-height:0"><div><p class="word" style="font-size:34px">${F.pts===1000?"Grille complète : 1 000 points !":`Finale : ${pl(F.pts,"point")}`}</p><p>${toi(T.who,"trouves","trouve")} ${pl(F.ok.length,"mot")} sur ${tot}. ${g.length>1?g.join(" et ")+" finissent à égalité":g[0]==="Toi"?"Tu gagnes la partie":g[0]+" gagne la partie"} avec ${pl(mx,"point")}.</p></div></div><p class="lig">${T.fi.th}</p>${croix(Q)}`+(hote?go("Rejouer","xnew"):"")}
 if(ph==="num"||ph==="fin"){const F=T.fi;h+=`<p class="lig">Finale, sur le thème<br><b class="big" style="font-size:27px">${F.th}</b></p>`;
  if(ph==="num")return h+`<p class="lig" role="status">${ac>=0?`${un?"Choisis":esc(Q.seats[ac].n)+", choisis"} ${pl(5-F.ch.length,"numéro")}. Chacun cache une lettre.`:`${N(T.who)} choisit cinq numéros…`}</p><div class="nums">${F.num.map((l,i)=>`<button data-a="xnu" data-v="${i}" ${ac<0||F.ch.includes(i)?"disabled":""} style="${ac<0&&!F.ch.includes(i)?"background:#fff":""}">${F.ch.includes(i)?l:i+1}</button>`).join("")}</div>`+croix(Q);
  return h+tps+croix(Q,ac>=0)+(ac>=0?clavier("",1)+go(manque(T)?"J'ai fini":"Valider la grille","xqv"):`<p class="lig">${N(T.who)} remplit la grille…</p>`)}
 if(ph==="finm"){const R=T.res,l=G.w.filter(w=>w.e!==1);h+=R?.k==="slam"?`<div class="card" style="min-height:0"><div><p class="word" style="font-size:34px">${R.ok?"Chelem réussi !":"Chelem raté !"}</p><p>${R.ok?`${toi(R.s,"prends","prend")} ${pl(R.pts,"point")}.`:`Chaque adversaire prend ${pl(R.pts,"point")}.`}</p></div></div>`:`<p class="lig"><b>Fin de la manche ${T.ma+1}</b></p>`;
  h+=croix(Q);if(l.length)h+=`<div class="info"><h3>Il restait</h3><ul class="ml">${l.map(w=>`<li><b>${w.w}</b> : ${fr(w.c)}</li>`).join("")}</ul></div>`;return h+go(T.ma+1<T.nm?"Manche suivante":"La finale","xsg")}
 if(ph==="q"){h+=croix(Q)+`<div class="info" style="padding:10px 14px"><p class="qt">${fr(T.q.t)}</p>${T.qi===1&&!T.ma?`<span style="font-size:14px">La réponse est une lettre.</span>`:""}</div>`+(tps||`<p class="lig" style="font-size:14px">Question ${T.qi}/${T.nq}</p>`);
  if(T.rat)h+=`<p class="lig" role="status">${toi(T.rat.s,"dis","dit")} ${T.rat.l}. Raté !</p>`;const g=T.let+(T.rat?.l||"");
  if(!un&&T.bz<0)return hum(Q).every(s=>T.out.includes(s))?h+`<p class="lig">L'ordinateur cherche encore…</p>`:h+(U.ch?"":buzzers(Q,"xbz",""))+chelem()+(U.ch?"":`<button data-a="xqp">Personne ne sait</button>`);
  if(ac<0)return h+`<p class="lig">${un&&T.out.includes(m)?"Les autres cherchent encore…":N(T.bz)+" répond…"}</p>`;
  return h+(un?"":`<p class="lig"><b>À toi, ${esc(Q.seats[ac].n)} !</b></p>`)+clavier(g)+`<div class="${un?"two":""}">${un?chelem():""}<button data-a="xqp" style="width:100%;padding-inline:6px">Je ne sais pas</button></div>`}
 if(ph==="last")return h+croix(Q)+`<p class="lig" role="status"><b>Plus de questions.</b> ${pl(rs.length,"mot")} à trouver. Un Chelem pour finir ?</p>`+chelem()+go("Voir les réponses","xsg");
 h+=croix(Q,ac>=0);const qui=un?"":ac>=0?esc(Q.seats[ac].n)+", ":"";
 if(ph==="mot"){if(ac<0)return h+`<p class="lig" role="status">${N(T.who)} trouve le <b>${T.q.l}</b> et choisit un mot…</p>`;return h+tps+`<p class="lig" role="status">${qui?qui+"choisis":"Oui, c'est le "+T.q.l+" ! Choisis"} un mot :</p><div class="mots">${H.choix(T).map(i=>`<button class="mo" data-a="xcm" data-v="${i}"><small>${i+1}</small>${motif(T,G.w[i])}</button>`).join("")}</div>`}
 if(ph==="def"){const w=G.w[T.k];h+=`<div class="info" style="padding:10px 14px">${ac>=0?qui?`<span style="font-size:14px">${qui.slice(0,-2)}, à toi</span>`:"":`<span style="font-size:14px">${N(T.who)} cherche un mot de ${w.w.length} lettres</span>`}<p class="qt">${fr(w.c)}</p></div>`+tps;if(ac<0)return h;
  return h+`<div class="lt2" aria-hidden="true">${w.p.map(p=>H.vu(T,p)?`<i>${G.c[p]}</i>`:`<i class="${U.g[p]?"p":""} ${U.cp===p?"n":""}">${U.g[p]||""}</i>`).join("")}</div>`+clavier("",1)+`<div class="two">${go("Valider","xqv",manque(T))}<button style="min-height:62px" data-a="xqp">Je passe</button></div>`}
 if(ph==="slam")return h+`<p class="lig" role="status"><b>${N(T.who)==="Toi"?"Ton Chelem":"Chelem de "+N(T.who)}</b>, pour ${pl(pts,"point")}. ${ac>=0?"Remplis toutes les cases.":""}</p>`+tps+(ac>=0?clavier("",1)+`<div class="two">${go("Valider","xqv",manque(T))}<button style="min-height:62px" data-a="xqa">${U.ab?"Vraiment ?":"J'abandonne"}</button></div>`:"");
 const R=T.res;return h+`<div class="card" style="min-height:0" role="status"><div>${R.k==="perdu"?`<p class="word" style="font-size:30px">C'était le ${R.l}</p><p>Personne ne l'a, la lettre est perdue.</p>`:R.k==="ok"?`<p class="word" style="font-size:30px">${G.w[R.i].w}</p><p>${toi(R.s,"gagnes","gagne")} ${pl(R.pts,"point")}.</p>`:`<p class="word" style="font-size:30px">Raté !</p><p>Ce mot reste bloqué jusqu'à la fin de la manche.</p>`}</div></div>`+go("Suite","xsg")};
document.addEventListener("keydown",e=>{if(Z.S.v!=="che"||e.ctrlKey||e.metaKey||e.altKey||document.querySelector("dialog[open]"))return;const k=e.key,q=/^[a-z]$/i.test(k)?`[data-a=xq][data-v="${k.toUpperCase()}"]`:k==="Backspace"?"[data-a=xqd]":k==="Enter"&&document.activeElement?.dataset.a?.startsWith("xq")!==false?"[data-a=xqv]":"",b=q&&document.querySelector("#app "+q);if(b&&!b.disabled){e.preventDefault();b.click()}});

// ============================== BLIND TEST À LA VOIX ==============================
const REP={x:"Titre ou chanteur",t:"Le titre",a:"Le chanteur",ta:"Titre + chanteur"};
// Certains thèmes n'ont qu'une réponse : le film, la série, le dessin animé
const seulT=(src,th)=>src==="mel"||src==="auto"&&["anim","serie","film"].includes(th);
const repL=(src,th,r)=>src==="mel"?"le titre":seulT(src,th)?(BT.question({src,th})||"le titre").replace(/^./,c=>c.toLowerCase()):th==="disney"&&src==="auto"?{x:"le titre ou le film",t:"le titre",a:"le film",ta:"le titre et le film"}[r]:{x:"le titre ou le chanteur",t:"le titre",a:"le chanteur",ta:"le titre et le chanteur"}[r];
// Suite de l'écran de réglage du blind test, quand on répond à la voix
const reglesV=(s,bloque)=>{X().g="bv";const th=s.src==="auto"&&s.sel!=="pl"?s.th||"base":"",dis=th==="disney",o=st("bv");
 return(seulT(s.src,th)?"":fs("La bonne réponse, c'est",xs("bv","rep",Object.entries(REP).map(([k,l])=>[k,dis?l.replace("chanteur","film"):l]),"q"))+`<p>${{x:"Le premier reconnu gagne 1 point, ou 2 s'il dit les deux.",t:"Le premier titre reconnu gagne 1 point.",a:`Le premier ${dis?"film":"chanteur"} reconnu gagne 1 point.`,ta:"Il faut les deux pour gagner 2 points."}[o.rep]}</p>`)+fs("Morceaux",seg("len",[[5,"5"],[10,"10"],[20,"20"]],s.len))+fs("Ce téléphone",xs("bv","jh",[[1,"Musique, et je joue"],[0,"Musique seulement"]],"q"))+(o.jh?inNom():"")+`<p>Il faut du réseau. Pose ce téléphone au milieu, le son bien fort : c'est lui qui passe la musique et qui reconnaît les réponses.</p>`+(o.jh?goN(libT("Créer la table"),"bvtable",bloque):`<button class="go" data-a="bvtable" ${bloque?'data-bl="1" disabled':""}>${libT("Créer la table")}</button>`)};
const demarre=(B,o)=>{const s=Z.S.set,vus=X().bvu||[],d=BT.disque(s,vus),T=VT.neuf({n:B.seats.length,rep:o.rep,len:d.len,src:d.src,th:d.pl?"":d.th,hs:B.seats.findIndex(x=>x.id===X().id)});
 if(d.ids)X().bvu=[...vus.filter(x=>!d.ids.slice(0,d.len).includes(x)),...d.ids.slice(0,d.len)].slice(-120);lance("bv",T,B.seats.map(x=>({...x})),{code:B.code,host:true,me:T.hs});X().bv.d=d;B.on=true;Net.etat()};
// La musique suit la partie : elle se tait quand quelqu'un parle
let mu=null;
const musique=()=>{const Q=cur();if(Q?.g!=="bv"||!Q.net.host||!Q.d){mu=null;return}const T=Q.T,d=Q.d,parle=Object.keys(T.ec).length>0;d.r=Math.min(T.r,d.len);if(d.len<T.len&&d.ids){T.len=d.len;Net.etat()}
 if(T.ph==="joue"){if(mu?.no!==T.no){mu={no:T.no,p:0};BT.joue()}if(parle!==!!mu.p){mu.p=+parle;parle?BT.pause():BT.reprend()}}
 else if(T.ph==="res"){if(mu?.p&&!parle){mu.p=0;BT.reprend()}}else if(mu){mu=null;BT.stop()}};
// Le morceau est fini : on range le micro, sauf si le gagnant est en train d'ajouter la deuxième moitié
const ecouteEnTrop=()=>{const Q=cur();if(!U.ec)return;const T=Q?.g==="bv"?Q.T:null,w=T?.win;if(!T||T.no!==U.ec.no||T.ph!=="joue"&&!(w?.s===moi(Q)&&w.p<2&&T.rep==="x")){MIC.coupe();U.ec=null;U.txt="";if(T)render()}};
const PB={"not-allowed":"Le micro est refusé. Autorise-le dans les réglages du navigateur, ou écris ta réponse.","service-not-allowed":MIC.ios?"La reconnaissance vocale est coupée. Dans Réglages, Général, Clavier, active « Activer Dictée ». Tu peux aussi écrire.":"La reconnaissance vocale est coupée sur ce téléphone. Écris ta réponse.","audio-capture":"Le micro ne répond pas. Écris ta réponse.",network:"Pas de réseau pour reconnaître ta voix. Réessaie, ou écris.",occupe:"Le micro n'est pas encore libre. Réessaie dans une seconde.",absent:"Ce navigateur ne sait pas écouter."};
const dicte="touche la case, puis le micro de ton clavier, et parle";
const souci=r=>!r?"":PB[r]||(MIC.sourd>1&&MIC.ios?`Le micro n'entend plus rien, c'est un défaut connu des iPhone récents. Fais plutôt ainsi : ${dicte}.`:"Je n'ai rien entendu. Parle dès que « Je t'écoute » s'affiche.");
const essaiMic=()=>MIC.ok?`<button data-a="bvess" ${U.ess?"disabled":""}>${U.ess?U.ess>1?"Parle, je t'écoute…":"Le micro se prépare…":"Essayer mon micro"}</button>${U.esr?`<p class="lig" role="status">${U.esr}</p>`:""}`:`<p>Ce navigateur ne sait pas écouter la voix. Pendant la partie, ${dicte}, ou écris. Avec Chrome ou Safari, un bouton suffit.</p>`;
V.bv=()=>{const Q=cur();if(!Q)return top("Blind test")+go("Nouvelle partie","bvneuf");const T=Q.T;if(U.no!==T.no){U.no=T.no;U.tx=U.pb="";U.det=0}const m=moi(Q),h1=Q.net.host,ph=T.ph,mx=Math.max(0,...T.sc),N=i=>nom(Q,i),toi=(i,a,b)=>N(i)==="Toi"?"Tu "+a:N(i)+" "+b,z=(k,x)=>`<div data-z="${k}" class="zo">${x}</div>`;
 const tete=top("Blind test")+`<div class="score cj">${T.sc.map((x,i)=>T.off.includes(i)?"":`<div class="${x===mx&&x?"lead":""}">${N(i)}${T.ec[i]?" 🎤":""}<b>${x}</b></div>`).join("")}</div>`+ligneNet(Q);
 if(ph==="over"){const g=T.sc.map((x,i)=>x===mx&&x?N(i):0).filter(Boolean);return tete+`<div class="card"><div><p class="word">${!g.length?"Personne n'a marqué !":g.length>1?g.join(" et ")+" à égalité !":g[0]==="Toi"?"Tu gagnes !":g[0]+" gagne\u00a0!"}</p>${g.length?`<p>Avec ${pl(mx,"point")} en ${T.len} morceaux.</p>`:""}</div></div>`+(h1?go("Rejouer","xnew"):`<p class="lig">${esc(Q.seats.find(s=>s.k==="hum")?.n||"Le téléphone qui passe la musique")} peut relancer une partie.</p>`)}
 const quoi=repL(T.src,T.th,T.rep),info=`<p class="lig">Morceau ${T.r} sur ${T.len}${T.th&&T.th!=="base"&&T.src==="auto"?", "+BT.theme(T.th):""}. Dis <b>${quoi}</b>.</p>`,ytm=h1&&T.src==="auto"?`<p id="ytm" role="status">${esc(BT.etat())}</p><button id="ytgo" data-a="ytbas" ${BT.bas()?"":"hidden"}>Descendre au lecteur</button>`:"";
 if(ph==="pret")return tete+info+`<div class="info"><p>Dès que tu sais, touche <b>Je réponds</b> et parle. La musique se coupe, et la première bonne réponse reconnue gagne. ${VT.ESSAIS} essais chacun par morceau.</p></div>`+(h1?go("Lancer la musique","bvgo")+ytm+(T.src==="auto"?`<p>La vidéo est cachée tout en bas de la page. Ne descends pas, le titre s'y affiche.</p>`:""):`<p class="lig">La musique va démarrer sur l'autre téléphone…</p>`);
 if(ph==="res"){const w=T.win,s=T.so,dis=T.src==="auto"&&T.th==="disney"?"film":"chanteur";return tete+`<div class="card" style="min-height:130px" role="status"><div><span class="word" style="display:block">${esc(s.t)}</span>${s.by?`<span>${esc(s.by)}</span>`:""}</div></div><p class="lig" style="font-size:20px">${w?`<b>${toi(w.s,"gagnes","gagne")} ${pl(w.p,"point")}</b>${w.m?"":w.t&&w.a?`, titre et ${dis}`:s.by?w.t?", avec le titre":`, avec le ${dis}`:""}`:"<b>Personne n'a trouvé.</b>"}</p>${w&&w.s===m&&U.ec&&w.p<2?`<p class="lig">Vite, ajoute ${w.t?"le "+dis:"le titre"} !</p>`:""}`+(T.di.length?`<ul class="ml">${T.di.slice(-6).map(x=>`<li>${N(x.s)==="Toi"?"Tu as":N(x.s)+" a"} dit « ${esc(x.x)} »</li>`).join("")}</ul>`:"")+go(T.r<T.len?"Morceau suivant":"Voir le résultat","bvgo")+(h1?`<details ${U.det?"open":""} data-det><summary style="font-weight:800;min-height:44px;cursor:pointer">L'arbitre s'est trompé ?</summary><p>À qui va le point ?</p><div class="two">${T.sc.map((_,i)=>T.off.includes(i)?"":`<button data-a="bvcor" data-v="${i}" class="${w?.s===i?"on":""}">${N(i)}</button>`).join("")}<button data-a="bvcor" data-v="-1" class="${w?"":"on"}">Personne</button></div></details>`+ytm:"")}
 // La musique joue
 const ec=Object.keys(T.ec).map(Number),aut=ec.filter(i=>i!==m),der=T.di.at(-1),mi=T.par[m],lib=VT.libre(T,m),res=VT.ESSAIS-(T.es[m]||0);
 let h=z("t",tete+info+`<p class="lig" role="status">${aut.length?`<b>${aut.map(N).join(" et ")} ${aut.length>1?"répondent":"répond"}…</b>`:der?`${N(der.s)==="Toi"?"Tu as":N(der.s)+" a"} dit « ${esc(der.x)} ». ${der.mi?der.mi==="t"?"Le titre est bon, il manque l'autre moitié.":"Bien, il manque le titre.":"Ce n'est pas ça."}`:h1&&m<0?"La musique joue, les autres répondent.":"Écoute bien…"}</p>`);
 if(m>=0){h+=z("m",U.ec?`<div class="mic on" role="status"><b>${U.ec.on?"Je t'écoute":"Attends le signal…"}</b><span id="bvl">${esc(U.txt||"…")}</span></div>`:!lib?`<p class="lig">${T.pa.includes(m)?"Tu passes ce morceau.":"Tu as utilisé tes trois essais."} Les autres cherchent encore.</p>`:MIC.ok?`<button class="mic" data-a="bvp"><b>Je réponds</b><span>${res<VT.ESSAIS?`Encore ${pl(res,"essai")}`:"Touche, puis parle"}</span></button>`:"")+z("p",U.pb?`<p role="status">${U.pb}</p>`:lib&&!MIC.ok?`<p>Pour parler : ${dicte}.</p>`:"");
  if(lib)h+=`<div class="row" style="flex-wrap:nowrap;gap:8px"><input id="bvt" autocomplete="off" autocorrect="off" enterkeyhint="send" aria-label="Écrire ta réponse" placeholder="Ou écris-la ici" value="${esc(U.tx||"")}" style="flex:1;min-width:0"><button data-a="bvok" style="flex:none;width:auto;padding-inline:18px">OK</button></div>`+z("b",`<button data-a="bvpas">Je ne sais pas</button>`)}
 return h+(h1?z("h",`<div class="two"><button data-a="bvrel">Relancer la musique</button><button data-a="bvvoir">Montrer la réponse</button></div>`+ytm+(T.src==="auto"?`<p>La vidéo est cachée tout en bas de la page. Ne descends pas, le titre s'y affiche.</p>`:"")):"")};
// Un message arrive pendant qu'on écrit ou qu'on dicte : on ne touche qu'au reste de l'écran, sinon le clavier se ferme
let clg="";const garde=()=>{const a=document.activeElement,v=Z.S.v,d=v==="blind"?Z.S.d:v==="bac"?Z.S.b:null,k=[v,d?.code,d?.r,d?.ph,d?.res,d?.q,d?.show].join("/"),meme=k===clg;clg=k;const champ=v==="bv"?a?.id==="bvt":v==="mx"?a?.id==="mxt":v==="uni"?/^un[01d]$/.test(a?.id||""):d?.tb&&meme&&(v==="blind"?a?.id==="bt":/^bc\d$/.test(a?.id||""));if(!champ)return false;const t=document.createElement("template");t.innerHTML=V[v]();if(!t.content.querySelector("#"+a.id))return false;const n=t.content.querySelectorAll("[data-z]"),o=[...document.querySelectorAll("#app [data-z]")];if(n.length!==o.length)return false;n.forEach((x,i)=>{if(o[i].dataset.z===x.dataset.z&&o[i].innerHTML!==x.innerHTML)o[i].innerHTML=x.innerHTML});return true};
let bvt=0,bvd=0;
const envoiV=(a,s)=>{const Q=cur();return Q?.g==="bv"?joue(s??moi(Q),{no:Q.T.no,...a}):false};
document.addEventListener("input",e=>{if(e.target.id!=="bvt")return;U.tx=e.target.value;clearTimeout(bvt);bvt=setTimeout(()=>{if(U.tx?.trim().length>2&&cur()?.g==="bv")envoiV({d:[U.tx],w:1})},350)});
document.addEventListener("keydown",e=>{if(e.target.id==="bvt"&&e.key==="Enter"){e.preventDefault();document.querySelector("[data-a=bvok]")?.click()}});
const bvA={
 bvtable(){X().g="bv";U={};table("bv",8,st("bv").jh?1:0)},
 bvneuf(){X().bv=null;Z.S.set.g="blind";Z.S.set.mode="voix";Z.S.v="setup"},bvreg(){A.bvneuf()},
 bvgo(){const Q=cur();joue(moi(Q),{go:Q.T.no});return 1},
 bvp(){const Q=cur(),no=Q.T.no,m=moi(Q);if(U.ec||!VT.libre(Q.T,m))return 1;MIC.coupe();U.ec={no,on:0};U.txt="";U.pb="";envoiV({e:1});if(!Q.net.host)render();
  // Les phrases partent au fil de la parole, quatre fois par seconde au plus
  const envoie=(l,f)=>{clearTimeout(bvt);bvd=Date.now();const T=cur()?.T;if(T&&T.no===no)joue(moi(cur()),{no,d:l,...(f?{f:1}:{})})};
  MIC.parle({pret(){if(U.ec){U.ec.on=1;try{navigator.vibrate?.(40)}catch{}render()}},
   texte(l){U.txt=l[0];const e=$("bvl");if(e)e.textContent=l[0];clearTimeout(bvt);const d=250-(Date.now()-bvd);if(d<=0)envoie(l);else bvt=setTimeout(()=>envoie(l),d)},
   fin(r,l){U.ec=null;U.pb=l.length?"":souci(r);if(l.length)envoie(l,1);else if(cur()?.T?.no===no)envoiV({n:1});render()}});return 1},
 bvok(){const t=(U.tx||"").trim();if(!t)return 1;clearTimeout(bvt);U.tx="";const e=$("bvt");if(e){e.value="";e.blur()}U.pb="";envoiV({d:[t],w:1,f:1});return 1},
 bvpas(){envoiV({p:1});return 1},bvvoir(){envoiV({voir:1},cur().T.hs);return 1},bvcor(v){envoiV({cor:+v},cur().T.hs);return 1},
 bvrel(){if(mu)mu.p=0;BT.joue();return 1},
 bvess(){U.ess=1;U.esr="";MIC.parle({pret(){U.ess=2;render()},texte(l){U.esr=`« ${esc(l[0])} »`},fin(r,l){U.ess=0;U.esr=l.length?`J'ai entendu « ${esc(l[0])} ». Ton micro marche.`:souci(r);render()}})}
};

// ============================== BINGO ET MISSIONS ==============================
const lignes=(n,ok)=>{const o=[],r=[...Array(n).keys()];for(const i of r){o.push(r.map(j=>i*n+j));o.push(r.map(j=>j*n+i))}o.push(r.map(i=>i*n+i));o.push(r.map(i=>i*n+n-1-i));return o.filter(l=>l.every(p=>ok[p]))};
V.bingo=()=>{const B=X().bingo;if(!B)return V.xset();const l=lignes(B.c,B.ok),in2=new Set(l.flat()),tot=B.ok.filter(Boolean).length;return top(NG.bingo)+`<div class="score"><div>Trouvés<b>${tot} / ${B.c*B.c}</b></div><div>Lignes<b>${l.length}</b></div></div>${tot===B.c*B.c?`<div class="card" style="min-height:110px"><p class="word">Bingo !</p></div>`:l.length?`<p class="lig" role="status"><b>${pl(l.length,"ligne")} !</b> Continue jusqu'au bingo.</p>`:`<p class="lig">Touche ce que tu vois.</p>`}<div class="bg" style="grid-template-columns:repeat(${B.c},1fr)">${B.it.map((x,i)=>`<button data-a="xbi" data-v="${i}" aria-pressed="${!!B.ok[i]}" class="${in2.has(i)?"ln":B.ok[i]?"on":""}">${esc(x)}</button>`).join("")}</div><button data-a="xnew">${U.sur?"Toucher encore pour tout effacer":"Nouvelle grille"}</button>`};
const tireM=M=>{if(!M.pile.length)M.pile=mix(MISS.map((_,i)=>i)).filter(i=>!M.j.some(p=>p.m.includes(i)));return M.pile.pop()};
V.miss=()=>{const M=X().miss;if(!M)return V.xset();const mx=Math.max(...M.j.map(p=>p.s)),un=M.j.length===1;let h=top(NG.miss);const j=un?0:U.mj;
 if(j==null)return h+`<p>Touche ton nom pour voir tes missions, à l'abri des regards.</p><div style="display:grid;gap:8px">${M.j.map((p,i)=>`<button class="buzz" data-a="xmj" data-v="${i}" style="display:flex;justify-content:space-between;align-items:center;min-height:64px"><span>${esc(p.n)}</span><span>${pl(p.s,"point")}${p.s===mx&&mx>0?" ★":""}</span></button>`).join("")}</div><button data-a="xnew">${U.sur?"Toucher encore pour tout effacer":"Tout recommencer"}</button>`;
 const p=M.j[j];return h+`<div class="score"><div>${esc(p.n)}<b>${pl(p.s,"point")}</b></div><div>Réussies<b>${p.r}</b></div></div>`+hold("Tes trois missions",p.m.map((x,i)=>`<span style="display:block;text-align:left;margin:10px 0;line-height:1.35"><b>${i+1}.</b> ${esc(MISS[x].t)} <b>(${pl(MISS[x].p,"point")})</b></span>`).join(""))+p.m.map((x,i)=>fs("Mission "+(i+1),`<div style="display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:8px"><button class="on" data-a="xmo" data-v="${i}">Réussie</button><button data-a="xmg" data-v="${i}">Grillé, −1</button><button data-a="xmc" data-v="${i}">Changer</button></div>`)).join("")+(un?`<button data-a="xnew">${U.sur?"Toucher encore pour tout effacer":"Tout recommencer"}</button>`:`<button class="go" data-a="xmj" data-v="">Cacher et rendre le téléphone</button>`)};

// ============================== ACTIONS ==============================
const mpos=()=>{const Q=cur();return[Q,Q?.T,moi(Q)]};
const pousse=(Q,m)=>{ // avance le curseur jusqu'à la prochaine case libre
 const T=Q.T,N=L.cfg(T).N,d=U.dir||1;let p=U.cur;for(;;){p+=d;if(d===1?p%N===0:p>=N*N)return U.cur=null;if(!T.b[p]&&!(U.ps||[]).some(x=>x.p===p))return U.cur=p}};
const pousseL=(Q,i,l,j)=>{(U.ps??=[]).push({p:U.cur,l,i,...(j?{j:1}:{})});pousse(Q)};
Object.assign(A,{
 xgo(){const g=X().g;ajoute(Z.S.gn);const o=st(g);if(g==="bingo"){X().bingo={c:o.c,it:mix(BINGO[o.th]).slice(0,o.c*o.c),ok:[]};U={};Z.S.v=g;return}
  if(g==="miss"){const M=X().miss={pile:[],j:(o.nm.length>1?o.nm:["Toi"]).map(n=>({n,s:0,r:0,m:[]}))};M.j.forEach(p=>{for(let k=0;k<3;k++)p.m.push(tireM(M))});U={};Z.S.v=g;return}
  if(coop(g)&&o.nm.length<3)return;lance(g,dep(g,coop(g)?{...o,n:o.nm.length}:o),coop(g)?o.nm.map(n=>({k:"hum",n})):g==="mx"?[{k:"hum",n:"Toi"}]:places(g,o,o.h))},
 xnew(){const g=Z.S.v;if(["bingo","miss"].includes(g)&&!U.sur){U.sur=1;return}const Q=X()[g],B=X().lob;X().g=g;if(Q?.net&&B?.host){B.on=false;B.seats=Q.seats.filter((s,i)=>s.k!=="bot"&&!Q.T.off?.includes?.(i));X()[g]=null;U={};Z.S.v="xlob";Net.etat();return}X()[g]=null;U={};Z.S.v="xset"},
 xdic(){U.derr=0;X().dd=0},
 xvu(){const Q=cur();Q.seen=tourne(Q);const d=U.z;U={z:d}},xsuite(){joue(Math.max(0,moi(cur())),{go:1});return 1},
 // cartes
 xc(v){const[Q,T,m]=mpos(),c=+v,t=tourne(Q);if(Q.g==="pim"&&T.ph==="don"&&t===m&&P.M(T).sw!==9){U.sel??=[];if(U.sel.includes(c))U.sel=U.sel.filter(x=>x!==c);else U.sel=[...U.sel,c].slice(-2);return}if(T.ph!=="play"||t!==m)return 1;if(Q.g==="pim"&&c===0){if(P.M(T).fr){joue(m,{c:0,v:T.par[m]>0?56:0});return 1}U.jok=1;return}U.der=0;joue(m,{c});return 1},
 xjok(v){const m=moi(cur());U.jok=0;if(v!=="")joue(m,{c:0,v:+v})},xdon(){const[,T,m]=mpos(),a={don:P.M(T).sw===9?"ok":U.sel};U.sel=[];joue(m,a);return 1},xpar(v){joue(moi(cur()),{b:+v});return 1},
 xb(v){const T=cur().T;const e=T.pas;U.b=+v>0?Math.floor(U.b/e)*e+e:Math.ceil(U.b/e)*e-e;U.b=Math.min(500,Math.max(C.min(T),U.b))},xt(v){U.t=+v},
 xbid(){const a={b:U.b,t:U.t};U={};joue(moi(cur()),a);return 1},xpas(){U={};joue(moi(cur()),{b:"p"});return 1},xcap(){const a={b:"cap",t:U.t};U={};joue(moi(cur()),a);return 1},xcoin(){U={};joue(moi(cur()),{b:"x"});return 1},xder(){U.der=!U.der},
 xcon(){const[Q,T,m]=mpos(),a=C.bot(T,m);U.con={v:Q.v,t:a.c!=null?`Il jouerait ${["le 7","le 8","le 9","le 10","le valet","la dame","le roi","l'as"][a.c&7]} de ${C.NCOUL[a.c>>3]}${a.m?", "+a.m:""}.`:a.b==="p"?"Il passerait.":a.b==="x"?"Il coincherait.":`Il dirait ${mise(a)}.`}},
 // lettres
 xp(v){const[Q,T,m]=mpos(),p=+v,N=L.cfg(T).N;if(m<0||T.ph!=="play")return 1;U.ps??=[];const q=U.ps.find(x=>x.p===p);if(q){U.ps=U.ps.filter(x=>x!==q);U.cur=p;U.jl=null;return}if(T.b[p])return 1;if(U.cur===p)U.dir=U.dir===N?1:N;else{if(U.cur==null||!U.ps.length)U.dir??=1;U.cur=p}},
 xl(v){const[Q,T,m]=mpos(),i=+v,l=T.h[m][i];if(U.ech){U.ech=U.ech.includes(i)?U.ech.filter(x=>x!==i):[...U.ech,i];return}if((U.ps||[]).some(x=>x.i===i))return 1;if(U.cur==null){const N=L.cfg(T).N,mid=(N*N-1)/2;if(!T.b.some(Boolean)&&!(U.ps||[]).length){U.cur=mid-3;U.dir=1}else{U.note=1;return}}if(l==="?"){U.jl=i;return}pousseL(Q,i,l)},
 xjl(v){const Q=cur(),i=U.jl;U.jl=null;pousseL(Q,i,v,1)},xrep(){U.ps=[];U.cur=null;U.jl=null},xmel(){const T=cur().T;U.ord=mix(T.h[moi(cur())].map((_,i)=>i))},xz(){U.z=!U.z;U.zc=U.z},
 xval(){const Q=cur(),m=moi(Q),a={ps:U.ps.map(({p,l,j})=>({p,l,...(j?{j:1}:{})}))};const z=U.z,s=U.ps;U={z};if(!joue(m,a))U={z,ps:s};return 1},
 xown(){const Q=cur(),r=L.pose(Q.T,U.ps);joue(moi(Q),{own:r.faux});return 1},
 xechon(){U.ps=[];U.cur=null;U.ech=[]},xechoff(){U.ech=null},xech(){const e=U.ech,z=U.z;U={z};joue(moi(cur()),{ech:e});return 1},xpass(){const z=U.z;U={z};joue(moi(cur()),{pas:1});return 1},
 xaide(){const[Q,T,m]=mpos(),r=L.aide(T,m);U.ps=[];U.jl=null;U.cur=null;if(!r){U.ai="Je ne trouve rien avec ces lettres. Échange-les.";return}
  if(Q.g==="jr"&&!U.ai){const w=r.mots[0].w,p=Math.min(...r.ps.map(x=>x.p));U.ai=`Il y a un mot de ${w.length} lettres qui commence par ${w[0]} et rapporte ${pl(r.pts,"point")}. Regarde autour de la case entourée.`;U.cur=p;U.dir=r.ps.length>1&&Math.abs(r.ps[1].p-r.ps[0].p)%11===0?11:1;return}U.ai=null;const pris=new Set;U.ps=r.ps.map(x=>{const i=T.h[m].findIndex((l,k)=>!pris.has(k)&&l===(x.j?"?":x.l));pris.add(i);return{...x,i}});(Q.aide??={})[m]=(Q.aide[m]||0)+1},
 // Mots espions
 mxe(v){joue(moi(cur()),{eq:+v});return 1},mxma(){joue(moi(cur()),{ma:1});return 1},mxgo(){joue(moi(cur()),{go:1});return 1},
 mxpl(){U.pl=1},mxca(){U.ca=!U.ca},mxn(v){U.mn=+v},
 mxd(){const Q=cur(),m=(U.mi||"").trim();if(!U.mn||ES.refus(Q.T,m))return;const a={m,n:U.mn};U={ca:U.ca};joue(moi(Q),a);return 1},
 mxc(v){const Q=cur(),i=+v;U.s=U.s===i?null:i;if(Q.net){render();joue(moi(Q),{p:U.s});return 1}},
 mxr(){const Q=cur(),i=U.s;U.s=null;joue(moi(Q),{r:i,no:Q.T.no});return 1},mxst(){const Q=cur();U.s=null;joue(moi(Q),{st:1,no:Q.T.no});return 1},
 mxre(){U={};joue(Math.max(0,moi(cur())),{re:1});return 1},
 mxfin(){if(!sur()){U.sur2=Date.now();return}U.sur2=0;return A.xnew()},
 // Chelem
 xq(v){const Q=cur(),T=Q.T,s=actif(Q);if(s<0)return 1;if(T.ph==="q"){joue(s,{l:v});return 1}if(!["def","slam","fin"].includes(T.ph))return 1;sai(T);if(U.cp==null)return 1;U.g[U.cp]=v;const l=trous(T,U.cw),a=l.slice(l.indexOf(U.cp)+1);let n=a.find(p=>!U.g[p])??vides(T,U.cw)[0];if(n==null&&T.ph!=="def"){const w=T.G.w.findIndex((_,i)=>vides(T,i).length);if(w>=0){U.cw=w;n=vides(T,w)[0]}}if(n!=null)U.cp=n},
 xqd(){const Q=cur(),T=Q.T;if(actif(Q)<0)return 1;sai(T);const l=trous(T,U.cw);if(!U.g[U.cp]){const i=l.indexOf(U.cp);if(i>0)U.cp=l[i-1]}delete U.g[U.cp]},
 xqv(){envoiC(cur());return 1},xqa(){if(!U.ab){U.ab=1;return}U.ab=0;envoiC(cur());return 1},
 xqp(){const Q=cur(),T=Q.T,s=actif(Q);if(T.ph==="def"){if(s>=0)joue(s,{r:""});return 1}if(s>=0){joue(s,{pq:1});return 1}for(const k of hum(Q))if(T.ph==="q"&&!T.out.includes(k))joue(k,{pq:1});return 1},
 xcel(v){const Q=cur(),T=Q.T,p=+v;if(actif(Q)<0)return 1;const ws=T.G.w.map((w,i)=>w.p.includes(p)?i:-1).filter(i=>i>=0);if(T.ph==="mot"){const c=ws.filter(i=>H.choix(T).includes(i));if(c.length===1)joue(T.who,{w:c[0]});return 1}if(!["def","slam","fin"].includes(T.ph))return 1;sai(T);
  if(T.ph!=="def"){const o=ws.filter(i=>trous(T,i).length);if(!o.length)return 1;U.cw=U.cp===p&&o.length>1?o.find(i=>i!==U.cw):o.includes(U.cw)?U.cw:o[0]}const l=trous(T,U.cw);U.cp=l.includes(p)?p:T.ph==="def"?U.cp:l[0]},
 xcm(v){joue(cur().T.who,{w:+v});return 1},xbz(v){U.ch=0;joue(+v,{bz:1});return 1},xch2(){U.ch=!U.ch},xsl(v){U.ch=0;joue(+v,{sl:1});return 1},xnu(v){joue(cur().T.who,{num:+v});return 1},xsg(){joue(Math.max(0,moi(cur())),{go:cur().T.no});return 1},
 // bingo, missions
 xbi(v){const B=X().bingo;B.ok[v]=!B.ok[v];U.sur=0;try{navigator.vibrate?.(30)}catch{}},
 xmj(v){U={mj:v===""?null:+v}},xmo(v){const M=X().miss,p=M.j[U.mj??0];p.s+=MISS[p.m[v]].p;p.r++;p.m[v]=tireM(M)},xmg(v){const M=X().miss,p=M.j[U.mj??0];p.s--;p.m[v]=tireM(M)},xmc(v){const M=X().miss,p=M.j[U.mj??0];p.m[v]=tireM(M)},
 // tables à plusieurs téléphones
 xtable(){const g=X().g;table(g,maxi(g),1)},tcree(){const s=Z.S.set;table(s.g,8,TB.enceinte(s)?0:1)},
 tote(v){const B=X().lob,s=B.seats.find(x=>x.id===v);if(!s)return 1;B.seats=B.seats.filter(x=>x!==s);annonce([s.n],1);Net.etat()},tsalut(){Net.salut();return 1},
 treg(){const B=X().lob;if(jeuT(B)){Object.assign(Z.S.set,{g:B.g,mode:"new",hl:0});Z.S.v="setup"}else if(B.g==="bv")A.bvreg();else{X().g=B.g;Z.S.v="xset"}},
 tfin(){if(!sur()){U.sur2=Date.now();return}U.sur2=0;encore()},tquit(){if(!sur()){U.sur2=Date.now();return}U.sur2=0;A.xquit()},
 xmix(){const B=X().lob;B.seats.push(B.seats.splice(1,1)[0]);Net.etat()},
 xstart(){const B=X().lob;if(jeuT(B)){if(B.seats.length<TB.min({...Z.S.set,g:B.g}))return 1;U={};TB.lance(B,X().id);B.on=true;parti="";Net.etat();return}const o=st(B.g);if(B.g==="bv"){demarre(B,o);return}if(B.g==="mx"&&B.seats.length<2||coop(B.g)&&B.seats.length<3)return 1;const b=[...BOTS[B.g]||[]],seats=B.seats.map(s=>({...s}));while(seats.length<placeT(B))seats.push({k:"bot",n:b.shift()||"Robot"});lance(B.g,dep(B.g,{...o,n:seats.length}),seats,{code:B.code,host:true,me:seats.findIndex(s=>s.id===X().id)});B.on=true;Net.etat()},
 xjoin(){const c=salle(Z.S.set.code);if(!c||!X().nom)return 1;if(X().lob&&X().lob.code!==c)partT();X().lob={code:c,host:false,seats:[]};Net.ouvre(c,false);wake();Z.S.v="xlob"},
 xquit(){partT();Net.ferme()},
 ...bvA});
document.addEventListener("input",e=>{if(e.target.id==="mxt"){U.mi=e.target.value;mxVal()}if(e.target.dataset.x==="nom"){X().nom=e.target.value.trim();valide();Z.save()}});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.dataset?.x==="nom"){e.preventDefault();e.target.blur();document.querySelector("#app [data-nom]:not([disabled])")?.click()}});
// Fin d'une partie : tout le monde revient à la table
let parti="",envoye="";const encore=()=>{const B=X().lob;if(!B?.host){Z.S.v="home";return}for(const k of["p","d","b","q","u","e"])if(Z.S[k]?.tb===B.code)Z.S[k]=null;B.on=false;U={};Z.S.v="xlob";Net.etat()};
document.addEventListener("toggle",e=>{if(e.target.matches?.("[data-det]"))U.det=e.target.open},true);
let bsc={x:0,y:0};document.addEventListener("scroll",e=>{if(e.target.id==="xbw")bsc={x:e.target.scrollLeft,y:e.target.scrollTop}},true);

// ============================== LIAISONS AVEC LE RESTE DU SITE ==============================
ZTUTO.pose(Z,{X,carte,larg,rouge,raison,go,jouer(){const o=X().set.coin={...st("coin"),aide:1};X().g="coin";if(X().coin?.T&&X().coin.T.ph!=="over"||X().lob){Z.S.v="xset";return}lance("coin",dep("coin",o),places("coin",o,1))}});
SO.ecrans({V,A,esc,top,hold,go,cur,hum,cover,ligneNet,joue,pl,liste,sur,st,get U(){return U},set U(x){U=x}});
return{ids:IDS,vues:[...IDS,"xset","xlob","xtuto"],salle,
 tient:()=>!!garde2(),
 // Une table de la veille est oubliée à l'ouverture
 menage(){const B=X().lob;if(B&&Date.now()-Math.max(B.vu||0,B.recu||0)>12*36e5)vide(B)},
 ouvre(g){X().g=g;U={};if(garde2()&&DEF[g].tel)X().set[g]={...st(g),tel:"new"};const Q=X()[g];if(["bingo","miss"].includes(g)&&Q)Z.S.v=g;else Z.S.v="xset"},
 theme:v=>v==="bv"||v==="xlob"&&X().lob?.g==="bv"?"blind":IDS.includes(v)?v:v==="xlob"?X().lob?.g||"coin":v==="xtuto"?"coin":X().g,
 opt(v,k){const[,g,c]=k.split("."),o=st(g);o[c]=/^\d+$/.test(v)?+v:v;if(c==="n"&&o.tel!=="new")o.nm.length=Math.min(o.nm.length,o.n);X().set[g]=o},
 cle:()=>{const Q=cur(),T=Q?.T;return[X().g,Z.S.v==="xlob"?"l":Z.S.v==="xtuto"?"t"+X().tu?.c+"."+X().tu?.e:"",T&&["coin","pim"].includes(Q.g)?[T.d||T.r,T.ph==="fin",T.ph==="over",cache(Q)].join():T?SO.E[Q.g]?[coop(Q.g)?T.r+T.ph:"",T.ph==="over",Q.g==="mine"&&cache(Q)].join():Q.g==="mx"?[T.ph,T.t,T.tr,U.pl].join():Q.g==="bv"?T.no+T.ph:Q.g==="che"?[T.ma,["finm","num","fin","over"].includes(T.ph)?T.ph:""].join():[T.ph==="over",cache(Q)].join():"",U.mj??""].join("/")},
 reprises(){const o=[],x=X();for(const g of IDS)if(x[g]&&(["bingo","miss"].includes(g)||x[g].T&&x[g].T.ph!=="over"))o.push(["xr",NG[g]+(x[g].net?", table "+x[g].net.code:""),g]);if(x.lob&&!x.lob.on)o.push(["xr","la table "+x.lob.code,"xlob"]);return o},
 voix:reglesV,musique,garde,creer,encore,valide,rendu,bas,ligne:d=>ligneT(d.tb),prenoms:()=>({l:st(X().g).nm,max:X().g==="miss"?8:maxi(X().g)}),
 tour(){const B=X().lob;if(B?.host&&B.on&&jeuT(B))TB.tour(B,X().id)},
 rejoindre:c=>`<div style="display:grid;gap:16px"><p>Table <b>${c}</b>. Donne ton prénom, les autres verront que tu arrives.</p>${inNom()}${goN("Rejoindre la partie","xjoin")}</div>`,
 apres(){const s=Z.S,Q=cur(),B=X().lob;musique();ecouteEnTrop();if(Q){const N=["scr","jr"].includes(Q.g);if(Q.g==="mx"&&(!Q.net||Q.net.host))X().mxv=Q.T.vu;if(coop(Q.g)&&(!Q.net||Q.net.host))X()[Q.g+"v"]=Q.T.vu;if(Q.g==="che"&&(!Q.net||Q.net.host)){X().vuq=Q.T.vq;X().vum=Q.T.vm}if(N&&!L.charge()&&!U.derr)dico().then(()=>{if(cur())render()},()=>{U.derr=1;if(cur())render()});if(N&&U.ps?.some(x=>Q.T.b[x.p])){U.ps=[];U.cur=null}
   const b=$("xbw");if(b&&U.zc){U.zc=0;const e=b.querySelector(".cur")||b.querySelectorAll("button")[(L.cfg(Q.T).N**2-1)/2];b.scrollLeft=e.offsetLeft-b.offsetLeft-b.clientWidth/2;b.scrollTop=e.offsetTop-b.offsetTop-b.clientHeight/2}else if(b&&(bsc.x||bsc.y)&&U.z){b.scrollLeft=bsc.x;b.scrollTop=bsc.y}if(!(N&&!L.charge()))suite()}else clearTimeout(tm);
  // La partie avance : les autres téléphones suivent. Chacun envoie ses points quand ils changent
  if(jeuT(B)&&B.on){if(B.host){const t=JSON.stringify(TB.vue(B));if(t!==parti){parti=t;Net.etat()}}else{const x=TB.rapport(B),t=JSON.stringify([B.T?.code,x]);if(x&&t!==envoye){envoye=t;Net.agit(null,x)}}}
  if(B&&(s.v==="xlob"||Q?.net||TB.ici(B))&&Net.code!==B.code)Net.ouvre(B.code,!!B.host)},
 raz(){Z.S.x=null},_:{Net,joue,cur,etat:()=>({U}),eng,X}};
};
