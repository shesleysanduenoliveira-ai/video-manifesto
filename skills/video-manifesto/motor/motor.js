// MOTOR: fundos de luz (WebGL), texto palavra a palavra, personagem em vetor, objetos e faíscas. As cores vêm de roteiro.js; aqui não há marca nenhuma.
let W=1920,H=1080,T=0;const cv=document.createElement('canvas'),c=cv.getContext('2d',{willReadFrequently:true});
const gc=document.createElement('canvas'),g=gc.getContext('webgl2',{preserveDrawingBuffer:true,antialias:false});
const hx=h=>{h=h.replace('#','');return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16)/255)},hex=v=>'#'+v.map(x=>Math.round(Math.min(1,Math.max(0,x))*255).toString(16).padStart(2,'0')).join(''),mx=(a,b,x)=>{a=hx(a);b=hx(b);return hex(a.map((v,i)=>v+(b[i]-v)*x))},rgba=(h,a)=>`rgba(${hx(h).map(v=>Math.round(v*255)).join(',')},${a})`;
// paleta: 5 cores da marca + tons calculados a partir delas
const CO=ROTEIRO.cores,PRETO=CO.escuro,CREME=CO.claro,COR=CO.base,LUZ=CO.luz,BRILHO=CO.brilho,FUNDA=mx(COR,PRETO,.22),SOMBRA=mx(PRETO,COR,.38),MEIO=mx(COR,LUZ,.55),APAGADO='#98a19d';
const cl=x=>x<0?0:x>1?1:x,S=(a,b)=>cl((T-a)/(b-a)),out=x=>1-Math.pow(1-cl(x),3),io=x=>{x=cl(x);return x*x*(3-2*x)},inn=x=>cl(x)**3,lp=(a,b,x)=>a+(b-a)*x;
const mola=x=>x<=0?0:x>=1.6?1:1-Math.exp(-6*x)*Math.cos(11*x);
const E=(a,d)=>out((T-a)/d),en=(a,b)=>T>=a&&T<b;
const hash=n=>{const s=Math.sin(n*127.1+3.7)*43758.5453;return s-Math.floor(s)};
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const VS=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0,1);}`,FS=`#version 300 es
precision highp float;uniform vec2 R;uniform float T;uniform vec4 A,B;uniform int M;uniform sampler2D X;out vec4 o;
uniform vec3 K,D,G,L,Y,W;
float h(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23)))*43758.55);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 ra(float f){vec3 c=mix(K,D,smoothstep(0.,.25,f));c=mix(c,G,smoothstep(.2,.5,f));c=mix(c,L,smoothstep(.48,.78,f));return mix(c,Y,smoothstep(.75,1.05,f));}
float raios(vec2 d,float k){float a=atan(d.y,d.x);vec2 u=d/max(length(d),.001);return pow(.5+.5*sin(a*k+n(u*3.2+T*.22+9.)*6.+T*.25),2.)*.6+pow(n(u*8.5-T*.3+20.),2.)*.7;}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y),q=(p-R*.5)/min(R.x,R.y);vec3 c=K;
if(M==0){vec2 v=q*1.05+A.xy;for(int i=1;i<5;i++){float k=float(i);v+=.62/k*sin(k*v.yx*1.5+T*.45+vec2(k*1.3,k*2.4)+A.z);}float f=.5+.5*sin(v.x*1.5+v.y*1.2);float d=smoothstep(.0,.9,.5+.5*sin(v.x*2.1-v.y*.8+1.));f=pow(f,1.25);c=ra(.13+.40*f+.17*d+B.x);}
else if(M==1){float r=length((p-A.xy)*vec2(1.,.92))/min(R.x,R.y);float an=atan(p.y-A.y,p.x-A.x);r*=1.+.05*sin(an*3.+T*1.4)+.03*sin(an*5.-T);float gl=exp(-pow(r/max(A.z,.001),2.));float an2=exp(-pow((r-B.x)/(.018+.10*B.x),2.))*B.y;float so=exp(-pow(r/max(A.z*2.2,.001),2.));
 vec3 cr=mix(W,mix(W,L,.4),clamp(so*.95+an2*.5,0.,1.));cr=mix(cr,L,clamp(gl*.95+an2*.75,0.,1.));cr=mix(cr,G,pow(gl,2.2)*.8);
 vec3 es=K+ra(clamp(so*.36+gl*.62,0.,1.05))*clamp(so*1.2,0.,1.)-K*so+G*an2*.75;c=mix(cr,es,B.z);c*=B.w>0.?B.w:1.;}
else if(M==3){float s=R.x/26.;float i=floor(p.x/s),x=fract(p.x/s);vec2 z=vec2((i+.5+(x-.5)*.35+.35*sin(i*2.3))*s,p.y+30.*sin(i*1.7));vec2 d=z-A.xy;float f=raios(d,9.);f=f*.75+.12;f*=mix(1.,.55,length(d)/R.x);f+=.12*(x-.5);float an2=exp(-pow((length(p-A.xy)/R.y-B.x)/.09,2.))*B.y;c=ra(f+.12+an2*.35);}
else if(M==4){vec2 d=p-A.xy;float f=raios(d,11.);float l=length(d)/R.x;c=mix(L,mix(D,G,.4),smoothstep(.0,.85,l+.25*(1.-p.y/R.y)-.1));c+=Y*f*.34*exp(-l*2.)*A.z;c+=Y*exp(-l*l*55.)*.5*A.z;
 float bo=smoothstep(.30,.62,abs(q.x)/(R.x/R.y)+max(0.,q.y)*.62+B.x);float cb=fb(vec2(p.x/R.y*2.4+T*.05,p.y/R.y*3.2)+3.);float m=smoothstep(.60-bo*.42,.86-bo*.42,cb+bo*.12-.12*(1.-bo));float so=fb(vec2(p.x/R.y*2.4+T*.05,p.y/R.y*3.2-.16)+3.);vec3 nu=mix(mix(W,vec3(1.),.6),L,smoothstep(.35,.85,so));c=mix(c,nu,m*.92);c=mix(c,ra(.36),B.y);}
else if(M==5){float w=0.,gw=0.;for(int i=0;i<9;i++){float k=float(i)-4.;float y=A.y-A.z*exp(-pow((p.x-A.x)/A.w,2.))+26.*sin(p.x*.0042+T*1.7)+k*9.*sin(p.x*.0031+k*.35+T*.9)+k*1.5;float d=abs(p.y-y);w+=exp(-d*d/5.)*(.55+.45*sin(k*2.+p.x*.002));gw+=exp(-d/46.);}
 float sl=exp(-length(p-B.xy)/230.);float an2=exp(-pow((length(p-B.xy)/R.y-B.z)/.035,2.))*B.w;c=K+ra(clamp(gw*.05+sl*.55+an2*.3,0.,.75))*clamp(gw*.09+sl*.9+an2*.5,0.,1.)*.75+mix(L,Y,.7)*w*.85;}
else if(M==6){vec2 d=p-A.xy;float a=atan(d.y,d.x)-A.z,l=length(d)/R.x;a=atan(sin(a),cos(a));float b=exp(-pow(a/A.w,2.))*smoothstep(0.,.02,l);float st=.75+.25*n(vec2(a*60.,l*3.-T));float gl=exp(-l*l*160.);c=K+ra(b*st*(.95-.35*l))*b*1.05*B.x+G*gl*.5;float an2=exp(-pow((l*R.x/R.y-B.y)/.05,2.))*B.z;c+=G*an2*.35;}
else if(M==7){vec2 ce=vec2(R.x*.5,A.x+R.x*A.y);float r=length(p-ce)-R.x*A.y;vec2 d=p-vec2(R.x*.5,A.x+30.);float f=raios(d,13.);float l=length(d)/R.x;float al=exp(-max(r,0.)/70.);c=K+ra(clamp(f*.75*exp(-l*1.9)*A.z+al*.75,0.,1.))*clamp(exp(-l*1.7)*A.z*f*1.3+al,0.,1.);float an2=exp(-pow((length(p-vec2(R.x*.5,A.w))/R.y-B.x)/.045,2.))*B.y;c+=L*an2*.6;c=mix(c,K+L*exp(r/16.)*.9,smoothstep(1.5,-1.5,r));}
else if(M==9){float s=R.x/22.;float i=floor(p.x/s),x=fract(p.x/s);float e=length((vec2((i+.5)*s,p.y)-A.xy)/vec2(R.x*.55,R.y*.95));float f=.40+.10*sin(i*1.3+T)+.42*smoothstep(.55,1.15,e+.1*sin(i*2.1+T*1.3))+.10*(x-.5);float an2=exp(-pow((length(p-A.xy)/R.y-B.x)/.07,2.))*B.y;c=ra(f+an2*.3);}
else if(M==10){float wl=A.x;bool ag=p.y>wl;vec2 z=p;if(ag){float k=(p.y-wl);z.y=2.*wl-p.y;z.x+=sin(k*.16-T*2.2)*(2.+k*.025)+(n(vec2(p.x*.01,k*.06-T))-.5)*k*.09;}
 vec2 lz=A.yz;float s=0.,w=1.;float j=h(p)*.9;for(int i=0;i<44;i++){vec2 u=mix(z,lz,(float(i)+j)/44.*.88);s+=textureLod(X,u/R,2.).a*w;w*=.975;}s/=20.;
 float gl=0.;for(int i=2;i<8;i++)gl+=textureLod(X,z/R,float(i)).a;gl/=6.;float tx=textureLod(X,z/R,0.).a;float in_=A.w;
 float dst=length((z-lz)/R.x);vec3 b=ra(clamp(s*.95*in_*(1.15-dst),0.,.95))*clamp(s*1.9*in_*(1.2-dst),0.,1.);b+=L*gl*.75*in_+Y*pow(gl,2.)*.6*in_;b+=K*.6;
 vec3 lt=mix(mix(G,L,.4),mix(Y,vec3(1.),.75),clamp(in_*1.1,0.,1.))*clamp(.12+in_,0.,1.6);b=mix(b,lt,tx);if(ag){b*=vec3(.34)*(1.-(p.y-wl)/R.y*1.0);}float li=exp(-abs(p.y-wl)/1.2)*B.z*step(abs(p.x-R.x*.5),B.w);b+=Y*li;c=b;}
c+=(h(p+fract(T)*91.)-.5)*.012;o=vec4(c,1.);}`;
let U={},tex;
function iniciar(w,hh){W=w;H=hh;for(const k of [cv,gc]){k.width=w;k.height=hh}document.body.style.margin=0;document.body.appendChild(cv);
 const P=g.createProgram();for(const [t,s] of [[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,FS]]){const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));g.attachShader(P,o)}
 g.linkProgram(P);g.useProgram(P);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(P,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
 for(const k of ['R','T','A','B','M','X'])U[k]=g.getUniformLocation(P,k);for(const [k,v] of Object.entries({K:mx(PRETO,'#000000',.15),D:SOMBRA,G:COR,L:MEIO,Y:mx(LUZ,BRILHO,.5),W:CREME}))g.uniform3fv(g.getUniformLocation(P,k),hx(v));tex=g.createTexture();g.bindTexture(g.TEXTURE_2D,tex);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));g.viewport(0,0,w,hh)}
let ult='';function textura(chave,k){if(chave===ult)return;ult=chave;g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,k);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE)}
// fundo(modo, A, B): 0 líquido · 1 onda de luz (creme ou escuro) · 3 vidro canelado · 4 céu · 5 fios de luz · 6 farol · 7 horizonte · 9 cortina · 10 palco na água
function fundo(m,A=[0,0,0,0],B=[0,0,0,0]){g.uniform2f(U.R,W,H);g.uniform1f(U.T,T);g.uniform4fv(U.A,A);g.uniform4fv(U.B,B);g.uniform1i(U.M,m);g.drawArrays(g.TRIANGLES,0,3);c.drawImage(gc,0,0)}
function chapado(k){c.fillStyle=k;c.fillRect(0,0,W,H)}
const fnt=(sz,w,f='Inter')=>`${w} ${sz}px ${f}`;
// texto palavra por palavra: entra subindo do desfoque; *palavra* = cor de destaque
function txt(s,x,y,o={}){const {sz=60,w=500,k='#fff',ak=LUZ,t0=-9,st=.09,t1=99,al='c',ls=-.035,d=.32,tempos,f}=o;c.save();c.font=fnt(sz,w,f);c.letterSpacing=ls*sz+'px';c.textBaseline='middle';
 let dq=false;const ps=s.split(' ').map(q=>{if(q.startsWith('*'))dq=true;const r=[q.replace(/\*/g,''),dq?ak:k];if(q.endsWith('*'))dq=false;return r}),es=c.measureText(' ').width,la=ps.map(q=>c.measureText(q[0]).width),tot=la.reduce((a,b)=>a+b,0)+es*(ps.length-1);let px=al==='c'?x-tot/2:al==='r'?x-tot:x;const bA=c.globalAlpha,sai=inn((T-t1)/.22);
 if(sai<1)ps.forEach((q,i)=>{const e=out((T-(tempos?tempos[i]:t0+i*st))/d);if(e>0){c.globalAlpha=bA*e*(1-sai);const bl=(1-e)*sz*.22+sai*sz*.2;c.filter=bl>.4?`blur(${bl}px)`:'none';c.fillStyle=q[1];c.fillText(q[0],px,y+(1-e)*sz*.38-sai*sz*.4)}px+=la[i]+es});c.restore();return tot}
const rr=(x,y,w,h,r)=>{c.beginPath();c.roundRect(x,y,w,h,r)};
function pilula(s,x,y,o={}){const {sz=30,e=1,rot=0,bg='#fff',k=PRETO,ak=FUNDA,px=30,py=20}=o;if(e<=0)return;c.save();c.translate(x,y);c.rotate(rot);c.scale(.7+.3*e,.7+.3*e);c.globalAlpha*=cl(e*1.4);c.font=fnt(sz,500);c.letterSpacing=-.02*sz+'px';const w=c.measureText(s.replace(/\*/g,'')).width+px*2,h=sz+py*2;if(e<.9)c.filter=`blur(${(1-e)*9}px)`;c.shadowColor='#0003';c.shadowBlur=22;c.shadowOffsetY=8;c.fillStyle=bg;rr(-w/2,-h/2,w,h,h/2);c.fill();c.shadowColor='transparent';txt(s,0,2,{sz,k,ak,ls:-.02,w:500});c.restore();return w}
// PERSONAGEM. x,y = centro; s = largura do corpo. olha:[-1..1,-1..1], pisca 0..1, giro -1..1 (perfil), am = achata, modo: 'n' | 'claro', dentro = texto no corpo
// Troque o desenho aqui, ou use roteiro.personagem.imagem (PNG com fundo transparente). O corpo ocupa 624 x 522 unidades, com o centro em 0,0.
const OLHOS=new Path2D;for(const x of [-104,104])OLHOS.roundRect(x-41,-78,82,148,41);
function personagem(x,y,s,o={}){const {olha=[0,0],pisca=0,giro=0,am=0,rot=0,modo='n',al=1,dentro,brilho=0,cor}=o,q=s/638,claro=modo==='claro',png=im.personagem;c.save();c.globalAlpha*=al;c.translate(x,y+am*s*.42);c.rotate(rot);const cs=Math.cos(giro*Math.PI),gx=Math.max(.06,Math.abs(cs));c.scale(q*(1+am*.8)*gx,q*(1-am));if(brilho){c.shadowColor=LUZ;c.shadowBlur=brilho*s*.25}
 if(png){const e=Math.min(640/png.width,540/png.height);c.drawImage(png,-png.width*e/2,-png.height*e/2,png.width*e,png.height*e);c.restore();return}
 const gr=c.createLinearGradient(-320,-270,320,270);[[0,cor||BRILHO],[.4,cor||LUZ],[1,cor||COR]].forEach(a=>gr.addColorStop(...a));
 c.strokeStyle=gr;c.lineWidth=24;c.lineCap='round';c.beginPath();c.moveTo(0,-262);c.quadraticCurveTo(6,-310,44+olha[0]*14,-338);c.stroke();c.fillStyle=cor||LUZ;c.beginPath();c.arc(54+olha[0]*16,-352,31,0,7);c.fill();
 c.fillStyle=claro?mx(CREME,'#ffffff',.6):PRETO;rr(-306,-256,612,512,196);c.fill();c.shadowColor='transparent';c.shadowBlur=0;c.lineWidth=26;c.stroke();
 if(cs>0){c.save();rr(-292,-242,584,484,184);c.clip();c.save();c.translate(olha[0]*72,(dentro?-34:0)+olha[1]*66);c.scale(1,Math.max(.07,1-pisca));c.fillStyle=claro?PRETO:gr;c.fill(OLHOS);c.restore();c.restore();if(dentro)dentro(1/q)}c.restore()}
const im={};const carregar=l=>Promise.all(l.map(n=>new Promise((r,j)=>{const i=new Image;i.onload=()=>{im[n]=i;r()};i.onerror=()=>j(Error('imagem '+n));i.src='img/'+n})));
const carregarPersonagem=async()=>{const n=ROTEIRO.personagem&&ROTEIRO.personagem.imagem;if(n){await carregar([n]);im.personagem=im[n]}};
// EQUIPE: versões menores do personagem, uma cor por ajudante
function ajudante(i,x,y,s,o={}){const k=[LUZ,COR,MEIO,FUNDA][i%4];personagem(x,y,s*.72,{...o,cor:k,olha:[Math.sin(T*1.7+i)*.4,0]})}
function foto(n,x,y,r,o={}){const {fx=.5,fy=.5,al=1,zoom=1}=o,i=im[n],m=Math.min(i.width,i.height)/zoom;c.save();c.globalAlpha*=al;c.beginPath();c.arc(x,y,r,0,7);c.clip();c.drawImage(i,(i.width-m)*fx,(i.height-m)*fy,m,m,x-r,y-r,2*r,2*r);c.restore()}
function faisca(x,y,t,n,v,k=['#fff',BRILHO,LUZ],gr=420){if(t<0||t>2.2)return;c.save();c.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const a=hash(i)*6.283,u=v*(.25+hash(i+50)*.9)*(1-Math.exp(-t*2.6))/2.6*2,px=x+Math.cos(a)*u,py=y+Math.sin(a)*u*.8+gr*t*t*.35*hash(i+9),l=cl(1-t/(.7+1.4*hash(i+77)));if(!l)continue;c.globalAlpha=l;c.fillStyle=k[i%k.length];c.beginPath();c.arc(px,py,1.5+4*hash(i+31)*l,0,7);c.fill()}c.restore()}
// pulo entre pontos [[t,x,y],...]: arco, giro e achatada na chegada
function pulos(P,alt=150){let i=0;while(i<P.length-1&&T>=P[i+1][0])i++;const a=P[i],b=P[i+1],q=T-a[0];const am=q<.26&&i>0?.24*Math.sin(q/.26*Math.PI)*(1-q/.26*.4):0;if(!b||T<b[0]-(b[3]||.42))return{x:a[1],y:a[2],am,rot:0,p:0};const D=b[3]||.42,p=cl((T-b[0]+D)/D);return{x:lp(a[1],b[1],io(p)*.4+p*.6),y:lp(a[2],b[2],p)-alt*4*p*(1-p)*(b[5]||1),am:-.12*Math.sin(p*Math.PI),rot:(b[4]||0)*io(p)*6.283,p}}
const pisca=(...l)=>Math.max(0,...l.map(a=>{const p=(T-a)/.16;return p>0&&p<1?Math.sin(p*Math.PI):0}));
const reais=v=>'R$ '+Math.round(v).toLocaleString('pt-BR');
// MAPA=[[tempo no vídeo, tempo na cena],...]: encaixa os cortes da cena na batida da música sem reescrever a cena
const mapa=(t,de=0)=>{const M=window.MAPA;if(!M)return t;let i=0;while(i<M.length-2&&t>=M[i+1][de])i++;const a=M[i],b=M[i+1];return a[1-de]+(t-a[de])/(b[de]-a[de])*(b[1-de]-a[1-de])};
function obj(n,x,y,s,o={}){const {rot=0,al=1,sx=1}=o;if(s<=0)return;c.save();c.globalAlpha*=al;c.translate(x,y);c.rotate(rot);c.scale(sx,1);c.imageSmoothingQuality='high';c.shadowColor='#00000038';c.shadowBlur=s*.12;c.shadowOffsetY=s*.09;c.drawImage(im['obj/'+n+'_3d.png'],-s/2,-s/2,s,s);c.restore()}
window.FALTA=[];window.quadro=t=>{T=mapa(t);c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.filter='none';c.globalCompositeOperation='source-over';render(t);return cv.toDataURL('image/jpeg',.94)};
