# SOM: música + efeitos. Lê projeto.json (gerado pelo manifesto.mjs) e grava som.wav em volume de rede social.
import json,re,subprocess,sys,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
sys.stdout.reconfigure(encoding='utf8');SR=48000;rg=np.random.default_rng(7)
def ler(p,ss=0,t=None):
    r=subprocess.run(['ffmpeg','-v','error','-ss',str(ss)]+(['-t',str(t)] if t else [])+['-i',p,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(r,np.float32).reshape(-1,2).copy()
T=lambda d:np.arange(int(d*SR))/SR
fil=lambda x,f,k,o=2:sosfilt(butter(o,f,k,fs=SR,output='sos'),x,axis=0)
sin=lambda f,t:np.sin(2*np.pi*f*t)
def sino(f,d=1.4,b=1.0):
    t=T(d);return (sin(f,t)*np.exp(-t*3.2)+.45*b*sin(f*2.76,t)*np.exp(-t*6)+.22*b*sin(f*5.4,t)*np.exp(-t*11)+.3*sin(f*2,t)*np.exp(-t*4.5))*np.minimum(1,t*600)
def desl(f0,f1,d,k):t=T(d);f=f1+(f0-f1)*np.exp(-t*k);return np.sin(2*np.pi*np.cumsum(f)/SR)
serra=lambda f,t:2*((f*t)%1)-1
def ru(d):return rg.standard_normal(int(d*SR))
def vento(d=.7,a=500,b=3500):
    n=ru(d);t=T(d)/d;e=np.sin(np.pi*t**.7)**2;return (fil(n,[a,b],'bandpass')*e*(.4+.6*t))*.9
def fx(n):
    if n=='impacto':t=T(1.8);return desl(170,42,1.8,16)*np.exp(-t*3)*1.0+fil(ru(1.8),900,'lowpass')*np.exp(-t*9)*.9+fil(ru(1.8),4000,'highpass')*np.exp(-t*7)*.16
    if n=='coracao':
        x=np.zeros(int(.7*SR))
        for o,g in((0,1),(.2,.65)):t=T(.3);s=desl(95,44,.3,25)*np.exp(-t*13)*np.minimum(1,t*300)*g;i=int(o*SR);x[i:i+len(s)]+=s
        return x*1.15
    if n=='roda':
        x=np.zeros(int(1.3*SR));o=0;p=.035
        while o<1.15:t=T(.03);s=(sin(1900,t)+.6*sin(3100,t))*np.exp(-t*190);i=int(o*SR);x[i:i+len(s)]+=s*.5;o+=p;p*=1.16
        return x
    if n=='tecla':t=T(.05);return fil(ru(.05),[1200,6500],'bandpass')*np.exp(-t*120)*(.7+.5*rg.random())+.25*sin(240,t)*np.exp(-t*90)
    if n=='clique':t=T(.12);return (sin(1300,t)*np.exp(-t*90)+.7*sin(320,t)*np.exp(-t*50))*.8
    if n=='pop':t=T(.16);return desl(330,760+200*rg.random(),.16,-9 if 0 else 30)*np.exp(-t*30)*.75
    if n=='ding':return sino(1318,1.2)*.5
    if n=='alerta':t=T(.5);return (sin(233,t)+.6*sin(220,t))*np.exp(-t*7)*.6
    if n=='pouso':t=T(.4);return desl(210,75,.4,28)*np.exp(-t*12)*.9+fil(ru(.4),[300,1500],'bandpass')*np.exp(-t*40)*.6
    if n=='vento':return vento()
    if n=='corte':return vento(.35,1500,8000)*1.1
    if n=='fecha':t=T(.6);return desl(420,60,.6,9)*np.exp(-t*4)*.5+vento(.6,200,1800)*.8
    if n=='sobe':t=T(.7)/.7;return vento(.7,700,6000)*t*1.4+np.sin(2*np.pi*np.cumsum(200+700*t**2)/SR)*t**2*.16*(1-t**12)
    if n=='conta':
        x=np.zeros(int(1.1*SR))
        for i in range(14):s=sino(880*2**(i/14),.15,.3)*.22;j=int(i*.055*SR);x[j:j+len(s)]+=s
        return x
    if n=='agua':
        x=vento(.9,300,1500)
        for i in range(12):t=T(.09);f=500+900*rg.random();s=np.sin(2*np.pi*np.cumsum(f*(1+6*t))/SR)*np.sin(np.pi*t/.09)*.22;j=int((.1+.055*i)*SR);x[j:j+len(s)]+=s
        return x
    if n in('brilho','luzes','luzes2'):
        k=26 if n=='brilho' else 14 if n=='luzes' else 30;d=1.0 if n!='luzes2' else 1.8;x=np.zeros(int((d+1)*SR));E=[1047,1175,1319,1568,1760,2093,2349,2637,3136]
        for i in range(k):f=E[rg.integers(9)] if n=='brilho' else E[int(i/k*9)];s=sino(f,.6,.4)*.17*(1-.4*i/k);j=int(i/k*d*SR);x[j:j+len(s)]+=s
        return x
P=json.load(open('projeto.json',encoding='utf8'));MU=P['musica'];q=60/MU['bpm'];D=P['total'];N=int(D*SR);b=lambda n:n*q
mus=np.zeros((N,2));ef=np.zeros((N,2))
def por(b,x,t,g=1.,pan=0.):
    i=int(t*SR);
    if i<0:x=x[-i:];i=0
    n=min(len(x),len(b)-i)
    if n<=0:return
    if b.ndim==2 and x.ndim==1:x=np.stack([x*(1-pan),x*(1+pan)],1)
    b[i:i+n]+=x[:n]*g
def bordas(x,a,b):
    x=x.copy();a=int(a*SR);b=int(b*SR)
    if a:x[:a]*=np.linspace(0,1,a)[:,None]
    if b:x[-b:]*=np.linspace(1,0,b)[:,None]
    return x
rev=ru(2.2)*np.exp(-T(2.2)*3.2);rev=fil(rev,[250,7000],'bandpass');rev/=np.sqrt((rev**2).sum())
def cauda(x,ts,g=.5):                                  # quando a música para, sobra o eco dela em vez de um corte seco
    y=x.copy()
    for t in ts:
        i=int(t*SR);s=x[max(0,i-int(.45*SR)):i]
        w=np.stack([fftconvolve(s[:,k]*np.linspace(0,1,len(s)),rev) for k in(0,1)],1);por(y,w[len(s):]*np.minimum(1,np.arange(len(w)-len(s))/600)[:,None],t,g)
    return y
def batida():
    # batida própria do pacote: composta por código, livre para uso comercial. Segue o arco do vídeo:
    # 0 a 8 só acordes · 8 a 28 bateria · 28 a 36 respiro · 36 a 51 auge · 51 a 52 silêncio · 52 em diante acorde final
    x=np.zeros((N,2));hz=lambda n:440*2**((n-69)/12);AC=[(45,[60,64,67,71]),(50,[60,65,69,76]),(43,[59,65,69,74]),(48,[59,64,67,74])];BX=[33,38,31,36]
    def tecla(n,d,g=1,k=1.5):                                # piano elétrico macio
        t=T(d);f=hz(n)*(1+.0012*np.sin(2*np.pi*4.6*t));w=2*np.pi*np.cumsum(f)/SR;y=np.sin(w+1.1*np.exp(-t*5)*np.sin(w))+.16*np.sin(4*w)*np.exp(-t*14);return y*np.exp(-t*k)*np.minimum(1,t*250)*np.minimum(1,(d-t)*14)*g
    def bumbo():t=T(.42);return desl(125,47,.42,28)*np.exp(-t*8)+fil(ru(.42),2500,'lowpass')*np.exp(-t*90)*.25
    def caixa():t=T(.3);return fil(ru(.3),[900,7500],'bandpass')*np.exp(-t*19)*.75+desl(240,175,.3,30)*np.exp(-t*22)*.5
    def prato(a=0):t=T(.3 if a else .07);return fil(ru(.3 if a else .07),7500,'highpass')*np.exp(-t*(13 if a else 65))*.3
    def grave(n,d):t=T(d);return np.tanh(1.5*np.sin(2*np.pi*hz(n)*t))*np.exp(-t*1.4)*np.minimum(1,t*200)*np.minimum(1,(d-t)*20)*.62
    BL=[(0,2,0),(2,7,1),(7,9,0),(9,13,2)]              # compassos e intensidade
    MEL={0:[(0,76,1.4),(1.67,74,.5),(2.5,71,1.2)],1:[(.67,72,.6),(1.5,74,.6),(2,76,1.6)],2:[(0,77,1),(1.67,74,.6),(2.5,72,1.2)],3:[(.67,71,.6),(1.5,72,.6),(2,74,1.8)]}
    for ini,fim,nv in BL:
        for c in range(ini,fim):
            r,ac=AC[c%4];o=c*4
            for tb,du in((0,1.5),(1.67,.9),(2.5,1.4)):
                for i,n in enumerate(ac):por(x,tecla(n,du*q+.25,.17),b(o+tb)+i*.007,1,(-1)**i*.3)
            if nv!=1 or c%2:
                for tb,n,du in MEL[c%4]:por(x,tecla(n+(12 if nv==2 else 0),du*q+.3,.2),b(o+tb),1,.18)
            if nv==0:por(x,grave(BX[c%4],3.6*q),b(o),.55);continue
            for tb,du in((0,1.4),(1.67,.7),(2.67,1)):por(x,grave(BX[c%4],du*q),b(o+tb),1)
            for tb in((0,1.67,2.67) if nv==1 else(0,.67,1.67,2.67)):por(x,bumbo(),b(o+tb),1)
            for tb in(1,3):por(x,caixa(),b(o+tb)+.012,.85)
            for tb in range(4):por(x,prato(),b(o+tb),.8,.2);por(x,prato(nv==2 and tb==3),b(o+tb+.63),.55,-.2)
            if nv==2:por(x,caixa(),b(o+3.67),.3,.3)
    z=np.zeros_like(x);t=b(52)
    for i,n in enumerate((33,45,52,60,64,67,71,76,83)):por(z,tecla(n,D-t,.24,.42),t+i*.02,1,(-1)**i*.35)
    por(z,bumbo(),t,1.2)
    for i,n in enumerate((76,79,83,88)):por(z,tecla(n,2.5,.15),b(54)+i*q*.67,1,(-1)**i*.4)
    corte=int(b(51)*SR);x[corte:]=0;x+=z
    chiado=fil(rg.standard_normal((N,2)),[500,6000],'bandpass')*.006;x+=chiado
    x+=.13*np.stack([fftconvolve(x[:,k],rev)[:N] for k in(0,1)],1);return bordas(x,.02,1.2)
if MU.get('arquivo'):
    L=lambda k:MU['fase']+4*k*q;X=.008;tr=MU['trechos'];paradas=[]
    for i,(ini,fim,comp,g) in enumerate(tr):
        ti=b(ini);tf=D if fim is None else b(fim);junto=lambda u:any(abs(u-o[0])<1e-6 for o in tr)
        fecha=.9 if fim is None else X if junto(fim) else .03;ant=min(X,L(comp),ti)
        y=ler(MU['arquivo'],L(comp)-ant,tf-ti+ant+X)
        if len(y)<(tf-ti)*SR*.98:sys.exit(f'a música acaba antes do trecho {i+1} (compasso {comp}). Escolha outro compasso em roteiro.js')
        por(mus,bordas(y,ant,fecha),ti-ant,g)
        if fim is not None and not junto(fim):paradas.append(tf)
    mus=cauda(mus,paradas,.55)
else:mus=batida()
for i,(t,n,g) in enumerate(P['sons']):por(ef,fx(n),t,g*.55,.25*(-1)**i if n in('pop','ding','tecla') else 0)
ef+=.22*np.stack([fftconvolve(ef[:,i],rev)[:N] for i in(0,1)],1)
rms=np.sqrt((mus[np.abs(mus).max(1)>1e-3]**2).mean());mix=mus*.17/rms+ef*.30
mix=np.tanh(mix*1.1)/1.1;E=['-f','f32le','-ar',str(SR),'-ac','2','-i','-']
def mede(x):m=subprocess.run(['ffmpeg','-hide_banner',*E,'-af','ebur128','-f','null','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stderr.decode(errors='ignore');return float(re.findall(r'I:\s+(-?[\d.]+)',m)[-1])
v=mede(mix)                                            # volume fixo: o ajuste automático achataria os respiros
subprocess.run(['ffmpeg','-v','error','-y',*E,'-af',f'volume={-14.3-v}dB,alimiter=limit=.82:level=0:attack=3:release=80','-c:a','pcm_s16le','som.wav'],input=mix.astype(np.float32).tobytes(),check=True)
print(f'✓ som.wav pronto ({D:.1f} s, '+(MU.get('arquivo') or 'batida própria')+f", {mede(ler('som.wav')):.1f} LUFS)")
