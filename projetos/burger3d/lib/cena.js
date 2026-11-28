import * as T from "three";
import { RoomEnvironment } from "./three/RoomEnvironment.js";
const W=1080,H=1920;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,k)=>a+(b-a)*k;
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const outExpo=p=>p>=1?1:1-Math.pow(2,-10*p), inCubic=p=>p*p*p, inOut=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
const hash=n=>{let x=(n*374761393+668265263)|0;x=Math.imul(x^(x>>>13),1274126177);return((x^(x>>>16))>>>0)/4294967296};

const canvas=document.getElementById("gl");
const R=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true});
R.setPixelRatio(1);R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.98;
const S=new T.Scene(),cam=new T.PerspectiveCamera(30,W/H,.1,100);
S.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.42;
const key=new T.DirectionalLight(0xfff0d8,2.6);key.position.set(-4,8,5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);
Object.assign(key.shadow.camera,{left:-4,right:4,top:8,bottom:-3,near:1,far:24});key.shadow.bias=-.0006;key.shadow.normalBias=.03;key.shadow.radius=5;S.add(key);
const rim=new T.DirectionalLight(0x9fd8ff,1.6);rim.position.set(5,3,-6);S.add(rim);
const floor=new T.Mesh(new T.PlaneGeometry(40,40),new T.ShadowMaterial({opacity:.42}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;S.add(floor);

const std=o=>new T.MeshStandardMaterial(o), phy=o=>new T.MeshPhysicalMaterial(o);
const mesh=(g,m)=>{const x=new T.Mesh(g,m);x.castShadow=x.receiveShadow=true;return x};
function lathe(pts,m){return mesh(new T.LatheGeometry(new T.SplineCurve(pts.map(p=>new T.Vector2(...p))).getPoints(60),96),m)}
function tint(g,f){const p=g.attributes.position,c=new Float32Array(p.count*3),k=new T.Color();for(let i=0;i<p.count;i++){f(k,p.getX(i),p.getY(i),p.getZ(i),i);k.toArray(c,i*3)}g.setAttribute("color",new T.BufferAttribute(c,3))}
const crumb=()=>std({color:0xe9bf7c,roughness:.95});

// pão de baixo
const bunB=new T.Group();{const b=lathe([[.001,0],[.8,0],[1.02,.06],[1.1,.2],[1.04,.32],[.98,.35]],phy({vertexColors:true,roughness:.55,clearcoat:.15}));
 tint(b.geometry,(k,x,y)=>k.set(0xb5651f).lerp(new T.Color(0xdf9440),clamp(y/.36)));bunB.add(b);
 const c=mesh(new T.CircleGeometry(.985,64),crumb());c.rotation.x=-Math.PI/2;c.position.y=.35;bunB.add(c)}
// alface
const lettuce=new T.Group();{const nr=26,nt=220,pos=[],col=[],idx=[],a=new T.Color(0xa9d95a),b=new T.Color(0x2c7d17),k=new T.Color();
 for(let i=0;i<=nr;i++)for(let j=0;j<=nt;j++){const u=i/nr,th=j/nt*Math.PI*2,Rr=1.24+.07*Math.sin(th*5+1)+.04*Math.sin(th*13),r=u*Rr,w=Math.pow(u,4);
  pos.push(r*Math.cos(th),w*(.1*Math.sin(th*17)+.06*Math.sin(th*9+2))-.1*Math.pow(u,6),r*Math.sin(th));k.copy(a).lerp(b,Math.pow(u,2.2)*(.85+.15*Math.sin(th*17)));col.push(k.r,k.g,k.b)}
 for(let i=0;i<nr;i++)for(let j=0;j<nt;j++){const p=i*(nt+1)+j,q=p+nt+1;idx.push(p,p+1,q,q,p+1,q+1)}
 const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("color",new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();
 lettuce.add(mesh(g,phy({vertexColors:true,side:T.DoubleSide,roughness:.5,clearcoat:.2})))}
// carne
const patty=new T.Group();{const m=lathe([[.001,0],[.9,0],[1.08,.06],[1.13,.16],[1.08,.27],[.9,.32],[.001,.33]],std({vertexColors:true,roughness:.85}));
 const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=Math.hypot(x,z),th=Math.atan2(z,x);
  const n=.022*Math.sin(th*23+y*40)+.02*Math.sin(th*41-y*25+r*18)+.016*Math.sin(x*31)*Math.sin(z*29);const s=1+n*clamp(r);p.setXYZ(i,x*s,y+n*.6,z*s)}
 m.geometry.computeVertexNormals();tint(m.geometry,(k,x,y,z)=>k.set(0x3a1a0e).lerp(new T.Color(0x7a3d20),.5+.5*Math.sin(x*37+z*11)*Math.sin(z*33+y*50)));patty.add(m)}
// queijo
const cheese=new T.Group();{const g=new T.BoxGeometry(1.86,.055,1.86,48,1,48),p=g.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),r=Math.hypot(x,z);p.setY(i,p.getY(i)-Math.pow(Math.max(0,r-1.0),1.25)*1.35)}g.computeVertexNormals();
 const m=mesh(g,phy({color:0xff9a00,roughness:.42,clearcoat:.2,clearcoatRoughness:.4}));m.rotation.y=.5;cheese.add(m)}
// tomate
const tomato=new T.Group();{const c=document.createElement("canvas");c.width=c.height=512;const x=c.getContext("2d");x.translate(256,256);
 x.fillStyle="#d8321f";x.beginPath();x.arc(0,0,256,0,7);x.fill();x.fillStyle="#f0614a";x.beginPath();x.arc(0,0,226,0,7);x.fill();
 for(let i=0;i<6;i++){x.save();x.rotate(i*Math.PI/3);x.fillStyle="#c72a1a";x.beginPath();x.ellipse(0,-130,52,72,0,0,7);x.fill();x.fillStyle="#f6d27a";
  for(let j=0;j<6;j++){x.beginPath();x.ellipse((hash(i*9+j)-.5)*62,-130+(hash(i*7+j+90)-.5)*96,7,11,hash(i+j*5)*3,0,7);x.fill()}x.restore()}
 const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;
 const top=phy({map:tx,roughness:.25,clearcoat:.6}),side=phy({color:0xc9261a,roughness:.3,clearcoat:.6});
 [[-.02,.5,0],[-.46,-.26,.05],[.46,-.24,.02]].forEach(([a,b,h],i)=>{const m=mesh(new T.CylinderGeometry(.56,.56,.09,64),[side,top,top]);m.position.set(a,.045+h,b);m.rotation.set(.05*(i-1),i*1.3,.04*(1-i));tomato.add(m)})}
// pão de cima
const bunT=new T.Group();{const prof=[[.98,0],[1.07,.04],[1.12,.17],[1.04,.38],[.8,.56],[.45,.68],[.001,.72]];
 const b=lathe(prof,phy({vertexColors:true,roughness:.42,clearcoat:.45,clearcoatRoughness:.35,side:T.DoubleSide}));
 tint(b.geometry,(k,x,y)=>k.set(0xe09a42).lerp(new T.Color(0xa34e12),Math.pow(clamp(y/.5),.8)));bunT.add(b);
 const c=mesh(new T.CircleGeometry(.985,64),crumb());c.rotation.x=Math.PI/2;c.position.y=.002;bunT.add(c);
 const curve=new T.SplineCurve(prof.map(p=>new T.Vector2(...p))),N=95,seeds=new T.InstancedMesh(new T.SphereGeometry(.05,14,10),std({color:0xfdf0cf,roughness:.5}),N);seeds.castShadow=true;
 const o=new T.Object3D();for(let i=0;i<N;i++){const u=.48+.5*Math.pow((i+.5)/N,.62),th=i*2.39996+hash(i)*.35,p=curve.getPoint(u),tg=curve.getTangent(u);
  const n=new T.Vector3(tg.y*Math.cos(th),-tg.x,tg.y*Math.sin(th)).normalize();o.position.set(p.x*Math.cos(th),p.y,p.x*Math.sin(th)).addScaledVector(n,.008);
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),n);o.rotateY(hash(i+500)*6.28);o.scale.set(.62,.42,1);o.updateMatrix();seeds.setMatrixAt(i,o.matrix)}bunT.add(seeds)}

const layers=[bunB,lettuce,patty,cheese,tomato,bunT],baseY=[0,.42,.46,.83,.86,.97],mid=[.18,0,.16,0,.05,.3],rad=[1.1,1.25,1.12,1.2,1.0,1.12];
const G=new T.Group();layers.forEach(l=>G.add(l));S.add(G);
const FALL=.4,t0=i=>.1+(i-1)*.42;                     // camada i toca em t0+FALL
const labs=[...document.querySelectorAll(".lab")],v=new T.Vector3();
function renderAt(t){
 const e=outExpo(seg(t,3.2,4.1))*(1-inCubic(seg(t,6.75,7.15)));
 let g=0;for(let i=1;i<6;i++){const d=t-t0(i)-FALL;if(d>0)g+=.05*Math.exp(-9*d)*Math.cos(22*d)}
 const dz=t-7.15;if(dz>0)g+=.16*Math.exp(-7*dz)*Math.cos(20*dz);
 G.scale.set(1+g*.5,1-g,1+g*.5);
 layers.forEach((l,i)=>{let y=baseY[i],s=1;
  if(i){const p=(t-t0(i))/FALL;l.visible=p>0;if(p<1)y+=7*(1-p*p);else{const d=t-t0(i)-FALL;s=1-.28*Math.exp(-8*d)*Math.cos(20*d)}}
  l.position.y=y+i*.86*e;l.scale.set(1/Math.sqrt(s),s,1/Math.sqrt(s));l.rotation.y=e*(i%2?.25:-.25)});
 const hero=inOut(seg(t,7.3,9.6));
 G.rotation.y=-.5+.22*t+1.9*inOut(seg(t,3.0,4.3))+2.4*inOut(seg(t,6.6,7.9));G.position.x=.42*e;
 const d=lerp(lerp(12.6,23.5,e),11.3,hero),el=lerp(lerp(.3,.3,e),.17,hero),look=lerp(lerp(1.3,3.0,e),1.4,hero);
 cam.position.set(0,look+Math.sin(el)*d-(look-.7)*0,Math.cos(el)*d);cam.lookAt(0,look,0);cam.updateMatrixWorld();
 S.environmentRotation.y=t*.35;
 G.updateMatrixWorld(true);
 labs.forEach(n=>{const i=+n.dataset.i,a=outExpo(seg(t,3.95+i*.12,4.45+i*.12))*(1-seg(t,6.5,6.7));
  v.set(G.position.x-rad[i],(layers[i].position.y+mid[i])*G.scale.y,0).project(cam);const x=(v.x+1)/2*W,y=(1-v.y)/2*H;
  n.style.opacity=a;n.style.transform=`translate(120px,${y.toFixed(1)}px)`;const ln=n.lastElementChild;ln.style.width=Math.max(0,x-120-14).toFixed(1)+"px";ln.style.transform=`scaleX(${a})`});
 R.render(S,cam);
}
window.addEventListener("hf-seek",ev=>renderAt(ev.detail.time));
renderAt(0);window.__cenaPronta();
