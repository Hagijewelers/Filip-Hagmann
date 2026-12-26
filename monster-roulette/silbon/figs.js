const OL='#0d0c16',sd=i=>{const s=Math.sin(i*73.1)*7919.7;return s-Math.floor(s);};
const fs=(c,f,lw=9)=>{c.fillStyle=f;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=OL;c.lineJoin=c.lineCap='round';c.stroke();}};
const el=(c,x,y,a,b,f,lw=9,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,Math.PI*2);fs(c,f,lw);};
const line=(c,p,w,col)=>{for(const[l,s]of[[w+16,OL],[w,col]]){c.beginPath();c.moveTo(...p[0]);for(const q of p.slice(1))c.lineTo(...q);c.lineWidth=l;c.strokeStyle=s;c.lineCap=c.lineJoin='round';c.stroke();}};
export function boneP(c,x,y,l,r=0,s=1){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);for(const[a,b]of[[OL,14],['#e6dcc2',0]]){c.fillStyle=a;const g=b/2;c.fillRect(-l/2-g*0,-9-g,l,18+b);for(const q of[-1,1])for(const u of[-1,1]){c.beginPath();c.arc(q*l/2,u*10,13+g,0,7);c.fill();}}c.restore();}
function hat(c,x,y,k,t){c.save();c.translate(x,y);c.scale(k,k);
 c.beginPath();c.moveTo(-95,0);c.bezierCurveTo(-90,-120,-60,-165,-22,-158);c.quadraticCurveTo(0,-138,24,-158);c.bezierCurveTo(62,-165,92,-120,96,0);c.closePath();fs(c,'#5c4a2c',10);
 c.fillStyle='#1c0f12';c.beginPath();c.moveTo(-97,-8);c.lineTo(-94,-42);c.quadraticCurveTo(0,-20,94,-42);c.lineTo(97,-8);c.fill();
 c.beginPath();c.moveTo(-275,-6);c.quadraticCurveTo(-150,-52,0,-22);c.quadraticCurveTo(150,-52,275,-6);c.lineTo(238,6);c.lineTo(252,24);c.lineTo(205,20);c.lineTo(170,38);c.quadraticCurveTo(0,52,-165,38);c.lineTo(-190,24);c.lineTo(-232,34);c.lineTo(-236,12);c.closePath();fs(c,'#6b5633',10);
 c.strokeStyle='rgba(20,12,4,.45)';c.lineWidth=3;for(let i=0;i<26;i++){const u=i/25*2-1;c.beginPath();c.moveTo(u*90,-14);c.lineTo(u*235,18+(1-u*u)*18);c.stroke();}
 for(let i=0;i<8;i++){const a=(sd(i)*2-1)*230;c.beginPath();c.moveTo(a,20);c.lineTo(a+sd(i+4)*20-10,46+sd(i+2)*22);c.lineWidth=5;c.strokeStyle='#4a3a20';c.stroke();}c.restore();}
// Gesicht nah. o: whistle 0..1, grin 0..1, eye 0..1, tilt
export function face(c,o={}){const t=o.t||0,w=o.whistle||0,g=o.grin||0,e=o.eye??1;c.clearRect(0,0,600,900);c.save();c.translate(300,470);c.rotate((o.tilt||0)+Math.sin(t*1.4)*.025);c.translate(-300,-470);
 // Schultern/Hals
 line(c,[[300,640],[300,880]],62,'#6f675c');c.beginPath();c.moveTo(40,900);c.quadraticCurveTo(90,770,240,760);c.lineTo(300,820);c.lineTo(360,760);c.quadraticCurveTo(510,770,560,900);c.closePath();fs(c,'#5d584f',10);
 for(let i=0;i<16;i++){const s=i%2?1:-1,x=300+s*(118+sd(i)*26);c.beginPath();c.moveTo(300+s*95,320);c.quadraticCurveTo(x+s*34,470,x+s*10+Math.sin(t*1.7+i)*7,640+sd(i+9)*120);c.lineWidth=10;c.strokeStyle=i%3?'#0e0d14':'#26232e';c.lineCap='round';c.stroke();}
 // Kopf
 c.beginPath();c.moveTo(172,400);c.bezierCurveTo(160,270,440,270,428,400);c.bezierCurveTo(424,470,404,490,398,560);c.bezierCurveTo(390,650,345,708+g*34,300,710+g*34);c.bezierCurveTo(255,708+g*34,210,650,202,560);c.bezierCurveTo(196,490,176,470,172,400);c.closePath();fs(c,'#9b927f',12);
 c.save();c.clip();let q=c.createRadialGradient(300,440,60,300,500,260);q.addColorStop(0,'rgba(255,250,220,.14)');q.addColorStop(1,'rgba(10,0,20,.62)');c.fillStyle=q;c.fillRect(100,200,400,600);
 for(const s of[-1,1]){c.fillStyle='rgba(20,8,20,.6)';c.beginPath();c.ellipse(300+s*82,585,26,70,s*.22,0,7);c.fill();}
 q=c.createLinearGradient(0,300,0,450);q.addColorStop(0,'rgba(0,0,8,.85)');q.addColorStop(1,'rgba(0,0,8,0)');c.fillStyle=q;c.fillRect(100,280,400,180);
 c.strokeStyle='rgba(30,14,20,.7)';c.lineWidth=4;for(let i=0;i<9;i++){const x=200+sd(i)*200,y=520+sd(i+3)*150;c.beginPath();c.moveTo(x,y);c.lineTo(x+sd(i+1)*30-15,y+20+sd(i+2)*22);c.stroke();}c.restore();
 for(const s of[-1,1]){const x=300+s*62,y=452;const h=c.createRadialGradient(x,y,4,x,y,56);h.addColorStop(0,'#000');h.addColorStop(.8,'#060208');h.addColorStop(1,'#3a1a24');c.beginPath();c.ellipse(x,y,48,56,s*.18,0,7);fs(c,h,9);if(e>0){c.save();c.shadowColor='#fff6d0';c.shadowBlur=26;c.fillStyle=`rgba(255,250,225,${e})`;c.beginPath();c.arc(x+(o.look||0)*12,y+6,8+3*Math.sin(t*9),0,7);c.fill();c.restore();}
  c.strokeStyle='#0c0408';c.lineWidth=7;c.beginPath();c.moveTo(x-6,y+54);c.lineTo(x-s*3,y+98);c.moveTo(x+14,y+50);c.lineTo(x+18,y+80);c.stroke();}
 c.fillStyle='#150a12';for(const s of[-1,1]){c.beginPath();c.ellipse(300+s*11,545,7,17,s*.25,0,7);c.fill();}
 if(g>.05){const W=70+g*48,H=16+g*62;c.beginPath();c.moveTo(300-W,596-g*26);c.quadraticCurveTo(300,632,300+W,596-g*26);c.quadraticCurveTo(300+W*.7,632+H,300,640+H);c.quadraticCurveTo(300-W*.7,632+H,300-W,596-g*26);c.closePath();fs(c,'#12020a',9);c.save();c.clip();c.fillStyle='#d8cda6';for(let i=-6;i<=6;i++){const x=300+i*W/6.2,y=618-Math.abs(i)*g*3.6;c.strokeStyle=OL;c.lineWidth=4;c.beginPath();c.moveTo(x-9,y-22);c.lineTo(x+9,y-22);c.lineTo(x+3,y+20+g*14+sd(i+20)*10);c.lineTo(x-3,y+20+g*14);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(x-7,644+H);c.lineTo(x+7,644+H);c.lineTo(x,612+H-sd(i+40)*12);c.closePath();c.fill();c.stroke();}c.restore();}
 else{const r=13+w*7+Math.sin(t*20)*w*2;for(let i=0;i<12;i++){const a=i*.5236;c.beginPath();c.moveTo(300+Math.cos(a)*(r+7),618+Math.sin(a)*(r+7));c.lineTo(300+Math.cos(a)*(r+27),618+Math.sin(a)*(r+24));c.lineWidth=5;c.strokeStyle='rgba(30,12,18,.75)';c.stroke();}el(c,300,618,r,r*1.15,'#0a0106',8);}
 hat(c,300,345,1.05,t);c.restore();}
// Ganzkörper. o: walk (Phase), whistle, eye, bend
export function silbon(c,o={}){const t=o.t||0,p=o.walk;c.clearRect(0,0,600,900);c.save();const st=p===undefined?0:Math.sin(p);
 // Sack
 c.beginPath();c.moveTo(395,250);c.bezierCurveTo(520,270,560,430,500,520);c.bezierCurveTo(430,560,360,520,365,430);c.closePath();fs(c,'#6a5638',9);for(let i=0;i<5;i++)boneP(c,420+i*22,262+(i%2)*14-i*3,64,-1.1+i*.28,.62);c.strokeStyle='rgba(20,10,5,.5)';c.lineWidth=4;for(let i=0;i<5;i++){c.beginPath();c.moveTo(400+i*24,320);c.quadraticCurveTo(410+i*26,430,400+i*20,510);c.stroke();}
 // Beine
 for(const s of[-1,1]){const k=s*st*52,hx=300+s*24;line(c,[[hx,500],[hx+k*.7+s*12,680],[hx+k+s*4,850]],25,s>0?'#3b372f':'#4a453b');c.beginPath();c.moveTo(hx+k-24+s*4,648+40);c.closePath();el(c,hx+k+s*4-10,868,36,13,'#8d8371',8);for(let i=0;i<4;i++){c.beginPath();c.arc(hx+k+s*4-40+i*11,873,5,0,7);c.fillStyle='#b9ad92';c.fill();}
  for(let i=0;i<4;i++){const x=hx+k*.93+s*5-18+i*12;c.beginPath();c.moveTo(x-7,800);c.lineTo(x+7,800);c.lineTo(x,832+sd(i+s)*16);c.closePath();fs(c,'#3b372f',4);}}
 // Körper
 line(c,[[250,270],[190,430],[176,610+st*14]],20,'#8d8371');for(let i=0;i<4;i++)line(c,[[176+i*7-10,606+st*14],[172+i*10-14,672+st*14+i*3]],5,'#8d8371');
 c.beginPath();c.moveTo(238,240);c.lineTo(362,240);c.lineTo(352,520);for(let i=0;i<7;i++)c.lineTo(340-i*14,i%2?512:548);c.lineTo(248,520);c.closePath();fs(c,'#7f7868',9);c.strokeStyle='rgba(20,12,14,.55)';c.lineWidth=6;for(let i=0;i<5;i++){c.beginPath();c.moveTo(262,300+i*36);c.quadraticCurveTo(300,316+i*36,338,300+i*36);c.stroke();}
 line(c,[[350,268],[440,360],[405,262]],20,'#8d8371');
 // Kopf (verkleinertes Gesicht)
 const k=silbon.k||(silbon.k=new OffscreenCanvas(600,900));face(k.getContext('2d'),{...o,tilt:o.tilt||0});c.save();c.beginPath();c.rect(0,0,600,262);c.restore();c.drawImage(k,0,130,600,625,300-126,6,252,262);
 c.restore();}
export function hand(c,o={}){c.clearRect(0,0,600,900);const g=o.grip||0;line(c,[[330,-20],[300,420]],58,'#8d8371');c.beginPath();c.moveTo(280,-20);c.lineTo(385,-20);c.lineTo(372,190);for(let i=0;i<5;i++)c.lineTo(360-i*20,i%2?180:225);c.closePath();fs(c,'#7f7868',10);el(c,296,460,68,82,'#968b77',10);
 for(let i=0;i<4;i++){const x=246+i*34,s=(i-1.5);line(c,[[x,520],[x+s*22*(1-g),640],[x+s*14*(1-g)-s*8*g,760-g*40]],20,'#968b77');c.beginPath();c.moveTo(x+s*14*(1-g)-s*8*g-9,762-g*40);c.lineTo(x+s*14*(1-g)-s*8*g+9,762-g*40);c.lineTo(x+s*16*(1-g)-s*8*g,806-g*40);c.closePath();fs(c,'#2a2320',5);}line(c,[[236,450],[170,560],[214-20*(1-g),660]],20,'#968b77');}
export function dog(c,o={}){const t=o.t||0,b=o.bark||0;c.clearRect(0,0,600,900);c.save();el(c,300,690,150,115,'#c98f4e',11);el(c,300,720,86,80,'#f0dcb4',0);for(const s of[-1,1]){line(c,[[300+s*70,770],[300+s*74,858]],42,'#c98f4e');el(c,300+s*76,866,34,18,'#f0dcb4',8);}
 c.save();c.translate(300,480);c.rotate(Math.sin(t*3)*.05);for(const s of[-1,1]){c.beginPath();c.moveTo(s*70,-90);c.quadraticCurveTo(s*190,-100,s*170,50);c.quadraticCurveTo(s*120,60,s*100,-10);c.closePath();fs(c,'#7a4a26',10);}el(c,0,0,128,118,'#c98f4e',11);el(c,0,44,72,56,'#f0dcb4',8);el(c,0,14,24,17,'#1a1216',6);for(const s of[-1,1]){el(c,s*52,-26,25,27,'#fffdf4',8);c.fillStyle='#140f16';c.beginPath();c.arc(s*50,-24,11,0,7);c.fill();}
 c.beginPath();if(b>.1){c.ellipse(0,64,30,12+b*24,0,0,7);fs(c,'#6e1420',7);}else{c.moveTo(-26,54);c.quadraticCurveTo(0,76,26,54);c.lineWidth=8;c.strokeStyle=OL;c.stroke();c.beginPath();c.moveTo(-12,66);c.quadraticCurveTo(0,112,14,66);fs(c,'#e2606a',6);}c.restore();c.restore();}
