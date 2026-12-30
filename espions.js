// Mots espions (façon Codenames) : mots et règles. Les écrans sont dans plus.js.
{
const L=s=>s.trim().split(/\s*,\s*/);
// ---------- Les mots : un seul mot, 11 lettres au plus, si possible avec plusieurs sens ----------
const FACILE=L(`abeille, aile, aimant, aigle, allumette, ampoule, ananas, ancre, ange, anneau, araignée, arbre, arc, argent, armoire, avion, baguette, baleine, balance, balle, ballon, banane, banc, bague, barbe, barque, bateau, bâton, bec, bille, biscuit, bois, boîte, bombe, bonbon, bonnet, botte, bouche, boucle, bouée, bougie, boule, bouteille, bouton, branche, bras, brosse, bulle, bureau, cache, cadeau, cage, caisse, camion, canard, canne, cape, carotte, carreau, carte, cartable, casque, casserole, ceinture, cerise, chaîne, chaise, chameau, champ, champignon, chapeau, charbon, chat, château, chaussette, cheminée, chemise, chenille, cheval, cheveu, chèvre, chien, chocolat, chouette, ciel, cirque, ciseaux, citron, clé, cloche, clown, cochon, cœur, coffre, colle, collier, cône, coq, coquille, corde, corne, couronne, coussin, couteau, crabe, craie, crapaud, crayon, crème, crêpe, crocodile, croix, cube, cuillère, dé, dent, désert, dinosaure, doigt, dragon, drap, drapeau, eau, échelle, éclair, école, écran, éléphant, épée, éponge, escalier, escargot, étoile, fantôme, farine, fée, fenêtre, fer, ferme, feu, feuille, ficelle, fil, filet, flèche, fleur, flûte, forêt, fourchette, fourmi, fraise, frite, fromage, fusée, gant, gâteau, géant, genou, girafe, glace, gomme, gorille, goutte, graine, grenouille, griffe, grotte, guitare, herbe, hérisson, hibou, horloge, igloo, île, jambe, jardin, jongleur, jumelles, jus, kangourou, lac, laine, lait, lampe, langue, lapin, lentille, lettre, lion, lit, livre, loup, lune, lunettes, magicien, main, maison, manteau, marteau, masque, médaille, mer, miel, miroir, momie, monstre, montagne, montre, moteur, mouche, moufle, moulin, mousse, moustache, mouton, mur, neige, nez, nid, nœud, noix, nuage, nuit, œil, œuf, oignon, oiseau, ombre, or, orange, oreille, oreiller, ours, page, paille, pain, palme, panier, papillon, parapluie, passeport, pâte, patin, patte, peigne, pelle, perle, perroquet, phare, piano, pièce, pied, pierre, pieuvre, pile, pinceau, pingouin, pirate, piscine, pizza, plage, planche, plume, pluie, poche, poêle, poire, poisson, poivre, police, pomme, pompier, pont, port, porte, poule, poupée, prince, prison, puce, puits, pull, puzzle, pyramide, queue, radio, raisin, règle, reine, renard, requin, réveil, robe, robot, roi, rose, roue, ruban, sable, sac, salade, sapin, savon, scie, sel, serpent, short, sifflet, singe, sirène, ski, soleil, sorcière, soupe, souris, squelette, stylo, sucre, table, tableau, tache, talon, tambour, tapis, tarte, tasse, taupe, téléphone, tente, terre, tête, tigre, timbre, tomate, tortue, toupie, tour, train, traîneau, trésor, tresse, trompette, trou, vache, vague, valise, vampire, vélo, vent, ver, verre, viande, violon, voile, voiture, volant, volcan, yaourt, zèbre, zéro`);
const CORSE=L(`accord, adresse, affaire, agent, air, alarme, alliance, ambulance, amende, angle, antenne, appareil, arène, arrêt, as, atelier, atout, audience, autoroute, avocat, bande, banque, bar, barre, barrage, base, basket, batterie, bouchon, bourse, bourgeon, brique, broche, bourreau, bus, café, calcul, campagne, canon, capitale, cargo, carrière, casino, cellule, cendre, centre, cercle, chantier, charge, chasse, chef, chute, cible, cigale, circuit, clavier, code, col, colonne, comète, commerce, compas, comptoir, concert, console, contrat, copie, costume, coude, coup, coupe, courant, course, couverture, crise, critique, croissant, cuisine, culture, danse, date, défense, degré, détective, diamant, direction, disque, dossier, douane, douche, duel, échec, écharpe, écho, égalité, élection, empire, enceinte, encre, énigme, ennemi, enveloppe, équipe, espace, essence, étage, étiquette, étoffe, examen, expérience, façade, fossile, foyer, frein, front, frontière, garage, garde, gardien, gaz, gel, génie, grève, grille, groupe, guerre, guide, hôpital, hôtel, huile, impôt, institut, ivoire, jeu, journal, juge, jungle, justice, kiosque, laser, légende, licence, liquide, liste, loge, loi, machine, maire, manche, marche, marché, mariage, marine, marque, mémoire, mercure, météo, métro, mine, minute, mission, mode, molécule, note, numéro, opéra, orbite, orchestre, ordre, organe, palais, panne, pari, partie, passage, patron, pays, peau, pension, permis, piège, pilote, piste, place, plan, plante, plateau, poids, point, poison, pôle, pompe, poste, pouce, poudre, pression, prise, prix, profil, public, quartier, radar, rayon, recette, record, réseau, réserve, ressort, retraite, rideau, robinet, rouleau, route, satellite, scène, secret, siège, signal, silence, solution, somme, source, sport, stade, station, statue, studio, sujet, tableau, témoin, temps, tennis, théâtre, tissu, titre, toile, toit, tombe, trafic, trait, transport, tribunal, tube, tunnel, tuyau, usine, vaisseau, veste, veine, vide, vol, zone`);
const PARC=L(`attraction, autocar, ballon, billet, bouée, bretzel, bruit, caméra, carrousel, casquette, catapulte, chalet, chorale, chevalier, cri, crocodile, décor, dragon, éclabousse, émotion, fanfare, file, fontaine, foule, frisson, glace, gaufre, gondole, grenier, harnais, hauteur, hôtel, labyrinthe, lac, looping, magie, manège, mascotte, montagne, moulin, musique, nacelle, parade, parking, patience, peluche, photo, pirate, plan, poncho, rail, rivière, saucisse, souvenir, spectacle, tasse, ticket, toboggan, trampoline, tunnel, vapeur, vertige, viking, virage, vitesse, wagon`).filter(x=>x!=="éclabousse");
const MOTS=[...new Set([...FACILE,...CORSE,...PARC])],NUM=new Map(MOTS.map((m,i)=>[m,i])),PAQ={1:FACILE,2:[...new Set([...FACILE,...CORSE])],3:[...new Set([...PARC,...PARC,...FACILE.slice(0,120)])]};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// Couleurs du plan : 0 rouges, 1 bleus, 2 passants, 3 bombe
const TAILLE={24:[9,8,6,1],16:[6,5,4,1]};
const reste=(T,t)=>[...T.k].filter((c,i)=>+c===t&&!T.o[i]).length;
const grille=T=>{const [a,b,n,x]=TAILLE[T.c],p=mix(PAQ[T.lv]),vu=new Set(T.vu),l=[...p.filter(m=>!vu.has(NUM.get(m))),...p.filter(m=>vu.has(NUM.get(m)))].slice(0,T.c);
 // En changeant de grille, l'autre équipe commence
 T.pr1=T.nb===1?0:T.pr1==null?Math.floor(Math.random()*2):1-T.pr1;const d=T.pr1;
 T.w=l;T.k=mix([...Array(a).fill(d),...Array(b).fill(1-d),...Array(n).fill(2),...Array(x).fill(3)]).join("");T.o=Array(T.c).fill(0);
 T.vu=[...T.vu,...l.map(m=>NUM.get(m))].slice(-240);T.t=d;T.ph="ind";T.ind=null;T.es=0;T.j=[];T.p={};T.der=null;T.en=null;T.fin=null;T.tr=1};
// ---------- Équipes, quand chacun a son téléphone ----------
const la=(T,i)=>!T.off.includes(i),gens=(T,t)=>T.eq.map((e,i)=>e===t&&la(T,i)?i:-1).filter(i=>i>=0);
// À moins de quatre, une seule équipe contre le plan ennemi
const forme=T=>{const n=T.eq.filter((_,i)=>la(T,i)).length,nb=n<4?1:T.veut;if(nb!==T.nb){T.nb=nb;let k=0;T.eq=T.eq.map((e,i)=>nb===1?0:la(T,i)?k++%2:0)}
 for(const t of[0,1]){const g=gens(T,t);if(!g.includes(T.ma[t]))T.ma[t]=g[0]??-1}};
const pret=T=>(T.nb===1?[0]:[0,1]).every(t=>gens(T,t).length>1);
const entre=T=>{T.eq.push(T.nb===2&&gens(T,1).length<gens(T,0).length?1:0);if(T.ph==="prep")forme(T)};
const part=(T,i)=>{if(!la(T,i))return;T.off.push(i);delete T.p?.[i];if(T.ph==="prep")forme(T)};
const revient=(T,i)=>{T.off=T.off.filter(x=>x!==i);if(T.ph==="prep")forme(T)};
const neuf=o=>{const T={no:0,lv:o.lv,c:o.c,un:o.un?1:0,veut:o.eq,nb:o.eq,vu:o.vu||[],vic:[0,0],eq:[],ma:[-1,-1],off:[],ph:"prep",p:{}};if(T.un)grille(T);else{T.nb=0;T.eq=Array(o.n).fill(0);forme(T)}return T};
// ---------- Indices ----------
const net=s=>s.toLowerCase().replace(/œ/g,"oe").normalize("NFD").replace(/[^a-z0-9]/g,""),rac=s=>net(s).replace(/(es|s|x|e)$/,"");
const refus=(T,m)=>{m=m.trim();if(!m)return"";if(/\s/.test(m))return"Un seul mot : retire les espaces.";const r=rac(m),w=T.w.find((x,i)=>!T.o[i]&&(rac(x)===r||rac(x).length>4&&net(m).includes(rac(x))||r.length>4&&net(x).includes(r)));return w?`Trop proche de « ${w} », qui est encore sur la grille.`:""};
const maitre=(T,s)=>!!T.un||T.ma[T.eq[s]]===s;
const parle=(T,s)=>T.ph==="ind"&&(!!T.un||T.ma[T.t]===s);
const cherche=(T,s)=>T.ph==="dev"&&(!!T.un||T.eq[s]===T.t&&T.ma[T.t]!==s);
const renfort=(T,s)=>!T.un&&T.nb===2&&T.ma[T.eq[s]]!==s&&gens(T,1-T.eq[s]).length<2;
const over=(T,g,why)=>{T.ph="over";T.fin={g,why};T.vic[g]++;T.p={}};
const passe=T=>{T.ind=null;T.es=0;T.p={};T.tr++;T.en=null;
 // Une seule équipe : l'ennemi avance d'un mot à chaque tour
 if(T.nb===1){const l=[...T.k].map((c,i)=>c==="1"&&!T.o[i]?i:-1).filter(i=>i>=0),i=l[Math.floor(Math.random()*l.length)];T.o[i]=1;T.en=i;if(l.length<2)return over(T,1,"tout")}else T.t=1-T.t;T.ph="ind"};
const act=(T,s,a)=>{if(!a||!T.un&&(!(s in T.eq)||!la(T,s)))return false;
 if(T.ph==="over"){if(!a.re)return false;T.no++;if(T.un)grille(T);else{T.ph="prep";for(const t of[0,1]){const g=gens(T,t);T.ma[t]=g.find(i=>i>T.ma[t])??g[0]??-1}forme(T)}return true}
 if(a.ma){const t=T.eq[s];if(T.un||T.ma[t]===s||T.ph!=="prep"&&la(T,T.ma[t]))return false;T.ma[t]=s;delete T.p[s];return true}
 // En cours de partie, on peut aller renforcer une équipe trop petite pour jouer
 if((a.eq===0||a.eq===1)&&T.ph!=="prep"){if(!renfort(T,s)||T.eq[s]===a.eq)return false;T.eq[s]=a.eq;delete T.p[s];return true}
 if(T.ph==="prep"){if(a.go){if(!pret(T))return false;T.no++;grille(T);return true}
  if((a.eq===0||a.eq===1)&&T.nb===2&&T.eq[s]!==a.eq){T.eq[s]=a.eq;forme(T);return true}return false}
 if(a.n){const m=String(a.m||"").trim().slice(0,24);if(!parle(T,s)||!Number.isInteger(a.n)||a.n<1||a.n>9||refus(T,m))return false;T.ind={m,n:a.n};T.es=0;T.p={};T.der=null;T.ph="dev";T.no++;T.j.push({t:T.t,m,n:a.n,r:""});return true}
 if(!cherche(T,s))return false;
 if("p"in a){if(a.p==null)delete T.p[s];else if(T.w[a.p]&&!T.o[a.p])T.p[s]=a.p;else return false;return true}
 if(a.no!==T.no)return false;
 if(a.st){if(!T.es)return false;T.no++;T.der=null;passe(T);return true}
 const i=a.r;if(!Number.isInteger(i)||!T.w[i]||T.o[i])return false;
 const c=+T.k[i];T.no++;T.o[i]=1;T.es++;T.der={i,s,c,t:T.t};T.j.at(-1).r+=c;for(const k in T.p)if(T.p[k]===i)delete T.p[k];
 if(c===3)over(T,1-T.t,"bombe");else if(c<2&&!reste(T,c))over(T,c,"tout");else if(c!==T.t||T.es>T.ind.n)passe(T);return true};
globalThis.ZESPIONS={neuf,act,tour:()=>-1,reste,gens,la,pret,entre,part,revient,refus,maitre,parle,cherche,renfort,MOTS,PAQ};
}
