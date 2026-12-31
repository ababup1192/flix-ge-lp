// QRコードの書き出しと読み取り。バージョン 10・誤り訂正 M・マスク 0 だけを扱う（読み取りは自分で書き出した QR 専用）。
const QR=(()=>{
const N=57,EC=26,BLOCKS=[43,43,43,43,44],AL=[6,28,50];
const EXP=new Uint8Array(512),LOG=new Uint8Array(256);for(let i=0,x=1;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=0x11d}for(let i=255;i<512;i++)EXP[i]=EXP[i-255];
const mul=(a,b)=>a&&b?EXP[LOG[a]+LOG[b]]:0,inv=a=>EXP[255-LOG[a]];
const gen=(()=>{let g=[1];for(let i=0;i<EC;i++){const n=new Array(g.length+1).fill(0);g.forEach((c,j)=>{n[j]^=c;n[j+1]^=mul(c,EXP[i])});g=n}return g})();
const ecOf=d=>{const r=[...d,...new Array(EC).fill(0)];for(let i=0;i<d.length;i++){const c=r[i];if(c)for(let j=0;j<gen.length;j++)r[i+j]^=mul(gen[j],c)}return r.slice(d.length)};
// 固定の模様。値 0/1、データの所は -1
const base=(()=>{const m=Array.from({length:N},()=>new Int8Array(N).fill(-1)),set=(x,y,v)=>{if(x>=0&&y>=0&&x<N&&y<N)m[y][x]=v};
 for(const [cx,cy] of [[3,3],[N-4,3],[3,N-4]])for(let y=-4;y<=4;y++)for(let x=-4;x<=4;x++){const r=Math.max(Math.abs(x),Math.abs(y));set(cx+x,cy+y,r==4||r==2?0:1)}
 for(const cy of AL)for(const cx of AL){if(m[cy][cx]!=-1)continue;for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++)set(cx+x,cy+y,Math.max(Math.abs(x),Math.abs(y))==1?0:1)}
 for(let i=8;i<N-8;i++){const v=i%2?0:1;m[6][i]=v;m[i][6]=v}
 let f=0;{const d=0b00000;let r=d<<10;for(let i=14;i>=10;i--)if(r>>i&1)r^=0x537<<(i-10);f=(d<<10|r)^0x5412}
 for(let i=0;i<15;i++){const b=f>>i&1;const a=i<6?[8,i]:i<8?[8,i+1]:i==8?[7,8]:[14-i,8];set(a[0],a[1],b);const c=i<8?[N-1-i,8]:[8,N-15+i];set(c[0],c[1],b)}
 set(8,N-8,1);
 let v=10<<12;for(let i=17;i>=12;i--)if(v>>i&1)v^=0x1f25<<(i-12);v|=10<<12;
 for(let i=0;i<18;i++){const b=v>>i&1,a=N-11+i%3,c=Math.floor(i/3);set(a,c,b);set(c,a,b)}
 return m})();
const path=(()=>{const p=[];let up=true;for(let x=N-1;x>0;x-=2){if(x==6)x--;for(let i=0;i<N;i++){const y=up?N-1-i:i;for(const c of [x,x-1])if(base[y][c]==-1)p.push([c,y])}up=!up}return p})();
function encode(text){const b=[...new TextEncoder().encode(text)];if(b.length>213)throw Error("QRに入らない長さ "+b.length);
 const bits=[],put=(v,n)=>{for(let i=n-1;i>=0;i--)bits.push(v>>i&1)};put(4,4);put(b.length,16);b.forEach(x=>put(x,8));put(0,Math.min(4,216*8-bits.length));while(bits.length%8)bits.push(0);
 const d=[];for(let i=0;i<bits.length;i+=8)d.push(parseInt(bits.slice(i,i+8).join(""),2));for(let i=0;d.length<216;i++)d.push(i%2?17:236);
 const bl=[];let o=0;for(const n of BLOCKS){bl.push(d.slice(o,o+n));o+=n}const ec=bl.map(ecOf),out=[];
 for(let i=0;i<44;i++)bl.forEach(q=>i<q.length&&out.push(q[i]));for(let i=0;i<EC;i++)ec.forEach(q=>out.push(q[i]));
 const m=base.map(r=>Array.from(r));path.forEach(([x,y],i)=>{const bit=i>>3<out.length?out[i>>3]>>(7-i%8)&1:0;m[y][x]=bit^((x+y)%2==0?1:0)});return m}
function fix(r){ // リード・ソロモンの誤り訂正
 const n=r.length,S=[];let bad=false;for(let i=0;i<EC;i++){let s=0;for(const c of r)s=mul(s,EXP[i])^c;S.push(s);if(s)bad=true}if(!bad)return r;
 let C=[1],B=[1],L=0,m=1,bb=1;for(let i=0;i<EC;i++){let d=S[i];for(let j=1;j<=L;j++)d^=mul(C[j]||0,S[i-j]);if(!d){m++;continue}
  const T=C.slice(),k=mul(d,inv(bb));B.forEach((c,j)=>{C[j+m]=(C[j+m]||0)^mul(k,c)});for(let j=0;j<C.length;j++)C[j]=C[j]||0;if(2*L<=i){L=i+1-L;B=T;bb=d;m=1}else m++}
 if(L>EC/2)return null;const pos=[];for(let i=0;i<n;i++){const xi=EXP[(255-i)%255];let s=0;for(let j=C.length-1;j>=0;j--)s=mul(s,xi)^C[j];if(!s)pos.push(i)}if(pos.length!=L)return null;
 const O=[];for(let i=0;i<EC;i++){let s=0;for(let j=0;j<=i&&j<C.length;j++)s^=mul(C[j],S[i-j]);O.push(s)}
 const out=r.slice();for(const p of pos){const X=EXP[p],xi=inv(X);let a=0;for(let j=EC-1;j>=0;j--)a=mul(a,xi)^O[j];let b=0;for(let j=1;j<C.length;j+=2)b^=mul(C[j],EXP[(LOG[xi]*(j-1))%255]);if(!b)return null;out[n-1-p]^=mul(X,mul(a,inv(b)))}
 for(let i=0;i<EC;i++){let s=0;for(const c of out)s=mul(s,EXP[i])^c;if(s)return null}return out}
function read(get){ // get(x,y) → 黒なら 1
 const cw=new Array(346).fill(0);path.forEach(([x,y],i)=>{if(i>>3<346)cw[i>>3]|=(get(x,y)^((x+y)%2==0?1:0))<<(7-i%8)});
 const bl=BLOCKS.map(()=>[]);let k=0;for(let i=0;i<44;i++)BLOCKS.forEach((n,b)=>{if(i<n)bl[b].push(cw[k++])});for(let i=0;i<EC;i++)bl.forEach(q=>q.push(cw[k++]));
 const d=[];for(let b=0;b<5;b++){const f=fix(bl[b]);if(!f)return null;d.push(...f.slice(0,BLOCKS[b]))}
 if(d[0]>>4!=4)return null;const len=(d[0]&15)<<12|d[1]<<4|d[2]>>4;if(len>213)return null;const o=[];for(let i=0;i<len;i++)o.push((d[2+i]&15)<<4|d[3+i]>>4);return new TextDecoder().decode(new Uint8Array(o))}
function solve(A,b){const n=8;for(let i=0;i<n;i++){let p=i;for(let r=i+1;r<n;r++)if(Math.abs(A[r][i])>Math.abs(A[p][i]))p=r;[A[i],A[p]]=[A[p],A[i]];[b[i],b[p]]=[b[p],b[i]];if(Math.abs(A[i][i])<1e-9)return null;for(let r=0;r<n;r++)if(r!=i){const f=A[r][i]/A[i][i];for(let c=i;c<n;c++)A[r][c]-=f*A[i][c];b[r]-=f*b[i]}}return b.map((v,i)=>v/A[i][i])}
function decode(img){const w=img.width,h=img.height,p=img.data,g=new Uint8Array(w*h);for(let i=0;i<g.length;i++)g[i]=(p[i*4]*3+p[i*4+1]*6+p[i*4+2])/10;
 // まわりの明るさの平均と比べて白黒に分ける
 const I=new Float64Array((w+1)*(h+1));for(let y=0;y<h;y++){let s=0;for(let x=0;x<w;x++){s+=g[y*w+x];I[(y+1)*(w+1)+x+1]=I[y*(w+1)+x+1]+s}}
 const R=Math.max(12,Math.min(w,h)>>4),bw=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=Math.max(0,x-R),b=Math.min(w,x+R+1),c=Math.max(0,y-R),d=Math.min(h,y+R+1);bw[y*w+x]=g[y*w+x]*(b-a)*(d-c)<(I[d*(w+1)+b]-I[c*(w+1)+b]-I[d*(w+1)+a]+I[c*(w+1)+a])*.93?1:0}
 const at=(x,y)=>x>=0&&y>=0&&x<w&&y<h?bw[y*w+x]:0;
 const ok=r=>{const u=(r[0]+r[1]+r[2]+r[3]+r[4])/7;return u>=1&&[1,1,3,1,1].every((k,i)=>Math.abs(r[i]-k*u)<k*u*.6+.5)?u:0};
 const cross=(x,y,dx,dy)=>{const r=[0,0,0,0,0];let i=0;while(at(x-dx*i,y-dy*i)&&i<w)i++;const a=i;let q=i;while(!at(x-dx*q,y-dy*q)&&q-a<w/8)q++;r[1]=q-a;const s=q;while(at(x-dx*q,y-dy*q)&&q-s<w/8)q++;r[0]=q-s;
  let j=1;while(at(x+dx*j,y+dy*j)&&j<w)j++;r[2]=a+j-1;const e=j;while(!at(x+dx*j,y+dy*j)&&j-e<w/8)j++;r[3]=j-e;const f=j;while(at(x+dx*j,y+dy*j)&&j-f<w/8)j++;r[4]=j-f;const u=ok(r);return u?{u,c:(e-1-(a-1))/2}:null};
 const F=[];for(let y=0;y<h;y+=2){let run=[0,0,0,0,0],col=0,n=0;for(let x=0;x<=w;x++){const v=x<w?bw[y*w+x]:2;if(v==col){n++;continue}run=[...run.slice(1),n];if(col==1&&ok(run)){const cx=Math.round(x-run[4]-run[3]-run[2]/2),V=cross(cx,y,0,1);if(V){const cy=Math.round(y+V.c),H=cross(cx,cy,1,0);if(H){const X=cx+H.c,Y=y+V.c,u=(H.u+V.u)/2,o=F.find(f=>Math.hypot(f.x-X,f.y-Y)<u*3);if(o){o.x=(o.x*o.n+X)/(o.n+1);o.y=(o.y*o.n+Y)/(o.n+1);o.n++}else F.push({x:X,y:Y,u,n:1})}}}col=v;n=1}}
 F.sort((a,b)=>b.n-a.n);const T=F.slice(0,7);
 for(let i=0;i<T.length;i++)for(let j=0;j<T.length;j++)for(let k=j+1;k<T.length;k++){if(i==j||i==k)continue;let a=T[i],b=T[j],c=T[k];const l1=Math.hypot(b.x-a.x,b.y-a.y),l2=Math.hypot(c.x-a.x,c.y-a.y),cs=((b.x-a.x)*(c.x-a.x)+(b.y-a.y)*(c.y-a.y))/l1/l2;
  if(Math.abs(cs)>.45||l1/l2>1.7||l2/l1>1.7||l1<a.u*25)continue;if((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)<0)[b,c]=[c,b];
  // 右下の小さい四角（50,50）を、予想した所のまわりから探す
  const M=(m,x,y)=>{const d=m[6]*x+m[7]*y+1;return[(m[0]*x+m[1]*y+m[2])/d,(m[3]*x+m[4]*y+m[5])/d]};
  const fit=(q)=>{const A=[],B=[];for(const [x,y,X,Y] of q){A.push([x,y,1,0,0,0,-x*X,-y*X]);B.push(X);A.push([0,0,0,x,y,1,-x*Y,-y*Y]);B.push(Y)}return solve(A,B)};
  const px=a.x+(b.x-a.x+c.x-a.x)*47/50,py=a.y+(b.y-a.y+c.y-a.y)*47/50,ux=(b.x-a.x)/50,uy=(b.y-a.y)/50,vx=(c.x-a.x)/50,vy=(c.y-a.y)/50,cand=[];
  // 斜めから写すと、予想した所から大きくずれ、大きさも変わる
  const rad=Math.ceil(a.u*18),st=Math.max(1,a.u/3);for(let dy=-rad;dy<=rad;dy+=st)for(let dx=-rad;dx<=rad;dx+=st){if(!at(Math.round(px+dx),Math.round(py+dy)))continue;for(const z of [.75,1,1.3]){let s=0;for(let yy=-2;yy<=2;yy++)for(let xx=-2;xx<=2;xx++){const want=Math.max(Math.abs(xx),Math.abs(yy))==1?0:1;if(at(Math.round(px+dx+(ux*xx+vx*yy)*z),Math.round(py+dy+(uy*xx+vy*yy)*z))==want)s++}if(s>=22)cand.push([s*100-Math.hypot(dx,dy)/a.u*3,px+dx,py+dy])}}
  cand.sort((p,q)=>q[0]-p[0]);
  for(const [,X,Y] of cand.slice(0,60)){const m=fit([[3.5,3.5,a.x+.5,a.y+.5],[53.5,3.5,b.x+.5,b.y+.5],[3.5,53.5,c.x+.5,c.y+.5],[50.5,50.5,X+.5,Y+.5]]);if(!m)continue;
   const s=read((x,y)=>{const [X,Y]=M(m,x+.5,y+.5);return at(Math.floor(X),Math.floor(Y))});if(s!=null)return s}}
 return null}
return{encode,decode,N}})();
