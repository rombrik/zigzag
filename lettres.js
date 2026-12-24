// Moteurs des jeux de lettres : grand jeu (façon Scrabble) et version pour enfants. Aucun affichage.
(()=>{
const R=Math.random,mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// ---------- Dictionnaire : graphe de mots, une arête = lettre | fin de mot | dernière | enfant ----------
const lire=b64=>{const s=atob(b64),n=s.length/3,A=new Uint32Array(n);for(let i=0;i<n;i++)A[i]=s.charCodeAt(i*3)|s.charCodeAt(i*3+1)<<8|s.charCodeAt(i*3+2)<<16;return A};
const arbre=mots=>{const root={};for(const w of mots){let n=root;for(const c of w.toLowerCase())n=(n[c]??={});n.$=1}const o=[root],p=new Map([[root,1]]);let k=1;const ks=n=>Object.keys(n).filter(x=>x!=="$").sort();k+=ks(root).length;for(let i=0;i<o.length;i++)for(const c of ks(o[i])){const m=o[i][c],l=ks(m).length;p.set(m,l?k:0);k+=l;o.push(m)}
 const A=new Uint32Array(k);for(const n of o){const q=ks(n);q.forEach((c,i)=>A[p.get(n)+i]=(c.charCodeAt(0)-97)|((n[c].$?1:0)<<5)|((i===q.length-1?1:0)<<6)|p.get(n[c])<<7)}return A};
const arete=(D,n,l)=>{if(!n)return 0;for(let i=n;;i++){const e=D[i];if((e&31)===l)return e;if(e&64)return 0}};
const existe=(D,w)=>{let n=1,e=0;for(const c of w.toLowerCase()){e=arete(D,n,c.charCodeAt(0)-97);if(!e)return false;n=e>>>7}return!!(e&32)};
const D={full:null,com:null,kid:null};
const charge=()=>{if(!D.full&&globalThis.ZMOTS){D.full=lire(ZMOTS[0]);D.com=lire(ZMOTS[1])}return!!D.full};
// ---------- Réglages ----------
const VAL={A:1,B:3,C:3,D:2,E:1,F:4,G:2,H:4,I:1,J:8,K:10,L:1,M:2,N:1,O:1,P:3,Q:8,R:1,S:1,T:1,U:1,V:4,W:10,X:10,Y:10,Z:10,"?":0};
const SAC="A9B2C2D3E15F2G2H2I8J1K1L5M3N6O6P2Q1R6S6T6U6V2W1X1Y1Z1?2",SACJ="A9B3C3D3E12F2G2H1I7L5M3N5O6P3R6S4T5U5V2";
const sac=s=>[...s.matchAll(/(\D)(\d+)/g)].flatMap(m=>Array(+m[2]).fill(m[1]));
const PR={};{const sy=(l,v)=>l.forEach(([a,b])=>[[a,b],[a,14-b],[14-a,b],[14-a,14-b],[b,a],[b,14-a],[14-b,a],[14-b,14-a]].forEach(([y,x])=>PR[y*15+x]=v));
 sy([[0,0],[0,7]],"mt");sy([[1,1],[2,2],[3,3],[4,4],[7,7]],"md");sy([[1,5],[5,5]],"lt");sy([[0,3],[2,6],[3,7],[6,6]],"ld")}
const CFG={scr:{N:15,main:7,sac:SAC,val:VAL,pr:PR,bonus:50},jr:{N:9,main:7,sac:SACJ,val:Object.fromEntries(Object.keys(VAL).map(k=>[k,1])),pr:{},bonus:0}};
const VILAIN=/^(put(e|ain)s?|salop\w*|connar\w*|conn(e|es|asse\w*)|encul\w*|niqu\w+|bites?|chattes?|couill\w*|baise\w*|merd\w*|pede\w*|penis|vagin\w*|porn\w*|culs?|viol(s|e|es|er|ent|ee|ees|eurs?)?|negre\w*|nazi\w*|suicid\w*|sperm\w*|masturb\w*|sodom\w*|gouine\w*|tapette\w*|salaud\w*|batard\w*|chie(r|s|e)?|pisse\w*|branl\w*|bougnoul\w*|youpin\w*|bicot\w*)$/;
// ---------- Le grand jeu ----------
// Grille : tableau de cases null ou {l:lettre, j:joker?}. Lettres minuscules sans accent côté dictionnaire.
const S={VAL,CFG,D,charge,existe,arbre,VILAIN,
 neuf(o){const c=CFG[o.g||"scr"],T={g:"scr",n:2,lv:2,...o,b:Array(c.N*c.N).fill(null),tour:0,pas:0,ph:"play",sc:Array(o.n||2).fill(0),der:null,vu:[],nt:0,own:[]};T.sac=mix(sac(c.sac));T.h=Array.from({length:T.n},()=>T.sac.splice(0,c.main));if(o.g==="jr")T.h=T.h.map(h=>S.equil(T,h));T.tour=o.first??Math.floor(R()*T.n);return T},
 // Main d'enfant : toujours de quoi faire un mot (au moins deux voyelles et deux consonnes)
 equil(T,h){for(let k=0;k<20;k++){const v=h.filter(x=>"AEIOU".includes(x)).length;if(v>=2&&h.length-v>=2||T.sac.length<5)return h;T.sac=mix(T.sac.concat(h));h=T.sac.splice(0,h.length)}return h},
 cfg:T=>CFG[T.g],
 dic(T,w){return existe(D.full,w)||T.own.includes(w.toUpperCase())},
 // Analyse une pose [{p,l,j}] : {err} ou {mots,pts}
 pose(T,ps){const c=CFG[T.g],N=c.N,b=T.b,mid=(N*N-1)/2;if(!ps.length)return{err:"Pose au moins une lettre."};const at=p=>b[p]||ps.find(x=>x.p===p);
  if(new Set(ps.map(x=>x.p)).size!==ps.length||ps.some(x=>b[x.p]||x.p<0||x.p>=N*N))return{err:"Case déjà prise."};
  const ys=ps.map(x=>Math.floor(x.p/N)),xs=ps.map(x=>x.p%N),h=new Set(ys).size===1,v=new Set(xs).size===1;if(!h&&!v)return{err:"Les lettres doivent être sur une même ligne."};
  const vide=!b.some(Boolean);if(vide){if(!ps.some(x=>x.p===mid))return{err:"Le premier mot passe par la case du milieu."};if(ps.length<2)return{err:"Le premier mot a au moins deux lettres."}}
  else if(!ps.some(({p})=>{const y=Math.floor(p/N),x=p%N;return x&&b[p-1]||x<N-1&&b[p+1]||y&&b[p-N]||y<N-1&&b[p+N]}))return{err:"Le mot doit toucher une lettre déjà posée."};
  const dir=ps.length>1?(h?1:N):0,run=(p,d)=>{const ok=q=>d===1?Math.floor(q/N)===Math.floor(p/N)&&q>=0:q>=0&&q<N*N;let a=p;while(ok(a-d)&&at(a-d))a-=d;const o=[];for(let q=a;ok(q)&&at(q);q+=d)o.push(q);return o};
  if(dir){const r=run(ps[0].p,dir);if(!ps.every(x=>r.includes(x.p)))return{err:"Il y a un trou dans le mot."}}
  const mots=[],neuf=new Set(ps.map(x=>x.p));const add=r=>{if(r.length<2)return;let s=0,m=1;for(const p of r){const t=at(p),q=neuf.has(p)?c.pr[p]:0;s+=(t.j?0:c.val[t.l])*(q==="lt"?3:q==="ld"?2:1);if(q==="mt")m*=3;if(q==="md")m*=2}mots.push({w:r.map(p=>at(p).l).join(""),pts:s*m,r})};
  if(dir){add(run(ps[0].p,dir));for(const x of ps)add(run(x.p,dir===1?N:1))}else{add(run(ps[0].p,1));add(run(ps[0].p,N))}
  const pts=mots.reduce((a,x)=>a+x.pts,0)+(ps.length===7?c.bonus:0),faux=mots.filter(m=>!S.dic(T,m.w)).map(m=>m.w);
  return{mots,pts,faux,sept:ps.length===7&&c.bonus>0}},
 // actions : {ps:[...]} poser, {ech:[indices]} échanger, {pas:1}, {own:mot} accepter un mot
 act(T,s,a){if(T.ph!=="play"||s!==T.tour)return false;const c=CFG[T.g],h=T.h[s];
  if(a.own){T.own.push(...a.own);return true}
  if(a.ps){const r=S.pose(T,a.ps);if(r.err||r.faux.length)return false;const m=[...h];for(const x of a.ps){const i=m.indexOf(x.j?"?":x.l);if(i<0)return false;m.splice(i,1)}
   for(const x of a.ps)T.b[x.p]={l:x.l,...(x.j?{j:1}:{})};T.sc[s]+=r.pts;m.push(...T.sac.splice(0,c.main-m.length));T.h[s]=T.g==="jr"&&T.sac.length>5&&m.filter(x=>"AEIOU".includes(x)).length<1?S.equil(T,m):m;T.der={s,w:r.mots[0]?.w||"",mots:r.mots.map(x=>x.w),pts:r.pts,p:a.ps.map(x=>x.p),sept:r.sept};T.pas=0;
   if(!T.h[s].length&&!T.sac.length){S.fin(T,s);return true}}
  else if(a.ech){if(T.sac.length<(T.g==="jr"?1:7)||!a.ech.length)return false;const out=a.ech.map(i=>h[i]),k=h.filter((_,i)=>!a.ech.includes(i)),nb=Math.min(out.length,T.sac.length);T.h[s]=k.concat(T.sac.splice(0,nb),out.slice(nb));T.sac=mix(T.sac.concat(out.slice(0,nb)));T.der={s,ech:nb,p:[]};T.pas++}
  else if(a.pas){T.der={s,pas:1,p:[]};T.pas++}else return false;
  T.nt++;if(T.pas>=T.n*2){S.fin(T,-1);return true}T.tour=(s+1)%T.n;return true},
 fin(T,g){const c=CFG[T.g];if(T.g==="scr"){let tot=0;T.h.forEach((h,i)=>{const r=h.reduce((a,l)=>a+c.val[l],0);if(i!==g){T.sc[i]-=r;tot+=r}});if(g>=0)T.sc[g]+=tot}T.ph="over"},
 tour:T=>T.ph==="play"?T.tour:-1,
 // ---------- Recherche des coups ----------
 coups(T,s,dic,max=1e9){const c=CFG[T.g],N=c.N,out=[],b=T.b,vide=!b.some(Boolean),mid=(N-1)/2,nb=Array(27).fill(0);for(const l of T.h[s])nb[l==="?"?26:l.charCodeAt(0)-65]++;
  for(let tr=0;tr<2;tr++){const P=tr?(y,x)=>x*N+y:(y,x)=>y*N+x,at=(y,x)=>y<0||x<0||y>=N||x>=N?null:b[P(y,x)],code=t=>t.l.charCodeAt(0)-65;
   for(let y=0;y<N;y++){const mk=new Array(N).fill(-1),an=[];
    for(let x=0;x<N;x++){if(at(y,x))continue;let a=y;while(at(a-1,x))a--;let z=y;while(at(z+1,x))z++;if(a!==z){let m=0,n=1,ok=true;for(let i=a;i<y&&ok;i++){const e=arete(dic,n,code(at(i,x)));if(!e||!(e>>>7))ok=false;else n=e>>>7}
       if(ok)for(let i=n;;i++){const e=dic[i];let q=e>>>7,f=e&32,g=true;for(let j=y+1;j<=z;j++){const r=arete(dic,q,code(at(j,x)));if(!r){g=false;break}f=r&32;q=r>>>7}if(g&&f)m|=1<<(e&31);if(e&64)break}mk[x]=m}
     if(vide?y===mid&&x===mid:at(y,x-1)||at(y,x+1)||at(y-1,x)||at(y+1,x))an.push(x)}
    if(!an.length)continue;
    const ps=[];const droite=(x,n,e,anc)=>{if(out.length>=max)return;const t=x<N?at(y,x):null;if(x>=N||!t){if((e&32)&&x>anc&&ps.length)out.push(ps.map(q=>({...q})));if(x>=N||!n)return;
       for(let i=n;;i++){const f=dic[i],l=f&31;if(mk[x]===-1||mk[x]>>l&1){const L=String.fromCharCode(65+l);if(nb[l]){nb[l]--;ps.push({p:P(y,x),l:L});droite(x+1,f>>>7,f,anc);ps.pop();nb[l]++}if(nb[26]){nb[26]--;ps.push({p:P(y,x),l:L,j:1});droite(x+1,f>>>7,f,anc);ps.pop();nb[26]++}}if(f&64)break}}
      else{const f=arete(dic,n,code(t));if(f)droite(x+1,f>>>7,f,anc)}};
    let prev=-1;for(const x of an){if(at(y,x-1)){let a=x-1;while(at(y,a-1))a--;let n=1,e=0,ok=true;for(let i=a;i<x;i++){e=arete(dic,n,code(at(y,i)));if(!e){ok=false;break}n=e>>>7}if(ok&&n)droite(x,n,0,x)}
     else{let k=0;while(x-k-1>prev&&!at(y,x-k-1)&&x-k-1>=0)k++;for(let d=0;d<=k;d++){ // mots qui commencent d cases avant l'ancre
        droiteDep(x-d,x)}}prev=x}
    function droiteDep(st,anc){droite(st,1,0,anc)}}}
  return out},
 bot(T,s){const jr=T.g==="jr",dic=jr?D.kid:T.lv===3?D.full:D.com;let l=S.coups(T,s,dic).map(ps=>{const r=S.pose(T,ps);return{ps,...r}}).filter(r=>!r.err&&!r.faux.length&&!r.mots.some(m=>VILAIN.test(m.w.toLowerCase())));
  if(!l.length){const h=T.h[s];return T.sac.length>=(jr?1:7)?{ech:mix(h.map((_,i)=>i)).slice(0,Math.min(jr?4:5,T.sac.length))}:{pas:1}}
  l.sort((a,b)=>b.pts-a.pts);
  if(jr){const cib=T.lv===1?3:4,k=l.filter(r=>r.mots[0].w.length<=cib);l=k.length?k:l;return{ps:l[Math.floor(R()*Math.min(l.length,T.lv===1?12:4))].ps}}
  if(T.lv===1){const k=l.filter(r=>r.ps.length<=4);l=k.length?k:l;return{ps:l[Math.min(l.length-1,Math.floor(l.length*.12)+Math.floor(R()*l.length*.25))].ps}}
  if(T.lv===3){const reste=r=>{const h=[...T.h[s]];r.ps.forEach(x=>h.splice(h.indexOf(x.j?"?":x.l),1));const v=h.filter(x=>"AEIOU".includes(x)).length;return h.reduce((a,x)=>a+(x==="?"?22:x==="S"?6:x==="E"?2:"QWKVJ".includes(x)?-4:0),0)-Math.abs(v-(h.length-v))*1.5};l=l.slice(0,40).map(r=>({...r,k:r.pts+(T.sac.length?reste(r):0)})).sort((a,b)=>b.k-a.k);return{ps:l[0].ps}}
  return{ps:l[Math.floor(R()*Math.min(3,l.length))].ps}},
 aide(T,s){const l=S.coups(T,s,T.g==="jr"?D.kid:D.com).map(ps=>({ps,...S.pose(T,ps)})).filter(r=>!r.err&&!r.faux.length&&!r.mots.some(m=>VILAIN.test(m.w.toLowerCase()))).sort((a,b)=>b.pts-a.pts);return l[0]||null}
};
// ---------- Mots pour enfants, avec leur image ----------
const EMO=`CHAT 🐱 chat,CHIEN 🐶 chien,LION 🦁 lion,TIGRE 🐯 tigre,OURS 🐻 ours,PANDA 🐼 panda,LAPIN 🐰 lapin,RENARD 🦊 renard,SINGE 🐵 singe,VACHE 🐮 vache,COCHON 🐷 cochon,SOURIS 🐭 souris,POULE 🐔 poule,CANARD 🦆 canard,HIBOU 🦉 hibou,CHEVAL 🐴 cheval,ZEBRE 🦓 zèbre,GIRAFE 🦒 girafe,LAMA 🦙 lama,KOALA 🐨 koala,SERPENT 🐍 serpent,TORTUE 🐢 tortue,CRABE 🦀 crabe,POISSON 🐟 poisson,BALEINE 🐳 baleine,REQUIN 🦈 requin,DAUPHIN 🐬 dauphin,ABEILLE 🐝 abeille,FOURMI 🐜 fourmi,PAPILLON 🦋 papillon,ESCARGOT 🐌 escargot,DRAGON 🐲 dragon,LICORNE 🦄 licorne,LOUP 🐺 loup,COQ 🐓 coq,MOUTON 🐑 mouton,CHEVRE 🐐 chèvre,POMME 🍎 pomme,POIRE 🍐 poire,BANANE 🍌 banane,CITRON 🍋 citron,FRAISE 🍓 fraise,CERISE 🍒 cerise,RAISIN 🍇 raisin,MELON 🍈 melon,ORANGE 🍊 orange,KIWI 🥝 kiwi,TOMATE 🍅 tomate,CAROTTE 🥕 carotte,MAIS 🌽 maïs,PAIN 🍞 pain,FROMAGE 🧀 fromage,OEUF 🥚 œuf,PIZZA 🍕 pizza,FRITES 🍟 frites,GLACE 🍦 glace,GATEAU 🎂 gâteau,BONBON 🍬 bonbon,LAIT 🥛 lait,MIEL 🍯 miel,SOLEIL ☀️ soleil,LUNE 🌙 lune,ETOILE ⭐ étoile,NUAGE ☁️ nuage,PLUIE 🌧️ pluie,NEIGE ❄️ neige,FEU 🔥 feu,ARBRE 🌳 arbre,FLEUR 🌸 fleur,SAPIN 🎄 sapin,FEUILLE 🍁 feuille,VOITURE 🚗 voiture,BUS 🚌 bus,TRAIN 🚆 train,AVION ✈️ avion,BATEAU ⛵ bateau,VELO 🚲 vélo,MOTO 🏍️ moto,FUSEE 🚀 fusée,CAMION 🚚 camion,MAISON 🏠 maison,CHATEAU 🏰 château,ECOLE 🏫 école,TENTE ⛺ tente,LIT 🛏️ lit,PORTE 🚪 porte,CLE 🔑 clé,LAMPE 💡 lampe,LIVRE 📖 livre,CRAYON ✏️ crayon,BALLON 🎈 ballon,CADEAU 🎁 cadeau,ROBOT 🤖 robot,POUPEE 🪆 poupée,TAMBOUR 🥁 tambour,GUITARE 🎸 guitare,PIANO 🎹 piano,ROBE 👗 robe,CHAPEAU 🎩 chapeau,BOTTE 👢 botte,GANT 🧤 gant,SAC 🎒 sac,MONTRE ⌚ montre,ROI 🤴 roi,REINE 👸 reine,FEE 🧚 fée,PIRATE 🏴‍☠️ pirate,CLOWN 🤡 clown,FANTOME 👻 fantôme,NEZ 👃 nez,MAIN ✋ main,PIED 🦶 pied,OEIL 👁️ œil,BEBE 👶 bébé,COEUR ❤️ cœur,DENT 🦷 dent,BISOU 💋 bisou`.split(",").map(x=>{const[w,e,...t]=x.split(" ");return{w,e,t:t.join(" ")}});
const SIMPLE=`AMI AMIE ANE AIL AIR ARC AS BAL BAS BEC BIC BLE BOL BON BOA BRAS BRUN BUT CAGE CANE CAPE CAR CASE CAVE CIEL CIRE CINQ COL COU COUP COUR COUSIN CUBE DE DES DEUX DIX DODO DOS DOUX DUR EAU ELLE ETE FER FIL FILM FILS FIN FOIN FOND FORET FOU FOUR GEL GOMME GRAND GRIS GROS HERBE HUIT IL ILE JEU JOUE JOUET JOUR JUPE JUS LA LAC LAINE LE LES LIME LIRE MA MAMAN MAL MARE MARDI MER MERE MES MIE MOI MON MOT MUR NAGE NID NOIR NOIX NON NOTE NOEL NUIT NU OIE ON OR OS OUI PALE PAPA PAPI PAGE PARC PATE PEAU PELLE PERE PEUR PILE PIN PIPE PLAGE PLAT POIL POIS PONT PORT POT POU PRE PUCE RAT RAME RIRE RIZ ROSE ROUE ROUGE RUE SA SABLE SALE SEAU SEL SES SIX SOIR SOUPE SOU STYLO TA TABLE TAPIS TARTE TAS TASSE TES TETE THE TOI TON TOUR TRES TROIS TU UN UNE USINE VASE VENT VER VERT VERRE VIDE VIE VIN VIOLON VIS VOIX VRAI ZOO ZERO`.split(" ");
D.kid=arbre([...new Set(EMO.map(x=>x.w).concat(SIMPLE))]);
// ---------- Grille à recopier (enfants) ----------
const J={EMO,
 // Construit une petite grille de mots croisés
 grille(nb,N,max){let bestG=null;for(let e=0;e<60;e++){const g=Array(N*N).fill(""),ws=[],L=mix(EMO).filter(x=>x.w.length<=max);const put=(x,p,d)=>{ws.push({...x,p:[...x.w].map((_,i)=>p+i*d)});[...x.w].forEach((c,i)=>g[p+i*d]=c)};
   const f=L.shift(),y=N>>1;put(f,y*N+((N-f.w.length)>>1),1);
   for(const x of L){if(ws.length>=nb)break;const o=[];for(let i=0;i<x.w.length;i++)for(let p=0;p<N*N;p++)if(g[p]===x.w[i])for(const d of[1,N]){const py=Math.floor(p/N),px=p%N,sy=d===1?py:py-i,sx=d===1?px-i:px,n=x.w.length;if(sy<0||sx<0||(d===1?sx+n:sy+n)>N)continue;const st=sy*N+sx;let ok=true;const G=(a,b)=>a<0||b<0||a>=N||b>=N?"":g[a*N+b];
      if(d===1?G(sy,sx-1)||G(sy,sx+n):G(sy-1,sx)||G(sy+n,sx))continue;for(let k=0;k<n&&ok;k++){const a=d===1?sy:sy+k,b=d===1?sx+k:sx,c=G(a,b);if(c){if(c!==x.w[k])ok=false}else if(d===1?G(a-1,b)||G(a+1,b):G(a,b-1)||G(a,b+1))ok=false}
      if(ok)o.push([st,d])}
     if(o.length)put(x,...o[Math.floor(R()*o.length)])}
   if(!bestG||ws.length>bestG.ws.length)bestG={g,ws};if(ws.length>=nb)break}
  return bestG},
 neuf(o){const{g,ws}=J.grille(o.nb||6,o.N||9,o.max||6),T={g:"jr",sty:"copie",n:2,lv:1,...o,N:o.N||9,G:g,W:ws.map(w=>({...w,par:-1})),f:g.map(c=>c?-1:null),sc:[0,0],tour:o.first??0,reste:2,ph:"play",der:null};T.sac=mix(g.filter(Boolean));T.h=[0,1].map(()=>T.sac.splice(0,5));return T},
 cases:(T,l)=>T.G.map((c,p)=>c===l&&T.f[p]===-1?p:-1).filter(p=>p>=0),
 act(T,s,a){if(T.ph!=="play"||s!==T.tour)return false;if(a.stop){T.tour=1-s;T.reste=2;return true}const i=T.h[s].indexOf(a.l);if(i<0||T.G[a.p]!==a.l||T.f[a.p]!==-1)return false;T.h[s].splice(i,1);if(T.sac.length)T.h[s].push(T.sac.pop());T.f[a.p]=s;const f=T.W.map((w,k)=>w.par<0&&w.p.every(p=>T.f[p]>=0)?k:-1).filter(k=>k>=0);f.forEach(k=>{T.W[k].par=s;T.sc[s]++});T.der={s,p:a.p,l:a.l,f};T.reste--;
  if(!T.f.includes(-1)){T.ph="over";return true}if(!T.reste||!T.h[s].length){const o=T.h[1-s].length?1-s:s;T.tour=o;T.reste=2}return true},
 bot(T,s){const o=[];new Set(T.h[s]).forEach(l=>J.cases(T,l).forEach(p=>{const w=T.W.filter(w=>w.par<0&&w.p.includes(p)),k=w.filter(w=>w.p.every(q=>q===p||T.f[q]>=0)).length,pr=w.some(w=>w.p.filter(q=>T.f[q]<0).length===2);o.push({l,p,k,pr})}));if(!o.length)return{stop:1};
  const gentil=T.lv===1?.7:0,a=mix(o);if(R()<gentil){const d=a.filter(x=>!x.k);if(d.length)return{l:d[0].l,p:d[0].p}}a.sort((x,y)=>y.k-x.k||x.pr-y.pr);return{l:a[0].l,p:a[0].p}},
 tour:T=>T.ph==="play"?T.tour:-1};
globalThis.ZLETTRES={S,J};
})();
