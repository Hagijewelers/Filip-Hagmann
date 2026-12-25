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
shots=mt["shots"]
for i,(l,t) in enumerate(shots):
    if i%2==0 and l not in(13,17,25):add(whoosh(.35),t-.15,.10,.3*(-1)**i)
def ring(g=.2,p=0,t0=0,n=5,f=1480):
    for i in range(n):add(bell(f*(1 if i%2 else 1.06),.9),t0+i*.17,g*(1-.08*i),p)
def cow(t0,g,p):add(bell(520+rng.integers(0,5)*45,.5),t0,g,p)
def chain(d=.7):
    x=np.zeros(int((d+.2)*sr))
    for q in np.sort(rng.uniform(0,d,int(d*26))):
        t=T(.12);z=sum(np.sin(2*np.pi*f*t) for f in rng.uniform(2200,7200,4))*np.exp(-t*55)*rng.uniform(.3,1);k=int(q*sr);z=z[:len(x)-k];x[k:k+len(z)]+=z
    return x
for q in np.arange(w(4),w(5),.21):cow(q+rng.uniform(0,.06),.05,rng.uniform(-.7,.7))
for q in np.arange(w(6),w(7,-1),.4):cow(q+rng.uniform(0,.1),.022,rng.uniform(-.6,.6))
add(stinger(),w(7,-1)-.05,.3)
add(boom(1.3),w(9),.4);ring(.09,.1,w(11)+.1,4);add(boom(1.2),w(12,3),.35)
h=mt["hits"]
for i,x in enumerate(h[:3]):add(chain(.45),x,.13,-.4+.4*i);add(knock(55),x,.55)
add(stinger(),w(14,4)+.05,.28)
add(bp(nz(1.6),2500,9000)*np.linspace(1,0,int(1.6*sr))**2,w(15),.05,-.4)
for x in h[3:5]:add(knock(48),x,1.0,-.3);add(boom(1),x,.35)
t=T(.25);add(bp(nz(.25),2000,8000)*np.exp(-t*25),w(16,3),.3);add(boom(1.6),w(16,3),.7)
for q in(0,1.3):
    t=T(1.2);add(bp(nz(1.2),90,420)*np.sin(np.pi*t/1.2)**2,w(17)+q,.7)
add(chain(.5),w(17,1),.09,.3);add(boom(),w(18),.45)
ring(.05,-.3,w(19,3),3);add(chain(.5),w(20,1),.09)
for i in range(6):
    t=T(.2);add(lp(np.sign(np.sin(2*np.pi*(72-3*i)*t)),420)*np.sin(np.pi*t/.2)**1.2,w(21,4)+i*.19,.4)
ring(.08,.2,w(21,2),3)
add(whoosh(.7),w(22)-.1,.4);t=T(.5);add(np.sin(2*np.pi*100*t)*np.exp(-t*9),w(22,-1),.2)
t=T(1.5);add(np.sin(2*np.pi*(150*t+18*np.sin(2*np.pi*3*t)))*bp(nz(1.5),200,1200)*np.sin(np.pi*t/1.5),w(23)-.1,.25,.4)
for i,f in enumerate((523,659,784)):add(bell(f,1.6),w(24)+i*.09,.07)
for x in h[5:]:add(knock(150),x,.6,-.35)
add(riser(max(1,w(27,2)-w(26))),w(26),.4);ring(.2,.1,w(27,2),8);add(stinger(),w(27,3)-.02,.5)
# Bett: Wind + Drone + Herzschlag
t=np.arange(N)/sr;wind=bp(rng.standard_normal(N),180,700)*(.5+.3*np.sin(t*.7)+.2*np.sin(t*1.9+1));bed+=wind*.05*(t>w(2)-.2)
hp=(1-.75*((t>w(22,-1))&(t<w(25))));bed+=hp*(np.sin(2*np.pi*55*t)+.6*np.sin(2*np.pi*58.3*t+np.sin(t*.4))+.35*np.sin(2*np.pi*82.4*t))*.028
hb=np.zeros(N)
for a in np.arange(w(14),w(22),.86):
    for d,g in((0,1),(.2,.7)):
        i=int((a+d)*sr);x=np.sin(2*np.pi*48*T(.16))*np.exp(-T(.16)*26)*g;hb[i:i+len(x)]+=x
bed+=hb*.28
vv=np.zeros(N);vv[:min(N,len(v))]=v[:N]
env=lp(np.abs(vv),6);duck=1-.45*np.clip(env/.06,0,1)
sil=((t>w(13,3))&(t<w(14,2)));bed*=1-.8*sil
mix=np.stack([vv,vv],1)+(fx*.42+bed[:,None])*duck[:,None]
mix=np.tanh(mix*1.25)/1.1;fo=int(.25*sr);mix[-fo:]*=np.linspace(1,0,fo)[:,None]
sf.write("mix.wav",mix,sr);print("peak",abs(mix).max(),"len",N/sr)
