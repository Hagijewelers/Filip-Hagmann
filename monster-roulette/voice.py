# Platzhalterstimme: eine Datei + timeline.json mit Zeile/Wort-Zeiten. Mit argv[1]=audio wird stattdessen eine fertige Aufnahme ausgerichtet.
import os,json,sys,re,difflib,wave,io,numpy as np,soundfile as sf,librosa
from faster_whisper import WhisperModel
L=[" ".join(x) for x in json.load(open("script.json"))]
if len(sys.argv)>1: y,sr=librosa.load(sys.argv[1],sr=24000)
else:
    from piper import PiperVoice,SynthesisConfig
    v=PiperVoice.load(os.environ.get("PIPER","../piper")+"/de_DE-thorsten-high.onnx");sr=v.config.sample_rate;P=[np.zeros(int(.4*sr))]
    for i,l in enumerate(L):
        for c in v.synthesize(l,SynthesisConfig(length_scale=.88)):
            a=c.audio_float_array; a,_=librosa.effects.trim(a,top_db=38); P+=[a,np.zeros(int(.13*sr))]
        P.append(np.zeros(int((1.3 if i==0 else .7 if i==1 else .12)*sr)))
    y=np.concatenate(P)
sf.write("voice.wav",y,sr)
m=WhisperModel("small",compute_type="int8",cpu_threads=4)
segs,_=m.transcribe(librosa.resample(y.astype("float32"),orig_sr=sr,target_sr=16000),language="de",word_timestamps=True,beam_size=2)
W=[(w.word.strip(),w.start,w.end) for s in segs for w in s.words]
n=lambda s:re.sub(r"\W","",s.lower())
S=[(i,w) for i,l in enumerate(L) for w in l.split()]
T=[None]*len(S)
for a,b,k in difflib.SequenceMatcher(None,[n(w) for _,w in S],[n(w[0]) for w in W],autojunk=False).get_matching_blocks():
    for j in range(k):T[a+j]=(W[b+j][1],W[b+j][2])
hit=sum(t is not None for t in T)
i=0
while i<len(T):
    if T[i]: i+=1;continue
    j=i
    while j<len(T) and not T[j]: j+=1
    a=T[i-1][1] if i else 0.4; b=T[j][0] if j<len(T) else len(y)/sr
    ln=np.array([len(S[k][1])+1 for k in range(i,j)],float);c=np.concatenate([[0],np.cumsum(ln)/ln.sum()])
    for k in range(i,j):T[k]=(a+(b-a)*c[k-i],a+(b-a)*c[k-i+1])
    i=j
out=[{"text":l,"words":[]} for l in L]
for (i,w),t in zip(S,T): out[i]["words"].append([w,round(float(t[0]),3),round(float(t[1]),3)])
PZ=json.load(open("pauses.json")) if os.path.exists("pauses.json") else {"0":1.3,"1":.8}
if len(sys.argv)>1 or os.path.exists("pauses.json"):
    for i,need in sorted((int(k),v) for k,v in PZ.items()):
        e,b=out[i]["words"][-1][2],out[i+1]["words"][0][1]
        d=need-(b-e)
        if d>0:
            lo,hi=int(e*sr),max(int(b*sr),int(e*sr)+1);h=int(.02*sr)
            q=[np.abs(y[k:k+h]).mean() for k in range(lo,hi,h)];c=lo+int(np.argmin(q))*h
            y=np.concatenate([y[:c],np.zeros(int(d*sr),dtype=y.dtype),y[c:]])
            for o in out[i+1:]:
                for w in o["words"]: w[1]=round(w[1]+d,3);w[2]=round(w[2]+d,3)
    sf.write("voice.wav",y,sr)
json.dump({"dur":len(y)/sr,"lines":out},open("timeline.json","w"),ensure_ascii=False)
print("words matched",hit,len(S),"dur",len(y)/sr)
for o in out: print(round(o["words"][0][1],2),o["text"][:50])
