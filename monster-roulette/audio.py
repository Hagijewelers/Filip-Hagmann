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
shots=[s for s in mt["shots"]]
for i,(l,t) in enumerate(shots):
    if i%2==0 and l not in(17,22,23):add(whoosh(.35),t-.15,.10,.3*(-1)**i)
add(boom(1.5),w(5,3),.6);t=T(.25);add(bp(nz(.25),2000,8000)*np.exp(-t*25),w(5,3),.3)
h=mt["hits"]
for x in h[:3]:add(knock(120),x,.75,-.3)
for x in h[3:5]:add(knock(85),x,.95,.3)
for x in h[5:]:add(knock(60),x,.8);add(scratch(.22),x+.04,.16)
add(bell(1300,1.5),w(13),.05);add(boom(1.2),w(13),.45);add(stinger(),w(9,-2) if 0 else w(9),.12)
for q in(0,.5,1.0):add(scratch(.42),w(14,3)+q-.3,.24,-.5)
add(bp(nz(2),2500,9000)*np.linspace(1,0,2*sr)**2,w(14,4),.05,-.4)
add(whoosh(.5),w(16,-1),.4);add(boom(),w(16,-1)+.1,.6)
for q in(0,1.1):
    t=T(1.1);add(bp(nz(1.1),200,900)*np.sin(np.pi*t/1.1)**2,w(18)+q-.1,.45)
for i in range(int((w(22)-w(21))*2)):add(tick(1500 if i%2 else 1900),w(21)+i*.5,.35)
for i in range(4):add(bell(392),w(22)+i*.55,.16)
t=T(1.5);add(np.sin(2*np.pi*(150*t+18*np.sin(2*np.pi*3*t)))*bp(nz(1.5),200,1200)*np.sin(np.pi*t/1.5),w(24)-.1,.25,.4)
for i,f in enumerate((523,659,784)):add(bell(f,1.6),w(25)+i*.09,.07)
add(riser(w(27,-3)-w(26)),w(26),.45);add(stinger(),w(27,-3)-.03,.55);add(stinger(),w(27,-1),.45)
# Bett: Wind + Drone + Herzschlag
t=np.arange(N)/sr;wind=bp(rng.standard_normal(N),180,700)*(.5+.3*np.sin(t*.7)+.2*np.sin(t*1.9+1));bed+=wind*.05*(t>w(2)-.2)
hp=(1-.75*((t>w(24,4))&(t<w(26))));bed+=hp*(np.sin(2*np.pi*55*t)+.6*np.sin(2*np.pi*58.3*t+np.sin(t*.4))+.35*np.sin(2*np.pi*82.4*t))*.028
hb=np.zeros(N)
for a in np.arange(w(15),w(22),.86):
    for d,g in((0,1),(.2,.7)):
        i=int((a+d)*sr);x=np.sin(2*np.pi*48*T(.16))*np.exp(-T(.16)*26)*g;hb[i:i+len(x)]+=x
bed+=hb*.28
vv=np.zeros(N);vv[:min(N,len(v))]=v[:N]
env=lp(np.abs(vv),6);duck=1-.45*np.clip(env/.06,0,1)
sil=((t>w(22,-1)-.1)&(t<w(23)));bed*=1-.8*sil
mix=np.stack([vv,vv],1)+(fx*.42+bed[:,None])*duck[:,None]
mix=np.tanh(mix*1.25)/1.1;fo=int(.25*sr);mix[-fo:]*=np.linspace(1,0,fo)[:,None]
sf.write("mix.wav",mix,sr);print("peak",abs(mix).max(),"len",N/sr)
