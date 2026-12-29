// sculpture par champs de distance : les volumes fondent les uns dans les autres, puis une seule peau est extraite
export const sm=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25};
export const cone=(a,b,ra,rb,fz=1)=>(x,y,z)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2];let t=(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz);t=t<0?0:t>1?1:t;return Math.hypot(px-bx*t,py-by*t,(pz-bz*t)/fz)-(ra+(rb-ra)*t)};
export const ell=(c,r,rz=0,rx=0)=>{const cz=Math.cos(rz),sz=Math.sin(rz),cx=Math.cos(rx),sx=Math.sin(rx),mn=Math.min(...r);return(x,y,z)=>{x-=c[0];y-=c[1];z-=c[2];let u=x*cz+y*sz,v=-x*sz+y*cz;const w=-v*sx+z*cx;v=v*cx+z*sx;const k0=Math.hypot(u/r[0],v/r[1],w/r[2]),k1=Math.hypot(u/r[0]**2,v/r[1]**2,w/r[2]**2);return k1<1e-6?-mn:k0*(k0-1)/k1}};
export const mir=f=>[f(1),f(-1)].flat();
export const uni=(k,...fs)=>{fs=fs.flat();return(x,y,z)=>{let d=fs[0](x,y,z);for(let i=1;i<fs.length;i++)d=sm(d,fs[i](x,y,z),k);return d}};
export const cut=(f,k,...gs)=>{gs=gs.flat();return(x,y,z)=>{let d=f(x,y,z);for(const g of gs)d=-sm(-d,g(x,y,z),k);return d}};
export const gonfle=(f,e)=>(x,y,z)=>f(x,y,z)-e;
export const inter=(f,g,k=.004)=>(x,y,z)=>-sm(-f(x,y,z),-g(x,y,z),k);
// plis de tissu : petites crêtes localisées autour d'une articulation
export const plis=(f,L)=>(x,y,z)=>{let d=f(x,y,z);if(d>.05||d<-.05)return d;for(const [c,R,dir,fr,am,ph=0] of L){const q=((x-c[0])**2+(y-c[1])**2+(z-c[2])**2)/(R*R);if(q<3){const s=(x*dir[0]+y*dir[1]+z*dir[2])*fr+ph+Math.sin(x*31+z*23)*.5;const w=Math.sin(s);d-=am*Math.exp(-q)*(w>0?w*w:-.35*w*w)}}return d};
export function peau(f,lo,hi,h){const n=lo.map((v,i)=>Math.ceil((hi[i]-v)/h)+1),[nx,ny,nz]=n,V=new Float32Array(nx*ny*nz),id=(i,j,k)=>i+nx*(j+ny*k);
  for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)V[id(i,j,k)]=f(lo[0]+i*h,lo[1]+j*h,lo[2]+k*h);
  const ix=new Int32Array(V.length).fill(-1),P=[],F=[];
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let c=0,sx=0,sy=0,sz=0,m=0;const g=[];for(let q=0;q<8;q++){const v=g[q]=V[id(i+(q&1),j+(q>>1&1),k+(q>>2))];if(v<0)m|=1<<q}if(!m||m==255)continue;
    for(const [a,b] of[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]])if((g[a]<0)!=(g[b]<0)){const t=g[a]/(g[a]-g[b]);c++;sx+=(a&1)+((b&1)-(a&1))*t;sy+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;sz+=(a>>2)+((b>>2)-(a>>2))*t}
    ix[id(i,j,k)]=P.length/3;P.push(lo[0]+(i+sx/c)*h,lo[1]+(j+sy/c)*h,lo[2]+(k+sz/c)*h)}
  const quad=(a,b,c,d,s)=>{if(a<0||b<0||c<0||d<0)return;s?F.push(a,b,c,a,c,d):F.push(a,c,b,a,d,c)};
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const v=V[id(i,j,k)]<0;
    if(v!=(V[id(i+1,j,k)]<0))quad(ix[id(i,j-1,k-1)],ix[id(i,j,k-1)],ix[id(i,j,k)],ix[id(i,j-1,k)],v);
    if(v!=(V[id(i,j+1,k)]<0))quad(ix[id(i-1,j,k-1)],ix[id(i-1,j,k)],ix[id(i,j,k)],ix[id(i,j,k-1)],v);
    if(v!=(V[id(i,j,k+1)]<0))quad(ix[id(i-1,j-1,k)],ix[id(i,j-1,k)],ix[id(i,j,k)],ix[id(i-1,j,k)],v)}
  const N=new Float32Array(P.length),e=h*.5;for(let i=0;i<P.length;i+=3){const[x,y,z]=[P[i],P[i+1],P[i+2]];let a=f(x+e,y,z)-f(x-e,y,z),b=f(x,y+e,z)-f(x,y-e,z),c=f(x,y,z+e)-f(x,y,z-e);const l=Math.hypot(a,b,c)||1;N[i]=a/l;N[i+1]=b/l;N[i+2]=c/l}
  return{P,N,F}}
