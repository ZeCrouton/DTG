import{atelier,poids,main,boiteMain,crane,yeux,levres,soulier,surf,min,max,chaine,L,HY,Y,cone,ell,mir,uni,cut,gonfle,inter,plis}from'./corps.js';
// Colette, artificière à la retraite : blouson bleu, foulard rouge, lunettes de protection sur des cheveux en pétard
const A=atelier('colette',.18),{p,K,E,t,co,fil}=A,PE=0xe0b196,BL=0x2f4f8f,RO=0xe2412a,IV=0xefe6d6,GR=0xd9d4cc,NO=0x232028,KA=0x8a7a52;
const buste=[E([0,1.385,-.006],[.15,.155,.102]),E([0,1.17,-.002],[.124,.17,.092]),E([0,1.0,-.008],[.15,.1,.114]),...mir(s=>cone([s*.045,Y(1.56),-.018],K.sh(s),.042,.052)),...mir(s=>E([s*.062,1.36,.064],[.056,.055,.05]))];
const tors=uni(.05,...buste),wH=poids.haut(K,tors);
const veste=plis(uni(.04,...buste,...mir(s=>[cone(K.sh(s),K.el(s),.056,.048),cone(K.el(s),K.bras(s,.53),.048,.04)]),cone([0,Y(1.55),-.02],[0,Y(1.6),-.022],.058,.052)),[...mir(s=>[[K.el(s),.07,[s*.64,-.76,.2],105,.006]]),[[0,Y(1.1),.08],.11,[.35,1,0],90,.004]]);
p.add('peau',veste,[[-.56,.95,-.19],[.56,1.78,.19]],.0088,BL,3000,wH);
p.add('peau',inter(gonfle(tors,.01),(x,y,z)=>Math.abs(y-Y(1.3))-.022,.005),[[-.22,1.3,-.17],[.22,1.45,.17]],.0072,IV,380,poids.buste(),.4);
p.add('peau',inter(gonfle(tors,.011),(x,y,z)=>Math.abs(y-Y(1.245))-.022,.005),[[-.22,1.24,-.17],[.22,1.39,.17]],.0072,RO,380,poids.buste(),.4);
p.add('peau',plis(uni(.02,cone([0,Y(1.57),-.02],[0,Y(1.6),-.018],.07,.064),cone([.0,Y(1.54),.06],[.03,Y(1.44),.1],.035,.008)),[[[0,Y(1.57),.04],.09,[0,1,0],180,.004]]),[[-.1,1.5,-.12],[.1,1.78,.14]],.006,RO,500,poids.os(1),.4);
const J=K.jambe,pant=plis(uni(.04,E([0,.99,-.006],[.152,.1,.118]),...mir(s=>[cone(J(s,.02),J(s,.46,.01),.09,.064),cone(J(s,.46,.01),J(s,.9,-.004),.064,.046),E([s*.11,.74,.03],[.04,.07,.045])])),mir(s=>[[J(s,.47,.0),.07,[.2*s,1,.4],105,.005]]));
p.add('peau',cut(pant,.006,(x,y,z)=>Y(1.085)-y),[[-.29,.06,-.18],[.29,1.16,.18]],.0092,KA,2400,poids.bas(K));
p.add('peau',inter(gonfle(uni(.05,E([0,1.0,-.006],[.151,.1,.116]),E([0,1.17,0],[.124,.17,.092])),.012),(x,y,z)=>Math.abs(y-Y(1.045))-.02,.004),[[-.2,1.06,-.16],[.2,1.17,.17]],.0068,NO,380,poids.buste(),.4);
for(const s of[1,-1]){p.add('peau',main(K,s,PE,{k:1,av:[.038,.034,.026],debut:.22}),boiteMain(K,s),.0048,PE,1050,poids.os(s<0?7:9));soulier(A,s,NO,0x15121a,{haut:.14,g:1.08,tri:560})}
const cr=crane({age:.8,nez:1.05,large:.98,machoire:.88,cou:.037,joue:.9});t(cr,[-.1,-.225,-.125],[.1,.135,.135],.0037,PE,2500);
yeux(A,{lid:0xa06a5c,ouv:1.12,poil:0x6d665f,ep:.0032,sourcil:[[.013,.04],[.033,.052],[.055,.043]]});levres(A,cr,0xb03a2c,{l:.022,y:-.067,e:1,sourire:.006});
// cheveux en pétard : boucle centrale et mèches dressées
t(uni(.02,ell([0,.075,-.02],[.08,.052,.092]),ell([0,.0,-.068],[.062,.072,.034])),[-.1,-.09,-.13],[.1,.15,.09],.0046,GR,700);
{const m=[];for(let i=0;i<22;i++){const a=i*2.4,r=.02+.062*Math.sqrt(i/22),x=Math.cos(a)*r,z=Math.sin(a)*r-.02;m.push(cone([x,.1,z],[x*1.9,.17+(i%3)*.022,z*1.6-.01],.02,.004))}co(uni(.008,...m),[-.19,.07,-.17],[.19,.25,.13],.0046,GR,1500)}
// lunettes de protection relevées
co(inter(gonfle(ell([0,.06,-.012],[.08,.075,.096]),.006),(x,y,z)=>Math.abs(y-.077)-.008,.003),[-.11,.05,-.13],[.11,.11,.11],.0042,NO,420,.2);
for(const s of[1,-1]){co(ell([s*.033,.08,.092],[.027,.022,.012]),[s*.033-.032,.052,.074],[s*.033+.032,.108,.11],.0028,0xd9a93a,220,.2);co(ell([s*.033,.08,.101],[.019,.015,.008]),[s*.033-.024,.06,.088],[s*.033+.024,.1,.115],.0024,0x8fdcec,140,0)}
for(const s of[1,-1])t(ell([s*.081,-.045,-.006],[.01,.014,.01]),[s*.081-.015,-.065,-.02],[s*.081+.015,-.025,.01],.0028,RO,80,.15);
p.ecrit();
