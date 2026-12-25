import * as T from 'three';import {person,krampus,bell,monster,rr} from '../chars.js';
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
const B=new T.Scene();B.background=new T.Color('#1c0f0a');const bookC=document.createElement('canvas');bookC.width=1000;bookC.height=1400;const bookT=new T.CanvasTexture(bookC);bookT.colorSpace=T.SRGBColorSpace;{const g=bookC.getContext('2d');g.fillStyle='#d9c196';g.fillRect(0,0,1000,1400);for(let i=0;i<90;i++){g.fillStyle=`rgba(110,70,30,${rnd(i)*.10})`;g.beginPath();g.arc(rnd(i+1)*1000,rnd(i+2)*1400,20+rnd(i+3)*90,0,7);g.fill();}g.strokeStyle='#5a3a1c';g.lineWidth=8;g.strokeRect(50,50,900,1300);g.lineWidth=3;g.strokeRect(70,70,860,1260);g.fillStyle='#3a2010';g.textAlign='center';g.font=F(700,96);g.fillText('DER KRAMPUS',500,190);const k=new OffscreenCanvas(600,900);krampus(k.getContext('2d'),{t:.4,open:.3});g.save();g.filter='sepia(.7)';g.drawImage(k,60,230,700,1000);g.restore();g.save();g.translate(745,1010);g.lineWidth=9;g.strokeStyle='#2c170a';g.fillStyle='#e6b98a';g.beginPath();g.arc(0,-50,72,0,7);g.fill();g.stroke();g.fillStyle='#6b4420';g.beginPath();g.arc(0,-66,74,3.3,6.1);g.fill();g.stroke();for(const s of[-1,1]){g.fillStyle='#fff4dc';g.beginPath();g.arc(s*27,-42,20,0,7);g.fill();g.stroke();g.fillStyle='#20100a';g.beginPath();g.arc(s*27,-40,6,0,7);g.fill();}g.beginPath();g.moveTo(-118,0);g.lineTo(118,0);g.lineTo(88,215);g.lineTo(-88,215);g.closePath();g.fillStyle='#a8743a';g.fill();g.save();g.clip();g.lineWidth=5;for(let i=0;i<8;i++)for(let j=0;j<9;j++){g.strokeStyle='rgba(60,30,10,.7)';g.strokeRect(-130+j*30+(i%2)*15,i*28,28,26);}g.restore();g.stroke();g.fillStyle='#7d5122';g.beginPath();g.roundRect(-130,-14,260,34,14);g.fill();g.stroke();g.restore();g.font=F(600,44);g.fillText('Nimm niemals seine Glocke.',500,1290);}
const page=pl(B,2,2.8,std(bookT),0,0,0);box(B,4.4,3,.1,col('#5a2418'),0,0,-.1);pl(B,9,9,std(planks([110,62,36],10,false,22)),0,0,-.2);const bl=new T.PointLight('#ffb060',9,0,1.4);bl.position.set(.9,.9,1.6);B.add(bl,new T.AmbientLight('#7a5a50',.7));
const M=new T.Scene();M.background=new T.Color('#0a0606');{const w=pl(M,8,8,std(wood),0,0,0);const o=new T.Shape();o.absellipse(0,0,.92,1.32,0,Math.PI*2);const i=new T.Path();i.absellipse(0,0,.78,1.16,0,Math.PI*2);o.holes.push(i);const f=new T.Mesh(new T.ExtrudeGeometry(o,{depth:.12,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,curveSegments:48}),col('#b5873a'));f.position.z=.02;M.add(f);}
const mirC=document.createElement('canvas');mirC.width=780;mirC.height=1160;const mirT=new T.CanvasTexture(mirC);mirT.colorSpace=T.SRGBColorSpace;const mg=new T.CircleGeometry(1,64);mg.scale(.79,1.17,1);M.add(Object.assign(new T.Mesh(mg,new T.MeshBasicMaterial({map:mirT})),{}));M.children.at(-1).position.z=.03;const ml=new T.PointLight('#ffcf90',7,0,1.3);ml.position.set(1,1.3,2.2);M.add(ml,new T.AmbientLight('#5a5070',.6));
// ---------- Aufsteller
const cast={};for(const[k,h]of[['du',1.5],['emil',1.2],['oma',1.55],['krampus',2.45]]){const cv=document.createElement('canvas');cv.width=600;cv.height=900;const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(h*2/3,h),new T.MeshLambertMaterial({map:t,alphaTest:.45,transparent:true,side:2,...(k=='krampus'?{emissiveMap:t,emissive:new T.Color('#b08a80')}:{})}));m.castShadow=true;S.add(m);cast[k]={cv,t,m,h};}
function put(cam,k,x,y,z,o,sc=1){const a=cast[k];(k=='krampus'?krampus:(g,q)=>person(g,k,{...q,t:q.t+(k=='du'?.9:k=='emil'?2.1:0)}))(a.cv.getContext('2d'),o);a.t.needsUpdate=true;a.m.visible=true;a.m.scale.setScalar(sc);a.m.position.set(x,y+a.h*sc/2-.02,z);a.m.rotation.y=Math.atan2(cam.position.x-x,cam.position.z-z);}
const cam=new T.PerspectiveCamera(50,9/16,.05,90);
// ---------- Requisiten Krampus
const bellG=new T.Group();{const pf=[[.0,.2],[.045,.198],[.062,.18],[.07,.14],[.076,.09],[.09,.05],[.115,.018],[.135,0],[.128,0],[.1,.03]].map(q=>new T.Vector2(...q));const br=new T.MeshPhongMaterial({color:'#b87a1a',specular:'#ffdf90',shininess:60,emissive:'#241300',side:2});const b=new T.Mesh(new T.LatheGeometry(pf,40),br);b.castShadow=true;const dk=col('#5a3608');for(const[y,r]of[[.012,.128],[.055,.09],[.15,.071]]){const q=new T.Mesh(new T.TorusGeometry(r,.006,8,40),dk);q.rotation.x=Math.PI/2;q.position.y=y;bellG.add(q);}const h=new T.Mesh(new T.CylinderGeometry(.02,.016,.09,14),col('#5a2f18'));h.position.y=.24;const k=new T.Mesh(new T.SphereGeometry(.026,14,10),col('#5a2f18'));k.position.y=.29;bellG.add(b,h,k);}S.add(bellG);
const weave=tex(512,512,(g,w,h)=>{g.fillStyle='#5e3c1c';g.fillRect(0,0,w,h);for(let r=0;r<16;r++)for(let q=0;q<16;q++){const v=(r+q)%2;g.fillStyle=v?'#b5823f':'#8f6230';g.beginPath();g.roundRect(q*32+2,r*32+3,28,26,8);g.fill();}});
const bask=new T.Group();{const b=new T.Mesh(new T.CylinderGeometry(.42,.32,.85,32,1),std(weave));b.position.y=.43;b.castShadow=true;const rim=new T.Mesh(new T.TorusGeometry(.42,.04,10,36),col('#8a5a28'));rim.rotation.x=Math.PI/2;rim.position.y=.85;const lid=new T.Mesh(new T.CylinderGeometry(.43,.44,.07,32),std(weave));lid.position.y=.9;const st1=new T.Mesh(new T.BoxGeometry(.08,.9,.02),col('#3a2014'));st1.position.set(.12,.45,.4);bask.add(b,rim,lid,st1);bask.lid=lid;}bask.position.set(-1.6,0,-1.9);S.add(bask);
const legs=[-.68,-.34].map(z=>{const g=new T.Group();const l=new T.Mesh(new T.CylinderGeometry(.1,.075,1.1,14),col('#5a3322'));l.position.y=.68;const h=new T.Mesh(new T.CylinderGeometry(.075,.12,.17,14),col('#2c2834'));h.position.y=.085;g.add(l,h);for(let i=0;i<26;i++){const f=new T.Mesh(new T.ConeGeometry(.035,.2,5),col(i%2?'#6e4230':'#4a2a1e'));const a=i*2.4;f.position.set(Math.cos(a)*.095,.24+(i/26)*.85,Math.sin(a)*.095);f.rotation.x=Math.PI;g.add(f);}g.position.set(-2.62,0,z);S.add(g);return g;});
const mk=document.createElement('canvas');mk.width=600;mk.height=900;krampus(mk.getContext('2d'),{t:.6});const mkT=new T.CanvasTexture(mk);mkT.colorSpace=T.SRGBColorSpace;
const mask=(sc,h,tint)=>{const m=new T.Mesh(new T.PlaneGeometry(h*2/3,h),new T.MeshBasicMaterial({map:mkT,alphaTest:.4,color:tint,transparent:true,fog:false})),f=spr(glowT,h*.9,h*.9,1);sc.add(m,f);m.fl=f;m.h=h;return m;};
const winK=[0,1,2,3,4].map(()=>mask(S,.62,'#8d8fb0')),six=mask(S,1.3,'#5c5470'),outK=[0,1,2,3,4].map(()=>mask(X,1.25,'#b8a8a8')),roofK=mask(X,1.7,'#a08a88');
const place=(m,x,y,z,on=true,fl=true)=>{m.visible=on;m.fl.visible=on&&fl;m.position.set(x,y+m.h/2,z);m.fl.position.set(x+m.h*.3,y+m.h*.55,z+.03);};
const moonD=new T.Mesh(new T.CircleGeometry(2.6,48),new T.MeshBasicMaterial({color:'#e9eefc',fog:false}));moonD.position.set(.2,6.3,-22);X.add(moonD);
// ---------- Shots
const lt=(i,w)=>{const L=Ls[i].words;return w===undefined?L[0][1]:L.at(w)[1];};
const mv=t=>{for(const l of Ls)for(const w of l.words)if(t>=w[1]&&t<w[2])return .5+.5*Math.sin(t*26);return 0;};
const two=(a,b)=>t=>[['du',-.62,.14,-.55,{t,...a}],['emil',.62,.27,-.55,{t,...b}]];
const EC=[[.5,1.28,1.1],[.62,.99,-.55],[.55,1.27,.8],[.62,1.02,-.55]],DC=[[-.35,1.4,1.2],[-.6,1.08,-.5],[-.5,1.38,.95],[-.6,1.1,-.5]];
const SH=[
 [2,0,[0,3.2,10.5],[0,2.6,-3],[0,1.8,7],[0,2.2,-3],{s:X}],
 [3,0,[0,1.55,3.0],[0,.95,-.2],[.1,1.45,2.45],[0,1,-.2],{lamp:1,p:two({},{look:[-.8,.1]})}],
 [3,.52,[-.1,1.35,1.5],[.12,.9,0],[.05,1.25,1.05],[.3,.95,-.2],{lamp:1,p:two({look:[.7,0]},{mood:'happy'})}],
 [4,0,[-1.2,1.0,6.4],[-.4,1.1,0],[1.0,.95,5.6],[.4,1.1,0],{s:X,walk:1}],
 [5,0,...DC,{lamp:1,p:t=>[['du',-.62,.14,-.55,{t,mood:t<lt(5,2)?'happy':'neutral',mouth:t<lt(5,2)?0:mv(t)}]]}],
 [6,0,[.3,1.5,.4],[-.5,1.4,-2.5],[-.35,1.5,-.9],[-.5,1.45,-2.6],{lamp:.55,open:1,win:1,p:t=>[['emil',-1.12,.12,-1.95,{t,arms:'point',look:[.9,0]}]]}],
 [6,.62,[-.5,1.55,-1.6],[-.5,.98,-4.3],[-.5,1.55,-1.8],[-.5,.96,-4.3],{lamp:.3,open:1,win:1}],
 [7,0,[-.75,1.55,-1.9],[-.95,.96,-4.3],[-.35,1.55,-2.0],[-.2,.96,-4.3],{lamp:.3,open:1,win:1}],
 [7,.66,[-.3,1.5,-2.1],[.15,1.05,-4],[-.1,1.45,-2.7],[.3,1.08,-4],{lamp:.3,open:1,win:2}],
 [8,0,[.25,-.3,3.6],[0,0,0],[-.1,.1,2.7],[0,.1,0],{s:B}],
 [8,.6,[-.4,.1,1.8],[-.2,0,0],[.35,-.45,1.75],[.35,-.5,0],{s:B}],
 [9,0,[.5,-.6,1.5],[.49,-.8,0],[.5,-.6,1.0],[.49,-.72,0],{s:B}],
 [10,0,...EC,{lamp:1,card:1,p:t=>[['emil',.62,.27,-.55,{t,mood:'scared',mouth:mv(t)}]]}],
 [11,0,[.3,1.35,1.35],[.12,.88,.12],[.18,1.05,.85],[.12,.86,.12],{lamp:.75,shake:.2}],
 [12,0,...EC,{lamp:1,p:t=>[['emil',.62,.27,-.55,{t,mood:'cry',mouth:mv(t),arms:'mouth',look:[-.6,.6]}]]}],
 [13,0,[-.2,1.5,-.5],[-.5,1.45,-2.6],[-.5,1.5,-1.95],[-.5,1.45,-4],{lamp:.3,open:1}],
 [14,0,[.35,.9,.9],[.1,2.6,-.6],[.2,.95,.6],[-.1,2.6,-.7],{lamp:.7,shake:1.4,dust:1}],
 [14,.55,[.6,1.6,3.6],[0,3.3,-3],[.3,1.9,2.2],[0,3.75,-3],{s:X,roof:1}],
 [15,0,[-.2,1.25,-.85],[-2.8,.85,-.5],[-.95,.95,-.6],[-2.8,.62,-.5],{lamp:.45,soot:1,shake:1,ember:1,fl:3.5,fp:[-1.5,1.5,.1]}],
 [16,0,[0,1.6,2.8],[0,1,-.3],[0,1.5,2.5],[0,1,-.3],{lamp:t=>t<lt(16,2)?1:t<lt(16,3)?(Math.sin(t*70)>0?.8:.05):0,p:two({mood:'scared',look:[0,-1]},{mood:'scared',look:[0,-1]})}],
 [17,0,[0,1.35,2.7],[0,1.2,-1],[0,1.3,1.9],[0,1.35,-1],{fl:2.2,fp:[1.2,2.4,-1.9],dim:.12,p:t=>[['krampus',0,0,-1.3,{t}]]}],
 [17,.55,[-.5,1.45,1.0],[0,1.55,-1.0],[.3,1.45,.75],[0,1.6,-1.0],{fl:3.6,fp:[.9,2.2,.3],dim:.3,p:t=>[['krampus',0,0,-1.0,{t,tilt:.12,look:Math.sin(t*2)}]]}],
 [18,0,[.15,1.5,1.1],[0,1.55,-.7],[.05,1.6,.6],[0,1.6,-.7],{fl:5,fp:[-.8,2.2,.7],red:1,dim:.4,p:t=>[['krampus',0,0,-.7,{t,tilt:-.08,open:t>lt(18,4)-.05?mv(t):0}]]}],
 [19,0,[.5,1.3,1.35],[.45,1.0,-.55],[.5,1.3,1.15],[.5,1.0,-.55],{fl:4,fp:[.2,1.7,1.2],p:t=>[['emil',.62,.27,-.55,{t,mood:'cry'}]]}],
 [19,.24,[-.3,1.45,1.55],[-.5,1.08,-.5],[-.42,1.42,1.15],[-.52,1.12,-.5],{nobell:1,fl:4,fp:[.1,1.8,1.2],p:t=>[['du',-.62,.14,-.55,{t,mood:'scared',arms:'hold',bell:1,mouth:t>lt(19,7)?mv(t):0}]]}],
 [20,0,[0,1.55,1.5],[0,1.55,-.7],[0,1.65,.18],[0,1.66,-.7],{nobell:1,fl:4.6,fp:[.8,2.2,.8],red:1,dim:.4,p:t=>[['krampus',0,0,-.7,{t,tilt:.12*Math.sin(t*1.3),open:.15}]]}],
 [21,0,[.35,1.35,1.75],[.12,1.25,-.7],[.15,1.4,1.25],[.05,1.4,-.7],{nobell:1,fl:5,fp:[.6,2.1,.9],dim:.4,p:t=>[['krampus',0,0,-.7,{t,bell:1,tilt:t>lt(21,4)?Math.sin(t*16)*.05:0,open:t>lt(21,4)?.6+.4*Math.sin(t*16):0}]]}],
 [22,0,[0,1.6,2.8],[0,1,-.3],[0,1.5,2.5],[0,1,-.3],{nobell:1,lamp:t=>t>lt(22,-1)?1:t>lt(22,4)?(Math.sin(t*60)>0?.7:.05):0,fl:1.4,fp:[0,2,1.4],p:t=>two({mood:t>lt(22,-1)+.2?'neutral':'scared'},{mood:'scared',look:[-.5,0]})(t)}],
 [23,0,[1.3,1.35,.9],[1.95,1.0,-2.5],[1.6,1.3,.1],[1.95,1.05,-2.5],{nobell:1,lamp:1,door:1,snow:1,p:t=>[['oma',1.97,0,-2.62,{t,mood:'happy',arms:'hug'}]]}],
 [24,0,[1.35,1.4,1.5],[.7,.85,-1.2],[1.2,1.35,1.0],[.72,.87,-1.2],{nobell:1,lamp:1,p:t=>[['oma',.98,0,-1.3,{t,mood:'happy',arms:'hug'}],['emil',.62,0,-1.12,{t,mood:'happy',arms:'hug'}],['du',.05,0,-1.55,{t,mood:'happy'}]]}],
 [25,0,[-.85,1.5,.7],[-1.55,.6,-1.9],[-1.0,1.35,.1],[-1.6,.5,-1.9],{nobell:1,lamp:.6,bask:1}],
 [26,0,[-1.0,1.3,0],[-1.6,.5,-1.9],[-1.25,1.15,-.5],[-1.6,.5,-1.9],{nobell:1,lamp:.45,bask:2,shake:.6}],
 [27,0,[.35,1.4,1.7],[.6,1.05,-1.2],[.52,1.32,.35],[.62,1.24,-1.2],{nobell:1,lamp:t=>t>lt(27,2)?(Math.sin(t*50)>.2?.5:.12):.6,fl:2,fp:[.2,.5,.2],end:1,p:t=>[['oma',.62,0,-1.2,{t,mood:t>lt(27,2)?'hollow':'happy',glow:cl((t-lt(27,2))*4),horns:ease((t-lt(27,3))/.35),arms:'hold',bell:1,ring:t>lt(27,2)?6:0}]]}],
];
SH.forEach(s=>{const a=s[0],t0=lt(a)-.06,t1=a+1<Ls.length?lt(a+1)-.06:END;s.t0=t0+(t1-t0)*s[1];});SH.forEach((s,i)=>s.t1=i+1<SH.length?SH[i+1].t0:END);const T0=SH[0].t0;
const val=(v,t,d=0)=>typeof v=='function'?v(t):v??d,MIN=[[2,570],[4,574],[6,581],[11,590],[14,597],[16,600],[22,606]];
function scene(t){let s=SH[0];for(const q of SH)if(t>=q.t0)s=q;const o=s[6],u=(t-s.t0)/(s.t1-s.t0),e=ease(u)*.6+u*.4,L=(a,b)=>a.map((v,i)=>lerp(v,b[i],e));cam.position.set(...L(s[2],s[4]));const tg=L(s[3],s[5]);cam.position.x+=Math.sin(t*2.1)*.012;cam.position.y+=Math.sin(t*1.7+1)*.01;
 if(o.shake)for(const a of HITS)if(t>=a&&t<a+.25)cam.position.y+=Math.sin((t-a)*90)*.03*o.shake*(1-(t-a)*4);
 cam.lookAt(...tg);const sc=o.s||S;
 if(sc===X){setP(snow,i=>{const v=2+rnd(i)*2;return[((rnd(i+1)*26+t*v*.8)%26)-13,8-((rnd(i+2)*9+t*v)%9),rnd(i+3)*18-8];});outK.forEach((m,i)=>place(m,-2.7+i*1.15+(t-s.t0)*.35,.15+Math.abs(Math.sin(t*4+i*1.3))*.09,.6+(i%2)*.7,!!o.walk));const rk=ease((t-lt(14,4)+.1)/.3);place(roofK,0,3.05-(1-rk)*1.6,-3.35,!!o.roof,false);}
 if(sc===S){for(const k in cast)cast[k].m.visible=false;(o.p?o.p(t):[]).forEach(p=>put(cam,...p));
  const lm=val(o.lamp,t);lamp.intensity=11*lm;cL.intensity=lm>.1?1.6*lm:0;cL.position.y=1.9;cand.visible=false;
  amb.intensity=lm>.1?.35+.85*lm:.34;moon.intensity=o.open?26:lm>.1?6:10;fill.intensity=o.fl||0;fill.position.set(...(o.fp||[0,2,1.2]));fill.color.set(o.end?'#ff6a30':o.red?'#ff9a80':'#8fb0ff');emb.intensity=o.ember?1.8*(1+.15*Math.sin(t*13)):0;cast.krampus.m.material.emissiveIntensity=o.dim??.3;
  cur.forEach((m,i)=>{const d=i?1:-1,op=o.open?1:0;m.scale.x=1-.62*op;m.position.x=-.5+d*(.29+.24*op)+Math.sin(t*1.8+i)*.006;});fea.visible=false;claw.forEach(m=>m.visible=false);
  winK.forEach((m,i)=>place(m,-1.12+i*.31,.46+Math.abs(Math.sin(t*3+i))*.03,-4.3+(i%2)*.1,!!o.win));place(six,.3,.36,-4.05,o.win==2,false);
  doorG.rotation.y=o.door?-1.75*ease((t-s.t0)/.5):0;snowIn.visible=!!o.snow||!!o.open;if(snowIn.visible)setP(snowIn,i=>[(o.snow?1:-1.6)+((rnd(i)*2.2+t*.5)%2.2),3-((rnd(i+2)*3+t*(.7+rnd(i)))%3),-2.65-rnd(i+3)*1.6]);
  bellG.visible=!o.nobell;const rg=s[0]==11?Math.sin(t*22)*.12*(1-ease(u*1.6)):0;bellG.position.set(.12,.77,.12);bellG.rotation.z=rg;
  bask.visible=!!o.bask||s[0]>=22;let bz=0;if(o.bask==2)for(const a of HITS)if(t>=a&&t<a+.3)bz=Math.sin((t-a)*60)*.07*(1-(t-a)/.3);bask.rotation.z=bz;bask.lid.position.y=.9+Math.abs(bz)*.9;
  const lg=ease((t-lt(15,5))/.35);legs.forEach((g,i)=>{g.visible=!!o.soot;g.position.y=1.5*(1-ease((t-lt(15,5)-i*.3)/.3));});
  soot.visible=!!o.soot||!!o.dust;if(o.soot)setP(soot,i=>[-2.75+rnd(i)*.4,1.1-((rnd(i+1)*1.1+t*(.7+rnd(i)))%1.1),-.95+rnd(i+2)*.9]);if(o.dust)setP(soot,i=>[-1+rnd(i)*2.2,2.7-((rnd(i+1)*2+t*(.8+rnd(i)))%2),-1.4+rnd(i+2)*1.8]);
  let mn=570;for(const[a,b]of MIN)if(s[0]>=a)mn=b;clock(mn,t%60);}
 R.render(sc,cam);c.drawImage(R.domElement,0,0,W,H);
 if(o.red){c.fillStyle=`rgba(150,20,0,${.10+.05*Math.sin(t*5)})`;c.fillRect(0,0,W,H);}
 return s;}
const HITS=[];{const a=lt(14);for(let i=0;i<3;i++)HITS.push(a+.15+i*.55);HITS.push(lt(15,5)+.28,lt(15,5)+.58);const k=lt(26,2);for(let i=0;i<4;i++)HITS.push(k+i*.27);HITS.push(lt(26,4)+.1,lt(26,6)+.1,lt(26,-1));}
window.HITS=HITS;window.SHOTS=SH.map(s=>[s[0],s.t0]);
// ---------- Roulette
const NM=['NACHTKRAPP','WENDIGO','KLABAUTER','BANSHEE','MOTHMAN','KRAMPUS','KAPPA','GOLEM'],MC=NM.map(()=>new OffscreenCanvas(600,900));NM.forEach((n,i)=>monster(MC[i].getContext('2d'),n,1));const big=new OffscreenCanvas(1200,1800),bk=big.getContext('2d');
const txt=(s,x,y,f,fill,lw=0,al='center',st='#000')=>{c.font=f;c.textAlign=al;c.textBaseline='alphabetic';if(lw){c.lineWidth=lw;c.lineJoin='round';c.strokeStyle=st;c.strokeText(s,x,y);}c.fillStyle=fill;c.fillText(s,x,y);};
function roulette(t){const stop=lt(1)-.25,g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b0a12');g.addColorStop(.5,'#26202e');g.addColorStop(1,'#08070c');c.fillStyle=g;c.fillRect(0,0,W,H);
 const u=cl(t/stop),pos=lerp(0,NM.length*3+5,1-Math.pow(1-u,3.2)),SP=430,z=t>stop?ease((t-stop)/.55):0;c.save();const zz=1+z*1.25;c.translate(W/2,1000);c.scale(zz,zz);c.translate(-W/2,-1000+z*60);
 for(let i=Math.floor(pos)-3;i<=pos+3;i++){const x=W/2+(i-pos)*SP,k=((i%8)+8)%8;c.fillStyle='#17141d';rr(c,x-200,520,400,860,18);c.fill();c.lineWidth=7;c.strokeStyle='#3b3344';c.stroke();const q=c.createLinearGradient(0,520,0,1380);q.addColorStop(0,'rgba(255,225,170,.5)');q.addColorStop(1,'rgba(255,190,120,.04)');c.fillStyle=q;c.beginPath();c.moveTo(x-40,524);c.lineTo(x+40,524);c.lineTo(x+185,1330);c.lineTo(x-185,1330);c.fill();c.fillStyle='#2c2432';c.beginPath();c.ellipse(x,1325,180,42,0,0,7);c.fill();c.lineWidth=8;c.strokeStyle='#e0861e';c.stroke();
  if(k==5&&z>0){monster(bk.canvas.__m||(bk.canvas.__m=new OffscreenCanvas(600,900).getContext('2d')),NM[5],t);krampus(bk.canvas.__m,{t,open:.5+.5*Math.sin(t*9)});c.drawImage(bk.canvas.__m.canvas,x-250,585,500,750);}else c.drawImage(MC[k],x-235,625,470,705);
  if(z<.3){c.fillStyle='#0c0a10';rr(c,x-150,540,300,62,10);c.fill();c.lineWidth=4;c.strokeStyle='#e0861e';c.stroke();txt(NM[k],x,585,F(700,40),'#fff');}}
 c.restore();
 if(z<.4){c.globalAlpha=1-z*2.5;c.fillStyle='#ffb21e';c.fillRect(W/2-5,470,10,960);for(const[y,d]of[[470,1],[1430,-1]]){c.beginPath();c.moveTo(W/2-34,y-20*d);c.lineTo(W/2+34,y-20*d);c.lineTo(W/2,y+34*d);c.fill();}
  txt('MONSTER',W/2-8,300,F(900,112,'Montserrat'),'#fff',14);txt('ROULETTE',W/2,410,F(900,112,'Montserrat'),'#ff9a1e',14);c.globalAlpha=1;}
 else{const a=ease((z-.4)/.6);c.fillStyle=`rgba(0,0,0,${.35*a})`;c.fillRect(0,1290,W,300);txt('KRAMPUS',W/2,1420,F(900,150,'Montserrat'),'#ff9a1e',18);
  if(t>lt(1,2)){const y=270;c.save();c.translate(W/2,y);c.rotate(Math.sin(t*3)*.03);rr(c,-160,-100,320,200,24);c.fillStyle='#24427e';c.fill();c.save();c.clip();for(const[x,h,w]of[[-90,120,120],[70,105,130],[-10,165,130]]){c.fillStyle='#7f93b8';c.beginPath();c.moveTo(x-w,100);c.lineTo(x,100-h);c.lineTo(x+w,100);c.fill();c.fillStyle='#fff';c.beginPath();c.moveTo(x-w*.34,100-h*.66);c.lineTo(x,100-h);c.lineTo(x+w*.34,100-h*.66);c.lineTo(x+w*.1,100-h*.56);c.lineTo(x-w*.08,100-h*.7);c.fill();}c.restore();c.lineWidth=9;c.strokeStyle='#ff9a1e';rr(c,-160,-100,320,200,24);c.stroke();c.restore();}}
 const fo=cl((t-(T0-.3))/.3);if(fo>0){c.fillStyle=`rgba(0,0,0,${fo})`;c.fillRect(0,0,W,H);}}
// ---------- Overlays
const tags=[[2,'5. DEZEMBER'],[3,'EMIL, 7'],[4,'KRAMPUSLAUF'],[6,'5 MASKEN'],[7,'6 ?!'],[8,'ALTER ALPENBRAUCH'],[11,'WOHER KOMMT DIE?'],[13,'0 MASKEN'],[16,'STROMAUSFALL'],[22,'WEG?'],[24,'GESCHAFFT?']];
const times=[[2,'21:30'],[4,'21:34'],[6,'21:41'],[11,'21:50'],[14,'21:57'],[16,'22:00'],[22,'22:06']];
function pill(s,y,f,h,colr,a=1){c.font=f;const w=c.measureText(s).width+44;c.globalAlpha=a;c.fillStyle='rgba(12,8,8,.86)';rr(c,W/2-w/2,y,w,h,h/2);c.fill();c.lineWidth=4;c.strokeStyle='#ff9a1e';c.stroke();txt(s,W/2,y+h*.72,f,colr);c.globalAlpha=1;}
const chunks=[];Ls.forEach((L,li)=>{let q=[];L.words.forEach((w,i)=>{q.push(w);const len=q.map(x=>x[0]).join(' ').length,nx=L.words[i+1];if(!nx||/[.,:!?“]$/.test(w[0])||len+nx[0].length>15||q.length==3){chunks.push({li,w:q,end:/[.!?“]$/.test(w[0])});q=[];}});});chunks.forEach((k,i)=>{k.a=k.w[0][1]-.04;k.b=Math.min(i+1<chunks.length?chunks[i+1].w[0][1]-.04:END,k.w.at(-1)[2]+.5);});
function subs(t){const k=chunks.find(k=>t>=k.a&&t<k.b);if(!k)return;const p=cl((t-k.a)/.11),s=lerp(.8,1,1-Math.pow(1-p,3)),y=k.li<2?1560:1480,ws=k.w.map(w=>w[0].toUpperCase());let sz=92;c.font=F(700,sz);let w=c.measureText(ws.join(' ')).width;if(w>900){sz*=900/w;c.font=F(700,sz);w=c.measureText(ws.join(' ')).width;}c.save();c.translate(W/2,y);c.scale(s,s);let x=-w/2;const sp=c.measureText(' ').width;ws.forEach((q,i)=>{const on=t>=k.w[i][1]-.05,ww=c.measureText(q).width;c.globalAlpha=on?1:.4;c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=14;txt(q,x,0,F(700,sz),k.end&&i==ws.length-1?'#ff9a1e':'#fff',15,'left');c.shadowBlur=0;x+=ww+sp;});c.restore();c.globalAlpha=1;}
const vg=c.createRadialGradient(W/2,H/2,520,W/2,H/2,1180);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,8,.72)');
window.renderFrame=t=>{c.save();if(t<T0)roulette(t);else{const s=scene(t);c.fillStyle=vg;c.fillRect(0,0,W,H);const li=s[0];const f=1-(t-T0)/.35;if(f>0){c.fillStyle=`rgba(0,0,0,${f})`;c.fillRect(0,0,W,H);}
  pill('MONSTER-ROULETTE · KRAMPUS',150,F(700,34),58,'#ffb45a');let tm='';for(const[a,b]of times)if(t>=lt(a)-.06)tm=b;txt(tm+' UHR',W/2,252,F(700,32),'#ffb45a',7);
  for(const[a,s2]of tags){const q=t-lt(a);if(li==a&&q>(li==7?t-lt(7,-1)<0?9:.15:.15))pill(s2,280,F(600,36),60,'#fff',ease((q-.15)/.2));}
  if(s[6].card){const a=ease((t-lt(10)-.2)/.25);c.save();c.globalAlpha=a;c.translate(W/2,1255+40*(1-a));c.rotate(-.02);c.fillStyle='#0d0a0a';rr(c,-400,-105,800,210,16);c.fill();c.save();c.clip();for(const y of[-105,81])for(let i=-10;i<24;i++){c.fillStyle=i%2?'#ff9a1e':'#17120e';c.beginPath();c.moveTo(-400+i*40,y+24);c.lineTo(-376+i*40,y);c.lineTo(-336+i*40,y);c.lineTo(-360+i*40,y+24);c.fill();}c.restore();txt('OMAS REGEL NR. 1',0,-28,F(600,40),'#ff9a1e');txt('NIMM NIE SEINE GLOCKE',0,42,F(700,60),'#fff');c.restore();}
  const fo=cl((t-(END-.35))/.3);if(fo>0){c.fillStyle=`rgba(0,0,0,${fo})`;c.fillRect(0,0,W,H);}}
 subs(t);c.restore();};
window.END=END;window.READY=true;
