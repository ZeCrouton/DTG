// squelette commun (pose d'attache), poids, allègement et écriture
import{writeFileSync}from'fs';import{MeshoptSimplifier as MS}from'meshoptimizer';
import{sm,cone,ell,mir,uni,cut,gonfle,inter,plis,peau}from'./sdf.js';
await MS.ready;
export const L=.48,HY=1.03,PB=.7,PJ=.1;                       // jambe, hauteur de hanche, écart des bras et des jambes
export const lisse=(a,b,x)=>{x=(x-a)/(b-a);x=x<0?0:x>1?1:x;return x*x*(3-2*x)};
export const Y=y=>HY+(y-.97)*1.07;
export function squelette(ep){
  const sh=s=>[s*ep,HY+.55,0],da=s=>[s*Math.sin(PB),-Math.cos(PB),0],dj=s=>[s*Math.sin(PJ),-Math.cos(PJ),0],hi=s=>[s*.095,HY,0];
  const sur=(o,d,t,z=0)=>[o[0]+d[0]*t,o[1]+d[1]*t,z];
  const el=s=>sur(sh(s),da(s),.29),kn=s=>sur(hi(s),dj(s),L);
  // repère d'un avant-bras ou d'un tibia : évalue une forme décrite dans l'os
  const loc=(o,a,f)=>{const c=Math.cos(a),n=Math.sin(a);return(x,y,z)=>{x-=o[0];y-=o[1];return f(x*c+y*n,-x*n+y*c,z-(o[2]||0))}};
  return{ep,sh,el,kn,hi,bras:(s,t,z)=>sur(sh(s),da(s),t,z),jambe:(s,t,z)=>sur(hi(s),dj(s),t,z),avant:(s,f)=>loc(el(s),s*PB,f),tibia:(s,f)=>loc(kn(s),s*PJ,f),da,dj}}
// os : 0 hanches 1 buste 2,3 cuisse/tibia (x<0) 4,5 (x>0) 6,7 bras/avant-bras (x<0) 8,9 (x>0)
export const poids={
  buste:()=>(x,y)=>{const t=lisse(HY-.02,HY+.2,y);return[[1,t],[0,1-t]]},
  haut:(K,tors)=>(x,y,z)=>{const s=x<0?-1:1,o=K.sh(s),d=K.da(s),t=(x-o[0])*d[0]+(y-o[1])*d[1],q=Math.max(0,t),dA=Math.hypot(x-o[0]-d[0]*q,y-o[1]-d[1]*q,z)-.06,w=lisse(-.045,.045,tors(x,y,z)-dA)*lisse(-.05,.075,t),c=lisse(-.065,.065,t-.29),b=lisse(HY-.02,HY+.2,y),i=s<0?6:8;return[[1,(1-w)*b],[0,(1-w)*(1-b)],[i,w*(1-c)],[i+1,w*c]]},
  bas:K=>(x,y)=>{const f=s=>{const o=K.hi(s),d=K.dj(s);return(x-o[0])*d[0]+(y-o[1])*d[1]},k=lisse(-.03,.03,x),R=[];for(const s of[-1,1]){const t=f(s),c=lisse(-.075,.075,t-L),part=s>0?k:1-k,i=s<0?2:4;R.push([i,part*(1-c)],[i+1,part*c])}const w=lisse(-.06,.13,HY-y);R.forEach(r=>r[1]*=w);R.push([0,1-w]);return R},
  os:i=>()=>[[i,1]],
  // jupe : tendue entre les deux cuisses ; cape : pend d'un os à elle
  jupe:()=>(x,y)=>{const k=lisse(-.11,.11,x),w=lisse(-.04,.2,HY-y);return[[2,w*(1-k)],[4,w*k],[0,1-w]]},
  cape:()=>(x,y)=>{const w=lisse(HY+.56,HY+.3,y);return[[12,w],[1,1-w]]}};
export class Perso{constructor(id){this.id=id;this.p={peau:[],tete:[],couvre:[]};this.pal=[];this.dec=[]}
  // f : forme, b : [mini, maxi], h : finesse, tri : triangles visés
  add(grp,f,b,h,col,tri,w,ep,mouche){ep=ep??({peau:.62,tete:.5,couvre:.62}[grp]);const m=peau(f,b[0],b[1],h);if(!m.F.length){console.log('VIDE',this.id,grp,col.toString(16));return}
    const P=new Float32Array(m.P),I=new Uint32Array(m.F);let[idx,err]=MS.simplify(I,P,3,Math.min(I.length,tri*3),.009,[]);const[rem,nb]=MS.compactMesh(idx);
    const o={n:nb,P:new Float32Array(nb*3),N:new Float32Array(nb*3),I:idx,ep,c:this.coul(col),W:[]};
    for(let i=0;i<rem.length;i++){const k=rem[i];if(k==0xffffffff)continue;for(let j=0;j<3;j++){o.P[k*3+j]=P[i*3+j];o.N[k*3+j]=m.N[i*3+j]}}
    if(typeof mouche=='function'){o.M=[];for(let i=0;i<nb;i++){const q=mouche(o.P[i*3],o.P[i*3+1],o.P[i*3+2],o.N[i*3],o.N[i*3+1],o.N[i*3+2]);if(q!==undefined)o.M.push([i,this.coul(q)])}}else if(mouche){const k=this.coul(mouche[0]);o.M=[];for(let i=0;i<nb;i++)if((i*7919)%100<mouche[1])o.M.push([i,k])}
    if(w)for(let i=0;i<nb;i++)o.W.push(w(o.P[i*3],o.P[i*3+1],o.P[i*3+2]));this.p[grp].push(o)}
  coul(col){return this.pal.includes(col)?this.pal.indexOf(col):this.pal.push(col)-1}
  // étiquette plaquée sur une surface
  decal(nom,f,[cx,cy],[w,h],z0,sens,a,wf){const n=8,P=[],U=[],W=[];for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const u=(i/n-.5)*w,v=(j/n-.5)*h,x=cx+(u*Math.cos(a)-v*Math.sin(a))*sens,y=cy+u*Math.sin(a)+v*Math.cos(a);let z=z0;for(let q=0;q<60;q++){const d=f(x,y,z);if(d<.0045)break;z-=sens*d*.8}P.push(x,y,z);U.push(i/n,j/n);W.push(wf(x,y,z))}
    this.dec.push({nom,n,P:P.map(v=>+v.toFixed(4)),U,W:W.map(q=>quatre(q))})}
  ecrit(){const b64=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength).toString('base64'),out={pal:this.pal,dec:this.dec};let tot=0;
    for(const g in this.p){const L_=this.p[g];if(!L_.length)continue;const n=L_.reduce((a,o)=>a+o.n,0),m=L_.reduce((a,o)=>a+o.I.length,0);const P=new Int16Array(n*3),N=new Int8Array(n*3),C=new Uint8Array(n),X=new Uint8Array(n),I=new Uint16Array(m),SI=new Uint8Array(n*4),SW=new Uint8Array(n*4);let v=0,q=0;
      for(const o of L_){for(let i=0;i<o.n*3;i++){P[v*3+i]=Math.round(o.P[i]*12000);N[v*3+i]=Math.round(o.N[i]*127)}C.fill(o.c,v,v+o.n);(o.M||[]).forEach(([i,k])=>C[v+i]=k);X.fill(Math.round(o.ep*200),v,v+o.n);o.W.forEach((w,i)=>quatre(w).forEach(([b,x],j)=>{SI[(v+i)*4+j]=b;SW[(v+i)*4+j]=x}));for(const i of o.I)I[q++]=i+v;v+=o.n}
      if(n>65535)throw'trop';out[g]={P:b64(P),N:b64(N),C:b64(C),X:b64(X),I:b64(I)};if(g=='peau'){out[g].SI=b64(SI);out[g].SW=b64(SW)}tot+=m/3;console.log(this.id,g,n,'sommets',m/3,'triangles')}
    const s=JSON.stringify(out);writeFileSync(`persos/${this.id}.json`,s);console.log(this.id,'total',tot,'triangles',s.length/1024|0,'Ko')}}
function quatre(w){w=w.filter(q=>q[1]>.004).sort((a,b)=>b[1]-a[1]).slice(0,4);const t=w.reduce((a,q)=>a+q[1],0);let r=w.map(([b,x])=>[b,Math.round(x/t*255)]);r[0][1]+=255-r.reduce((a,q)=>a+q[1],0);return r}
/* ---- éléments réutilisables ---- */
export function main(K,s,peauCol,{k=1.12,av=[.046,.044,.029],debut=0}={}){const l=(u,v,n)=>[u*s*k,-.25-n*k,v*k],f=[ell(l(0,.004,.05),[.027*k,.036*k,.041*k])];
  for(let i=0;i<4;i++){const y=.03-i*.0205;f.push(cone(l(.013,y,.074),l(-.012,y-.001,.092),.0118*k,.011*k),cone(l(-.012,y-.001,.092),l(-.031,y-.002,.07),.011*k,.0095*k),cone(l(-.031,y-.002,.07),l(-.024,y-.002,.052),.0095*k,.0085*k))}
  f.push(cone(l(-.012,.032,.03),l(-.033,.036,.06),.0145*k,.0115*k),cone(l(-.033,.036,.06),l(-.03,.02,.084),.0115*k,.0095*k));
  return K.avant(s,uni(.0085*k,...(debut>.1?[cone([0,-debut,0],[0,-.27,0],av[2]*1.06,av[2])]:[cone([0,-debut,0],[0,-.1,.004],av[0],av[1]),cone([0,-.1,.004],[0,-.27,0],av[1],av[2])]),...f))}
export const boiteMain=(K,s)=>{const a=K.bras(s,.26),b=K.bras(s,.29+.4);return[[Math.min(a[0],b[0])-.08,b[1]-.06,-.09],[Math.max(a[0],b[0])+.08,a[1]+.08,.1]]};
// tête : unités d'une tête de 25 cm, posée dans le repère de l'os « tete »
export const KT=1.34,CT=.19;
export const enTete=f=>{const g=(x,y,z)=>f(x/KT,(y-CT)/KT,z/KT)*KT;return g};
export const bT=(a,b)=>[[a[0]*KT,a[1]*KT+CT,a[2]*KT],[b[0]*KT,b[1]*KT+CT,b[2]*KT]];
export function crane({age=0,nez=1,large=1,machoire=1,orbite=1,joue=1,cou=.05}={}){
  const cr=[ell([0,.045,-.014],[.074*large,.08,.092]),ell([0,-.018,.018],[.06*large,.085,.066]),...mir(s=>cone([s*.05*machoire,-.05,0],[s*.016*machoire,-.094,.062],.021,.018)),cone([0,-.06,-.03],[0,-.215,-.03],cou,cou*1.06)];
  const re=[...mir(s=>[ell([s*.045*large,-.012,.055],[.022,.013,.02],s*.35),cone([s*.05,.034,.062],[s*.012,.03,.079],.0105,.011),ell([s*.077*large,0,-.012],[.009,.03,.017],0,.15)]),ell([0,-.092,.069],[.02*machoire,.0155,.017])];
  const nz=[cone([0,.022,.078],[0,-.022,.1],.0085*nez,.0105*nez),ell([0,-.03,.103],[.0125*nez,.0115*nez,.0125*nez]),...mir(s=>ell([s*.0125*nez,-.033,.092],[.0082*nez,.0075*nez,.0105*nez]))];
  let t=cut(uni(.011,uni(.03,...cr),uni(.012,...re),uni(.007,...nz),ell([0,-.0655,.082],[.022,.0065,.0095]),ell([0,-.0745,.081],[.018,.006,.009])),.009,
    ...mir(s=>[ell([s*.03,.011,.088],[.0185,.0135*orbite,.017]),ell([s*.056,-.05,.056],[.012*joue,.024,.012],s*.3),ell([s*.079*large,.002,-.006],[.0045,.017,.009],0,.15)]),...mir(s=>ell([s*.007,-.0405,.0975],[.0035,.0028,.005])),ell([0,-.0702,.093],[.02,.0012,.008]));
  if(age)t=plis(t,[[[0,.065,.07],.035,[0,1,0],330,.0016*age],...mir(s=>[[[s*.062,.004,.05],.016,[s*.3,1,0],420,.0012*age]])]);
  return t}
export{sm,cone,ell,mir,uni,cut,gonfle,inter,plis};

/* ---- atelier commun aux adversaires ---- */
export const surf=(f,x,y,sens=1)=>{let z=sens*.35;for(let i=0;i<120;i++){const d=f(x,y,z);if(d<.001)break;z-=sens*d*.7}return z};
export const min=(...f)=>(x,y,z)=>{let d=1e9;for(const g of f)d=Math.min(d,g(x,y,z));return d};
export const max=(...f)=>(x,y,z)=>{let d=-1e9;for(const g of f)d=Math.max(d,g(x,y,z));return d};
export const chaine=(k,pts,r,fz=1)=>uni(k,...pts.slice(1).map((b,i)=>cone(pts[i],b,r[i],r[i+1],fz)));
export const boite=(p,m)=>[p.reduce((a,q)=>a.map((v,i)=>Math.min(v,q[i]-m)),[9,9,9]),p.reduce((a,q)=>a.map((v,i)=>Math.max(v,q[i]+m)),[-9,-9,-9])];
export function atelier(id,ep){const p=new Perso(id),K=squelette(ep),E=(c,r,...a)=>ell([c[0],Y(c[1]),c[2]],r,...a);
  const t=(f,a,b,h,c,n,e)=>p.add('tete',enTete(f),bT(a,b),h*1.34,c,n,null,e);
  const co=(f,a,b,h,c,n,e)=>{const[A,B]=bT(a,b);A[1]-=.3;B[1]-=.3;const g=enTete(f);p.add('couvre',(x,y,z)=>g(x,y+.3,z),[A,B],h*1.34,c,n,null,e)};
  const fil=(pts,r,h,c,n,e=0)=>{const[a,b]=boite(pts,Math.max(...r)+.004);t(chaine(.003,pts,r),a,b,h,c,n,e)};
  return{p,K,E,t,co,fil}}
export function yeux(A,{lid,iris=0x15121a,ouv=1,poil,sourcil=[[.013,.033],[.034,.041],[.054,.034]],ep=.0048,liner}={}){const{t,fil}=A;
  for(const s of[1,-1]){t(ell([s*.0305,.0092,.0705],[.0152,.0132*ouv,.0152]),[s*.0305-.02,-.01,.05],[s*.0305+.02,.03,.095],.0023,0xf4eee2,110,0);t(ell([s*.0292,.0085,.0843],[.0066,.0074,.0034]),[s*.029-.01,-.002,.076],[s*.029+.01,.02,.092],.0013,iris,60,0);t(ell([s*.0268,.0115,.0876],[.0017,.0017,.001]),[s*.0268-.004,.008,.084],[s*.0268+.004,.015,.091],.0008,0xffffff,12,0);
    const h=.0148*ouv;fil([[s*.0135,.0095+h*.35,.0845],[s*.0245,.0095+h*.78,.0878],[s*.037,.0095+h*.72,.0852],[s*.0475,.0095+h*.15,.0755]],[.003,.0043,.0042,.003],.0018,lid,150,.08);
    if(liner!==undefined)fil([[s*.0145,.009+h*.18,.0868],[s*.025,.009+h*.52,.0905],[s*.038,.009+h*.45,.0868],[s*.054,.0165,.0725]],[.0012,.0018,.002,.0012],.0012,liner,90);
    fil([[s*.0155,.0025,.0832],[s*.029,-.0045*ouv,.0862],[s*.044,.0035,.0775]],[.0016,.0022,.0016],.0014,lid,80);
    fil(sourcil.map(([x,y],i)=>[s*x,y,[.0925,.0885,.0735][i]]),[ep,ep*.95,ep*.45],.0019,poil,150,.1)}}
export function levres(A,cr,col,{l=.021,y=-.0675,e=1,sourire=0}={}){const pt=(x,dy)=>[x,y+dy+sourire*(x/l)**2,surf(cr,x,y+dy+sourire*(x/l)**2)];
  A.fil([pt(-l,0),pt(-l*.45,.0045*e),pt(0,.0032*e),pt(l*.45,.0045*e),pt(l,0)],[.0012,.0036*e,.0034*e,.0036*e,.0012],.0016,col,170);A.fil([pt(-l*.85,-.0015),pt(-l*.4,-.0068*e),pt(l*.4,-.0068*e),pt(l*.85,-.0015)],[.0012,.0046*e,.0046*e,.0012],.0016,col,150);
  const q=x=>{const v=pt(x,-.001);v[2]+=.0032;return v};A.fil([q(-l*1.05),q(-l*.4),q(l*.4),q(l*1.05)],[.0008,.0011,.0011,.0008],.001,0x3a1512,70)}
export function soulier(A,s,col,sem,{talon=0,haut=0,g=1,tri=450}={}){const{p,K}=A,o=s<0?10:11,c=K.jambe(s,L*2+.03),b=[[c[0]-.12*g,-.07,-.17*g],[c[0]+.12*g,.12+haut,.25*g]],w=poids.os(o);
  if(talon){p.add('peau',K.tibia(s,uni(.018,cone([0,-L+.012,-.03],[s*.004,-L-.038,.075],.031,.029),cone([s*.004,-L-.038,.075],[s*.008,-L-.044,.13],.03,.017))),b,.0062,col,460,w);p.add('peau',K.tibia(s,cone([0,-L+.0,-.042],[0,-L-.062,-.05],.016,.0075)),b,.0055,col,110,w);return}
  p.add('peau',K.tibia(s,uni(.028,cone([0,-L-.018*g,-.045*g],[s*.012,-L-.034,.125*g],.046*g,.042*g),...(haut?[cone([0,-L-.01,-.012],[0,-L+haut,-.012],.054*g,.056*g)]:[ell([0,-L+.002,-.008],[.05*g,.05,.068*g])]))),b,.0074,col,tri,w);
  if(sem!==undefined)p.add('peau',K.tibia(s,uni(.01,cone([0,-L-.06,-.05*g],[s*.013,-L-.06,.132*g],.0485*g,.0455*g))),b,.0088,sem,200,w)}
