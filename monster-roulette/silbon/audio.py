# Tonspur: Stimme + synthetische Geräusche und Musikbett
import json,numpy as np,soundfile as sf,librosa
from scipy.signal import butter,sosfilt
sr=44100;TL=json.load(open("timeline.json"));mt=json.load(open("meta.json"));L=TL["lines"];END=mt["END"];N=int((END+.05)*sr);rng=np.random.default_rng(4)
v,_=librosa.load("voice.wav",sr=sr);v=v/np.sqrt(np.mean(v[np.abs(v)>.02]**2))*.14
def bp(x,a,b,o=2):return sosfilt(butter(o,[a,b],"band",fs=sr,output="sos"),x)
def lp(x,a,o=2):return sosfilt(butter(o,a,"low",fs=sr,output="sos"),x)
fx=np.zeros((N,2));bed=np.zeros(N)
def add(x,t,g=1,p=0):
    i=int(t*sr)
    if i<0 or i>=N:return
    x=x[:N-i];fx[i:i+len(x),0]+=x*g*(1-max(0,p));fx[i:i+len(x),1]+=x*g*(1+min(0,p))
T=lambda d:np.arange(int(d*sr))/sr
nz=lambda d:rng.standard_normal(int(d*sr))
w=lambda i,k=0:L[i]["words"][k][1]
def knock(p=95):t=T(.35);return (np.sin(2*np.pi*p*t*(1+.4*np.exp(-t*60)))*np.exp(-t*22)+.5*bp(nz(.35),300,1500)*np.exp(-t*70))
def boom(d=1.8):t=T(d);return np.sin(2*np.pi*(38*t+9*(1-np.exp(-t*8))))*np.exp(-t*2.4)+.4*lp(nz(d),220)*np.exp(-t*7)
def whoosh(d=.45):t=T(d);return bp(nz(d),400,4000)*np.sin(np.pi*t/d)**3
def tick(f=2600):t=T(.05);return np.sin(2*np.pi*f*t)*np.exp(-t*140)
def bell(f,d=3):t=T(d);return sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t*k) for m,a,k in[(1,1,1.4),(2,.5,2),(2.76,.4,2.6),(5.4,.2,5)])
def scratch(d=.5):t=T(d);return bp(nz(d),1800,6000)*(.4+.6*(np.sin(2*np.pi*31*t)>0))*np.sin(np.pi*t/d)
def riser(d):t=T(d);return (np.sin(2*np.pi*(90*t+70*t**2/d*1.5))*.3+bp(nz(d),700,3500)*.35)*(t/d)**2.5
def stinger():
    t=T(2.2);return sum(np.sign(np.sin(2*np.pi*f*t+3*np.sin(2*np.pi*6*t))) for f in(233,247,349,370,523,554))*.09*np.exp(-t*1.9)+boom(2.2)*.9
# Roulette-Ticken: gleiche Kurve wie im Bild
stop=w(1)-.25;tt=np.linspace(0,stop,20000);pos=(8*3+5)*(1-(1-tt/stop)**3.2);k=np.floor(pos+.5)
for i in np.nonzero(np.diff(k))[0]:add(tick(),tt[i],.35)
add(boom(),stop+.05,.8);add(whoosh(.6),stop-.05,.35)
shots=mt["shots"];le=lambda i:L[i]["words"][-1][2]
from scipy.signal import fftconvolve
def rev(x,d=2.6,wet=.5):
    r=rng.standard_normal(int(d*sr))*np.exp(-np.arange(int(d*sr))/sr*3.2/d*1.6);r=bp(r,250,5000);r/=np.sqrt((r**2).sum());y=fftconvolve(np.pad(x,(0,len(r))),r)[:len(x)+len(r)];y[:len(x)]+=0
    return np.pad(x,(0,len(r)))*(1-wet)+y*wet
def whistle(dur=.33,air=.05):
    # sieben Toene aufsteigend, letzter rutscht nach unten
    N7=[523,587,659,698,784,880,988];f=[];a=[]
    for q,h in enumerate(N7):
        n=int((dur*(1 if q<6 else 3.4))*sr);u=np.arange(n)/n;b=h*.985*(1-.035*np.exp(-u*14));b=b*(1-(.16*u**2 if q==6 else 0));f.append(b);e=np.minimum(1,u*n/sr/.035)*np.minimum(1,(1-u)*n/sr/(.05 if q<6 else .6));a.append(e*(.75+.25*u if q<6 else 1-.4*u))
    f=np.concatenate(f);a=np.concatenate(a);tt=np.arange(len(f))/sr;f=f*(1+.007*np.sin(2*np.pi*5.4*tt));ph=2*np.pi*np.cumsum(f)/sr
    return (np.sin(ph)+.08*np.sin(2*ph)+air*bp(rng.standard_normal(len(f)),700,3500)*4)*a
def thunder(d=3.2):
    t=T(d);return lp(rng.standard_normal(len(t)),130,3)*(np.exp(-t*1.1)*(1-np.exp(-t*18)))*(1+.6*np.sin(2*np.pi*2.3*t+rng.uniform(0,6)))*3.2+bp(nz(d),300,1800)*np.exp(-t*13)*.35
def creak(d=.9,f0=210):t=T(d);return np.sign(np.sin(2*np.pi*(f0*t+38*np.sin(2*np.pi*1.1*t))))*(.5+.5*np.sin(2*np.pi*(17+20*t)*t))*np.sin(np.pi*t/d)**2
creakf=lambda *a:bp(creak(*a),350,2600)
def clack(f=900):t=T(.16);return (np.sin(2*np.pi*f*t)+.7*np.sin(2*np.pi*f*1.63*t)+.5*np.sin(2*np.pi*f*2.41*t))*np.exp(-t*48)
def bark():
    t=T(.2);f=430*np.exp(-t*4.5)+170;p=2*np.pi*np.cumsum(f)/sr;return bp(np.sign(np.sin(p))*.6+rng.standard_normal(len(t))*.5,350,2400)*np.minimum(1,t/.01)*np.exp(-t*13)
def scream(d=2.4):
    t=T(d);x=sum(np.sin(2*np.pi*(f*(1+.35*np.exp(-t*7)))*t+4*np.sin(2*np.pi*(31+q*7)*t)) for q,f in enumerate((611,655,887,941,1245,1318)))*.13
    return (x+bp(nz(d),900,5000)*.5)*np.exp(-t*1.5)+boom(d)*1.4
for q,(l,t) in enumerate(shots):
    if l in(3,5,7,9,12,23):add(whoosh(.35),t-.15,.08,.3*(-1)**q)
for x in mt["flash"]:
    near=x>w(10);add(thunder(),x+(.12 if near else .45),.5 if near else .32,rng.uniform(-.4,.4))
add(rev(whistle(.34),2.6,.42),w(4,4)+.25,.95,.35)
add(rev(whistle(.27),2.6,.45),w(9)-.1,.42,.4)
add(rev(whistle(.30),3,.55),w(10,2),.36,-.3)
add(rev(whistle(.32),3,.6),le(11)-.35,.17,-.5)
add(rev(whistle(.32,.12),3,.6),le(25)-.45,.17,.5)
add(whistle(.33,.35),le(26)-.5,.12,.75)
t=T(.6);add(bp(nz(.6),500,3500)*np.sin(np.pi*t/.6)**2,w(13,3)-.1,.4);add(boom(1.8),w(13,3)+.15,.5)
add(creakf(1.1,170),w(14,3)-.2,.35,-.4);add(knock(52),w(14,-1),.5,-.3)
h=mt["hits"]
for q,x in enumerate(h[:3]):add(rev(np.pad(clack(820+q*130),(0,3000)),1.2,.35),x,.75,-.2+.2*q);add(clack(1500),x+.09,.25);add(knock(80),x,.35)
for q in(0,.22,.5):add(clack(2300+q*700),w(16,1)+q,.12,.5)
add(creakf(1.4,120),w(16,2)+.4,.45,.5)
for q,x in enumerate(h[4:]):add(knock(46),x,1.0,.5-.3*q);add(creakf(.5,150+q*14),x+.05,.16,.5-.3*q)
add(creakf(1.8,90),w(20)+.2,.3);t=T(1.6)
for q in(w(19)+.35,w(20)+.9):add(bp(nz(1.6),160,900)*np.sin(np.pi*t/1.6)**2,q,.55)
rl=max(1.2,le(20)+.25-w(19));add(riser(rl),w(19),.5);add(scream(1.6),le(20)+.25,.62)
for q in(0,.24,.62,.86,1.25,1.5):add(rev(np.pad(bark(),(0,2000)),.8,.25),w(21)+q-.05,.95,.3)
add(whoosh(.8),w(22,2)-.1,.6)
add(creakf(.9,240),w(23)-.1,.3,.4)
for q,f in enumerate((392,494,587)):add(bell(f,1.8),w(24)+q*.12,.06)
rl=max(1.5,(le(27)+.06)-w(26));add(riser(rl),w(26),.38);add(scream(2.6),(le(27)+.06)-.03,1.0);add(stinger(),(le(27)+.06)-.02,.5)
# Bett
t=np.arange(N)/sr;story=(t>w(2)-.2)
bed+=bp(rng.standard_normal(N),150,520)*(.5+.3*np.sin(t*.6)+.2*np.sin(t*1.7+1))*.05*story
cr=np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*27*t)>.2)*(np.sin(2*np.pi*1.35*t)>-.1)+.6*np.sin(2*np.pi*3700*t)*(np.sin(2*np.pi*22*t)>.3)*(np.sin(2*np.pi*.9*t+1)>0)
gate=np.clip((t-w(2)+.2)/.6,0,1)*np.clip((w(10)-.1-t)/.25,0,1)+np.clip((t-w(23))/1,0,1)*np.clip((w(25)-t)/.3,0,1)
bed+=cr*.0075*gate
ten=np.interp(t,[0,w(2),w(10),w(13),w(20),w(21),w(23),w(24),w(25),w(27),END],[.5,.6,1,1.2,1.9,.9,.5,.3,1.2,2.2,2.2])
bed+=ten*(np.sin(2*np.pi*43.6*t)+.7*np.sin(2*np.pi*46.2*t+np.sin(t*.4))+.35*np.sin(2*np.pi*65.4*t)+.16*np.sin(2*np.pi*(311+4*np.sin(t*.8))*t)*np.clip(ten-.9,0,1)+.13*np.sin(2*np.pi*329.6*t)*np.clip(ten-.9,0,1))*.026
hb=np.zeros(N);a=w(4)
while a<END-.3:
    g=float(np.interp(a,t[::4000],ten[::4000]))
    if not(w(22)<a<w(25)):
        for d,q in((0,1),(.18,.7)):
            k0=int((a+d)*sr);x=np.sin(2*np.pi*47*T(.17))*np.exp(-T(.17)*24)*q*min(1.5,g);x=x[:N-k0];hb[k0:k0+len(x)]+=x
    a+=float(np.interp(g,[.5,1,2.2],[1.0,.8,.5]))
bed+=hb*.3
sil=((t>le(13)-.1)&(t<w(14)-.1))|((t>w(27)-.05)&(t<le(27)+.06));bed*=1-.75*sil
vv=np.zeros(N);vv[:min(N,len(v))]=v[:N]
env=lp(np.abs(vv),6);duck=1-.4*np.clip(env/.06,0,1)
mix=np.stack([vv,vv],1)+(fx*.42+bed[:,None])*duck[:,None]
mix=np.tanh(mix*1.25)/1.1;fo=int(.25*sr);mix[-fo:]*=np.linspace(1,0,fo)[:,None]
sf.write("mix.wav",mix,sr);print("peak",abs(mix).max(),"len",N/sr)
