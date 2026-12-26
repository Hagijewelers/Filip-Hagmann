import * as T from 'three';import {person,monster,rr} from '../chars.js';import {silbon,face,hand,dog,boneP} from './figs.js';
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
const S=new T.Scene();S.background=new T.Color('#060812');const wood=tex(1024,1024,(g,w,h)=>{g.fillStyle='#a8743f';g.fillRect(0,0,w,h);for(let i=0;i<420;i++){g.fillStyle=`rgba(${i%2?'60,28,10':'235,180,120'},${.03+rnd(i)*.06})`;g.beginPath();g.ellipse(rnd(i+1)*w,rnd(i+2)*h,20+rnd(i+3)*90,8+rnd(i+4)*40,rnd(i)*3,0,7);g.fill();}g.strokeStyle='rgba(40,16,6,.7)';for(let i=0;i<13;i++){g.lineWidth=2+rnd(i)*3;let x=rnd(i+7)*w,y=rnd(i+8)*h;g.beginPath();g.moveTo(x,y);for(let k=0;k<6;k++){x+=(rnd(i*6+k)-.5)*90;y+=20+rnd(i*7+k)*40;g.lineTo(x,y);}g.stroke();}g.fillStyle='rgba(60,24,10,.55)';g.fillRect(0,h*.86,w,h*.14);}),floor=tex(1024,1024,(g,w,h)=>{g.fillStyle='#2a120b';g.fillRect(0,0,w,h);for(let y=0;y<8;y++)for(let x=0;x<8;x++){const v=rnd(x*9+y)*34;g.fillStyle=`rgb(${126+v},${60+v*.6},${38+v*.4})`;g.beginPath();g.roundRect(x*128+5,y*128+5,118,118,8);g.fill();}}),dark='#3a2216';
pl(S,6,5,std(floor),0,0,0,0,-Math.PI/2);pl(S,6,5,std(planks([84,52,32],12,true,90)),0,2.8,0,0,Math.PI/2);
// Rückwand mit Fensterloch
const wm=std(wood);const seg=(x0,x1,y0,y1)=>{const m=pl(S,x1-x0,y1-y0,wm.clone(),(x0+x1)/2,(y0+y1)/2,-2.5);m.material.map=wood.clone();m.material.map.repeat.set((x1-x0)/3,(y1-y0)/2.8);m.material.map.offset.set(0,y0/2.8);m.material.map.wrapS=T.RepeatWrapping;m.material.map.needsUpdate=true;};
seg(-3,-1.05,0,2.8);seg(.05,1.45,0,2.8);seg(-1.05,.05,0,.95);seg(-1.05,.05,2.1,2.8);seg(1.45,2.45,2.05,2.8);seg(2.45,3,0,2.8);
pl(S,5,2.8,std(wood),-3,1.4,0,Math.PI/2);pl(S,5,2.8,std(wood),3,1.4,0,-Math.PI/2);pl(S,6,2.8,std(wood),0,1.4,2.5,Math.PI);
for(const x of[-2,0,2])box(S,.16,.18,5,col(dark),x,2.7,0,false);
// Fensterrahmen
for(const[a,b,x,y]of[[1.24,.08,-.5,2.12],[1.24,.1,-.5,.93],[.08,1.24,-1.08,1.52],[.08,1.24,.08,1.52],[.04,1.15,-.5,1.52],[1.1,.04,-.5,1.55]])box(S,a,b,.1,col('#5b3520'),x,y,-2.47);
const plain=(g,w,h,hz)=>{const q=g.createLinearGradient(0,0,0,hz);q.addColorStop(0,'#070b1e');q.addColorStop(1,'#33405f');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='#161d1c';g.fillRect(0,hz,w,h-hz);for(let i=0;i<5;i++){const x=w*(.08+i*.21+rnd(i)*.05),s=w*(.05+rnd(i+3)*.04);g.strokeStyle='#0b0f16';g.lineWidth=s*.12;g.beginPath();g.moveTo(x,hz+4);g.quadraticCurveTo(x+s*.2,hz-s,x,hz-s*2);g.stroke();for(let k=0;k<8;k++){const a=k*.785;g.beginPath();g.moveTo(x,hz-s*2);g.quadraticCurveTo(x+Math.cos(a)*s*.7,hz-s*2+Math.sin(a)*s*.5-s*.35,x+Math.cos(a)*s,hz-s*2+Math.sin(a)*s*.7);g.stroke();}}g.strokeStyle='#26302a';g.lineWidth=3;for(let i=0;i<w/4;i++){const x=rnd(i)*w,y=hz+rnd(i+1)*(h-hz);g.beginPath();g.moveTo(x,y);g.lineTo(x+rnd(i+2)*10-5,y-10-rnd(i+3)*16);g.stroke();}};
const nightT=tex(2048,900,(g,w,h)=>plain(g,w,h,670));
const night=pl(S,10,4.4,new T.MeshBasicMaterial({map:nightT}),.8,1.6,-4.6);
const curT=tex(256,512,(g,w,h)=>{g.fillStyle='#3f6d74';g.fillRect(0,0,w,h);for(let i=0;i<8;i++){const q=g.createLinearGradient(i*32,0,i*32+32,0);q.addColorStop(0,'rgba(0,0,0,.4)');q.addColorStop(.5,'rgba(255,220,200,.12)');q.addColorStop(1,'rgba(0,0,0,.4)');g.fillStyle=q;g.fillRect(i*32,0,32,h);}g.fillStyle='#e8d5b0';for(let y=40;y<h;y+=90)for(let x=(y/90|0)%2*32+16;x<w;x+=64){g.beginPath();g.arc(x,y,8,0,7);g.fill();}});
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
const X=new T.Scene();X.background=new T.Color('#0a0f22');X.fog=new T.Fog('#141c30',10,46);const xg=new T.PlaneGeometry(120,80);xg.rotateX(-Math.PI/2);X.add(new T.Mesh(xg,col('#4a5638')));
const grT=tex(256,256,g=>{for(let i=0;i<46;i++){const x=20+rnd(i)*216;g.strokeStyle=i%3?'#4d5a34':'#7a7a44';g.lineWidth=5;g.beginPath();g.moveTo(x,256);g.quadraticCurveTo(x+rnd(i+1)*30-15,150,x+(rnd(i+2)-.5)*110,30+rnd(i+3)*120);g.stroke();}});const grM=new T.MeshLambertMaterial({map:grT,alphaTest:.35,side:2});for(let i=0;i<190;i++){const z=6-rnd(i)*26,x=(rnd(i+50)-.5)*(12+(6-z)*1.4);if(Math.abs(x)<2.4&&z>-5&&z<1.2)continue;if(x>-.6&&x<1.7&&z>1&&z<6)continue;const q=new T.Mesh(new T.PlaneGeometry(1,.9+rnd(i+9)*.5),grM);q.position.set(x,.42,z);X.add(q);}
const palm=(x,z,h)=>{const tr=new T.Mesh(new T.CylinderGeometry(.1,.17,h,9),col('#4a3a2a'));tr.position.set(x,h/2,z);X.add(tr);for(let i=0;i<11;i++){const l=new T.Mesh(new T.ConeGeometry(.2,2.1,4),col(i%2?'#2f4a30':'#3c5a36'));l.geometry.translate(0,1.05,0);l.scale.z=.25;l.position.set(x,h,z);l.rotation.set(0,i*.571,0);l.rotateZ(1.35+(i%3)*.28);X.add(l);}};[[-3.6,-6,5],[4.2,-8,5.8],[-7,-13,6],[8,-15,6],[2.6,-17,5.5],[-3,-20,6]].forEach(q=>palm(...q));
{const h=new T.Group();h.position.set(0,0,-3);const b=new T.Mesh(new T.BoxGeometry(3.4,2,2.6),std(wood));b.position.y=1;h.add(b);const straw=tex(512,512,(g,w,H)=>{g.fillStyle='#6b5630';g.fillRect(0,0,w,H);for(let i=0;i<900;i++){g.strokeStyle=i%2?'rgba(190,160,90,.5)':'rgba(40,26,8,.5)';g.lineWidth=3;const x=rnd(i)*w,y=rnd(i+1)*H;g.beginPath();g.moveTo(x,y);g.lineTo(x+rnd(i+2)*8-4,y+60);g.stroke();}});
 for(const s of[-1,1]){const r=new T.Mesh(new T.BoxGeometry(4.3,.2,2.1),std(straw));r.position.set(0,2.55,s*.85);r.rotation.x=s*.52;h.add(r);}for(const s of[-1,1]){const gb=new T.Mesh(new T.CylinderGeometry(0,1.3,1.0,4,1),std(wood));gb.rotation.y=Math.PI/4;gb.scale.x=.08;gb.position.set(s*1.62,2.4,0);h.add(gb);}
 const dk=new T.Mesh(new T.BoxGeometry(3.8,.14,1.2),std(planks([88,58,36],8,true,5)));dk.position.set(0,.07,1.85);h.add(dk);const ro=new T.Mesh(new T.BoxGeometry(4.1,.1,1.4),std(straw));ro.position.set(0,1.98,1.95);ro.rotation.x=.16;h.add(ro);for(const x of[-1.75,1.75]){const q=new T.Mesh(new T.CylinderGeometry(.06,.07,1.9,10),col('#3f2818'));q.position.set(x,.98,2.35);h.add(q);}X.add(h);}
const winM=new T.MeshBasicMaterial({color:'#ffb34a'});for(const x of[-.85,.35]){const w=new T.Mesh(new T.PlaneGeometry(.55,.55),winM);w.position.set(x,1.15,-1.68);X.add(w);for(const[a,b]of[[.04,.55],[.55,.04]]){const k=new T.Mesh(new T.BoxGeometry(a,b,.04),col('#2a180e'));k.position.set(x,1.15,-1.66);X.add(k);}}{const d=new T.Mesh(new T.PlaneGeometry(.55,1.35),col('#3a2114'));d.position.set(1.15,.82,-1.68);X.add(d);}
const xh=new T.HemisphereLight('#7088c8','#1c2418',1.1);X.add(xh);const xm=new T.DirectionalLight('#9ab4ff',1.1);xm.position.set(5,9,2);X.add(xm);const xw=new T.PointLight('#ff9a3a',9,0,1.6);xw.position.set(-.2,1.1,-.9);X.add(xw);const snow=pts(X,70,.09,'#d8ff7a');
// ---------- Knochen
const K=new T.Scene();K.background=new T.Color('#05060c');pl(K,8,8,std(planks([92,60,38],9,true,33)),0,0,0,0,-Math.PI/2);const kl=new T.PointLight('#9fb4ff',7,0,1.4);kl.position.set(-1.1,1.7,.9);kl.castShadow=true;kl.shadow.mapSize.set(512,512);kl.shadow.bias=-.004;K.add(kl,new T.AmbientLight('#4a5280',.75));
const boneM=()=>{const g=new T.Group(),mt=col('#e3d8ba'),a=new T.Mesh(new T.CylinderGeometry(.035,.035,.42,12),mt);a.rotation.z=Math.PI/2;g.add(a);for(const s of[-1,1])for(const q of[-1,1]){const b=new T.Mesh(new T.SphereGeometry(.052,14,12),mt);b.position.set(s*.22,0,q*.038);g.add(b);}g.traverse(o=>o.castShadow=true);K.add(g);return g;};const bones=[0,1,2].map(boneM);{const sk=new T.Mesh(new T.SphereGeometry(.5,24,18),std(tex(256,256,(g,w,h)=>{g.fillStyle='#6a5638';g.fillRect(0,0,w,h);g.strokeStyle='rgba(20,10,4,.45)';for(let i=0;i<40;i++){g.lineWidth=2;g.beginPath();g.moveTo(i*7,0);g.lineTo(i*7+4,h);g.moveTo(0,i*7);g.lineTo(w,i*7+3);g.stroke();}})));sk.scale.set(1,.85,.8);sk.position.set(.72,.36,-.95);sk.castShadow=true;K.add(sk);for(let i=0;i<4;i++){const b=boneM();b.position.set(.5+i*.13,.78+(i%2)*.06,-.85);b.rotation.set(0,i,1.1-i*.25);}}
// ---------- Aufsteller
const FIG={silbon,face,hand,dog};const cast={};for(const[k,h]of[['du',1.5],['mateo',1.25],['opa',1.68],['silbon',2.75],['face',1.5],['hand',1.5],['dog',.62]]){const cv=document.createElement('canvas');cv.width=600;cv.height=900;const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(h*2/3,h),new T.MeshLambertMaterial({map:t,alphaTest:.45,transparent:true,side:2,...(FIG[k]?{emissiveMap:t,emissive:new T.Color('#8f98c8')}:{})}));m.castShadow=true;S.add(m);cast[k]={cv,t,m,h};}
function put(cam,k,x,y,z,o,sc=1){const a=cast[k];(FIG[k]||((g,q)=>person(g,k,{...q,t:q.t+(k=='du'?.9:k=='mateo'?2.1:0)})))(a.cv.getContext('2d'),o);a.t.needsUpdate=true;a.m.visible=true;a.m.scale.setScalar(sc);a.m.position.set(x,y+a.h*sc/2-.02,z);a.m.rotation.y=Math.atan2(cam.position.x-x,cam.position.z-z);if(o.dim!==undefined)a.m.material.emissiveIntensity=o.dim;}
const cam=new T.PerspectiveCamera(50,9/16,.05,90);
// ---------- Requisiten
for(let i=0;i<13;i++){const q=new T.Mesh(new T.ConeGeometry(.024,.13,8),col(i%3?'#a81e1a':'#c8431e'));q.position.set(1.2+Math.sin(i*2.4)*.035,1.95-i*.045,-2.44);q.rotation.z=Math.PI+Math.sin(i*2.4)*.7;S.add(q);}
const sil=(sc,h)=>{const cv=document.createElement('canvas');cv.width=600;cv.height=900;silbon(cv.getContext('2d'),{t:.5,whistle:1});const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;const q=new T.Mesh(new T.PlaneGeometry(h*2/3,h),new T.MeshBasicMaterial({map:t,alphaTest:.4,transparent:true,color:'#666',fog:false}));q.h=h;sc.add(q);return q;};const far=sil(X,5.2),wS=sil(S,1);
const at=(q,x,y,z,s,on,b)=>{q.visible=on;q.scale.setScalar(s);q.position.set(x,y+q.h*s/2,z);q.material.color.setScalar(b);};
const box3=box(S,.02,.02,.02,col('#000'),0,-5,0);
// ---------- Shots
const lt=(i,w)=>{const L=Ls[i].words;return w===undefined?L[0][1]:L.at(w)[1];},le=i=>Ls[i].words.at(-1)[2];
const mv=t=>{for(const l of Ls)for(const w of l.words)if(t>=w[1]&&t<w[2])return .5+.5*Math.sin(t*26);return 0;};
const FL=[lt(2)+.5,lt(2,4)+.2,lt(6)+.35,lt(6,4)+.1,lt(10)+.55,le(10)+.45,lt(11)+.6,le(11)+.5,lt(14)+.75,lt(14,-1)+.3,lt(16,2),lt(19)+.4,lt(22,2)+.05,lt(26)+.9,le(26)+.8];
const bolt=t=>{let v=0;for(const a of FL){const d=t-a;if(d>=0&&d<.55)v=Math.max(v,(d<.07?1:d<.13?.25:d<.2?.95:1-(d-.2)/.35));}return v;};
const two=(a,b)=>t=>[['du',-.62,.14,-.55,{t,...a}],['mateo',.62,.24,-.55,{t,...b}]];
const EC=[[.5,1.3,1.1],[.62,.99,-.55],[.55,1.29,.72],[.62,1.03,-.55]],DC=[[-.35,1.4,1.2],[-.6,1.08,-.5],[-.5,1.38,.85],[-.6,1.12,-.5]];
const UN=[[.3,.2,.78],[0,.3,-1.6],[.2,.19,.6],[0,.3,-1.4]];
const SH=[
 [2,0,[1.6,1.1,10],[.2,1.9,-3],[.3,.9,6.6],[0,1.5,-3],{s:X}],
 [3,0,[0,1.55,3.0],[0,.95,-.2],[.1,1.45,2.45],[0,1,-.2],{p:two({},{look:[-.8,.1]})}],
 [3,.56,[.1,1.5,.9],[1.5,1.2,-2.5],[.6,1.4,.1],[1.8,1.15,-2.5],{}],
 [4,0,[0,1.5,2.3],[0,1,-.3],[0,1.42,1.8],[0,1.05,-.3],{fear:.4,p:two({mood:'scared',look:[.5,-.4]},{mood:'scared',look:[-.5,-.4]})}],
 [4,.5,[-.4,1.5,.2],[-.5,1.5,-2.4],[-.47,1.5,-1.3],[-.5,1.5,-2.4],{fear:.4}],
 [5,0,...EC,{fear:.5,p:t=>[['mateo',.62,.24,-.55,{t,mood:'scared',arms:'up',mouth:t>lt(5,3)?mv(t):0}]]}],
 [6,0,[-3.3,.9,4.2],[-3.9,2.3,-5.6],[-3.5,.8,2.0],[-4.0,2.7,-5.6],{s:X,far:.16,fear:.4}],
 [6,.52,[-3.7,1.9,-1.6],[-3.9,3.0,-5.6],[-3.75,2.7,-3.0],[-3.85,3.25,-5.6],{s:X,far:.42,fear:.6}],
 [7,0,...EC,{fear:.4,card:0,p:t=>[['mateo',.62,.24,-.55,{t,mood:'scared',mouth:mv(t)}]]}],
 [8,0,[.55,1.29,.8],[.62,1.02,-.55],[.6,1.27,.35],[.62,1.06,-.55],{fear:.7,card:1,p:t=>[['mateo',.62,.24,-.55,{t,mood:'cry',mouth:mv(t)}]]}],
 [9,0,...DC,{p:t=>[['du',-.62,.14,-.55,{t,mood:t>lt(9,4)?'happy':'scared',look:[.3,-.3]}]]}],
 [10,0,[-.5,1.5,-1.2],[-.5,1.42,-4],[-.5,1.5,-1.65],[-.5,1.35,-4],{open:1,fear:.5,ws:[-.62,.42,-4.35,.85]}],
 [11,0,[-.5,1.5,-1.65],[-.5,1.42,-4],[-.5,1.5,-1.95],[-.5,1.4,-4],{open:1,fear:.8,ws:[-.36,-.15,-3.5,2.15]}],
 [12,0,...EC,{fear:.9,p:t=>[['mateo',.62,.24,-.55,{t,mood:'cry',arms:'up',mouth:t>lt(12,2)?mv(t):0}]]}],
 [13,0,[.05,1.25,1.35],[.12,1.0,.12],[.1,1.15,.95],[.12,1.0,.12],{fear:.6,off:t=>t>lt(13,3)}],
 [14,0,[.3,1.35,.6],[-.5,1.3,-2.5],[-.3,1.4,-.7],[-.5,1.32,-2.6],{noc:1,open:1,fear:1,ws:[-.5,-.45,-3.0,2.35],rise:1,fl:.7,fp:[0,2,0]}],
 [15,0,[-.1,1.3,2.2],[.1,.4,-.35],[0,1.15,1.75],[.08,.36,-.35],{s:K,fear:1,p:t=>[['hand',.1,lerp(1.1,.42,grip(t)),-.42,{t,grip:grip(t),dim:.35}]]}],
 [16,0,[1.7,1.3,-.9],[2.2,1.02,-2.45],[2.05,1.12,-1.75],[2.28,1.0,-2.45],{noc:1,fear:1,knob:1,fl:3,fp:[1.6,1.7,-1.2]}],
 [17,0,[.5,.65,1.95],[.05,.42,0],[.3,.5,1.4],[.03,.42,0],{noc:1,fear:1,fl:2.6,fp:[.5,.5,1.7],p:t=>[['du',-.24,0,-.1,{t,mood:'scared',arms:'mouth'},.46],['mateo',.24,0,-.02,{t,mood:'cry',arms:'cover'},.52]]}],
 [18,0,...UN,{noc:1,fear:1,fl:4.4,fp:[.5,.9,.1],p:t=>{const u=cl((t-lt(18))/(lt(19)-lt(18)));return[['silbon',lerp(1.15,-.05,u),0,-1.15,{t,walk:u*12,eye:0,dim:.22},1.0]];}}],
 [19,0,[.2,.19,.6],[0,.3,-1.4],[.1,.2,.42],[0,.32,-1.3],{noc:1,fear:1,fl:4.4,fp:[.5,.9,.1],p:t=>[['silbon',-.05,0,-1.15,{t,walk:0,eye:0,dim:.22},1.0]]}],
 [20,0,[.1,.2,.42],[0,.34,-1.3],[0,.24,.16],[0,.46,-1.1],{noc:1,fear:1.3,red:1,fl:2.6,fp:[-.5,.5,.1],p:t=>{const u=ease((t-lt(20)-.2)/(le(20)-lt(20)+.1)),g=ease((t-le(20)-.25)/.35);return[['face',0,lerp(1.0,-.36,u),-.95,{t,tilt:lerp(.5,.06,u),grin:g,eye:1,dim:.55},1.02]];}}],
 [21,0,[.8,.8,4.6],[.3,.6,1.5],[.5,.6,3.6],[.3,.5,1.5],{s:X,dog:1}],
 [22,0,[0,1.6,2.8],[0,1.1,-.8],[0,1.5,2.3],[0,1.1,-.8],{noc:1,fear:.5,fl:2.4,fp:[0,2,1.4],p:t=>{const v=1;return t<lt(22,2)+.12?[['silbon',.05,lerp(0,-.0,v),-1.4,{t,tilt:.2*Math.sin(t*30),grin:.7,eye:v,dim:.4*v},1]]:[];}}],
 [22,.6,[.4,.6,1.9],[.05,.45,0],[.2,.55,1.6],[.03,.45,0],{noc:1,fl:3,fp:[.4,.6,1.6],p:t=>[['du',-.24,0,-.1,{t,mood:'neutral',look:[.4,-.5]},.46],['mateo',.24,0,-.02,{t,mood:'scared',look:[-.3,-.5]},.52]]}],
 [23,0,[1.3,1.35,.9],[1.95,1.0,-2.5],[1.6,1.3,.1],[1.95,1.05,-2.5],{noc:1,lamp:t=>.85*ease((t-lt(23))/.6),door:1,p:t=>[['opa',1.97,0,-2.62,{t,mood:'happy',mouth:0}],['dog',1.97,.42,-2.55,{t}]]}],
 [24,0,[1.35,1.4,1.5],[.7,.85,-1.2],[1.2,1.35,1.0],[.72,.87,-1.2],{noc:1,lamp:1,p:t=>[['opa',1.0,0,-1.35,{t,mood:'happy',arms:'hug'}],['mateo',.62,0,-1.12,{t,mood:'happy',arms:'hug'}],['du',.05,0,-1.55,{t,mood:'happy'}],['dog',1.12,0,-.75,{t}]]}],
 [25,0,[1.2,1.4,1.5],[1.15,1.1,-.9],[1.2,1.36,.75],[1.15,1.16,-.9],{noc:1,lamp:t=>lerp(.8,.35,ease((t-lt(25))/2.5)),fear:.8,p:t=>[['du',1.15,0,-.9,{t,mood:t>lt(25,2)?'scared':'neutral',look:[t>lt(25,5)?-.9:0,0]}]]}],
 [26,0,[1.25,1.38,1.25],[1.3,1.2,-.9],[1.3,1.42,.95],[1.36,1.38,-.9],{noc:1,lamp:t=>.16,fear:1.3,fl:1.6,fp:[.6,1.8,.4],p:t=>[['du',1.02,0,-.9,{t,mood:'cry',look:[.9*Math.sin(t*2.2),0]}],['silbon',1.52,lerp(-1.9,.02,ease((t-lt(26)-.3)/(le(26)-lt(26)+1.2))),-1.75,{t,whistle:1,eye:1,dim:.28},1]]}],
 [27,0,[1.3,1.45,1.0],[1.35,1.45,-.9],[1.38,1.5,-.02],[1.4,1.5,-.9],{noc:1,lamp:0,fear:2,red:1,fl:4.5,fp:[.7,1.0,.2],p:t=>{const g=ease((t-(le(27)+.06)+.05)/.16);return[['face',1.4,.72+(g>.9?Math.sin(t*61)*.012:0),-.9,{t,tilt:-.12+(g>.9?Math.sin(t*47)*.03:0),grin:g,whistle:1-g,eye:1,dim:.6},1.05+.1*g]];}}],
];
function grip(t){let v=0;for(const i of[5,6,7]){const a=lt(15,i);if(t>a-.5&&t<a+.45)v=Math.max(v,ease((t-a+.5)/.45)*(1-ease((t-a-.12)/.32)));}return v;}
SH.forEach(s=>{const a=s[0],t0=lt(a)-.06,t1=a+1<Ls.length?lt(a+1)-.06:END;s.t0=t0+(t1-t0)*s[1];});SH.forEach((s,i)=>s.t1=i+1<SH.length?SH[i+1].t0:END);const T0=SH[0].t0;
const val=(v,t,d=0)=>typeof v=='function'?v(t):v??d,MIN=[[2,155],[10,160],[13,164],[16,168],[18,171],[23,178],[25,180]];
let FEAR=0;
function scene(t){let s=SH[0];for(const q of SH)if(t>=q.t0)s=q;const o=s[6],u=(t-s.t0)/(s.t1-s.t0),e=ease(u)*.6+u*.4,L=(a,b)=>a.map((v,i)=>lerp(v,b[i],e)),B=bolt(t);FEAR=o.fear||0;cam.position.set(...L(s[2],s[4]));const tg=L(s[3],s[5]);cam.position.x+=Math.sin(t*2.1)*.012+FEAR*.006*Math.sin(t*11.3);cam.position.y+=Math.sin(t*1.7+1)*.01+FEAR*.006*Math.sin(t*13.7+2);
 for(const a of HITS)if(t>=a&&t<a+.3)cam.position.y+=Math.sin((t-a)*85)*.022*(1-(t-a)/.3);
 cam.up.set(Math.sin(t*.9)*.03*FEAR,1,0);cam.lookAt(...tg);const sc=o.s||S;
 for(const k in cast)cast[k].m.visible=false;(o.p?o.p(t):[]).forEach(p=>{const a=cast[p[0]].m;if(a.parent!==sc)sc.add(a);put(cam,...p);});
 if(sc===X){setP(snow,i=>[(rnd(i)-.5)*12+Math.sin(t*.7+i)*.6,.5+rnd(i+1)*1.8+Math.sin(t*1.1+i*2)*.3,-6+rnd(i+2)*9]);xh.intensity=.9+5*B;xm.intensity=1+5*B;X.background.set(B>.05?'#5c6f9e':'#0a0f22').lerp(new T.Color('#0a0f22'),1-B);X.fog.color.copy(X.background);at(far,-4.5,0,-5.6,1,!!o.far,(o.far||0)+.5*B);if(o.dog){const a=cast.dog.m;if(a.parent!==X)X.add(a);put(cam,'dog',.35,0,1.5,{t,bark:Math.max(0,Math.sin((t-lt(21))*15)),dim:.35},1.5);}}
 if(sc===S){const lm=val(o.lamp,t),off=o.noc||(o.off&&o.off(t)),fk=1+.14*Math.sin(t*13)+.1*Math.sin(t*23.7)+(FEAR>.3?.12*Math.sin(t*37):0);lamp.intensity=8*lm;cL.intensity=off?0:4.2*fk;cL.position.y=1.2;cand.visible=true;flame.visible=glow.visible=!off;flame.scale.set(.07*(1+.1*Math.sin(t*17)),.14*fk,1);glow.scale.setScalar(.8*fk);wax.material.emissiveIntensity=off?0:1;
  amb.intensity=(lm>.1?.35+.7*lm:off?.3:.5)+2.4*B;moon.intensity=(o.open?16:8)+90*B;fill.intensity=(o.fl||0)*(1+1.2*B);fill.position.set(...(o.fp||[0,2,1.2]));fill.color.set(o.red?'#ffb0a0':'#8fa8ff');emb.intensity=0;night.material.color.setScalar(.8+2.2*B);
  cur.forEach((q,i)=>{const d=i?1:-1,op=o.open?1:0;q.scale.x=1-.62*op;q.position.x=-.5+d*(.29+.24*op)+Math.sin(t*2.3+i)*.012;});fea.visible=false;claw.forEach(q=>q.visible=false);snowIn.visible=false;soot.visible=false;
  if(o.ws){const w=o.ws,r=o.rise?ease((t-lt(14)-.35)/1.2):1;at(wS,w[0],w[1]-(1-r)*1.5,w[2],w[3],true,.1+.75*B);}else wS.visible=false;
  doorG.rotation.y=o.door?-1.75*ease((t-s.t0)/.5):o.knob?-.09*ease((t-lt(16,2)-.5)/.8):0;const kn=doorG.children.at(-1);kn.scale.set(1.5,1,1);kn.rotation.z=o.knob?.9*Math.sin(Math.max(0,t-lt(16,1))*5)*Math.exp(-Math.max(0,t-lt(16,1))*.5):0;
  let mn=155;for(const[a,b]of MIN)if(s[0]>=a)mn=b;clock(mn,t%60);}
 if(sc===K){kl.intensity=6+12*B;bones.forEach((b,i)=>{const a=lt(15,5+i)-.02,q=cl((t-a)/.16);b.visible=t>a-.02;b.position.set(-.32+i*.26,.05+(1-q*q)*.5+Math.abs(Math.sin(cl((t-a-.16)/.25)*3.14))*.05*(t>a+.16),-.3+(i%2)*.16);b.rotation.set(0,.5+i*1.1+(1-q)*2,(1-q)*1.2);});}
 R.render(sc,cam);c.drawImage(R.domElement,0,0,W,H);
 if(o.off&&o.off(t)){c.fillStyle=`rgba(0,0,6,${.9*ease((t-lt(13,3))/.12)-.35*ease((t-lt(13,3)-1)/1.2)})`;c.fillRect(0,0,W,H);}
 if(o.red){c.fillStyle=`rgba(140,0,10,${.12+.07*Math.sin(t*7)})`;c.fillRect(0,0,W,H);}
 if(B>.6&&sc!==K){c.fillStyle=`rgba(205,220,255,${(B-.6)*.4})`;c.fillRect(0,0,W,H);}
 return s;}
const HITS=[lt(15,5)+.14,lt(15,6)+.14,lt(15,7)+.14,(le(27)+.06)];{const a=lt(18),b=lt(19)-lt(18);for(let i=0;i<4;i++)HITS.push(a+b*(i+.5)/3.82);}
window.HITS=HITS;window.FLASH=FL;window.SHOTS=SH.map(s=>[s[0],s.t0]);
// ---------- Roulette
const NM=['BANSHEE','GOLEM','NACHTKRAPP','KRAMPUS','MOTHMAN','EL SILBÓN','WENDIGO','KAPPA'],MC=NM.map(()=>new OffscreenCanvas(600,900));NM.forEach((n,i)=>n=='EL SILBÓN'?silbon(MC[i].getContext('2d'),{t:1,whistle:1}):monster(MC[i].getContext('2d'),n,1));const big=new OffscreenCanvas(1200,1800),bk=big.getContext('2d');
const txt=(s,x,y,f,fill,lw=0,al='center',st='#000')=>{c.font=f;c.textAlign=al;c.textBaseline='alphabetic';if(lw){c.lineWidth=lw;c.lineJoin='round';c.strokeStyle=st;c.strokeText(s,x,y);}c.fillStyle=fill;c.fillText(s,x,y);};
function roulette(t){const stop=lt(1)-.25,g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b0a12');g.addColorStop(.5,'#26202e');g.addColorStop(1,'#08070c');c.fillStyle=g;c.fillRect(0,0,W,H);
 const u=cl(t/stop),pos=lerp(0,NM.length*3+5,1-Math.pow(1-u,3.2)),SP=430,z=t>stop?ease((t-stop)/.55):0;c.save();const zz=1+z*1.25;c.translate(W/2,1000);c.scale(zz,zz);c.translate(-W/2,-1000+z*60);
 for(let i=Math.floor(pos)-3;i<=pos+3;i++){const x=W/2+(i-pos)*SP,k=((i%8)+8)%8;c.fillStyle='#17141d';rr(c,x-200,520,400,860,18);c.fill();c.lineWidth=7;c.strokeStyle='#3b3344';c.stroke();const q=c.createLinearGradient(0,520,0,1380);q.addColorStop(0,'rgba(255,225,170,.5)');q.addColorStop(1,'rgba(255,190,120,.04)');c.fillStyle=q;c.beginPath();c.moveTo(x-40,524);c.lineTo(x+40,524);c.lineTo(x+185,1330);c.lineTo(x-185,1330);c.fill();c.fillStyle='#2c2432';c.beginPath();c.ellipse(x,1325,180,42,0,0,7);c.fill();c.lineWidth=8;c.strokeStyle='#e0861e';c.stroke();
  if(k==5&&z>0){bk.canvas.__m=bk.canvas.__m||new OffscreenCanvas(600,900).getContext('2d');face(bk.canvas.__m,{t,grin:ease((t-lt(1,2)+.2)/.3),whistle:1,tilt:.1*Math.sin(t*2)});c.save();c.globalAlpha=1-z;c.drawImage(MC[k],x-235,625,470,705);c.globalAlpha=z;c.drawImage(bk.canvas.__m.canvas,x-250,560,500,750);c.restore();}else c.drawImage(MC[k],x-235,625,470,705);
  if(z<.3){c.fillStyle='#0c0a10';rr(c,x-150,540,300,62,10);c.fill();c.lineWidth=4;c.strokeStyle='#e0861e';c.stroke();txt(NM[k],x,585,F(700,40),'#fff');}}
 c.restore();
 if(z<.4){c.globalAlpha=1-z*2.5;c.fillStyle='#ffb21e';c.fillRect(W/2-5,470,10,960);for(const[y,d]of[[470,1],[1430,-1]]){c.beginPath();c.moveTo(W/2-34,y-20*d);c.lineTo(W/2+34,y-20*d);c.lineTo(W/2,y+34*d);c.fill();}
  txt('MONSTER',W/2-8,300,F(900,112,'Montserrat'),'#fff',14);txt('ROULETTE',W/2,410,F(900,112,'Montserrat'),'#ff9a1e',14);c.globalAlpha=1;}
 else{const a=ease((z-.4)/.6);c.fillStyle=`rgba(0,0,0,${.35*a})`;c.fillRect(0,1290,W,300);txt('EL SILBÓN',W/2,1420,F(900,132,'Montserrat'),'#ff9a1e',18);
  if(t>lt(1,2)){const y=270;c.save();c.translate(W/2,y);c.rotate(Math.sin(t*3)*.03);['#f4c81e','#1f3f9a','#c8202c'].forEach((k,i)=>{c.fillStyle=k;c.fillRect(-150,-96+i*64,300,64);});c.fillStyle='#fff';for(let i=0;i<8;i++){const a=3.6+i*.31,x=Math.cos(a)*62,y=38+Math.sin(a)*52;c.beginPath();for(let k=0;k<10;k++){const r=k%2?4:10,b=k*.628-1.57;c.lineTo(x+Math.cos(b)*r,y+Math.sin(b)*r);}c.fill();}c.lineWidth=9;c.strokeStyle='#111';c.strokeRect(-150,-96,300,192);c.restore();}}
 const fo=cl((t-(T0-.3))/.3);if(fo>0){c.fillStyle=`rgba(0,0,0,${fo})`;c.fillRect(0,0,W,H);}}
// ---------- Overlays
const tags=[[2,'LOS LLANOS · VENEZUELA'],[3,'MATEO, 8'],[4,'PFEIFEN: LAUT'],[6,'SO GROSS WIE EIN BAUM'],[9,'LAUT = WEIT WEG'],[10,'PFEIFEN: LEISER'],[11,'PFEIFEN: NOCH LEISER'],[13,'KERZE AUS'],[15,'KNOCHEN'],[22,'WEG?'],[24,'GESCHAFFT?'],[25,'PFEIFEN: LEISE'],[26,'PFEIFEN: KAUM HÖRBAR']];
const times=[[2,'02:35'],[10,'02:40'],[13,'02:44'],[16,'02:48'],[18,'02:51'],[23,'02:58'],[25,'03:00']];
function pill(s,y,f,h,colr,a=1){c.font=f;const w=c.measureText(s).width+44;c.globalAlpha=a;c.fillStyle='rgba(12,8,8,.86)';rr(c,W/2-w/2,y,w,h,h/2);c.fill();c.lineWidth=4;c.strokeStyle='#ff9a1e';c.stroke();txt(s,W/2,y+h*.72,f,colr);c.globalAlpha=1;}
const chunks=[];Ls.forEach((L,li)=>{let q=[];L.words.forEach((w,i)=>{q.push(w);const len=q.map(x=>x[0]).join(' ').length,nx=L.words[i+1];if(!nx||/[.,:!?“]$/.test(w[0])||len+nx[0].length>15||q.length==3){chunks.push({li,w:q,end:/[.!?“]$/.test(w[0])});q=[];}});});chunks.forEach((k,i)=>{k.a=k.w[0][1]-.04;k.b=Math.min(i+1<chunks.length?chunks[i+1].w[0][1]-.04:END,k.w.at(-1)[2]+.5);});
function subs(t){const k=chunks.find(k=>t>=k.a&&t<k.b);if(!k)return;const p=cl((t-k.a)/.11),s=lerp(.8,1,1-Math.pow(1-p,3)),y=k.li<2?1560:1480,ws=k.w.map(w=>w[0].toUpperCase());let sz=92;c.font=F(700,sz);let w=c.measureText(ws.join(' ')).width;if(w>900){sz*=900/w;c.font=F(700,sz);w=c.measureText(ws.join(' ')).width;}c.save();c.translate(W/2,y);c.scale(s,s);let x=-w/2;const sp=c.measureText(' ').width;ws.forEach((q,i)=>{const on=t>=k.w[i][1]-.05,ww=c.measureText(q).width;c.globalAlpha=on?1:.4;c.shadowColor='rgba(0,0,0,.8)';c.shadowBlur=14;txt(q,x,0,F(700,sz),k.end&&i==ws.length-1?'#ff9a1e':'#fff',15,'left');c.shadowBlur=0;x+=ww+sp;});c.restore();c.globalAlpha=1;}
const vg=c.createRadialGradient(W/2,H/2,520,W/2,H/2,1180);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,8,.72)');
window.renderFrame=t=>{c.save();if(t<T0)roulette(t);else{const s=scene(t);c.fillStyle=vg;c.fillRect(0,0,W,H);if(FEAR>.6){const h=(t*1.35)%1,k=(Math.exp(-h*9)+.7*Math.exp(-Math.abs(h-.24)*16))*.34*Math.min(1.3,FEAR),q=c.createRadialGradient(W/2,H/2,430,W/2,H/2,1050);q.addColorStop(0,'rgba(90,0,0,0)');q.addColorStop(1,`rgba(110,0,6,${k})`);c.fillStyle=q;c.fillRect(0,0,W,H);}const li=s[0];const f=1-(t-T0)/.35;if(f>0){c.fillStyle=`rgba(0,0,0,${f})`;c.fillRect(0,0,W,H);}
  pill('MONSTER-ROULETTE · EL SILBÓN',150,F(700,34),58,'#ffb45a');let tm='';for(const[a,b]of times)if(t>=lt(a)-.06)tm=b;txt(tm+' UHR',W/2,252,F(700,32),'#ffb45a',7);
  for(const[a,s2]of tags){const q=t-lt(a);if(li==a&&q>.15)pill(s2,280,F(600,36),60,'#fff',ease((q-.15)/.2));}
  if(s[6].card!==undefined){const two=s[6].card,a=two?1:ease((t-lt(7,4)+.1)/.25),b=two?ease((t-lt(8)+.05)/.25):0;c.save();c.globalAlpha=a;c.translate(W/2,1258+40*(1-a));c.rotate(-.02);c.fillStyle='#0d0a0a';rr(c,-420,-140,840,280,16);c.fill();c.save();c.clip();for(const y of[-140,116])for(let i=-11;i<24;i++){c.fillStyle=i%2?'#ff9a1e':'#17120e';c.beginPath();c.moveTo(-420+i*40,y+24);c.lineTo(-396+i*40,y);c.lineTo(-356+i*40,y);c.lineTo(-380+i*40,y+24);c.fill();}c.restore();txt('OPAS REGEL NR. 1',0,-66,F(600,38),'#ff9a1e');txt('PFEIFT ER LAUT: WEIT WEG',0,6,F(700,58),'#fff');c.globalAlpha=a*b;txt('PFEIFT ER LEISE: NEBEN DIR',0,82,F(700,58),'#ff4a3a');c.restore();}
  const fo=cl((t-(END-.35))/.3);if(fo>0){c.fillStyle=`rgba(0,0,0,${fo})`;c.fillRect(0,0,W,H);}}
 subs(t);c.restore();};
window.END=END;window.READY=true;
