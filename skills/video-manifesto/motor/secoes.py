# Mapa da música: por compasso, o que toca e com qual outro compasso se parece. python secoes.py musica bpm fase
import sys,subprocess,numpy as np
from scipy.signal import butter,sosfilt
SR=22050;x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32);b=60/float(sys.argv[2]);f=float(sys.argv[3]);n=int((len(x)/SR-f)/b/4)
N=2048;S=np.abs(np.fft.rfft(np.lib.stride_tricks.sliding_window_view(x,N)[::512]*np.hanning(N)))**2;fr=np.fft.rfftfreq(N,1/SR);t=(np.arange(len(S))*512+N/2)/SR
C=np.zeros((len(S),12))
for k in range(12):
    sel=(fr>180)&(fr<2500)&(np.round(12*np.log2(np.maximum(fr,1)/440)).astype(int)%12==k);C[:,k]=S[:,sel].sum(1)
B=[(20,120),(120,400),(400,2000),(2000,5000),(5000,11000)];V=[];E=[]
for j in range(n):
    w=(t>=f+4*j*b)&(t<f+4*(j+1)*b);v=[]
    for q in range(8):
        z=(t>=f+(4*j+q/2)*b)&(t<f+(4*j+q/2+.5)*b);c=C[z].mean(0);v+=list(c/np.linalg.norm(c))
    V.append(v);E.append([10*np.log10(S[w][:,(fr>=l)&(fr<h)].sum(1).mean()+1e-9) for l,h in B])
V=np.array(V);E=np.array(E);E-=E.max(0)
Z=V@V.T/8
for j in range(n):
    o=[i for i in range(n) if i!=j];m=sorted(o,key=lambda i:-Z[j,i])[:3];print('c%d %.2fs'%(j,f+4*j*b),'grave %.0f corpo %.0f medio %.0f ataque %.0f brilho %.0f'%tuple(E[j]),'| igual a',' '.join('c%d(%.2f)'%(i,Z[j,i]) for i in m))
