# "Another World": the game's theme. Written and synthesised here from sine waves and noise (no samples, nothing borrowed).
# python3 make-theme.py (needs numpy and scipy) writes theme.wav; then: ffmpeg -i theme.wav -t 164 -c:a aac -b:a 128k -movflags +faststart assets/audio/another-world-theme.m4a
import numpy as np, re, sys
from scipy.signal import fftconvolve, butter, sosfilt
SR=44100; BPM=84; B=60/BPM; BAR=4*B; rng=np.random.default_rng(7)
N={'C':0,'C#':1,'Db':1,'D':2,'Eb':3,'E':4,'F':5,'F#':6,'G':7,'G#':8,'Ab':8,'A':9,'Bb':10,'B':11}
def f(n):
    m=re.match(r'([A-G][b#]?)(\d)',n); return 440*2**((N[m[1]]+12*(int(m[2])+1)-69)/12)
BARS=56; L=int((BARS*BAR+7)*SR); bus={k:np.zeros((2,L)) for k in ['piano','strings','choir','lead','bass','drum','air','bell']}
def put(b,t,x,g=1,pan=0):
    i=int(t*SR); 
    if i<0: x=x[-i:]; i=0
    n=min(len(x),L-i); 
    if n<=0: return
    a=(pan+1)*np.pi/4; bus[b][0,i:i+n]+=x[:n]*g*np.cos(a)*1.414; bus[b][1,i:i+n]+=x[:n]*g*np.sin(a)*1.414
def env(n,a,r):
    e=np.ones(n); a=min(int(a*SR),n//2); r=min(int(r*SR),n-a); e[:a]=.5-.5*np.cos(np.linspace(0,np.pi,a)); e[n-r:]*=.5+.5*np.cos(np.linspace(0,np.pi,r)); return e
def piano(fr,d,v=.7):
    d=d+1.6; t=np.arange(int(d*SR))/SR; x=np.zeros_like(t); inh=.00035
    for k in range(1,15):
        fk=fr*k*np.sqrt(1+inh*k*k)
        if fk>9000: break
        amp=(1/k**(1.35+ (1-v)*.9))*(1 if k%7 else .3); dec=(.55+fr/700)*(1+.35*k)
        for det in(-.35,.3): x+=.5*amp*np.sin(2*np.pi*(fk+det*k*.35)*t+rng.random()*6.28)*(.75*np.exp(-dec*t)+.25*np.exp(-dec*.25*t))
    h=rng.standard_normal(int(.03*SR))*np.exp(-np.linspace(0,7,int(.03*SR))); x[:len(h)]+=h*.05*v
    x*=env(len(x),.003,.5); return x*v*.5
def saw(fr,t,vib=0,vr=5.2,cut=3500,slope=1.0,ph=None,bright=None):
    phase=2*np.pi*np.cumsum(fr*(1+vib*np.sin(2*np.pi*vr*t+rng.random()*6)*np.clip(t/.5,0,1)))/SR; x=np.zeros_like(t)
    for k in range(1,60):
        if fr*k>11000: break
        x+=np.sin(k*phase+rng.random()*6.28)/k**slope/(1+(fr*k/cut)**4)**.5
    return x
def strings(fr,d,v=.6,a=.5,cut=2200):
    t=np.arange(int((d+.6)*SR))/SR; x=sum(saw(fr*(1+c),t,.0025,4.8+rng.random(),cut) for c in(-.0035,.0005,.004)); return x*env(len(t),a,.8)*v*.16
def choir(fr,d,v=.6,a=.6):
    t=np.arange(int((d+.8)*SR))/SR; x=np.zeros_like(t)
    for c in(-.005,-.0015,.002,.006):
        ph=2*np.pi*np.cumsum(fr*(1+c)*(1+.004*np.sin(2*np.pi*(4.6+rng.random())*t+rng.random()*6)))/SR
        for k in range(1,40):
            fk=fr*k
            if fk>5000: break
            g=sum(A*np.exp(-((fk-F)/W)**2) for F,W,A in((620,180,1),(1080,200,.6),(2650,350,.22),(3300,400,.1)))+.12/k
            x+=g*np.sin(k*ph+rng.random()*6.28)
    br=sosfilt(butter(2,[1500,5000],'band',fs=SR,output='sos'),rng.standard_normal(len(t)))*.05
    return (x+br)*env(len(t),a,1.0)*v*.12
def lead(fr,d,v=.7,frm=None):   # a bowed voice: slides into the note, vibrato that grows
    t=np.arange(int((d+.25)*SR))/SR; s=fr if frm is None else frm; g=fr+(s-fr)*np.exp(-t/.035)
    ph=2*np.pi*np.cumsum(g*(1+.0065*np.sin(2*np.pi*5.5*t)*np.clip((t-.18)/.5,0,1)))/SR; x=np.zeros_like(t)
    for k in range(1,26):
        if fr*k>10000: break
        F=fr*k; body=1+.9*np.exp(-((F-900)/350)**2)+.8*np.exp(-((F-2700)/700)**2); x+=np.sin(k*ph+k*.7)*body/k**1.25
    n=sosfilt(butter(2,[2500,7000],'band',fs=SR,output='sos'),rng.standard_normal(len(t)))*.03
    return (x+n)*env(len(t),.07,.22)*v*.28*(1+.12*np.sin(np.pi*np.clip(t/d,0,1)))
def bell(fr,d=3,v=.5):
    t=np.arange(int(d*SR))/SR; return sum(a*np.sin(2*np.pi*fr*r*t)*np.exp(-t*q) for r,a,q in((1,1,1.4),(2.01,.45,2.2),(3.9,.22,4),(6.1,.1,7)))*v*.3*env(len(t),.002,.4)
def bass(fr,d,v=.8):
    t=np.arange(int((d+.08)*SR))/SR; return (np.sin(2*np.pi*fr*t)*.8+saw(fr,t,cut=420)*.5)*env(len(t),.012,.09)*v*.42
def kick(v=1): t=np.arange(int(.55*SR))/SR; return (np.sin(2*np.pi*(44*t+26*(1-np.exp(-t*28))/ 5.2))*np.exp(-t*6.5)+rng.standard_normal(len(t))*np.exp(-t*220)*.25)*v*.95
def taiko(v=1,p=70): t=np.arange(int(1.3*SR))/SR; n=sosfilt(butter(2,500,fs=SR,output='sos'),rng.standard_normal(len(t))); return (np.sin(2*np.pi*(p*t+1.3*(1-np.exp(-t*20))))*np.exp(-t*4.2)+n*np.exp(-t*22)*.9)*v*.8
def snare(v=1): t=np.arange(int(.5*SR))/SR; n=sosfilt(butter(2,[900,9000],'band',fs=SR,output='sos'),rng.standard_normal(len(t))); return (n*np.exp(-t*11)*.55+np.sin(2*np.pi*185*t)*np.exp(-t*24)*.6)*v*.75
def hat(v=1,o=0): t=np.arange(int((.3 if o else .07)*SR))/SR; n=sosfilt(butter(4,7500,'high',fs=SR,output='sos'),rng.standard_normal(len(t))); return n*np.exp(-t*(12 if o else 60))*v*.22
def swell(d,v=1): t=np.arange(int(d*SR))/SR; n=sosfilt(butter(2,[2500,11000],'band',fs=SR,output='sos'),rng.standard_normal(len(t))); return n*(t/d)**3*v*.35
def crash(v=1): t=np.arange(int(3.5*SR))/SR; n=sosfilt(butter(2,[3000,12000],'band',fs=SR,output='sos'),rng.standard_normal(len(t))); return n*np.exp(-t*1.5)*v*.3*env(len(t),.004,.5)
def boom(v=1): t=np.arange(int(3*SR))/SR; return np.sin(2*np.pi*(30*t+9*(1-np.exp(-t*4))))*np.exp(-t*1.5)*v

CH={'Dm':['D','F','A'],'Bb':['Bb','D','F'],'F':['F','A','C'],'C':['C','E','G'],'Gm':['G','Bb','D'],'A':['A','C#','E'],'Asus':['A','D','E'],'Em':['E','G','B'],'G':['G','B','D'],'D':['D','F#','A'],'Bm':['B','D','F#'],'F#':['F#','A#','C#']}
# spread voicings kept close together (strings, choir)
V={'Dm':['D3','A3','D4','F4'],'Bb':['Bb2','F3','D4','F4'],'F':['F3','A3','C4','F4'],'C':['C3','G3','C4','E4'],'Gm':['G2','G3','Bb3','D4'],'A':['A2','E3','A3','C#4'],'Asus':['A2','E3','A3','D4'],'D':['D3','A3','D4','F#4']}
R={'Dm':'D2','Bb':'Bb1','F':'F2','C':'C2','Gm':'G1','A':'A1','Asus':'A1','D':'D2'}
at=lambda bar,beat=0: 1.2+(bar*4+beat)*B+rng.normal(0,.004)
def arp(bar,ch,v=.45,hi=False):   # rolling piano
    a=V[ch]; pat=[a[0],a[1],a[2],a[3],a[2],a[3],a[2],a[1]]
    for i,n in enumerate(pat): put('piano',at(bar,i*.5),piano(f(n)*(2 if hi and i%2 else 1),B*.5,v*(1.15 if i==0 else .85+.15*rng.random())),.8,-.25+.1*i)
def tune(inst,start,notes,v=.7,oct=1,b='lead',pan=0,g=1):
    t=0; last=None
    for n,d in notes:
        if n!='-':
            fr=f(n)*oct
            if inst is lead: put(b,at(start,t),lead(fr,d*B,v,last if last and rng.random()<.6 else None),g,pan); last=fr
            elif inst is bell: put(b,at(start,t),bell(fr,3.2,v),g,pan)
            else: put(b,at(start,t),inst(fr,d*B,v),g,pan)
        t+=d
VERSE=[('D5',1.5),('E5',.5),('F5',2),('F5',1),('E5',1),('D5',2),('Bb4',1.5),('D5',.5),('G5',2),('F5',1),('E5',3),('D5',1.5),('E5',.5),('A5',2),('G5',1),('F5',1),('D5',2),('G5',1),('F5',1),('E5',1),('D5',1),('C#5',3),('-',1)]
CHO=[('A5',2),('F5',1),('G5',1),('F5',1.5),('D5',2.5),('C5',1),('F5',1),('A5',2),('G5',3),('E5',1),('A5',2),('C6',1),('D6',1),('Bb5',1.5),('A5',.5),('F5',2),('G5',1),('A5',1),('Bb5',1),('G5',1),('A5',3),('-',1)]
CHO2=[('D6',2),('C6',1),('A5',1),('Bb5',1.5),('A5',.5),('F5',2),('A5',1.5),('C6',.5),('A5',2),('G5',2),('E5',1),('G5',1),('D6',2),('E6',1),('F6',1),('D6',1.5),('C6',.5),('Bb5',2),('Bb5',1),('A5',1),('G5',1),('Bb5',1),('A5',4)]
vA=['Dm','Bb','Gm','A','Dm','Bb','Gm','A']; cA=['Dm','Bb','F','C','Dm','Bb','Gm','A']
# ---- intro: cold air, a music box, one low note (bars 0-7)
t=np.arange(L)/SR
for c,(lo,hi,g) in enumerate(((250,900,.05),(300,1100,.05))):
    w=sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),rng.standard_normal(L)); bus['air'][c]+=w*g*(1+.6*np.sin(2*np.pi*t/(7.3+c)+c))*np.clip(t/3,0,1)*np.where(t<at(8),1,np.where(t>at(48),.9,.25))
put('air',at(0),boom(.5))
BOX=[('D6',1),('A5',1),('F5',1),('A5',1),('D6',1),('A5',1),('G5',2),('Bb5',1),('F5',1),('D5',1),('F5',1),('A5',4)]
tune(bell,1,BOX,.55,b='bell',pan=.2); tune(bell,5,BOX[:10],.5,b='bell',pan=-.2); put('bell',at(7.5 and 7,2),bell(f('C#6'),3,.4))
for b,ch in zip(range(2,8),['Dm','Bb','A','Dm','Bb','A']):
    put('strings',at(b),strings(f(R[ch])*2,BAR,.55,1.2,900)); 
    if b>=5: [put('strings',at(b),strings(f(n),BAR,.3,1.3,1200),.8,p) for n,p in zip(V[ch][1:],(-.5,.1,.5))]
# ---- verse: piano and a quiet tune (8-15), then the bowed voice takes it (16-23)
for s in(8,16):
    for i,ch in enumerate(vA):
        arp(s+i,ch,.42 if s==8 else .5)
        for n,p in zip(V[ch][1:],(-.5,0,.5)): put('strings',at(s+i),strings(f(n),BAR,.22 if s==8 else .38,.9,1300 if s==8 else 1800),.8,p)
        put('bass',at(s+i),bass(f(R[ch]),BAR*.96,.35 if s==8 else .6))
        if s==16:
            put('drum',at(s+i),kick(.55)); put('drum',at(s+i,.75),kick(.3)); 
            if i>=4: put('drum',at(s+i,2),kick(.5)); [put('drum',at(s+i,k*.5),hat(.35+.2*(k%2==0)),.8,.3) for k in range(8)]
tune(piano,8,VERSE,.72,b='piano',pan=.1,g=1.15); tune(lead,16,VERSE,.5,oct=.5,g=1.0,pan=-.1); tune(bell,20,[(n,d) for n,d in VERSE[11:]],.25,oct=1,b='bell',pan=.4)
for k in range(16): put('drum',at(23,k*.25),taiko(.15+.6*(k/16)**1.5,74+k*.8),.8,-.4+.05*k)
put('air',at(22),swell(2*BAR,1.0))
# ---- chorus
def chorus(s,mel,big,ch=cA):
    put('air',at(s),crash(.9)); put('air',at(s),boom(.55))
    for i,c in enumerate(ch):
        for n,p in zip(V[c],(-.6,-.2,.25,.6)): put('strings',at(s+i),strings(f(n),BAR,.55,.16,3000),.9,p); put('choir',at(s+i),choir(f(n)*(2 if n[-1] in'23' and big else 1),BAR,.55 if big else .38,.3),.9,-p)
        r=f(R[c]); [put('bass',at(s+i,b),bass(r*(2 if o else 1),B*d,.8)) for b,d,o in((0,1.4,0),(1.5,.45,0),(2,.95,0),(3,.45,1),(3.5,.45,0))]
        for b,v in((0,1),(1.5,.6),(2.5,.75)): put('drum',at(s+i,b),kick(v))
        put('drum',at(s+i,2) if not big else at(s+i,1),snare(.8)); 
        if big: put('drum',at(s+i,3),snare(.95)); put('drum',at(s+i),taiko(.75),.9,-.3); put('drum',at(s+i,2.75),taiko(.45,86),.9,.4)
        [put('drum',at(s+i,k*.5),hat(.7 if k%2 else .45,k==7),.8,.35) for k in range(8)]
        arpn=[f(x)*4 for x in V[c][:3]]; [put('bell',at(s+i,k*.5),bell(min(arpn[k%3],2400),1.1,.13),1,.6*(-1)**k) for k in range(8)]
        if i==7: [put('drum',at(s+i,2+k*.25),taiko(.4+.07*k,80+4*k),.9,-.5+.14*k) for k in range(8)]
    tune(lead,s,mel,.72,g=1.0,pan=-.08); tune(lead,s,mel,.42,oct=.5,g=1,pan=.25)
    if big: tune(choir,s,mel,.42,b='choir',pan=.1)
chorus(24,CHO,False); chorus(32,CHO2,True)
# ---- the quiet middle: alone again (40-43)
for i,c in enumerate(['Bb','C','Dm','Asus']):
    arp(40+i,c,.4,True); [put('strings',at(40+i),strings(f(n),BAR,.25,1.1,1200),.8,p) for n,p in zip(V[c][1:],(-.5,0,.5))]; put('bass',at(40+i),bass(f(R[c]),BAR,.3))
    put('drum',at(40+i),kick(.45)); put('drum',at(40+i,.6),kick(.28))
tune(piano,40,[('D5',1.5),('F5',.5),('D5',2),('E5',1.5),('G5',.5),('E5',2),('F5',1),('A5',3),('D5',2),('E5',2)],.75,b='piano',g=1.15); put('air',at(42,2),swell(1.5*BAR,1.1))
for k in range(8): put('drum',at(43,2+k*.25),taiko(.25+.08*k,76+3*k),.9,.3-.08*k)
# ---- last chorus (44-51), then the music box and the cold (52-55)
chorus(44,CHO2,True); put('air',at(52),crash(.6)); put('air',at(52),boom(.6))
for b,c in zip(range(52,56),['Dm','Bb','Dm','D']):
    [put('strings',at(b),strings(f(n),BAR*(1 if b<55 else 1.3),.3-.04*(b-52),.5 if b==52 else 1.1,1300),.9,p) for n,p in zip(V[c],(-.5,-.1,.2,.5))]
tune(bell,52,[('D6',1),('A5',1),('F5',1),('A5',1),('D6',1),('Bb5',1),('F5',2),('A5',1),('F5',1),('D5',2),('F#5',2),('A5',2)],.5,b='bell',pan=.15); put('piano',at(55),piano(f('D3'),5,.5)); put('piano',at(55),piano(f('A3'),5,.4))
# ---- mix
def ir(d,hi):
    n=int(d*SR); t=np.arange(n)/SR; x=rng.standard_normal((2,n))*np.exp(-t*6.9/d); x=sosfilt(butter(1,hi,fs=SR,output='sos'),x); x=sosfilt(butter(1,180,'high',fs=SR,output='sos'),x); x[:,:int(.018*SR)]=0; return x/np.sqrt((x**2).sum(1,keepdims=True))
hall=ir(3.4,4200); lev={'piano':.66,'strings':.62,'choir':.62,'lead':.60,'bass':.62,'drum':.85,'air':.55,'bell':.85}; wet={'piano':.28,'strings':.35,'choir':.5,'lead':.34,'bass':.03,'drum':.16,'air':.2,'bell':.55}
hp={'strings':110,'choir':160,'lead':180,'piano':60,'bell':250}; dry=np.zeros((2,L)); send=np.zeros((2,L))
for k,x in bus.items():
    if k in hp: x=sosfilt(butter(2,hp[k],'high',fs=SR,output='sos'),x)
    x=x*lev[k]; print(k,'rms chorus %.3f verse %.3f'%tuple(np.sqrt((x[:,int(at(a)*SR):int(at(b)*SR)]**2).mean()) for a,b in((32,40),(8,16)))); dry+=x; send+=x*wet[k]
mix=dry+np.stack([fftconvolve(send[c],hall[c])[:L] for c in(0,1)])*1.0
# gentle glue compression, then a soft ceiling
p=np.sqrt(fftconvolve((mix**2).mean(0),np.ones(int(.12*SR))/(.12*SR),'same').clip(1e-9)); th=.20; g=np.where(p>th,(th/p)**.45,1); mix*=g
mix=mix+.6*sosfilt(butter(1,3200,'high',fs=SR,output='sos'),mix)      # a little air on top
from scipy.ndimage import maximum_filter1d, uniform_filter1d
mix/=np.sqrt((mix[:,int(at(32)*SR):int(at(40)*SR)]**2).mean())/.20      # chorus level
w=int(.006*SR); pk=maximum_filter1d(np.abs(mix).max(0),2*w+1); g=uniform_filter1d(np.minimum(1,.84/np.maximum(pk,1e-9)),w); mix*=g; mix=np.clip(mix,-.9,.9)
print('limiter: %.2f%% of the time, deepest %.1f dB'%((g<.99).mean()*100,20*np.log10(g.min()))); mix[:,-int(4*SR):]*=np.linspace(1,0,int(4*SR))**1.5
from scipy.io import wavfile
wavfile.write('theme.wav',SR,(mix.T*32767).astype(np.int16)); print('secs',L/SR,'peak',np.abs(mix).max())
