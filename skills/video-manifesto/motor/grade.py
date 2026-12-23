# Acha bpm exato, fase da batida e a curva de energia por compasso. python grade.py musica.mp3 bpm_aprox
import sys,subprocess,numpy as np
from scipy.signal import butter,sosfilt
SR=22050;x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32);g=float(sys.argv[2]);H=128
def env(y):
    e=np.log1p(200*np.sqrt(np.convolve(y**2,np.ones(512)/512,'same')[::H]));d=np.diff(e,prepend=e[0]);return np.maximum(d,0)
gr=sosfilt(butter(3,150,'lowpass',fs=SR,output='sos'),x);o=env(gr)+env(x-gr);t=np.arange(len(o))*H/SR
b=max((abs((o*np.exp(-2j*np.pi*q/60*t)).sum()),q) for q in np.arange(g-2,g+2,.01));f=(-np.angle((o*np.exp(-2j*np.pi*b[1]/60*t)).sum())/(2*np.pi)*60/b[1])%(60/b[1])
B=60/b[1];print('bpm %.2f fase %.3f dur %.1f'%(b[1],f,len(x)/SR))
# em que tempo do compasso cai o grave
eg=env(gr);print('peso por tempo (16):',[round(float(np.mean([eg[max(0,int((f+(k+16*j)*B-.05)*SR/H)):int((f+(k+16*j)*B+.05)*SR/H)+1].sum() for j in range(int((len(x)/SR-f)/B/16))])),1) for k in range(16)])
db=lambda y:10*np.log10((y**2).mean()+1e-9)
hi=sosfilt(butter(3,3000,'highpass',fs=SR,output='sos'),x)
for j in range(int((len(x)/SR-f)/B/4)):
    a,z=int((f+4*j*B)*SR),int((f+4*(j+1)*B)*SR);print('c%d %.2fs t%.0f g%.0f a%.0f'%(j,f+4*j*B,db(x[a:z]),db(gr[a:z]),db(hi[a:z])),end=' | ' if j%4<3 else '\n')
