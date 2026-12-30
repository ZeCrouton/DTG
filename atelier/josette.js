import{atelier,poids,main,boiteMain,crane,yeux,levres,soulier,surf,min,max,chaine,L,HY,Y,cone,ell,mir,uni,cut,gonfle,inter,plis}from'./corps.js';
// Josette, poissonnière : marinière, tablier jaune en toile cirée, foulard rouge, bottes
const A=atelier('josette',.212),{p,K,E,t,co,fil}=A,PE=0xd99c7e,BL=0x2f4f8f,IV=0xefe6d6,JA=0xf2b632,RO=0xe2412a,NO=0x2a2530,CH=0x8a4a2e;
const buste=[E([0,1.385,-.006],[.182,.168,.128]),E([0,1.18,.004],[.166,.17,.128]),E([0,1.0,-.006],[.182,.11,.14]),...mir(s=>cone([s*.055,Y(1.56),-.018],K.sh(s),.052,.068)),...mir(s=>E([s*.076,1.355,.086],[.078,.072,.068]))];
const tors=uni(.05,...buste),wH=poids.haut(K,tors);
const bras=uni(.04,...buste,...mir(s=>[cone(K.sh(s),K.el(s),.068,.052),cone(K.el(s),K.bras(s,.54),.052,.036)]),cone([0,Y(1.55),-.02],[0,Y(1.62),-.022],.064,.058));
p.add('peau',cut(bras,.006,(x,y,z)=>y-Y(1.1)),[[-.58,1.08,-.21],[.58,1.78,.22]],.0092,PE,2600,wH);
const pull=cut(gonfle(bras,.005),.005,(x,y,z)=>Math.hypot(x,z+.02)-.075+(y>Y(1.55)?0:1),(x,y,z)=>.34-Math.abs(x),(x,y,z)=>y-Y(1.06));
p.add('peau',pull,[[-.42,1.08,-.22],[.42,1.75,.23]],.0092,IV,2200,wH,.45);
for(let i=0;i<7;i++){const h=Y(1.14+i*.066);p.add('peau',inter(gonfle(pull,.003),(x,y,z)=>Math.max(Math.abs(y-h)-.012,Math.abs(x)-.3),.002),[[-.34,h-.03,-.22],[.34,h+.03,.23]],.0068,BL,340,wH,0)}
const tab=uni(.05,E([0,1.0,-.006],[.182,.11,.14]),E([0,1.18,.004],[.166,.17,.128]),cone([0,HY-.02,.01],[0,.55,.018],.17,.16,.82));
p.add('peau',inter(gonfle(tab,.016),(x,y,z)=>Math.max(.55-y,y-Y(1.3),-z+.01,Math.abs(x)-(y>Y(1.08)?.1:.17)),.005),[[-.21,.52,-.02],[.21,1.4,.24]],.0085,JA,1500,(x,y,z)=>y<HY?poids.jupe()(x,y,z):poids.buste()(x,y,z),.45);
for(const s of[1,-1])p.add('peau',inter(gonfle(tors,.018),(x,y,z)=>Math.max(Math.abs(x-s*(.085-Math.max(0,y-Y(1.3))*.18))-.011,Y(1.28)-y),.003),[[s*.07-.06,1.33,-.2],[s*.07+.06,1.68,.24]],.0058,JA,300,poids.buste(),.3);
const J=K.jambe,pant=uni(.04,E([0,.99,-.006],[.175,.105,.134]),...mir(s=>[cone(J(s,.02),J(s,.46,.01),.11,.07),cone(J(s,.46,.01),J(s,.82,-.004),.07,.054)]));
p.add('peau',cut(pant,.006,(x,y,z)=>Y(1.08)-y),[[-.31,.12,-.2],[.31,1.14,.2]],.0092,NO,1900,poids.bas(K));
for(const s of[1,-1]){p.add('peau',main(K,s,PE,{k:1.14,av:[.042,.04,.031],debut:.22}),boiteMain(K,s),.0048,PE,1050,poids.os(s<0?7:9));soulier(A,s,RO,0xefe6d6,{haut:.24,g:1.18,tri:700})}
const cr=crane({age:.4,nez:.95,large:1.08,machoire:1.05,cou:.052,joue:.35});t(cr,[-.11,-.225,-.125],[.11,.135,.135],.0037,PE,2500);
yeux(A,{lid:0x9a5c5a,ouv:.95,poil:CH,ep:.0038,sourcil:[[.013,.036],[.034,.047],[.056,.037]],liner:0x15121a});levres(A,cr,0xc02a26,{l:.025,y:-.066,e:1.25,sourire:.008});
for(const s of[1,-1])t(ell([s*.047,-.035,.064],[.022,.018,.014]),[s*.047-.03,-.06,.04],[s*.047+.03,-.01,.09],.0032,0xd67a6a,140,.05);
{const m=[];for(let i=0;i<13;i++){const a=-1.9+i*.317;m.push(ell([Math.sin(a)*.078,.04+Math.cos(a)*.035-(Math.abs(a)>1.2?.05:0),Math.cos(a)*.072-.016],[.026,.026,.026]))}t(uni(.012,...m,ell([0,-.005,-.072],[.068,.07,.038])),[-.12,-.11,-.13],[.12,.12,.1],.0044,CH,1300)}
co(uni(.02,cut(gonfle(ell([0,.07,-.02],[.082,.07,.096]),.006),.004,(x,y,z)=>.072-y-z*.25),ell([0,.152,.012],[.03,.022,.026]),...mir(s=>cone([0,.15,.012],[s*.085,.19,.0],.02,.006))),[-.12,.05,-.14],[.12,.22,.11],.0046,RO,1100);
for(const s of[1,-1]){const c=[];for(let i=0;i<=10;i++){const a=i/10*Math.PI*2;c.push([s*.086,-.052+Math.sin(a)*.022,Math.cos(a)*.022-.006])}fil(c,c.map(()=>.0032),.0024,JA,120,.1)}
p.ecrit();
