// Moteurs des jeux de cartes : coinche stéphanoise et « Ça pique ! ». Aucune dépendance, aucun affichage.
(()=>{
const R=Math.random,mix=(a,r=R)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const now=()=>globalThis.performance?.now?.()??Date.now();

// ===================== COINCHE =====================
// Carte 0 à 31 : couleur = c>>3 (0 pique, 1 cœur, 2 carreau, 3 trèfle), rang = c&7 (7 8 9 10 V D R A)
const FN=[0,1,2,6,3,4,5,7],FA=[0,1,6,4,7,2,3,5],PN=[0,0,0,10,2,3,4,11],PA=[0,0,14,10,20,3,4,11],PS=[0,0,0,10,2,3,4,19];
const RANG=["7","8","9","10","V","D","R","A"],COUL=["♠","♥","♦","♣"],NCOUL=["pique","cœur","carreau","trèfle","sans-atout"];
const val=(c,t)=>t===4?PS[c&7]:c>>3===t?PA[c&7]:PN[c&7];
const fo=(c,t,l)=>c>>3===t?100+FA[c&7]:c>>3===l?FN[c&7]:-1; // force dans un pli entamé en couleur l
const best=(tr,t)=>{const l=tr[0].c>>3;let b=tr[0];for(const x of tr)if(fo(x.c,t,l)>fo(b.c,t,l))b=x;return b};
// Cartes permises (règlement stéphanois) : fournir ; monter à l'atout, même sur son partenaire ; couper sauf si le partenaire est maître ;
// surcouper si on peut, sinon jouer ce qu'on veut.
const permis=(h,tr,t,s)=>{if(!tr.length)return h;const l=tr[0].c>>3,suit=h.filter(c=>c>>3===l),b=best(tr,t),m=fo(b.c,t,l);
 if(suit.length){if(l===t){const up=suit.filter(c=>fo(c,t,l)>m);return up.length?up:suit}return suit}
 if(t===4||(b.s&1)===(s&1))return h;const at=h.filter(c=>c>>3===t);if(!at.length)return h;
 if(b.c>>3===t){const up=at.filter(c=>fo(c,t,l)>m);return up.length?up:h}return at};
// Annonces d'une main de 8 cartes
const annonces=(h,t)=>{const o=[],has=c=>h.includes(c);
 for(let r=2;r<8;r++)if([0,1,2,3].every(s=>has(s*8+r)))o.push({k:4,r,v:t===4?({7:200,3:150}[r]||100):({4:200,2:150}[r]||100),n:"Carré de "+["","","9","10","valets","dames","rois","as"][r]});
 for(let s=0;s<4;s++)for(let r=0;r<8;){if(!has(s*8+r)){r++;continue}let e=r;while(e+1<8&&has(s*8+e+1))e++;const n=e-r+1;if(n>2)o.push({k:Math.min(n,5)-2,r:e,s,v:n>4?100:n>3?50:20,n:(n>4?"Cent":n>3?"Cinquante":"Tierce")+" "+["","","au 9","au 10","au valet","à la dame","au roi","à l'as"][e]+" de "+NCOUL[s]});r=e+1}
 return o};
const rangA=(a,t)=>(a.k===4?1e6+a.v*100:a.v*1000)+a.r*10+(a.k!==4&&a.s===t?1:0);
// Équipe dont les annonces comptent : la meilleure ; à égalité parfaite, aucune
const gagneA=(an,t)=>{const m=[0,1].map(e=>Math.max(-1,...an.flatMap((l,s)=>(s&1)===e?l.map(a=>rangA(a,t)):[])));return m[0]===m[1]?-1:m[0]>m[1]?0:1};
const belote=(h,t)=>t<4&&h.includes(t*8+5)&&h.includes(t*8+6);

const C={
 // o : {but, ann (annonces), anc (elles aident le contrat), pas (5, 10 ou 1 : écart entre deux enchères après 82), sa}
 neuf(o){const T={but:2000,ann:1,anc:1,pas:5,sa:1,...o,sc:[0,0],don:Math.floor(R()*4),d:0,hist:[]};C.donne(T);return T},
 donne(T){const j=mix([...Array(32).keys()]);T.h=[0,1,2,3].map(i=>j.slice(i*6,i*6+6));T.tal=j.slice(24);T.d++;T.ph="bid";T.bids=[];T.ct=null;T.pa=0;T.tour=(T.don+1)%4;T.pli=[];T.der=null;T.np=0;T.pts=[0,0];T.lev=[0,0];T.an=[[],[],[],[]];T.ga=-1;T.bel=-1;T.vus=[];T.sec=[[],[],[],[]];T.res=null},
 min:T=>!T.ct?82:T.ct.cap?999:Math.floor(T.ct.n/T.pas)*T.pas+T.pas,
 // actions : {b:n,t} enchère, {b:"cap",t} capot, {b:"p"} passe, {b:"x"} coinche ou surcoinche, {c} carte, {go:1} suite
 ok(T,s,a){if(T.ph==="bid"){if(s!==T.tour)return false;const k=T.ct;if(a.b==="p")return true;if(a.b==="x")return!!k&&((k.x===1&&(k.s&1)!==(s&1))||(k.x===2&&(k.s&1)===(s&1)));
   if(!(a.t>=0&&a.t<=(T.sa?4:3)))return false;if(a.b==="cap")return!k||!k.cap;return Number.isInteger(a.b)&&a.b>=C.min(T)&&a.b<=500&&(a.b===82||a.b%T.pas===0)}
  if(T.ph==="play")return s===T.tour&&permis(T.h[s],T.pli,T.ct.t,s).includes(a.c);return!!a.go&&(T.ph==="pli"||T.ph==="fin")},
 act(T,s,a){if(!C.ok(T,s,a))return false;
  if(T.ph==="bid"){T.bids.push({s,b:a.b,t:a.t});if(a.b==="p")T.pa++;else if(a.b==="x"){T.ct.x*=2;T.pa=0}else{T.ct={n:a.b==="cap"?250:a.b,cap:a.b==="cap",t:a.t,s,x:1};T.pa=0}
   T.tour=(s+1)%4;if(!T.ct&&T.pa===4){T.don=(T.don+1)%4;const b=T.bids;C.donne(T);T.redo=1}else{T.redo=0;if(T.ct&&(T.pa===3||T.ct.x===4||a.b==="cap"))C.lance(T)}return true}
  if(T.ph==="play"){T.h[s]=T.h[s].filter(c=>c!==a.c);const l=T.pli.length?T.pli[0].c>>3:-1;if(l>=0&&a.c>>3!==l&&!T.sec[s].includes(l))T.sec[s].push(l);
   if(T.bel===s&&a.c>>3===T.ct.t&&[5,6].includes(a.c&7))T.belv=(T.belv||0)+1;T.pli.push({s,c:a.c});T.vus.push(a.c);
   if(T.pli.length<4)T.tour=(s+1)%4;else{const b=best(T.pli,T.ct.t);T.gp=b.s;T.pts[b.s&1]+=T.pli.reduce((n,x)=>n+val(x.c,T.ct.t),0);T.lev[b.s&1]++;T.np++;if(T.np===8)T.pts[b.s&1]+=10;T.ph="pli"}return true}
  if(T.ph==="pli"){T.der=T.pli;T.pli=[];T.tour=T.gp;if(T.np===8)C.compte(T);else T.ph="play";return true}
  if(T.ph==="fin"){if(T.res.win>=0){T.ph="over";return true}T.don=(T.don+1)%4;C.donne(T);return true}
  return false},
 lance(T){const f=(T.don+1)%4;for(let i=0;i<4;i++)T.h[(f+i)%4].push(...T.tal.slice(i*2,i*2+2));T.tal=[];T.belv=0;T.ph="play";T.tour=f;const t=T.ct.t;
  for(let s=0;s<4;s++){if(belote(T.h[s],t))T.bel=s;if(T.ann)T.an[s]=annonces(T.h[s],t)}T.ga=gagneA(T.an,t)},
 bonus(T){const a=[0,0],b=[0,0];if(T.ga>=0)T.an.forEach((l,s)=>{if((s&1)===T.ga)l.forEach(x=>a[T.ga]+=x.v)});if(T.bel>=0)b[T.bel&1]=20;return{a,b}},
 compte(T){const k=T.ct,e=k.s&1,o=1-e,m=k.t===4?2:1,{a,b}=C.bonus(T),p=[...T.pts];for(const i of[0,1])if(T.lev[i]===8){p[i]=250;p[1-i]=0}
  const fait=k.cap?T.lev[e]===8:T.pts[e]+b[e]+(T.anc?a[e]:0)>=k.n,mk=(k.cap?250:k.n===82&&T.pas>1?80:k.n)*m,g=[0,0];
  if(k.x===1){if(fait){g[e]=mk+p[e]+a[e]+b[e];g[o]=p[o]+a[o]+b[o]}else g[o]=(k.cap?250:160+mk)+a[o]+b[o]}
  else{const w=fait?e:o;g[w]=160+mk*k.x+a[w]+b[w]}
  T.sc[0]+=g[0];T.sc[1]+=g[1];const f=T.but-5,win=T.sc[0]===T.sc[1]||Math.max(...T.sc)<f?-1:+(T.sc[1]>T.sc[0]);
  T.res={fait,g,p:[...T.pts],a,b,e,win};T.hist.push(g);T.ph="fin"},
 tour:T=>T.ph==="bid"||T.ph==="play"?T.tour:-1
};
// --- Joueur automatique de coinche : il imagine des mains possibles et joue la suite des centaines de fois ---
const jeu=(h,tr,t,s,k)=>{ // choix rapide et sensé, sert dans les simulations
 const L=permis(h,tr,t,s);if(L.length===1)return L[0];const lo=a=>a.reduce((x,c)=>(val(c,t)*10+fo(c,t,c>>3)<val(x,t)*10+fo(x,t,x>>3)?c:x)),hi=a=>a.reduce((x,c)=>(val(c,t)>val(x,t)?c:x));
 if(!tr.length){const at=L.filter(c=>c>>3===t);if((s&1)===(k&1)&&at.length&&at.some(c=>(c&7)===4))return at.find(c=>(c&7)===4);const as=L.filter(c=>c>>3!==t&&(c&7)===7);if(as.length)return as[0];if((s&1)===(k&1)&&at.length>2)return lo(at);const no=L.filter(c=>c>>3!==t);return lo(no.length?no:L)}
 const l=tr[0].c>>3,b=best(tr,t),m=fo(b.c,t,l),mate=(b.s&1)===(s&1),last=tr.length===3;
 if(mate&&(last||m>=100||m===7)){const no=L.filter(c=>c>>3!==t);return hi(no.length?no:[lo(L)])}
 const w=L.filter(c=>fo(c,t,l)>m);if(w.length){if(last)return hi(w.filter(c=>c>>3!==t).length?w.filter(c=>c>>3!==t):[lo(w)]);const s1=w.filter(c=>c>>3===t||(c&7)===7);if(s1.length)return lo(s1)}
 return lo(L)};
const finis=(h,tr,t,s,k,pts,lev)=>{ // joue une donne jusqu'au bout ; modifie h, pts et lev
 for(;;){if(tr.length===4){const b=best(tr,t);let n=0;for(const x of tr)n+=val(x.c,t);pts[b.s&1]+=n;lev[b.s&1]++;s=b.s;tr=[];if(!h[0].length&&!h[1].length&&!h[2].length&&!h[3].length){pts[s&1]+=10;return}}
  const c=jeu(h[s],tr,t,s,k);h[s].splice(h[s].indexOf(c),1);tr.push({s,c});s=(s+1)%4}};
// Répartit au hasard les cartes inconnues en respectant les couleurs qu'un joueur n'a plus
const devine=(T,s)=>{const vu=new Set([...T.vus,...T.h[s]]),rest=mix([...Array(32).keys()].filter(c=>!vu.has(c))),need=T.h.map((h,i)=>i===s?0:h.length);
 for(let k=0;k<12;k++){const h=[[],[],[],[]],r=k?mix(rest):rest;let ok=true;
  // les cartes que peu de joueurs peuvent avoir passent en premier
  const nb=c=>[0,1,2,3].filter(i=>i!==s&&!T.sec[i].includes(c>>3)).length,ord=[...r].sort((a,b)=>nb(a)-nb(b));
  for(const c of ord){const p=[0,1,2,3].filter(i=>i!==s&&h[i].length<need[i]&&!T.sec[i].includes(c>>3));if(!p.length){ok=false;break}let q=p.flatMap(i=>Array(need[i]-h[i].length).fill(i));h[q[Math.floor(R()*q.length)]].push(c)}
  if(ok){h[s]=[...T.h[s]];return h}}
 const h=[[],[],[],[]];let j=0;for(let i=0;i<4;i++)if(i!==s)for(let n=0;n<need[i];n++)h[i].push(rest[j++]);h[s]=[...T.h[s]];return h};
C.botCarte=(T,s,ms=180)=>{const L=permis(T.h[s],T.pli,T.ct.t,s);if(L.length===1)return{c:L[0]};const k=T.ct,e=s&1,{a,b}=C.bonus(T),sc=L.map(()=>0),t0=now();let n=0;
 while(n<20||n<400&&now()-t0<ms){const d=devine(T,s);L.forEach((c,i)=>{const h=d.map(x=>[...x]),tr=[...T.pli,{s,c}],p=[...T.pts],l=[...T.lev];h[s].splice(h[s].indexOf(c),1);finis(h,tr,k.t,(s+1)%4,k.s,p,l);const q=k.s&1,ok=k.cap?l[q]===8:p[q]+b[q]+(T.anc?a[q]:0)>=k.n;sc[i]+=p[e]+(ok===(q===e)?120*k.x:0)+(l[e]===8?90:0)});n++}
 return{c:L[sc.indexOf(Math.max(...sc))]}};
// Estime ce que l'équipe ferait avec l'atout t, à partir des 6 premières cartes
C.estime=(T,s,t,n=26,qui=s)=>{const my=T.h[s],rest=[...Array(32).keys()].filter(c=>!my.includes(c)),o=[],pa=(s+2)%4,force=qui!==s&&t<4;
 for(let i=0;i<n;i++){let r=mix(rest);if(force){const w=[t*8+4,t*8+2,t*8+7].filter(c=>r.includes(c)).slice(0,R()<.75?2:1);r=[...w,...r.filter(c=>!w.includes(c))]}
  const h=[[],[],[],[]];if(force)h[qui]=r.splice(0,8);const od=[pa,(s+1)%4,(s+3)%4].filter(x=>!(force&&x===qui));for(const x of od)h[x]=r.splice(0,8);h[s]=[...my,...r.splice(0,2)];
  let bo=0;const tk=qui&1;for(const x of[0,1,2,3])if(belote(h[x],t)&&(x&1)===tk)bo+=20;if(T.ann&&T.anc){const an=h.map(x=>annonces(x,t)),g=gagneA(an,t);if(g===tk)an.forEach((l,x)=>{if((x&1)===g)l.forEach(y=>bo+=y.v)})}
  const p=[0,0],l=[0,0];finis(h,[],t,(T.don+1)%4,qui,p,l);o.push(p[tk]+bo)}
 return o.sort((a,b)=>a-b)};
C.botEnch=(T,s)=>{const k=T.ct,mn=C.min(T),mate=k&&(k.s&1)===(s&1),q=.34;if(k?.cap)return{b:"p"};
 if(k&&!mate&&k.x===1&&k.n>=90){const o=C.estime(T,s,k.t,30,k.s),bad=o.filter(x=>x>=k.n).length/o.length;if(bad<.16)return{b:"x"}}
 if(k&&k.x>1)return{b:"p"};
 let top=null;for(let t=0;t<(T.sa?5:4);t++){const at=T.h[s].filter(c=>c>>3===t);if(t<4&&at.length<2&&!(mate&&k.t===t))continue;if(t<4&&!(mate&&k.t===t)&&!at.some(c=>[4,2].includes(c&7)))continue;if(t===4&&T.h[s].filter(c=>(c&7)===7).length<3)continue;
  const o=mate&&k.t===t?C.estime(T,s,t,30,k.s):C.estime(T,s,t),e=o[Math.floor(o.length*q)];if(!top||e>top.e)top={t,e}}
 if(!top||top.e<mn)return{b:"p"};if(mate&&(k.t!==top.t?top.e<k.n+25:top.e<k.n+12))return{b:"p"};
 const rond=x=>x<82+T.pas&&Math.floor(x/T.pas)*T.pas<=82?82:Math.floor(x/T.pas)*T.pas;let b=rond(top.e);
 b=Math.min(b,Math.max(mn,k?mn+10:R()<.5?90:100),160);if(b<mn)return{b:"p"};b=rond(b);return b<mn?{b:"p"}:{b,t:top.t}};
C.bot=(T,s)=>T.ph==="bid"?C.botEnch(T,s):C.botCarte(T,s);
Object.assign(C,{permis,annonces,best,val,fo,gagneA,belote,RANG,COUL,NCOUL});

// ===================== ÇA PIQUE ! =====================
// Cartes 1 à 55, et 0 pour le joker dont on choisit la valeur (0 ou 56)
const MI=[
 {n:"Tranquille",k:5,d:"Aucune règle spéciale. Profitez-en."},
 {n:"Grosse poignée",k:7,d:"Sept cartes chacun, rien d'autre."},
 {n:"Petite poignée",k:3,d:"Trois cartes seulement : chaque pli compte."},
 {n:"Zéro interdit",k:5,d:"Personne n'a le droit de parier 0."},
 {n:"Jamais un",k:5,d:"Personne n'a le droit de parier 1."},
 {n:"Cadeau à droite",k:6,d:"Avant les paris, donne deux cartes au joueur suivant.",sw:1},
 {n:"Cadeau à gauche",k:6,d:"Avant les paris, donne deux cartes au joueur précédent.",sw:-1},
 {n:"Valises échangées",k:4,d:"Regarde bien : ta main part tout entière chez le joueur suivant.",sw:9},
 {n:"Les yeux fermés",k:5,d:"On parie avant de voir ses cartes.",av:1},
 {n:"Sur le front",k:1,d:"Une seule carte. Tu vois celle des autres, jamais la tienne.",fr:1},
 {n:"Cartes sur table",k:4,d:"Tout le monde voit les cartes de tout le monde.",ouv:1},
 {n:"Le monde à l'envers",k:5,d:"C'est la carte la plus basse qui gagne le pli.",inv:1},
 {n:"Carte surprise",k:4,d:"Une cinquième carte arrive après les paris. Il y aura donc 5 plis.",plus:1},
 {n:"Premier et dernier",k:6,d:"Gagner le premier ou le dernier pli coûte un piment.",pd:1},
 {n:"Pas de copieur",k:5,d:"Interdit de parier comme le joueur juste avant toi.",cop:1},
 {n:"Numéros brûlants",k:6,d:"Un pli qui contient le 10, le 20, le 30, le 40 ou le 50 coûte un piment à son gagnant.",br:1},
 {n:"Double dose",k:4,d:"Chaque écart compte double.",dbl:1},
 {n:"Verre de lait",k:5,d:"Pari exact ? Tu effaces autant de piments que ton pari.",lait:1},
 {n:"Tout ou rien",k:6,d:"Tu dois jouer ta carte la plus haute ou ta carte la plus basse.",ext:1}];
const P={MI,
 neuf(o){const T={n:4,mis:1,fin:7,...o,pil:Array(o.n||4).fill(0),don:Math.floor(R()*(o.n||4)),r:0,tas:[]};P.donne(T);return T},
 M:T=>MI[T.m],
 plis:T=>MI[T.m].k+(MI[T.m].plus?1:0),
 donne(T){T.r++;if(!T.mis||T.r===1)T.m=0;else{if(!T.tas.length)T.tas=mix(MI.map((_,i)=>i));T.m=T.tas.pop()}const M=MI[T.m],j=mix([...Array(56).keys()]);T.h=Array.from({length:T.n},()=>j.splice(0,M.k).sort((a,b)=>a-b));T.sup=M.plus?j.splice(0,T.n):[];T.don2=Array(T.n).fill(null);T.par=Array(T.n).fill(null);T.won=Array(T.n).fill(0);T.ex=Array(T.n).fill(0);T.pli=[];T.vus=[];T.np=0;T.tour=T.don;T.ph=M.sw?"don":"bid";T.gain=null},
 // actions : {don:[c,c]} ou {don:"ok"}, {b:n} pari, {c,v} carte (v : valeur du joker), {go:1}
 parOk(T,s,b){const K=P.plis(T),M=MI[T.m];if(!(Number.isInteger(b)&&b>=0&&b<=K))return false;if(T.m===3&&b===0||T.m===4&&b===1)return false;const f=T.par.filter(x=>x!=null);if(f.length===T.n-1&&f.reduce((a,x)=>a+x,0)+b===K)return false;if(M.cop&&f.length&&b===T.par[(s+T.n-1)%T.n])return false;return true},
 jouOk(T,s){const h=T.h[s];return MI[T.m].ext&&h.length>2?[h[0]===0?0:h[0],h[h.length-1]].concat(h[0]===0?[h[1]]:[]).filter((x,i,a)=>a.indexOf(x)===i):h},
 ok(T,s,a){if(T.ph==="don")return s===T.tour&&(MI[T.m].sw===9?a.don==="ok":Array.isArray(a.don)&&a.don.length===2&&a.don[0]!==a.don[1]&&a.don.every(c=>T.h[s].includes(c)));if(T.ph==="bid")return s===T.tour&&P.parOk(T,s,a.b);if(T.ph==="play")return s===T.tour&&P.jouOk(T,s).includes(a.c)&&(a.c!==0||a.v===0||a.v===56);return!!a.go&&(T.ph==="pli"||T.ph==="fin")},
 act(T,s,a){if(!P.ok(T,s,a))return false;const M=MI[T.m],nx=(s+1)%T.n;
  if(T.ph==="don"){T.don2[s]=a.don;T.tour=nx;if(T.don2.every(x=>x!=null)){const h=T.h;if(M.sw===9)T.h=h.map((_,i)=>h[(i+T.n-1)%T.n]);else T.h=h.map((x,i)=>x.filter(c=>!T.don2[i].includes(c)).concat(T.don2[(i-M.sw+T.n)%T.n]).sort((p,q)=>p-q));T.ph="bid";T.tour=T.don}return true}
  if(T.ph==="bid"){T.par[s]=a.b;T.tour=nx;if(T.par.every(x=>x!=null)){T.ph="play";T.tour=T.don;if(M.plus)T.h=T.h.map((h,i)=>h.concat(T.sup[i]).sort((p,q)=>p-q))}return true}
  if(T.ph==="play"){T.h[s]=T.h[s].filter(c=>c!==a.c);T.pli.push({s,c:a.c,v:a.c===0?a.v:a.c});T.vus.push(a.c);T.tour=nx;
   if(T.pli.length===T.n){const g=P.maitre(T.pli,M);T.gp=g.s;T.won[g.s]++;T.np++;if(M.pd&&(T.np===1||T.np===P.plis(T)))T.ex[g.s]++;if(M.br&&T.pli.some(x=>x.c&&x.c%10===0))T.ex[g.s]++;T.ph="pli"}return true}
  if(T.ph==="pli"){T.pli=[];T.tour=T.gp;if(T.np===P.plis(T)){T.gain=T.par.map((b,i)=>Math.abs(b-T.won[i])*(M.dbl?2:1)+T.ex[i]-(M.lait&&b===T.won[i]?Math.min(b,T.pil[i]):0));T.gain.forEach((g,i)=>T.pil[i]=Math.max(0,T.pil[i]+g));T.ph="fin"}else T.ph="play";return true}
  if(T.ph==="fin"){if(T.pil.some(x=>x>=T.fin)){T.ph="over";return true}T.don=(T.don+1)%T.n;P.donne(T);return true}return false},
 maitre:(pli,M)=>pli.reduce((b,x)=>M.inv?(x.v<b.v?x:b):(x.v>b.v?x:b)),
 tour:T=>["don","bid","play"].includes(T.ph)?T.tour:-1,
 // Joueur automatique
 bot(T,s){const M=MI[T.m],inv=x=>M.inv?56-x:x,K=P.plis(T);
  if(T.ph==="don"){if(M.sw===9)return{don:"ok"};const h=mix(T.h[s].filter(c=>c)).sort((a,b)=>Math.abs(a-28)-Math.abs(b-28));return{don:h.slice(0,2)}}
  if(T.ph==="bid"){let e;if(M.av)e=K/T.n;else if(M.fr){const m=Math.max(...T.h.filter((_,i)=>i!==s).map(h=>h[0]||56));e=m<30?1:0}
   else{const p=c=>c===0?.9:Math.pow(inv(c)/56,Math.max(1.4,(T.n-1)*.72));e=T.h[s].reduce((a,c)=>a+p(c),0)+(M.plus?1/T.n:0);if(M.ouv){const all=T.h.map(h=>h.map(c=>c||56).sort((a,b)=>b-a));e=all[s].filter(c=>all.every((h,i)=>i===s||inv(h[0])<inv(c)||h.filter(x=>inv(x)>inv(c)).length<1)).length+e*.4}}
   const o=[...Array(K+1).keys()].filter(b=>P.parOk(T,s,b)).sort((a,b)=>Math.abs(a-e)-Math.abs(b-e));return{b:o[0]}}
  const L=P.jouOk(T,s),op=L.flatMap(c=>c===0?[{c,v:0},{c,v:56}]:[{c}]);if(op.length===1)return op[0];const sc=op.map(()=>0),t0=now();let n=0;
  while(n<20||n<90&&now()-t0<120){const vu=new Set([...T.vus,...(M.fr?[]:T.h[s])]);if(M.fr||M.ouv)T.h.forEach((h,i)=>{if(i!==s)h.forEach(c=>vu.add(c))});const r=mix([...Array(56).keys()].filter(c=>!vu.has(c)));
   const h0=T.h.map((h,i)=>i===s?(M.fr?h:h):M.ouv||M.fr?h:r.splice(0,h.length));
   op.forEach((a,i)=>{const h=h0.map(x=>[...x]),w=[...T.won];let pli=[...T.pli,{s,c:a.c,v:a.c===0?a.v:a.c}],t=(s+1)%T.n,x=0;h[s].splice(h[s].indexOf(a.c),1);
    for(;;){if(pli.length===T.n){const g=P.maitre(pli,M).s;w[g]++;if(g===s&&M.br&&pli.some(y=>y.c&&y.c%10===0))x++;t=g;pli=[];if(h.every(y=>!y.length))break}
     const c=P.vite(h[t],pli,T.par[t]-w[t],M);h[t].splice(h[t].indexOf(c),1);const nv=T.par[t]-w[t]>0!==!!M.inv?56:0;pli.push({s:t,c,v:c===0?nv:c});t=(t+1)%T.n}
    sc[i]-=Math.abs(w[s]-T.par[s])+x});n++}
  return op[sc.indexOf(Math.max(...sc))]},
 vite(h,pli,veut,M){const f=c=>c===0?(veut>0?57:-1):M.inv?56-c:c,o=[...h].sort((a,b)=>f(a)-f(b));if(!pli.length)return veut>0?o[o.length-1]:o[0];const m=Math.max(...pli.map(x=>M.inv?56-x.v:x.v)),w=o.filter(c=>f(c)>m),l=o.filter(c=>f(c)<=m);return veut>0?(w.length?w[w.length>2?1:0]:o[0]):(l.length?l[l.length-1]:o[0])}
};
globalThis.ZCARTES={C,P,mix};
})();
