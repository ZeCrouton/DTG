import{atelier,poids,main,boiteMain,crane,yeux,levres,soulier,surf,min,max,chaine,L,HY,Y,cone,ell,mir,uni,cut,gonfle,inter,plis}from'./corps.js';
// Professeur Pipette : blouse blanche, nœud papillon, lunettes rondes, crâne nu et deux touffes
const A=atelier('pipette',.2),{p,K,E,t,co,fil}=A,PE=0xe6b79a,BL=0xf2ede2,GR=0x5a5f6e,NO=0x232028,RO=0xe2412a,VE=0x4f9a55,CH=0xa8603a;
const buste=[E([0,1.4,-.008],[.164,.158,.102]),E([0,1.18,0],[.132,.17,.096]),E([0,1.0,-.006],[.14,.1,.108]),...mir(s=>cone([s*.05,Y(1.56),-.018],K.sh(s),.046,.056))];
const tors=uni(.05,...buste),wH=poids.haut(K,tors);
const blouse=plis(uni(.04,...buste,...mir(s=>[cone(K.sh(s),K.el(s),.058,.048),cone(K.el(s),K.bras(s,.52),.048,.04)]),cone([0,Y(1.55),-.02],[0,Y(1.6),-.022],.058,.054)),[...mir(s=>[[K.el(s),.07,[s*.64,-.76,.2],100,.0055]])]);
p.add('peau',cut(blouse,.006,(x,y,z)=>y-Y(1.04)),[[-.56,1.02,-.19],[.56,1.78,.19]],.0088,BL,2800,wH);
const pan=uni(.05,E([0,1.02,-.008],[.162,.1,.126]),cone([0,HY-.02,-.008],[0,.6,-.004],.152,.14,.82));
p.add('peau',cut(pan,.006,(x,y,z)=>Y(1.075)-y,(x,y,z)=>y-.56,max((x,y,z)=>Math.abs(x)-.012-(1.0-y)*.1,(x,y,z)=>-z)),[[-.24,.53,-.19],[.24,1.18,.2]],.0092,BL,1600,poids.jupe());
p.add('peau',inter(gonfle(tors,.006),(x,y,z)=>Math.max(Math.abs(x)-(y-Y(1.3))*.34,-z,y-Y(1.58)),.003),[[-.11,1.3,-.02],[.11,1.7,.18]],.0058,VE,420,poids.buste(),.3);
for(const s of[1,-1])p.add('peau',ell([s*.033,Y(1.545),.098],[.034,.022,.012],s*.25),[[s*.033-.045,Y(1.545)-.035,.07],[s*.033+.045,Y(1.545)+.035,.125]],.0038,RO,160,poids.os(1),.3);
p.add('peau',ell([0,Y(1.545),.104],[.012,.013,.012]),[[-.02,Y(1.545)-.02,.085],[.02,Y(1.545)+.02,.125]],.0032,RO,60,poids.os(1),.2);
for(const[x,c]of[[.07,0x4a6fa8],[.09,RO],[.11,VE]]){const z=surf(tors,x,Y(1.34))+.012;p.add('peau',cone([x,Y(1.33),z],[x,Y(1.39),z],.007,.007),[[x-.015,Y(1.33)-.015,z-.015],[x+.015,Y(1.39)+.015,z+.015]],.0032,c,60,poids.buste(),.15)}
const J=K.jambe,pant=plis(uni(.04,E([0,.99,-.006],[.14,.1,.108]),...mir(s=>[cone(J(s,.02),J(s,.46,.01),.08,.052),cone(J(s,.46,.01),J(s,.9,-.004),.052,.036)])),mir(s=>[[J(s,.47,.0),.07,[.2*s,1,.4],110,.005]]));
p.add('peau',cut(pant,.006,(x,y,z)=>Y(1.06)-y),[[-.27,.06,-.17],[.27,1.12,.17]],.0092,GR,1800,poids.bas(K));
for(const s of[1,-1]){p.add('peau',main(K,s,PE,{k:1.05,av:[.038,.035,.027],debut:.22}),boiteMain(K,s),.0048,PE,1050,poids.os(s<0?7:9));soulier(A,s,0x6b3f2c,0x2a1a1c,{g:1.05,tri:500})}
const cr=crane({age:.6,nez:1.3,large:.96,machoire:.92,cou:.04,joue:.8});t(cr,[-.1,-.225,-.125],[.1,.135,.14],.0037,PE,2600);
yeux(A,{lid:0xa46c5a,ouv:1.05,poil:CH,ep:.0044,sourcil:[[.012,.044],[.034,.056],[.055,.048]]});levres(A,cr,0xa8564a,{l:.02,y:-.07,e:.8,sourire:.004});
// lunettes rondes
for(const s of[1,-1]){const c=[];for(let i=0;i<=14;i++){const a=i/14*Math.PI*2;c.push([s*.033+Math.cos(a)*.024,.008+Math.sin(a)*.024,.102-Math.max(0,Math.cos(a)*s)*.008])}fil(c,c.map(()=>.0025),.0018,NO,260,.12);fil([[s*.057,.012,.094],[s*.08,.014,.04],[s*.082,.008,-.006]],[.0022,.0022,.0022],.0018,NO,80,.1)}
fil([[-.01,.012,.106],[0,.016,.108],[.01,.012,.106]],[.0022,.0022,.0022],.0016,NO,40,.1);
for(const s of[1,-1]){const m=[];for(let i=0;i<7;i++){const a=i*.9;m.push(cone([s*.066,.02,-.02],[s*(.115+(i%2)*.018),.02+Math.sin(a)*.05,-.025-Math.cos(a)*.05],.022,.005))}t(uni(.01,...m),[s*.1-.06,-.06,-.11],[s*.1+.06,.1,.05],.0042,CH,500)}
for(const s of[1,-1])t(cone([s*.004,-.052,.096],[s*.036,-.06,.078],.0085,.003),[s*.02-.03,-.075,.06],[s*.02+.03,-.035,.115],.0026,CH,120,.2);
p.ecrit();
