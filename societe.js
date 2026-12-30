// Cinq jeux de société : À l'échelle (façon Top Ten), Indice unique (façon Just One), Stop ou encore (façon Flip 7),
// Petit Total (façon Skyjo) et La Mine d'or (façon Saboteur). D'abord les contenus et les règles, puis les écrans (ecrans).
(()=>{
const R=Math.random,rnd=n=>Math.floor(R()*n),mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const som=l=>l.reduce((a,b)=>a+b,0),fois=(n,x)=>Array(n).fill(x),suite=n=>[...Array(n).keys()];
// Joueurs présents, quand on peut partir et revenir en cours de partie
const la=(T,i)=>!T.off.includes(i),pres=T=>suite(T.n).filter(i=>la(T,i)),apres=(T,i)=>{for(let k=1;k<=T.n;k++){const j=(i+k)%T.n;if(la(T,j))return j}return i};

// ============================== À L'ÉCHELLE ==============================
// Une ligne par thème : la question | ce que vaut 1 | ce que vaut 10
const THEMES=`Tu trouves un animal dans ta baignoire. Lequel ?|le plus mignon|le plus terrifiant
Que dis-tu en ouvrant un cadeau raté ?|très poli|très vexant
Une excuse pour arriver en retard à l'école.|tout à fait crédible|complètement folle
Un plat à servir à un extraterrestre.|délicieux|immangeable
Un superpouvoir.|totalement inutile|le plus puissant du monde
Que cries-tu en haut des montagnes russes ?|très calme|panique totale
Un métier à faire pendant une journée.|le plus ennuyeux|le plus excitant
Un objet à emporter sur une île déserte.|ne sert à rien|sauve la vie
Un bruit entendu la nuit dans la maison.|rassurant|à faire dresser les cheveux
Une bêtise faite par un enfant de cinq ans.|toute petite|catastrophe nationale
Un parfum de glace.|le meilleur|le plus dégoûtant
Une tenue pour aller à un mariage.|très chic|interdite à l'entrée
Un nom pour ton nouveau chien.|très classique|très ridicule
Une chose à faire dans une file d'attente.|discrète|tout le monde te regarde
Un moyen de transport pour aller en vacances.|le plus lent|le plus rapide
Le cri d'un dinosaure : fais-le.|minuscule|gigantesque
Une façon de dire bonjour : montre-la.|très froide|beaucoup trop chaleureuse
Un méchant de film ou de dessin animé.|presque gentil|le pire de tous
Que trouves-tu au fond de ton sac ?|normal|impossible à expliquer
Un cadeau pour l'anniversaire de mamie.|parfait|à ne surtout pas offrir
Une règle idiote inventée par le directeur du parc.|presque raisonnable|complètement absurde
Un endroit pour faire la sieste.|le plus confortable|le pire possible
Une nouvelle attraction. Laquelle ?|pour les bébés|personne n'ose monter
Un sport à pratiquer en tongs.|facile|très dangereux
Que réponds-tu à « Tu m'aimes ? » ?|pas du tout|à la folie
Une chose à dire à un vampire.|pour l'amadouer|pour le mettre en colère
Un aliment à manger avec les doigts.|très propre|un vrai carnage
Fais semblant de rire.|petit sourire|fou rire
Un record du monde à battre.|facile|impossible
Une invention pour les paresseux.|un peu utile|géniale
Un souvenir à rapporter d'Europa-Park.|tout petit|ne rentre pas dans la voiture
La météo pour un pique-nique.|idéale|apocalypse
Un mensonge à raconter à tes parents.|ils y croient|personne n'y croit
Un animal pour garder la maison.|inutile|personne n'entrera
Une chanson pour réveiller quelqu'un : chante-la.|en douceur|en sursaut
Une chose qui colle.|un petit peu|pour toujours
Une phrase à dire à un arbitre.|il te remercie|carton rouge
Un ingrédient à mettre sur une pizza.|un classique|un crime
Une punition inventée par un professeur.|gentille|cruelle
Un vœu à demander à un génie.|modeste|très gourmand
Un déguisement pour Halloween.|fait sourire|fait hurler
Fais un pas de danse.|très timide|star de la piste
Un endroit où perdre son téléphone.|on le retrouve vite|perdu pour toujours
Une chose à crier dans une bibliothèque.|on te pardonne|tu es banni à vie
Un insecte.|adorable|cauchemar
Que fais-tu si tu deviens invisible ?|très sage|gros scandale
Un objet lourd.|une plume|impossible à soulever
Une odeur.|merveilleuse|insupportable
Un personnage célèbre à inviter à dîner.|soirée tranquille|soirée inoubliable
Une façon de descendre un escalier.|prudente|très risquée
Que dit le GPS quand tu te trompes de route ?|très patient|hors de lui
Une chose que l'on fait avec un ballon.|calme|la vitre est cassée
Un compliment à faire à un inconnu.|discret|très gênant
Un pouvoir pour une baguette magique.|petit tour|change le monde
Une façon de manger des spaghettis : mime-la.|élégante|dégoûtante
Un titre de film d'horreur.|même pas peur|je dors avec la lumière
Une chose que l'on collectionne.|banale|très bizarre
Une bonne raison de ne pas ranger sa chambre.|presque valable|totalement inventée
Le contenu d'une valise pour une semaine.|juste l'essentiel|beaucoup trop
Un cri d'animal : fais-le.|le plus discret|le plus bruyant`.split("\n").map(x=>x.split("|"));
const DIX={THEMES,
 neuf(o){const T={n:o.n,len:o.len||5,un:o.un?1:0,off:[],r:0,vies:0,cap:rnd(o.n),vu:o.vu||[],ph:"th",no:0};T.vies=T.max=Math.min(8,Math.max(3,o.n));DIX.manche(T);return T},
 theme(T){let l=suite(THEMES.length).filter(i=>!T.vu.includes(i));if(!l.length){T.vu=T.vu.slice(-10);l=suite(THEMES.length).filter(i=>!T.vu.includes(i))}T.t=l[rnd(l.length)];T.vu=[...T.vu,T.t].slice(-50)},
 manche(T){T.r++;T.cap=apres(T,T.cap);T.ph="th";T.nb=fois(T.n,0);T.vus=[];T.ord=[];T.err=null;DIX.theme(T)},
 // Ceux qui ont un nombre
 qui:T=>pres(T).filter(i=>T.nb[i]),
 pioche:T=>mix(suite(10).map(i=>i+1).filter(x=>!T.nb.includes(x)))[0]||0,
 tour:T=>T.un&&T.ph==="nb"?DIX.qui(T).find(i=>!T.vus.includes(i))??-1:-1,
 mene:(T,s)=>!!T.un||s===T.cap,
 act(T,s,a){if(!T.un&&!la(T,s))return false;
  if(T.ph==="th"&&DIX.mene(T,s)){if(a.th)DIX.theme(T);else if(a.go){for(const i of pres(T))if(i!==T.cap)T.nb[i]=DIX.pioche(T);T.ph=T.un?"nb":"ord"}else return false;return true}
  if(T.ph==="nb"&&a.vu&&s===DIX.tour(T)){T.vus.push(s);if(DIX.tour(T)<0)T.ph="ord";return true}
  if(T.ph==="ord"&&DIX.mene(T,s)){if(Number.isInteger(a.o)){if(!DIX.qui(T).includes(a.o))return false;T.ord=T.ord.includes(a.o)?T.ord.filter(x=>x!==a.o):[...T.ord,a.o];return true}
   if(a.ok&&T.ord.length===DIX.qui(T).length){T.err=T.ord.filter((x,i)=>i&&T.nb[x]<T.nb[T.ord[i-1]]);T.vies=Math.max(0,T.vies-T.err.length);T.ph="res";return true}return false}
  if(T.ph==="res"&&a.go===T.r){if(!T.vies||T.r>=T.len)T.ph="over";else DIX.manche(T);return true}return false},
 entre(T){T.n++;T.nb.push(0);if(T.ph==="ord")T.nb[T.n-1]=DIX.pioche(T)},
 revient(T,i){T.off=T.off.filter(x=>x!==i);if(T.ph==="ord"&&i!==T.cap&&!T.nb[i])T.nb[i]=DIX.pioche(T)},
 part(T,i){if(!la(T,i))return;T.off.push(i);if(T.ph==="res"||T.ph==="over")return;T.nb[i]=0;T.ord=T.ord.filter(x=>x!==i);if(i===T.cap){T.cap=apres(T,i);T.nb[T.cap]=0;T.ord=T.ord.filter(x=>x!==T.cap)}}};

// ============================== INDICE UNIQUE ==============================
const net=s=>String(s).toLowerCase().replace(/œ/g,"oe").normalize("NFD").replace(/[^a-z0-9]/g,""),rac=s=>net(s).replace(/(es|s|x|e)$/,"");
const pareils=(a,b)=>rac(a)===rac(b);
const UNI={pareils,
 neuf(o){const T={n:o.n,len:o.len||7,len0:o.len||7,lv:o.lv||1,un:o.un?1:0,off:[],r:0,pts:0,dev:rnd(o.n),vu:o.vu||[],no:0};UNI.manche(T);return T},
 manche(T){T.r++;T.dev=apres(T,T.dev);T.ph="ec";T.ind={};T.ann=[];T.rep=null;T.bon=null;UNI.mot(T)},
 mot(T){const p=globalThis.ZESPIONS.PAQ[T.lv];let l=p.filter(m=>!T.vu.includes(m));if(!l.length){T.vu=[];l=p}T.m=l[rnd(l.length)];T.vu=[...T.vu,T.m].slice(-120);T.ind={}},
 ecr:T=>pres(T).filter(i=>i!==T.dev),
 // À trois, chacun des deux donneurs écrit deux indices
 nbI:T=>UNI.ecr(T).length<3?2:1,
 liste:T=>Object.entries(T.ind).flatMap(([s,l])=>l.map((m,k)=>({s:+s,m,k:s+"."+k}))),
 refus(T,m){m=String(m||"").trim();if(!m)return"";if(/\s/.test(m))return"Un seul mot : retire les espaces.";if(!net(m))return"Écris un mot.";const a=rac(m),b=rac(T.m);return a===b||b.length>3&&net(m).includes(b)||a.length>3&&net(T.m).includes(a)?`Trop proche de « ${T.m} ».`:""},
 trie(T){const l=UNI.liste(T);T.ann=l.filter(x=>l.some(y=>y!==x&&pareils(x.m,y.m))).map(x=>x.k);T.ph="tri"},
 pleins:T=>UNI.ecr(T).every(i=>T.ind[i]),
 tour(T){if(!T.un)return-1;const e=UNI.ecr(T);return T.ph==="ec"?e.find(i=>!T.ind[i])??-1:T.ph==="tri"?e.at(-1):T.ph==="dev"?T.dev:-1},
 act(T,s,a){if(!T.un&&!la(T,s))return false;const ec=s!==T.dev;
  if(T.ph==="ec"){if(!ec)return false;if(a.mot){if(Object.keys(T.ind).length)return false;UNI.mot(T);return true}
   if(a.fin){if(!Object.keys(T.ind).length)return false;UNI.trie(T);return true}
   if(!Array.isArray(a.i)||T.ind[s])return false;const l=a.i.map(x=>String(x).trim().slice(0,24)).filter(Boolean).slice(0,UNI.nbI(T));if(!l.length||l.some(x=>UNI.refus(T,x))||l[1]&&pareils(l[0],l[1]))return false;T.ind[s]=l;if(UNI.pleins(T))UNI.trie(T);return true}
  if(T.ph==="tri"&&(ec||T.un)){if(a.x){if(!UNI.liste(T).some(y=>y.k===a.x))return false;T.ann=T.ann.includes(a.x)?T.ann.filter(k=>k!==a.x):[...T.ann,a.x];return true}if(a.ok){T.ph="dev";return true}return false}
  if(T.ph==="dev"&&!ec){if(a.pas){T.rep="";T.bon=0;T.ph="res";return true}const m=String(a.r||"").trim().slice(0,40);if(!net(m))return false;T.rep=m;T.bon=+pareils(m,T.m);T.ph="res";return true}
  if(T.ph==="res"){if("bon"in a){if(!T.rep||!ec&&!T.un)return false;T.bon=a.bon?1:0;return true}
   if(a.go===T.r){if(T.bon)T.pts++;else if(T.rep){if(T.r<T.len)T.len--;else T.pts=Math.max(0,T.pts-1)}if(T.r>=T.len)T.ph="over";else UNI.manche(T);return true}}return false},
 entre(T){T.n++},revient(T,i){T.off=T.off.filter(x=>x!==i)},
 part(T,i){if(!la(T,i))return;T.off.push(i);if(T.ph==="res"||T.ph==="over")return;if(i===T.dev){T.r--;UNI.manche(T);return}if(T.ph==="ec"){delete T.ind[i];if(UNI.ecr(T).length&&UNI.pleins(T))UNI.trie(T)}}};

// ============================== STOP OU ENCORE ==============================
// 94 cartes : une fois 0 et 1, deux fois 2… douze fois 12 ; six bonus ; trois fois chaque carte action
const PAQF=[0,...suite(13).flatMap(i=>fois(i,i)),"+2","+4","+6","+8","+10","x2",...fois(3,"gel"),...fois(3,"trois"),...fois(3,"chance")];
const FLP={PAQF,
 neuf(o){const T={n:o.n,but:o.but||200,sc:fois(o.n,0),r:0,no:0,prem:rnd(o.n),p:mix(PAQF),def:[],ph:"jeu"};FLP.manche(T);return T},
 manche(T){if(T.j)for(const j of T.j)T.def.push(...j.n,...j.m,...fois(j.c,"chance"),...(j.x!=null?[j.x]:[]));T.r++;T.prem=(T.prem+1)%T.n;T.base=T.prem;T.j=suite(T.n).map(()=>({n:[],m:[],c:0,e:0}));T.file=[];T.tr=null;T.der=null;T.sept=-1;T.ph="jeu"},
 pts:j=>som(j.n)*(j.m.includes("x2")?2:1)+som(j.m.filter(x=>x!=="x2").map(Number)),
 actifs:T=>suite(T.n).filter(i=>!T.j[i].e),
 cibles:(T,f)=>FLP.actifs(T).filter(i=>f.k!=="chance"||i!==f.s&&!T.j[i].c),
 tour:T=>T.ph==="cible"?T.file[0].s:T.ph==="jeu"?T.tr?T.tr.s:T.base:-1,
 tire(T){if(!T.p.length){T.p=mix(T.def);T.def=[]}return T.p.pop()},
 prend(T,s){const j=T.j[s],c=FLP.tire(T),D=T.der={s,c};if(c===undefined){j.e=1;T.tr=null;return}
  if(typeof c==="number"){if(!j.n.includes(c))j.n.push(c);else if(j.c){j.c=0;T.def.push(c,"chance");D.sauf=1}else{j.e=2;j.x=c;D.perd=1}}
  else if(c[0]==="+"||c==="x2")j.m.push(c);else if(c==="chance"&&!j.c)j.c=1;else(T.tr?T.tr.pd:T.file).push({k:c,s});
  if(T.tr){const t=T.tr;if(j.e){T.def.push(...t.pd.map(x=>x.k));T.tr=null}else if(!--t.n){T.file.unshift(...t.pd);T.tr=null}}},
 vise(T,t){const f=T.file.shift(),j=T.j[t];T.vis={k:f.k,s:f.s,t,no:T.no};if(f.k==="gel"){j.e=3;T.def.push("gel")}else if(f.k==="chance")j.c=1;else{T.def.push("trois");T.tr={s:t,n:3,pd:[]}}},
 regle(T){const w=T.j.findIndex(j=>j.n.length>6);if(w>=0){T.sept=w;return FLP.fin(T)}
  while(!T.tr&&T.file.length){const c=FLP.cibles(T,T.file[0]);if(!c.length)T.def.push(T.file.shift().k);else if(c.length<2)FLP.vise(T,c[0]);else{T.ph="cible";return}}
  T.ph="jeu";if(T.tr)return;if(!FLP.actifs(T).length)return FLP.fin(T);do T.base=(T.base+1)%T.n;while(T.j[T.base].e)},
 fin(T){if(T.tr){T.def.push(...T.tr.pd.map(x=>x.k));T.tr=null}T.def.push(...T.file.map(x=>x.k));T.file=[];T.gain=T.j.map((j,i)=>j.e===2?0:FLP.pts(j)+(i===T.sept?15:0));T.gain.forEach((g,i)=>T.sc[i]+=g);T.ph="fin"},
 act(T,s,a){if(T.ph==="fin"){if(a.go!==T.r)return false;const m=Math.max(...T.sc);if(m>=T.but&&T.sc.filter(x=>x===m).length===1)T.ph="over";else FLP.manche(T);T.no++;return true}
  if(s!==FLP.tour(T)||a.no!==T.no)return false;
  if(T.ph==="cible"){if(!FLP.cibles(T,T.file[0]).includes(a.t))return false;T.no++;FLP.vise(T,a.t);FLP.regle(T);return true}
  if(a.h){T.no++;FLP.prend(T,s);FLP.regle(T);return true}
  if(a.st){const j=T.j[s];if(T.tr||!j.n.length&&!j.m.length&&!j.c)return false;T.no++;j.e=1;T.der={s,st:1};FLP.regle(T);return true}return false},
 // Chances de perdre à la prochaine carte, d'après toutes les cartes déjà vues
 risque(T,s){const p=T.p.length?T.p:T.def;return p.length?p.filter(c=>T.j[s].n.includes(c)).length/p.length:0},
 bot(T,s){const no=T.no,j=T.j[s];if(T.ph==="cible"){const f=T.file[0],c=FLP.cibles(T,f),au=c.filter(i=>i!==s),fo=i=>T.sc[i]+FLP.pts(T.j[i]);if(!au.length)return{t:c[0],no};
   const t=f.k==="chance"?au.sort((a,b)=>fo(a)-fo(b))[0]:f.k==="gel"?au.sort((a,b)=>fo(b)-fo(a))[0]:!j.e&&j.n.length<2&&c.includes(s)?s:au.sort((a,b)=>FLP.risque(T,b)-FLP.risque(T,a))[0];return{t,no}}
  const p=FLP.risque(T,s),x=FLP.pts(j);if(T.tr||j.c||!j.n.length&&!j.m.length)return{h:1,no};
  if(T.sc[s]+x>=T.but&&T.sc.every((y,i)=>i===s||y+(T.j[i].e===2?0:FLP.pts(T.j[i]))<T.sc[s]+x)&&p>0)return{st:1,no};
  const g=j.m.includes("x2")?13:7.5;return p*x>(1-p)*(g+(j.n.length===6?15+x*.2:0))?{st:1,no}:{h:1,no}}};

// ============================== PETIT TOTAL ==============================
// 150 cartes ; chacun a 3 lignes de 4 : la colonne c contient les cartes c, c+4 et c+8. o : 0 cachée, 1 visible, 2 retirée
const PAQS=[...fois(5,-2),...fois(15,0),...[-1,1,2,3,4,5,6,7,8,9,10,11,12].flatMap(v=>fois(10,v))];
const SKY={PAQS,
 neuf(o){const T={n:o.n,but:o.but??100,sc:fois(o.n,0),r:0,no:0};SKY.donne(T);return T},
 donne(T){const p=mix(PAQS);T.r++;T.c=suite(T.n).map(()=>p.splice(0,12));T.o=T.c.map(()=>{const o=fois(12,0);for(const i of mix(suite(12)).slice(0,2))o[i]=1;return o});T.def=[p.pop()];T.p=p;
  const s=T.c.map((_,i)=>SKY.vis(T,i));T.tour=T.fer>=0?T.fer:s.indexOf(Math.max(...s));T.fer=-1;T.m=null;T.src="";T.der=null;T.col=null;T.gain=null;T.ph="tour"},
 vis:(T,s)=>som(T.c[s].filter((_,i)=>T.o[s][i]===1)),
 tour:T=>["tour","pose"].includes(T.ph)?T.tour:-1,
 // Trois cartes identiques et visibles dans une colonne : elles partent
 colonnes(T,s){const c=T.c[s],o=T.o[s];for(let k=0;k<4;k++){const l=[k,k+4,k+8];if(l.every(i=>o[i]===1&&c[i]===c[k])){for(const i of l){o[i]=2;T.def.push(c[i])}T.col={s,v:c[k],no:T.no}}}},
 act(T,s,a){if(T.ph==="fin"){if(a.go!==T.r)return false;T.no++;if(T.sc.some(x=>x>=T.but)||!T.but)T.ph="over";else SKY.donne(T);return true}
  if(s!==SKY.tour(T)||a.no!==T.no)return false;const c=T.c[s],o=T.o[s];
  if(T.ph==="tour"){if(a.d){T.m=T.def.pop();T.src="def"}else if(a.p){if(!T.p.length){const h=T.def.pop();T.p=mix(T.def);T.def=[h]}T.m=T.p.pop();T.src="pio"}else return false;T.no++;T.ph="pose";return true}
  if(a.an){if(T.src!=="def")return false;T.no++;T.def.push(T.m);T.m=null;T.ph="tour";return true}
  if(Number.isInteger(a.x)){if(!(o[a.x]<2))return false;T.no++;T.def.push(c[a.x]);T.der={s,i:a.x,v:T.m,a:c[a.x],src:T.src};c[a.x]=T.m;o[a.x]=1}
  else if(Number.isInteger(a.r)){if(T.src!=="pio"||o[a.r]!==0)return false;T.no++;T.def.push(T.m);o[a.r]=1;T.der={s,i:a.r,v:c[a.r],j:T.m}}else return false;
  T.m=null;T.ph="tour";SKY.colonnes(T,s);if(T.fer<0&&!o.includes(0))T.fer=s;T.tour=(s+1)%T.n;if(T.tour===T.fer)SKY.fin(T);return true},
 fin(T){T.col=null;T.o.forEach((o,s)=>{o.forEach((x,i)=>{if(!x)o[i]=1});SKY.colonnes(T,s)});T.col=null;const g=T.c.map((_,s)=>SKY.vis(T,s)),f=T.fer;T.dbl=g[f]>0&&g.some((x,i)=>i!==f&&x<=g[f])?1:0;if(T.dbl)g[f]*=2;T.gain=g;g.forEach((x,i)=>T.sc[i]+=x);T.ph="fin"},
 // Estimation d'une main : une carte cachée vaut 5 en moyenne ; une paire dans une colonne vaut un peu moins que ses points
 est(c,o){let t=0;for(let k=0;k<4;k++){const l=[k,k+4,k+8].filter(i=>o[i]<2);if(!l.length)continue;const v=l.map(i=>o[i]?c[i]:5.07);if(l.every(i=>o[i])&&v[0]===v[1]&&v[1]===v[2])continue;t+=som(v);const w=l.filter(i=>o[i]).map(i=>c[i]);if(w.length>1&&w.some((x,i)=>x>0&&w.indexOf(x)!==i))t-=1.5+Math.max(...w.filter((x,i)=>w.indexOf(x)!==i))*.25}return t},
 choix(T,s,v,src){const c=T.c[s],o=T.o[s],au=Math.min(...T.c.map((_,i)=>i===s?1e9:SKY.est(T.c[i],T.o[i]))),l=[];
  const note=(c2,o2)=>{const e=SKY.est(c2,o2);return e+(T.fer<0&&!o2.includes(0)&&e>au-3?12+Math.max(0,e)*.5:0)};
  for(let i=0;i<12;i++){if(o[i]>1)continue;const c2=[...c],o2=[...o];c2[i]=v;o2[i]=1;l.push([note(c2,o2)-(o[i]?0:.4),{x:i}]);
   if(src==="pio"&&!o[i]){const o3=[...o];o3[i]=1;const c3=[...c];c3[i]=5.07;l.push([note(c3,o3)-.6,{r:i}])}}
  return l.sort((a,b)=>a[0]-b[0])[0]},
 bot(T,s){const no=T.no;if(T.ph==="pose")return{...SKY.choix(T,s,T.m,T.src)[1],no};
  const d=SKY.choix(T,s,T.def.at(-1),"def")[0];let e=0;for(let v=-2;v<13;v++)e+=SKY.choix(T,s,v,"pio")[0]*(v===-2?5:v===0?15:10)/150;return d<=e?{d:1,no}:{p:1,no}}};

// ============================== LA MINE D'OR ==============================
// Mine de 9 cases sur 7. Un tunnel : haut 1, droite 2, bas 4, gauche 8, plus 16 si c'est une impasse
const LG=9,HT=7,DEP=27,BUTS=[17,35,53],CROIX=15,OUT=["la pioche","la lanterne","le wagonnet"],OI=["⛏️","🔦","🛒"];
const PAQM=[...[[10,3],[5,4],[11,5],[7,5],[15,5],[6,4],[12,5],[31,1],[26,1],[21,1],[27,1],[23,1],[22,1],[28,1],[24,1],[17,1]].flatMap(([m,n])=>fois(n,"p"+m)),...[0,1,2].flatMap(k=>[...fois(3,"b"+k),...fois(2,"r"+k)]),"r01","r02","r12",...fois(3,"x"),...fois(6,"m")];
const ROLES={3:[1,3],4:[1,4],5:[2,4],6:[2,5],7:[3,5],8:[3,6],9:[3,7],10:[4,7]},PEP=[...fois(16,1),...fois(8,2),...fois(4,3)];
const vers=(i,d)=>d===0?i-LG:d===1?(i%LG<LG-1?i+1:-1):d===2?i+LG:i%LG?i-1:-1,vois=(i,d)=>{const j=vers(i,d);return j>=0&&j<LG*HT?j:-1};
const tourne=m=>m&16|(m&1)<<2|(m&2)<<2|(m&4)>>2|(m&8)>>2,ouv=(m,d)=>m>>d&1;
const MINE={LG,HT,DEP,BUTS,OUT,OI,PAQM,tourne,
 neuf(o){const T={n:o.n,man:o.man||3,sc:fois(o.n,0),r:0,no:0,id:rnd(1e9),prem:rnd(o.n)};MINE.donne(T);return T},
 donne(T){const n=T.n,[s,c]=ROLES[n],k=n<6?6:n<8?5:4,p=mix(PAQM);T.r++;T.prem=(T.prem+1)%n;T.tour=T.prem;T.ro=mix([...fois(s,1),...fois(c,0)]).slice(0,n);T.h=suite(n).map(()=>p.splice(0,k));T.p=p;T.b=fois(LG*HT,0);T.b[DEP]=CROIX;for(const g of BUTS)T.b[g]=CROIX;T.or=rnd(3);T.gv=[0,0,0];T.ou=suite(n).map(()=>[0,0,0]);T.vu=suite(n).map(()=>[]);T.su=fois(n,0);T.der=null;T.j=[];T.gain=null;T.ph="jeu"},
 tour:T=>T.ph==="jeu"||T.ph==="vu"?T.tour:-1,
 cache:(T,i)=>{const g=BUTS.indexOf(i);return g>=0&&!T.gv[g]},
 // Cases reliées à l'entrée par un tunnel ouvert
 relie(T,b=T.b){const vu=new Set([DEP]),f=[DEP];while(f.length){const i=f.pop();if(b[i]&16||MINE.cache(T,i))continue;for(let d=0;d<4;d++){const j=vois(i,d);if(j>=0&&!vu.has(j)&&ouv(b[i],d)&&b[j]&&ouv(b[j],d+2&3)){vu.add(j);f.push(j)}}}return vu},
 pose(T,m,i,R1=MINE.relie(T)){if(T.b[i])return false;let lie=false;for(let d=0;d<4;d++){const j=vois(i,d);if(j<0||!T.b[j]||MINE.cache(T,j))continue;const a=ouv(m,d),z=ouv(T.b[j],d+2&3);if(a!==z)return false;if(a&&R1.has(j)&&!(T.b[j]&16))lie=true}return lie},
 coups(T,m){const r=MINE.relie(T);return suite(LG*HT).filter(i=>MINE.pose(T,m,i,r))},
 // Nombre de cartes à poser, au mieux, pour atteindre chaque trésor
 dist(T,b=T.b){const D=fois(LG*HT,99);D[DEP]=0;let f=[DEP];while(f.length){f.sort((x,y)=>D[y]-D[x]);const i=f.pop();if(b[i]&16||MINE.cache(T,i))continue;for(let d=0;d<4;d++){const j=vois(i,d);if(j<0||b[i]&&!ouv(b[i],d)||b[j]&&!ouv(b[j],d+2&3))continue;const c=D[i]+(b[j]?0:1);if(c<D[j]){D[j]=c;f.push(j)}}}return BUTS.map(g=>D[g])},
 casse:(T,s)=>T.ou[s].some(Boolean),
 suivant(T){for(let k=1;k<=T.n;k++){const j=(T.tour+k)%T.n;if(T.h[j].length){T.tour=j;T.ph="jeu";return}}MINE.fin(T,-1)},
 fin(T,s){T.ph="fin";T.gain=fois(T.n,0);T.or2=s>=0?1:0;T.p=[];if(s>=0){const l=mix(PEP).slice(0,T.n).sort((a,b)=>b-a),q=suite(T.n).map(k=>(s-k+T.n)%T.n).filter(i=>!T.ro[i]);if(q.length)l.forEach((v,k)=>T.gain[q[k%q.length]]+=v)}
  else{const q=suite(T.n).filter(i=>T.ro[i]),v=q.length<2?4:q.length<4?3:2;for(const i of q)T.gain[i]=v}T.gain.forEach((g,i)=>T.sc[i]+=g)},
 // Une carte action : cible possible ?
 cible(c,o){return c[0]==="b"?o[+c[1]]?[]:[+c[1]]:c[0]==="r"?[...c.slice(1)].map(Number).filter(k=>o[k]):[]},
 act(T,s,a){if(T.ph==="fin"){if(a.go!==T.r)return false;T.no++;if(T.r>=T.man)T.ph="over";else MINE.donne(T);return true}
  if(s!==MINE.tour(T)||a.no!==T.no)return false;if(T.ph==="vu"){if(!a.ok)return false;T.no++;MINE.suivant(T);return true}
  const h=T.h[s],c=h[a.k];if(!c)return false;const D={s,k:c[0]},S=T.su;let arr=false,voir=false;
  if(a.def)D.k="d";
  else if(c[0]==="p"){const m=a.t?tourne(+c.slice(1)):+c.slice(1);if(MINE.casse(T,s)||!MINE.pose(T,m,a.i))return false;const av=Math.min(...MINE.dist(T));T.b[a.i]=m;D.i=a.i;const x=Math.min(...MINE.dist(T))-av;S[s]+=x>0?2.5:m&16?1.5:x<0?-1:.3;
   // Un trésor relié se retourne
   const r=MINE.relie(T);BUTS.forEach((g,q)=>{if(!T.gv[q]&&r.has(g)){T.gv[q]=1;D.g=[...(D.g||[]),q];if(q===T.or)arr=true}});
   if(!arr&&D.g){const r2=MINE.relie(T);BUTS.forEach((g,q)=>{if(!T.gv[q]&&r2.has(g)){T.gv[q]=1;D.g.push(q);if(q===T.or)arr=true}})}}
  else if(c==="x"){if(!T.b[a.i]||a.i===DEP||BUTS.includes(a.i))return false;const av=Math.min(...MINE.dist(T));T.b[a.i]=0;D.i=a.i;const x=Math.min(...MINE.dist(T))-av;S[s]+=x>0?2.5:x<0?-1.5:.5}
  else if(c==="m"){if(![0,1,2].includes(a.g)||T.gv[a.g])return false;D.g2=a.g;if(!T.vu[s].includes(a.g))T.vu[s].push(a.g);voir=true}
  else{const t=a.p,o=T.ou[t];if(!o||c[0]==="b"&&t===s)return false;const l=MINE.cible(c,o),q=l.includes(a.o)?a.o:l[0];if(q==null)return false;o[q]=c[0]==="b"?1:0;D.t=t;D.o=q;S[s]+=c[0]==="b"?(S[t]>=2?-.7:1.2):t===s?0:S[t]>=2?.8:-.5}
  T.no++;h.splice(a.k,1);if(T.p.length)h.push(T.p.pop());T.der=D;T.j=[...T.j,D].slice(-T.n*2);
  if(arr)MINE.fin(T,s);else if(voir)T.ph="vu";else MINE.suivant(T);return true},
 // L'ordinateur : il ne connaît que son rôle, ses cartes, les plans qu'il a regardés et ce que tout le monde a vu
 bot(T,s){const no=T.no;if(T.ph==="vu")return{ok:1,no};const h=T.h[s],sab=T.ro[s],S=T.su,sai=T.vu[s].includes(T.or)?T.or:-1,pos=[0,1,2].filter(q=>!T.gv[q]&&(sai>=0?q===sai:!T.vu[s].includes(q)));
  const val=b=>{const d=MINE.dist(T,b);return Math.min(...pos.map(q=>d[q]))+som(pos.map(q=>d[q]))*.04},ici=val(T.b),O=[],au=suite(T.n).filter(i=>i!==s),pres=Math.min(...MINE.dist(T)),tard=T.p.length<T.n*2||pres<4;
  h.forEach((c,k)=>{const add=(v,a)=>O.push([v+R()*.3,{k,no,...a}]);
   if(c[0]==="p"){const m=+c.slice(1);let u=0;if(!MINE.casse(T,s))for(const t of m===tourne(m)?[0]:[0,1]){const m2=t?tourne(m):m;for(const i of MINE.coups(T,m2)){const b=[...T.b];b[i]=m2;const g=ici-val(b);u=Math.max(u,g);add(sab?(tard?-g*3:g>0?.4:-g)+(m&16&&tard?1:0):g>0?3+g*3:g<0?-4:m&16?-3:.6,{i,t})}}
    add(sab?m&16?-1:.7:m&16?1.2:.1-u*2,{def:1})}
   else if(c==="m")add(!T.vu[s].length||!sab&&sai<0?5:-1,pos.length&&(sai<0)?{g:pos[rnd(pos.length)]}:{def:1});
   else if(c==="x"){for(let i=0;i<LG*HT;i++)if(T.b[i]&&i!==DEP&&!BUTS.includes(i)){const b=[...T.b];b[i]=0;const g=ici-val(b);add(sab?tard?-g*3:-1:g>0?3+g*2:-5,{i})}add(sab?-1:.3,{def:1})}
   else if(c[0]==="b"){for(const p of au)if(MINE.cible(c,T.ou[p]).length&&!MINE.casse(T,p))add(sab?(tard?3.5:1)-S[p]*.4:S[p]>=2?2.5+S[p]*.4:-3,{p});add(sab?-1:.2,{def:1})}
   else{for(const p of[s,...au]){const l=MINE.cible(c,T.ou[p]);if(l.length)add(p===s?6:sab?-1:S[p]<1?2-S[p]*.4:-2,{p,o:l[0]})}add(MINE.casse(T,s)?0:-.2,{def:1})}});
  return O.sort((a,b)=>b[0]-a[0])[0][1]}};

const E={dix:DIX,uni:UNI,flp:FLP,sky:SKY,mine:MINE};
const NOMS={dix:"À l'échelle",uni:"Indice unique",flp:"Stop ou encore",sky:"Petit Total",mine:"La Mine d'or"};
const JEUX=(tel,WEB)=>{const deux=`<li><b>Un seul téléphone :</b> il passe de main en main, et l'écran se cache quand il faut.</li>${WEB?`<li><b>Chacun le sien :</b> partage le code ou le QR code. Il faut du réseau, et le téléphone qui a créé la table doit rester ouvert. On peut arriver en cours de partie.</li>`:""}`;return[
{id:"dix",cat:"mots",n:NOMS.dix,d:"Un nombre secret, une réponse à la bonne hauteur.",w:"3 à 10 joueurs, façon Top Ten",r:`<ul><li>Vous jouez <b>tous ensemble</b>. À chaque manche, un capitaine lit un thème, avec ce que valent 1 et 10.</li><li>Les autres reçoivent chacun un <b>nombre secret</b> de 1 à 10, tous différents.</li><li>Chacun répond à voix haute, à la hauteur de son nombre : une réponse très sage pour un 1, extrême pour un 10. On ne dit jamais son nombre.</li><li>Le capitaine remet tout le monde dans l'ordre, du plus petit au plus grand.</li><li>Chaque joueur mal placé coûte <b>un cœur</b>. S'il en reste à la fin, vous avez gagné.</li>${deux}</ul>`},
{id:"uni",cat:"mots",n:NOMS.uni,d:"Donne un indice auquel personne d'autre ne pensera.",w:"3 à 8 joueurs, façon Just One",r:`<ul><li>Vous jouez <b>tous ensemble</b>. Un joueur devine, les autres voient le mot.</li><li>Chacun écrit <b>un seul mot</b> comme indice, en secret. À trois joueurs, chacun en écrit deux.</li><li>Les indices <b>identiques s'annulent</b> avant que le devineur les voie. Les mots de la même famille comptent aussi : touchez un indice pour l'annuler ou le garder.</li><li>Le devineur a <b>une seule réponse</b>. Trouvé : 1 point. Raté : une manche de moins à jouer. Passer ne coûte rien de plus.</li><li><b>Interdits :</b> le mot, sa famille, sa traduction.</li>${deux}</ul>`},
{id:"flp",cat:"cartes",n:NOMS.flp,d:"Encore une carte ? Pas deux fois la même !",w:"1 à 8 joueurs, façon Flip 7",r:`<ul><li>À ton tour, retourne une carte ou arrête-toi. Tes nombres s'additionnent.</li><li><b>Deux fois le même nombre :</b> tu perds tout pour cette manche. Il y a douze 12, onze 11… mais un seul 1 et un seul 0.</li><li><b>Sept nombres différents :</b> 15 points de plus, et la manche s'arrête pour tout le monde.</li><li><b>Bonus :</b> +2 à +10, et ×2 qui double tes nombres.</li><li><b>❄️ Gel :</b> choisis un joueur, il s'arrête tout de suite et garde ses points.</li><li><b>🎴 Trois cartes :</b> choisis un joueur, il doit en retourner trois.</li><li><b>🍀 Seconde chance :</b> elle te sauve d'un doublon, une fois.</li><li>La partie finit quand quelqu'un atteint l'objectif en fin de manche. Le plus haut total gagne.</li>${tel}</ul>`},
{id:"sky",cat:"cartes",n:NOMS.sky,d:"Échange tes cartes pour garder le plus petit total.",w:"1 à 8 joueurs, façon Skyjo",r:`<ul><li>Chacun a douze cartes, de −2 à 12. Deux sont visibles au départ, tirées au hasard. Le but : <b>le moins de points possible</b>.</li><li>À ton tour, prends la carte de la <b>défausse</b> et échange-la avec une des tiennes, ou pioche.</li><li><b>Carte piochée :</b> échange-la avec une des tiennes, ou jette-la et retourne une de tes cartes cachées.</li><li><b>Trois cartes identiques</b> dans une colonne : elles partent toutes les trois.</li><li>Dès qu'un joueur a tout retourné, les autres jouent encore une fois, puis on compte.</li><li>Attention : si celui qui a fini le premier n'a pas le plus petit total, <b>ses points sont doublés</b>.</li><li>On s'arrête quand quelqu'un arrive à la limite. Le plus petit total gagne.</li>${tel}</ul>`},
{id:"mine",cat:"cartes",n:NOMS.mine,d:"Creuse vers l'or, mais qui sabote le tunnel ?",w:"1 à 10 joueurs, façon Saboteur",r:`<ul><li>Chacun reçoit un rôle secret : <b>chercheur d'or</b> ou <b>saboteur</b>. Un trésor se cache sous une des trois cases de droite.</li><li>À ton tour, joue une carte ou jettes-en une, puis tu en pioches une autre.</li><li><b>Tunnel :</b> il doit être relié à l'entrée, et tous les chemins doivent se raccorder. On peut le tourner. Une impasse bloque le passage.</li><li><b>Outil cassé :</b> le joueur visé ne peut plus creuser tant que l'outil n'est pas réparé.</li><li><b>Éboulis :</b> retire un tunnel. <b>Plan :</b> regarde en secret une des trois cases.</li><li><b>Trésor atteint :</b> les chercheurs se partagent l'or, et celui qui arrive au bout est le mieux servi. <b>Plus de cartes :</b> les saboteurs gagnent.</li><li>À trois ou quatre joueurs, il n'y a peut-être aucun saboteur. Les rôles changent à chaque manche, et le plus riche gagne.</li><li>Ici, la mine s'arrête à 9 cases sur 7.</li>${tel}</ul>`}]};
const BOTS=["Zig","Zag","Zou","Zim","Zap","Zep","Zoum","Zest","Zébu"].map(x=>"Robot "+x);

const CSS=`
body[data-g=dix]{--bg:#d9480f;--ink:#fff;--soft:#b23808;--on:#fff;--onink:#8a2b05}.g-dix{background:#c8400b}
body[data-g=uni]{--bg:#0b7285;--ink:#fff;--soft:#095c6b;--on:#ffc629;--onink:#2f1440}.g-uni{background:#0b7285}
body[data-g=flp]{--bg:#1c1740;--ink:#fff;--soft:#332b66;--on:#ffc629;--onink:#2f1440}.g-flp{background:#1c1740}
body[data-g=sky]{--bg:#c4e3f7;--ink:#2f1440;--soft:#a6cfea;--on:#2f1440;--onink:#fff}.game.g-sky{background:#c4e3f7;color:#2f1440}
body[data-g=mine]{--bg:#3f2a1a;--ink:#fff;--soft:#5a3f2a;--on:#ffc629;--onink:#2f1440}.g-mine{background:#3f2a1a}
.sth{background:#fff;color:#2f1440;border-radius:20px;padding:16px;display:grid;gap:10px;text-align:center}.sth .big{font-size:25px}.sth div{display:grid;grid-template-columns:1fr 1fr;gap:8px;line-height:1.25;font-weight:600;font-size:15.5px}.sth div span{border-radius:12px;padding:8px;background:#dff3e4}.sth div span+span{background:#ffd9cc}.sth b.n{font:400 24px/1.1 "Lilita One",sans-serif;display:block}
.sor{display:grid;gap:8px}.sor button,.sor div{display:flex;align-items:center;gap:12px;text-align:left;background:#fff;color:#2f1440;border-radius:14px;padding:8px 14px;min-height:50px;font-weight:800;width:100%}.sor i{font:400 26px/1 "Lilita One",sans-serif;min-width:32px;text-align:center}.sor .ko{background:#ffd0c7}.sor .ok{background:#c9f0d5}.sor .x{opacity:.6}.sor .x span{text-decoration:line-through}.sor em{margin-left:auto;font-style:normal;font-weight:600;font-size:14px}
.fj{display:grid;gap:8px}.fp{background:var(--soft);border-radius:14px;padding:8px 10px;display:grid;gap:6px}.fp.on2{outline:3px solid var(--on)}.fp.out{opacity:.62}.fp header{display:flex;gap:8px;font-weight:800;line-height:1.2}.fp header span{margin-left:auto;font-weight:600;font-size:14.5px;text-align:right}
.fc{display:flex;flex-wrap:wrap;gap:4px;min-height:42px}.fc b{min-width:32px;height:42px;border-radius:7px;background:#fff;display:grid;place-items:center;font:400 21px/1 "Lilita One",sans-serif;padding:0 5px}.fc .b{background:#ffc629;color:#2f1440}.fc .k{background:#c7361f;color:#fff!important}.fc .gr{height:68px;min-width:52px;font-size:34px}
.sg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;max-width:400px;width:100%;margin:auto}.sg>*{height:clamp(56px,10.5vh,84px);min-height:0;padding:0;border-radius:10px;display:grid;place-items:center;font:400 27px/1 "Lilita One",sans-serif;color:#2f1440}.sg.mi{gap:2px;max-width:150px}.sg.mi>*{height:21px;font-size:13px;border-radius:4px}.sg button:disabled{opacity:1}
.sg .h{background:#2f1440;color:#c4e3f7;box-shadow:inset 0 0 0 3px #57407a}.sg.mi .h{box-shadow:none}.sg .z0{visibility:hidden}.sg .nv{outline:3px solid #c7361f;outline-offset:1px}.n0{background:#4263c9;color:#fff!important}.n1{background:#8fc7f2}.n2{background:#8fdc9c}.n3{background:#ffe066}.n4{background:#ff8f70}
.spi{display:grid;grid-template-columns:1fr 1fr;gap:10px}.spi>*{display:flex;align-items:center;justify-content:center;gap:12px;min-height:76px;text-align:left;line-height:1.2}.spi i{font:400 28px/1 "Lilita One",sans-serif;width:46px;height:60px;border-radius:8px;display:grid;place-items:center;color:#2f1440;flex:none}.spi .h{background:#2f1440;color:#c4e3f7}
.mg{display:grid;grid-template-columns:repeat(9,1fr);gap:1px;background:#22150b;border-radius:10px;padding:3px}.mg>*{aspect-ratio:1/1.12;min-height:0;padding:0;border-radius:3px;background:#2f1e11;display:grid;place-items:center;overflow:hidden;font-size:16px}.mg svg,.mh svg{display:block;width:100%;height:100%}.mg button.l{background:#7d6a1e;box-shadow:inset 0 0 0 2px #ffc629}.mg .nv{box-shadow:0 0 0 2px #ffc629;z-index:1}.mg button.c{box-shadow:0 0 0 3px #ff8f70;z-index:1}
.mh{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}.mh button{padding:0;min-height:0;height:72px;border-radius:9px;overflow:hidden;background:#f3e2c1;color:#2f1440;font-size:11.5px;line-height:1.1;display:grid;place-items:center;align-content:center}.mh button.svg{align-content:stretch;background:none}.mh .sel{outline:4px solid #ffc629;outline-offset:1px}.mh i{font-style:normal;font-size:19px;line-height:1.4;white-space:nowrap}
.mj{display:flex;flex-wrap:wrap;gap:6px}.mj span{background:var(--soft);border-radius:10px;padding:4px 9px;font-weight:700;font-size:14.5px}.mj .on2{background:var(--on);color:var(--onink)}`;

// ============================== ÉCRANS ==============================
const ecrans=K=>{const{V,A,esc,top,go,cur,hum,cover,ligneNet,joue,pl,liste,sur,st}=K,U=()=>K.U;
const seul=Q=>Q.net||hum(Q).length===1,moi=Q=>Q.net?Q.net.me:hum(Q).length===1?hum(Q)[0]:-1;
const N=(Q,i)=>i===moi(Q)?"Toi":esc(Q.seats[i]?.n||"?"),v=(Q,i,a,b)=>N(Q,i)==="Toi"?"Tu "+a:N(Q,i)+" "+b,toi=(Q,i)=>N(Q,i).replace(/^Toi$/,"toi");
const host=Q=>!Q.net||Q.net.host,chef=Q=>esc(Q.seats[0].n);
const pied=Q=>Q.net?`<button data-a="${host(Q)?"mxfin":"tquit"}">${sur()?`Touche encore pour ${host(Q)?"arrêter la partie":"quitter"}`:host(Q)?"Arrêter et revenir à la table":"Quitter la partie"}</button>`:"";
const rejouer=Q=>host(Q)?go("Rejouer","xnew"):`<p class="lig">${chef(Q)} peut relancer une partie.</p>`;
const vide=g=>top(NOMS[g])+go("Nouvelle partie","xnew");
const gagne=(Q,l)=>{const t=l.map(i=>N(Q,i));return l.length===1?t[0]==="Toi"?"Tu gagnes !":t[0]+" gagne\u00a0!":liste(t)+" à égalité !"};
const podium=(Q,sc,un,bas)=>{const m=bas?Math.min(...sc):Math.max(...sc),g=sc.map((x,i)=>x===m?i:-1).filter(i=>i>=0);return`<div class="card" style="min-height:130px"><p class="word">${gagne(Q,g)}</p></div><div class="sor">${sc.map((x,i)=>[x,i]).sort((a,b)=>bas?a[0]-b[0]:b[0]-a[0]).map(([x,i])=>`<div class="${x===m?"ok":""}"><i>${x}</i><span>${N(Q,i)}</span></div>`).join("")}</div>`};

// ---------- À l'échelle ----------
const theme=T=>{const[q,a,b]=THEMES[T.t];return`<div class="sth"><p class="big">${q}</p><div><span><b class="n">1</b>${a}</span><span><b class="n">10</b>${b}</span></div></div>`};
V.dix=()=>{const Q=cur();if(!Q)return vide("dix");const T=Q.T,m=moi(Q),men=DIX.mene(T,m),cap=N(Q,T.cap),coeurs=`<span aria-label="${pl(T.vies,"cœur")} sur ${T.max}">${"❤️".repeat(T.vies)}${"🖤".repeat(T.max-T.vies)}</span>`;
 let h=top(NOMS.dix)+ligneNet(Q);
 if(T.ph==="over")return h+`<div class="card"><div><p class="word">${T.vies?"Gagné, tous ensemble !":"Plus de cœur, perdu !"}</p><p>${T.vies?T.vies===T.max?"Aucune erreur : vous lisez dans les pensées.":`Il vous reste ${pl(T.vies,"cœur")} sur ${T.max}.`:`Vous avez tenu ${pl(T.r,"manche")} sur ${T.len}.`}</p></div></div>`+rejouer(Q)+pied(Q);
 h+=`<p class="lig">Manche ${T.r} sur ${T.len} ${coeurs}</p>`;
 if(T.ph==="th")return h+`<p class="lig">Capitaine : <b>${cap}</b></p>`+theme(T)+(men?`<p>${T.un?`<b>${cap}</b>, lis`:"Lis"} le thème à voix haute, puis distribue les nombres.</p>`+go("Distribuer les nombres","sdg")+`<button data-a="sdt">Changer de thème</button>`:`<p class="lig">${cap} lit le thème et va distribuer les nombres.</p>`)+pied(Q);
 if(T.ph==="nb"){const t=DIX.tour(T);if(Q.seen!==t)return h+cover(Q,t);return h+`<div class="card" style="min-height:120px"><div><p>Ton nombre secret</p><p class="word" style="font-size:76px">${T.nb[t]}</p></div></div>`+theme(T)+`<p>Trouve ta réponse, garde-la pour toi, puis cache ton nombre.</p>`+go("C'est bon, cacher","sdv")}
 const q=DIX.qui(T);
 if(T.ph==="res"){const e=T.err;return h+`<div class="card" style="min-height:90px"><p class="word" style="font-size:32px">${e.length?`${pl(e.length,"cœur")} en moins`:"Ordre parfait !"}</p></div><div class="sor">${T.ord.map(i=>`<div class="${e.includes(i)?"ko":"ok"}"><i>${T.nb[i]}</i><span>${N(Q,i)}</span>${e.includes(i)?"<em>mal placé</em>":""}</div>`).join("")}</div>`+(host(Q)||men?go(!T.vies||T.r>=T.len?"Voir le résultat":"Manche suivante","sgo"):`<p class="lig">${cap} passe à la suite.</p>`)+pied(Q)}
 if(men){const reste=q.filter(i=>!T.ord.includes(i));return h+theme(T)+`<p>${T.un?`Rends le téléphone à <b>${cap}</b>. `:"Tu es capitaine. "}Chacun donne sa réponse à voix haute. Ensuite, touche les joueurs du plus petit nombre au plus grand.</p>${T.ord.length?`<div class="sor">${T.ord.map((i,k)=>`<button data-a="sdo" data-v="${i}" aria-label="Retirer ${N(Q,i)}"><i>${k+1}</i><span>${N(Q,i)}</span><em>✕</em></button>`).join("")}</div>`:""}${reste.length?`<div class="gens">${reste.map(i=>`<button data-a="sdo" data-v="${i}">+ ${N(Q,i)}</button>`).join("")}</div>`:""}`+go("Vérifier l'ordre","sdk",!!reste.length||!q.length)+pied(Q)}
 return h+theme(T)+(T.nb[m]?K.hold("Ton nombre secret",`<span class="word" style="font-size:80px">${T.nb[m]}</span>`)+`<p>Donne ta réponse à voix haute quand ${cap} t'interroge. Ne dis pas ton nombre !</p>`:"")+(T.ord.length?`<p class="lig">Ordre de ${cap} : ${T.ord.map(i=>N(Q,i)).join(", ")}</p>`:"")+pied(Q)};

// ---------- Indice unique ----------
const z=(k,x)=>`<div data-z="${k}" class="zo">${x}</div>`;
V.uni=()=>{const Q=cur();if(!Q)return vide("uni");const T=Q.T,un=T.un,t=UNI.tour(T),m=un?t:moi(Q),dev=N(Q,T.dev),jd=m===T.dev,u=U();
 const tete=top(NOMS.uni)+ligneNet(Q);
 if(T.ph==="over"){const p=T.pts/Math.max(1,T.len0||T.len);return tete+`<div class="card"><div><p class="word">${pl(T.pts,"point")}</p><p>${p>=.99?"Sans faute, incroyable !":p>=.7?"Superbe équipe !":p>=.4?"Pas mal du tout.":"Vous ferez mieux la prochaine fois."}</p></div></div>`+rejouer(Q)+pied(Q)}
 const h=tete+`<p class="lig">Manche ${T.r} sur ${T.len}, ${pl(T.pts,"point")}. Devineur : <b>${dev}</b></p>`,mot=`<div class="card" style="min-height:100px"><div><p>Le mot à faire deviner</p><p class="word">${esc(T.m)}</p></div></div>`;
 if(un&&t>=0&&Q.seen!==t)return h+(T.ph==="ec"&&!Object.keys(T.ind).length?`<p class="lig">${dev} ne regarde pas l'écran.</p>`:"")+cover(Q,t);
 if(T.ph==="ec"){const e=UNI.ecr(T),fait=e.filter(i=>T.ind[i]),att=e.filter(i=>!T.ind[i]).map(i=>toi(Q,i)),k=UNI.nbI(T),st2=!un&&fait.length?`<p class="lig" role="status">On attend ${liste(att)}.</p>`:"",ff=!un&&host(Q)&&!jd&&fait.length?`<button data-a="suf">Continuer sans attendre</button>`:"";
  if(e.length<2&&!un)return h+`<p>Il faut être au moins trois. Invitez quelqu'un.</p>`+pied(Q);
  if(jd)return h+`<div class="card"><div><p class="word" style="font-size:32px">Tu devines !</p><p>Les autres écrivent leurs indices.</p></div></div>`+(st2||`<p class="lig">Ne regarde pas leurs écrans.</p>`)+pied(Q);
  if(T.ind[m])return h+mot+`<p class="lig">Ton indice : <b>${T.ind[m].map(esc).join(", ")}</b></p>`+st2+ff+pied(Q);
  const r=[0,1].slice(0,k).map(i=>UNI.refus(T,u.in?.[i])).find(Boolean)||"";
  return z("h",h+mot)+`<p>${k>1?"Écris <b>deux</b> indices d'un seul mot":"Écris <b>un seul mot</b>"}, auquel les autres ne penseront pas.</p>`+[0,1].slice(0,k).map(i=>`<input id="un${i}" data-un="${i}" maxlength="24" autocomplete="off" autocorrect="off" enterkeyhint="done" aria-label="Indice ${i+1}" placeholder="${k>1?`Indice ${i+1}`:"Ton indice"}" value="${esc(u.in?.[i]||"")}">`).join("")+`<p id="unr" role="status">${r}</p>`+`<button class="go" id="uno" data-a="sui" ${prets(T,u)?"":"disabled"}>Valider</button>`+z("f",(fait.length?"":`<button data-a="sum">Mot inconnu ? En changer</button>`)+st2+ff+pied(Q))}
 const L=UNI.liste(T),bons=L.filter(x=>!T.ann.includes(x.k));
 if(T.ph==="tri"){if(jd&&!un)return h+`<div class="card"><p class="word" style="font-size:32px">Les autres comparent leurs indices…</p></div>`+pied(Q);
  return h+(un?`<p>${dev} ne regarde pas encore ! Montre cet écran aux autres.</p>`:"")+mot+`<p>Les indices barrés sont annulés. Touchez un indice pour l'annuler ou le garder.</p><div class="sor">${L.map(x=>`<button data-a="sux" data-v="${x.k}" class="${T.ann.includes(x.k)?"x":""}" aria-pressed="${T.ann.includes(x.k)}"><span>${esc(x.m)}</span><em>${N(Q,x.s)}</em></button>`).join("")}</div>`+go(`Montrer à ${toi(Q,T.dev)}`,"suk")+pied(Q)}
 const ind=`<div class="sor">${bons.map(x=>`<div><span style="font-size:22px">${esc(x.m)}</span><em>${N(Q,x.s)}</em></div>`).join("")||`<div><span>Tous les indices se sont annulés !</span></div>`}</div>`;
 if(T.ph==="dev"){if(!jd)return h+mot+ind+`<p class="lig">${dev} réfléchit… Ne dites rien !</p>`+pied(Q);
  return z("h",h+ind+(L.length>bons.length?`<p>${pl(L.length-bons.length,"indice")} ${L.length-bons.length>1?"annulés":"annulé"}.</p>`:""))+`<p>Une seule réponse. Tu peux aussi passer.</p><input id="und" maxlength="40" autocomplete="off" autocorrect="off" enterkeyhint="done" aria-label="Ta réponse" placeholder="Ta réponse" value="${esc(u.rp||"")}">`+`<button class="go" id="uno" data-a="sur" ${net(u.rp||"")?"":"disabled"}>C'est ma réponse</button>`+z("f",`<button data-a="sup">Je passe</button>`+pied(Q))}
 const f=T.r>=T.len||!T.bon&&T.rep&&T.r>=T.len-1;
 return h+`<div class="card" style="min-height:120px"><div><p class="word">${esc(T.m)}</p><p>${T.rep?`${N(Q,T.dev)==="Toi"?"Tu as":dev+" a"} répondu « ${esc(T.rep)} ».`:`${v(Q,T.dev,"passes","passe")}.`} <b>${T.bon?"1 point !":T.rep?T.r<T.len?"Raté, une manche de moins.":T.pts?"Raté, 1 point de moins.":"Raté.":""}</b></p></div></div>`+ind+(T.rep&&(un||!jd)?`<button data-a="sub" data-v="${T.bon?0:1}">${T.bon?"En fait, c'était faux":"C'était bon quand même"}</button>`:"")+(host(Q)||jd?go(f?"Voir le résultat":"Manche suivante","sgo"):`<p class="lig">${dev} ou ${chef(Q)} passe à la suite.</p>`)+pied(Q)};
const prets=(T,u)=>{const l=[0,1].slice(0,UNI.nbI(T)).map(i=>(u.in?.[i]||"").trim());return l.every(x=>net(x)&&!UNI.refus(T,x))&&!(l[1]&&pareils(l[0],l[1]))};
document.addEventListener("input",e=>{const x=e.target,u=U(),b=document.getElementById("uno"),Q=x.dataset.un||x.id==="und"?cur():null;if(Q?.g!=="uni")return;if(x.id==="und"){u.rp=x.value;if(b)b.disabled=!net(x.value);return}(u.in??=[])[+x.dataset.un]=x.value;if(b)b.disabled=!prets(Q.T,u);const r=document.getElementById("unr");if(r)r.textContent=u.in.map(y=>UNI.refus(Q.T,y)).find(Boolean)||(u.in[1]&&u.in[0]&&pareils(...u.in)?"Tes deux indices se ressemblent trop.":"")});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&(e.target.id==="und"||e.target.dataset?.un)){e.preventDefault();document.getElementById("uno")?.click()}});

// ---------- Stop ou encore ----------
const CF=["#6b6478","#8a5a2b","#19704a","#a3165f","#0d6470","#1d7a2f","#7a2fb5","#b0392b","#1d57b5","#b35c00","#c7361f","#2b4fa8","#5b4a8a"],NA={gel:"❄️ Gel",trois:"🎴 Trois cartes",chance:"🍀 Seconde chance"};
const cf=(c,k="")=>typeof c==="number"?`<b class="${k}" style="color:${CF[c]}">${c}</b>`:`<b class="b ${k}">${{chance:"🍀",gel:"❄️",trois:"🎴"}[c]||c.replace("x","×")}</b>`;
V.flp=()=>{const Q=cur();if(!Q)return vide("flp");const T=Q.T,t=FLP.tour(T),m=moi(Q),jeu=t>=0&&Q.seats[t].k==="hum"&&!Q.net||t===m&&m>=0,D=T.der;let h=top(NOMS.flp)+ligneNet(Q);
 if(T.ph==="over")return h+podium(Q,T.sc)+rejouer(Q);
 const fin=T.ph==="fin",dit=[];
 if(D){if(D.st)dit.push(`${v(Q,D.s,"t'arrêtes","s'arrête")} à ${FLP.pts(T.j[D.s])}.`);else{dit.push(`${v(Q,D.s,"retournes","retourne")} ${typeof D.c==="number"?`un <b>${D.c}</b>`:`<b>${NA[D.c]||D.c.replace("x","×")}</b>`}${D.perd?". Doublon, tout est perdu !":D.sauf?" en double : la seconde chance est utilisée.":"."}`)}
  if(T.vis&&T.vis.no===T.no)dit.push({gel:`${N(Q,T.vis.t)==="Toi"?"Tu es gelé":N(Q,T.vis.t)+" est gelé"} et garde${N(Q,T.vis.t)==="Toi"?"s":""} ses points.`.replace("gardes ses","gardes tes"),trois:`${v(Q,T.vis.t,"dois","doit")} retourner trois cartes.`,chance:`${v(Q,T.vis.t,"reçois","reçoit")} une seconde chance.`}[T.vis.k])}
 if(T.sept>=0)dit.push(`<b>Sept nombres différents : 15 points de plus !</b>`);
 h+=`<p class="lig">Manche ${T.r}, objectif ${T.but} points</p>`;
 h+=`<div class="fj" ${T.n>4?`style="grid-template-columns:1fr 1fr"`:""}>${T.j.map((j,i)=>{const e=j.e===2?"perdu":j.e===3?"gelé ❄️":j.e===1?"s'arrête":"",p=FLP.pts(j);return`<div class="fp ${t===i&&!fin?"on2":""} ${j.e?"out":""}"><header>${N(Q,i)}<span>${fin?`${T.gain[i]?"+"+T.gain[i]:"0"}, total ${T.sc[i]}`:`${j.e===2?"perdu":`${p} pt${p>1?"s":""}${e?", "+e:""}`}<br>total ${T.sc[i]}`}</span></header><div class="fc">${j.n.map((c,k)=>cf(c,!fin&&D?.s===i&&D.c===c&&k===j.n.length-1?"new":"")).join("")}${j.x!=null?cf(j.x,"k new"):""}${j.m.map(c=>cf(c)).join("")}${j.c?cf("chance"):""}</div></div>`}).join("")}</div>`;
 h+=`<p class="lig" role="status">${dit.join(" ")||(fin?"":`${v(Q,T.base,"commences","commence")}.`)}</p>`;
 if(fin)return h+(m>=0||!Q.net?go(Math.max(...T.sc)>=T.but&&T.sc.filter(x=>x===Math.max(...T.sc)).length===1?"Voir le résultat":"Manche suivante","sgo"):"");
 if(!jeu)return h+`<p class="lig">Au tour de ${N(Q,t)}…</p>`;
 const qui=Q.net||hum(Q).length===1?"À toi":`À ${N(Q,t)}`;
 if(T.ph==="cible"){const f=T.file[0];return h+`<div class="info"><h3>${qui} : ${NA[f.k]}</h3><p>${{gel:"Qui doit s'arrêter tout de suite ?",trois:"Qui doit retourner trois cartes ?",chance:"Tu en as déjà une. À qui la donnes-tu ?"}[f.k]}</p><div class="two">${FLP.cibles(T,f).map(i=>`<button class="go" style="font-size:17px" data-a="sft" data-v="${i}">${N(Q,i)==="Toi"?"Moi":N(Q,i)}</button>`).join("")}</div></div>`}
 const j=T.j[t],peut=!T.tr&&(j.n.length||j.m.length||j.c),ri=st("flp").ri&&j.n.length?`<p class="lig">Risque de doublon : ${Math.round(FLP.risque(T,t)*100)} %${j.c?", mais tu as une seconde chance":""}</p>`:"";
 return h+ri+`<p class="lig"><b>${qui}${T.tr?` : encore ${pl(T.tr.n,"carte")} à retourner`:" de jouer"}</b></p><div class="${peut?"two":""}"><button class="go" style="min-height:84px" data-a="sfh">${T.tr?"Retourner":j.n.length||j.m.length?"Encore !":"Retourner une carte"}</button>${peut?`<button style="min-height:84px;font-size:20px;background:#fff;color:#2f1440" data-a="sfs">Je m'arrête<br>à ${FLP.pts(j)}</button>`:""}</div>`};

// ---------- Petit Total ----------
const cs=x=>x<0?"n0":x===0?"n1":x<5?"n2":x<9?"n3":"n4",mo=x=>String(x).replace("-","−");
V.sky=()=>{const Q=cur();if(!Q)return vide("sky");const T=Q.T,t=SKY.tour(T),m0=moi(Q),hs=hum(Q),fin=T.ph==="fin",jeu=t>=0&&(Q.net?t===m0:Q.seats[t].k==="hum"),u=U();let h=top(NOMS.sky)+ligneNet(Q);
 if(T.ph==="over")return h+podium(Q,T.sc,0,1)+rejouer(Q);
 // Celui dont la grille s'affiche en grand
 const g=Q.net||hs.length===1?m0:jeu?t:hs.find((_,k)=>hs[k]>t)??hs[0],D=T.der;
 const cell=(s,i,mi)=>{const o=T.o[s][i],c=T.c[s][i],nv=D?.s===s&&D.i===i&&o===1&&!fin?"nv":"",act=!mi&&jeu&&T.ph==="pose"&&s===t&&(u.rj?o===0:o<2);return o===2?`<div class="z0"></div>`:act?`<button data-a="ssc" data-v="${i}" class="${o?cs(c):"h"} ${nv}" aria-label="${o?mo(c):"carte cachée"}, ligne ${(i>>2)+1}, colonne ${i%4+1}">${o?mo(c):"?"}</button>`:`<div class="${o?cs(c):"h"} ${nv}">${o?mo(c):mi?"":"?"}</div>`};
 const gr=(s,mi)=>`<div class="sg ${mi?"mi":""}">${suite(12).map(i=>cell(s,i,mi)).join("")}</div>`,au=suite(T.n).filter(i=>i!==g);
 h+=`<p class="lig">${T.but?`Manche ${T.r}, on s'arrête à ${T.but} points`:"Une seule manche"}</p><div class="jr2">${au.map(i=>`<div class="jo ${t===i?"on2":""}">${N(Q,i)}${gr(i,1)}<em>${fin?`<b>${T.gain[i]>0?"+":""}${mo(T.gain[i])}</b>, total ${mo(T.sc[i])}`:`visible ${mo(SKY.vis(T,i))}, total ${mo(T.sc[i])}`}</em></div>`).join("")}</div>`;
 const col=T.col&&T.col.no>=T.no-0?`<b>Trois ${mo(T.col.v)} : la colonne de ${toi(Q,T.col.s)} disparaît !</b>`:"";
 const dit=T.ph==="tour"&&D?D.j!=null?`${v(Q,D.s,"jettes","jette")} ${mo(D.j)} et retourne${N(Q,D.s)==="Toi"?"s":""} ${mo(D.v)}. `:`${v(Q,D.s,"gardes","garde")} ${mo(D.v)}${D.src==="def"?" pris à la défausse":""} et jette${N(Q,D.s)==="Toi"?"s":""} ${mo(D.a)}. `:"";
 if(fin)h+=`<p class="lig">${v(Q,T.fer,"as","a")} fini en premier${T.dbl?", mais sans le plus petit total : ses points sont doublés !".replace("ses",N(Q,T.fer)==="Toi"?"tes":"ses"):"."}</p>`;else h+=`<p class="lig" role="status">${dit}${col}${T.fer>=0?` <b>Dernier tour !</b>`:""}</p>`;
 const qui=seul(Q)?"À toi":`À ${N(Q,g)}`;
 if(!fin){if(jeu&&T.ph==="tour")h+=`<p class="lig"><b>${qui} de jouer : prends une carte</b></p><div class="spi"><button data-a="ssp"><i class="h">?</i>Piocher</button><button data-a="ssd"><i class="${cs(T.def.at(-1))}">${mo(T.def.at(-1))}</i>Prendre la défausse</button></div>`;
  else if(jeu)h+=`<div class="spi"><div><i class="${cs(T.m)}" style="width:58px;height:74px;font-size:36px">${mo(T.m)}</i><b>${u.rj?"Touche une carte cachée à retourner":"Touche la carte à remplacer"}</b></div>${T.src==="def"?`<button data-a="ssa">Finalement non, la reposer</button>`:T.o[t].includes(0)?`<button data-a="ssj">${u.rj?"Finalement, je la garde":"La jeter, et retourner une carte cachée"}</button>`:"<div></div>"}</div>`;
  else h+=`<p class="lig">Au tour de ${N(Q,t)}…</p><div class="spi"><div><i class="h">?</i>Pioche</div><div><i class="${T.def.length?cs(T.def.at(-1)):"h"}">${T.def.length?mo(T.def.at(-1)):""}</i>Défausse</div></div>`}
 if(g>=0)h+=`<div class="score" style="grid-template-columns:1fr"><div class="${jeu?"lead":""}" style="display:flex;gap:10px;align-items:baseline"><span style="flex:1;font-weight:800">${N(Q,g)}</span>${fin?`<b style="font-size:22px">${T.gain[g]>0?"+":""}${mo(T.gain[g])}</b>`:`visible ${mo(SKY.vis(T,g))},`} total ${mo(T.sc[g])}</div></div>`+gr(g);
 return h+(fin?go(!T.but||T.sc.some(x=>x>=T.but)?"Voir le résultat":"Manche suivante","sgo"):"")};

// ---------- La Mine d'or ----------
const FINS=[[20,0],[40,22],[20,44],[0,22]];
const tun=(m,x="")=>{const mort=m&16,p=FINS.map(([a,b],d)=>ouv(m,d)?mort?`M${a} ${b}L${a+(20-a)*.5} ${b+(22-b)*.5}`:`M${a} ${b}L20 22`:"").join("");return`<svg viewBox="0 0 40 44" aria-hidden="true"><rect width="40" height="44" fill="#7a5230"/><path d="M5 8l5 3M30 6l5 4M6 36l4-3M31 37l5-2" stroke="#5f3e22" stroke-width="3" stroke-linecap="round"/><path d="${p}" stroke="#3a2413" stroke-width="17" stroke-linecap="${mort?"butt":"round"}" fill="none"/><path d="${p}" stroke="#ecd29b" stroke-width="12" stroke-linecap="${mort?"butt":"round"}" fill="none"/>${mort?`<path d="M12 26l3-9 8-3 6 7-2 9-9 2z" fill="#4a3a30" stroke="#22150b" stroke-width="2"/>`:""}${x}</svg>`};
const nomT=m=>`tunnel ${["haut","droite","bas","gauche"].filter((_,d)=>ouv(m,d)).join(", ")}${m&16?", impasse":""}`;
const vus=new Set,LI={x:["🪨","Éboulis"],m:["🗺️","Plan"]};
const lib=c=>c==="x"||c==="m"?LI[c]:c[0]==="b"?["💥"+OI[c[1]],"Casser"]:["🔧"+[...c.slice(1)].map(k=>OI[k]).join(""),"Réparer"];
V.mine=()=>{const Q=cur();if(!Q)return vide("mine");const T=Q.T,t=MINE.tour(T),fin=T.ph==="fin",u=U(),multi=!Q.net&&hum(Q).length>1,m=multi?t>=0&&Q.seats[t].k==="hum"&&Q.seen===t?t:-1:moi(Q),jeu=m>=0&&t===m;let h=top(NOMS.mine)+ligneNet(Q);
 if(T.ph==="over")return h+podium(Q,T.sc)+rejouer(Q);
 const role=r=>r?"😈 Saboteur":"⛏️ Chercheur d'or",cle=[T.id,T.r,m].join(".");
 if(m>=0&&!fin&&!vus.has(cle))return h+`<p class="lig">Manche ${T.r} sur ${T.man}</p><div class="card"><div><p>Ton rôle secret</p><p class="word">${role(T.ro[m])}</p><p>${T.ro[m]?"Empêche les autres d'atteindre le trésor, sans te faire repérer.":"Creuse jusqu'au trésor, et méfie-toi des saboteurs."}</p></div></div>`+go("J'ai compris, cacher","smr");
 const c=jeu&&T.ph==="jeu"&&u.k!=null?T.h[m][u.k]:null,mk=c?.[0]==="p"?u.t?tourne(+c.slice(1)):+c.slice(1):0,cas=m>=0&&MINE.casse(T,m),ok=mk&&!cas?new Set(MINE.coups(T,mk)):new Set,D=T.der,HB=["du haut","du milieu","du bas"];
 h+=`<div class="mj">${suite(T.n).map(i=>`<span class="${t===i?"on2":""}">${N(Q,i)}${T.r>1||fin?` ${T.sc[i]}🪙`:""}${T.ou[i].map((x,k)=>x?` <span style="padding:0;background:none" aria-label="${OUT[k]} cassé">💥${OI[k]}</span>`:"").join("")}</span>`).join("")}</div>`;
 h+=`<div class="mg">${T.b.map((b,i)=>{const q=BUTS.indexOf(i),nv=D?.i===i?"nv":"",vu=q>=0&&m>=0&&T.vu[m].includes(q)||fin;
  if(q>=0&&!T.gv[q]){const x=vu?q===T.or?"💎":"🪨":"?",n=`trésor ${HB[q]}${vu?q===T.or?", l'or est ici":", du charbon":""}`;return c==="m"?`<button class="l" data-a="smg" data-v="${q}" aria-label="Regarder le ${n}">${x}</button>`:`<div style="background:#8a6a1a" role="img" aria-label="${n}">${x}</div>`}
  if(b){const x=tun(b,q>=0?`<text x="20" y="29" font-size="19" text-anchor="middle">${q===T.or?"💎":"🪨"}</text>`:i===DEP?`<text x="20" y="29" font-size="19" text-anchor="middle">🪜</text>`:"");return c==="x"&&q<0&&i!==DEP?`<button class="c" data-a="smx" data-v="${i}" aria-label="Retirer ${nomT(b)}">${x}</button>`:`<div class="${nv}" role="img" aria-label="${i===DEP?"entrée":nomT(b)}">${x}</div>`}
  return ok.has(i)?`<button class="l" data-a="smp" data-v="${i}" aria-label="Poser ligne ${Math.floor(i/LG)+1}, colonne ${i%LG+1}"></button>`:`<div class="${nv}"></div>`}).join("")}</div>`;
 let dit="";if(D){const s=x=>v(Q,D.s,x+"s",x),a=D.t!=null?D.t===D.s?N(Q,D.s)==="Toi"?"toi":"sa propre équipe":toi(Q,D.t):"";dit=D.k==="p"?s("creuse")+".":D.k==="d"?s("jette")+" une carte.":D.k==="x"?s("fait").replace("Tu faits","Tu fais")+" ébouler un tunnel.":D.k==="m"?s("regarde")+` la case ${HB[D.g2]}.`:D.k==="b"?s("casse")+` ${OUT[D.o]} de ${a}.`:D.t===D.s?`${s("répare")} ${N(Q,D.s)==="Toi"?"ta":"sa"} ${["pioche","lanterne",""][D.o]}.`.replace(/(ta|sa) \./,(_,x)=>(x==="ta"?"ton":"son")+" wagonnet."):s("répare")+` ${OUT[D.o]} de ${a}.`;if(D.g)dit+=" "+D.g.map(q=>q===T.or?"L'or est là !":`Du charbon ${HB[q].replace("du ","en ").replace("en milieu","au milieu")}.`).join(" ")}
 if(fin)return h+`<div class="card" style="min-height:90px"><p class="word" style="font-size:31px">${T.or2?"L'or est trouvé !":"Les saboteurs ont gagné !"}</p></div><div class="sor">${suite(T.n).map(i=>`<div class="${T.gain[i]?"ok":""}"><i>+${T.gain[i]}</i><span>${N(Q,i)}</span><em>${role(T.ro[i])}</em></div>`).join("")}</div>`+go(T.r>=T.man?"Voir le résultat":"Manche suivante","sgo");
 h+=`<p class="lig" role="status">${dit||`Manche ${T.r} sur ${T.man}.`} ${T.p.length?`Pioche : ${T.p.length}.`:"La pioche est vide."}</p>`;
 if(multi&&m<0)return h+(Q.seats[t].k==="hum"?cover(Q,t):`<p class="lig">Au tour de ${N(Q,t)}…</p>`);if(m<0)return h;
 if(T.ph==="vu"&&jeu){const q=D.g2,o=q===T.or;return h+`<div class="card" style="min-height:110px"><div><p>La case ${HB[q]} cache</p><p class="word">${o?"💎 l'or !":"🪨 du charbon"}</p></div></div>`+go("C'est vu, cacher","smo")}
 h+=`<p class="lig"><b>${jeu?c?cas&&mk?"Ton outil est cassé : tu ne peux pas creuser.":mk?ok.size?"Touche une case jaune":"Ce tunnel ne va nulle part dans ce sens.":c==="x"?"Touche le tunnel à faire ébouler":c==="m"?"Touche la case à regarder":c[0]==="b"?"À qui casser cet outil ?":"Qui réparer ?":cas?"À toi, mais ton outil est cassé : répare-le, ou joue une autre carte":"À toi : choisis une carte":`Au tour de ${N(Q,t)}…`}</b></p>`;
 h+=`<div class="mh">${T.h[m].map((x,k)=>{const p=x[0]==="p",mm=p?u.k===k&&u.t?tourne(+x.slice(1)):+x.slice(1):0,l=p?null:lib(x);return`<button data-a="smk" data-v="${k}" class="${p?"svg":""} ${jeu&&u.k===k?"sel":""}" ${jeu?"":"disabled"} aria-pressed="${u.k===k}" aria-label="${p?nomT(mm):l[1]+(x.length>1?" "+[...x.slice(1)].map(y=>OUT[y]).join(" ou "):"")}">${p?tun(mm):`<i ${x.length>2?`style="font-size:13.5px"`:""}>${l[0]}</i>${l[1]}`}</button>`}).join("")}</div>`;
 if(c&&/^[br]/.test(c)){const l=suite(T.n).filter(i=>c[0]==="r"||i!==m).map(i=>[i,MINE.cible(c,T.ou[i])]).filter(x=>x[1].length);h+=l.length?`<div class="two">${l.flatMap(([i,q])=>q.map(o=>`<button data-a="smc" data-v="${i}.${o}">${N(Q,i)==="Toi"?"Moi":N(Q,i)}${c.length>2||c[0]==="r"?" "+OI[o]:""}</button>`)).join("")}</div>`:`<p>Personne à viser avec cette carte.</p>`}
 if(c)h+=`<div class="${mk&&mk!==tourne(mk)?"two":""}">${mk&&mk!==tourne(mk)?`<button data-a="smt">Tourner</button>`:""}<button style="width:100%" data-a="smd">Jeter cette carte</button></div>`;
 return h+`<button data-a="smv">${u.vr?`${role(T.ro[m])}, touche pour cacher`:"Revoir mon rôle"}</button>`};

// ---------- Actions ----------
let tap=0;const vite=()=>{const d=Date.now();if(d-tap<320)return true;tap=d;return false};
const agit=a=>{const Q=cur(),T=Q.T,t=E[Q.g].tour(T),hs=hum(Q);joue(Q.net?Q.net.me:t>=0?t:hs.length===1?hs[0]:Math.max(0,hs[0]),{...a,...("no"in T?{no:T.no}:{})});return 1};
Object.assign(A,{
 sgo(){if(vite())return 1;const Q=cur(),T=Q.T;if(!Q.net)Q.seen=-1;return agit({go:T.r})},
 sdg(){return agit({go:1})},sdt(){return agit({th:1})},sdv(){return vite()?1:agit({vu:1})},sdo(x){return agit({o:+x})},sdk(){return agit({ok:1})},
 sui(){const u=U(),l=u.in||[];K.U={};if(!prets(cur().T,u)){K.U=u;return}return agit({i:l})},sum(){U().in=[];return agit({mot:1})},suf(){return agit({fin:1})},sux(x){return agit({x})},suk(){return agit({ok:1})},
 sur(){const r=U().rp;U().rp="";return agit({r})},sup(){return agit({pas:1})},sub(x){return agit({bon:+x})},
 sfh(){return vite()?1:agit({h:1})},sfs(){return vite()?1:agit({st:1})},sft(x){return vite()?1:agit({t:+x})},
 ssp(){U().rj=0;return vite()?1:agit({p:1})},ssd(){U().rj=0;return vite()?1:agit({d:1})},ssa(){return agit({an:1})},ssj(){U().rj=!U().rj},ssc(x){if(vite())return 1;const r=U().rj;U().rj=0;return agit(r?{r:+x}:{x:+x})},
 smr(){const Q=cur(),T=Q.T,t=MINE.tour(T);vus.add([T.id,T.r,!Q.net&&hum(Q).length>1?t:moi(Q)].join("."))},smv(){U().vr=!U().vr},
 smk(x){const u=U();if(u.k===+x)u.k=null;else{u.k=+x;u.t=0;const Q=cur(),T=Q.T,c=T.h[MINE.tour(T)][u.k],n=+c.slice(1);if(c[0]==="p"&&!MINE.coups(T,n).length&&MINE.coups(T,tourne(n)).length)u.t=1}},smt(){U().t=!U().t},
 smp(x){const{k,t}=U();U().k=null;return agit({k,t:t?1:0,i:+x})},smx(x){const{k}=U();U().k=null;return agit({k,i:+x})},smg(x){const{k}=U();U().k=null;return agit({k,g:+x})},
 smc(x){const{k}=U(),[p,o]=x.split(".").map(Number);U().k=null;return agit({k,p,o})},smd(){const{k}=U();U().k=null;return agit({k,def:1})},smo(){return agit({ok:1})}});
};
globalThis.ZSOC={E,NOMS,JEUX,BOTS,CSS,ecrans};
})();
