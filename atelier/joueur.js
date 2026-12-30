import{Perso,squelette,poids,main,boiteMain,crane,enTete,bT,L,HY,Y,cone,ell,mir,uni,cut,gonfle,inter,plis}from'./corps.js';
const p=new Perso('joueur'),K=squelette(.222),BL=0xe4dac8,SO=0x2c2b36,RO=0xe2412a,PE=0xc98e68,CV=0x2a1d1b;
const k=1.06,E=(c,r,...a)=>ell([c[0]*k,Y(c[1]),c[2]*k],r.map(v=>v*k),...a);
// carrure de sportif : dos en V, omoplates, taille serrée
const buste=[E([0,1.385,-.004],[.2,.175,.12]),E([0,1.17,.0],[.146,.2,.104]),E([0,1.0,0],[.148,.1,.112]),...mir(s=>cone([s*.055,Y(1.565),-.022],K.sh(s),.056,.072)),...mir(s=>E([s*.095,1.41,-.055],[.075,.095,.058],s*.2)),...mir(s=>E([s*.085,1.4,.05],[.085,.07,.058]))];
const tors=uni(.05,...buste),wH=poids.haut(K,tors);
const blou=plis(uni(.045,...buste,...mir(s=>[cone(K.sh(s),K.el(s),.074,.062),cone(K.el(s),K.bras(s,.5),.062,.05)])),[...mir(s=>[[K.el(s),.085,[s*.64,-.76,.2],90,.009],[K.bras(s,.09),.075,[s*.5,-.9,-.4],80,.007],[K.bras(s,.45),.07,[s*.64,-.76,0],100,.006],[[s*.13,Y(1.26),-.08],.09,[s*.5,1,0],70,.005]]),[[0,Y(1.05),-.1],.13,[.25,1,0],85,.0075],[[0,Y(1.07),.1],.12,[-.3,1,0],80,.006]]);
p.add('peau',blou,[[-.6,.95,-.22],[.6,1.75,.22]],.0098,BL,3200,wH);
// empiècement d'épaules, liseré, ceinture, poignets, bandes
const bande=(f,e,g)=>inter(gonfle(f,e),g,.003),B=[[-.6,.95,-.22],[.6,1.78,.22]];
const li=(x,y,z)=>Y(1.462)-.02*Math.cos(x*9)-y;
p.add('peau',inter(bande(blou,.0055,li),(x,y,z)=>Math.abs(x)-.262-(1.62-y)*.25,.003),[[-.34,1.5,-.2],[.34,1.76,.2]],.0082,SO,1500,wH);
p.add('peau',inter(bande(blou,.0075,(x,y,z)=>Math.abs(li(x,y,z)+.004)-.0065),(x,y,z)=>Math.abs(x)-.262-(1.62-y)*.25,.002),[[-.34,1.48,-.2],[.34,1.6,.2]],.0062,RO,900,wH,0);
p.add('peau',inter(gonfle(uni(.05,E([0,1.0,0],[.15,.1,.112]),E([0,1.17,0],[.146,.2,.104])),.007),(x,y,z)=>Math.abs(y-Y(.985))-.028,.008),[[-.22,.98,-.18],[.22,1.12,.18]],.0085,SO,520,poids.buste());
for(const s of[1,-1]){const c=K.bras(s,.51),a=K.bras(s,.17),bx=(q,r)=>[[q[0]-r,q[1]-r,-r],[q[0]+r,q[1]+r,r]],o=K.sh(s),d=K.da(s),T=(x,y)=>(x-o[0])*d[0]+(y-o[1])*d[1];
 p.add('peau',K.avant(s,uni(.01,cone([0,-.205,0],[0,-.245,0],.052,.044))),bx(c,.1),.0075,SO,240,wH);
 for(const[t0,e,q]of[[.165,.016,RO],[.2,.006,SO]])p.add('peau',inter(gonfle(blou,.0055),(x,y,z)=>Math.max(Math.abs(T(x,y)-t0)-e,.1-Math.abs(x)-.0),.002),bx(a,.12),.0066,q,420,wH,0);
 p.add('peau',main(K,s,PE,{debut:.18}),boiteMain(K,s),.0052,PE,1100,poids.os(s<0?7:9))}
p.add('peau',cut(uni(.02,cone([0,Y(1.54),-.026],[0,Y(1.638),-.032],.1,.088)),.004,cone([0,Y(1.4),-.026],[0,Y(1.75),-.03],.068,.068),(x,y,z)=>Math.max(Math.abs(x)-(Y(1.645)-y)*.5,-z)),[[-.13,Y(1.43),-.15],[.13,Y(1.74),.1]],.0064,RO,560,poids.os(1));
const J=K.jambe,pant=plis(uni(.045,E([0,.985,-.004],[.15,.09,.116]),...mir(s=>[E([s*.07,.945,-.05],[.075,.075,.07]),cone(J(s,.02),J(s,.46,.012),.094,.063),E([s*.115,.75,.02],[.07,.13,.075]),cone(J(s,.46,.012),J(s,.62,-.02),.062,.062),cone(J(s,.62,-.02),J(s,.88,-.005),.062,.046)])),
 mir(s=>[[J(s,.48,-.04),.09,[.2*s,1,-.4],75,.009],[J(s,.86,0),.07,[.1,1,.2],115,.0075],[[s*.06,Y(.9),-.08],.09,[.8*s,.9,0],70,.0075],[J(s,.2,.03),.1,[.6*s,.8,0],60,.004]]));
p.add('peau',pant,[[-.28,.06,-.18],[.28,1.15,.18]],.0098,SO,2500,poids.bas(K));
for(const s of[1,-1]){const o=s<0?10:11,c=J(s,L*2+.03),b=[[c[0]-.1,-.06,-.14],[c[0]+.1,.18,.23]];
 p.add('peau',K.tibia(s,uni(.025,cone([0,-L-.02,-.045],[s*.012,-L-.034,.13],.044,.04),cone([0,-L-.015,-.015],[0,-L+.05,-.012],.05,.052),ell([0,-L+.02,-.055],[.03,.045,.02]))),b,.0074,RO,560,poids.os(o));
 p.add('peau',K.tibia(s,uni(.01,cone([0,-L-.06,-.052],[s*.013,-L-.06,.135],.0485,.044))),b,.009,0xefe6d6,200,poids.os(o));
 p.add('peau',K.tibia(s,uni(.003,...[0,1,2].map(i=>cone([-.02,-L+.022-i*.012,.045+i*.018],[.02,-L+.022-i*.012,.045+i*.018],.0055,.0055)))),b,.0045,0xefe6d6,150,poids.os(o),0)}
p.decal('numero',blou,[0,Y(1.255)],[.25,.25],-.3,-1,0,poids.buste());
/* tête : coupe courte dégradée, nuque dégagée */
const t=(f,a,b,h,c,n,e)=>p.add('tete',enTete(f),bT(a,b),h*1.34,c,n,null,e),cr=crane({cou:.049,machoire:1.1});
t(cr,[-.1,-.225,-.125],[.1,.135,.135],.0038,PE,2500);
const front=(x,y,z)=>(z<-.045?-.086:z<0?.052+z*3.07:.052+z*.1)-y;
t(inter(gonfle(uni(.02,ell([0,.045,-.014],[.074,.08,.092]),ell([0,-.01,-.03],[.064,.085,.07]),cone([0,-.06,-.045],[0,-.1,-.035],.05,.05)),.0045),(x,y,z)=>Math.max(front(x,y,z),z-.062),.004),[-.1,-.13,-.13],[.1,.15,.09],.0042,0x3a2a26,800);
const meches=[];for(let i=0;i<46;i++){const a=i*2.399,r=Math.sqrt(i/46)*.066,x=Math.cos(a)*r,z=Math.sin(a)*r*1.18-.006,y=.045+.08*Math.sqrt(Math.max(.05,1-(x/.078)**2-((z+.014)/.098)**2));meches.push(cone([x,y-.004,z],[x*1.12+.007,y+.013+(z>.02?.008:0),z+.017],.0115,.0032))}
t(uni(.009,ell([0,.062,-.012],[.073,.072,.088]),...meches),[-.1,.04,-.125],[.105,.175,.115],.0036,CV,1500);
/* masque neutre : porcelaine blanche, deux fentes, une bouche calme, un trait rouge ; sangle visible de dos */
const coque=(q,r)=>inter(cut(ell([0,-.01,.03],[.084,.108,.104]),.002,ell([0,-.01,.026],[.076,.1,.1])),(x,y,z)=>.062-z,.003);
const face=coque();
t(face,[-.095,-.13,.055],[.095,.11,.145],.0026,0xf4f1ea,900);
const sur=(f,e)=>inter(gonfle(face,e),f,.0006),av=(x,y,z)=>.08-z;
for(const s of[1,-1])t(sur(inter(ell([s*.032,.012,.12],[.022,.0075,.05]),av,.001),.0018),[s*.032-.028,-.002,.08],[s*.032+.028,.028,.145],.0014,0x15121a,120,0);
t(sur(inter(ell([0,-.06,.115],[.026,.0032,.05]),av,.001),.0018),[-.032,-.07,.08],[.032,-.05,.14],.0012,0x15121a,60,0);
t(sur(inter(ell([.032,-.018,.115],[.0038,.022,.05]),av,.001),.0018),[.024,-.044,.08],[.04,.008,.145],.0012,RO,60,0);
t(inter(cut(ell([0,.006,-.006],[.091,.106,.108]),.002,ell([0,.006,-.006],[.082,.097,.099])),(x,y,z)=>Math.max(Math.abs(y-.016)-.007,z-.07),.002),[-.1,0,-.125],[.1,.032,.075],.0028,SO,260);
p.ecrit();
