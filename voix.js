// Blind test à la voix : écouter le micro, reconnaître une réponse même mal prononcée, et tenir la table. Aucun affichage.
(()=>{
// ============================== RECONNAÎTRE UNE RÉPONSE ==============================
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]};
const plat=s=>String(s||"").toLowerCase().replace(/œ/g,"oe").replace(/ç/g,"ss").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/&|\+/g," et ").replace(/\$/g,"s").replace(/(\w)\.(?=\w\b)/g,"$1").replace(/[^a-z0-9]+/g," ").trim();
const VIDES=new Set("le la les l un une the a an de du des d et and".split(" "));
// Nombres : « 99 » peut s'entendre en français ou en anglais
const FR=["zero","un","deux","trois","quatre","cinq","six","sept","huit","neuf","dix","onze","douze","treize","quatorze","quinze","seize"],FD=["","dix","vingt","trente","quarante","cinquante","soixante","soixante","quatre vingt","quatre vingt"];
const EN="zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" "),ED=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
const enFr=n=>n<17?FR[n]:n<20?"dix "+FR[n-10]:n<100?FD[n/10|0]+([7,9].includes(n/10|0)?" "+enFr(n%10+10):n%10?" "+FR[n%10]:""):n<1000?(n>199?FR[n/100|0]+" ":"")+"cent"+(n%100?" "+enFr(n%100):""):n<1e4?(n>1999?FR[n/1000|0]+" ":"")+"mille"+(n%1000?" "+enFr(n%1000):""):String(n);
const enEn=n=>n<20?EN[n]:n<100?ED[n/10|0]+(n%10?" "+EN[n%10]:""):n<1000?EN[n/100|0]+" hundred"+(n%100?" "+enEn(n%100):""):String(n);
const nombres=s=>/\d/.test(s)?[s,s.replace(/\d+/g,n=>" "+enFr(+n)+" "),s.replace(/\d+/g,n=>" "+enEn(+n)+" ")].map(x=>x.replace(/\s+/g," ").trim()):[s];
// Écriture au son : le micro écoute en français, il écrit donc l'anglais comme il peut
const son=w=>{let x=w;for(const[a,b]of SONS)x=x.replace(a,b);return x};
const SONS=[[/^(kn|gn|wr|ps)(?=[aeiou])/,m=>m[1]],[/eaux?|aux?/g,"o"],[/ph/g,"f"],[/sch|sh|ch|tj/g,"C"],[/ght/g,"t"],[/th/g,"t"],[/^wh/,"w"],[/qu|q|ck/g,"k"],[/c(?=[eiy])/g,"s"],[/c/g,"k"],[/gu(?=[ei])/g,"g"],[/g(?=[eiy])/g,"j"],[/ill(?=[aeo])/g,"i"],[/oeu|eu/g,"e"],[/oo|ou|w/g,"u"],[/oi|oy/g,"ua"],[/ee|ea|ie|ei/g,"i"],[/ai|ay|ey/g,"e"],[/y/g,"i"],[/m(?=[bp])/g,"n"],[/x$/,""],[/x/g,"ks"],[/z/g,"s"],[/h/g,""],[/(.)\1+/g,"$1"],[/(..)(er|es|ent|ed)$/,"$1e"],[/(..[^aeiou])e$/,"$1"],[/(...)[stdp]$/,"$1"]];
const osd=s=>s.replace(/b/g,"p").replace(/v/g,"f").replace(/d/g,"t").replace(/g/g,"k").replace(/j/g,"C").replace(/m/g,"n").replace(/[aeiou]/g,""); // les consonnes seules, sourdes et sonores confondues
const forme=mots=>{const m=mots.filter(w=>!VIDES.has(w)),l=m.length?m:mots,s=l.map(son).join("");return{l:l.join(""),s,o:osd(s),n:l.length}};
// a : la bonne réponse, b : ce qu'on a entendu
const pareil=(a,b)=>{if(!a.l||!b.l)return false;const n=a.l.length;if(a.l===b.l)return true;if(n<4)return n>2&&a.s.length>2&&a.s===b.s;
 if(lev(a.l,b.l)<=Math.floor((n-1)/5))return true;const k=a.s.length;if(k<4)return a.s===b.s&&k>2;const d=lev(a.s,b.s);if(d<=(k<6?0:Math.floor(k/4.5)))return true;
 const o=a.o.length;return o>3&&d<=k*.36&&lev(a.o,b.o)<=(o<5?0:Math.floor(o/5))};
// La réponse est-elle quelque part dans la phrase ?
// strict : pour un nom de famille seul ou un surnom, qui doit s'entendre sans doute possible
const dedans=(rep,dits,strict)=>{for(const r of nombres(plat(rep))){const m=r.split(" ").filter(Boolean);if(!m.length)continue;const cibles=[forme(m)],tot=cibles[0].l.length;
  // un long titre presque complet suffit
  for(let i=0;i<m.length;i++)for(let j=i+2;j<=m.length;j++)if(j-i<m.length){const f=forme(m.slice(i,j));if(f.n>1&&f.l.length>7&&f.l.length>=tot*(i||f.n<3?.62:.5))cibles.push(f)}
  for(const d of dits)for(const v of nombres(plat(d))){const w=v.split(" ").filter(Boolean);if((strict||tot<4)&&tot<5&&w.length>4)continue;if(strict){const a=cibles[0];for(let i=0;i<w.length;i++)for(let j=i+1;j<=Math.min(w.length,i+m.length+1);j++){const f=forme(w.slice(i,j));if(f.l===a.l||f.s===a.s&&a.s.length>3||a.l.length>7&&lev(a.l,f.l)<2)return true}continue}
   for(let i=0;i<w.length;i++)for(let j=i+1;j<=Math.min(w.length,i+m.length+3);j++){const f=forme(w.slice(i,j));for(const c of cibles)if(Math.abs(f.l.length-c.l.length)<=3+c.l.length*.4&&pareil(c,f))return true}}}
 return false};
// Un nom de famille suffit après un prénom connu ; quelques surnoms
const PRE=new Set("johnny jean jacques michel edith celine claude joe alain francis charles serge georges renaud patrick mylene vanessa daniel florent eddy nino gilbert christophe etienne philippe laurent hugues herve nicole nicolas julien pierre pascal thierry julie jeanne france sylvie dalida mireille michael george elton david freddie bruce phil paul john kim cyndi suzanne bonnie whitney mariah britney ricky robbie amy avril lou will bob bruno ed justin katy lady stevie tina bryan alice frank bing brenda bobby jose tino ginette andy ariana jenifer lorie clara slimane kendji amel calogero gerard eric louis ray elvis bernard yves enrico gerard pharrell taylor billie lana olivia miley selena dua adele".split(" ")),
 SURNOMS={"johnny hallyday":["johnny"],"celine dion":["celine"],"mylene farmer":["mylene"],"britney spears":["britney"],"michael jackson":["mickael jackson"],m:["mathieu chedid","matthieu chedid","aime","emme"],"a ha":["aha"],"ac dc":["acdc","assez dessert"],iam:["i am","ayam"],"113":["un un trois","cent treize"],l5:["elle cinq","les l5","l cinq"],"les rita mitsouko":["rita mitsouko"],"daft punk":["daft"],"the b 52 s":["b 52","les b 52"],"partenaire particulier":[],"lady gaga":["gaga"],"tonton david":[],"the rolling stones":["les stones","stones"],"the beatles":["beatles","les beatles"],"george michael":["wham"],wham:["george michael"],"jackson 5":["jackson five"]};
const auteurs=by=>{const p=plat(by),l=[],nom=[...(SURNOMS[p]||[])];if(!p)return{l,nom};l.push(by,...String(by).split(/\s*(?:&|,|\bet\b|\bfeat\.?|\bft\.?|\band\b|\bavec\b)\s*/i).filter(x=>plat(x).length>3));for(const x of l){const w=plat(x).split(" ");if(w.length>1&&PRE.has(w[0])&&w.at(-1).length>3)nom.push(w.at(-1))}const net=x=>plat(x).length<4||/\d/.test(x);return{l:[...new Set(l)].filter(x=>!net(x)),nom:[...nom,...l.filter(net)]}};
const titres=s=>{const t=s.t||"",b=plat(s.by),nu=t.replace(/\s*[([].*?[)\]]/g,"").trim();return[...new Set([t,nu,...(s.a||[]).filter(x=>plat(x)!==b)])].filter(x=>plat(x))};
// dits : plusieurs écritures possibles de la même phrase. Rend {t: titre trouvé, a: chanteur trouvé}
const juge=(dits,s)=>{const d=(dits||[]).map(x=>String(x).slice(0,200)).slice(0,6);const{l,nom}=auteurs(s.by);return{t:titres(s).some(x=>dedans(x,d)),a:l.some(x=>dedans(x,d))||nom.some(x=>dedans(x,d,1))}};

// ============================== LA TABLE ==============================
// Le téléphone qui passe la musique tient la partie et juge. rep : x titre ou chanteur, t titre, a chanteur, ta les deux.
// ec : qui parle en ce moment, es : essais ratés, pa : ceux qui passent, off : ceux qui sont partis, di : ce qui a été dit
const ESSAIS=3,now=()=>Date.now();
const B={ESSAIS,
 neuf:o=>({rep:"x",len:10,hs:0,src:"mel",th:"",...o,r:1,no:1,ph:"pret",sc:Array(o.n).fill(0),ec:{},es:{},pa:[],off:[],di:[],par:{},win:null,so:null}),
 // Peut-il encore répondre ?
 libre:(T,s)=>s>=0&&T.ph==="joue"&&!T.pa.includes(s)&&(T.es[s]||0)<ESSAIS,
 fini(T,q){T.ph="res";T.ec={};T.di=T.di.slice(-6);const s=q.chanson()||{t:""};T.so={t:s.t,by:s.by||""}},
 // Titre seul ou chanteur seul : le micro du gagnant reste ouvert, il peut encore dire l'autre moitié
 gagne(T,s,j,q){const w=T.win={s,t:j.t,a:j.a,p:j.t&&j.a?2:1,h:now()},parle=T.ec[s];T.sc[s]+=w.p;B.fini(T,q);if(parle&&w.p<2&&T.rep==="x"&&T.so.by)T.ec[s]=now()},
 tous(T,q){if(T.sc.every((_,s)=>T.off.includes(s)||!B.libre(T,s)))B.fini(T,q)},
 // q : {chanson()} donne le morceau en cours, connu du seul téléphone qui mène
 act(T,s,a,q){
  if(a.go){if(a.go!==T.no)return false;if(T.ph==="pret"){if(s!==T.hs)return false;T.ph="joue";return true}if(T.ph!=="res")return false;T.no++;T.r++;T.ec={};T.es={};T.pa=[];T.di=[];T.par={};T.win=null;T.so=null;T.ph=T.r>T.len?"over":"joue";return true}
  if(a.no!==T.no)return false;
  if(s===T.hs&&a.voir&&T.ph==="joue"){B.fini(T,q);return true}
  if(s===T.hs&&a.cor!=null&&T.ph==="res"){if(T.win)T.sc[T.win.s]-=T.win.p;T.win=a.cor<0?null:{s:a.cor,t:true,a:false,p:T.rep==="ta"?2:1,m:1};if(T.win)T.sc[a.cor]+=T.win.p;return true}
  if(s<0||s>=T.sc.length)return false;
  if(a.p){if(!B.libre(T,s))return false;T.pa.push(s);delete T.ec[s];B.tous(T,q);return true}
  if(a.e){if(!B.libre(T,s))return false;T.ec[s]=now();return true}
  if(a.n){if(!T.ec[s])return false;delete T.ec[s];return true}
  if(Array.isArray(a.d)){
   // Le gagnant a encore quelques secondes pour ajouter ce qui manque
   if(T.ph==="res"){const w=T.win;if(!w||w.s!==s||w.m||w.p>1||T.rep!=="x"||now()-w.h>6000)return false;const j=juge(a.d,q.chanson()),fin=a.f&&T.ec[s];if(a.f)delete T.ec[s];if(!(w.t||j.t)||!(w.a||j.a))return!!fin;w.t=w.a=true;w.p=2;T.sc[s]++;delete T.ec[s];return true}
   if(!B.libre(T,s))return false;const c=q.chanson();if(!c)return false;const j=juge(a.d,c),seul=!plat(c.by),p=T.rep==="ta"?T.par[s]:null;if(p){j.t||=p.t;j.a||=p.a}
   if(seul||T.rep==="t"?j.t:T.rep==="a"?j.a:T.rep==="ta"?j.t&&j.a:j.t||j.a){B.gagne(T,s,T.rep==="t"?{t:true}:T.rep==="a"&&!seul?{a:true}:j,q);return true}
   const x=String(a.d[0]||"").trim().slice(0,60),mi=T.rep==="ta"&&(j.t||j.a);
   if(!a.f){const nv=!T.ec[s]&&!a.w;if(!a.w)T.ec[s]=now();return nv}
   delete T.ec[s];if(!x)return true;if(mi){const neuf=!p||p.t!==j.t||p.a!==j.a;T.par[s]={t:j.t,a:j.a};T.di.push({s,x,mi:j.t?"t":"a"});if(neuf)return true}else T.di.push({s,x});
   T.es[s]=(T.es[s]||0)+1;B.tous(T,q);return true}
  return false},
 // Un téléphone éteint en pleine réponse ne doit pas bloquer la musique
 vieux(T){let k=0;for(const s in T.ec)if(now()-T.ec[s]>14000){delete T.ec[s];k=1}return k},
 tour:()=>-1};

// ============================== LE MICRO ==============================
const SR=globalThis.SpeechRecognition||globalThis.webkitSpeechRecognition,UA=globalThis.navigator?.userAgent||"",
 IOS=/iP(hone|ad|od)/.test(UA)||globalThis.navigator?.platform==="MacIntel"&&navigator.maxTouchPoints>1,VS=+(UA.match(/Version\/(\d+)/)||[])[1];
const M={ok:!!SR,ios:IOS,
 // iOS 27 : après une première écoute, le micro n'entend plus rien (WebKit 321436). Une courte phrase dite par le téléphone juste avant le réveille,
 // à condition de ne jamais couper une écoute en route.
 amorce:IOS&&!(VS<27),
 cur:null,reste:null,sourd:0,
 // o : {pret(), texte(phrases), fin(raison, phrases)} ; raison vide si tout va bien
 parle(o){if(M.cur)return false;const c=M.cur={vif:true,mots:[]};
  const fini=c.fini=r=>{if(!c.vif)return;c.vif=false;clearTimeout(c.t1);clearTimeout(c.t2);if(M.cur===c)M.cur=null;M.sourd=c.mots.length?0:M.sourd+(["","muet","no-speech","aborted"].includes(r));o.fin(c.mots.length?"":r||"no-speech",c.mots)};
  if(!SR){setTimeout(()=>fini("absent"));return true}
  if(M.reste&&M.amorce){setTimeout(()=>fini("occupe"));return true}
  const va=()=>{if(!c.vif)return;let r;try{r=new SR}catch{return fini("absent")}c.r=r;r.lang="fr-FR";r.interimResults=true;r.continuous=false;r.maxAlternatives=5;
   r.onstart=()=>{if(c.vif)o.pret()};
   r.onresult=e=>{if(!c.vif)return;const l=[];for(let i=0;i<5;i++){let t="";for(const x of e.results)t+=" "+(x[Math.min(i,x.length-1)]?.transcript||"");t=t.replace(/\s+/g," ").trim();if(t&&!l.includes(t))l.push(t)}if(l.length){c.mots=l;o.texte(l)}};
   r.onerror=e=>{c.err=e.error};r.onend=()=>{if(M.reste===r)M.reste=null;fini(c.err||"")};
   try{r.start()}catch{return fini("occupe")}M.reste=r;
   c.t2=setTimeout(()=>{if(!M.amorce)try{r.stop()}catch{}c.t2=setTimeout(()=>{if(M.reste===r&&!M.amorce)M.reste=null;fini("muet")},800)},10000)};
  const sy=globalThis.speechSynthesis;if(M.reste)c.t1=setTimeout(va,400);else if(!M.amorce||!sy)va();else{let p=0;const f=()=>{if(!p){p=1;va()}},u=new SpeechSynthesisUtterance("Vas-y, je t'écoute");u.lang="fr-FR";u.onend=f;u.onerror=f;c.u=u;try{sy.cancel();sy.speak(u)}catch{f()}c.t1=setTimeout(f,3500)}
  return true},
 // Fin d'écoute demandée par le jeu
 coupe(){const c=M.cur;if(!c)return;if(!M.amorce)try{c.r?.abort()}catch{}c.mots=[];c.vif=false;clearTimeout(c.t1);clearTimeout(c.t2);M.cur=null}};
globalThis.ZVOIX={B,M,juge,dedans,son,plat};
})();
