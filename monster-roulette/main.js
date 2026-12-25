import * as T from 'three';import {person,krapp,monster,rr} from './chars.js';
const TL=await(await fetch('timeline.json')).json(),Ls=TL.lines,END=TL.dur+1.6;
const F=(w,s,f='Oswald')=>`${w} ${s}px ${f}`;await Promise.all([document.fonts.load(F(700,80)),document.fonts.load(F(600,40)),document.fonts.load(F(900,80,'Montserrat'))]);
const W=1080,H=1920,out=document.getElementById('o'),c=out.getContext('2d');
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(720,1280,false);R.shadowMap.enabled=true;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.4;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ease=x=>{x=cl(x);return x*x*(3-2*x)},lerp=(a,b,u)=>a+(b-a)*u,rnd=i=>{const s=Math.sin(i*127.1+3.3)*43758.5453;return s-Math.floor(s);};
const tex=(w,h,f)=>{const k=document.createElement('canvas');k.width=w;k.height=h;f(k.getContext('2d'),w,h);const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;};
const planks=(base,n,vert,seed)=>tex(1024,1024,(g,w,h)=>{for(let i=0;i<n;i++){const v=(rnd(i+seed)-.5)*26,s=w/n;g.fillStyle=`rgb(${base[0]+v},${base[1]+v*.8},${base[2]+v*.6})`;vert?g.fillRect(i*s,0,s,h):g.fillRect(0,i*s,w,s);g.strokeStyle='rgba(20,8,4,.22)';g.lineWidth=2;for(let j=0;j<5;j++){const o=i*s+rnd(i*9+j+seed)*s;g.beginPath();for(let q=0;q<=8;q++){const a=q/8*w,b=o+Math.sin(q+j+i)*5;vert?g.lineTo(b,a):g.lineTo(a,b);}g.stroke();}g.fillStyle='rgba(20,8,4,.4)';for(let j=0;j<2;j++){g.beginPath();const a=rnd(i*5+j)*w,b=i*s+s*.5;vert?g.ellipse(b,a,6,10,0,0,7):g.ellipse(a,b,10,6,0,0,7);g.fill();}g.fillStyle='#160a08';vert?g.fillRect(i*s,0,6,h):g.fillRect(0,i*s,w,6);}});
const std=(m,o={})=>new T.MeshLambertMaterial({map:m,...o}),col=(x,o={})=>new T.MeshLambertMaterial({color:x,...o});
const box=(S,w,h,d,m,x,y,z,sh=true)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=sh;b.receiveShadow=true;S.add(b);return b;};
const pl=(S,w,h,m,x,y,z,ry=0,rx=0)=>{const b=new T.Mesh(new T.PlaneGeometry(w,h),m);b.position.set(x,y,z);b.rotation.set(rx,ry,0);b.receiveShadow=true;S.add(b);return b;};
// ---------- Hütte
const S=new T.Scene();S.background=new T.Color('#060812');const wood=planks([128,78,46],9,false,1),floor=planks([112,66,42],10,true,40),dark='#3a2216';
pl(S,6,5,std(floor),0,0,0,0,-Math.PI/2);pl(S,6,5,std(planks([90,56,36],8,true,90)),0,2.8,0,0,Math.PI/2);
// Rückwand mit Fensterloch
const wm=std(wood);const seg=(x0,x1,y0,y1)=>{const m=pl(S,x1-x0,y1-y0,wm.clone(),(x0+x1)/2,(y0+y1)/2,-2.5);m.material.map=wood.clone();m.material.map.repeat.set((x1-x0)/3,(y1-y0)/2.8);m.material.map.offset.set(0,y0/2.8);m.material.map.wrapS=T.RepeatWrapping;m.material.map.needsUpdate=true;};
seg(-3,-1.05,0,2.8);seg(.05,1.45,0,2.8);seg(-1.05,.05,0,.95);seg(-1.05,.05,2.1,2.8);seg(1.45,2.45,2.05,2.8);seg(2.45,3,0,2.8);
pl(S,5,2.8,std(wood),-3,1.4,0,Math.PI/2);pl(S,5,2.8,std(wood),3,1.4,0,-Math.PI/2);pl(S,6,2.8,std(wood),0,1.4,2.5,Math.PI);
for(const x of[-2,0,2])box(S,.16,.18,5,col(dark),x,2.7,0,false);
// Fensterrahmen
for(const[a,b,x,y]of[[1.24,.08,-.5,2.12],[1.24,.1,-.5,.93],[.08,1.24,-1.08,1.52],[.08,1.24,.08,1.52],[.04,1.15,-.5,1.52],[1.1,.04,-.5,1.55]])box(S,a,b,.1,col('#5b3520'),x,y,-2.47);
const nightT=tex(512,512,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#0c1734');q.addColorStop(1,'#34507e');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='#8aa5cc';g.beginPath();g.moveTo(0,380);g.quadraticCurveTo(250,330,512,390);g.lineTo(512,512);g.lineTo(0,512);g.fill();});
const night=pl(S,10,4.4,new T.MeshBasicMaterial({map:nightT}),.8,1.6,-4.6);
const curT=tex(256,512,(g,w,h)=>{g.fillStyle='#a33a34';g.fillRect(0,0,w,h);for(let i=0;i<8;i++){const q=g.createLinearGradient(i*32,0,i*32+32,0);q.addColorStop(0,'rgba(0,0,0,.4)');q.addColorStop(.5,'rgba(255,220,200,.12)');q.addColorStop(1,'rgba(0,0,0,.4)');g.fillStyle=q;g.fillRect(i*32,0,32,h);}g.fillStyle='#e8d5b0';for(let y=40;y<h;y+=90)for(let x=(y/90|0)%2*32+16;x<w;x+=64){g.beginPath();g.arc(x,y,8,0,7);g.fill();}});
const cur=[-1,1].map(s=>{const m=pl(S,.6,1.32,std(curT,{side:2}),-.5+s*.29,1.5,-2.38);m.castShadow=true;return m;});box(S,1.5,.04,.04,col('#c9a24a'),-.5,2.18,-2.38);
const feaT=tex(256,512,(g)=>{g.translate(128,256);g.rotate(.25);g.beginPath();g.moveTo(0,-220);g.bezierCurveTo(95,-120,70,110,6,170);g.bezierCurveTo(-75,100,-85,-120,0,-220);g.fillStyle='#15162a';g.fill();g.lineWidth=9;g.strokeStyle='#4b5078';g.stroke();g.lineWidth=7;g.strokeStyle='#9aa0c8';g.beginPath();g.moveTo(0,-200);g.lineTo(6,235);g.stroke();g.lineWidth=3;for(let i=0;i<14;i++){g.beginPath();g.moveTo(0,-140+i*22);g.lineTo(52,-175+i*22);g.moveTo(0,-140+i*22);g.lineTo(-52,-175+i*22);g.strokeStyle='rgba(120,126,180,.45)';g.stroke();}});
const fea=pl(S,.24,.48,std(feaT,{transparent:true,alphaTest:.3}),-.25,1.42,-2.4);
// Tür
const doorG=new T.Group();doorG.position.set(1.47,0,-2.48);S.add(doorG);{const d=new T.Mesh(new T.BoxGeometry(.96,2.03,.07),std(planks([120,62,34],5,true,7)));d.position.set(.48,1.015,0);d.castShadow=true;doorG.add(d);for(const y of[.4,1.6]){const k=new T.Mesh(new T.BoxGeometry(.9,.12,.1),col(dark));k.position.set(.48,y,.01);doorG.add(k);}const kn=new T.Mesh(new T.SphereGeometry(.045,16,12),col('#d8b04a'));kn.position.set(.85,1.0,.08);doorG.add(kn);}
for(const[a,b,x,y]of[[.1,2.1,1.42,1.05],[.1,2.1,2.48,1.05],[1.16,.1,1.95,2.08]])box(S,a,b,.12,col('#5b3520'),x,y,-2.46);
// Tisch
const clothT=tex(512,512,(g,w,h)=>{g.fillStyle='#efe3cb';g.fillRect(0,0,w,h);g.fillStyle='rgba(60,100,160,.45)';for(let i=0;i<8;i++){g.fillRect(i*64,0,32,h);g.fillRect(0,i*64,w,32);}});
box(S,1.5,.06,.95,std(clothT),0,.74,.1);for(const x of[-.66,.66])for(const z of[-.28,.48])box(S,.08,.72,.08,col(dark),x,.36,z);
for(const x of[-1.05,1.05]){box(S,.36,.05,.36,col('#7a4a2a'),x,.45,.1);for(const a of[-.14,.14])for(const b of[-.14,.14])box(S,.05,.45,.05,col(dark),x+a,.22,.1+b);}
const cand=new T.Group();cand.position.set(.12,.77,.12);S.add(cand);const wax=new T.Mesh(new T.CylinderGeometry(.045,.05,.2,20),new T.MeshLambertMaterial({color:'#f3e6c4',emissive:'#6b3d10'}));wax.position.y=.1;cand.add(wax);const dish=new T.Mesh(new T.CylinderGeometry(.12,.09,.03,24),col('#b98a3a'));cand.add(dish);
const flT=tex(128,256,(g)=>{const q=g.createRadialGradient(64,170,4,64,150,100);q.addColorStop(0,'#fff');q.addColorStop(.35,'#ffe38a');q.addColorStop(.7,'#ff8a1e');q.addColorStop(1,'rgba(255,80,0,0)');g.fillStyle=q;g.beginPath();g.moveTo(64,10);g.bezierCurveTo(125,130,110,235,64,240);g.bezierCurveTo(18,235,3,130,64,10);g.fill();});
const glowT=tex(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,180,80,.75)');q.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=q;g.fillRect(0,0,128,128);});
const spr=(t,w,h,b)=>{const s=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,depthWrite:false,blending:b?T.AdditiveBlending:T.NormalBlending}));s.scale.set(w,h,1);return s;};
const flame=spr(flT,.07,.14,1),glow=spr(glowT,.9,.9,1);flame.position.y=.27;glow.position.y=.27;cand.add(flame,glow);const emb=new T.PointLight('#ff4a18',0,0,1.6);emb.position.set(-2.55,.35,-.5);S.add(emb);
// Uhr
const clockC=document.createElement('canvas');clockC.width=clockC.height=512;const clockT=new T.CanvasTexture(clockC);clockT.colorSpace=T.SRGBColorSpace;const clk=new T.Mesh(new T.CircleGeometry(.27,48),std(clockT));clk.position.set(.75,1.75,-2.42);S.add(clk);const ring=new T.Mesh(new T.TorusGeometry(.27,.03,12,48),col('#7a3a1c'));ring.position.copy(clk.position);S.add(ring);
function clock(min,sec){const g=clockC.getContext('2d');g.fillStyle='#f0e6cc';g.fillRect(0,0,512,512);g.save();g.translate(256,256);g.fillStyle='#2a1a14';g.font=F(700,58);g.textAlign='center';g.textBaseline='middle';for(let i=1;i<13;i++)g.fillText(i,Math.sin(i*Math.PI/6)*190,-Math.cos(i*Math.PI/6)*190);const hd=(a,l,w,k)=>{g.save();g.rotate(a);g.lineWidth=w;g.lineCap='round';g.strokeStyle=k;g.beginPath();g.moveTo(0,20);g.lineTo(0,-l);g.stroke();g.restore();};hd((min/60)*Math.PI/6,110,18,'#2a1a14');hd(min*Math.PI/30,165,12,'#2a1a14');hd(sec*Math.PI/30,175,5,'#c22');g.restore();clockT.needsUpdate=true;}
// Kamin
const st=tex(512,512,(g,w,h)=>{g.fillStyle='#2b2830';g.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let q=-1;q<5;q++){const v=86+rnd(r*7+q)*36;g.fillStyle=`rgb(${v},${v*.95},${v})`;g.beginPath();g.roundRect(q*110+(r%2)*55+4,r*64+4,102,56,14);g.fill();}});
box(S,.5,2.8,.35,std(st),-2.75,1.4,-1.2);box(S,.5,2.8,.35,std(st),-2.75,1.4,.2);box(S,.5,1.7,1.1,std(st),-2.75,1.95,-.5);box(S,.62,.1,1.9,col(dark),-2.7,1.14,-.5);pl(S,1.1,1.1,col('#08070a'),-2.97,.55,-.5,Math.PI/2);
for(let i=0;i<3;i++){const l=new T.Mesh(new T.CylinderGeometry(.07,.07,.75,12),col('#3c2415'));l.rotation.x=Math.PI/2;l.position.set(-2.72+(i-1)*.1,.08+(i==1?.1:0),-.5);S.add(l);}
const claw=[0,1,2].map(i=>{const m=new T.Mesh(new T.ConeGeometry(.03,.34,10),col('#c9b48a'));m.rotation.x=Math.PI;S.add(m);return m;});
// Staub/Ruß/Schnee
const pts=(sc,n,size,colr)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));const m=new T.Points(g,new T.PointsMaterial({color:colr,size,transparent:true,opacity:.9,map:tex(32,32,q=>{const k=q.createRadialGradient(16,16,0,16,16,16);k.addColorStop(0,'#fff');k.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=k;q.fillRect(0,0,32,32);}),depthWrite:false}));m.frustumCulled=false;sc.add(m);return m;};
const setP=(m,f)=>{const a=m.geometry.attributes.position;for(let i=0;i<a.count;i++)a.setXYZ(i,...f(i));a.needsUpdate=true;};
const soot=pts(S,160,.05,'#0a080a'),snowIn=pts(S,260,.045,'#dfeaff');
// Licht
const amb=new T.HemisphereLight('#8fa6d8','#3a2418',.5);S.add(amb);const cL=new T.PointLight('#ff9d45',4,0,1.6);cL.position.set(.12,1.2,.12);cL.castShadow=true;cL.shadow.mapSize.set(512,512);cL.shadow.bias=-.004;cL.shadow.radius=4;cL.shadow.camera.near=.12;S.add(cL);const lamp=new T.PointLight('#ffd9a0',10,0,1.5);lamp.position.set(0,2.35,.6);S.add(lamp);const moon=new T.SpotLight('#7fa8ff',10,9,.6,.6,1);moon.position.set(-.5,2.6,-4.4);moon.target.position.set(-.3,0,.4);S.add(moon,moon.target);const fill=new T.PointLight('#8fb0ff',0,0,1.4);S.add(fill);
// ---------- Außen
const X=new T.Scene();X.background=new T.Color('#0a1330');X.fog=new T.Fog('#16264c',8,34);{const g=new T.PlaneGeometry(80,80,60,60);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,Math.sin(x*.4)*.25+Math.cos(z*.33)*.3+Math.max(0,-z-8)*.12);}g.computeVertexNormals();X.add(new T.Mesh(g,col('#9db4dc',{flatShading:true})));
 for(let i=0;i<9;i++){const m=new T.Mesh(new T.ConeGeometry(6+rnd(i)*4,9+rnd(i+9)*8,5),col('#5a73a6',{flatShading:true}));m.position.set(-24+i*6,3,-24-rnd(i+4)*5);m.rotation.y=i;X.add(m);}
 for(let i=0;i<16;i++){const x=(i%2?1:-1)*(4+rnd(i)*7),z=-7+rnd(i+30)*9;for(let k=0;k<3;k++){const m=new T.Mesh(new T.ConeGeometry(.95-k*.25,1.3,7),col(k==2?'#c4d6f2':'#24435a',{flatShading:true}));m.position.set(x,.9+k*.8,z);X.add(m);}}
 const h=new T.Group();h.position.set(0,0,-3);const b=new T.Mesh(new T.BoxGeometry(3.4,2,2.6),std(planks([110,66,40],7,false,3)));b.position.y=1;h.add(b);for(const s of[-1,1]){const r=new T.Mesh(new T.BoxGeometry(2.5,.22,3.2),col('#e4edfb'));r.position.set(s*.98,2.5,0);r.rotation.z=-s*.62;h.add(r);}const gb=new T.Mesh(new T.CylinderGeometry(0,1.75,1.25,4,1),col('#4a2c1c'));gb.rotation.y=Math.PI/4;gb.scale.z=.7;gb.position.y=2.55;h.add(gb);const ch=new T.Mesh(new T.BoxGeometry(.45,1.3,.45),std(st));ch.position.set(.95,3.1,-.4);h.add(ch);X.add(h);}
const winM=new T.MeshBasicMaterial({color:'#ffc766'});for(const x of[-.85,.35]){const w=new T.Mesh(new T.PlaneGeometry(.62,.62),winM);w.position.set(x,1.15,-1.68);X.add(w);for(const[a,b]of[[.04,.62],[.62,.04]]){const k=new T.Mesh(new T.BoxGeometry(a,b,.04),col('#3a2216'));k.position.set(x,1.15,-1.66);X.add(k);}}{const d=new T.Mesh(new T.PlaneGeometry(.55,1.2),col('#4a2a1a'));d.position.set(1.2,.75,-1.68);X.add(d);}
X.add(new T.HemisphereLight('#7f9fe0','#2a3a60',1.6));const xm=new T.DirectionalLight('#a8c4ff',1.5);xm.position.set(-5,9,6);X.add(xm);const xw=new T.PointLight('#ffb050',14,0,1.6);xw.position.set(-.2,1.2,-.6);X.add(xw);const snow=pts(X,900,.11,'#f2f7ff');
// ---------- Buch & Spiegel
const B=new T.Scene();B.background=new T.Color('#1c0f0a');const bookC=document.createElement('canvas');bookC.width=1000;bookC.height=1400;const bookT=new T.CanvasTexture(bookC);bookT.colorSpace=T.SRGBColorSpace;{const g=bookC.getContext('2d');g.fillStyle='#d9c196';g.fillRect(0,0,1000,1400);for(let i=0;i<90;i++){g.fillStyle=`rgba(110,70,30,${rnd(i)*.10})`;g.beginPath();g.arc(rnd(i+1)*1000,rnd(i+2)*1400,20+rnd(i+3)*90,0,7);g.fill();}g.strokeStyle='#5a3a1c';g.lineWidth=8;g.strokeRect(50,50,900,1300);g.lineWidth=3;g.strokeRect(70,70,860,1260);g.fillStyle='#3a2010';g.textAlign='center';g.font=F(700,96);g.fillText('DER NACHTKRAPP',500,190);const k=new OffscreenCanvas(600,900);krapp(k.getContext('2d'),{t:.4,wings:1,open:.3});g.save();g.filter='sepia(.7)';g.drawImage(k,110,230,780,1000);g.restore();g.font=F(600,44);g.fillText('Schau niemals hinein.',500,1290);}
const page=pl(B,2,2.8,std(bookT),0,0,0);box(B,4.4,3,.1,col('#5a2418'),0,0,-.1);pl(B,9,9,std(planks([110,62,36],10,false,22)),0,0,-.2);const bl=new T.PointLight('#ffb060',9,0,1.4);bl.position.set(.9,.9,1.6);B.add(bl,new T.AmbientLight('#7a5a50',.7));
const M=new T.Scene();M.background=new T.Color('#0a0606');{const w=pl(M,8,8,std(wood),0,0,0);const o=new T.Shape();o.absellipse(0,0,.92,1.32,0,Math.PI*2);const i=new T.Path();i.absellipse(0,0,.78,1.16,0,Math.PI*2);o.holes.push(i);const f=new T.Mesh(new T.ExtrudeGeometry(o,{depth:.12,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,curveSegments:48}),col('#b5873a'));f.position.z=.02;M.add(f);}
const mirC=document.createElement('canvas');mirC.width=780;mirC.height=1160;const mirT=new T.CanvasTexture(mirC);mirT.colorSpace=T.SRGBColorSpace;const mg=new T.CircleGeometry(1,64);mg.scale(.79,1.17,1);M.add(Object.assign(new T.Mesh(mg,new T.MeshBasicMaterial({map:mirT})),{}));M.children.at(-1).position.z=.03;const ml=new T.PointLight('#ffcf90',7,0,1.3);ml.position.set(1,1.3,2.2);M.add(ml,new T.AmbientLight('#5a5070',.6));
// ---------- Aufsteller
const cast={};for(const[k,h]of[['du',1.5],['emil',1.2],['oma',1.55],['krapp',2.35]]){const cv=document.createElement('canvas');cv.width=600;cv.height=900;const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(h*2/3,h),new T.MeshLambertMaterial({map:t,alphaTest:.45,transparent:true,side:2,...(k=='krapp'?{emissiveMap:t,emissive:new T.Color('#8088c0')}:{})}));m.castShadow=true;S.add(m);cast[k]={cv,t,m,h};}
function put(cam,k,x,y,z,o,sc=1){const a=cast[k];(k=='krapp'?krapp:(g,q)=>person(g,k,{...q,t:q.t+(k=='du'?.9:k=='emil'?2.1:0)}))(a.cv.getContext('2d'),o);a.t.needsUpdate=true;a.m.visible=true;a.m.scale.setScalar(sc);a.m.position.set(x,y+a.h*sc/2-.02,z);a.m.rotation.y=Math.atan2(cam.position.x-x,cam.position.z-z);}
const cam=new T.PerspectiveCamera(50,9/16,.05,90);
// ---------- Shots:  [Zeile, Anteil, von, blick, bis, blick, fn]
const lt=(i,w)=>{const L=Ls[i].words;return w===undefined?L[0][1]:L.at(w)[1];};
const mv=t=>{for(const l of Ls)for(const w of l.words)if(t>=w[1]&&t<w[2])return .5+.5*Math.sin(t*26);return 0;};
const DAY=0,SH=[
 [2,0,[0,3.4,11],[0,2,-3],[0,1.8,6],[0,1.5,-3],{s:X}],
 [3,0,[0,1.55,3.0],[0,.95,-.2],[.1,1.45,2.45],[0,1,-.2],{lamp:1,p:t=>[['du',-.62,.14,-.55,{t}],['emil',.62,.27,-.55,{t,look:[-.8,.1]}]]}],
 [3,.48,[.45,1.25,1.25],[.62,1.0,-.55],[.5,1.25,.95],[.62,1.02,-.55],{lamp:1,p:t=>[['emil',.62,.27,-.55,{t,mood:'happy'}]]}],
 [4,0,[.6,1.6,-.6],[.75,1.75,-2.4],[.7,1.7,-1.25],[.75,1.75,-2.4],{lamp:1}],
 [5,0,[0,1.6,2.8],[0,1,-.3],[0,1.5,2.5],[0,1,-.3],{lamp:t=>t<lt(5,2)?1:(t<lt(5,3)?(Math.sin(t*70)>0?.8:.05):0),flash:0,p:t=>[['du',-.62,.14,-.55,{t,mood:t>lt(5,2)?'scared':'neutral',look:[0,-1]}],['emil',.62,.27,-.55,{t,mood:t>lt(5,2)?'scared':'neutral',look:[0,-1]}]]}],
 [6,0,[-.4,1.5,.3],[-.5,1.5,-2.4],[-.45,1.5,-1.0],[-.5,1.5,-2.4],{shake:1}],
 [7,0,[.5,1.25,1.1],[.62,1.0,-.55],[.55,1.25,.7],[.62,1.04,-.55],{p:t=>[['emil',.62,.27,-.55,{t,mood:'scared',arms:'mouth',look:[-.7,-.2]}]]}],
 [8,0,[.25,-.3,3.6],[0,0,0],[-.1,.15,2.5],[0,.1,0],{s:B}],
 [8,.55,[-.3,-.55,1.9],[0,-.4,0],[.15,-.1,2.1],[0,.0,0],{s:B}],
 [9,0,[0,.35,1.6],[0,.42,0],[0,.52,.62],[0,.52,0],{s:B}],
 [10,0,[.5,1.28,1.05],[.62,.98,-.55],[.55,1.27,.8],[.62,1.0,-.55],{card:1,p:t=>[['emil',.62,.27,-.55,{t,mood:'scared',mouth:mv(t)}]]}],
 [11,0,[-.35,1.4,1.2],[-.6,1.08,-.5],[-.5,1.38,.95],[-.6,1.1,-.5],{p:t=>[['du',-.62,.14,-.55,{t,mood:t<lt(11,2)?'happy':'angry',mouth:mv(t),arms:t<lt(11,2)?'down':'point'}]]}],
 [12,0,[.45,1.55,.7],[-.7,1.3,-2.4],[.2,1.5,-.3],[-.5,1.45,-2.6],{open:1,p:t=>[['du',-1.12,0,-1.95,{t,arms:t<lt(12,5)+.5?'point':'down',look:[.9,0],mood:t>lt(12,5)?'scared':'neutral'}]]}],
 [12,.6,[-.5,1.55,-1.7],[-.5,1.5,-4],[-.5,1.52,-2.1],[-.5,1.45,-4],{open:1}],
 [13,0,[-.6,1.5,-1.35],[-.35,1.42,-2.4],[-.32,1.45,-1.75],[-.25,1.42,-2.4],{open:1,fea:1,fl:1.4}],
 [14,0,[-.2,1.25,-.85],[-2.8,.85,-.5],[-.95,.95,-.6],[-2.8,.72,-.5],{soot:1,shake:.6,ember:1,fl:4.5,fp:[-1.5,1.5,.1]}],
 [15,0,[.5,.65,1.9],[.1,.42,0],[.35,.5,1.45],[.1,.4,0],{under:1,fl:1.6,fp:[.3,.5,1.5],p:t=>[['emil',.08,0,-.05,{t,mood:t>lt(15,5)?'cry':'scared',mouth:mv(t),arms:t>lt(15,5)?'cover':'down'},.62]]}],
 [16,0,[-.4,1.4,1.05],[-.6,1.08,-.5],[-.52,1.38,.7],[-.6,1.1,-.5],{off:t=>t>lt(16,-1),p:t=>[['du',-.62,.14,-.55,{t,mood:t>lt(16,1)?'shut':'scared',arms:'up'}]]}],
 [17,0,[.3,.17,.75],[0,.2,-1.6],[.22,.15,.5],[0,.2,-1],{noc:1,fl:6,fp:[.7,.9,.2],shake:.3,p:t=>[['krapp',lerp(-.1,.05,ease((t-lt(17))/3)),0,lerp(-2.1,-.7,Math.floor(cl((t-lt(17))/3)*4+.5)/4),{t}]]}],
 [18,0,[0,1.35,1.6],[0,1.55,-.5],[0,1.45,.75],[0,1.62,-.5],{noc:1,fl:5.5,fp:[.8,2.2,.7],p:t=>[['krapp',0,0,-.6,{t,tilt:-.18,open:.1+.12*Math.sin(t*4)}]]}],
 [19,0,[.2,1.5,1.1],[0,1.5,-.6],[.05,1.6,.65],[0,1.55,-.6],{noc:1,fl:6.5,fp:[-.8,2.2,.7],red:1,p:t=>[['krapp',0,0,-.6,{t,tilt:.2*Math.sin(t*.9),open:mv(t),glow:cl((t-lt(19,-3))*2)}]]}],
 [20,0,[.1,1.35,1.9],[0,1.02,-.5],[.05,1.35,1.55],[.02,1.04,-.5],{noc:1,nocand:1,fl:2.2,fp:[.2,1.6,1.1],p:t=>[['du',-.33,.14,-.6,{t,mood:'shut'}],['emil',.3,.27,-.45,{t,mood:'shut',mouth:mv(t)}]]}],
 [21,0,[.75,1.7,-1.3],[.75,1.75,-2.4],[.75,1.74,-1.62],[.75,1.75,-2.4],{noc:1,fl:1.6,fp:[.9,1.8,-1.3],shake:.25}],
 [22,0,[.75,1.76,-1.62],[.75,1.75,-2.4],[.5,1.6,.4],[.8,1.5,-2.4],{noc:1,fl:4,fp:[.4,1.9,-.6]}],
 [23,0,[1.3,1.3,.2],[1.95,1.05,-2.4],[1.75,1.2,-.7],[1.95,1.08,-2.4],{noc:1,fl:6.5,fp:[1.3,1.9,-.7],shake:.9}],
 [24,0,[1.3,1.35,.9],[1.95,1.0,-2.5],[1.6,1.3,.1],[1.95,1.05,-2.5],{noc:1,door:1,lamp:t=>t>lt(24,4)?(t<lt(24,5)&&Math.sin(t*60)<0?.3:1):0,fl:3.5,fp:[1.8,1.9,-1.2],snow:1,p:t=>[['oma',1.97,0,-2.62,{t,mood:'happy',arms:t>lt(24,4)?'hug':'down'}]]}],
 [25,0,[1.35,1.4,1.5],[.7,.85,-1.2],[1.2,1.35,1.0],[.72,.87,-1.2],{lamp:1,p:t=>[['oma',.98,0,-1.3,{t,mood:'happy',arms:'hug'}],['emil',.62,0,-1.12,{t,mood:'happy',arms:'hug'}],['du',.05,0,-1.55,{t,mood:'happy'}]]}],
 [26,0,[.7,.1,5.6],[0,-.1,0],[.15,.05,4.3],[0,-.1,0],{s:M,lamp:1}],
 [27,0,[.1,.05,3.7],[0,-.05,0],[.2,.3,2.3],[.17,.2,0],{s:M,lamp:1}],
];
SH.forEach(s=>{const a=s[0],t0=lt(a)-.06,t1=a+1<Ls.length?lt(a+1)-.06:END;s.t0=t0+(t1-t0)*s[1];});SH.forEach((s,i)=>s.t1=i+1<SH.length?SH[i+1].t0:END);const T0=SH[0].t0;
function mirror(t){const g=mirC.getContext('2d'),q=g.createLinearGradient(0,0,0,1160),dk=ease((t-lt(27,-4))/.5);q.addColorStop(0,'#6b4028');q.addColorStop(1,'#2c1a14');g.fillStyle=q;g.fillRect(0,0,780,1160);g.strokeStyle='rgba(20,8,4,.5)';g.lineWidth=5;for(let i=1;i<9;i++){g.beginPath();g.moveTo(0,i*130);g.lineTo(780,i*130);g.stroke();}
 const k=new OffscreenCanvas(600,900),x=k.getContext('2d');if(t>lt(27)-.05){const a=ease((t-lt(27)+.05)/.5);person(x,'oma',{t:dk>.5?0:t,mood:t>lt(27,-3)?'hollow':'neutral',tilt:.16*dk});g.save();g.filter=`brightness(${lerp(.75,.95,dk)})`;const s=1+.18*ease((t-lt(27,-3))/1.6);g.drawImage(k,550-320*s+(1-a)*380,370-309*s,640*s,960*s);g.restore();}
 person(x,'du',{t,mood:t>lt(27,-3)?'scared':'neutral',look:t>lt(27,4)?[.9,-.1]:[0,0]});g.drawImage(k,-120,430,690,1035);
 g.fillStyle=`rgba(4,2,14,${.42*dk})`;g.fillRect(0,0,780,1160);if(dk>0){person(x,'oma',{t:0,mood:'hollow',tilt:.16*dk});}
 g.fillStyle='rgba(255,255,255,.07)';g.beginPath();g.moveTo(80,0);g.lineTo(260,0);g.lineTo(0,520);g.lineTo(0,160);g.fill();mirT.needsUpdate=true;}
const val=(v,t,d=0)=>typeof v=='function'?v(t):v??d;
function scene(t){let s=SH[0];for(const q of SH)if(t>=q.t0)s=q;const o=s[6],u=(t-s.t0)/(s.t1-s.t0),e=ease(u)*.6+u*.4,L=(a,b)=>a.map((v,i)=>lerp(v,b[i],e));cam.position.set(...L(s[2],s[4]));const tg=L(s[3],s[5]);const sh=(o.shake||0)*.012+.004;cam.position.x+=Math.sin(t*2.1)*.012;cam.position.y+=Math.sin(t*1.7+1)*.01;
 if(o.shake)for(const[a,b]of hits)if(t>=a&&t<a+.25){cam.position.y+=Math.sin((t-a)*90)*.03*(1-(t-a)*4);}
 cam.lookAt(...tg);
 const sc=o.s||S;if(sc===X)setP(snow,i=>{const v=3+rnd(i)*3;return[((rnd(i+1)*26+t*v*1.3)%26)-13,8-((rnd(i+2)*9+t*v)%9),rnd(i+3)*18-8];});
 if(sc===M)mirror(t);
 if(sc===S){for(const k in cast)cast[k].m.visible=false;(o.p?o.p(t):[]).forEach(p=>put(cam,...p));
  const lm=val(o.lamp,t),off=o.noc||(o.off&&o.off(t)),fk=1+.12*Math.sin(t*13)+.08*Math.sin(t*23.7);lamp.intensity=9*lm;cL.intensity=off?0:(lm>.5?1.2:3.6)*fk;flame.visible=glow.visible=!off;flame.scale.set(.07*(1+.1*Math.sin(t*17)),.14*fk,1);glow.scale.setScalar(.8*fk);wax.material.emissiveIntensity=off?0:1;cand.visible=!o.nocand;emb.intensity=o.ember?1.6*fk:0;cast.krapp.m.material.emissiveIntensity=o.red?.75:.55;
  amb.intensity=lm>.5?1.1:off?.32:.55;moon.intensity=o.open?26:off?10:6;fill.intensity=o.fl||(off?1.1:0);fill.position.set(...(o.fp||[0,2,1.2]));fill.color.set(o.red?'#9f86ff':o.under?'#ffae6a':'#8fb0ff');
  const op=o.open?ease((t-lt(12))/1.1):0;cur.forEach((m,i)=>{const d=i?1:-1;m.scale.x=1-.62*op;m.position.x=-.5+d*(.29+.24*op)+Math.sin(t*1.8+i)*.006;});fea.visible=!!o.fea;fea.rotation.z=Math.sin(t*2)*.05;
  doorG.rotation.y=o.door?-1.75*ease((t-s.t0)/.5):(s[0]==25?0:0);snowIn.visible=!!o.snow||!!o.open;if(snowIn.visible)setP(snowIn,i=>[(o.snow?1.4:-1.6)+((rnd(i)*2.2+t*.7)%2.2)-(o.snow?.4:0),3-((rnd(i+2)*3+t*(1+rnd(i)))%3),-2.65-rnd(i+3)*1.6]);
  soot.visible=!!o.soot;claw.forEach((m,i)=>{m.visible=!!o.soot;const a=ease((t-lt(14,3))/1.2);m.position.set(-2.62,1.2-.36*a+Math.sin(t*9+i)*.012*a,-.62+i*.12);});if(o.soot)setP(soot,i=>[-2.75+rnd(i)*.4,1.1-((rnd(i+1)*1.1+t*(.7+rnd(i)))%1.1),-.95+rnd(i+2)*.9]);
  const mn=s[0]>=22?0:s[0]>=21?-(lt(22)-t)/60:({3:-20,4:-19,5:-18}[s[0]]??-8);clock(720+mn,s[0]>=22?0:s[0]==21?60-Math.max(0,lt(22)-t)*3.5:t*1%60);}
 R.render(sc,cam);c.drawImage(R.domElement,0,0,W,H);
 if(o.off&&o.off(t)){c.fillStyle=`rgba(0,0,6,${.93*ease((t-lt(16,-1))/.12)})`;c.fillRect(0,0,W,H);}
 if(o.red){c.fillStyle=`rgba(150,0,20,${.13+.07*Math.sin(t*5)})`;c.fillRect(0,0,W,H);}
 return s;}
const hits=[];{const L=Ls[6].words;const a=lt(6,-1);for(let i=0;i<3;i++)hits.push([a+i*.24]);const d=lt(23,-1);hits.push([d],[d+.3]);const k=lt(17);for(let i=0;i<4;i++)hits.push([k+.35+i*.72]);}
window.HITS=hits.map(h=>h[0]);window.SHOTS=SH.map(s=>[s[0],s.t0]);
// ---------- Roulette
const NM=['KRAMPUS','BANSHEE','KAPPA','MOTHMAN','GOLEM','NACHTKRAPP','WENDIGO','KLABAUTER'],MC=NM.map(()=>new OffscreenCanvas(600,900));NM.forEach((n,i)=>monster(MC[i].getContext('2d'),n,1));const big=new OffscreenCanvas(1200,1800),bk=big.getContext('2d');
const txt=(s,x,y,f,fill,lw=0,al='center',st='#000')=>{c.font=f;c.textAlign=al;c.textBaseline='alphabetic';if(lw){c.lineWidth=lw;c.lineJoin='round';c.strokeStyle=st;c.strokeText(s,x,y);}c.fillStyle=fill;c.fillText(s,x,y);};
function roulette(t){const stop=lt(1)-.25,g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b0a12');g.addColorStop(.5,'#26202e');g.addColorStop(1,'#08070c');c.fillStyle=g;c.fillRect(0,0,W,H);
 const u=cl(t/stop),pos=lerp(0,NM.length*3+5,1-Math.pow(1-u,3.2)),SP=430,z=t>stop?ease((t-stop)/.55):0;c.save();const zz=1+z*1.25;c.translate(W/2,1000);c.scale(zz,zz);c.translate(-W/2,-1000+z*60);
 for(let i=Math.floor(pos)-3;i<=pos+3;i++){const x=W/2+(i-pos)*SP,k=((i%8)+8)%8;c.fillStyle='#17141d';rr(c,x-200,520,400,860,18);c.fill();c.lineWidth=7;c.strokeStyle='#3b3344';c.stroke();const q=c.createLinearGradient(0,520,0,1380);q.addColorStop(0,'rgba(255,225,170,.5)');q.addColorStop(1,'rgba(255,190,120,.04)');c.fillStyle=q;c.beginPath();c.moveTo(x-40,524);c.lineTo(x+40,524);c.lineTo(x+185,1330);c.lineTo(x-185,1330);c.fill();c.fillStyle='#2c2432';c.beginPath();c.ellipse(x,1325,180,42,0,0,7);c.fill();c.lineWidth=8;c.strokeStyle='#e0861e';c.stroke();
  if(k==5&&z>0){monster(bk.canvas.__m||(bk.canvas.__m=new OffscreenCanvas(600,900).getContext('2d')),NM[5],t);krapp(bk.canvas.__m,{t,wings:z,open:.5+.5*Math.sin(t*9),glow:z});c.drawImage(bk.canvas.__m.canvas,x-250,585,500,750);}else c.drawImage(MC[k],x-235,625,470,705);
  if(z<.3){c.fillStyle='#0c0a10';rr(c,x-150,540,300,62,10);c.fill();c.lineWidth=4;c.strokeStyle='#e0861e';c.stroke();txt(NM[k],x,585,F(700,40),'#fff');}}
 c.restore();
 if(z<.4){c.globalAlpha=1-z*2.5;c.fillStyle='#ffb21e';c.fillRect(W/2-5,470,10,960);for(const[y,d]of[[470,1],[1430,-1]]){c.beginPath();c.moveTo(W/2-34,y-20*d);c.lineTo(W/2+34,y-20*d);c.lineTo(W/2,y+34*d);c.fill();}
  txt('MONSTER',W/2-8,300,F(900,112,'Montserrat'),'#fff',14);txt('ROULETTE',W/2,410,F(900,112,'Montserrat'),'#ff9a1e',14);c.globalAlpha=1;}
 else{const a=ease((z-.4)/.6);c.fillStyle=`rgba(0,0,0,${.35*a})`;c.fillRect(0,1290,W,300);txt('NACHTKRAPP',W/2,1420,F(900,122,'Montserrat'),'#ff9a1e',18);
  if(t>lt(1,2)){const y=270;c.save();c.translate(W/2,y);c.rotate(Math.sin(t*3)*.03);['#d8232f','#f5f2ea','#d8232f'].forEach((k,i)=>{c.fillStyle=k;c.fillRect(-150,-96+i*64,300,64);});c.lineWidth=9;c.strokeStyle='#111';c.strokeRect(-150,-96,300,192);c.restore();}}
 const fo=cl((t-(T0-.3))/.3);if(fo>0){c.fillStyle=`rgba(0,0,0,${fo})`;c.fillRect(0,0,W,H);}}
// ---------- Overlays
const tags=[[2,'TIROL · 1.900 M'],[3,'EMIL, 7'],[4,'OMA KOMMT UM 00:00'],[5,'STROMAUSFALL'],[6,'3× KLOPFEN'],[8,'ALTE SAGE AUS DEN ALPEN'],[13,'INNEN AM GLAS'],[17,'KERZE AUS'],[20,'OMA = 2× KLOPFEN'],[23,'2× KLOPFEN'],[25,'GESCHAFFT?']];
const times=[[2,'23:40'],[4,'23:41'],[5,'23:42'],[12,'23:48'],[14,'23:52'],[17,'23:55'],[19,'23:57'],[21,'23:59'],[22,'00:00']];
function pill(s,y,f,h,colr,a=1){c.font=f;const w=c.measureText(s).width+44;c.globalAlpha=a;c.fillStyle='rgba(12,8,8,.86)';rr(c,W/2-w/2,y,w,h,h/2);c.fill();c.lineWidth=4;c.strokeStyle='#ff9a1e';c.stroke();txt(s,W/2,y+h*.72,f,colr);c.globalAlpha=1;}
const chunks=[];Ls.forEach((L,li)=>{let q=[];L.words.forEach((w,i)=>{q.push(w);const len=q.map(x=>x[0]).join(' ').length,nx=L.words[i+1];if(!nx||/[.,:!?“]$/.test(w[0])||len+nx[0].length>15||q.length==3){chunks.push({li,w:q,end:/[.!?“]$/.test(w[0])});q=[];}});});chunks.forEach((k,i)=>{k.a=k.w[0][1]-.04;k.b=Math.min(i+1<chunks.length?chunks[i+1].w[0][1]-.04:END,k.w.at(-1)[2]+.5);});
function subs(t){const k=chunks.find(k=>t>=k.a&&t<k.b);if(!k)return;const p=cl((t-k.a)/.11),s=lerp(.8,1,1-Math.pow(1-p,3)),y=k.li<2?1560:1480,ws=k.w.map(w=>w[0].toUpperCase());let sz=92;c.font=F(700,sz);let w=c.measureText(ws.join(' ')).width;if(w>900){sz*=900/w;c.font=F(700,sz);w=c.measureText(ws.join(' ')).width;}c.save();c.translate(W/2,y);c.scale(s,s);let x=-w/2;const sp=c.measureText(' ').width;ws.forEach((q,i)=>{const on=t>=k.w[i][1]-.05,ww=c.measureText(q).width;c.globalAlpha=on?1:.4;c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=14;txt(q,x,0,F(700,sz),k.end&&i==ws.length-1?'#ff9a1e':'#fff',15,'left');c.shadowBlur=0;x+=ww+sp;});c.restore();c.globalAlpha=1;}
const vg=c.createRadialGradient(W/2,H/2,520,W/2,H/2,1180);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,8,.72)');
window.renderFrame=t=>{c.save();if(t<T0)roulette(t);else{const s=scene(t);c.fillStyle=vg;c.fillRect(0,0,W,H);const li=s[0];const f=1-(t-T0)/.35;if(f>0){c.fillStyle=`rgba(0,0,0,${f})`;c.fillRect(0,0,W,H);}
  pill('MONSTER-ROULETTE · NACHTKRAPP',150,F(700,34),58,'#ffb45a');let tm='';for(const[a,b]of times)if(t>=lt(a)-.06)tm=b;txt(tm+' UHR',W/2,252,F(700,32),'#ffb45a',7);
  for(const[a,s2]of tags){const q=t-lt(a);if(li==a&&q>.15)pill(s2,280,F(600,36),60,'#fff',ease((q-.15)/.2));}
  if(s[6].card){const a=ease((t-lt(10)-.2)/.25);c.save();c.globalAlpha=a;c.translate(W/2,1255+40*(1-a));c.rotate(-.02);c.fillStyle='#0d0a0a';rr(c,-400,-105,800,210,16);c.fill();c.save();c.clip();for(const y of[-105,81])for(let i=-10;i<24;i++){c.fillStyle=i%2?'#ff9a1e':'#17120e';c.beginPath();c.moveTo(-400+i*40,y+24);c.lineTo(-376+i*40,y);c.lineTo(-336+i*40,y);c.lineTo(-360+i*40,y+24);c.fill();}c.restore();txt('OMAS REGEL NR. 1',0,-28,F(600,40),'#ff9a1e');txt('SCHAU IHM NIE IN DIE AUGEN',0,42,F(700,60),'#fff');c.restore();}
  const fo=cl((t-(END-.35))/.3);if(fo>0){c.fillStyle=`rgba(0,0,0,${fo})`;c.fillRect(0,0,W,H);}}
 subs(t);c.restore();};
window.END=END;window.READY=true;
