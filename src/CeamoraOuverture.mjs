/* ═════════ Ceamora, l'ouverture de l'application ═════════
   Sur le bureau, les deux C du logo tournent en 3D et s'emboîtent dans l'icône, la mer monte, le nom sort,
   l'icône s'agrandit et devient la fenêtre, puis la mer balaie l'écran et découvre le site.
   Mêmes formes, mêmes vagues et même couleur que ceamora-logo.js et ceamora-intro.js.
   MODE D'EMPLOI
     const o = CeamoraOuverture({
       conteneur: document.body,
       cadre: { x, y, l, h, rayon: 8 },     où se trouve la vraie fenêtre, en pixels du conteneur
       accent: '#ff6a4d',                   la dernière couleur de film (localStorage « ceamora-film »)
       rapide: false,                       true : la même en plus court, pour les lancements suivants
       pret: promesse,                      la page est prête, 12 s au plus. Peut donner { cible, accent }
       cible: { x, y, l, h, mot: true },    le logo du menu, en pixels du conteneur ; mot: false s'il n'y a que le C
       surPage() {},                        le cadre est plein et opaque : montrer la vraie fenêtre dessous
       surFin() {}                          fermer la fenêtre d'ouverture
     });
     o.progres(0.4)   le vrai chargement, la mer monte avec     o.sauter()     o.detruire()                    */
export function CeamoraOuverture(O={}){
const C='M126 26H219.5Q228 26 223.7 33.3L201.3 71.4Q197 78.7 188.5 78.7H140A49.3 49.3 0 0 0 140 177.3H219.5Q228 177.3 223.7 184.6L201.3 222.7Q197 230 188.5 230H126A102 102 0 0 1 126 26Z',MOT='M373.5 229.6Q353.4 229.6 337.7 221Q322.1 212.4 313 197.4Q303.9 182.3 303.9 163Q303.9 143.9 312.7 129Q321.6 114 337 105.2Q352.3 96.3 371.1 96.3Q389.6 96.3 403.8 104.6Q417.9 113 426 127.4Q434.1 141.8 434.1 160.1Q434.1 163.5 433.7 167.1Q433.3 170.6 432.2 175.1L324.8 175.4V149.5L416.1 149.2L402 160.1Q401.5 148.7 397.9 141Q394.4 133.3 387.6 129.2Q380.9 125.1 371.1 125.1Q360.8 125.1 353.1 129.8Q345.4 134.4 341.3 142.7Q337.2 151.1 337.2 162.4Q337.2 174.1 341.6 182.7Q345.9 191.3 354.1 195.9Q362.4 200.5 373.2 200.5Q383 200.5 390.9 197.2Q398.9 193.9 404.7 187.3L425.1 207.7Q415.8 218.5 402.4 224.1Q389.1 229.6 373.5 229.6ZM503.9 229.6Q486.5 229.6 472.4 220.9Q458.4 212.2 450.5 197.1Q442.5 182 442.5 163.2Q442.5 144.2 450.5 129.1Q458.4 114 472.4 105.3Q486.5 96.6 503.9 96.6Q517.7 96.6 528.5 102.1Q539.4 107.7 545.9 117.6Q552.3 127.5 552.9 140V186Q552.3 198.7 545.9 208.5Q539.4 218.3 528.5 224Q517.7 229.6 503.9 229.6ZM510.3 197.6Q524.8 197.6 533.8 188Q542.8 178.3 542.8 163Q542.8 152.9 538.7 145.1Q534.6 137.3 527.3 132.9Q520.1 128.6 510.3 128.6Q500.8 128.6 493.5 132.9Q486.2 137.3 482.1 145.1Q478 152.9 478 163Q478 173.3 482.1 181.1Q486.2 188.9 493.5 193.3Q500.8 197.6 510.3 197.6ZM541 227V192.6L546.5 161.4L541 130.7V99.2H575.4V227ZM601.1 227V99.2H635.7V227ZM684.4 227V151.6Q684.4 140.5 677.4 134.3Q670.4 128 660.1 128Q653.2 128 647.6 130.8Q642.1 133.6 638.9 138.9Q635.7 144.2 635.7 151.6L622.2 145Q622.2 130.2 628.7 119.3Q635.2 108.5 646.3 102.5Q657.4 96.6 671.4 96.6Q684.7 96.6 695.5 102.5Q706.4 108.5 712.7 119.2Q719.1 129.9 719.1 145V227ZM767.7 227V151.6Q767.7 140.5 760.7 134.3Q753.7 128 743.4 128Q736.8 128 731.1 130.8Q725.4 133.6 722.2 138.9Q719.1 144.2 719.1 151.6L699.2 146.8Q700.3 131.5 707.4 120.2Q714.6 109 726.2 102.8Q737.8 96.6 752.1 96.6Q766.4 96.6 777.8 102.5Q789.2 108.5 795.8 119.6Q802.4 130.7 802.4 146V227ZM885.5 229.6Q866.2 229.6 850.7 220.8Q835.2 211.9 826.1 196.7Q817 181.5 817 162.7Q817 143.9 826 129Q835 114 850.6 105.2Q866.2 96.3 885.2 96.3Q904.8 96.3 920.3 105.2Q935.8 114 944.8 129Q953.8 143.9 953.8 162.7Q953.8 181.5 944.8 196.7Q935.8 211.9 920.3 220.8Q904.8 229.6 885.5 229.6ZM885.2 197.4Q895 197.4 902.6 193Q910.1 188.6 914.2 180.8Q918.3 173 918.3 163Q918.3 152.9 914.1 145.2Q909.8 137.6 902.4 133.2Q895 128.8 885.2 128.8Q875.7 128.8 868.3 133.2Q860.9 137.6 856.7 145.2Q852.4 152.9 852.4 163Q852.4 173 856.7 180.8Q860.9 188.6 868.3 193Q875.7 197.4 885.2 197.4ZM971 227V99.2H1005.7V227ZM1005.7 156.4 992.2 147.4Q994.5 123.8 1005.9 110.2Q1017.3 96.6 1038.7 96.6Q1048 96.6 1055.4 99.6Q1062.8 102.6 1068.9 109.5L1047.2 134.4Q1044.3 131.2 1040.2 129.6Q1036.1 128 1030.8 128Q1019.7 128 1012.7 135.1Q1005.7 142.1 1005.7 156.4ZM1134.3 229.6Q1116.8 229.6 1102.8 220.9Q1088.8 212.2 1080.8 197.1Q1072.9 182 1072.9 163.2Q1072.9 144.2 1080.8 129.1Q1088.8 114 1102.8 105.3Q1116.8 96.6 1134.3 96.6Q1148 96.6 1158.9 102.1Q1169.7 107.7 1176.2 117.6Q1182.7 127.5 1183.2 140V186Q1182.7 198.7 1176.2 208.5Q1169.7 218.3 1158.9 224Q1148 229.6 1134.3 229.6ZM1140.6 197.6Q1155.2 197.6 1164.2 188Q1173.2 178.3 1173.2 163Q1173.2 152.9 1169.1 145.1Q1165 137.3 1157.7 132.9Q1150.4 128.6 1140.6 128.6Q1131.1 128.6 1123.8 132.9Q1116.5 137.3 1112.4 145.1Q1108.3 152.9 1108.3 163Q1108.3 173.3 1112.4 181.1Q1116.5 188.9 1123.8 193.3Q1131.1 197.6 1140.6 197.6ZM1171.3 227V192.6L1176.9 161.4L1171.3 130.7V99.2H1205.7V227Z',PT='M1259.2 229.6Q1249.7 229.6 1243.6 223.3Q1237.5 216.9 1237.5 207.7Q1237.5 198.4 1243.6 192.1Q1249.7 185.7 1259.2 185.7Q1268.5 185.7 1274.6 192.1Q1280.6 198.4 1280.6 207.7Q1280.6 216.9 1274.6 223.3Q1268.5 229.6 1259.2 229.6Z';
const box=O.conteneur||document.body,cv=document.createElement('canvas'),calme=O.calme??matchMedia('(prefers-reduced-motion:reduce)').matches;
cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;z-index:2147483000';cv.setAttribute('aria-hidden','true');box.append(cv);
const gl=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'high-performance'});
let mort=0,raf=0,t0=0,W=0,H=0,D=1,pret=0,tS=1e9,page=0,fini=0,P=0,Pv=0,cible=O.cible,resoudre;const fin=new Promise(r=>resoudre=r);
const termine=()=>{if(fini)return;fini=1;if(!page){page=1;O.surPage?.()}cancelAnimationFrame(raf);cv.remove();gl?.getExtension('WEBGL_lose_context')?.loseContext();O.surFin?.();resoudre()};
const horloge=O.horloge||(()=>performance.now()/1000),vit=O.rapide?1.45:1,maintenant=()=>(horloge()-t0)*vit;
const api={fini:fin,progres(p){P=Math.max(P,Math.min(1,p||0))},sauter(){pret=1;tS=Math.min(tS,maintenant())},detruire(){mort=1;termine()}};
let acc=[1,.416,.302],but=acc;const lis=c=>{const m=/^#?([0-9a-f]{6})$/i.exec(String(c||'').trim());return m?[0,2,4].map(i=>parseInt(m[1].substr(i,2),16)/255):null};but=lis(O.accent)||acc;acc=[...but];
Promise.race([O.pret||Promise.resolve(),new Promise(r=>setTimeout(r,12000))]).catch(()=>{}).then(r=>{if(r?.cible)cible=r.cible;if(lis(r?.accent))but=lis(r.accent);P=1;pret=1});
if(!gl||calme){/* sans carte graphique ou sans animations : on ouvre simplement */(async()=>{while(!pret)await new Promise(r=>setTimeout(r,40));termine()})();return api}
const VS=`#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`,FS=`#version 300 es
precision highp float;out vec4 o;
uniform vec2 R;uniform float D,T,uFront,uChoc,uH,uMot,uPt,uFin,uO,uLogo,uOmb,uP_,uOmbre;uniform vec4 uP;uniform float uR;uniform vec3 uM,A,B,L,F;uniform mat3 uRa[9],uRb[9];uniform float uE[9];uniform sampler2D uC,uT;
float rr(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float wv(float x,float f,float s,float o){return sin(x*f+T*s+o)*.62+sin(x*f*1.73-T*s*.63+o*2.3)*.27+sin(x*f*.47+T*s*.41+o*.7)*.34;}
/* la mer de satin de l'intro, dans le cadre */
vec4 mer(vec2 v,float as,vec2 lo){float k=min(1.,.42+as*.33),x=(v.x-.5)*as,y=v.y;vec3 bg=vec3(.043,.043,.059),c=bg;
 vec2 q=vec2(x,y)-vec2((lo.x-.5)*as,lo.y);float r=length(q),rg=uH*1.9,ring=uH>0.?exp(-pow((r-rg)*5.5,2.))*exp(-uH*1.5):0.;y+=ring*.045;
 float lv=uP_*.13+uO*1.55;c+=A*.10*exp(-abs(y-.34-lv)*4.6)*(1.-uO);float sea=0.;
 for(int i=0;i<4;i++){float f=float(i),z=f/3.;float h=.53-z*.37+lv*(1.-z*.28)+(.165-.045*z)*k*wv(x,(1.9+f*.33)/mix(1.,k,.4),(.42+z*.30)*(mod(f,2.)<.5?1.:-1.),f*1.9+.6);float so=mix(.085,.03,z),d=h-y,m=smoothstep(-so,so*.8,d);
  float fo=d*(8.5-z*2.)+.55*sin(x*2.3+T*.30+f*2.)+.30*sin(x*4.7-T*.22+d*6.+f);float sa=pow(.5+.5*sin(fo*2.2+f*1.3),3.);float cr=exp(-max(d,0.)*15.),dp=exp(-max(d,0.)*(2.3-z*.6));
  vec3 l=mix(B*.55,mix(B,A,.35+.65*z),dp);l+=mix(A,L,.45)*sa*(.16+.36*z)*mix(dp,1.,.35);l*=1.-.30*pow(.5-.5*sin(fo*2.2+f*1.3),2.)*(.4+.6*z);l+=L*cr*(.16+.30*z);l*=.55+.45*z;c=mix(c,l,m*(.66+.34*z));sea=max(sea,m*(.25+.75*z));}
 c+=mix(A,L,.6)*ring*(.10+.85*sea);c*=1.-.25*dot(v-.5,v-.5)*(1.-uO);
 float a=1.;if(uO>0.){float e=-.42+uO*1.66+.10*k*wv(x,1.7,.9,2.);a=smoothstep(e-.012,e+.05,y);float g=exp(-abs(y-e-.05)*13.);c+=L*g*.55;}return vec4(clamp(c,0.,1.),a);}
void pose(inout vec4 b,vec4 s){b=s+b*(1.-s.a);}
/* un C dans son plan, vu en perspective. q : position dans le dessin (0 à 1), n : inclinaison */
vec4 plan(vec2 u,mat3 M,float e,vec2 dec){const float Z=3.;vec3 ro=vec3(0.,0.,Z),rd=normalize(vec3(u,-Z)),n=M[2];float dn=dot(rd,n);if(abs(dn)<.03)return vec4(9.,9.,0.,0.);float t=-dot(ro,n)/dn;vec3 h=ro+rd*t;vec2 q=vec2(dot(h,M[0]),dot(h,M[1]))/e;return vec4(q+dec+.5,abs(dn),t);}
bool in_(vec2 q){return q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.;}
float niv(float dn){return max(0.,log2(1024./(uM.z*D)/max(dn,.12))-.15);}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y*D-gl_FragCoord.y)/D;o=vec4(0.);float aa=.75/D,d=rr(p-uP.xy,uP.zw,uR);vec2 u=(p-uM.xy)/uM.z;
 if(uP.z>.5){float om=exp(-max(rr(p-uP.xy-vec2(0.,14.),uP.zw,uR),0.)/26.)*.46*uOmb;pose(o,vec4(0.,0.,0.,om));float cl=1.-smoothstep(-aa,aa,d);
  if(cl>0.){vec2 b=uP.zw*2.,v=(p-uP.xy+uP.zw)/b;v.y=1.-v.y;vec2 lo=(uM.xy-uP.xy+uP.zw)/b;lo.y=1.-lo.y;vec4 m=mer(v,b.x/b.y,lo);/* un peu d'ombre derrière le logo, pour qu'il ressorte sur toutes les couleurs */vec2 w=(p-uP.xy)/uM.z;m.rgb*=1.-uOmbre*exp(-dot(w*vec2(.42,1.5),w*vec2(.42,1.5)));
   float bo=(1.-smoothstep(0.,1.15,abs(d+.6)))*mix(.34,.17,smoothstep(1.,0.,v.y))*(1.-uFin);m.rgb+=bo;float a=cl*m.a;pose(o,vec4(m.rgb*a,a));}}
 if(uLogo>.003){
  if(max(abs(u.x),abs(u.y))<2.7){vec4 s=vec4(0.),z=vec4(0.);
   for(int i=0;i<9;i++){float e=uE[i],sc=1.+e*1.9;/* le C de couleur, derrière */vec4 q=plan(u,uRb[i],sc,vec2(-.1797*(1.-uE[0]),0.));if(in_(q.xy)){float li=niv(q.z);vec3 m=textureLod(uC,q.xy,li).rgb;float dg=clamp((q.x+q.y)*.5,0.,1.);vec3 g=dg<.55?mix(mix(F,vec3(1.),.34),F,dg/.55):mix(F,F*.80,(dg-.55)/.45);float om=textureLod(uC,q.xy+vec2(.1797-.148,-.02),4.6).r;g*=1.-.44*om*(1.-min(1.,e*1.6))*uFront;g=mix(g,vec3(1.),m.g*mix(.95,.28,smoothstep(0.,.5,abs(dg-.42)*2.))*.62);g+=L*e*.25+pow(1.-q.z,2.)*e;s+=vec4(g*m.r,m.r)*.94;}
    /* le C blanc, devant */q=plan(u,uRa[i],sc,vec2(0.));if(in_(q.xy)){float li=niv(q.z);float m=textureLod(uC,q.xy,li).r;vec3 g=mix(vec3(1.),mix(F,vec3(1.),.78),smoothstep(.5,1.,q.y*.92+q.x*.10));g*=1.-.16*(1.-q.z);z+=vec4(g*m,m);}}
   s/=9.;z/=9.;pose(o,s*uLogo);/* reflet qui passe au moment où ils s'emboîtent */float ba=exp(-pow((u.x+u.y*.35+.75-(1.-uChoc)*2.2)*6.,2.))*uChoc;pose(o,vec4(z.rgb,z.a)*uLogo);o.rgb+=L*ba*s.a*.55*uLogo;}
  /* le nom : une vague le fait monter, le point tombe en dernier */
  if(uMot>0.){vec2 k=vec2((u.x*256.+128.-290.)/1010.,(u.y*256.+128.-8.)/240.);if(k.x>-.05&&k.x<1.05&&k.y>-1.&&k.y<2.){float x=clamp(k.x,0.,1.),l=clamp((uMot-x*.5)/.5,0.,1.);l=1.-pow(1.-l,3.6);vec2 q=vec2(k.x+(1.-l)*.04,k.y-(1.-l)*.62);float li=max(0.,log2(8./(uM.z*D)*256./2.));float m=in_(q)?textureLod(uT,q,li).r:0.;float cl_=1.-smoothstep(-aa,aa,d);m*=smoothstep(0.,.5,l)*(1.-uFin)*cl_;pose(o,vec4(vec3(m),m)*uLogo);
   vec2 kp=vec2(k.x,k.y+(1.-uPt)*1.2);float po=in_(kp)?textureLod(uT,kp,li).g:0.;po*=smoothstep(0.,.35,uPt)*(1.-uFin);po*=cl_;pose(o,vec4(F*po,po)*uLogo);}}}
 float gr=fract(sin(dot(gl_FragCoord.xy+fract(T)*61.,vec2(12.9898,78.233)))*43758.5453)-.5;o.rgb=clamp(o.rgb+gr/160.*o.a,vec3(0.),vec3(o.a));
}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){console.warn('CeamoraOuverture',gl.getProgramInfoLog(pr),gl.getShaderInfoLog(gl.getAttachedShaders(pr)[1]));Promise.resolve(O.pret).finally(termine);return api}
gl.useProgram(pr);const U={};for(const n of['R','D','T','uFront','uChoc','uH','uMot','uPt','uFin','uO','uLogo','uOmb','uP_','uOmbre','uP','uR','uM','A','B','L','F','uRa','uRb','uE','uC','uT'])U[n]=gl.getUniformLocation(pr,n);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const la=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(la);gl.vertexAttribPointer(la,2,gl.FLOAT,false,0,0);
/* les formes du logo, dessinées une seule fois : remplissage, liseré, halo */
const toile=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,w,h);g.globalCompositeOperation='lighter';f(g);return c},tex=(n,c)=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE)},G=new Path2D(C);
tex(0,toile(1024,1024,g=>{g.scale(4,4);g.fillStyle='#f00';g.fill(G);g.save();g.clip(G);g.strokeStyle='#0f0';g.lineWidth=5;g.stroke(G);g.restore();g.fillStyle='#00f';g.fill(G)}));tex(1,toile(2020,480,g=>{g.scale(2,2);g.translate(-290,-8);g.fillStyle='#f00';g.fill(new Path2D(MOT));g.fillStyle='#0f0';g.fill(new Path2D(PT))}));gl.uniform1i(U.uC,0);gl.uniform1i(U.uT,1);
/* les trois teintes de l'intro : vive, profonde, lumière */
const teintes=([r,g,b])=>{const M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2;let h=0;if(d)h=M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4;const t=d?d/(1-Math.abs(2*l-1)):0,mk=(H,S,V)=>{H=(H+6)%6;const q=S*Math.min(V,1-V),f=n=>{const k=(n+H*2)%12;return V-q*Math.max(-1,Math.min(k-3,9-k,1))};return[f(0),f(8),f(4)]};return[mk(h,t*.96,Math.min(.57,l*.92)),mk(h-.38,t*.8,.2),mk(h+.3,Math.min(1,t*1.05),.8)]};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),seg=(t,a,b)=>clamp((t-a)/(b-a)),lerp=(a,b,k)=>a+(b-a)*k,out=(x,n=4)=>1-(1-x)**n,io=x=>x<.5?4*x**3:1-(-2*x+2)**3/2,res=(t,f=9,z=.62)=>{if(t<=0)return 0;const w=f*Math.sqrt(1-z*z);return 1-Math.exp(-z*f*t)*(Math.cos(w*t)+z*f/w*Math.sin(w*t))};
const rot=(x,y,z,a)=>{const l=Math.hypot(x,y,z);x/=l;y/=l;z/=l;const c=Math.cos(a),s=Math.sin(a),k=1-c;return[c+x*x*k,y*x*k+z*s,z*x*k-y*s,x*y*k-z*s,c+y*y*k,z*y*k+x*s,x*z*k+y*s,y*z*k-x*s,c+z*z*k]};
const S=clamp(O.taille||136,64,220),TT=1.10,TN=1.16,TF=2.15;let dernier=0;
function dessine(t,dt){const r=cv.getBoundingClientRect(),dq=Math.min(devicePixelRatio||1,2);if(r.width!==W||r.height!==H||D!==dq){W=r.width;H=r.height;D=dq;cv.width=Math.round(W*D);cv.height=Math.round(H*D);gl.viewport(0,0,cv.width,cv.height)}
 const K=O.cadre||{x:0,y:0,l:W,h:H,rayon:0},cx=K.x+K.l/2,cy=K.y+K.h/2;if(tS>1e8&&t>TF&&pret)tS=t;
 Pv+=(P-Pv)*(1-Math.exp(-dt/.5));for(let i=0;i<3;i++)acc[i]+=(but[i]-acc[i])*(1-Math.exp(-dt/.35));
 const x=tS<1e8?t-tS:-1,gx=seg(x,0,.66),g=x<0?0:1-(1-gx**1.35)**4,na=res(t-TN,11,.82);
 /* m : taille du dessin de 256 ; le C visible va de 24 à 224, celui de couleur dépasse de 46 */
 const m0=S*.80,e=m0/256,haut=S,pl=S*1.30+(1280.6-290)*e+S*.02,lw=lerp(S,pl,na),nais=res(t-.02,11,.66),hw=[lerp(lw/2*nais,K.l/2,g),lerp(haut/2*nais,K.h/2,g)],ray=lerp(S*.23*nais,K.rayon??8,g);
 const gauche=cx-pl/2,mxS=cx-23*e,mxP=gauche+S*.17+(128-24)*e,mx0=lerp(mxS,mxP,na);
 const fl=x<0?0:io(seg(x,.14,1.02)),c=cible;let M;if(c){const mm=c.mot===false?c.h*256/240:c.h*256/240,tx=c.x+(c.mot===false?c.l*.5-23*mm/256:(128-20)*mm/256),ty=c.y+c.h/2;M=[lerp(mx0,tx,fl),lerp(cy,ty,fl),lerp(m0,mm,fl)]}else M=[lerp(mx0,mxP,fl),cy-S*.5*fl,m0];M[2]*=lerp(.8,1,clamp(nais));
 const Ra=[],Rb=[],E=[];for(let i=0;i<9;i++){const ti=t-i*.0021,v=1-out(seg(ti,0,TT+.04),2.35);Ra.push(...rot(.25,1,.12,v*7.2));Rb.push(...rot(1,-.45,.2,v*-7.9));E.push(v)}
 const[a,b,l]=teintes(acc),u=(n,...v)=>gl['uniform'+v.length+'f'](U[n],...v),O_=x<0?0:Math.max(.0001,io(seg(x,.42,2.0)));
 u('R',W,H);u('D',D);u('T',t+7);gl.uniformMatrix3fv(U.uRa,false,Ra);gl.uniformMatrix3fv(U.uRb,false,Rb);gl.uniform1fv(U.uE,E);
 u('uFront',seg(t,TT-.35,TT));u('uChoc',t<TT-.05?0:1-seg(t,TT-.05,TT+.75));u('uH',t<TT-.03?0:t-TT+.03+(x>0?x*.6:0));u('uMot',seg(t,TN+.08,TN+.80));u('uPt',t<TN+.5?0:Math.min(1.08,res(t-TN-.5,13,.55)));u('uFin',x>=0&&(!c||c.mot===false)?seg(x,.05,.4):0);u('uO',O_);u('uLogo',seg(t,0,.12)*(1-(c?seg(x,1.86,2.06):seg(x,.5,1))));u('uOmb',nais*(1-seg(O_,.3,.8)));u('uP_',Pv);u('uOmbre',lerp(.34,.50,na)*(1-fl));
 u('uP',cx,cy,hw[0],hw[1]);u('uR',ray);u('uM',...M);u('A',...a);u('B',...b);u('L',...l);u('F',...acc);
 gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,3);
 if(!page&&x>.68){page=1;O.surPage?.()}if(x>2.08)termine()}
const tourne=()=>{if(mort||fini)return;const t=maintenant();dessine(t,Math.min(.12,Math.max(0,t-dernier)));dernier=t;if(!fini&&!O.horloge)raf=requestAnimationFrame(tourne)};
t0=horloge();api.image=tourne;tourne();return api}
export default CeamoraOuverture;
