// Ajoute à chaque personnage de persos/ une seconde liste de triangles (J), environ trois fois plus courte,
// pour les appareils modestes. Les points restent les mêmes : à relancer après chaque sculpture.
//   npm i meshoptimizer && node atelier/allege.mjs
import{readFileSync,writeFileSync,readdirSync}from'fs';import{MeshoptSimplifier as MS}from'meshoptimizer';
await MS.ready;MS.useExperimentalFeatures=true;const PART={peau:.3,tete:.36,couvre:.4},ECART=.03;
const oct=s=>new Uint8Array(Buffer.from(s,'base64'));
for(const f of readdirSync('persos').filter(f=>f.endsWith('.json'))){const chemin='persos/'+f,d=JSON.parse(readFileSync(chemin,'utf8')),dit=[];
  for(const k in PART){const o=d[k];if(!o)continue;const P=new Int16Array(oct(o.P).buffer),N=new Int8Array(oct(o.N).buffer),C=oct(o.C),I=new Uint32Array(new Uint16Array(oct(o.I).buffer)),n=C.length;
    const F=Float32Array.from(P,v=>v/12000),A=new Float32Array(n*6);
    for(let i=0;i<n;i++){for(let j=0;j<3;j++)A[i*6+j]=N[i*3+j]/127;const c=d.pal[C[i]];for(let j=0;j<3;j++)A[i*6+3+j]=(c>>(16-8*j)&255)/255}
    const[J]=MS.simplifyWithAttributes(I,F,3,A,6,[.25,.25,.25,.8,.8,.8],null,Math.floor(I.length*PART[k]/3)*3,ECART);
    o.J=Buffer.from(Uint16Array.from(J).buffer).toString('base64');dit.push(`${k} ${I.length/3}→${J.length/3}`)}
  const s=JSON.stringify(d);writeFileSync(chemin,s);console.log(f,dit.join('  '),s.length/1024|0,'Ko')}
