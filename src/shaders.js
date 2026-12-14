import {local} from './lamps.js'
// Light and pigments are expressed in display space. The final pass grades the whole illustration.
export const common=/* glsl */`
uniform sampler2D uField;
uniform sampler2D uNight;
uniform sampler2D uStipple;
uniform sampler2D uContacts;
uniform sampler2D uNoise;
uniform mat4 uLightVP;
uniform vec3 uSun;
uniform vec3 uEye;
uniform vec3 uSky;
uniform vec3 uBeam;
uniform vec3 uHaze;
uniform vec4 uWeather;
uniform vec4 uSeason;
uniform vec4 uTime;
uniform vec4 uLight;
uniform vec4 uView;
uniform vec3 uShadowInfo;
uniform float uReflection;
uniform float uQuality;
uniform float uAnim;
uniform float uMotion;
uniform float uFall;
uniform float uLotus;
uniform vec2 uWind;
#define DAY uTime.x
#define WARM uTime.y
#define DUSK uTime.z
#define NIGHT uTime.w
#define LEAF uSeason.x
#define AUTUMN uSeason.y
#define WINTER uSeason.z
#define BLOOM uSeason.w
#define RAIN uWeather.x
#define SNOW uWeather.y
#define MIST uWeather.z
#define CLOUD uWeather.w
#define SUN uLight.x
#define LIGHTS uLight.y
#define WINDOWS uLight.z
#define SCALE uView.z
#define DETAIL uView.w
#define SAT(x) clamp(x,0.,1.)
float hash(vec2 q){
 vec3 v=fract(q.xyx*vec3(.1031,.11369,.13787));v+=dot(v,v.yzx+19.19);return fract((v.x+v.y)*v.z);
}
vec2 mapUV(vec2 p){return clamp(p*(1./2560.)+.5,.001,.999);}
vec3 atmosphere(vec3 color,vec3 p,float edge){
 float t=SAT(dot((p.xz-uView.xy)/max(SCALE,1.),-uEye.xz)+.47);
 float f=(.004+.082*t*t+smoothstep(155.,1900.,SCALE)*(.03+.094*t))*(.69+.31*DAY);
 f+=MIST*(.135+t*.615)+SNOW*(.018+.073*t)+RAIN*(.009+.052*t);
 f+=WARM*DAY*.07*t*t;
 vec3 c=mix(color,uHaze,SAT(f));
 float outside=1.-smoothstep(.09,.96,edge);
 vec3 paper=mix(vec3(.091,.144,.194),vec3(.855,.866,.763),DAY);
 paper=mix(paper,vec3(.84,.863,.86),SNOW*DAY);
 c=mix(c,paper,outside*.965);
 // Reserve highlight detail on old white plaster and snow.
 vec3 lo=min(c,vec3(.682));
 vec3 hi=max(c-.682,vec3(0.));
 c=lo+.319*(1.-exp(-hi*3.128));
 return mix(c,color,smoothstep(1.9,2.7,dot(color,vec3(.3,.5,.2)))*.056);
}
`
export const shadows=local+/* glsl */`
uniform highp sampler2DShadow uShadow;
float shade(vec3 p,vec3 n){
 if(uShadowInfo.z<.01)return 1.;
 vec3 t=(uLightVP*vec4(p+n*uShadowInfo.y*.63,1.)).xyz*.5+.5;
 float edge=max(abs(t.x-.5),abs(t.y-.5));
 if(edge>=.5)return 1.;
 float nl=abs(dot(n,uSun));
 t.z-=uShadowInfo.y*(.22+1.06*(1.-nl))/3000.;
 float f=uShadowInfo.x;
 float a=texture(uShadow,t);
 if(uMotion<.5&&uReflection<.5){
   vec2 off=vec2(.81,.61)*f;
   a*=2.;
   a+=texture(uShadow,t+vec3(off,0.))+texture(uShadow,t-vec3(off,0.));
   off=vec2(-off.y,off.x);
   a+=texture(uShadow,t+vec3(off,0.))+texture(uShadow,t-vec3(off,0.));
   a/=6.;
 }
 return mix(a,1.,smoothstep(.46,.5,edge));
}
vec3 illumination(vec3 n,float shadow,float ao,float glow){
 float incidence=max(dot(n,uSun),0.);
 vec3 indirect=uSky*(.748+.252*n.y)+vec3(.123,.081,.043)*(1.-n.y)*DAY;
 vec3 beam=uBeam*(.012+.988*pow(incidence,.86))*shadow;
 indirect+=vec3(.616,.407,.205)*LIGHTS*glow;
 return indirect*ao+beam*mix(ao,1.,.57);
}
`
export const vertex=/* glsl */`
attribute vec4 paint;
#ifdef BOTANY
 uniform vec4 uSeason;
#endif
varying vec3 vPos;
varying vec3 vN;
varying vec4 vPaint;
#ifdef BOTANY
 varying vec3 vLocal;
#endif
#ifdef FACADE
 attribute vec4 coord, pane, frameColor;
 attribute float siteSeed;
 varying float vSeed;
 varying vec4 vUV,vGlass,vTrim;
#endif
#ifdef SIGN
 attribute vec2 coord;
 varying vec2 vSign;
#endif
void main(){
 vPos=position;vN=normal;vPaint=paint;
 #ifdef USE_INSTANCING
  vPos=(instanceMatrix*vec4(position,1.)).xyz;
  vN=mat3(instanceMatrix)*normal;
 #endif
 #ifdef FACADE
  vUV=coord;vGlass=pane;vTrim=frameColor;vSeed=siteSeed;
 #endif
 #ifdef SIGN
  vSign=coord;
 #endif
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
 #ifdef BOTANY
  vLocal=position;
  float materialIndex=floor(paint.a*255.+.5);
  if(materialIndex==20.||materialIndex==25.){
     float seed=fract(dot(paint.rgb,vec3(19.9,143.37,17.65)));
     if(uSeason.x<.05+seed*.88)gl_Position=vec4(2.,2.,2.,1.);
  }
 #endif
}
`
export const frag=common+shadows+/* glsl */`
varying vec3 vPos;
varying vec3 vN;
varying vec4 vPaint;
#ifdef BOTANY
 varying vec3 vLocal;
#endif
#ifdef FACADE
 varying vec4 vUV,vGlass,vTrim;
 varying float vSeed;
#endif
#ifdef SIGN
 uniform sampler2D uSigns;
 varying vec2 vSign;
#endif
#if defined(WATER) || defined(GROUND)
 uniform sampler2D uReflected;
 uniform mat4 uMirrorVP;
 uniform vec2 uRes;
#endif
float box2(vec2 p,vec2 side,vec2 fw){
 vec2 m=smoothstep(-fw,fw,side-abs(p));
 return m.x*m.y;
}
float edgeLine(float v,float w,float f){return 1.-smoothstep(w-f,w+f,abs(v));}
float repeatLine(float x,float w,float f){return edgeLine(fract(x+.5)-.5,w,f)*(1.-smoothstep(.15,.6,f));}
float walltex(vec2 p,float kind,vec2 fw){
 float m=1.;
 if(abs(kind-1.)<.1){
   vec2 tile=p*vec2(2.55,6.5);
   tile.x+=.5*mod(floor(tile.y),2.);
   float row=repeatLine(tile.y,.052,fw.y*6.5);
   float col=repeatLine(tile.x,.023,fw.x*2.55);
   m+=(hash(floor(tile))-.5)*.118*(1.-smoothstep(.13,.65,fw.x*3.));
   m+=max(row,col)*.133;
   m-=(repeatLine(tile.y-.076,.047,fw.y*6.5)+repeatLine(tile.x-.039,.021,fw.x*2.55))*.072;
 }else if(abs(kind-8.)<.1){
   vec2 t=p*vec2(.59,1.42);
   t.x+=mod(floor(t.y),2.)*.5;
   m-=.082*max(repeatLine(t.x,.009,fw.x*.59),repeatLine(t.y,.019,fw.y*1.42));
 }else if(abs(kind-5.)<.1){
   m-=.088*repeatLine(p.x*3.8,.032,fw.x*3.8);
 }
 return m;
}
#if defined(WATER) || defined(GROUND)
 vec4 reflected(vec3 p,vec2 wobble){
    vec2 uv=(uMirrorVP*vec4(p.x,.021,p.z,1.)).xy*.5+.5;
    float border=max(abs(uv.x-.5),abs(uv.y-.5));
    return texture2D(uReflected,uv+wobble)*(1.-smoothstep(.475,.508,border));
 }
 float dropRings(vec2 uv,float t){
    vec2 id=floor(uv),r=fract(uv)-.5;
    vec2 c=(vec2(hash(id),hash(id.yx-7.))-.5)*.33;
    float age=fract(t+hash(id+3.26)*21.);
    float d=length(r-c)-age*.421;
    return (1.-smoothstep(.011,.053,abs(d)))*(1.-age)*smoothstep(0.,.16,age);
 }
#endif
vec3 reflectGlass(vec3 c,vec3 p,vec3 n,float rand,float gloss,float lightOn){
 vec3 r=reflect(-uEye,n);
 float t=SAT(.52+.34*r.y+.14*sin(r.x*5.-r.z*4.)+.18*rand+.12*sin(p.y*.32));
 vec3 sky=mix(vec3(.08,.21,.28),vec3(.59,.78,.84),t);
 sky=mix(sky,vec3(1.,.64,.35),DUSK*(.42+.42*dot(r.xz,uSun.xz)));
 vec3 glass=mix(c,sky,gloss)*mix(vec3(.26,.37,.55),vec3(.94,.98,1.04),DAY);
 glass*=.85+rand*.24;
 vec3 lit=mix(vec3(1.,.694,.354),vec3(1.,.941,.744),rand*rand);
 lit=mix(lit,vec3(.692,.879,1.),smoothstep(.91,.96,rand));
 return mix(glass,lit,lightOn);
}
void main(){
 vec3 p=vPos;
 vec3 n=normalize(vN)*(gl_FrontFacing?1.:-1.);
 vec3 color=vPaint.rgb;
 float bits=floor(vPaint.a*255.+.4),kind=mod(bits,32.);
 #ifdef LOTUS
   if(uLotus<.13||(kind==30.&&uLotus<.923))discard;
 #endif
 vec4 env=texture2D(uField,mapUV(p.xz));
 vec4 noise=texture2D(uNoise,p.xz*.022+p.y*.013);
 float grain=texture2D(uNoise,p.xz*.213+p.y*.114).r-.5;
 float variation=noise.y-.5;
 float shadeV=shade(p,n);
 vec2 pools=vec2(0.);
 if(LIGHTS>.001)pools=texture2D(uNight,mapUV(p.xz)).rg;
 float glow=(.391*env.b+.377*pools.r)*exp(-max(0.,p.y)*.198);
 float snow=SNOW*smoothstep(.33,.83,n.y);
 vec3 reach=texture2D(uContacts,p.xz*(1./2400.)+.5).rgb;
 float ao=1.-.281*env.r*exp(-max(p.y,0.)*.34);
 float contact=reach.r;
 float fringe=reach.b;
 float sideRoad=smoothstep(.525,.97,reach.g);
 vec2 planeUV=n.y>.5?p.xz:vec2(abs(n.x)>abs(n.z)?p.z:p.x,p.y);
 vec4 material=texture2D(uStipple,planeUV*.103);
 float grit=material.r-.5;
 float cracks=material.g-.5;
 float wear=cracks+.391*(noise.b-.5)+.138*(noise.g-.5);
 float mottling=texture2D(uNoise,planeUV*.00416).g-.5;
 vec3 extra=vec3(0.);
 vec3 poolBeam=roomLight(p);
 #ifdef BOTANY
   if(kind!=23.){
     float needle=step(28.,kind);
     float height=SAT(vLocal.y/(needle>.5?14.:9.));
     float exposure=SAT(length(vLocal.xz)*.205+.53*height);
     float species=step(23.,kind);
     vec3 gold=mix(vec3(.836,.576,.177),vec3(.81,.483,.146),species);
     color=mix(color,gold*(.66+color.g*.81),AUTUMN*(1.-needle)*.96);
     color=mix(color,vec3(.672,.75,.316),BLOOM*.32*(1.-needle));
     color=mix(color,vec3(.473,.416,.307),WINTER*(needle>.5?.14:.734));
     color=mix(color,vec3(.918,.943,.976),SNOW*smoothstep(.12,.81,abs(n.y)));
     float diffuse=.46+.54*abs(dot(n,uSun));
     vec3 leafLight=uSky*(.79+.21*exposure)+uBeam*diffuse*(.23+.77*shadeV);
     vec3 blade=color*leafLight*(.679+.458*exposure+.18*grain);
     blade+=uBeam*shadeV*exposure*vec3(.13,.118,.066);
     blade+=glow*LIGHTS*vec3(.34,.217,.079);
     blade+=lampBounce(p,n,1.)*(color*.912+.266)+.46*poolBeam;
     gl_FragColor=vec4(atmosphere(blade,p,env.a),.73);
     return;
   }
 #endif
 #ifdef WATER
   // Ripples vary with both scale and light direction. Long waves break up the shore reflection;
   // only the smallest crests catch the sun. At freezing temperatures the surface gradually mattes.
   vec2 rotX=normalize(vec2(uEye.z,-uEye.x));
   vec2 rotY=vec2(-rotX.y,rotX.x);
   vec2 wh=vec2(dot(p.xz,rotX),dot(p.xz,rotY));
   float ice=SAT(WINTER*.54+SNOW*.45);
   float stretch=min(1.,183./SCALE)*(1.-ice*.81);
   vec2 freq=vec2(.14,.74);
   float w=texture2D(uNoise,p.xz*.026+uWind*uAnim*.0012).g-.5;
   float w2=texture2D(uNoise,wh*freq*.28+vec2(uAnim*.013,-uAnim*.021)).g-.5;
   float w3=texture2D(uNoise,wh*freq*.94+vec2(-uAnim*.018,uAnim*.029)).g-.5;
   float k=1.-smoothstep(130.,520.,SCALE);
   float drops=0.;
   if(RAIN>.04&&SCALE<202.)drops=dropRings(p.xz*.987,uAnim*.882)*RAIN;
   vec2 wobble=vec2(.254*w2+.137*w3,.266*w+.67*w2+.544*w3+drops*.306)*mix(.0036,.0159,stretch);
   vec4 mirror=reflected(p,wobble);
   vec3 lake=mix(vec3(.073,.255,.259),vec3(.212,.466,.513),SAT(.49+variation*.52+w*.53));
   lake=mix(lake,vec3(.575,.689,.737),ice);
   color=lake*illumination(vec3(0,1,0),shadeV,1.-env.r*.39,glow);
   vec3 sky=mix(vec3(.049,.138,.229),vec3(.458,.678,.787),DAY);
   float sunPath=pow(max(0.,dot(normalize(-uEye.xz),normalize(uSun.xz))),7.);
   sky=mix(sky,vec3(1.,.619,.339),DUSK*(.33+.67*sunPath));
   float blend=.347+.074*w+.084*(1.-uEye.y)-.183*ice;
   vec3 silver=mix(sky,mirror.rgb,SAT(mirror.a*1.32));
   color=mix(color,silver,blend);
   color+=max(mirror.rgb-.46,0.)*NIGHT*vec3(.73,.664,.583);
   float bar=smoothstep(.244,.407,.459*w2+.72*w3+.122*grain+.183*w);
   float point=smoothstep(.337,.499,w2*.33+w3*.63+grain*.49);
   float path=sunPath*SAT(1.02-abs(dot(rotX,p.xz-uView.xy)/SCALE)*1.48);
   color+=(.34*bar+.51*point+.21*path*(.4+bar))*shadeV*vec3(1.,.904,.674)*SUN*stretch;
   color+=vec3(.39,.511,.497)*k*stretch*(.061*w3+.062*w2+.19*drops);
   color+=vec3(1.,.694,.306)*glow*.28*NIGHT;
   vec3 flare;
   vec3 lights=lampLight(p,vec3(.0,1.,.0),.15,.77+.43*RAIN,flare);
   color+=flare*(.42+1.82*bar+.37*w2+.424*w3)*(1.-ice*.663)+lights*.257;
   gl_FragColor=vec4(atmosphere(color,p,env.a),.23);return;
 #endif
 #ifdef GROUND
   float curb=0.;
   float damp=0.;
   float foliage=0.;
   float rough=.545;
   float coverage=SAT((material.a-.502)*2.03);
   float litter=smoothstep(.205,.399,coverage);
   ao*=1.-.316*contact-.102*fringe;
   vec2 rotation=mat2(.998,.055,-.055,.998)*p.xz;
   vec3 peat=vec3(.337,.29,.195);
   if(kind<10.5){
     // Cap stones interrupted by expansion joints.
     vec2 unit=rotation*.86;
     vec2 fw=fwidth(unit)*.76;
     float join=max(repeatLine(unit.x,.012,fw.x),repeatLine(unit.y,.013,fw.y));
     color*=1.+grain*.14+wear*.236+grit*.27-.217*join;
     snow*=.63;
   }else if(kind<12.5){
     vec3 dry=vec3(.646,.567,.399);
     vec3 grassA=vec3(.498,.544,.306);
     vec3 grassB=vec3(.25,.397,.203);
     float grass=SAT(.114+env.g*.63+wear*.32+variation*.17+mottling*.22);
     vec3 green=mix(grassA,grassB,grass);
     if(kind<11.5)green=mix(vec3(.555,.496,.339),green,SAT(.358+env.g*.92+wear*.37));
     green=mix(green,vec3(.202,.331,.158),fringe*.639);
     green=mix(green,peat,SAT(.452*sideRoad+.31*contact-.276*wear));
     color=mix(green,dry,SAT(WINTER*.88+AUTUMN*.269));
     color=mix(color,vec3(.69,.729,.429),BLOOM*.177);
     float blade=material.b-.49;
     float ribbons=sin((rotation.x+rotation.y*.25)*.94+wear*.14)*(.042+.025*mottling);
     color*=1.+wear*.282+variation*.073+grain*.082+grit*.132+blade*.477+ribbons+.092*mottling;
     color*=1.-.139*smoothstep(.55,.919,sideRoad+.485*wear);
     ao*=1.-.142*env.r-.134*sideRoad;
     foliage=1.;
     rough=.91;
     snow*=.932+.319*wear;
   }else if(kind<13.5){
     vec2 q=rotation*vec2(1.031,1.334);
     vec2 fw=fwidth(q)*.682;
     float a=max(repeatLine(q.x,.011,fw.x),repeatLine(q.y,.014,fw.y));
     float bevel=max(repeatLine(q.x-.018,.009,fw.x),repeatLine(q.y-.021,.011,fw.y));
     float piece=hash(floor(q))-.5;
     color*=1.-a*.284+bevel*.094+piece*.103*(1.-smoothstep(.22,.7,fw.x));
     color*=.997+grit*.218+variation*.066+wear*.218;
     snow*=.703+.418*wear;
     rough=.438+.123*piece+.65*wear;
   }else if(kind<15.5){
     if(kind<14.5){
        snow*=SAT(.314+wear*.864+env.g*.21);
        color+=.149*grit+.046*variation+.118*wear;
        color=mix(color,vec3(.124,.154,.196),RAIN*.597);
        rough=.41+wear*.728;
        curb=sideRoad;
     }else{
        vec2 q=rotation*vec2(1.376,2.319);
        q.x+=mod(floor(q.y),2.)*.5;
        vec2 fw=fwidth(q)*.67;
        float cut=max(repeatLine(q.x,.015,fw.x),repeatLine(q.y,.021,fw.y));
        color*=.977+.246*grit+.231*wear-.191*cut+.127*(hash(floor(q))-.5);
        snow*=.679+.25*wear;
        rough=.734+.68*wear;
        curb=sideRoad*.774;
     }
     color=mix(color,peat,SAT(curb*(.25+.443*cracks)));
     color*=1.-.173*curb;
     extra+=vec3(.982,.66,.335)*glow*LIGHTS*(.153+RAIN*material.g*.46);
   }else if(kind<18.5){
     color*=1.+.164*grit+.108*wear;
     if(kind>17.5){snow*=.36;color*=1.-.153*smoothstep(.15,.51,grit+wear);}
   }
   float moss=SAT((.12-wear*.78+.42*cracks)*contact*2.03+curb*smoothstep(.12,.55,-cracks)*.742);
   color=mix(color,vec3(.258,.31,.162),moss*.41*(1.-SNOW));
   float leaves=litter*SAT((AUTUMN*.96+BLOOM*.42+.115)*(.128+fringe*1.84+curb*.8+.337*foliage));
   vec3 petal=mix(vec3(.944,.714,.502),vec3(.724,.341,.103),SAT(coverage*.814+cracks));
   petal=mix(petal,vec3(.946,.816,.739),BLOOM);
   color=mix(color,petal,leaves*.898);
   color*=1.-RAIN*(.107+.12*wear);
   vec3 col=mix(color,vec3(.89,.929,.966),SAT(snow+snow*grain*.28))*illumination(n,shadeV,ao,glow);
   vec3 flare;
   vec3 flux=lampLight(p,n,.037,RAIN*(1.-foliage),flare);
   col+=(flux+poolBeam)*(.166+.86*color)*(.988+wear*.371+grit*.17)*ao;
   col+=vec3(.77,.83,.92)*SAT(noise.g*.93+variation)*(.088*DAY*RAIN);
   col+=vec3(1.,.763,.348)*LIGHTS*glow*(.059+glow*.135);
   col+=extra;
   if(RAIN>.01&&kind>=12.5&&kind<18.5){
     float asphalt=1.-step(.2,abs(kind-14.));
     float pool=smoothstep(.027,.289,wear*.645+variation*.28+cracks*.427+.078*grit+curb*.24);
     float wetting=smoothstep(-.276,.145,wear+.055*asphalt+.245*curb);
     damp=pool*wetting;
     float d=texture2D(uNoise,p.xz*.135).g-.5;
     vec2 smear=vec2(grit*.69,variation*.36+d+grit*1.056)*mix(.051,.012,pool)*min(1.,198./SCALE);
     vec4 rf=reflected(p,smear);
     vec4 rf2=reflected(p,smear*.32+vec2(.0005,.013*d));
     vec3 bounce=mix(rf.rgb,rf2.rgb,.44);
     float lit=SAT(dot(bounce,vec3(.231,.611,.158))-.052);
     float power=SAT(RAIN*(.182+.61*pool+.468*wetting+.115*asphalt));
     float rings=0.;
     if(SCALE<145.&&pool>.47)rings=dropRings(p.xz*1.18,uAnim*1.278)*.093;
     float sheen=.081+.396*pool+.126*asphalt-.036*rough;
     vec3 water=mix(col*vec3(.87,.924,.968),bounce,sheen);
     col=mix(col,water,power)+bounce*lit*power*(.081+NIGHT*.441)+rings*power*vec3(.79,.858,1.);
     col+=flare*(.276+.713*pool+.752*wetting+.441*grit+.376*wear)*(1.-foliage);
   }
   gl_FragColor=vec4(atmosphere(col,p,env.a),damp>.2?.49+.13*damp:1.);
   return;
 #else
   vec2 wall=vec2(abs(n.x)>abs(n.z)?p.z:p.x,p.y);
   vec2 grad=fwidth(wall)*.61;
   float top=max(0.,n.y);
   float lit=0.,glass=0.,rand=hash(floor(wall*.31));
   float mullion=0.;
   color*=1.+grain*.044+variation*.058+.095*grit+.129*wear+.057*mottling;
   float root=exp(-max(.0,p.y)*1.22);
   color*=1.-.252*root;
   color=mix(color,vec3(.24,.278,.16),smoothstep(.285,.68,fringe*.39+cracks*.65+grain*.13)*root*.381);
   float tileImpurity=texture2D(uNoise,planeUV*vec2(.035,.009)).g-.5;
   if(kind==1.||kind==10.||kind==8.){
     color*=.996+.122*tileImpurity+.124*wear+.126*grit;
     color=mix(color,vec3(.44,.348,.241),root*smoothstep(-.227,.472,wear)*.379);
   }
   ao*=1.-.13*env.r*exp(-p.y*.19);
   if(n.y<.42)color*=walltex(wall,kind,grad);
   #ifdef FACADE
    float style=floor(bits/32.);
    vec2 cell=fract(vUV.xy),q=cell-.5;
    vec2 fw=max(vec2(.0002),fwidth(vUV.xy)*.59);
    vec2 side=vec2(vGlass.a,vTrim.a)*.5;
    float curtain=step(3.8,style)*(1.-step(4.2,style));
    if(curtain>.5)side=vec2(.497,.478);
    vec2 unit=q/side;
    float arch=step(4.9,style)*(1.-step(5.1,style));
    if(arch>.5&&unit.y>.29){
      float dy=(unit.y-.29)/.71;
      side.x*=sqrt(max(0.,1.-dy*dy));
    }
    float outline=box2(q,side+vec2(.029,.025),fw);
    vec2 safeSide=max(side,vec2(.001));
    float inner=box2(q,safeSide-vec2(.012,.011),fw);
    float sill=box2(q+vec2(0.,side.y+.028),vec2(side.x+.046,.017),fw);
    float ledge=box2(q+vec2(0.,side.y+.051),vec2(side.x+.034,.023),fw);
    float f=1.-smoothstep(.128,.66,max(fw.x,fw.y));
    vec2 index=floor(vUV.xy)+floor(vec2(vSeed*3071.,vSeed*131.));
    rand=hash(index);
    float curt=mix(.009,.015,curtain);
    if(style<5.6){
     mullion=edgeLine(q.x,curt,fw.x);
     if((style>.5&&style<1.5)||style>4.6){
       mullion=max(mullion,edgeLine(abs(q.x)-side.x*.5,.008,fw.x));
       mullion=max(mullion,edgeLine(q.y,.009,fw.y));
     }
     if(style<3.5||style>4.5)mullion=max(mullion,edgeLine(q.y-side.y*.52,.01,fw.y));
    }
    if(style>2.5&&style<3.5){
      mullion=max(mullion,edgeLine(q.y+side.y*.47,.019,fw.y));
      if(q.y<-.47*side.y)mullion=max(mullion,repeatLine(q.x*9.,.073,fw.x*9.));
    }
    mullion*=f;
    glass=mix(SAT(4.*side.x*side.y)*.73,inner*(1.-mullion),f);
    lit=(1.-smoothstep(WINDOWS*.7,WINDOWS*.7+.035,hash(index*.736+5.31)))*LIGHTS;
    lit*=.83+rand*.17;
    vec3 trim=vTrim.rgb*(.96+.08*rand);
    color*=1.-ledge*.39*f;
    color=mix(color,trim,max(outline,sill)*f);
    color=mix(color,vec3(.928,.954,.956),sill*SNOW*f);
    extra=reflectGlass(vGlass.rgb,p,n,rand,.37+curtain*.39,lit);
    float innerShade=SAT(1.-(.29*smoothstep(.49,.95,unit.y)+.16*smoothstep(.67,.95,abs(unit.x)))*f);
    extra*=innerShade*(.77+.23*shadeV+.19*lit);
    color+=vec3(.34,.174,.061)*lit*outline;
   #elif defined(SIGN)
     if(texture2D(uSigns,vSign).a<.36)discard;
     color*=1.+LIGHTS*.307;
   #else
    if(kind==2.){
      vec2 t=abs(n.x)>abs(n.z)?p.zx:p.xz;
      float lt=repeatLine(t.x*4.2,.128,fwidth(t.x)*2.6);
      float row=repeatLine(t.y*3.5,.045,fwidth(t.y)*2.1);
      float cut=repeatLine(t.x*4.2+.17,.084,fwidth(t.x)*2.61);
      color*=1.+lt*.197-cut*.139-row*.163+(noise.r-.5)*.106+.162*wear;
      color*=1.+.127*(hash(floor(t*vec2(4.2,3.5)))-.5)*(1.-smoothstep(.078,.257,fwidth(t.x)));
      color=mix(color,vec3(.296,.319,.197),smoothstep(.232,.571,wear+grit*.218)*.352);
    }else if(kind==3.||kind==9.){
      vec2 t=top>.5?p.xz:wall;
      vec2 fw=fwidth(t);
      float ribs=repeatLine(t.x*(kind==3.?1.6:.34),.017,fw.x*.84);
      color*=1.-.179*ribs+(kind==3.?.074:.197)*wear+.113*grit;
      if(kind==3.)color+=vec3(.071,.089,.118)*top;
    }else if(kind==4.||kind==7.){
      glass=1.;
      lit=kind==4.?LIGHTS*.64:0.;
      extra=reflectGlass(color,p,n,rand,.55,lit);
    }else if(kind==6.||kind==19.){
      color=mix(color,vec3(1.,.84,.493),LIGHTS);
      extra=color*(LIGHTS*1.18+.62);
      glass=1.;
    }else if(kind==26.){
      vec3 bx=abs(n);
      vec2 fp=bx.y>max(bx.x,bx.z)?p.xz:wall;
      vec4 erosion=texture2D(uNoise,fp*.183);
      float wet=(1.-smoothstep(.049,.414,p.y))*.711;
      color=mix(color,vec3(.278,.343,.207),smoothstep(.591,.735,erosion.b)*.51);
      color*=.96+grain*.275+.152*(erosion.g-.5)+.144*erosion.r-.112*wet;
    }else if(kind==21.){
      vec2 r=vec2(dot(p.xz,vec2(.954,.297))*.365,(p.y+uAnim*1.73)*.077);
      float fleck=texture2D(uNoise,r).g;
      color=mix(color,vec3(.873,.933,.915),smoothstep(.32,.899,fleck)*.756);
      color+=grain*.185+fleck*.071;
    }else if(kind==20.||kind==24.||kind==25.||(kind>=28.&&kind<31.)){
      #ifdef LOTUS
      if(kind==30.)color+=vec3(.21,.10,.12);
      else color=mix(vec3(.53,.473,.203),color,uLotus);
      #endif
      color=mix(color,vec3(.83,.472,.146),AUTUMN*(kind==29.?0.:.67));
      color=mix(color,vec3(.527,.452,.312),WINTER*(kind==29.?.21:.68));
      color*=1.+.212*grain;
    }else if(kind==31.)color*=1.-.13*repeatLine(p.x*3.,.03,fwidth(p.x)*2.);
   #endif
   float uplight=glow+.137*env.b*(1.-smoothstep(0.,8.,p.y));
   float wash=(.77+.26*max(0.,dot(n,uEye))-.215*top)*pools.g;
   float beam=.83*wash*exp(-max(0.,p.y-2.4)*.053)*LIGHTS;
   uplight+=beam*.62;
   vec3 body=mix(color,vec3(.944,.964,.978),SAT(snow*(1.+variation*.4)));
   vec3 col=body*illumination(n,shadeV,ao,uplight);
   float gloss=pow(max(0.,dot(n,normalize(uSun+uEye))),mix(12.,34.,SAT(wear+.5)));
   col+=uBeam*gloss*shadeV*(kind==3.?.41:kind==2.?.165:.058+RAIN*.139)*(.978+.278*grit);
   vec3 flux=lampBounce(p,n,kind>19.?.83:.113);
   col+=(flux+poolBeam*.577)*(body*.681+.104)*(.827+.174*ao);
   col=mix(col,extra,glass);
   col+=vec3(1.,.616,.274)*LIGHTS*uplight*.157;
   col+=vec3(1.,.671,.387)*beam*(.104+.287*color)*(.52+.48*shadeV)*(1.-glass*.75);
   #ifdef SIGN
    float bright=step(.391,dot(vPaint.rgb,vec3(.25,.63,.12)));
    col=mix(col,mix(vPaint.rgb*.342,.769*vPaint.rgb+vec3(.177,.071,.02),bright),LIGHTS);
   #endif
   gl_FragColor=vec4(atmosphere(col,p,env.a),1.);
 #endif
}
`

