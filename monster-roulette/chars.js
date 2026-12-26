// 2D-Figuren, gezeichnet in 600x900 (Füße bei y=880)
const OL='#141428';
export function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);}
const fs=(c,f,lw=11)=>{c.fillStyle=f;c.fill();if(lw){c.lineWidth=lw;c.strokeStyle=OL;c.lineJoin=c.lineCap='round';c.stroke();}};
const ell=(c,x,y,a,b,f,lw=11,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,7);fs(c,f,lw);};
function limb(c,p,col,w=52){for(const [l,s] of [[w+20,OL],[w,col]]){c.beginPath();c.moveTo(...p[0]);for(const q of p.slice(1))c.lineTo(...q);c.lineWidth=l;c.strokeStyle=s;c.lineCap=c.lineJoin='round';c.stroke();}}
const shade=(c,x,y,w,h)=>{const g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,'rgba(255,255,255,.10)');g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,30,.28)');c.fillStyle=g;c.fillRect(x,y,w,h);};
export const PEOPLE={
 du:{skin:'#f0b98f',hair:'#38231c',top:'#b8322f',top2:'#7d1d22',leg:'#2d3a5c'},
 emil:{skin:'#f6c9a2',hair:'#e0a83c',top:'#3b9a6d',top2:'#2a7553',leg:'#3b9a6d'},
 mateo:{skin:'#b9764a',hair:'#17121a',top:'#e0b43a',top2:'#c2562e',leg:'#3c5a7a'},
 opa:{skin:'#a96c44',hair:'#c9c9cf',top:'#e9dfcb',top2:'#8a4a2c',leg:'#4a3a30'},
 oma:{skin:'#eebd9a',hair:'#d6d6de',top:'#6c5aa8',top2:'#4c3d80',leg:'#6b4d4a'}};
// o: mood neutral|scared|cry|happy|angry|shut|hollow ; blink, look[x,y], mouth 0..1, arms down|up|cover|point|hug
export function person(c,who,o={}){
 const P=PEOPLE[who],m=o.mood||'neutral',t=o.t||0,bob=Math.sin(t*2.4)*4;c.clearRect(0,0,600,900);c.save();
 if(m=='scared'||m=='cry')c.translate(Math.sin(t*47)*2.2,0);
 // Beine
 if(who=='oma'){c.beginPath();c.moveTo(205,600);c.lineTo(395,600);c.lineTo(430,850);c.lineTo(170,850);c.closePath();fs(c,P.leg);ell(c,240,868,42,18,'#33242a');ell(c,360,868,42,18,'#33242a');}
 else{limb(c,[[255,690],[250,850]],P.leg,58);limb(c,[[345,690],[350,850]],P.leg,58);ell(c,240,866,48,22,who=='emil'?'#f3efe2':'#4a3a35');ell(c,360,866,48,22,who=='emil'?'#f3efe2':'#4a3a35');}
 c.translate(0,bob*.6);
 const arms=o.arms||'down',A={down:[[[205,505],[165,600],[180,690]],[[395,505],[435,600],[420,690]]],
  up:[[[205,505],[120,470],[125,350]],[[395,505],[480,470],[475,350]]],cover:[[[205,520],[130,560],[205,340]],[[395,520],[470,560],[395,340]]],
  point:[[[205,505],[165,600],[180,690]],[[395,505],[490,520],[570,470]]],hold:[[[205,505],[165,600],[180,690]],[[395,505],[490,520],[480,400]]],hug:[[[205,505],[130,560],[60,520]],[[395,505],[470,560],[540,520]]],
  mouth:[[[205,505],[165,600],[180,690]],[[395,520],[450,600],[330,440]]]}[arms];
 const arm=a=>{limb(c,a,P.top,54);ell(c,...a[2],33,33,P.skin,10);};
 const front=arms=='cover'||arms=='mouth';if(!front)A.forEach(arm);
 // Körper
 rr(c,195,450,210,265,[80,80,34,34]);fs(c,P.top);c.save();c.clip();
 if(who=='du'){c.fillStyle=P.top2;for(let i=0;i<5;i++){c.globalAlpha=.75;c.fillRect(205+i*46,440,20,290);c.fillRect(190,470+i*52,220,18);}c.globalAlpha=1;c.fillStyle='#f3e4c9';for(let i=0;i<4;i++){c.beginPath();c.arc(300,520+i*52,7,0,7);c.fill();}}
 if(who=='mateo'){c.fillStyle=P.top2;for(let i=0;i<4;i++)c.fillRect(190,480+i*62,220,26);}
 if(who=='opa'){c.fillStyle=P.top2;c.fillRect(190,440,68,290);c.fillRect(342,440,68,290);c.fillStyle='#b3282d';c.beginPath();c.moveTo(240,450);c.lineTo(360,450);c.lineTo(300,520);c.fill();}
 if(who=='emil'){c.fillStyle='#fbe08a';for(const[x,y]of[[250,540],[345,590],[265,650],[360,500]]){c.beginPath();c.arc(x,y,17,0,7);c.fill();c.fillStyle=P.top;c.beginPath();c.arc(x+8,y-5,14,0,7);c.fill();c.fillStyle='#fbe08a';}}
 if(who=='oma'){c.fillStyle='#d9a441';c.beginPath();c.moveTo(190,450);c.lineTo(410,450);c.lineTo(300,640);c.fill();c.strokeStyle='#a87420';c.lineWidth=6;for(let i=0;i<4;i++){c.beginPath();c.moveTo(200+i*24,470+i*42);c.lineTo(400-i*24,470+i*42);c.stroke();}}
 shade(c,195,440,210,290);c.restore();
 // Kopf
 c.translate(0,bob*.5);const hx=300,hy=290;c.save();c.translate(hx,hy);c.rotate((o.tilt||0)+Math.sin(t*1.3)*.02);
 if(o.horns)horns(c,0,-20,.9*o.horns);if(who=='oma')ell(c,0,-205,62,54,P.hair);
 ell(c,-172,18,28,36,P.skin);ell(c,172,18,28,36,P.skin);ell(c,0,0,172,178,P.skin,13);
 c.save();c.beginPath();c.ellipse(0,0,166,172,0,0,7);c.clip();const g=c.createRadialGradient(-60,-50,40,0,0,220);g.addColorStop(0,'rgba(255,255,255,.16)');g.addColorStop(.6,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(70,10,30,.35)');c.fillStyle=g;c.fillRect(-200,-200,400,400);c.restore();
 // Haare
 c.beginPath();
 if(who=='du'||who=='mateo'||who=='opa'){c.moveTo(-178,-5);c.bezierCurveTo(-200,-190,-60,-225,10,-205);c.bezierCurveTo(120,-215,200,-120,178,-5);[[140,-70],[105,-28],[70,-85],[20,-38],[-20,-92],[-70,-40],[-110,-88],[-150,-40]].forEach(p=>c.lineTo(...p));}
 else if(who=='emil'){c.moveTo(-176,-20);c.bezierCurveTo(-190,-170,-90,-200,-40,-190);c.lineTo(-50,-245);c.lineTo(5,-200);c.lineTo(40,-250);c.lineTo(60,-190);c.bezierCurveTo(150,-170,185,-90,176,-20);c.bezierCurveTo(130,-105,60,-100,-10,-95);c.bezierCurveTo(-90,-100,-130,-80,-176,-20);}
 else{c.moveTo(-178,0);c.bezierCurveTo(-200,-200,200,-200,178,0);c.bezierCurveTo(150,-90,60,-120,0,-130);c.bezierCurveTo(-60,-120,-150,-90,-178,0);}
 c.closePath();fs(c,P.hair);
 // Augen
 const L=o.look||[0,0],wide=m=='scared'||m=='cry',R=wide?56:46,bl=(t%3.1)<.12;
 for(const s of[-1,1]){const x=s*66,y=18;
  if(m=='hollow'){const g=c.createRadialGradient(x,y,4,x,y,58);g.addColorStop(0,'#000');g.addColorStop(.82,'#050004');g.addColorStop(1,'#4a0610');c.beginPath();c.ellipse(x,y,50,60,0,0,7);fs(c,g,12);c.strokeStyle='#22030a';c.lineWidth=9;c.beginPath();c.moveTo(x,y+58);c.lineTo(x+s*5,y+105+14*Math.sin(t*2+s));c.stroke();if(o.glow){c.fillStyle=`rgba(255,200,40,${o.glow})`;c.beginPath();c.ellipse(x,y,9,24,0,0,7);c.fill();}}
  else if(m=='shut'||m=='happy'||bl){c.beginPath();c.lineWidth=12;c.strokeStyle=OL;c.lineCap='round';m=='happy'?c.arc(x,y+18,36,3.5,5.95):c.arc(x,y-18,38,.5,2.65);c.stroke();if(m=='shut'){c.lineWidth=8;c.beginPath();c.moveTo(x+s*42,y-14);c.lineTo(x+s*62,y-26);c.moveTo(x+s*44,y+4);c.lineTo(x+s*66,y+4);c.stroke();}}
  else{ell(c,x,y,R,R*1.06,'#fffdf4',11);c.fillStyle='#17142a';c.beginPath();c.arc(x+L[0]*20,y+L[1]*20,wide?14:19,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+L[0]*20-5,y+L[1]*20-6,5,0,7);c.fill();}
  if(m=='cry'){c.fillStyle='rgba(140,205,245,.85)';rr(c,x-9,y+48,18,75+10*Math.sin(t*7+s),9);c.fill();}
  // Brauen
  c.lineWidth=15;c.strokeStyle=who=='oma'||who=='opa'?'#9a98a8':P.hair=='#e0a83c'?'#9c6a1c':'#24140f';c.beginPath();const w=wide||m=='shut'?-22:m=='angry'?20:-4,by=y-72-(wide?14:0);c.moveTo(x-s*38,by+w*(m=='angry'?1:-0)+(wide?w:0));c.lineTo(x+s*38,by+(m=='angry'?-w:0)+(wide?-w*.4:0));c.stroke();}
 if(who=='oma'&&m!='hollow'){c.lineWidth=8;c.strokeStyle='#c79a3a';for(const s of[-1,1]){c.beginPath();c.arc(s*66,20,60,0,7);c.stroke();}}
 if(who=='emil'){c.fillStyle='rgba(190,95,60,.55)';for(const s of[-1,1])for(const[a,b]of[[92,82],[112,72],[104,96]]){c.beginPath();c.arc(s*a,b,5,0,7);c.fill();}}
 c.fillStyle='rgba(235,95,80,.28)';for(const s of[-1,1]){c.beginPath();c.ellipse(s*108,82,28,17,0,0,7);c.fill();}
 c.beginPath();c.lineWidth=9;c.strokeStyle='rgba(120,50,40,.8)';c.arc(0,56,11,.3,2.8);c.stroke();
 if(who=='opa'){c.beginPath();c.moveTo(0,66);c.bezierCurveTo(-40,52,-92,72,-104,104);c.bezierCurveTo(-70,98,-34,104,0,88);c.bezierCurveTo(34,104,70,98,104,104);c.bezierCurveTo(92,72,40,52,0,66);fs(c,'#c9c9cf',8);}
 // Mund
 const M=o.mouth||0;c.strokeStyle=OL;c.lineWidth=11;
 if(m=='happy'){c.beginPath();c.arc(0,92,42,0,Math.PI);c.closePath();fs(c,'#7d1626',10);}
 else if(m=='hollow'){c.beginPath();c.moveTo(-96,92);c.quadraticCurveTo(0,175,96,92);c.quadraticCurveTo(0,128,-96,92);fs(c,'#12000a',10);}
 else if(M>.12||m=='scared'){ell(c,0,112,17+M*14,14+M*22,'#5c1020',10);}
 else if(m=='cry'){rr(c,-40,96,80,32,12);fs(c,'#fff',9);c.lineWidth=6;c.beginPath();for(let i=-1;i<2;i++){c.moveTo(i*20,96);c.lineTo(i*20,128);}c.stroke();}
 else{c.beginPath();m=='angry'||m=='shut'?c.arc(0,140,34,3.7,5.7):c.arc(0,84,34,.6,2.5);c.stroke();}
 if(wide||m=='shut'){c.beginPath();c.moveTo(142,-86);c.quadraticCurveTo(172,-40,142,-34);c.quadraticCurveTo(112,-40,142,-86);fs(c,'#8fd0f2',7);}
 c.restore();if(front)A.forEach(arm);if(o.bell){const h=A[1][2];bell(c,h[0],h[1]+24,1,Math.sin(t*(o.ring||2)*3)*(o.ring?.35:.06));}c.restore();}
export function bell(c,x,y,s=1,rot=0){c.save();c.translate(x,y);c.scale(s,s);c.rotate(rot);ell(c,0,96,13,13,'#6b4a16',8);c.beginPath();c.moveTo(-20,6);c.quadraticCurveTo(-34,60,-54,88);c.lineTo(54,88);c.quadraticCurveTo(34,60,20,6);c.quadraticCurveTo(0,-14,-20,6);fs(c,'#d9a233',9);c.strokeStyle='rgba(255,245,190,.7)';c.lineWidth=7;c.beginPath();c.moveTo(-10,18);c.quadraticCurveTo(-16,50,-28,74);c.stroke();ell(c,0,-14,16,14,'#7a4a22',8);c.restore();}
function horns(c,x,y,k=1){for(const s of[-1,1]){const P=[[70,-110],[150,-150],[185,-215],[150,-275]],q=P.map(([a,b])=>[x+s*a*k,y+b*k]);const path=(w,col)=>{for(let i=0;i<=22;i++){const u=i/22,m=1-u,b=j=>m*m*m*q[0][j]+3*m*m*u*q[1][j]+3*m*u*u*q[2][j]+u*u*u*q[3][j];c.beginPath();c.arc(b(0),b(1),(w*(1-u*.82)+(col==OL?8:0)),0,7);c.fillStyle=col==OL?OL:(i%3?'#b89c6c':'#8a7048');c.fill();}};path(27*k,OL);path(27*k,'h');}}
// Krampus. o: open, glow, tilt, bell, chain
export function krampus(c,o={}){const t=o.t||0,j=o.open||0,sd=i=>{const s=Math.sin(i*57.3)*9871.3;return s-Math.floor(s);};c.clearRect(0,0,600,900);c.save();
 const fur=(x,y,w,l,n,k,sp=.35)=>{for(let i=0;i<=n;i++){const u=i/n*2-1,q=l*(.75+sd(k*17+i)*.5);c.save();c.translate(x+u*w,y);c.rotate(-u*sp+Math.sin(t*2+i+k)*.03);c.beginPath();c.moveTo(-17,0);c.quadraticCurveTo(-15,q*.6,0,q);c.quadraticCurveTo(15,q*.6,17,0);const v=(i+k)%3*9;fs(c,`rgb(${70+v},${40+v*.7},${30+v*.6})`,5);c.restore();}};
 // Beine mit Hufen
 for(const s of[-1,1]){limb(c,[[300+s*58,660],[300+s*84,750],[300+s*62,830]],'#4a2a20',58);fur(300+s*70,720,30,90,4,3+s);c.beginPath();c.moveTo(300+s*62-34,826);c.lineTo(300+s*62+34,826);c.lineTo(300+s*62+46,884);c.lineTo(300+s*62-46,884);c.closePath();fs(c,'#1d1a22',9);c.beginPath();c.moveTo(300+s*62,846);c.lineTo(300+s*62,882);c.lineWidth=7;c.strokeStyle='#54506a';c.stroke();}
 const br=Math.sin(t*1.7)*5,hand=[[118,690],[o.bell?470:482,o.bell?500:690]];
 const arm=(a,k)=>{limb(c,a,'#55301f',56);const m=a[1];fur(m[0],m[1]-46,26,84,4,k);const h=a[2];for(let i=-1;i<2;i++){c.beginPath();c.moveTo(h[0]+i*16-8,h[1]+12);c.lineTo(h[0]+i*20,h[1]+58);c.lineTo(h[0]+i*16+8,h[1]+12);fs(c,'#d9c69a',6);}ell(c,h[0],h[1],33,31,'#6e4030',9);};
 // Rute
 c.save();c.translate(...hand[0]);c.rotate(-.35);for(let i=-3;i<4;i++){c.beginPath();c.moveTo(i*3,20);c.quadraticCurveTo(i*7,-120,i*24,-250-sd(i+5)*40);c.lineWidth=13;c.strokeStyle=OL;c.stroke();c.lineWidth=6;c.strokeStyle='#a8763e';c.stroke();}rr(c,-20,-70,40,26,8);fs(c,'#b3282d',7);c.restore();
 arm([[200,480],[125,580],hand[0]],7);
 for(let r=0;r<6;r++)fur(300,400+r*48,(r<1?95:112)+br*.4,92,8,r+11);
 // Kette
 c.lineWidth=9;for(let i=0;i<9;i++){const u=i/8,x=205+u*200,y=455+u*165+Math.sin(u*3.14)*28;c.save();c.translate(x,y);c.rotate(.75+(i%2)*.9);c.beginPath();c.ellipse(0,0,19,11,0,0,7);c.lineWidth=15;c.strokeStyle=OL;c.stroke();c.lineWidth=7;c.strokeStyle='#aab0bd';c.stroke();c.restore();}
 arm([[400,480],[478,585],hand[1]],8);if(o.bell)bell(c,hand[1][0],hand[1][1]+30,.95,Math.sin(t*7)*.25);
 // Kopf
 c.save();c.translate(300,300);c.rotate((o.tilt||0)+Math.sin(t*1.2)*.03);horns(c,0,0,1);
 for(const s of[-1,1]){c.beginPath();c.moveTo(s*112,-36);c.quadraticCurveTo(s*195,-72,s*222,-12);c.quadraticCurveTo(s*160,22,s*112,12);fs(c,'#7a4632',9);}
 fur(0,-90,120,70,9,40,1.9);ell(c,0,0,134,136,'#6e3a2c',12);c.save();c.beginPath();c.ellipse(0,0,128,130,0,0,7);c.clip();const g=c.createRadialGradient(-40,-50,20,0,0,170);g.addColorStop(0,'rgba(255,190,140,.22)');g.addColorStop(1,'rgba(20,0,10,.5)');c.fillStyle=g;c.fillRect(-150,-150,300,300);c.restore();
 for(const s of[-1,1]){const e=c.createRadialGradient(s*54,-18,4,s*54,-18,42);e.addColorStop(0,'#fff3a0');e.addColorStop(.6,'#ffc21e');e.addColorStop(1,'#d8541a');c.beginPath();c.ellipse(s*54,-18,37,33,s*.25,0,7);fs(c,e,9);c.fillStyle='#120608';c.beginPath();c.ellipse(s*54+(o.look||0)*9,-18,7,24,0,0,7);c.fill();
  c.beginPath();c.moveTo(s*10,-34);c.lineTo(s*100,-78);c.lineWidth=24;c.strokeStyle=OL;c.stroke();c.lineWidth=11;c.strokeStyle='#3a1c16';c.stroke();}
 c.beginPath();c.moveTo(-30,24);c.quadraticCurveTo(0,0,30,24);c.quadraticCurveTo(16,46,0,42);c.quadraticCurveTo(-16,46,-30,24);fs(c,'#3a1a18',7);
 const my=62;c.beginPath();c.moveTo(-88,my-8);c.quadraticCurveTo(0,my+26,88,my-8);c.quadraticCurveTo(50,my+62+j*46,0,my+66+j*52);c.quadraticCurveTo(-50,my+62+j*46,-88,my-8);fs(c,'#2a0408',9);
 c.beginPath();c.moveTo(-20,my+38);c.bezierCurveTo(-28,my+120,-8+Math.sin(t*3)*14,my+150+j*40,14+Math.sin(t*3)*20,my+190+j*40);c.bezierCurveTo(44,my+140,28,my+90,22,my+38);c.closePath();fs(c,'#d43a40',8);
 for(const[x,l]of[[-62,26],[-38,16],[38,16],[62,26]]){c.beginPath();c.moveTo(x-9,my+6);c.lineTo(x+9,my+6);c.lineTo(x,my+10+l);c.closePath();fs(c,'#fff6dc',5);}
 fur(0,128,46,50,4,60,.8);c.restore();
 c.restore();}
// Nachtkrapp
export function krapp(c,o={}){const t=o.t||0,j=o.open||0;c.clearRect(0,0,600,900);c.save();const seed=i=>{const s=Math.sin(i*91.7)*4375.5;return s-Math.floor(s);};
 // Beine
 for(const s of[-1,1]){limb(c,[[300+s*60,700],[300+s*68,850]],'#5b4a3a',20);for(const d of[-1,0,1]){c.beginPath();c.moveTo(300+s*68,845);c.quadraticCurveTo(300+s*68+d*40,848,300+s*68+d*58,884);c.lineWidth=20;c.strokeStyle=OL;c.stroke();c.lineWidth=9;c.strokeStyle='#8c7355';c.stroke();}}
 // Mantel aus Federn
 const br=Math.sin(t*1.8)*8;
 for(let r=0;r<9;r++){const y=300+r*52,w=110+r*20+br*(r/9);for(let i=0;i<=10;i++){const u=i/10*2-1,x=300+u*w,l=95+seed(r*13+i)*60,a=u*.45+Math.sin(t*2+i+r)*.03;c.save();c.translate(x,y);c.rotate(-a);c.beginPath();c.moveTo(-19,0);c.quadraticCurveTo(-24,l*.6,0,l);c.quadraticCurveTo(24,l*.6,19,0);const v=20+((r+i)%3)*7;fs(c,`rgb(${v},${v+2},${v+20})`,6);c.strokeStyle='rgba(125,130,190,.28)';c.lineWidth=3;c.beginPath();c.moveTo(0,8);c.lineTo(0,l*.8);c.stroke();c.restore();}}
 // Flügel mit Löchern
 if(o.wings){for(const s of[-1,1]){c.save();c.translate(300+s*110,360);c.scale(s,1);c.rotate(-.5*o.wings+Math.sin(t*3)*.04);for(let i=0;i<6;i++){c.save();c.rotate(.2+i*.2);c.beginPath();c.moveTo(0,-16);c.quadraticCurveTo(130,-34,215-i*12,0);c.quadraticCurveTo(120,34,0,18);fs(c,i%2?'#1b1c30':'#24253e',7);c.restore();}c.restore();}}
 // Kopf
 c.save();c.translate(300,235);c.rotate((o.tilt||0)+Math.sin(t*1.1)*.05);
 for(let i=0;i<13;i++){const a=-2.9+i*.225;c.beginPath();c.moveTo(Math.cos(a-.12)*125,Math.sin(a-.12)*125);c.lineTo(Math.cos(a)*(175+seed(i)*45),Math.sin(a)*(170+seed(i)*45));c.lineTo(Math.cos(a+.12)*125,Math.sin(a+.12)*125);fs(c,'#191a2c',7);}
 ell(c,0,0,140,142,'#20213a',12);
 for(const s of[-1,1]){const g=c.createRadialGradient(s*60,-18,6,s*60,-18,56);g.addColorStop(0,'#000');g.addColorStop(.62,'#020003');g.addColorStop(.7,'#7a0d18');g.addColorStop(.8,'#d8c9a8');c.beginPath();c.ellipse(s*60,-18,45,52,s*.15,0,7);fs(c,g,9);
  if(o.glow){c.fillStyle=`rgba(255,40,30,${.8*o.glow})`;c.beginPath();c.arc(s*60,-14,7,0,7);c.fill();}}
 // Schnabel
 c.beginPath();c.moveTo(-40,62+j*8);c.quadraticCurveTo(0,130+j*70,6,185+j*60);c.quadraticCurveTo(32,120+j*60,42,62+j*8);c.closePath();fs(c,'#5a4a2c',10);
 if(j>.1){c.beginPath();c.moveTo(-30,64);c.quadraticCurveTo(0,120+j*40,30,64);c.fillStyle='#5e0a18';c.fill();}
 c.beginPath();c.moveTo(-54,28);c.quadraticCurveTo(0,2,54,28);c.quadraticCurveTo(46,120-j*10,2,212-j*30);c.quadraticCurveTo(-44,120-j*10,-54,28);fs(c,'#b08a3e',11);
 c.strokeStyle='rgba(255,235,170,.5)';c.lineWidth=8;c.beginPath();c.moveTo(-14,42);c.quadraticCurveTo(-14,110,0,160);c.stroke();
 c.restore();c.restore();}
// Roulette-Figuren
export function monster(c,k,t){if(k=='KRAMPUS')return krampus(c,{t});if(k=='NACHTKRAPP')return krapp(c,{t,wings:.0,glow:.0});c.clearRect(0,0,600,900);
 const D={KRAMPUS:['#5a2a22','#3a1814'],BANSHEE:['#cfdde6','#8fa6b8'],KAPPA:['#5a9a4a','#3a6b34'],MOTHMAN:['#4a4552','#2a2632'],GOLEM:['#a08360','#6d573d'],WENDIGO:['#8a7a66','#50463c'],KLABAUTER:['#d06a2a','#2c4a70']}[k],[a,b]=D;
 if(k=='MOTHMAN')for(const s of[-1,1]){c.beginPath();c.moveTo(300,380);c.quadraticCurveTo(300+s*330,260,300+s*270,820);c.quadraticCurveTo(300+s*120,760,300,700);fs(c,b);ell(c,300+s*170,540,34,46,'#b0482e',8);}
 if(k=='BANSHEE'){c.beginPath();c.moveTo(150,170);c.quadraticCurveTo(60,600,130,800);c.lineTo(470,800);c.quadraticCurveTo(540,600,450,170);fs(c,'#e9eef2');c.beginPath();c.moveTo(210,400);c.lineTo(390,400);c.lineTo(470,870);for(let i=0;i<6;i++)c.lineTo(440-i*56,i%2?870:820);c.closePath();fs(c,b);}
 else{const w=k=='GOLEM'?40:0,th=k=='WENDIGO'?-22:w/2;limb(c,[[250,680],[245,850]],b,56+th);limb(c,[[350,680],[355,850]],b,56+th);limb(c,[[205-w,480],[140-w,600],[160-w,730]],a,50+th);limb(c,[[395+w,480],[460+w,600],[440+w,730]],a,50+th);rr(c,195-w,420,210+2*w,300,k=='GOLEM'?20:80);fs(c,k=='KLABAUTER'?'#2c4a70':a);if(k=='KAPPA'){ell(c,300,575,82,105,'#e2cf8a');}if(k=='KRAMPUS'){c.strokeStyle='#999';c.lineWidth=14;c.setLineDash([18,10]);c.beginPath();c.moveTo(200,500);c.lineTo(400,660);c.stroke();c.setLineDash([]);}if(k=='WENDIGO'){c.lineWidth=9;c.strokeStyle='#3a3028';for(let i=0;i<4;i++){c.beginPath();c.moveTo(225,500+i*36);c.quadraticCurveTo(300,525+i*36,375,500+i*36);c.stroke();}}}
 if(k=='KRAMPUS'||k=='WENDIGO')for(const s of[-1,1]){c.beginPath();k=='KRAMPUS'?(c.moveTo(300+s*70,170),c.quadraticCurveTo(300+s*190,120,300+s*150,20),c.moveTo(300+s*70,170)):(c.moveTo(300+s*60,160),c.lineTo(300+s*150,60),c.lineTo(300+s*140,24),c.moveTo(300+s*150,60),c.lineTo(300+s*230,30),c.moveTo(300+s*110,100),c.lineTo(300+s*200,110));c.lineCap='round';c.lineWidth=44;c.strokeStyle=OL;c.stroke();c.lineWidth=24;c.strokeStyle='#c9b58c';c.stroke();}
 k=='GOLEM'?(rr(c,175,160,250,240,26),fs(c,a)):k=='WENDIGO'?ell(c,300,280,100,150,'#e0d6c0'):ell(c,300,280,135,140,k=='KLABAUTER'?'#eebd9a':a);
 if(k=='KLABAUTER'){c.beginPath();c.moveTo(170,310);c.quadraticCurveTo(300,560,430,310);c.quadraticCurveTo(300,380,170,310);fs(c,a);c.beginPath();c.moveTo(150,215);c.quadraticCurveTo(300,90,450,215);c.closePath();fs(c,'#e0b32c');}
 if(k=='KAPPA'){ell(c,300,160,110,26,'#7ec7e6');c.beginPath();c.moveTo(250,330);c.lineTo(350,330);c.lineTo(300,385);c.closePath();fs(c,'#e2b23c');}
 const E={KRAMPUS:'#ffd23c',BANSHEE:'#07131c',KAPPA:'#ffe86a',MOTHMAN:'#ff2a1c',GOLEM:'#ff9a2a',WENDIGO:'#120a08',KLABAUTER:'#fffdf4'}[k];
 for(const s of[-1,1]){ell(c,300+s*52,265,k=='MOTHMAN'?44:32,k=='MOTHMAN'?44:36,E,9);if(!['BANSHEE','MOTHMAN','WENDIGO'].includes(k)){c.fillStyle='#120810';c.beginPath();c.arc(300+s*52,265,11,0,7);c.fill();}else if(k=='WENDIGO'){c.fillStyle='#f33';c.beginPath();c.arc(300+s*52,268,7,0,7);c.fill();}}
 if(k=='BANSHEE')ell(c,300,360,28,44,'#07131c',9);if(k=='GOLEM'){rr(c,240,335,120,28,6);fs(c,'#3a2a1c',8);}
 if(k=='KRAMPUS'||k=='WENDIGO'){c.beginPath();c.moveTo(230,340);c.quadraticCurveTo(300,390,370,340);c.quadraticCurveTo(300,430,230,340);fs(c,'#2a0508',9);if(k=='KRAMPUS'){c.beginPath();c.moveTo(280,372);c.quadraticCurveTo(275,500,310,520);c.quadraticCurveTo(340,470,320,372);fs(c,'#d23a3a',9);}}
 const g=c.createLinearGradient(100,0,500,0);g.addColorStop(0,'rgba(255,255,255,.08)');g.addColorStop(1,'rgba(0,0,30,.4)');c.globalCompositeOperation='source-atop';c.fillStyle=g;c.fillRect(0,0,600,900);c.globalCompositeOperation='source-over';}
