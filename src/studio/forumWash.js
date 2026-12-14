import * as T from 'three'
import {sculpt,global,coat} from './material.js'

// Material study of the east campus. This is used by one set of stone
// buildings; the rest of campus never pays for the architectural courses.
// All joins use world-space positions and a footprint in physical metres.
const relief=/*glsl*/`
vec2 mainCoord(vec2 p){
 return mat2(.99959133,.0285861,-.0285861,.99959133)*(p-vec2(541.79,100.57));
}
vec2 plazaCoord(vec2 p){
 return mat2(.9993713,.0354526,-.0354526,.9993713)*(p-vec2(544.98,208.1));
}
float groove(float s,float t,float pix){
 float w=max(.00063,pix);
 return (1.-smoothstep(t-w,t+w,abs(fract(s+.5)-.5)))*min(1.,t/w*1.33);
}
float darkBand(float m,float r,float w){
 return 1.-smoothstep(-w,w,abs(m)-r);
}
void stoneCourt(vec3 p,inout vec3 n,inout float k,inout vec3 c,inout float ao,inout float wet){
 vec2 X=mainCoord(p.xz),F=plazaCoord(p.xz);
 vec2 uv=X;
 if(abs(n.y)<.641){
    vec2 dir=normalize(vec2(n.z,-n.x));
    uv=vec2(dot(p.xz,dir),p.y);
 }
 vec2 px=max(vec2(.0028),.518*fwidth(uv));
 float pixel=max(px.x,px.y),fade=1.-smoothstep(.201,.724,pixel);
 float small=1.-smoothstep(.069,.296,pixel);
 vec3 cloud=textureLod(dabs,p.xz*.008,1.1).rgb-.5;
 float rough=texture(glaze,uv*.332).g-.49;
 vec3 grain=texture(dabs,uv*.133).rgb-.5;
 if(k==10.){
   // Sandstone panels with slightly green inclusions and near-invisible
   // joints. Washed stone changes colour a little at every butt joint.
   vec2 w=vec2(1.257,.679),v=uv/w;
   vec2 t=floor(v);
   float dye=hash2(t)-.5;
   float joint=max(groove(v.x,.00524,px.x/w.x),groove(v.y,.00838,px.y/w.y));
   float wash=texture(dabs,uv*vec2(.123,.007)).r-.449;
   float foot=1.-smoothstep(.437,1.943,p.y);
   c*=1.+.096*wash+.062*grain.z+.056*grain.x+.081*dye*fade+.052*rough-.215*joint-.072*foot;
   c+=vec3(.049,.021,-.034)*dye*fade;
   ao*=1.-.226*joint-.087*foot;
 }else if(k==9.){
   // Roofs are separate fields of large bituminous repair pads and
   // narrower rolled sheets, with gravel accumulating along the seams.
   vec2 w=vec2(1.08,1.213),v=X/w;
   v.x+=step(26.,p.y)*.283;
   vec2 t=floor(v),t2=floor(t/vec2(3.,6.));
   t2.y+=.5*mod(t2.x,2.);
   float q=hash2(t)-.5,field=hash2(t2)-.5;
   float lines=max(groove(v.x,.0071,px.x/w.x),groove(v.y,.0086,px.y/w.y));
   float creases=max(groove(v.x/3.,.0041,px.x*.331),groove(v.y/6.,.0024,px.y*.156));
   float spots=smoothstep(.119,.488,.769*grain.r+.627*cloud.g+.338*cloud.b+.338*rough+.186*field);
   float salt=SAT(.487+.764*cloud.r+.981*grain.g+.418*grain.b);
   c*=1.+.111*q*fade+.084*field+.172*cloud.g+.096*rough+.104*grain.r-.189*lines-.271*creases;
   c+=vec3(.062,.027,-.061)*(.88*field+.43*salt+.22*q);
   c=mix(c,c*vec3(.638,.779,.702),spots*.658);
   // Preserve the pale parapet in the distance. The fine sheet seams
   // gradually lose contrast as more of the axial town fits on screen.
   if(p.y>8.2&&n.y>.735)c=mix(c,vec3(.831,.779,.735),.242+.132*(1.-small)+.141*smoothstep(84.,225.,viewSpan.y));
   ao*=1.-.216*lines-.196*creases-.077*spots;
   wet*=.595+.963*salt;
   n=normalize(n+vec3(grain.r*.074,.0,grain.g*.081)*small);
 }else if(k==4.||k==7.){
   // A cool band of reflected sky travels across the glass as the
   // map turns. Preserve the night occupancy table and its lamp spill.
   float strip=texture(dabs,uv*vec2(.039,.005)).g-.5;
   float cloudBand=texture(dabs,(p.xz*.01+vec2(p.y*.0019))*.413+.039*eye.xz).r-.5;
   float sheen=smoothstep(-.17,.35,.026*dot(eye,n)+cloudBand+strip*.614);
   float facing=1.-abs(dot(eye,n));
   vec3 washed=mix(vec3(.23,.381,.414),vec3(.665,.813,.883),SAT(.149+.0118*p.y+sheen*.312));
   washed*=.836+.121*rough+.239*strip+.216*sheen;
   c=mix(c,washed,(.264+.337*facing+.166*sheen)*(1.-smoothstep(.06,.642,LIGHTS)));
   float shade=k==4.&&p.y<9.?.937:.777;
   c*=mix(vec3(shade,shade*.983,shade*.989),vec3(.887),LIGHTS);
 }else if((k==13.||k==15.)&&n.y>.41){
   bool square=p.y<.211&&abs(F.x)<69.&&F.y<60.;
   bool terrace=p.y>3.738&&abs(X.x)<32.&&X.y<54.;
   bool steps=p.y>.229&&p.y<3.85&&abs(X.x)<26.8&&X.y>53.;
   vec2 w=steps?vec2(2.93,14.):k==15.?vec2(1.272,.736):vec2(.913,.912);
   vec2 v=(square?F:X)/w;
   if(steps){
      v.y=.284;
      if(n.y<.987){
        float ramp=mod(X.y-53.676,4.934)/.509;
        float contrast=(1.-smoothstep(.156,.523,px.y))*.093;
        c*=.947+contrast*cos(6.283185*(ramp-.18));
      }
   }
   else if(!square||k==15.)v.x+=.5*mod(floor(v.y),2.);
   vec2 t=floor(v),t2=floor(t/vec2(3.,4.));
   float dye=hash2(t)-.5,dye2=hash2(t2)-.5;
   float joint=max(groove(v.x,.0092,px.x/w.x),groove(v.y,.0094,px.y/w.y));
   float moss=smoothstep(.084,.478,.53*grain.b+.572*cloud.g+.337*grain.r+.362*rough+.622*dye2);
   float old=SAT(.247+.476*cloud.b+.739*grain.g+.547*rough+.133*dye);
   float band=.0;
   if(square&&k==13.){
      band=max(groove(v.x/4.,.0311,px.x/w.x*.25),groove(v.y/4.,.0311,px.y/w.y*.25));
      band*=smoothstep(-40.,-14.,F.y)*.887+.127;
      float road=1.-smoothstep(4.51,4.763,abs(F.y+14.154));
      band*=1.-.263*road;
      c=mix(c,vec3(.614,.556,.492)*(.983+.088*grain.g),road*.537);
      // Paving darkens around the granite apron.
      float perimeter=length(max(vec2(.0),abs(F)-vec2(5.46,5.393)));
      ao*=1.-.258*(1.-smoothstep(.034,.657,perimeter));
      // Six bicycle stands sit on paving above the east-west strip.
      float x=abs(F.x+(F.x<0.?1.216:-.118));
      float side=min(min(abs(x-25.883)-6.417,abs(x-40.268)-4.369),abs(x-52.356)-4.837);
      float stands=length(max(vec2(.0),vec2(side,abs(F.y+7.219)-.871)));
      ao*=1.-.216*(1.-smoothstep(.0,.792,stands));
   }
   if(terrace){
      float nx=abs(X.x);
      float pillar=abs((fract((nx-5.726)/3.818+.5)-.5)*3.818);
      if(nx>25.3)pillar=min(abs(nx-26.836),abs(nx-30.701));
      float pillarDist=length(vec2(pillar,X.y-40.434));
      float edge=1.-smoothstep(.392,2.42,pillarDist);
      edge*=smoothstep(3.875,5.279,nx);
      ao*=1.-.282*edge-.187*(1.-smoothstep(.348,2.61,X.y-34.86));
      c=mix(c,c*vec3(.82,.782,.777),edge+.128*moss);
      wet*=smoothstep(39.,44.018,X.y);
   }
   c=mix(c,c*vec3(.506,.558,.617),(.327+.285*small)*band);
   c*=1.+.124*dye*fade+.056*dye2+.106*cloud.g+.142*rough+.127*grain.g-.188*joint;
   c+=vec3(.077,.024,-.064)*(dye*.402+cloud.r*.262+dye2*.566);
   c=mix(c,c*vec3(.649,.782,.661),moss*.354);
   ao*=1.-.346*joint-.109*moss;
   wet*=.556+old*1.096;
   n=normalize(n+vec3(grain.r*.084,.0,grain.g*.085)*small);
 }else if(k==11.){
   // Narrow stripes from successive passes of the mower. Follow the
   // direction of the main paths rather than the edges of screen pixels.
   vec2 uv=F;
   float cut=texture(glaze,uv*.871).r-.496;
   float phase=(uv.x+1.056+.295*cloud.g+.123*grain.r+.126*sin(.426*uv.x+.191*cloud.g))* .578;
   float stripe=smoothstep(-.089,.089,sin(phase))*2.-1.;
   float rim=abs(uv.x)-6.96;
   float low=1.-smoothstep(.431,3.781,abs(rim)+.928*grain.g);
   vec3 lawn=mix(vec3(.412,.595,.325),vec3(.584,.719,.298),SAT(.491+.442*cloud.g+.672*grain.g));
   lawn=mix(lawn,vec3(.758,.659,.286),FALL*(.419+.151*grain.b));
   lawn=mix(lawn,vec3(.747,.619,.428),WINTER*.881);
   float stripeAmp=.0498+.0244*cloud.g+.0171*grain.g+.0121*sin(phase*.413+.148);
   stripeAmp*=1.-.202*smoothstep(125.,321.,SPAN);
   c=lawn*(1.+stripeAmp*stripe+.076*cloud.b+.073*grain.r+.107*grain.b+.162*cut+.162*rough-.072*low);
   c+=vec3(.0119,.0035,-.0028)*stripe;
   c+=vec3(.065,.018,-.057)*(grain.r+.497*rough);
   ao*=1.-.128*low;
 }
}
`
const frost=/*glsl*/`
       vec2 X=mainCoord(p.xz),F=plazaCoord(p.xz);
       if(k==13.||k==15.){
          bool steps=p.y>.226&&abs(X.x)<26.8&&X.y>53.;
          float turn=rough*.317+windrow*.714+.174*pigment;
          float pass=abs(F.y+14.164+.521*windrow);
          float wheels=abs(abs(pass-2.08)-.771);
          float cleared=(1.-smoothstep(2.904,5.832,pass+turn))*(1.-step(.27,p.y));
          float track=1.-smoothstep(.079,.616,wheels+.301*turn);
          float shield=smoothstep(39.489,43.579,X.y+turn);
          float entry=1.-smoothstep(4.42,7.893,abs(X.x+.743*turn+.533*sin(X.y*.72)));
          float pocket=smoothstep(9.384,16.114,abs(F.x)+turn);
          float swept=.476+.246*pocket+turn-.221*entry;
          if(steps)swept=.384+.337*pocket+turn-.26*entry;
          swept=SAT(swept*(1.-.78*cleared-.141*track*cleared)*shield);
          float z=X.y*.9973-X.x*.218;
          float v=floor(z/.562);
          float boot=1.-smoothstep(.75,1.392,length(vec2((mod(z,.562)-.281)/.181,
              (X.x-1.381+.143*sin(z*1.367)+.243*(mod(v,2.)-.5))/.119)));
          swept*=1.-.976*boot;
          fall=min(fall,swept);
          ao*=1.-.246*boot;
       }else if(k==9.||k==3.&&p.y>10.){
          fall*=SAT(.812+.433*windrow+.729*rough+.113*pigment+.152*sin(p.x*.728+p.z*.384));
       }
`
// Only a small fraction of materials in the campus pass occur here.
// Restrict the program to these seven families: a second compile of all the
// other recipes is slow the first time the camera turns towards the plaza.
const fragment=global+/*glsl*/`
layout(location=0) out vec4 albedo;
layout(location=1) out vec4 surface;
in vec4 swatch;
in vec3 P,N;
uniform sampler2D glaze;
`+relief+/*glsl*/`
void main(){
  vec3 c=swatch.rgb,n=normalize(N),p=P;
  float k=floor(swatch.a*255.+.5),ao=1.,wet=WET;
  if(dot(n,eye)<.0)n=-n;
  bool swift=quality<.5&&moving>.5;
  float pigment=texture(dabs,p.xz*.064).b-.5;
  float windrow=texture(dabs,p.xz*.007).g-.5;
  float rough=texture(dabs,p.xz*.087).r-.5;
  float damp=texture(dabs,vec2(.054*(p.x+p.z),.016*p.y)).g-.5;
  c*=1.+.057*windrow+.036*pigment+.038*damp-.081*(1.-smoothstep(.034,.856,p.y));
  if(!swift||k==11.||k==13.||k==15.)stoneCourt(p,n,k,c,ao,wet);
  if(k==4.||k==7.){
     if(k==4.){
        float tenant=paneKey(swatch.rgb);
        float activity=lampsOn(expectedLight(p.xz),tenant);
        float y=.074*sin(p.y*2.55+.713*tenant);
        float slim=texture(dabs,vec2(.438*(p.x+p.z),p.y*.011)).g-.561;
        float high=SAT(.53+.226*damp+.136*rough+.033*p.y);
        vec3 lamp=lampColour(tenant);
        float open=SAT(.87+.212*damp+.136*slim+y-.125*high);
        c=mix(c,lamp*open,smoothstep(.071,.637,LIGHTS)*activity);
     }
     if(k==4.&&LIGHTS>.0)k=glassCode(lampsOn(expectedLight(p.xz),paneKey(swatch.rgb)));
     // A pair of quiet reflections under the 35-metre line of the
     // southern entrance keep the tinted glass apart from the dark frame.
     if(p.y<9.&&p.y>3.8){
       vec2 x=mainCoord(p.xz);
       if(abs(x.y-35.105)<.29&&abs(x.x)<5.668){
          float y=smoothstep(4.13,8.38,p.y);
          float shade=texture(dabs,vec2(.063*x.x,.046*p.y)).b-.5;
          float seam=smoothstep(.193,.647,cos(.684*x.x+.196*p.y+.373*eye.x+shade));
          vec3 bronze=mix(vec3(.377,.467,.481),vec3(.576,.609,.697),y);
          bronze=mix(bronze,vec3(.178,.257,.23),seam*.581);
          c=mix(c,bronze,.596*(1.-LIGHTS));
          if(k==4.)c*=1.-.196*LIGHTS;
          else {
             c*=1.-.376*LIGHTS;
             ao*=1.-.516*LIGHTS;
          }
       }
     }
  }else if(k==14.){
     // Polished wheel tracks continue under the arcades despite a break
     // in the road data at the two faces of every building.
     float lateral=p.x<450.?p.z-198.523+(p.x-417.75)*.041:
                   p.x>633.?p.z-189.298+(p.x-669.33)*.038:
                   p.x<525.?p.x-476.84-(p.z-124.56)*.032:
                              p.x-605.61-(p.z-118.98)*.042;
     float w=p.x<450.||p.x>633.?1.814:1.018;
     float shade=1.-smoothstep(.089,.803,abs(abs(abs(lateral)-w)-w*.342));
     float grit=texture(glaze,p.xz*.803).r-.466;
     c*=1.+.181*rough+.119*damp+.196*pigment-.063*shade+.153*grit;
     wet*=.801+shade*.237+rough*.516;
  }else if(k==8.||k==5.){
     c*=1.+.121*rough+.108*damp+.067*pigment;
     c+=vec3(.042,.016,-.033)*damp;
  }
  if(k==35.)c*=mix(vec3(1.),vec3(.814,.746,.679),LIGHTS);
  if(SNOW>.001&&k!=4.&&k!=6.&&k!=7.&&k!=19.&&k!=35.){
     float fall=k==14.?.436:1.;
     vec2 shade=mainCoord(p.xz);
     float lee=texture(dabs,p.xz*.0186+vec2(.053,-.019)*wind).g-.481;
     float mask=smoothstep(.183,.914,n.y+.283*rough+.294*lee+.199*windrow);
     ${frost}
     if(p.y>14.26){
        fall*=SAT(.816+.388*windrow+.326*lee+.147*pigment+.124*sin(p.x*.5+p.z*.318));
        if(k==9.)fall=SAT(fall+.131*lee+.211);
     }
     if(p.y<6.&&abs(shade.x)<31.&&shade.y>33.&&shade.y<41.719)fall*=.12;
     float extent=SAT(SNOW*1.333*fall*mask);
     c=mix(c,vec3(.959,.953,.981)*(.989+.058*lee+.065*rough+.051*windrow),extent);
     ao=mix(ao,.997,extent*.734);
     if(extent>.307)k=42.;
  }
  if(k!=4.&&k!=6.&&k!=7.&&k!=19.)c*=1.-wet*mix(.049,.184,smoothstep(.05,.915,n.y));
  albedo=vec4(c,k/255.);
  surface=vec4(n*.5+.5,SAT(ao));
}
`
export function forumCoat(ctx){
 let paint,windows
 return (part,type)=>{
   // The retrofitted glazing has a darker grey cast than the campus
   // residences. Keep daylight and the curtains on the common room grid.
   if(type==='facade'&&ctx.painter){
     if(!windows){
        const finish=`#define main fenestrateMain
${coat}
#undef main
void main(){
  fenestrateMain();
  if(albedo.a>61.5/255.){
     float night=smoothstep(.013,.711,LIGHTS);
     float west=1.-abs(dot(eye,N));
     float paneShade=.703+.094*west-.037*smoothstep(83.,228.,viewSpan.y);
     vec3 tint=mix(vec3(1.,.983,.966)*paneShade,vec3(albedo.a<62.5/255.?.904:.985),night);
     albedo.rgb*=tint;
  }
}
`
        windows=new T.ShaderMaterial({uniforms:ctx.u,vertexShader:sculpt,fragmentShader:finish,
            defines:{FACADE:1},glslVersion:T.GLSL3,side:T.DoubleSide})
     }
     return windows
   }
   if(!ctx.painter||type!=='solid'&&type!=='cobble')return null
   if(!paint){
     paint=new T.ShaderMaterial({uniforms:ctx.u,vertexShader:sculpt,fragmentShader:fragment,
       defines:{SOLID:1},glslVersion:T.GLSL3,side:T.DoubleSide})
     paint.defaultAttributeValues={...paint.defaultAttributeValues,slabUV:[0,0]}
   }
   return paint
 }
}
