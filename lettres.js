// Moteurs des jeux de lettres : grand jeu (façon Scrabble) et petite grille dès 8 ans. Aucun affichage.
(()=>{
const R=Math.random,mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// ---------- Dictionnaire : graphe de mots, une arête = lettre | fin de mot | dernière | enfant ----------
const lire=b64=>{const s=atob(b64),n=s.length/3,A=new Uint32Array(n);for(let i=0;i<n;i++)A[i]=s.charCodeAt(i*3)|s.charCodeAt(i*3+1)<<8|s.charCodeAt(i*3+2)<<16;return A};
const arete=(D,n,l)=>{if(!n)return 0;for(let i=n;;i++){const e=D[i];if((e&31)===l)return e;if(e&64)return 0}};
const existe=(D,w)=>{let n=1,e=0;for(const c of w.toLowerCase()){e=arete(D,n,c.charCodeAt(0)-97);if(!e)return false;n=e>>>7}return!!(e&32)};
const D={full:null,com:null,fac:null};
const charge=()=>{if(!D.full&&globalThis.ZMOTS){D.full=lire(ZMOTS[0]);D.com=lire(ZMOTS[1]);D.fac=lire(ZMOTS[2]||ZMOTS[1])}return!!D.full};
// ---------- Réglages ----------
const VAL={A:1,B:3,C:3,D:2,E:1,F:4,G:2,H:4,I:1,J:8,K:10,L:1,M:2,N:1,O:1,P:3,Q:8,R:1,S:1,T:1,U:1,V:4,W:10,X:10,Y:10,Z:10,"?":0};
const SAC="A9B2C2D3E15F2G2H2I8J1K1L5M3N6O6P2Q1R6S6T6U6V2W1X1Y1Z1?2",SACJ="A6B1C2D2E10F1G2H1I5J1L4M2N4O4P2Q1R4S5T4U4V1X1Z1?2";
const sac=s=>[...s.matchAll(/(\D)(\d+)/g)].flatMap(m=>Array(+m[2]).fill(m[1]));
const cases=(N,o)=>{const P={},m=N-1;for(const v in o)o[v].forEach(([a,b])=>[[a,b],[a,m-b],[m-a,b],[m-a,m-b],[b,a],[b,m-a],[m-b,a],[m-b,m-a]].forEach(([y,x])=>P[y*N+x]=v));return P};
const PR=cases(15,{mt:[[0,0],[0,7]],md:[[1,1],[2,2],[3,3],[4,4],[7,7]],lt:[[1,5],[5,5]],ld:[[0,3],[2,6],[3,7],[6,6]]}),PRJ=cases(11,{mt:[[0,0]],md:[[1,1],[2,2],[0,5],[5,5]],lt:[[3,3],[1,4]],ld:[[0,3],[3,5]]});
// bonus : points en plus selon le nombre de lettres posées d'un coup
const CFG={scr:{N:15,main:7,sac:SAC,val:VAL,pr:PR,bonus:{7:50}},jr:{N:11,main:7,sac:SACJ,val:VAL,pr:PRJ,bonus:{5:5,6:10,7:30}}};
const VILAIN=/^(put(e|ain)s?|salop\w*|connar\w*|conn(e|es|asse\w*)|encul\w*|niqu\w+|bites?|chattes?|couill\w*|baise\w*|merd\w*|pede\w*|penis|vagin\w*|porn\w*|culs?|viol(s|e|es|er|ent|ee|ees|eurs?)?|negre\w*|nazi\w*|suicid\w*|sperm\w*|masturb\w*|sodom\w*|gouine\w*|tapette\w*|salaud\w*|batard\w*|chie(r|s|e)?|pisse\w*|branl\w*|bougnoul\w*|youpin\w*|bicot\w*)$/;
// ---------- Le grand jeu ----------
// Grille : tableau de cases null ou {l:lettre, j:joker?}. Lettres minuscules sans accent côté dictionnaire.
const S={VAL,CFG,D,charge,existe,VILAIN,
 neuf(o){const c=CFG[o.g||"scr"],T={g:"scr",n:2,lv:2,...o,b:Array(c.N*c.N).fill(null),tour:0,pas:0,ph:"play",sc:Array(o.n||2).fill(0),der:null,vu:[],nt:0,own:[]};T.sac=mix(sac(c.sac));T.h=Array.from({length:T.n},()=>T.sac.splice(0,c.main));if(o.g==="jr")T.h=T.h.map(h=>S.equil(T,h));T.tour=o.first??Math.floor(R()*T.n);return T},
 // Petite grille : une main de départ toujours jouable (au moins deux voyelles et deux consonnes)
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
  const pts=mots.reduce((a,x)=>a+x.pts,0)+(c.bonus[ps.length]||0),faux=mots.filter(m=>!S.dic(T,m.w)).map(m=>m.w);
  return{mots,pts,faux,bonus:c.bonus[ps.length]||0}},
 // actions : {ps:[...]} poser, {ech:[indices]} échanger, {pas:1}, {own:mot} accepter un mot
 act(T,s,a){if(T.ph!=="play"||s!==T.tour)return false;const c=CFG[T.g],h=T.h[s];
  if(a.own){T.own.push(...a.own);return true}
  if(a.ps){const r=S.pose(T,a.ps);if(r.err||r.faux.length)return false;const m=[...h];for(const x of a.ps){const i=m.indexOf(x.j?"?":x.l);if(i<0)return false;m.splice(i,1)}
   for(const x of a.ps)T.b[x.p]={l:x.l,...(x.j?{j:1}:{})};T.sc[s]+=r.pts;m.push(...T.sac.splice(0,c.main-m.length));T.h[s]=T.g==="jr"&&T.sac.length>5&&m.filter(x=>"AEIOU".includes(x)).length<1?S.equil(T,m):m;T.der={s,w:r.mots[0]?.w||"",mots:r.mots.map(x=>x.w),pts:r.pts,p:a.ps.map(x=>x.p),bonus:r.bonus};T.pas=0;(T.nc??=Array(T.n).fill(0))[s]++;if(r.pts>(T.top?.pts||0))T.top={s,w:r.mots[0].w,pts:r.pts};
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
 bot(T,s){const jr=T.g==="jr",dic=jr?(T.lv===3?D.com:D.fac):T.lv===3?D.full:D.com;let l=S.coups(T,s,dic).map(ps=>{const r=S.pose(T,ps);return{ps,...r}}).filter(r=>!r.err&&!r.faux.length&&!r.mots.some(m=>VILAIN.test(m.w.toLowerCase())));
  if(!l.length){const h=T.h[s];return T.sac.length>=(jr?1:7)?{ech:mix(h.map((_,i)=>i)).slice(0,Math.min(jr?4:5,T.sac.length))}:{pas:1}}
  l.sort((a,b)=>b.pts-a.pts);
  // « À ton niveau » : le robot vise le score moyen des humains, un peu plus s'il est derrière, un peu moins s'il est devant
  if(jr&&T.lv===2){const o=T.sc.map((_,i)=>i).filter(i=>i!==s),moy=o.reduce((a,i)=>a+(T.nc?.[i]?T.sc[i]/T.nc[i]:11),0)/o.length,ec=T.sc[s]-Math.max(...o.map(i=>T.sc[i])),v=Math.max(4,Math.min(32,moy*.88-ec*.35+R()*6-3));l.sort((a,b)=>Math.abs(a.pts-v)-Math.abs(b.pts-v));return{ps:l[Math.floor(R()*Math.min(3,l.length))].ps}}
  if(jr&&T.lv===1){l.sort((a,b)=>a.pts-b.pts);return{ps:l[Math.floor(l.length*(.12+R()*.45))].ps}}
  if(T.lv===1){const k=l.filter(r=>r.ps.length<=4);l=k.length?k:l;return{ps:l[Math.min(l.length-1,Math.floor(l.length*.12)+Math.floor(R()*l.length*.25))].ps}}
  if(T.lv===3){const reste=r=>{const h=[...T.h[s]];r.ps.forEach(x=>h.splice(h.indexOf(x.j?"?":x.l),1));const v=h.filter(x=>"AEIOU".includes(x)).length;return h.reduce((a,x)=>a+(x==="?"?22:x==="S"?6:x==="E"?2:"QWKVJ".includes(x)?-4:0),0)-Math.abs(v-(h.length-v))*1.5};l=l.slice(0,40).map(r=>({...r,k:r.pts+(T.sac.length?reste(r):0)})).sort((a,b)=>b.k-a.k);return{ps:l[0].ps}}
  return{ps:l[Math.floor(R()*Math.min(3,l.length))].ps}},
 aide(T,s){const f=d=>S.coups(T,s,d).map(ps=>({ps,...S.pose(T,ps)})).filter(r=>!r.err&&!r.faux.length&&!r.mots.some(m=>VILAIN.test(m.w.toLowerCase()))).sort((a,b)=>b.pts-a.pts);return(T.g==="jr"?f(D.fac)[0]:null)||f(D.com)[0]||null}
};
globalThis.ZLETTRES={S};
})();
