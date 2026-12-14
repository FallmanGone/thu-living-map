import {streetField,streets} from './streetWash.js'
import {gateSnow,gateContact} from './gateCoat.js'
import {tiles} from './tiles.js'
import {reading} from './night.js'
import {envelope} from './envelope.js'
// The surface pass writes pigments, normals, roughness class and hand-painted shelter.
import {mown} from './commonsCut.js'
// Camera and lighting are deliberately separate so that the paper miniature can be re-lit.
export const global=/*glsl*/`
${reading}
uniform highp vec4 distanceAir;
// x evening side (0 morning, 1 evening), y morning haze, z low sun, w deep night
uniform highp vec4 mood,toneLo,toneHi;
uniform highp vec4 time,weather,climate,season,air,campus,space;
uniform highp vec3 ink,sky,beam,veil,dome,sun,eye,rightV,upV,focus;
uniform highp vec2 viewSpan,res,wind,advection;
uniform float quality,seconds,moving;
uniform vec4 probe,probe2,grove,treeMix;
uniform sampler2D groveHeight;
#define NIGHT time.x
#define LOWSUN time.y
#define LIGHTS time.z
#define WINDOWS time.w
#define RAIN weather.x
#define WET climate.x
#define PUDDLES climate.y
#define STORM climate.w
#define SNOW weather.y
#define FOG weather.z
#define CLOUDS weather.w
#define LEAF season.x
#define FALL season.y
#define WINTER season.z
#define BLOOM season.w
#define SPAN campus.z
#define SAT(v) clamp(v,0.,1.)
float hash2(vec2 p){
 vec3 p3=fract(p.xyx*vec3(.1031,.11369,.13787));
 p3+=dot(p3,p3.yzx+19.19);
 return fract((p3.x+p3.y)*p3.z);
}
// Material IDs are integers. Spread the transition over a shallow layer
// of fixed, centimetre-sized patches so an entire flat roof or path never
// changes its lighting model in a single frame.
bool coveredBySnow(float amount,vec3 p){
 if(amount<.036||amount>.322)return amount>.322;
 return amount>.036+.286*hash2(floor(p.xz*15.));
}
vec3 worldAt(vec2 uv,float z){
 vec2 d=viewSpan*(uv-.5);
 return focus+rightV*d.x+upV*d.y+eye*(1900.-z*3800.);
}
uniform sampler2D dabs;
// The cached wallpaper and both live film passes share the same weather
// clock. A distant sheet flash rolls through one cloud, then dies away.
vec3 passingWeather(vec3 col,vec2 uv){
   // Project a moving cloud deck through the current orthographic view.
   // The same deck continues across the frame cached for wallpaper use.
   if(SPAN>143.&&NIGHT<.995){
      vec2 across=(uv-.5)*viewSpan;
      vec2 at=focus.xz+rightV.xz*across.x+upV.xz*across.y;
      at-=eye.xz*(focus.y+upV.y*across.y-17.)/max(.23,eye.y);
      vec2 pos=at-wind*seconds*(3.69+.418*air.w);
      vec3 drift=textureLod(dabs,mat2(.847,.489,-.617,.927)*pos*.000076,.231).rgb;
      float shape=drift.g*.414+.586*drift.b;
      float blade=smoothstep(143.,521.,SPAN)*(1.-NIGHT);
      float shadow=(smoothstep(.417,.649,shape)-.286)*(.174+.231*CLOUDS)*(1.-.828*CLOUDS);
      col*=vec3(1.)-vec3(1.062,.923,.596)*blade*shadow;
      if(SPAN>469.){
        // An occasional wisp crosses between the camera and the city.
        // Motion and width are in map metres. No screen-fixed sprites.
        vec2 high=at+vec2(212.,51.)-wind*seconds*(7.49+.587*air.w);
        vec2 q=mat2(.861,-.504,.504,.861)*high*vec2(.000053,.000201);
        vec3 a=textureLod(dabs,q,.1).rgb;
        float dust=textureLod(dabs,q*vec2(.715,1.4)+a.gb*.033,.7).g;
        float tail=smoothstep(.651,.893,.3*a.g+.389*a.b+.311*dust);
        float thin=smoothstep(469.,761.,SPAN)*tail*(.151+.179*CLOUDS);
        vec3 silk=mix(vec3(.961,.949,.961),vec3(1.,.711,.552),LOWSUN*.922);
        col=mix(col,silk,thin*blade);
      }
   }
   if(STORM>.001){
      float episode=floor(seconds/21.);
      float seed=hash2(vec2(episode,19.73));
      float age=mod(seconds,21.)-3.1-13.8*seed;
      float pulse=smoothstep(-.21,0.,age)*(1.-smoothstep(.012,.76,age));
      float spread=1.-.64*length(uv-vec2(seed,.86));
      float light=STORM*pulse*spread*(.086+.052*NIGHT);
      col+=vec3(.63,.82,1.)*light*(1.-.67*col);
   }
   if(FOG>.37){
      vec2 breeze=uv*vec2(.238,.163)+focus.xz*.00041-advection*.001;
      float mist=textureLod(dabs,breeze,0.).b;
      float veilAmount=smoothstep(.37,.91,FOG)*(.023+.091*uv.y)*mist;
      col=mix(col,veil,veilAmount);
   }
   return col;
}
${streetField}
vec3 grain(vec2 p){return texture(dabs,p).xyz;}
float noiseAt(vec2 p){return texture(dabs,p*.00982).g;}
vec2 mapUV(vec2 p){return clamp(.5+p/2560.,vec2(.001),vec2(.999));}
`
// Wind scours the copper cap and the lower courses of the clay valleys.
// Return a coverage field and the raised seam. Both surfaces have to use
// the same footprint or the lower one will shine through the crest.
const windScour=/*glsl*/`
vec2 drift(vec3 p,float grain) {
   vec2 xz=mat2(.998578,.053315,-.053315,.998578)*(p.xz-vec2(-147.47,-92.99));
   xz.y+=1.42;
   if(p.y<14.3||max(abs(xz.x),abs(xz.y))>17.2)return vec2(1.,0.);
   float drift=.31*sin(dot(xz,vec2(1.3,.89)))+.186*cos(dot(xz,vec2(.531,2.546)))+.084*sin(dot(xz,vec2(4.03,2.37)))+.27*grain;
   float radius=length(xz);
   if(p.y>23.5&&radius<9.04){
      float a=atan(xz.x,xz.y)*7.639437268;
      float t=abs(fract(a+.5)-.5);
      float side=SAT(.47+.5*xz.y/8.79-.37*xz.x/8.79);
      float banks=.34*sin(a*.5235988-.936)+.211*cos(a*1.417+.245);
      float plate=hash2(vec2(floor(a+24.),1.529))-.5;
      float v=8.492-.59*side-radius+drift*.596+banks*.838+plate*.365;
      float crest=(1.-smoothstep(.046,.147,t))*smoothstep(1.8,6.1,radius);
      float edge=smoothstep(-1.152,.937,v-.031*crest);
      edge=SAT(edge+.143*(hash2(vec2(floor(a+24.),floor(asin(min(1.,radius/11.23))*10.4)))-.5));
      return vec2(edge,crest);
   }
   if(p.y<20.1&&p.y>14.41){
      float flank=min(abs(xz.x),abs(xz.y));
      float run=max(abs(xz.x),abs(xz.y));
      // The northern trough and the valleys retain deep banks. Exposed
      // courses on the west- and south-facing pitches thaw in patches.
      bool across=abs(xz.x)>abs(xz.y);
      float side=across?(xz.y>0.?1.:.079):(xz.x<0.?.427:.193);
      float d=across?xz.x:xz.y;
      float melt=.862+.366*cos(.927*d-.376)+.27*cos(2.122*d+.632*flank);
      float lee=smoothstep(10.962,12.392,run)*(1.-smoothstep(14.882,16.644,run));
      float tile=hash2(floor(xz*vec2(2.46,2.46)));
      float gap=8.724-flank+.821*drift+tile*.195-2.076*side*lee*melt;
      float width=smoothstep(14.621,14.981,p.y);
      float powder=smoothstep(-1.223,1.189,gap);
      return vec2(mix(1.,powder,width),0.);
   }
   return vec2(1.,0.);
}
`
export const sculpt=global+windScour+/*glsl*/`
#ifdef CROWN
in vec2 brush;
out vec2 vBrush;
#endif
#ifdef BOUGH
 in vec3 shoot;
 in float importance;
 in vec4 stamp;
 out vec2 inkUV;
#endif
#ifdef LITTER
 in vec4 touch;
 out vec4 fleck;
#endif
#ifdef POWDER
 in float depthOfSnow;
#endif
in vec4 paint;
#if defined(SOLID) || defined(COBBLE)
 in vec2 slabUV;
 out vec2 course;
#endif
out vec4 swatch;
out vec3 N;
out vec3 P;
#if defined(CROWN) || defined(SPROUT) || defined(BOUGH) || defined(PITH)
 in vec4 touch;
 out vec4 stroke;
#endif
#ifdef FACADE
 in vec4 coord,pane,frameColor;
 in float siteSeed;
 out vec4 uvPane,trim,glassTint;
 flat out float wallId;
#endif
#ifdef SIGN
 in vec2 coord;
 out vec2 letters;
#endif
void main(){
 #ifdef CROWN
 vBrush=brush;
 #endif
 P=position; N=normal;
 #ifdef POWDER
   vec2 frost=drift(P,0.);
   float thick=depthOfSnow*smoothstep(.146,.88,SNOW);
   float phase=smoothstep(.525,.964,frost.x);
   P.y+=(thick*(1.-.443*frost.y)+.091)*phase-.091;
 #endif
 swatch=paint;
 #if defined(SOLID) || defined(COBBLE)
   course=slabUV;
 #endif
 #ifdef USE_INSTANCING
   P=(instanceMatrix*vec4(position,1.)).xyz;
   N=mat3(instanceMatrix)*normal;
   #ifdef BOUGH
      vec3 axis=mat3(instanceMatrix)*shoot;
      float dyed=hash2(floor(instanceMatrix[3].xz*17.42))-.5;
      swatch.rgb+=vec3(.124,.062,-.037)*dyed;
      vec3 lateral=vec3(viewMatrix[0].x,viewMatrix[1].x,viewMatrix[2].x);
      vec3 vertical=vec3(viewMatrix[0].y,viewMatrix[1].y,viewMatrix[2].y);
      vec3 gaze=vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z);
      float s=length(axis);
      float amount=floor(paint.a*255.+.5);
      // Only the ranked crown cards carry one direction and score per
      // primitive. On meadow sprays the tips can have different normals.
      if(quality<.5&&moving>.5&&amount!=28.&&importance<.999){
         float cone=dot(gaze,N)/s;
         float foliage=amount==29.?1.:max(LEAF,.252*SNOW);
         float value=importance-.326*max(.0,.061-cone);
         float minScore=(amount==29.?.344:.446)*mix(.29,1.,foliage);
         if(foliage<.003||cone<-.561||value<minScore){
            gl_Position=vec4(2.,2.,2.,1.);
            return;
         }
      }
      vec3 outward=axis/s;
      float bearing=dot(outward,gaze);
      vec3 start=outward-bearing*gaze;
      float se=touch.z*6.2832;
      vec3 fallback=lateral*cos(se)+vertical*sin(se);
      vec3 travel=normalize(start+fallback*.221+vertical*.17);
      vec3 across=normalize(cross(travel,gaze));
      float stride=.73+.27*(1.-abs(bearing));
      float taper=amount==20.||amount==25.?.894+.106*LEAF:1.;
      P+=taper*s*((stamp.x*across*1.084+stamp.y*(travel*stride+gaze*bearing*.373))*probe2.x);
      inkUV=stamp.zw*vec2(1.,.5);
   #endif
 #endif
 #ifdef FACADE
   uvPane=coord;trim=frameColor;glassTint=pane;wallId=siteSeed;
 #endif
 #ifdef SIGN
   letters=coord;
 #endif
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 #ifdef PITH
   // Recess just the opaque backing by about 40 cm in this orthographic
   // camera so that layers of actual leaf silhouettes stay in front.
   if(moving>.5&&quality<.5)gl_Position.z+=.000211;
 #endif
 #ifdef LITTER
    fleck=touch;
    float coverage=.097+.986*FALL*FALL+.226*WINTER+.409*BLOOM;
    if(touch.z>coverage*(1.-SNOW*.958))gl_Position=vec4(2.,2.,2.,1.);
 #endif
 #if defined(CROWN) || defined(SPROUT) || defined(BOUGH) || defined(PITH)
    stroke=touch;
    float k=floor(paint.a*255.+.5);
    float coverage=LEAF;
    if(k==28.)coverage=.33+.67*LEAF;
    if(k==30.)coverage=SAT(.12+.97*LEAF-.82*FALL);
    if(k==20.||k==25.||k==28.||k==30.){
      // Per-vertex tint is never a clipping key. Holding just part of
      // a triangle on screen created long streaks in winter reflections.
      float bare=(k==20.||k==25.)?.634:k==30.?0.:.736;
      #ifdef BOUGH
      if((k==20.||k==25.)&&importance<.999)bare=.271+.407*touch.x+.234*touch.y;
      #endif
      if(touch.z>max(coverage,SNOW*bare))gl_Position=vec4(2.,2.,2.,1.);
    }
 #endif
}
`
// The thin first covering is already painted onto the real tiles. Let the
// raised layer break through in windrows. Its silhouette and shadow use the
// same fixed grain in world metres, including the retreat at district scale.
const snowRelief=/*glsl*/`
#ifdef POWDER
bool bareTile(vec2 p){
   float depth=smoothstep(.213,.84,weather.y)*(1.-smoothstep(103.,155.,campus.z));
   if(depth<=0.||depth>=1.)return depth<=0.;
   vec3 speck=textureLod(dabs,p*.0423,0.).rgb;
   float drift=textureLod(dabs,p*.0067,0.).g;
   float bank=dot(speck,vec3(.263,.278,.177))+.282*drift;
   return bank>depth;
}
#endif
`
export const shadowInk=/*glsl*/`
#ifdef POWDER
in vec3 P;
uniform highp vec4 weather,campus;
uniform sampler2D dabs;
#endif
${snowRelief}
#ifdef CROWN
in vec2 vBrush;
#endif
#ifdef BOUGH
 in vec2 inkUV;
 uniform sampler2D sprigs;
#endif
void main(){
 #ifdef POWDER
 if(bareTile(P.xz))discard;
 #endif
 #ifdef CROWN
 if(dot(vBrush,vBrush)>1.)discard;
 #endif
 #ifdef BOUGH
 vec4 st=texture(sprigs,inkUV);
 if(st.a<.42)discard;
 #endif
}
`
export const coat=global+windScour+snowRelief+/*glsl*/`
uniform vec4 mirrorInfo;
layout(location=0) out vec4 albedo;
layout(location=1) out vec4 surface;
#ifdef CROWN
in vec2 vBrush;
#endif
#ifdef BOUGH
 in vec2 inkUV;
 uniform sampler2D sprigs;
#endif
in vec4 swatch;
in vec3 P,N;
uniform sampler2D contact,field,glaze;
#ifdef LITTER
 in vec4 fleck;
#endif
#if defined(CROWN) || defined(SPROUT) || defined(BOUGH) || defined(PITH)
 in vec4 stroke;
#endif
#ifdef FACADE
 in vec4 uvPane,trim,glassTint;
 flat in float wallId;
#endif
#ifdef SIGN
 uniform highp sampler2DArray paper;
 in vec2 letters;
#endif
float join(float x,float w,float f){return (1.-smoothstep(w-f,w+f,abs(fract(x+.5)-.5)))*(1.-smoothstep(.14,.51,f));}
vec3 leafColour(vec3 base,float k,float rnd,float tip){
  float needle=float(k==29.);
  float grass=float(k==28.);
  float flower=float(k==30.);
  vec3 ochre=mix(vec3(.76,.199,.067),vec3(1.,.62,.143),SAT(rnd*1.42-.12));
  if(k==25.)ochre=mix(vec3(.969,.492,.068),vec3(1.,.813,.226),rnd);
  float l=dot(base,vec3(.219,.664,.117));
  ochre*=.59+.618*l+.134*tip;
  vec3 c=mix(base,ochre,FALL*(.76+.24*rnd)*(1.-.874*needle-.27*grass)*(1.-flower));
  c=mix(c,vec3(.501,.394,.286)*(.63+.635*l),WINTER*(1.-.92*needle)*(.65+.24*grass)*(1.-SNOW));
  c=mix(c,vec3(.79,.88,.394),BLOOM*(1.-needle)*.221*(1.-flower));
  if(rnd>.868&&k==20.)c=mix(c,vec3(1.,.756,.801)*(.708+.53*l),BLOOM*.93);
  return c;
}
vec3 stonePattern(vec2 uv,vec3 c,float k,inout float ao,inout vec3 n,vec3 axis){
   bool brick=k==1.;
   bool tile=k==2.;
   vec2 stepSize=brick?vec2(.523,.219):tile?vec2(.421,.386):k==15.?vec2(.918,.604):vec2(1.211,.875);
   vec2 q=uv/stepSize;
   vec2 fw=max(fwidth(q)*.546,vec2(.003));
   if(brick||tile||k==15.)q.x+=.5*mod(floor(q.y),2.);
   float cut=hash2(floor(q));
   vec2 f=fract(q);
   float fade=1.-smoothstep(.32,1.08,max(fw.x,fw.y));
   float seam=max(join(q.x,.0145,fw.x),join(q.y,.026,fw.y));
   float m=(cut-.5)*(tile?.227:brick?.131:.107);
   vec2 a=step(vec2(.5),f)*2.-1.;
   vec2 lip=(1.-smoothstep(vec2(.019),vec2(.073),min(f,1.-f)))*a;
   n=normalize(n+(axis*lip.x*.347+normalize(cross(axis,n))*lip.y*.28)*fade);
   float offset=m*fade;
   if(tile){
     offset+=.06*join(q.x+.216,.081,fw.x);
     offset-=.15*join(q.y-.059,.074,fw.y);
   }
   c+=vec3(.109,.067,.039)*seam*float(brick);
   ao*=1.-seam*(brick?.091:.221);
   return c*(1.+offset)+vec3(.031,-.007,-.022)*m;
}
float boxMask(vec2 p,vec2 size,vec2 f){
 vec2 t=smoothstep(-f,f,size-abs(p));
 return t.x*t.y;
}
${envelope}
${tiles}
${streets}
void main(){
 #ifdef CROWN
 if(dot(vBrush,vBrush)>1.)discard;
 #endif
 #ifdef BOUGH
 vec4 st=texture(sprigs,inkUV);
 if(st.a<.42)discard;
 #endif
 vec3 c=swatch.rgb;
 float code=floor(swatch.a*255.+.5), k=mod(code,32.);
 vec3 n=normalize(N);
 vec3 p=P;
 float ao=1.;
 float wet=WET;
 #if defined(CROWN) || defined(SPROUT) || defined(BOUGH) || defined(PITH)
   c=leafColour(c,k,stroke.w,stroke.y);
   float f=SAT(stroke.y*.431+stroke.x*.298+n.y*.365+stroke.z*.169);
   c=mix(c,vec3(.937,.92,.892)*(.96+.067*stroke.z),SNOW*smoothstep(.431,.793,f));
   ao=(.43+.57*stroke.x)*(.816+.191*stroke.y);
   #ifdef PITH
      k=k==29.?39.:38.;
      vec2 paperAxis=vec2(p.x+.503*p.z,p.y-.81*p.z)*.0788;
      float near=texture(glaze,paperAxis).r-.404;
      vec2 lower=vec2(.625*p.x-p.z,p.x*.462+p.z*.194+.583*p.y)*.104;
      float far=texture(glaze,lower).r-.404;
      float mottling=abs(near)>.063?near:far*.861;
      n=normalize(n+vec3(.268,.37,-.184)*mottling);
      ao=SAT(.127+.823*stroke.x+.773*mottling);
   #elif defined(BOUGH)
      if(k==20.||k==25.){
         float frost=SNOW*(1.-LEAF);
         vec3 old=mix(vec3(.332,.197,.147),vec3(.769,.465,.185),stroke.w)*(.674+.413*stroke.x);
         // Frost follows the upward combs on the twigs, leaving the lower
         // shelter and a little dry ochre visible just under each shelf.
         float rime=smoothstep(-.126,.398,f+.031*st.r-.044*stroke.z);
         vec3 ice=mix(old,vec3(.961,.954,.992),rime);
         c=mix(c,ice,smoothstep(.067,.72,frost));
      }
      if(k==29.){
         float rime=smoothstep(.263,.581,.409*stroke.y+.327*stroke.x+.386*n.y+.047*stroke.z+.031*st.r);
         c=mix(c,vec3(.919,.948,1.),SAT(SNOW*1.267*rime));
      }
      k=k==29.?39.:38.;
      ao=SAT(.052+.852*stroke.x+.082*st.g+.126*(st.r-.741));
   #elif defined(CROWN)
      k=k==29.?36.:k==25.?37.:32.;
   #else
      k=33.;
   #endif
 #else
   if(mirrorInfo.x<-.5&&P.y<-.053&&k!=8.&&k!=26.)discard;
   if(dot(n,eye)<0.)n=-n;
   float axisZ=step(abs(n.x),abs(n.z));
   vec3 axis=vec3(axisZ,0.,1.-axisZ);
   if(k==1.&&abs(n.y)<.118)axis=normalize(vec3(n.z,0.,-n.x));
   vec2 wall=vec2(dot(axis,p),p.y);
   vec2 coord=n.y>.6?p.xz:wall;
   #ifdef SOLID
   #ifndef LOCAL_COURT
   if(code>=32.)c=roofing(course,c,k,code,n,ao);
   else
   #endif
   if(k==1.||k==2.)c=stonePattern(k==1.?wall:axisZ>.5?p.xz:p.zx,c,k,ao,n,axis);
   #endif
   #if defined(SOLID) && !defined(LOCAL_COURT)
   // While moving at the integrated setting, skip fine pigment and curtain
   // texture reads. Keep the same window occupancy, brick pattern and roof
   // wind field. The cleared lane and footprints require the full pass.
   if(moving>.5&&quality<.5&&!(SNOW>.001&&(k==13.||k==15.||k==8.&&p.y<2.6))){
      c*=1.-.097*(1.-smoothstep(.02,1.42,p.y));
      if(k==4.||k==7.){
        float high=SAT(.349+.035*p.y);
        vec3 reflection=mix(vec3(.139,.201,.233),vec3(.419,.554,.615),high);
        c=mix(c,reflection,.54);
        if(k==4.&&LIGHTS>.0){
           float seed=paneKey(swatch.rgb);
           float occupant=lampsOn(expectedLight(p.xz),seed);
           k=glassCode(occupant);
           vec3 lamp=lampColour(seed);
           lamp*=.931;
           c=mix(c,lamp,smoothstep(.002,.548,LIGHTS)*occupant);
        }
      }else if(SNOW>.001&&k!=6.&&k!=19.){
         bool clay=k==9.||k==2.;
         float mask=clay?smoothstep(.052,.573,n.y):smoothstep(.238,.859,n.y);
         bool angled=(clay||k==3.)&&p.y>14.3;
         if(clay)n=normalize(mix(n,vec3(0.,1.,0.),.316*SNOW*mask));
         if(angled){
            vec2 crust=drift(p,0.);
            mask*=crust.x*(1.-.092*crust.y)*.792;
         }
         float extent=SAT(SNOW*1.338*mask);
         c=mix(c,vec3(.938,.938,.959),extent);
         ao=mix(ao,.993,extent*.86);
         if(coveredBySnow(extent,p)){k=angled&&extent<.941?43.+floor(extent*18.):42.; ao=mix(ao,1.,.346*extent);}
      }
      if(k!=4.&&k!=6.&&k!=19.&&k<62.)c*=1.-wet*mix(.048,.17,smoothstep(.05,.92,n.y));
      albedo=vec4(c,k/255.);surface=vec4(n*.5+.5,SAT(ao));return;
   }
   #endif
   float hue=texture(dabs,coord*.00377).g-.5;
   float pigment=texture(dabs,coord*.068).b-.5;
   #ifdef SIGN
     if(textureGrad(paper,vec3(fract(letters.x),letters.y,floor(letters.x)),dFdx(letters),dFdy(letters)).r<.41)discard;
     k=35.;
   #elif defined(FACADE)
     fenestration(p,axis,wall,floor(code/32.),pigment,hue,c,n,k,ao);
   #elif defined(GROUND)
     vec4 street=streetAt(p.xz);
     vec3 f=texture(field,mapUV(p.xz)).rgb;
     vec3 margin=texture(contact,p.xz/2400.+.5).rgb;
     float frame=1.-smoothstep(1185.,1199.,max(abs(p.x),abs(p.z)));
     margin*=frame; f*=1.-smoothstep(1261.,1279.,max(abs(p.x),abs(p.z)));
     // The road mask records the old road edge underneath every
     // parcel. A raised asphalt apron has its own surveyed kerbs.
     // With the old mask the joint turned into a black line running
     // across the newly laid road. Keep wheel tracks and aggregate.
     if(k==14.&&p.y>.101){street.x=1.;margin.g=0.;}
     float edge=smoothstep(.544,.968,margin.g);
     vec2 u=mat2(.998,.058,-.058,.998)*p.xz;
     float area=texture(dabs,p.xz*.00137).b-.5;
     float fleck=texture(dabs,p.xz*.017).g-.5;
     if(k==11.||k==12.){
       vec3 fresh=vec3(.611,.722,.329);
       vec3 shaded=vec3(.317,.552,.297);
       float dark=SAT(.195+f.g*.512+margin.b*.516+hue*.38+area*.365+fleck*.17);
       c=mix(fresh,shaded,dark);
       c=mix(c,vec3(.853,.531,.216),FALL*SAT(.472+.43*hue+area*.31));
       vec3 stubble=mix(vec3(.769,.661,.413),vec3(.51,.46,.308),SAT(.198+.921*dark-.425*area));
       c=mix(c,stubble,WINTER*.931);
       c=mix(c,vec3(.65,.47,.286),SAT(edge*.74+margin.r*.412-.367*fleck));
       float thin=texture(glaze,p.xz*.181).r-.52;
       float mote=texture(glaze,p.xz*.491).r-.52;
       c*=.982+area*.184+fleck*.132+pigment*.093+thin*.202+mote*.213;
       c+=vec3(.08,.017,-.054)*(thin+.452*area);
       ${mown}
       ao*=1.-margin.b*.136-edge*.23;
     }else if(k==13.||k==15.)c=stonePattern(u,c,k,ao,n,vec3(1.,0.,0.));
     else if(k==14.)c*=1.+.107*fleck+.11*area-.17*edge;
     c*=1.+hue*.072+fleck*.039;
     ao*=1.-margin.r*.48-f.r*.123;
     wet*=SAT(.734+.71*fleck+.45*hue+.23*edge);
     outdoors(p,u,k,street,margin,c,n,ao,wet);
   #elif defined(WATER)
     k=21.;
   #else
     #if !defined(COBBLE) && !defined(LITTER) && !defined(POWDER)
     #ifndef SOLID
     if(k==1.||k==2.)c=stonePattern(k==1.?wall:axisZ>.5?p.xz:p.zx,c,k,ao,n,axis);
     else
     #endif
     if(k==20.||k==25.||k==28.||k==29.||k==30.){
       c=leafColour(c,k,hash2(floor(p.xz*.36)),SAT(p.y));
     }else if(k==5.){
       c*=1.+.078*(texture(dabs,wall*vec2(.44,.014)).g-.5);
     }
     #endif
     c*=1.+hue*.087+pigment*.052;
     #ifdef SOLID
       if(k==8.||k==9.||k==1.){
          vec2 uv=n.y>.54?p.xz:wall;
          vec3 brush=texture(dabs,uv*.0186).rgb-.5;
          float salt=texture(glaze,uv*.22).r-.516;
          float spot=texture(dabs,uv*.152).b-.51;
          float streak=texture(dabs,uv*vec2(.173,.007)).g-.51;
          // Broken, lime-rich edges, rusty iron wash and the green bloom
          // at the lower end of each course. Broad mineral variation holds
          // at the neighbourhood scale, the flecks only at roof height.
          float moss=smoothstep(.085,.463,.636*brush.g+.462*brush.b+.284*salt+.311*hue);
          float lift=.943+.074*brush.b+.16*salt+.091*pigment+.108*spot+.046*streak;
          if(k==8.){
             float shelf=SAT(.38+.71*n.y);
             vec3 limestone=c*vec3(1.003,.966,.947)*lift;
             limestone=mix(limestone,limestone*vec3(.726,.801,.667),moss*.683);
             c=mix(c,limestone,shelf);
          }
          if(k==9.){
             vec3 clay=c*(1.019+.076*brush.g+.112*salt+.089*spot+.047*streak);
             float mineral=SAT((c.r-c.b)*3.6);
             clay+=mineral*vec3(.049,.011,-.021)*brush.b;
             clay=mix(clay,clay*vec3(.686,.782,.779)+vec3(.014,.032,.009),moss*.682);
             c=clay;
          }
          if(k==1.)c*=.982+.053*streak+.093*brush.g+.047*salt+.062*brush.b;
       }
     #endif
     float foot=1.-smoothstep(.02,1.42,p.y);
     c*=1.-.097*foot;
     #if !defined(COBBLE) && !defined(LITTER) && !defined(POWDER)
     if(k==4.||k==7.){
        float w=texture(dabs,wall*vec2(.058,.011)).g;
        float high=SAT(.22+.035*p.y+.255*w);
        vec3 reflection=mix(vec3(.139,.201,.233),vec3(.419,.554,.615),high);
        reflection*=.882+.151*w;
        c=mix(c,reflection,.6);
        if(k==4.&&LIGHTS>.0){
           float seed=paneKey(swatch.rgb);
           float occupant=lampsOn(expectedLight(p.xz),seed);
           k=glassCode(occupant);
           // Upper transoms admit the warmest light. The softened verticals
           // behind glass suggest curtains even between different sets of bars.
           float strip=texture(dabs,wall*vec2(.109,.0029)).g;
           float stripe=texture(dabs,wall*vec2(.494,.016)).g;
           float shade=texture(dabs,wall*vec2(.0167,.0271)).b;
           float top=.5+.5*sin(p.y*1.82+1.145*seed);
           float fade=.591+.246*strip+.081*stripe+.252*shade+.082*top-.179*smoothstep(.591,.882,strip);
           vec3 lamp=lampColour(seed);
           lamp*=fade*.943;
           c=mix(c,lamp,smoothstep(.002,.548,LIGHTS)*occupant);
        }
     }
     #endif
   #endif
   #ifdef LITTER
     vec3 fresh=mix(vec3(.495,.605,.238),vec3(.973,.674,.273),smoothstep(.367,.761,fleck.w));
     c=mix(fresh*.983,c,FALL);
     c=mix(c,vec3(1.,.657+.146*fleck.w,.765),BLOOM*.856);
     c=mix(c,vec3(.51,.308,.151)*(.927+.35*fleck.w),WINTER);
     c*=.908+.297*fleck.y;
     k=41.;
   #endif
   #ifdef COBBLE
     // Tame bevel contrast for seams thinner than a pixel.
     float warm=texture(dabs,p.xz*.013).g-.5;
     float stain=texture(dabs,p.xz*.063).b-.5;
     float grit=texture(dabs,p.xz*.043).r-.5;
     float stainField=smoothstep(.109,.593,.45*warm+.36*stain+.77*hue);
     c=mix(c,c*vec3(.724,.751,.586),stainField*.51);
     c*=.964+.084*stain+.061*warm+.073*grit;
     if(k==13.)n=normalize(mix(n,vec3(0.,1.,0.),.709));
     if(code==40.)kerb(course,p,c,n,ao);
     ${gateContact}
   #endif
   if(k!=21.){
     float mask=smoothstep(.238,.859,n.y+.264*hue+.146*pigment);
     float fall=k==14.?.404:1.;
     if(k==6.||k==19.||k==35.)fall=0.;
     if(SNOW>.001){
       float windrow=texture(dabs,p.xz*.00384).g-.5;
       float rough=texture(dabs,p.xz*.0885).g-.5;
       #if (defined(SOLID) || defined(COBBLE) || defined(GROUND)) && !defined(LOCAL_COURT)
       if(k==13.||k==15.||k==8.&&p.y<2.6){
          vec2 q=mat2(.998578,.053315,-.053315,.998578)*(p.xz-vec2(-147.47,-92.99));
          float busy=smoothstep(19.,22.6,q.y)*(1.-smoothstep(44.5,48.,q.y));
          float entrance=smoothstep(22.,23.,q.y);
          float shovel=.479*cos(q.y*.812+.851*q.x)+.316*sin(q.y*2.356-q.x*.23);
          float pass=1.-smoothstep(2.25,4.433,abs(q.x)+1.62*windrow+rough*.74+shovel);
          float edge=abs(q.y+.0244*q.x-46.03);
          float mainRoad=1.-smoothstep(2.542,4.321,edge+windrow*1.94+rough*.792);
          float clear=SAT(pass*busy+mainRoad*.778);
          float apron=float(q.y>16.&&q.y<23.&&abs(q.x)<7.624);
          float stair=smoothstep(21.496,22.93,q.y)*(1.-smoothstep(32.775,33.68,q.y));
          clear=max(clear,apron*(1.-.4*entrance));
          float swept=.919-.247*clear+.313*windrow+.15*rough+.127*pigment;
          fall=mix(swept,.187+.221*rough+.347*windrow,clear);
          if(q.x>38.||q.x< -38.)fall=.649+.181*rough+.366*windrow;
          float breakline=abs(q.x)+shovel+.383*windrow+.366*rough;
          float sweptStone=mix(.11+.175*rough,.956+.221*windrow,smoothstep(2.362,4.942,breakline));
          if(abs(q.x)<8.87)fall=mix(fall,sweptStone,stair*.671);
          if(k==8.&&apron<.1&&p.y>2.3)fall=1.;
          // A few staggered boot marks survive along the shovel line and
          // take a shorter route across the swept band on the plaza.
          if(abs(q.x)<27.&&q.y>25.42&&q.y<55.33){
             float h=q.y-.69;
             vec2 pf=vec2(q.x-3.414-.066*(h-34.)-.392*sin(h*1.064),h);
             if(q.y>42.)pf=vec2(q.y-49.53+.046*q.x-.491*sin(q.x*.67),q.x);
             float shoe=floor(pf.y/.654),foot=mod(shoe,2.)-.5;
             vec2 fstep=vec2(pf.x+.273*foot+.094*sin(shoe*2.394),mod(pf.y,.654)-.311);
             fstep.x+=fstep.y*foot*.44;
             float print=1.-smoothstep(.71,1.28,length(fstep/vec2(.103,.203)));
             print*=.543+.441*sin(shoe*6.977);
             fall*=1.-.641*print;
             ao*=1.-.43*print*smoothstep(0.,.46,SNOW);
          }
       }
       #endif
       if(k==9.||k==2.){
          mask=smoothstep(.048,.573,n.y+.153*windrow);
          n=normalize(mix(n,vec3(0.,1.,0.),.316*SNOW*mask));
       }
       #if defined(SOLID) && !defined(LOCAL_COURT)
       if((k==3.||k==9.||k==2.)&&p.y>14.3){
         vec2 crust=drift(p,rough);
         mask*=crust.x*(1.-.092*crust.y)*.792;
       }
       #endif
       #ifdef GROUND
         if(k==14.||k==15.||k==18.){
            float edges=1.-smoothstep(.017,.278,street.x+rough*.047);
            float clear=1.-smoothstep(.122,.957,street.b+.291*rough);
            float prints=(1.-smoothstep(.1,.917,street.a))*(1.-smoothstep(31.,81.,SPAN));
            float old=k==15.?.72:.388;
            fall=SAT(old+windrow*.496+rough*.274+.19*pigment-.267*clear+.518*edges);
            fall*=1.-.809*prints;
            ao*=1.-.418*prints*smoothstep(0.,.46,SNOW);
         }
       #endif
       #ifndef LOCAL_COURT
       ${gateSnow}
       #endif
       float extent=SAT(SNOW*1.338*mask*fall);
       c=mix(c,vec3(.938,.938,.959)*(.995+.059*windrow+.024*rough),extent);
       ao=mix(ao,.993,extent*.86);
       if(coveredBySnow(extent,p)){
          bool slip=(k==3.||k==9.||k==2.)&&p.y>14.3&&extent<.941;
          k=slip?43.+floor(extent*18.):42.;
          ao=mix(ao,1.,.346*extent);
       }
     }
     if(k!=4.&&k!=6.&&k!=19.&&k<62.)c*=1.-wet*mix(.048,.17,smoothstep(.05,.92,n.y));
   }
 #endif
 #ifdef POWDER
   if(bareTile(p.xz))discard;
   k=42.;
   float gust=texture(dabs,p.xz*.082).g-.5;
   vec2 dr=drift(p,gust);
   if(dr.x<.728)discard;
   c=swatch.rgb*(.976+.058*hue+.044*gust-.111*dr.y);
   ao=.982-.108*dr.y;
   if(p.y>23.5){
      vec2 az=p.xz-vec2(-147.546,-94.408);
      float a=(atan(az.x,az.y)-.05334)*48.;
      n=normalize(n+vec3(az.y,0.,-az.x)*sin(a)*.009*dr.y);
   }
 #endif
 albedo=vec4(c,k/255.);
 surface=vec4(n*.5+.5,SAT(ao));
}
`

