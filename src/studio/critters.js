import * as T from 'three'
import {global} from './material.js'
import {smooth} from '../environment.js'

// Small lives hidden in the miniature, drawn over the finished frame.
// Nothing here is simulated on the CPU: every bird, insect and ring is a pure
// function of its instance number, the map clock and the season, so a still
// frame, a wallpaper and a high resolution export all agree. Each one is
// depth tested against the scene. Birds keep close to true size: from high
// up they are specks, as they would be.
//
// layer.x kinds: 1 pigeon flock, 2 crow string (both only from high up),
// 4 firefly, 5 butterfly, 6 dragonfly, 7 fish ring, 8 magpie.
const head=global+/*glsl*/`
uniform sampler2D sight,shell,fieldMap;
uniform vec2 outputSize;
uniform vec4 layer;
#define KIND layer.x
// layer: kind, gain, unused, density
float h1(float a,float b){return hash2(vec2(a*.7311+b*.1173,b*1.913-a*.371));}
vec2 toNdc(vec3 p){vec3 d=p-focus;return vec2(dot(d,rightV),dot(d,upV))*2./viewSpan;}
// Same focus curve as lens.js focalMask, evaluated at the creature.
float sharpAt(vec3 p){float f=abs(-.825*dot(p-focus,eye)/SPAN+.0875*toNdc(p).y);return 1.-smoothstep(.228,.588,f);}
float depthOf(vec3 p){return dot(p-focus,eye);}
float ppm(){return outputSize.y/viewSpan.y;}
float sceneKind(vec2 ndc){return floor(textureLod(shell,ndc*.5+.5,0.).a*255.+.5);}
float sceneDepth(vec2 ndc){return 1900.-textureLod(sight,ndc*.5+.5,0.).r*3800.;}
bool onScreen(vec2 ndc,float m){return abs(ndc.x)<1.+m&&abs(ndc.y)<1.+m;}
`
const vertex=head+/*glsl*/`
in vec3 corner;
out vec2 stroke;
out vec4 tint;
out vec3 site;
flat out float ownDepth,widthPx,kindOut,focal;
flat out vec4 bodyA,bodyB;
// ---------------------------------------------------------------- birds
// Birds only show once the camera is high, and then as specks a few pixels
// across, the way birds look from the top of a tall building. Two habits:
//  - pigeon flocks wheel over a block in a wandering figure-eight; each bird
//    follows the one ahead, so a turn ripples back through the flock;
//  - crows cross the city in loose strings, a few wingbeats, then a glide.
// Square cells of a world grid around the focus, one per instance group.
vec2 cellAt(float id,float size,float side,out vec2 cell){
  vec2 base=floor(focus.xz/size)-floor(side*.5);
  cell=base+vec2(mod(id,side),floor(id/side));
  return cell*size;
}
float wob(float t,float s){return .6*sin(t*.71+s*6.1)+.3*sin(t*1.37+s*3.7)+.1*sin(t*2.93+s*1.3);}
// Wing angle: a quick downstroke, a slower recovery, and now and then a
// glide with the wings held a little above level.
float beat(float t,float hz,float every,float hold,float s){
  float p=fract(t*hz+s*7.);
  float w=p<.42?cos(3.1416*p/.42):-cos(3.1416*(p-.42)/.58);
  float g=fract(t/every+s)*every;
  float glide=smoothstep(every-hold-.12,every-hold,g)*(1.-smoothstep(every-.1,every,g));
  return mix(.6*w,.14,glide);
}
vec2 loopPath(float t,vec2 C,float R,float s){
  float a=14./R*t+6.2832*s;
  vec2 q=R*vec2(sin(a),.55*sin(2.*a+.7*sin(t*.021+s*5.)));
  float r=6.2832*s+.5*sin(t*.013+s*9.);
  return C+mat2(cos(r),sin(r),-sin(r),cos(r))*q+40.*vec2(sin(t*.017+s),cos(t*.011+s*2.));
}
vec2 pigeonAt(float t,vec2 C,float R,float s,float lag,float side){
  vec2 a=loopPath(t-lag,C,R,s),b=loopPath(t-lag+.25,C,R,s);
  vec2 d=normalize(b-a+vec2(1e-4));
  return a+vec2(-d.y,d.x)*side;
}
bool pigeon(float id,out vec3 P,out vec3 F,out float W,out float flap,out vec3 col,out float alpha){
  float f=floor(id/16.),j=mod(id,16.);
  vec2 cell;vec2 o=cellAt(f,640.,5.,cell);
  float off=h1(cell.x,cell.y)*240.,e=floor((seconds+off)/240.),age=seconds+off-e*240.;
  if(h1(cell.x+e*.37,cell.y+.3)>.1)return false;
  float count=11.+floor(6.*h1(cell.y+e,cell.x));
  if(j>=ceil(count*layer.w))return false;
  float s=h1(cell.x+e,cell.y+.7);
  vec2 C=o+640.*vec2(.3+.4*h1(cell.x,cell.y+e),.3+.4*h1(cell.y,cell.x+e));
  float R=80.+70.*h1(cell.x+.7,cell.y+e);
  vec2 r=vec2(h1(j,cell.x+e),h1(j+.5,cell.y+e))-.5;
  float t=seconds;
  // A loose flock some 40 m long and 25 m wide, so the birds read apart.
  float lag=(r.x+.5)*2.8+.15*wob(t*.3,j);
  float side=r.y*26.+4.*wob(t*.23,j+4.);
  vec2 xz=pigeonAt(t,C,R,s,lag,side),ahead=pigeonAt(t+.3,C,R,s,lag,side),later=pigeonAt(t+.9,C,R,s,lag,side);
  vec2 d=normalize(ahead-xz+vec2(1e-4)),d2=normalize(later-ahead+vec2(1e-4));
  float bank=clamp((d.x*d2.y-d.y*d2.x)*9.,-1.,1.);
  P=vec3(xz.x,45.+25.*s+2.*wob(t*.2,j*1.7),xz.y);
  F=vec3(d.x,0.,d.y);
  W=.65;
  flap=beat(t,5.2+.5*r.x,2.6+1.4*h1(j,e),.5+.4*abs(bank),r.y+.5);
  P.y+=.12*flap;
  // Mixed flocks: mostly blue-grey, some white, a few dark.
  float tone=h1(j+.3,cell.x+cell.y);
  col=tone<.42?vec3(.9,.9,.88):tone<.86?vec3(.46,.48,.53):vec3(.14,.14,.16);
  // Banking into the light brightens the backs for a moment.
  vec2 sunH=normalize(sun.xz+vec2(1e-4));
  col*=1.+.4*bank*dot(vec2(-d.y,d.x),sunH);
  alpha=smoothstep(0.,10.,age)*(1.-smoothstep(228.,240.,age));
  return true;
}
bool crow(float id,out vec3 P,out vec3 F,out float W,out float flap,out vec3 col,out float alpha){
  float f=floor(id/8.),j=mod(id,8.);
  float period=230.+41.*f,tau=seconds+f*83.7;
  float e=floor(tau/period),s=fract(tau/period);
  if(h1(e,f+9.)>.4)return false;
  float count=2.+floor(5.*h1(e,f+2.));
  if(j>=ceil(count*layer.w))return false;
  vec2 C=vec2(-60.,0.);
  float a0=6.2832*h1(e,f+.5),a1=a0+3.1416+(h1(e,f+4.)-.5)*1.2;
  vec2 A=C+1500.*vec2(cos(a0),sin(a0)),B=C+1500.*vec2(cos(a1),sin(a1));
  float L=length(B-A),bend=(h1(e,f+5.)-.5)*500.;
  vec2 d0=(B-A)/L,n=vec2(-d0.y,d0.x);
  vec2 r=vec2(h1(j,e+f*3.),h1(j+.5,e*1.7+f))-.5;
  float t=seconds;
  float sj=s-(j*16.+r.x*12.+4.*wob(t*.21,j))/L;
  float sk=sj+.3/period;
  vec2 xz=A+(B-A)*sj+n*(sin(3.1416*sj)*bend+r.y*22.+5.*wob(t*.17,j+2.));
  vec2 ahead=A+(B-A)*sk+n*(sin(3.1416*sk)*bend+r.y*22.+5.*wob((t+.3)*.17,j+2.));
  vec2 d=normalize(ahead-xz+vec2(1e-4));
  P=vec3(xz.x,70.+50.*h1(e,f+6.)+4.*wob(t*.15,j*1.3),xz.y);
  F=vec3(d.x,0.,d.y);
  W=1.;
  flap=beat(t,3.4+.5*r.x,3.+2.*h1(j,e+1.),1.1,r.y+.5);
  P.y+=.15*flap;
  col=vec3(.07,.075,.09);
  alpha=1.;
  return true;
}
// --------------------------------------------------------------- insects
bool firefly(float id,out vec3 P,out float glow){
  bool pond=id<150.;
  vec2 c=pond?vec2(-566.,128.):vec2(-292.,-48.);
  vec2 r=pond?vec2(160.,146.):vec2(42.,30.);
  float epoch=floor((seconds+id*7.3)/240.),phase=fract((seconds+id*7.3)/240.);
  // Prefer banks, reeds and lawn edges: a few draws, keep the first that
  // lands on planted margin (fieldMap.g), otherwise the last one.
  vec2 anchor=c;
  for(int k=0;k<4;k++){
    float a=6.2832*h1(id+float(k)*.37,epoch),q=sqrt(h1(id+.5,epoch+float(k)*1.7));
    anchor=c+r*q*vec2(cos(a),sin(a));
    if(textureLod(fieldMap,anchor/2560.+.5,0.).g>.16)break;
  }
  float t=seconds;
  float s1=h1(id,1.),s2=h1(id,2.),s3=h1(id,3.);
  P=vec3(anchor.x+1.9*sin(t*.17+6.*s1)+.8*sin(t*.43+6.*s2),
         .35+1.5*s3+.45*sin(t*.29+6.*s2),
         anchor.y+1.9*cos(t*.13+6.*s2)+.8*cos(t*.37+6.*s1));
  float cycle=2.8+3.6*s1,ph=fract(t/cycle+s2);
  glow=.1+.9*smoothstep(0.,.18,ph)*(1.-smoothstep(.3,.66,ph));
  glow*=smoothstep(0.,.08,phase)*(1.-smoothstep(.92,1.,phase));
  float bank=textureLod(fieldMap,P.xz/2560.+.5,0.).g;
  glow*=SAT(.45+bank*2.2);
  return true;
}
// Cells are anchored to the map, so insects stay put while the view moves.
bool butterfly(float id,out vec3 P,out vec3 F,out float flap,out vec3 ink){
  vec2 cell;vec2 o=cellAt(id,13.,12.,cell);
  if(h1(cell.x,cell.y)>.3*layer.w)return false;
  float s=h1(cell.y+.3,cell.x),t=seconds+s*40.;
  vec2 anchor=o+13.*vec2(h1(cell.x,cell.y+.7),h1(cell.y,cell.x+.2));
  vec2 xz=anchor+vec2(1.6*sin(t*.31)+.7*sin(t*.83+s*5.),1.3*cos(t*.27+s)+.6*cos(t*.91));
  P=vec3(xz.x,.45+.5*s+.22*sin(t*1.3)+.06*sin(t*21.),xz.y);
  vec2 v=vec2(1.6*.31*cos(t*.31)+.7*.83*cos(t*.83+s*5.),-1.3*.27*sin(t*.27+s)-.6*.91*sin(t*.91));
  F=normalize(vec3(v.x,0.,v.y)+vec3(.001,0.,0.));
  flap=1.05*sin(t*53.);
  float hue=h1(cell.x+.9,cell.y);
  ink=hue<.62?vec3(.97,.965,.91):hue<.88?vec3(.98,.89,.52):vec3(.95,.55,.19);
  float k=sceneKind(toNdc(vec3(xz.x,0.,xz.y)));
  return k==33.||k==37.||k==32.||k==64.;
}
bool dragonfly(float id,out vec3 P,out vec3 F,out vec3 ink){
  vec2 cell;vec2 o=cellAt(id,9.,10.,cell);
  if(h1(cell.x+.4,cell.y)>.34*layer.w)return false;
  float s=h1(cell.y,cell.x+.6);
  float hold=2.3+1.7*s,t=seconds+s*31.;
  float n=floor(t/hold),u=fract(t/hold)*hold;
  vec2 a=o+9.*vec2(h1(cell.x+n,cell.y),h1(cell.y+n,cell.x+.5));
  vec2 b=o+9.*vec2(h1(cell.x+n+1.,cell.y),h1(cell.y+n+1.,cell.x+.5));
  float dart=smoothstep(hold-.3,hold,u);
  vec2 xz=mix(a,b,dart)+.05*vec2(sin(t*9.),cos(t*7.));
  P=vec3(xz.x,.55+.5*h1(cell.x,n)+.04*sin(t*5.),xz.y);
  vec2 heading=normalize(b-a+vec2(.001));
  F=vec3(heading.x,0.,heading.y);
  ink=s<.5?vec3(.72,.19,.11):vec3(.17,.39,.74);
  return sceneKind(toNdc(vec3(xz.x,0.,xz.y)))==21.;
}
bool magpie(float id,out vec3 P,out vec3 F,out float peck){
  float pairId=floor(id/2.),mate=mod(id,2.);
  vec2 cell;vec2 o=cellAt(pairId,21.,10.,cell);
  if(h1(cell.x+.8,cell.y+.1)>.16*layer.w)return false;
  if(mate>.5&&h1(cell.y,cell.x+.33)<.4)return false;
  float s=h1(cell.y+mate,cell.x),hop=1.3+1.9*s,t=seconds+s*17.+mate*.9;
  float n=floor(t/hop),u=fract(t/hop)*hop;
  vec2 anchor=o+21.*vec2(.3+.4*h1(cell.x,cell.y+.4),.3+.4*h1(cell.y,cell.x+.4))+mate*vec2(1.1,.6);
  vec2 a=anchor+2.4*vec2(sin(n*.37+s*6.),cos(n*.29+s*3.));
  vec2 b=anchor+2.4*vec2(sin((n+1.)*.37+s*6.),cos((n+1.)*.29+s*3.));
  float jump=smoothstep(hop-.2,hop,u);
  vec2 xz=mix(a,b,jump);
  P=vec3(xz.x,.02+.16*sin(3.1416*jump),xz.y);
  vec2 heading=normalize(b-a+vec2(.0003));
  F=vec3(heading.x,0.,heading.y);
  peck=smoothstep(.2,.35,u)*(1.-smoothstep(.55,.75,u))*step(.4,fract(n*.618));
  float k=sceneKind(toNdc(vec3(xz.x,0.,xz.y)));
  return k==11.||k==12.||k==64.;
}
// ------------------------------------------------------------ geometry
// Each creature is a handful of tapered strokes. A stroke runs from A to B
// in body space (x side, y up, z forward), widths in the same units.
void place(vec3 P,vec3 F,float scale,vec3 a,vec3 b,float wa,float wb){
  vec3 S=vec3(-F.z,0.,F.x),U=vec3(0.,1.,0.);
  vec3 A=P+(S*a.x+U*a.y+F*a.z)*scale,B=P+(S*b.x+U*b.y+F*b.z)*scale;
  vec2 pa=toNdc(A)*outputSize*.5,pb=toNdc(B)*outputSize*.5;
  vec2 dir=pb-pa;
  float len=length(dir);
  dir=len>.001?dir/len:vec2(1.,0.);
  vec2 perp=vec2(-dir.y,dir.x);
  float px=ppm()*scale;
  float w=max(KIND<2.5?1.5:1.15,(corner.y<.5?wa:wb)*px);
  vec2 end=corner.y<.5?pa-dir*w*.35:pb+dir*w*.35;
  vec2 at=end+perp*corner.z*w*.5;
  gl_Position=vec4(at*2./outputSize,0.,1.);
  stroke=vec2(corner.z,corner.y);
  widthPx=w;
}
void hide(){gl_Position=vec4(2.,2.,2.,1.);tint=vec4(0.);}
void birdStrokes(vec3 P,vec3 F,float W,float k,float flap,vec3 col,float alpha){
  float seg=corner.x,side=seg>2.5?-1.:1.;
  float c=cos(flap),s=sin(flap),c2=cos(flap*1.3),s2=sin(flap*1.3);
  vec3 sh=vec3(.03,0.,.04),wr=sh+vec3(.24*c,.24*s,-.01);
  vec3 tip=wr+vec3(.27*c2,.27*s2,0.)+vec3(0.,0.,-.08);
  if(seg<.5)place(P,F,W*k,vec3(0.,0.,.24),vec3(0.,0.,-.24),.15,.08);
  else if(seg<1.5||(seg>2.5&&seg<3.5))place(P,F,W*k,sh*vec3(side,1.,1.),wr*vec3(side,1.,1.),.16,.12);
  else place(P,F,W*k,wr*vec3(side,1.,1.),tip*vec3(side,1.,1.),.12,.035);
  // Lit like any other surface, then seen through the same air as the city.
  col=col*(.55+.45*sky)+beam*.035*max(0.,sun.y);
  col=mix(col,veil,.12);
  tint=vec4(col,alpha);
}
void main(){
  float id=float(gl_InstanceID);
  kindOut=KIND;
  focal=1.;
  ownDepth=-1e5;
  site=vec3(0.);
  bodyA=vec4(0.);bodyB=vec4(0.);
  vec3 P,F,ink;float W,flap,spec=0.,k;
  if(KIND==1.||KIND==2.){
    vec3 col;float alpha;
    bool ok=KIND==1.?pigeon(id,P,F,W,flap,col,alpha):crow(id,P,F,W,flap,col,alpha);
    if(!ok||alpha<.01||!onScreen(toNdc(P),.05)){hide();return;}
    ownDepth=depthOf(P);focal=sharpAt(P);
    // About four pixels of wingspan for a pigeon and five for a crow at 1080p.
    k=max(1.,(KIND==1.?4.:5.)*outputSize.y/1080./(1.08*W*ppm()));
    birdStrokes(P,F,W,k,flap,col,alpha*layer.y);
    return;
  }
  if(KIND==4.){
    float glow;
    if(id>=200.*layer.w){hide();return;}
    firefly(id,P,glow);
    vec2 ndc=toNdc(P);
    if(corner.x>.5||!onScreen(ndc,.05)){hide();return;}
    ownDepth=depthOf(P);focal=sharpAt(P);
    float core=max(2.6*outputSize.y/1080.,.05*ppm());
    // Out of focus a firefly opens into a faint disc, like the lamp bokeh.
    float r=core*(5.5+9.*(1.-focal));
    vec2 at=ndc*outputSize*.5+vec2(corner.y*2.-1.,corner.z)*r;
    gl_Position=vec4(at*2./outputSize,0.,1.);
    stroke=vec2(corner.y*2.-1.,corner.z);
    widthPx=core/r;
    tint=vec4(vec3(.9,1.,.34),glow*layer.y);
    return;
  }
  if(KIND==5.){
    if(!butterfly(id,P,F,flap,ink)||!onScreen(toNdc(P),.05)){hide();return;}
    ownDepth=depthOf(P);focal=sharpAt(P);
    float k5=max(1.,9.*outputSize.y/1080./(.06*ppm()));
    float seg=corner.x,side=seg>1.5?-1.:1.;
    if(seg>2.5){hide();return;}
    float c=cos(flap),s=sin(flap);
    if(seg<.5)place(P,F,.06*k5,vec3(0.,0.,.2),vec3(0.,0.,-.25),.08,.05);
    else place(P,F,.06*k5,vec3(.03*side,0.,.02),vec3(side*.42*c,.42*s,-.04),.5,.36);
    vec3 col=seg<.5?vec3(.15,.13,.12):ink;
    tint=vec4(col*(.62+.38*sky+.3*beam*max(0.,sun.y)),layer.y);
    return;
  }
  if(KIND==6.){
    if(!dragonfly(id,P,F,ink)||!onScreen(toNdc(P),.05)){hide();return;}
    ownDepth=depthOf(P);focal=sharpAt(P);
    float k6=max(1.,10.*outputSize.y/1080./(.08*ppm()));
    float seg=corner.x;
    if(seg<.5){place(P,F,.08*k6,vec3(0.,0.,.32),vec3(0.,0.,-.6),.07,.035);tint=vec4(ink*(.7+.5*beam*max(0.,sun.y)),layer.y);}
    else{
      float side=mod(seg,2.)<.5?-1.:1.,fore=seg<2.5?1.:-1.;
      float beat=.15*sin(seconds*61.+seg*1.7);
      place(P,F,.08*k6,vec3(.02*side,.02,.12*fore),vec3(side*.55,.04+beat,.12*fore-.07*fore),.16,.1);
      tint=vec4(vec3(.86,.92,.98)*(.7+.4*sky),.42*layer.y);
    }
    return;
  }
  if(KIND==7.){
    if(corner.x>.5){hide();return;}
    vec2 cell;vec2 o=cellAt(id,8.,14.,cell);
    float s=h1(cell.x+.2,cell.y+.9);
    if(s>.42*layer.w){hide();return;}
    float period=17.+31.*h1(cell.y,cell.x),t=seconds+s*97.;
    float n=floor(t/period),age=t-n*period;
    if(age>3.2){hide();return;}
    vec2 xz=o+8.*vec2(h1(cell.x+n,cell.y+.3),h1(cell.y+n,cell.x+.6));
    vec2 ndc=toNdc(vec3(xz.x,0.,xz.y));
    if(!onScreen(ndc,.05)||sceneKind(ndc)!=21.){hide();return;}
    vec3 X=worldAt(ndc*.5+.5,textureLod(sight,ndc*.5+.5,0.).r);
    float R=1.7;
    vec3 C=X+vec3((corner.y*2.-1.)*R,0.,corner.z*R);
    site=C;focal=sharpAt(X);
    bodyA=vec4(X,age);
    gl_Position=vec4(toNdc(C),0.,1.);
    stroke=vec2(corner.y*2.-1.,corner.z);
    tint=vec4(1.);
    return;
  }
  if(KIND==8.){
    float peck;
    if(!magpie(id,P,F,peck)||!onScreen(toNdc(P),.05)){hide();return;}
    ownDepth=depthOf(P+vec3(0.,.1,0.));focal=sharpAt(P);
    float k8=max(1.,10.*outputSize.y/1080./(.45*ppm()));
    // Seen from above: a black back running into the head, white shoulder
    // bars on either side, and a long tail that tips up a little.
    float seg=corner.x,dip=peck*.09;
    vec3 col=vec3(.04,.045,.06);
    float a=layer.y;
    if(seg<.5){place(P*vec3(1.,0.,1.),F,k8,vec3(0.,.0,.15),vec3(0.,0.,-.24),.12,.06);col=vec3(0.);a*=.2;ownDepth=depthOf(P*vec3(1.,0.,1.))-.4;}
    else if(seg<1.5)place(P,F,k8,vec3(0.,.15-dip*1.5,.19+dip*.3),vec3(0.,.13,-.07),.07,.12);
    else if(seg<3.5){float side=seg<2.5?1.:-1.;place(P,F,k8,vec3(.04*side,.15-dip*.6,.06),vec3(.046*side,.14,-.045),.045,.034);col=vec3(.93,.94,.95);}
    else place(P,F,k8,vec3(0.,.13,-.06),vec3(0.,.17,-.36),.05,.03);
    tint=vec4(col*(.6+.4*sky)+beam*.03*max(0.,sun.y),a);
    return;
  }
  hide();
}
`
const fragment=head+/*glsl*/`
in vec2 stroke;
in vec4 tint;
in vec3 site;
flat in float ownDepth,widthPx,kindOut,focal;
flat in vec4 bodyA,bodyB;
out vec4 pigment;
void main(){
  vec2 ndc=gl_FragCoord.xy/outputSize*2.-1.;
  float kind=kindOut;
  if(kind==7.){
    float age=bodyA.w;
    float scene=sceneDepth(ndc);
    if(scene>depthOf(site)+.25)discard;
    float r=length(stroke)*1.7;
    float front=.18+.52*age,back=front*.55;
    float w=.035+.03*age;
    float ring=exp(-pow((r-front)/w,2.))+.6*exp(-pow((r-back)/(w*.8),2.));
    float fade=smoothstep(0.,.15,age)*(1.-smoothstep(1.3,3.2,age));
    float dot0=(1.-smoothstep(.0,.12,r))*(1.-smoothstep(.1,.5,age))*.6;
    vec3 c=mix(vec3(.82,.9,.94)*(.45+.55*sky),vec3(1.,.82,.55),.25*LOWSUN);
    float a=SAT(ring*fade*.34*layer.y+dot0*layer.y*.4)*mix(.3,1.,focal);
    pigment=vec4(c*(.65+.35*(1.-NIGHT))+vec3(0.,0.,0.)*dot0,a);
    if(a<.004)discard;
    return;
  }
  float scene=sceneDepth(ndc);
  if(scene>ownDepth+.05)discard;
  if(kind==4.){
    float r=length(stroke);
    float core=1.-smoothstep(widthPx*.55,widthPx*1.25,r);
    float halo=exp(-r*r*5.)*.5;
    float e=(core+halo)*tint.a*mix(.45,1.,focal);
    pigment=vec4(tint.rgb*e+vec3(.18,.2,.04)*core*tint.a,e);
    return;
  }
  // Strokes soften instead of staying crisp where the tilt-shift lens blurs.
  // Birds are specks; keep a solid core so they do not dissolve.
  float soft=kind<2.5?mix(max(1.2,widthPx*.7),.8,focal):mix(max(1.7,widthPx*.9),1.7,focal);
  float edge=1.-smoothstep(max(0.,1.-soft/widthPx),1.,abs(stroke.x));
  pigment=vec4(tint.rgb,tint.a*edge*mix(kind<2.5?.6:.3,1.,focal));
  if(pigment.a<.004)discard;
}
`
const counts={1:400,2:48,4:200,5:144,6:100,7:196,8:200}
export function critters(painter){
 const {renderer,u}=painter
 const g=new T.InstancedBufferGeometry()
 const corner=[],index=[]
 for(let s=0;s<5;s++){
   const b=s*4
   corner.push(s,0,-1, s,0,1, s,1,-1, s,1,1)
   index.push(b,b+1,b+2,b+2,b+1,b+3)
 }
 g.setAttribute('corner',new T.Float32BufferAttribute(corner,3))
 g.setAttribute('position',new T.Float32BufferAttribute(new Array(60).fill(0),3))
 g.setIndex(index)
 const layer=new T.Vector4(),outputSize=new T.Vector2()
 const material=new T.ShaderMaterial({
   glslVersion:T.GLSL3,transparent:true,depthWrite:false,depthTest:false,side:T.DoubleSide,
   vertexShader:vertex,fragmentShader:fragment,
   uniforms:{...u,layer:{value:layer},outputSize:{value:outputSize},fieldMap:u.field}
 })
 const mesh=new T.Mesh(g,material)
 mesh.frustumCulled=false
 painter.track?.(mesh,g,material)
 const cam=new T.OrthographicCamera(-1,1,1,-1,0,1)
 // Economy mode keeps the cheapest, most telling layers.
 function plan(){
   const span=u.campus.value.z,space=u.space.value,time=u.time.value,weather=u.weather.value
   const day=(space.x-1)*30.44+space.y,minute=space.z
   const night=time.x,light=1-night,rain=weather.x,snow=weather.y,wind=u.air.value.w
   const dry=1-smooth(.04,.2,rain),calm=1-smooth(3.5,6,wind)
   const span1=x=>1-smooth(x*.7,x,span)
   const warm=smooth(95,120,day)*(1-smooth(270,295,day))
   const summer=smooth(140,160,day)*(1-smooth(255,275,day))
   const fireflySeason=smooth(150,165,day)*(1-smooth(236,250,day))
   const evening=Math.max(smooth(1190,1225,minute),1-smooth(110,160,minute))
   // Birds only from high up: they fade in as the camera rises past ~650 m.
   const birds=(1-smooth(.35,.8,night))*(1-smooth(.45,.85,rain))*smooth(620,950,span)
   const ice=Math.max(u.season.value.z*.7,snow)
   return [
     [7,(1-smooth(.35,.6,ice))*span1(170)*(1-.6*rain)],
     [8,light*dry*(1-smooth(.4,.7,snow))*span1(115)],
     [1,birds],
     [2,birds*(1-.5*snow)],
     [5,warm*light*dry*calm*span1(120)],
     [6,summer*u.air.value.z*light*dry*calm*span1(125)],
     [4,fireflySeason*evening*dry*(1-smooth(3.9,4.8,wind))*span1(280)]
   ]
 }
 function draw(){
   if(painter.critterless)return
   const w=renderer.domElement.width,h=renderer.domElement.height
   outputSize.set(w,h)
   const prev=renderer.autoClear
   renderer.autoClear=false;renderer.setRenderTarget(null)
   // Integrated graphics get fewer of everything, by thinning, never by cropping.
   const density=painter.fine?1:.6
   for(const [kind,gain,extra=0] of plan()){
     if(gain<.003)continue
     layer.set(kind,gain,extra,density)
     material.blending=kind===4?T.AdditiveBlending:T.NormalBlending
     g.instanceCount=counts[kind]
     renderer.render(mesh,cam)
   }
   renderer.autoClear=prev
 }
 return {draw,material,plan}
}
