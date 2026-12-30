import{atelier,poids,main,boiteMain,crane,yeux,levres,soulier,surf,min,max,chaine,L,HY,Y,cone,ell,mir,uni,cut,gonfle,inter,plis}from'./corps.js';
// Nadia, réparatrice de vélos : salopette verte sur maillot jaune, casquette à l'envers, queue de cheval
const A=atelier('nadia',.186),{p,K,E,t,co,fil}=A,PE=0x9c6242,VE=0x1f7f70,JA=0xf2b632,NO=0x232028,RO=0xe2412a,IV=0xefe6d6,CH=0x1d1416;
const buste=[E([0,1.39,-.006],[.155,.152,.102]),E([0,1.17,0],[.114,.17,.086]),E([0,1.0,-.006],[.146,.1,.112]),...mir(s=>cone([s*.045,Y(1.56),-.018],K.sh(s),.044,.055)),...mir(s=>E([s*.06,1.365,.062],[.055,.052,.046]))];
const tors=uni(.05,...buste),wH=poids.haut(K,tors);
const haut=uni(.04,...buste,...mir(s=>[cone(K.sh(s),K.el(s),.052,.042),ell(K.bras(s,.1,.008),[.052,.07,.05],s*.7),cone(K.el(s),K.bras(s,.55),.042,.028)]),cone([0,Y(1.55),-.018],[0,Y(1.62),-.022],.05,.046));
p.add('peau',cut(haut,.006,(x,y,z)=>y-Y(1.16)),[[-.56,1.1,-.17],[.56,1.78,.17]],.0088,PE,2300,wH);
p.add('peau',inter(gonfle(haut,.006),(x,y,z)=>Math.max(Y(1.17)-y,Math.abs(x)-K.sh(1)[0]-.08,y-Y(1.6)+Math.max(0,.07-Math.abs(x))*.9),.004),[[-.34,1.1,-.18],[.34,1.72,.18]],.0082,JA,1700,wH,.45);
// salopette : bavette, bretelles, poches
p.add('peau',inter(gonfle(tors,.015),(x,y,z)=>Math.max(y-Y(1.36),Y(1.02)-y,Math.abs(x)-.09-Math.max(0,Y(1.17)-y),-z),.004),[[-.2,1.0,-.02],[.2,1.45,.19]],.007,VE,800,poids.buste(),.45);
for(const s of[1,-1]){p.add('peau',inter(gonfle(tors,.017),(x,y,z)=>Math.max(Math.abs(x-s*.075)-.017,Y(1.3)-y),.003),[[s*.075-.04,1.34,-.17],[s*.075+.04,1.68,.19]],.0058,VE,320,poids.buste(),.3);
 const z=surf(tors,s*.07,Y(1.34))+.02;p.add('peau',ell([s*.07,Y(1.34),z],[.013,.013,.008]),[[s*.07-.02,Y(1.34)-.02,z-.02],[s*.07+.02,Y(1.34)+.02,z+.02]],.004,0xd9a93a,60,poids.buste(),.15)}
const J=K.jambe,pant=plis(uni(.04,E([0,.99,-.006],[.15,.1,.116]),...mir(s=>[E([s*.068,.95,-.045],[.074,.076,.07]),cone(J(s,.02),J(s,.46,.01),.09,.058),cone(J(s,.46,.01),J(s,.74,-.012),.058,.052)])),mir(s=>[[J(s,.47,.0),.07,[.2*s,1,.4],110,.005]]));
p.add('peau',cut(pant,.006,(x,y,z)=>Y(1.085)-y),[[-.27,.2,-.18],[.27,1.16,.18]],.0092,VE,2200,poids.bas(K));
p.add('peau',uni(.03,...mir(s=>[cone(J(s,.66),J(s,.9,-.004),.043,.028),ell(J(s,.68,-.02),[.042,.08,.044],s*.1)])),[[-.28,.06,-.12],[.28,.5,.12]],.0078,PE,900,poids.bas(K));
for(const s of[1,-1]){p.add('peau',main(K,s,PE,{k:1,av:[.031,.03,.026],debut:.24}),boiteMain(K,s),.0048,PE,1000,poids.os(s<0?7:9));soulier(A,s,RO,IV,{haut:.1,g:1.04,tri:560})}
{const q=K.bras(-1,.52);p.add('peau',inter(gonfle(haut,.006),(x,y,z)=>Math.hypot(x-q[0],y-q[1])-.028,.003),[[q[0]-.07,q[1]-.07,-.08],[q[0]+.07,q[1]+.07,.08]],.0048,NO,200,wH,.3)}
const cr=crane({nez:1,large:.98,machoire:.93,cou:.039,joue:1});t(cr,[-.1,-.225,-.125],[.1,.135,.135],.0037,PE,2400);
yeux(A,{lid:0x6a3c28,ouv:1,poil:CH,ep:.0042,sourcil:[[.013,.033],[.035,.045],[.055,.038]],liner:0x15121a});levres(A,cr,0x8a3a34,{l:.021,y:-.067,e:1.2,sourire:.004});
t(inter(gonfle(uni(.02,ell([0,.045,-.014],[.0705,.08,.092]),ell([0,-.01,-.035],[.063,.078,.064])),.0035),(x,y,z)=>Math.max((z<-.045?-.05:z<0?.056+z*2.35:.056+z*.12)-y,z-.06),.003),[-.1,-.09,-.13],[.1,.15,.09],.0043,CH,700,.2);
t(chaine(.02,[[0,.05,-.11],[0,.02,-.165],[0,-.055,-.17],[.005,-.125,-.14]],[.028,.04,.033,.006]),[-.06,-.15,-.23],[.06,.1,-.07],.0042,CH,800);
t(ell([0,.048,-.116],[.022,.022,.016]),[-.03,.02,-.14],[.03,.08,-.095],.003,RO,100,.15);
co(cut(gonfle(ell([0,.062,-.016],[.078,.072,.096]),.004),.004,(x,y,z)=>.066-y-z*.12),[-.1,.04,-.13],[.1,.16,.1],.0046,VE,900);
co(inter(ell([0,.07,-.105],[.052,.012,.052]),(x,y,z)=>z+.095,.004),[-.07,.05,-.17],[.07,.09,-.08],.0034,RO,260);
fil([[.074,.02,.0],[.088,.075,.035],[.07,.085,.08]],[.0035,.0035,.0028],.0026,JA,90,.15);
p.ecrit();
