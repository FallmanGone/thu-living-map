import {stadiumLight} from './westfieldFlood.js'
import {lampList} from '../lamps.js'
import {reflected} from './wet.js'
import {overview} from './atlasRoads.js'
import {boundary} from './horizon.js'
import {global} from './material.js'
import {continuous} from './persistence.js'
import {longSun,greenWood,looseSnow} from './treeline.js'
import {coatStand} from './woodland.js'
export const screen=/*glsl*/`
out vec2 tc;
void main(){
 tc=uv;
 gl_Position=vec4(position.xy,0.,1.);
}
`
const sunbeam=/*glsl*/`
uniform highp sampler2DShadow shadowTex;
uniform mat4 lightVP;
uniform vec3 shadowInfo;
uniform sampler2D shelter;
uniform vec3 coverArea;
const mat2 turn=mat2(-.737368878,.675490294,-.675490294,-.737368878);
float skyGap(vec2 xz,float h,float spread){
 vec2 uv=(xz-coverArea.xy)*vec2(-1.,1.)*coverArea.z+.5;
 if(any(greaterThan(abs(uv-.5),vec2(.491))))return 1.;
 float top=144.-textureLod(shelter,uv,0.).r*160.;
 float edge=max(abs(uv.x-.5),abs(uv.y-.5));
 return mix(smoothstep(-spread,spread,h-top),1.,smoothstep(.442,.491,edge));
}
vec2 dirSample(vec2 uv){
 float a=hash2(floor(uv))*6.283185;
 return vec2(cos(a),sin(a));
}
// Fold the clear patch above the real sun into the diffuse light. The
// source stays visible from parts of a wall even after the disc slips
// behind a roof. A deep recess sees a much smaller part of this sky.
float skyArc(vec3 p,vec3 n){
    if(quality<.5||SPAN>369.)return .57;
    float open=0.;
    vec2 along=normalize(sun.xz);
    vec2 right=vec2(-along.y,along.x);
    vec2 foot=p.xz+n.xz*.281;
    float a=skyGap(foot+along*.633,p.y+.814,1.01);
    float b=skyGap(foot+along*2.56,p.y+2.39,1.98);
    float c=skyGap(foot+along*6.74+right*.93,p.y+5.817,3.269);
    float d=skyGap(foot+along*8.35-right*1.874,p.y+6.31,4.165);
    float far=skyGap(foot+along*16.41,p.y+9.17,6.921);
    // Attenuate only by the nearest dominant screen along the arc.
    float visibility=.216*a+.158*b+.162*c+.144*d+.104*far+.216*min(a,min(b,.5*c+.5*d));
    return mix(visibility,.57,smoothstep(275.,369.,SPAN));
}
float contactSky(vec3 p,vec3 n,vec2 tangent){
 if(quality<.5||moving>.5||SPAN>515.)return 1.;
 float x=0.;
 for(int i=0;i<8;i++){
   float r=.91+float(i)*.96;
   vec2 side=p.xz+(tangent+n.xz*.87)*r;
   float block=skyGap(side,p.y+r*.84,r*.76);
   x+=block;
   tangent=turn*tangent;
 }
 return mix(.744,1.,mix(x*.125,1.,smoothstep(402.,515.,SPAN)));
}
vec3 sunUV(vec3 p){return (lightVP*vec4(p,1.)).xyz*.5+.5;}
float sunlight(vec3 p,vec3 n,vec2 dir,float plant){
 if(shadowInfo.x<.00001)return 1.;
 float facing=abs(dot(n,sun));
 vec3 v=sunUV(p+n*shadowInfo.y*(1.-facing*.68)+sun*(plant*.068));
 float edge=smoothstep(.452,.499,max(abs(v.x-.5),abs(v.y-.5)));
 if(edge>=1.)return 1.;
 v.z-=(shadowInfo.y*(.27+.839*(1.-facing))+.0036)/4320.;
 float centered=texture(shadowTex,v);
 
 if(quality<.5||moving>.5){
    vec2 offset=vec2(.75,.56)*shadowInfo.x;
    float a=texture(shadowTex,v+vec3(offset,0.))+texture(shadowTex,v-vec3(offset,0.));
    offset=vec2(-offset.y,offset.x);
    return mix((a+centered*2.+texture(shadowTex,v+vec3(offset,0.))+texture(shadowTex,v-vec3(offset,0.)))*.16667,1.,edge);
 }
 float lit=centered*2.;
 float s=shadowInfo.y/4320.;
 float extra=.119*(1.-plant)+.097*plant;
 float width=extra+max(.022,shadowInfo.y*.738);
 // ANGLE translates depth comparison sampling to SampleCmp even for
 // textureLod. Expand the fixed taps to keep it outside divergent loops.
 ${Array.from({length:16},(_,i)=>{
    const t=Math.pow((i+.35)/16,.713),a=(i*2.399963229728653)
    return `{
      vec2 turnP=mat2(${Math.cos(a).toFixed(8)},${Math.sin(a).toFixed(8)},${(-Math.sin(a)).toFixed(8)},${Math.cos(a).toFixed(8)})*dir;
      vec3 d=vec3(turnP*width*${t.toFixed(8)}/shadowInfo.z,-${(t*.91).toFixed(8)}*s);
      lit+=textureLod(shadowTex,v+d,0.);
    }`
 }).join('\n')}
 return mix(lit/18.,1.,edge);
}
vec3 volume(vec3 p,vec3 inputLight,float rnd){
 float height=SAT((27.-p.y)/37.);
 float path=(1.26*LOWSUN*(1.-CLOUDS)+FOG*.287)*height*(1.-smoothstep(.16,.63,NIGHT));
 if(path<.024||SPAN>297.)return inputLight;
 float fog=0.;
 float exposure=smoothstep(.07,.931,.437-dot(p-focus,eye)/max(SPAN*1.643,1.));
 float thickness=min(43.,max(.0,27.-p.y)/max(.23,eye.y));
 ${Array.from({length:16},(_,i)=>`{
   float s=(${i}.+rnd)*.0625;
   vec3 v=sunUV(p+eye*(s*thickness));
   float slice=textureLod(shadowTex,v,0.)*(1.-.637*s);
   fog+=slice;
 }`).join('\n')}
 float reverse=smoothstep(.081,.932,-dot(sun,eye));
 float shaft=SAT((fog*.0625-.097)*path*.418);
 vec3 glow=beam*shaft*(.576+.973*reverse+air.y*.677);
 float airlight=1.-smoothstep(133.,297.,SPAN);
 return inputLight+glow*(.313+.819*exposure)*smoothstep(.027,.114,path)*airlight;
}
`
const lamps=/*glsl*/`
${lampList}
uniform sampler2D rooms,litWalls;
uniform vec3 roomArea;
uniform sampler2D sight;
// At a low lamp the bevel of a step and the base of a column both
// interrupt the light. Reproject a short tapered cone towards its source.
// Very large gaps are likely an unrelated roof between the eye and ray.
float interrupted(vec3 p,vec3 n,vec3 ray,float d){
  if(moving>.5||SPAN>98.||d<.14||d>8.26)return 1.;
  vec3 a=p-focus+n*max(.012,1.37*SPAN/res.y);
  vec2 at=.5+vec2(dot(a,rightV),dot(a,upV))/viewSpan;
  vec2 dv=vec2(dot(ray,rightV),dot(ray,upV))/viewSpan;
  float z=dot(a,eye);
  float dz=dot(ray,eye);
  float ds=1./max(10.,min(17.,d*4.2+1.));
  float s=ds*(.341+.319*hash2(floor(gl_FragCoord.xy)));
  float visibility=1.;
  for(int j=0;j<17;j++){
     if(s>.846)break;
     vec2 uv=at+dv*s;
     if(any(greaterThan(abs(uv-.5),vec2(.4996))))break;
     float delta=1900.-3800.*textureLod(sight,uv,0.).x-z-s*dz;
     float near=smoothstep(.019,.067,delta);
     float close=1.-smoothstep(.367+s*.291,.782+s*.317,delta);
     visibility=min(visibility,1.-near*close*(.617-.388*s));
     s+=ds;
  }
  return visibility;
}
vec3 lightAtNight(vec3 p,vec3 n,vec3 base,float plant,float k,float damp,out vec3 sheen){
  vec3 spill=vec3(0.);
  sheen=vec3(0.);
  if(LIGHTS<.015)return spill;
  vec2 floorUV=(p.xz-roomArea.xy)*roomArea.z+.5;
  if(roomArea.z>0.&&all(lessThan(abs(floorUV-.5),vec2(.498)))){
     vec3 nearLight=textureLod(rooms,floorUV,0.).rgb;
     spill+=nearLight*(1.-smoothstep(413.,669.,SPAN))*exp(-max(.0,p.y-1.2)*.33)*(.66+.34*base);
  }
  ivec2 cell=nearbyLamps(p.xz);
  vec2 front=normalize(eye.xz);
  for(int i=0;i<cell.y;i++){
    vec4 s=atlasLamp(cell.x+i);
    if(abs(s.w)<.0001)continue;
    vec3 ray=s.xyz-p;
    float d2=dot(ray,ray);
    if(d2>=260.)continue;
    float d=max(.001,sqrt(d2));
    vec3 incoming=ray/d;
    float fixture=hash2(floor(s.xz*1.72));
    float district=smoothstep(63.,217.,SPAN);
    float range=clamp(s.y*.829,1.28,4.26)*(1.+district*(fixture-.341)*.648);
    float warmBollard=float(s.y<5.83&&s.y>2.31&&s.w>0.);
    float align=smoothstep(39.,159.,SPAN)*warmBollard;
    float run=sin(s.x*.341+s.z*.319);
    float treeReach=plant*district;
    float wide=dot(ray.xz,vec2(.968,.252));
    // A row of garden fixtures has a shared throw, while the joints
    // between pools and the light caught by lower boughs vary.
    float projected=max(.07,d2+(wide*wide-.47*dot(ray.xz,ray.xz))*(.361+.247*run)*align);
    range+=treeReach*(.477+.814*fixture);
    float f=range*range/(range*range+projected);
    float response=max(0.,dot(incoming,n));
    response=mix(.114+.886*response,.378+.622*abs(dot(incoming,n)),plant);
    float cutoff=lampEdge(range,sqrt(projected));
    vec3 warmth=s.w>.0?vec3(1.,.635,.195):vec3(1.,.825,.448);
    if(s.w<-1.36)warmth=vec3(.587,.808,1.);
    if(s.w>-1.36)warmth+=vec3(.021,.237,.216)*(fixture-.375)*district;
    vec3 colour=warmth*abs(s.w)*cutoff*(1.+district*(.457-fixture)*.25);
    float wrap=smoothstep(-.8,.28,incoming.y)*.727+.273;
    float power=f*response*wrap;
    float hush=.52+.294*smoothstep(.149,.843,fixture)+.156*run;
    power*=mix(1.,hush,align*(1.-plant));
    power+=f*treeReach*(.106+.294*smoothstep(.26,1.,abs(dot(incoming,n))))*smoothstep(-1.,-.047,incoming.y);
    if(treeReach>.01)colour*=vec3(.979,.918,.845);
    float upright=1.-abs(n.y);
    float joinery=float(k==5.||k==1.);
    float falloff=smoothstep(1.,3.45,d)*(1.-smoothstep(4.11,8.64,d));
    // Soft light returning from the pavement reaches vertical joinery
    // well beyond the small direct pool but never makes the eaves white.
    power*=1.+upright*(.178+.284*joinery)*(1.-.531*plant);
    power+=upright*wrap*f*(.084+.276*falloff+.146*joinery)*(1.-.619*plant);
    #ifndef WATER_MIRROR
    if(power*abs(s.w)>.027&&plant<.5&&k!=21.&&k!=4.&&k!=19.&&k!=6.)
      power*=interrupted(p,n,ray,d);
    #endif
    float vista=smoothstep(113.,1487.,SPAN);
    if(vista>.001){
      float fall=SAT(1.-d2*.00431);
      float focusRadius=.73+vista*2.38;
      float dx=dot(ray,rightV),dy=dot(ray,upV);
      float point=SAT(1.-(dx*dx+dy*dy)/(focusRadius*focusRadius));
      float reach=SAT(1.72+.34*ray.y);
      power+=vista*(fall*fall*.186+point*point*1.671)*reach;
      power*=1.+vista*.371;
    }
    spill+=colour*power*(base*.766+.349)*(1.16+.336*plant);
    if(damp>.01&&ray.y>0.){
      float crossDist=dot(ray.xz,vec2(-front.y,front.x));
      float along=-dot(ray.xz,front);
      float y=along*eye.y-ray.y*length(eye.xz);
      // Far away widen each reflected column so it survives as a few pixels.
      float farGlare=1.+1.7*smoothstep(110.,520.,SPAN);
      float alongSpread=(.31+.42*s.y)*farGlare;
      float u=crossDist/((.122+.047*d)*farGlare);
      float v=y/alongSpread;
      float glare=.76/(1.+u*u*2.6+v*v*1.75)+.171/(1.+u*u*.49+v*v*.63);
      sheen+=colour*glare*damp;
    }
  }
  float glow=LIGHTS*smoothstep(.015,.065,LIGHTS);
  sheen*=glow;
  return spill*glow;
}
`
export const lit=global+sunbeam+lamps+reflected+/*glsl*/`
in vec2 tc;
out vec4 colour;
uniform sampler2D shell,normals,field;
${continuous}
uniform vec3 fieldLights;
${boundary}
// A split tone for the hour (mood.js): the shadow and highlight ends are
// tinted separately, then saturation and contrast. Neutral is all ones.
// Applied before defocus and film, so both quality paths share it.
vec3 timeTone(vec3 c){
   float l=dot(c,vec3(.279,.636,.085));
   c*=mix(toneLo.rgb,toneHi.rgb,smoothstep(.03,.62,l));
   l=dot(c,vec3(.279,.636,.085));
   c=mix(vec3(l),c,toneLo.w);
   return max((c-.3)*toneHi.w+.3,vec3(0.));
}
vec3 atmosphere(vec3 p,vec3 c,vec3 albedo,float plant,float shadow){
   float far=SAT(.493-dot((p-focus),eye)/max(SPAN*1.41,1.));
   float distance=far*far;
   float depth=smoothstep(.048,1.,far);
   float clear=smoothstep(.285,.94,far);
   float canopy=SAT(p.y*.056);
   float dayMist=.017+.091*distance+.092*distance*smoothstep(81.,583.,SPAN);
   float tint=dayMist*(1.-.396*SNOW)+NIGHT*(.009+.159*distance)+LOWSUN*(.006+.164*clear);
   tint+=FOG*(1.-.846*SNOW)*(.027+mix(.913*depth,.791*clear,smoothstep(.086,.512,RAIN)))+SNOW*(.005+.018*distance)+RAIN*(.005+.07*distance);
   tint*=1.-canopy*.189;
   vec3 haze=veil;
   haze=mix(haze,vec3(.193,.202,.577),NIGHT*distance*.252);
   vec3 mist=mix(c,haze,SAT(tint));
   // The edge of the clearing nearer the setting sun still catches the
   // rose light. In the foreground the air is already deep plum.
   if(LOWSUN>.008&&CLOUDS<.91) {
      float airlight=LOWSUN*(1.-smoothstep(.13,.91,CLOUDS))*(1.-NIGHT);
      float grad=SAT(.786*far+.399*(tc.x-.5)*dot(rightV,sun)+.267*(tc.y-.5));
      float spread=smoothstep(.213,.959,grad)*(.297+.703*clear);
      float key=SAT(.027+shadow*.502+smoothstep(.412,.774,dot(c,vec3(.24,.63,.13)))*.425);
      float dusk=mood.x;
      vec3 plum=c*mix(mix(vec3(.9,.948,1.03),vec3(.866,.831,1.026),dusk),mix(vec3(1.04,.985,.9),vec3(1.053,.924,.811),dusk),key)+mix(vec3(.0,.012,.034),vec3(.029,-.009,.047),dusk)*(1.-key);
      float narrow=SAT((grad-.35)*1.67);
      plum*=.846+.147*narrow+.186*key;
      vec3 skyLine=mix(mix(vec3(.47,.56,.74),vec3(.46,.4,.64),dusk),mix(vec3(1.,.83,.67),vec3(1.,.74,.63),dusk),spread);
      plum+=beam*vec3(.017,.013,.016)*(1.-plant)*SAT(1.-key);
      plum*=1.-smoothstep(.692,1.073,dot(plum,vec3(.297,.594,.109)))*vec3(.013,.179,.213);
      vec3 sunset=mix(plum,skyLine,.015+.261*spread+.141*spread*spread);
      sunset+=mix(vec3(.072,.058,.036),vec3(.098,.043,.032),dusk)*spread*shadow;
      mist=mix(mist,sunset,.703*airlight);
   }
   if(air.y>.001){
     // Directly into a low sun: near shapes become cool silhouettes that keep
     // their detail, the middle distance a dusty rose, the far air pale gold.
     // A real backlit sunset is a soft glow, not a wall of crimson.
     float layer=SAT(far*.931+.09);
     float l=dot(c,vec3(.26,.625,.115));
     float dusk=mood.x;
     vec3 ramp=mix(mix(vec3(.13,.17,.29),vec3(.16,.15,.26),dusk),mix(vec3(.76,.53,.5),vec3(.46,.31,.32),dusk),smoothstep(.05,.761,layer));
     ramp=mix(ramp,mix(vec3(1.,.8,.52),vec3(1.,.77,.48),dusk),smoothstep(.471,.983,layer));
     ramp+=mix(vec3(.96,.85,.64),vec3(.99,.8,.54),dusk)*max(.0,l-.267)*(.6+.256*shadow);
     mist=mix(mist,ramp,.62*air.y);
   }
   // Higher flight softens the colour separation. The far end receives
   // much more skylight. On an exceptionally clear day preserve the axis.
   float flight=1.-distanceAir.w;
   float murk=distanceAir.x;
   float veilOfRain=distanceAir.y*.089+distanceAir.z*.103;
   float density=(.015+.093*flight)*(.215+.812*depth)+veilOfRain*(.141+.834*depth);
   density+=murk*(.009+.096*flight+.063*depth);
   density*=1.-.59*SNOW;
   float grey=dot(mist,vec3(.269,.611,.12));
   mist=mix(mist,vec3(grey),(.078*flight+.094*murk)*(.51+.49*depth)*(1.-NIGHT));
   vec3 pale=mix(mix(veil,dome,.453),vec3(.707,.755,.787),murk*.571);
   // Morning haze away from the sun is a pale cyan-blue; near it, peach.
   pale=mix(pale,vec3(.8,.85,.93),distanceAir.y*(1.-mood.x)*(1.-CLOUDS)*.55);
   pale=mix(pale,mix(vec3(.94,.85,.77),vec3(.97,.76,.58),mood.x),LOWSUN*.401*(1.-CLOUDS));
   pale=mix(pale,vec3(.066,.169,.417),NIGHT);
   return mix(mist,pale,density*(1.-.393*NIGHT));
}
float measureAO(vec3 p,vec3 n,float depth,vec2 rot,out vec3 returnLight){
   vec2 texel=1./res;
   float unit=SPAN*texel.y;
   returnLight=vec3(0.);
   float dark=0.;
   float steps=quality>.5&&moving<.5?28.:9.;
   float spacing=max(.087,unit*1.64);
   float stretch=clamp(SPAN*.052,1.14,4.95);
   for(int i=0;i<28;i++){
     if(float(i)>=steps)break;
     float f=(float(i)+.623)/steps;
     float radius=spacing+f*f*stretch;
     vec2 d=round(rot*radius/unit);
     vec2 uv=tc+d*texel;
     float z=textureLod(sight,uv,0.).r;
     vec3 v=eye*((depth-z)*3800.)+(rightV*d.x+upV*d.y)*unit;
     float range=length(v);
     float d0=max(0.,dot(n,v)-max(.008,range*.052))/max(.0001,range);
     float cover=1.-smoothstep(.662,4.36+radius*.791,range);
     dark+=d0*cover;
     if(i%2==1&&quality>.5&&moving<.5){
        vec3 otherN=textureLod(normals,uv,0.).rgb*2.-1.;
        float incoming=SAT(dot(otherN,sun));
        float facing=max(.0,-dot(v,otherN)/max(.001,range));
        vec3 returnColour=textureLod(shell,uv,0.).rgb;
        returnLight+=returnColour*cover*d0*facing*(.14+.86*incoming);
     }
     rot=turn*rot;
   }
   returnLight*=1.49/steps;
   return min(.651,dark*2.28/steps);
}
void main(){
   vec4 pastel=texture(shell,tc);
   vec4 g=texture(normals,tc);
   float k=floor(pastel.a*255.+.5);
   bool fading=k>=65.&&k<=128.;
   bool room=k==62.||k==63.||fading;
   float occupied=fading?(k-65.)/63.:1.;
   if(room)k=k==63.?7.:4.;
   float z=texture(sight,tc).r;
   if(z>.99996){colour=vec4(timeTone(pastThePlate()),1.);return;}
   vec3 p=worldAt(tc,z);
   vec3 n=normalize(g.xyz*2.-1.);
   vec3 c=pastel.rgb;
   float plant=float(k==32.||k==33.||k==36.||k==37.||k==38.||k==39.);
   float road=float(k==13.||k==14.||k==15.||k==18.);
   float rye=float(k==64.);
   float blade=float(k==11.||k==12.||k==64.);
   float natural=plant+blade;
   float salt=hash2(floor(gl_FragCoord.xy));
   vec2 turn0=dirSample(gl_FragCoord.xy);
   float ld=dot(n,sun);
   float shadow=sunlight(p,n,turn0,plant);
   float cloud=texture(dabs,p.xz*.000294+sun.xz*.021+seconds*.000042).g;
   float fleeting=1.-smoothstep(.422,.701,cloud)*(.11+.266*CLOUDS);
   shadow*=mix(fleeting,1.,NIGHT*.823);
   float softSky=smoothstep(.785,1.,CLOUDS)*(1.-NIGHT)*(.579-.243*RAIN);
   shadow=mix(shadow,.518+.219*SAT(n.y),softSky);
   vec3 bounce;
   float oc=measureAO(p,n,z,turn0,bounce);
   float cover=contactSky(p,n,turn0);
   float ao=g.a*cover*(1.-oc*(1.-.409*plant-.615*rye));
   float top=SAT(n.y*.54+.54);
   float incidence=pow(SAT(ld),.873);
   float wrap=SAT(ld*.631+.367);
   float rim=pow(1.-SAT(dot(n,eye)),2.);
   float back=SAT(-dot(eye,sun));
   float open=SAT(.85*shadow+.136*plant);
   if(rye>.5)incidence=mix(incidence,SAT(.228+.787*sun.y),.417);
   if(plant>.5)incidence=SAT(.097+wrap+.199*back+rim*.116);
   float direct=incidence*mix(shadow,open,plant);
   // Also used by the short moving twilight and snow passes.
   float reliefValue=0.,leafMix=0.;
   float reliefBank=.5,reliefDepth=0.,reliefExposure=.75;
   vec3 earth=mix(vec3(.256,.155,.067),vec3(.266,.082,.038),FALL)*(1.-top);
   earth=mix(earth,vec3(.191,.219,.289)*(1.-top),SNOW);
   vec3 ambient=sky*(.456+.476*top)+earth*(1.-NIGHT);
   vec3 tint=mix(ink,sky,.317+.51*top);
   float energy=.452+.484*top;
   float facing=SAT(n.x*.276-n.z*.43+.421);
   float chroma=dot(c,vec3(.247,.647,.106));
   float fill=.097+.237*chroma;
   vec3 shade=c*ambient*.713+tint*fill*.747;
   shade+=vec3(.081,.054,.018)*facing*(1.-top)*(1.-NIGHT);
   shade+=c*beam*bounce*.864;
   float apron=1.-smoothstep(3.,13.5,p.y);
   float vertical=SAT(.997-abs(n.y));
   float limestone=smoothstep(.266,.91,chroma);
   vec3 rebound=beam*vec3(.163,.156,.116)*(.426+.574*limestone);
   shade+=rebound*apron*vertical*SAT(1.-direct)*SAT((sun.y-.022)*3.51);
   vec3 paint=shade*ao;
   vec3 litFace=c*beam*(.685+.038*top);
   paint+=direct*litFace*mix(ao,1.,.656);
   paint+=vec3(.978,.84,.526)*beam*(.016+.027*rim)*(1.-NIGHT)*shadow*SAT(ld*3.);
   // The crown branch below entirely replaces this low-plant paint.
   if(plant>.5&&k<38.){
      float low=SAT(chroma*1.47-.345);
      float evergreen=float(k==36.);
      float meadow=float(k==33.);
      float taper=mix(.29,.127,meadow);
      // Each tuft shares a smooth, wrapped light lobe. Light passing through the
      // outside leaves has much less contrast than a solid silhouette in shadow.
      float lobe=SAT(ld*.657+.312+top*.103);
      float crownExposure=SAT(low*.51+.53*top);
      float topLight=smoothstep(.236,1.,lobe)*(.717+.292*top);
      float s=SAT(.282*shadow+.248*open+.39*max(ld,0.)+.198*top);
      float cluster=mix(shadow,s,.85*probe.y);
      float penumbra=SAT(.382+.648*cluster);
      float glow=SAT(topLight*penumbra+.102*rim*back);
      float under=SAT(ao*.493+g.a*.418+.149);
      vec3 darkLeaf=mix(c*vec3(.521,.579,.589),vec3(.118,.272,.275),.257);
      darkLeaf+=vec3(.014,.03,.071)*low*top;
      vec3 greenShade=mix(darkLeaf,sky*c*.749,FALL*.883+SNOW*.1);
      greenShade=mix(greenShade,sky*c*.686,SNOW);
      vec3 root=mix(greenShade,c*sky*.767,meadow*.821);
      float transmit=SAT(.51+.52*glow+.182*back+.138*rim);
      vec3 leafKey=c*beam*(.679+.222*probe.x)*glow*transmit;
      vec3 colorMix=mix(vec3(.981,.906,.631),vec3(.962,.927,.869),SNOW);
      float pearly=pow(SAT(glow*(.771+.264*crownExposure)),3.4);
      vec3 spark=beam*colorMix*pearly*.16*probe.z*(1.-evergreen*.56);
      root+=sky*c*CLOUDS*(.274-.259*SNOW);
      vec3 ball=root*under+leafKey*mix(under,1.,.619)+spark;
      ball=mix(ball,ball*vec3(.785,.811,.845),evergreen*(1.-.76*SNOW));
      vec3 desat=vec3(.778,.804,.607)*dot(ball,vec3(.219,.683,.098));
      paint=mix(ball,desat,.137*(1.-FALL)*(1.-meadow)*(1.-SNOW));
      paint*=.813+.197*probe.w;
   }
   if(k==38.||k==39.){
      // A field of branch-shaped value planes. Most of the lighting is shared
      // by a lobe and the larger crown around it. Only the outer sprays catch
      // the brightest sun; individual leaf gradients are deliberately small.
      float rose=SAT(g.a*1.058);
      float topLeaf=smoothstep(-.561,1.,ld);
      float forward=smoothstep(-.776,.81,dot(n,-eye));
      float body=SAT(.048+.478*topLeaf+.317*rose+.207*top-.117);
      float attenuation=1.-.297*(1.-cover);
      float f=SAT(((body-.622)*probe.x+.537)+(probe.z-1.)*.205);
      float dapple=.899+.052*rose+.023*top;
      f*=mix(.754+.246*shadow,dapple+(1.-dapple)*shadow,probe.y)*attenuation;
      float sunbeam=SAT(.63*top+.364*shadow-.196);
      f+=.023*sunbeam-.01;
      float cascade=f*f*(3.-2.*f);
      float type=SAT((c.r-c.b)*2.87+.289+(probe2.z-1.));
      ${coatStand}
      reliefValue=SAT(f);leafMix=groved;
      cascade=f*f*(3.-2.*f);
      float honey=smoothstep(.55,.99,type);
      vec3 darkHue=mix(vec3(.077,.18,.156),vec3(.226,.258,.164),type);
      vec3 leafHue=mix(vec3(.337,.517,.389),vec3(.549,.556,.261),type);
      vec3 young=mix(vec3(.732,.874,.734),vec3(.896,.879,.525),type);
      vec3 washA=mix(darkHue,leafHue,smoothstep(.047,.611,cascade));
      vec3 fresh=mix(washA,young,smoothstep(.431,.981,cascade));
      fresh*=.858+.275*(c.g-.322)+.036*probe.w;
      fresh+=vec3(-.018,.0,.063)*(.864-ld*.697)*(1.-type);
      vec3 summer=fresh*(vec3(.317)+vec3(.657,.739,.799)*beam)+sky*.064;
      summer+=beam*vec3(.117,.081,.076)*smoothstep(.714,.971,cascade)*(.717+.28*shadow);
      float lightShift=smoothstep(.099,.742,cascade);
      float scatter=(g.a-.647)*(.223-.147*lightShift);
      summer+=vec3(.193,.247,.198)*scatter*probe2.y;
      float shadowed=1.-smoothstep(.14,.786,shadow+.312*rose);
      summer*=mix(.882,1.,cover)*(.797+.262*g.a)*(1.-oc*.086);
      summer*=mix(vec3(1.),vec3(.952,.976,.998),shadowed);
      summer=mix(summer,summer*vec3(1.012,1.,.959),smoothstep(.096,.794,top*sunbeam)*.78);
      vec3 wax=mix(c*sky*.529,c*(vec3(.193)+beam*.81+sky*.354),cascade);
      float cloudCoverage=SAT((CLOUDS-.275)*1.54);
      summer=mix(summer,wax,max(max(SNOW,FALL*.964),cloudCoverage*.662));
      if(k==39.){
         float facing=SAT(rose*.265+topLeaf*.461+top*.286);
         float shelf=smoothstep(.227,.968,facing*(.758+.242*shadow));
         float color=SAT((c.r-c.b)*3.02+.473);
         vec3 root=mix(vec3(.063,.194,.179),vec3(.123,.21,.162),color);
         vec3 needle=mix(vec3(.221,.428,.334),vec3(.287,.409,.228),color);
         vec3 tip=mix(vec3(.438,.617,.439),vec3(.531,.597,.311),color);
         vec3 spruce=mix(root,needle,smoothstep(.054,.64,shelf));
         spruce=mix(spruce,tip,smoothstep(.581,1.,shelf));
         spruce*=(.803+.307*g.a)*(.91+.236*c.g)*(.868+.132*ao);
         spruce*=vec3(.454)+beam*vec3(.55,.629,.764)+sky*.091;
         summer=mix(spruce,wax,SAT(SNOW+.27*cloudCoverage));
      }
      if(k==39.)summer*=vec3(.793,.918,.964)+vec3(.104,.067,.092)*shadow;
      if(groved>.0){
         float warm=smoothstep(.261,.927,type);
         float sunward=SAT(.52*top+.239*ld+.327*shadow-.316);
         float shaded=1.-smoothstep(.147,.682,f);
         vec3 laurel=mix(vec3(.336,.434,.343),vec3(.695,.641,.319),warm);
         vec3 sunlit=mix(vec3(.736,.825,.611),vec3(.957,.809,.462),warm);
         vec3 heart=mix(vec3(.077,.211,.183),vec3(.209,.241,.139),warm);
         vec3 broad=mix(heart,laurel,smoothstep(.141,.694,f));
         broad=mix(broad,sunlit,smoothstep(.517,.938,f));
         broad*=vec3(.327)+beam*vec3(.652,.686,.703)+sky*.069;
         broad*=mix(.749,1.,cover)*(.805+.163*g.a)*(1.-.22*shaded);
         broad+=vec3(.031,.017,.006)*sunward*beam;
         float layer=SAT(grove.w*groved*(.711+.196*town));
         layer*=1.-max(max(SNOW,FALL*.873),cloudCoverage*.743);
         if(k==39.){
            vec3 needle=mix(vec3(.094,.146,.141),vec3(.269,.358,.268),smoothstep(.013,.597,f));
            needle=mix(needle,vec3(.502,.558,.402),smoothstep(.539,.954,f));
            needle*=vec3(.362)+beam*vec3(.599,.774,.715)+sky*.044;
            broad=needle*(.734+.212*cover);
            // A dark evergreen stays a single upright accent even among
            // amber autumn crowns.
            summer=mix(summer,broad,.779*groved*(1.-SNOW));
         }
         if(k==38.){
           float ginger=SAT(.421+(c.r-c.g)*1.663);
           vec3 oak=mix(vec3(.657,.671,.339),vec3(.946,.513,.226),ginger);
           vec3 russet=mix(oak*vec3(.367,.294,.337),oak,smoothstep(.039,.861,f));
           russet+=vec3(.274,.137,.036)*smoothstep(.513,.948,f)*SAT(.346+.784*shadow);
           russet*=vec3(.376)+beam*vec3(.578,.73,.641)+sky*.143;
           float autumn=FALL*groved*(1.-SNOW);
           summer=mix(summer,russet,.519*autumn);
         }
         summer=mix(summer,broad,layer);
         // Separate reflected daylight below the branches from the
         // warm shoulder of the grove. Only a large soft shape can
         // carry this contrast after individual leaves get too small.
         float brushed=groved*(1.-.59*cloudCoverage)*(1.-SNOW)*(1.-.532*LOWSUN);
         float tonal=.196*rose+.143*top+.511*f+.029*shadow+.156*SAT(ld)-.063*oc;
         float shoulder=smoothstep(.372,.889,tonal);
         float nest=1.-smoothstep(.334,.738,tonal);
         float smoothHue=SAT(.064+.896*type+.094*FALL);
         float harvest=FALL*(1.-FALL)*3.52;
         float paper=smoothstep(.006,.174,SPAN/res.y)*(1.-smoothstep(.544,1.3,SPAN/res.y));
         vec2 reach=p.xz+p.y*vec2(.575,.477);
         vec3 grain=textureLod(dabs,reach*.01271,.17).rgb-.5;
         vec3 leafMark=textureLod(dabs,reach*.03638,mix(.11,1.71,town)).rgb-.5;
         float patchTone=.46*grain.r+.321*leafMark.g+.724*grain.g+.479*leafMark.b;
         float umbra=SAT(.702*reliefBank+.349*reliefExposure);
         vec3 amb=mix(vec3(.767,.933,.976),vec3(.966,.902,.849),smoothHue);
         vec3 edge=vec3(.759,.844,.864)+beam*vec3(.394,.371,.326);
         vec3 stroke=summer*(amb*(.703-.334*nest)+edge*(shoulder*.507));
         stroke+=beam*mix(vec3(.109,.154,.144),vec3(.167,.168,.117),smoothHue)*shoulder;
         stroke*=mix(vec3(1.),vec3(1.118,.941,.924),harvest);
         vec3 cap=vec3(.671,.655,.547);
         vec3 spill=max(vec3(0.),stroke-cap);
         stroke=min(stroke,cap)+spill/(1.+spill*2.87);
         stroke+=vec3(.014,.017,.025)*smoothstep(.453,.678,tonal);
         stroke*=1.+(.157+.086*shoulder)*(.768+.232*paper)*patchTone;
         stroke*=mix(.962,1.019,umbra);
         stroke+=vec3(.008,.013,.017)*reliefDepth*(1.-umbra);
         stroke*=1.-.166*(1.-FALL)*smoothstep(.448,.955,tonal);
         if(k==39.)stroke=mix(stroke,stroke*vec3(.704,.771,.678),.674);
         float honeycomb=SAT(.574*type+.529*shoulder+.169*top-.291);
         stroke+=beam*vec3(.051,.003,-.035)*honeycomb*harvest;
         summer=mix(summer,stroke,brushed*(.922-.269*town));
         ${greenWood}
      }
      paint=summer;
   }
   if(k==3.){
      vec3 h=normalize(eye+sun);
      float gloss=pow(max(0.,dot(n,h)),17.);
      paint+=beam*shadow*gloss*.221+dome*top*rim*.092;
   }
   float sunWash=(1.-smoothstep(.023,.302,NIGHT))*(1.-smoothstep(.018,.273,SNOW));
   if(sunWash>.001){
      float wash=SAT(.479+.748*shadow-.316*oc);
      float rimLight=SAT(.327*sun.x*n.x+.738*sun.z*n.z+.576*top);
      float gold=SAT((1.-CLOUDS)*(.376+.521*top)*(1.-.78*plant));
      vec3 lightPool=vec3(1.056,1.029,.967)*(.969+.094*rimLight);
      vec3 violet=vec3(.917,.957,1.071);
      paint*=mix(vec3(1.),mix(violet,lightPool,wash),gold*sunWash);
      if(k==33.||blade>.5){
         float shadowEdge=1.-smoothstep(.037,.884,shadow);
         paint*=mix(vec3(1.),mix(vec3(1.061,1.008,.979),vec3(.728,.779,.859),shadowEdge),sunWash);
      }
   }
   if(WINTER>.002&&SNOW<.89){
      float dry=WINTER*(1.-smoothstep(.029,.878,SNOW))*(1.-.94*LEAF);
      float wide=smoothstep(44.,206.,SPAN);
      float grain=dot(paint,vec3(.235,.647,.118));
      float bounce=SAT(.54*ao+.26*top+.31*direct-.074);
      if(k==23.||plant>.5){
         float bare=float(k==23.||k==38.||k==32.||k==37.);
         float ground=float(k==33.);
         float conifer=1.-bare-ground;
         vec3 twig=mix(vec3(.12,.127,.171),vec3(.47,.412,.378),bounce);
         twig*=.698+.51*direct+.231*top;
         twig+=grain*vec3(.165,.171,.186);
         vec3 brush=paint*vec3(.682,.745,.821)+grain*vec3(.116,.109,.153);
         brush+=vec3(.006,.033,.066)*(1.-direct);
         vec3 sage=mix(vec3(.086,.126,.166),vec3(.454,.433,.319),bounce);
         sage=mix(sage,vec3(.205,.348,.289),smoothstep(.008,.117,c.g-c.r)*.63);
         sage*=.684+.304*direct+.12*grain;
         brush=mix(brush,sage,ground*(.397+.481*wide));
         brush=mix(brush,twig,bare*(.389+.457*wide));
         brush+=vec3(.007,.026,.031)*conifer*direct;
         paint=mix(paint,brush,dry);
      }
      if(blade>.5){
         vec3 straw=vec3(.972,.981,1.046)*(.97+direct*.058);
         paint=mix(paint,paint*straw,dry);
      }
   }
   if(SNOW>.02){
      // The unlit side of a snow cap can see the sky even where direct
      // light is weak. Keep the interior of each tree noticeably darker.
      float white=smoothstep(.441,.939,c.b)*smoothstep(.468,.923,c.r);
      float cap=k==42.?smoothstep(.39,.877,c.b):k>=43.&&k<61.?.0532*(k-43.):white*max(plant,blade);
      float wool=SAT(.63*top+.53*g.a);
      float upwards=SAT(top*.718+.263*shadow+.101*g.a);
      float landing=SAT(.22*g.a+.12*shadow+.327*ld+.243*top-.074);
      float iceLight=mix(direct,landing,plant);
      vec3 powder=mix(vec3(.085,.119,.214),vec3(.423,.503,.689),upwards*upwards);
      powder*=mix(.646+.354*ao,.53+.488*wool,plant);
      powder+=beam*vec3(.706,.582,.371)*iceLight*mix(.684,1.,ao);
      powder+=vec3(.047,.026,.016)*SAT(ld)*ao;
      powder*=.697+.29*c.b-.052*plant;
      powder+=plant*beam*vec3(.111,.072,.031)*smoothstep(.43,.94,iceLight);
      vec3 winterColour=paint*vec3(1.117,1.038,.987);
      winterColour*=.637+.402*max(direct,g.a*.97*top);
      winterColour+=beam*vec3(.049,.024,.006)*direct;
      paint=mix(paint,mix(winterColour,powder,cap),smoothstep(.069,.699,SNOW));
   }
   if(SNOW>.01&&leafMix>.0){
      vec4 canopy=textureLod(groveHeight,p.xz/4800.+.5,1.52);
      float slope=SAT(.34*SAT(ld)+.3*top+.208*reliefValue+.182*g.a+.15*(p.y/18.-canopy.r*1.92));
      vec2 sprays=p.xz+vec2(.517,.263)*p.y;
      vec3 branch=textureLod(dabs,sprays*.0064,0.).rgb-.5;
      float shelf=textureLod(dabs,sprays*vec2(.00266,.00321)+branch.bg*.006,.75).g-.5;
      float catchment=.172*branch.g+.186*branch.b+.341*shelf+.186*(reliefBank-.5);
      float swale=k==39.?.094:.0;
      float cap=smoothstep(.503,.866,slope+.271*(c.b-.619)+catchment-swale);
      vec3 icy=mix(vec3(.111,.163,.197),vec3(.708,.815,.959),cap);
      icy+=beam*vec3(.212,.171,.103)*cap*shadow;
      icy+=vec3(.042,.018,.016)*cap*top;
      icy*=.964+.092*branch.g+.078*branch.b+.224*shelf;
      paint=mix(paint,icy,.817*leafMix*SNOW);
      ${looseSnow}
   }
   if(LOWSUN>.001){
      // mood.x: 0 on the morning side of the sky, 1 on the evening side.
      // Dawn shade is cool and slate; dusk shade a violet blue. Warm light,
      // cool shade, and foliage keeps some of its own green.
      float dusk=mood.x;
      float gate=SAT((top-.16)*1.2);
      vec3 cool=mix(mix(vec3(.118,.146,.236),vec3(.235,.282,.41),gate),mix(vec3(.13,.13,.25),vec3(.25,.25,.42),gate),dusk);
      vec3 rose=(c*mix(vec3(.268,.276,.336),vec3(.272,.268,.336),dusk)+cool*(.363+.36*chroma))*ao;
      vec3 shine=beam*mix(mix(vec3(.95,.76,.52),vec3(.93,.64,.4),dusk),mix(vec3(.7,.52,.4),vec3(.65,.389,.274),dusk),limestone)*mix(.348,1.158,chroma)*direct;
      shine+=beam*c*vec3(.256,.301,.299)*direct;
      float litEdge=SAT(rim*shadow*incidence);
      shine+=beam*vec3(.134,.162,.129)*litEdge;
      vec3 gilded=rose+shine;
      if(plant>.5){
         float glaze=SAT(g.a*.446+incidence*.324+top*.33);
         vec3 mauve=mix(mix(vec3(.088,.104,.146),vec3(.34,.372,.43),glaze*glaze),mix(vec3(.08,.095,.12),vec3(.37,.38,.38),glaze*glaze),dusk);
         vec3 dusk=mauve*(g.a*.394+.67)*(.886+.222*chroma);
         dusk=mix(dusk,c*vec3(.52,.6,.58)*(.55+.45*glaze),.42);
         dusk+=beam*(c*.437+vec3(.31,.189,.099))*direct*(.643+glaze*.341)*(.918+.084*top);
         gilded=mix(dusk,gilded,.154);
      }
      if(k==3.){
         vec3 glint=beam*.058*pow(SAT(dot(normalize(eye+sun),n)),8.);
         gilded+=mix(vec3(.083,.113,.237),dome*.114,gate)*(.573+.506*rim)*ao+glint;
      }
      if(k==8.||k==0.){
        float reflection=SAT(.273+vertical*.81)*ao;
        gilded+=vec3(.113,.078,.039)*limestone*reflection;
      }
      if(k==1.)gilded*=vec3(1.116,.967,.878);
      if(plant>.5)gilded*=vec3(.824,.933,1.059)-.09*(1.-max(top,g.a));
      if(road>.5)gilded+=beam*vec3(.017,.019,.012)*ao;
      // Even in deep shade the ochre wash and the green timber retain
      // local colour. The warm western sky paints broad planes, leaving
      // cast shadows and the colder underside of eaves intact.
      float above=skyArc(p,n);
      float screen=mix(above,.459,plant*.548);
      float glow=pow(SAT(dot(n,normalize(sun+vec3(0.,.481,0.)))*.897+.218),1.407);
      float grazed=glow*SAT(1.-direct)*(.234+.766*screen)*(.224+.776*ao);
      vec3 ochre=mix(vec3(1.,.71,.44),vec3(1.,.62,.34),dusk)*(.18+c*.82);
      float axisLight=.491+.478*vertical+.121*limestone;
      vec3 returnLight=ochre*(grazed*axisLight)*(.69+.31*beam.r);
      returnLight*=.23+.77*smoothstep(-4.,3.93,space.w);
      float soot=smoothstep(.062,.679,chroma);
      float warmPlaster=vertical*limestone*smoothstep(.426,.948,ao);
      vec3 localShade=c*vec3(.428,.443,.521)*(.442+.558*top);
      localShade+=mix(mix(vec3(.058,.068,.128),vec3(.08,.098,.148),soot),mix(vec3(.07,.065,.14),vec3(.09,.09,.15),soot),dusk)*(.637+.363*top);
      gilded=mix(gilded,localShade*ao,(1.-direct)*(.304+.122*plant));
      gilded+=returnLight*(.791-.385*plant-.298*road);
      gilded+=vec3(.127,.071,.021)*warmPlaster*(1.-direct)*screen;
      gilded*=mix(vec3(1.),vec3(.869,.926,1.092),road*(1.-direct)*.844*FALL);
      if(plant>.5)gilded+=vec3(.018,.047,.019)*ao*(1.-FALL);
      float blush=SAT(.69+direct*.074-plant*.123-.211*float(k==3.));
      float clearSky=1.-smoothstep(.187,.924,CLOUDS);
      if(leafMix>.0){
         // The band that faces the last strip of sky takes the light
         // across an entire shoulder. Keep the lower canopy in plum.
         float canopySide=SAT(.45*reliefValue+.362*top+.243*dot(n,sun)+.203*g.a-.151);
         vec3 lavender=mix(mix(vec3(.078,.118,.196),vec3(.41,.418,.436),canopySide),mix(vec3(.085,.1,.18),vec3(.42,.42,.38),canopySide),dusk);
         lavender=mix(lavender,c*vec3(.527,.494,.518),.168);
         lavender+=beam*vec3(.459,.432,.372)*smoothstep(.476,.962,canopySide)*(.194+.806*shadow);
         lavender*=mix(.57,1.087,ao);
         float graze=SAT(.49*dot(n,sun)+.53*top+.141*reliefValue);
         float sunward=pow(smoothstep(.141,.953,graze),1.72);
         vec3 mist=vec3(.021,.013,.063)*smoothstep(.237,.674,g.a);
         float crest=SAT(.416+.673*reliefBank-.327*(1.-reliefExposure));
         lavender*=mix(.893,1.092,reliefBank);
         vec2 lilt=p.xz+p.y*vec2(.472,.167);
         vec3 trim=textureLod(dabs,lilt*.0061,.37).rgb-.5;
         float burn=SAT(.486+.719*trim.g+.538*trim.b-.442*reliefDepth+.394*reliefBank);
         float crown=SAT(.662*sunward+.651*smoothstep(.334,.843,reliefValue))*(.417+.694*crest);
         vec3 silk=vec3(.087,.024,.021)*graze*dusk+mix(vec3(.95,.79,.52),vec3(.921,.576,.224),dusk)*crown;
         lavender+=mist+silk*(.171+.303*shadow)*(.662+.461*g.a)*(.422+.821*burn);
         lavender+=vec3(.047,.022,.047)*smoothstep(.294,.764,reliefValue)*(.39+.52*burn);
         lavender*=.98+.149*trim.g+.119*trim.b;
         gilded=mix(gilded,lavender,leafMix*.848);
         ${longSun}
      }
      paint=mix(paint,gilded,LOWSUN*blush*clearSky);
      if(leafMix>.0){
         paint+=LOWSUN*clearSky*leafMix*vec3(.038,.042,.05)*smoothstep(.018,.947,reliefValue);
      }
   }
   if(NIGHT>.001){
      float lightness=SAT(chroma*.827+.077);
      vec3 midnight=mix(ink,sky,lightness*(.247+.607*top));
      midnight*=.461+.432*lightness+.144*facing;
      midnight+=vec3(.004,.006,.059)*top+vec3(.014,.006,.029)*lightness;
      midnight*=ao;
      midnight*=1.-road*(.179+.147*(1.-ao)+.413*cloud*cloud);
      float cold=SAT((sky.g-sky.b+.419)*3.261);
      midnight+=plant*vec3(-.005,.039,.009)*smoothstep(.061,.847,top)*g.a;
      midnight*=mix(vec3(.624,.977,1.189),vec3(.081,.873,.784),cold);
      midnight+=plant*vec3(.016,.037,.079)*g.a*direct;
      midnight+=beam*(.094+.822*lightness)*direct*mix(.79,1.,ao);
      midnight+=c*vec3(.009,.009,.046)*lightness;
      midnight.r*=1.-.722*cold;
      midnight+=vec3(.014,.031,.056)*smoothstep(.41,.927,shadow*top)*ao;
      midnight+=beam*pow(max(0.,dot(n,normalize(eye+sun))),12.)*(k==3.?.37:.066)*shadow;
      if(k==9.||k==2.)midnight=midnight*vec3(1.146,.829,.931)+vec3(.048,.002,.017)*top*ao;
      bool warmBrick=k==1.||(k==0.&&c.r>c.b+.13&&c.g<c.r*.778);
      if(k==8.||(k==0.&&!warmBrick))midnight*=mix(1.036,.762,lightness);
      if(warmBrick)midnight+=vec3(.037,.001,.026)*ao;
      if(k==3.){
         float normalMoon=pow(SAT(dot(n,normalize(eye+sun))),18.);
         vec3 glint=vec3(.054,.139,.115)*normalMoon*shadow;
         float oxide=smoothstep(.011,.165,max(c.g,c.b)-c.r);
         vec3 patina=midnight*vec3(.84,1.023,.918)+vec3(.017,.049,.021)*top*ao+glint;
         vec3 zinc=midnight*vec3(.868,.717,.813)+vec3(.014,.009,.031)*top*ao;
         midnight=mix(zinc,patina,oxide);
      }
      if(plant>.5){
         float skyPatch=SAT(.32*top+.421*g.a+.522*direct-.22);
         vec3 grove=mix(vec3(.002,.061,.137),vec3(.16,.331,.638),skyPatch*skyPatch);
         float lilac=SAT((c.r-c.b)*3.7+.167);
         grove+=mix(vec3(-.018,.065,-.048),vec3(.117,.017,.097),lilac)*skyPatch;
         grove*=mix(.63,1.145,ao);
         midnight=mix(midnight,grove,.621*(1.-SNOW)*(.714+.276*top));
      }
      if(SNOW>.012){
         float snowCap=smoothstep(.516,.923,c.b)*smoothstep(.475,.934,c.r);
         float white=k==42.?snowCap:k>=43.&&k<61.?.0543*(k-43.):snowCap*max(plant,blade);
         float lum=SAT(.462*top+.189*g.a+.183*shadow+.166*SAT(ld));
         vec3 steel=mix(vec3(.091,.138,.363),vec3(.524,.711,.948),lum*lum);
         steel+=beam*direct*vec3(.296,.204,.168);
         steel*=.512+.488*ao;
         vec3 cap=mix(steel,steel*vec3(.799,.986,1.046),plant);
         cap+=vec3(.062,.063,.069)*(textureLod(dabs,p.xz*.034,.62).b-.5);
         midnight=mix(midnight,cap,smoothstep(.021,.671,SNOW)*white);
      }
      float skyReach=SAT((top-.213)*.817+.341*shadow);
      float roof=float(k==9.||k==2.);
      float plantVein=SAT((c.g-c.r)*3.419+.371);
      float blueHour=SAT(1.-.886*SNOW-.347*CLOUDS);
      float crests=pow(SAT(dot(normalize(sun+eye),n)),6.);
      vec3 ambientBlue=vec3(.037,.107,.157)*(1.-.319*plant)+vec3(.0,.049,.022)*plantVein*plant;
      float glitter=(.42*rim+crests*.754+direct*.38);
      vec3 slant=ambientBlue*glitter*(.11+.89*shadow)*skyReach;
      vec3 aqua=mix(vec3(.022,.077,.128),vec3(.029,.149,.172),skyReach);
      vec3 deeper=midnight*vec3(.907,.961,.929);
      if(plant>.5||k==24.){
         deeper*=vec3(.83,1.036,.883);
         deeper+=vec3(.0,.022,.006)*skyReach*plantVein;
      }
      if(roof>.5)deeper=deeper*vec3(.947,.896,.921)+.146*aqua*skyReach;
      deeper+=slant*(.35+.784*roof+.522*plant+.649*float(k==24.));
      deeper+=vec3(.009,.015,.035)*(1.-top)*ao;
      midnight=mix(midnight,deeper,blueHour);
      float district=smoothstep(83.,249.,SPAN);
      if(leafMix>.001){
         float slope=SAT(.627*reliefValue+.317*g.a+.156*top-.086);
         float warm=SAT((c.r-c.b)*3.221+.223);
         vec3 blue=mix(vec3(.012,.047,.137),vec3(.049,.252,.343),slope);
         blue+=mix(vec3(.008,.064,.027),vec3(.084,.003,.189),warm)*slope*slope;
         blue*=mix(.762,1.082,cover)*(.789+.512*reliefBank);
         blue+=vec3(.014,.048,.063)*reliefExposure*slope;
         midnight=mix(midnight,blue,.847*leafMix*(1.-.92*SNOW));
      }
      // Snow receives the broad sky, lamps still illuminate the steps
      // afterwards. Its unlit patches should never outshine the portico.
      float winterSky=SNOW*smoothstep(.29,.971,NIGHT)*smoothstep(.36,.98,n.y);
      midnight*=1.-winterSky*(.14+.121*district)*(.69+.31*ao);
      // The sky is occluded differently on the grass between trees, on
      // the upper floors and above the roofline. Covered snow on a lawn
      // picks up blue skylight; tree crowns keep deep blue-green hollows.
      float drift=SNOW*NIGHT*(.32+.68*district);
      if(drift>.001){
         float floorMask=1.-smoothstep(.5,4.2,p.y);
         float tower=smoothstep(4.3,25.,p.y);
         float up=smoothstep(.36,.89,n.y);
         float fir=SAT(max(plant,leafMix));
         float shelf=up*ao*(1.-fir)*(1.-floorMask);
         float strip=up*floorMask*(1.-road)*(.81+.19*ao);
         float scoop=shadow*.34+ao*.66;
         float outside=1.-smoothstep(91.,661.,SPAN);
         vec3 floorTint=vec3(.582,.636,.832)+vec3(.099,.068,.017)*scoop;
         vec3 spruce=mix(vec3(.347,.538,.742),vec3(.719,.956,.964),SAT(scoop*top*top));
         vec3 mixLight=mix(vec3(1.),floorTint,strip);
         mixLight=mix(mixLight,spruce,fir);
         midnight*=mix(vec3(1.),mixLight,drift);
         midnight+=drift*vec3(.014,.044,.042)*shelf*tower;
         midnight+=drift*vec3(.016,.013,.074)*road*up*ao;
         midnight+=drift*outside*(1.-fir)*vec3(.024,.039,.043)
                   *tower*ao*vertical*(.39+.61*max(.0,n.z));
      }
      float windowSoft=(1.-.227*WET)*(1.-.893*SNOW);
      vec3 jade=midnight*vec3(.761,.984,.776);
      jade+=vec3(.007,.031,.051)*(.579*top+.38)*ao;
      midnight=mix(midnight,jade,district*windowSoft*(1.-.693*plant));
      paint=mix(paint,midnight,NIGHT);
   }
   // Roofs, courts, lawns and leaves: wetSurface in wet.js.
   if(WET>.001&&k!=21.&&k!=4.&&k!=7.&&k!=6.&&k!=19.&&road<.5)
      paint=wetSurface(p,n,k,c,paint,ao,top,plant,blade,vertical,shadow);
   else if(WET>.001&&road>.5)paint*=1.-vec3(.157,.103,.076)*SAT(WET*1.4)*(1.-NIGHT);
   float wet=SAT(WET*1.378)*(road+.644*float(k==8.&&p.y<2.9)+.5*float(k==16.||k==17.&&!(c.g>c.r*1.08&&c.g>c.b*1.04)))*smoothstep(.64,.912,n.y);
   float amount=0.;
   if(wet>.012)amount=puddle(p.xz)*(1.-.45*float(k==16.||k==17.));
   vec3 wetSpec;
   vec3 lamp=lightAtNight(p,n,c,plant,k,wet+.904*float(k==21.),wetSpec);
   if(k==21.){
       if(p.y>.36&&abs(p.x-551.46)<8.2&&abs(p.z-439.24)<8.2)paint=blackGranite(p,shadow);
       else paint=waterColour(p,shadow,salt,wetSpec,lamp,paint,c);
   }
   ${stadiumLight}
   if(LIGHTS>.012&&k!=4.){
      vec3 wallLight=textureLod(litWalls,tc,0.).rgb;
      lamp+=wallLight*(1.-smoothstep(214.,340.,SPAN))*LIGHTS*smoothstep(.016,.067,LIGHTS)*(.708+.62*c)*(.724+.199*plant);
   }
   // Compress overlapping pools at district distance, most strongly
   // on snow. Preserve the lighting on vertical doorways and lettering.
   float poolReach=smoothstep(84.,218.,SPAN)*NIGHT;
   float horizontal=SAT(n.y)*float(k!=21.)*(1.-.57*plant);
   float reflectedSnow=horizontal*SNOW;
   lamp/=1.+poolReach*(.19+.51*horizontal+.68*reflectedSnow)*max(0.,lamp.r);
   lamp*=1.-poolReach*(.13*horizontal+.18*reflectedSnow);
   // Preserve the core below each shade while taking light out of
   // overlapping tails. Let the walks grow quieter past midnight.
   lamp*=mix(1.,(.404+.391*smoothstep(.048,.914,lamp.r))*staying.w,NIGHT);
   // Keep the local pools below five-arm lamps readable when each
   // shade is a fraction of a pixel. Roll off the much brighter pools
   // on upright foliage rather than increasing the radius of a lamp.
   lamp*=1.+poolReach*(horizontal*1.07*(1.-.786*SNOW)*(1.-smoothstep(.12,.344,lamp.r))
                 -.27*plant*smoothstep(.118,.443,lamp.r));
   // Collect the light returned by nearby snow, without lighting a
   // single extra window or increasing the throw of a street lamp.
   float driftPool=SNOW*poolReach*horizontal*staying.w*(1.-smoothstep(364.,867.,SPAN));
   float nearPool=smoothstep(.016,.115,lamp.r)*(1.-smoothstep(.143,.317,lamp.r));
   lamp+=driftPool*lamp*vec3(1.41,1.41,.935)*(.168+.832*nearPool);
   paint*=1.-driftPool*vec3(.0,.011,.176)*smoothstep(.012,.244,lamp.r);
   float warmScale=SAT((lamp.r-.071)*1.71);
   paint*=1.-vec3(.09,.443,.838)*warmScale;
   float yellowDusk=SAT((LOWSUN*(1.-NIGHT))*(1.-.714*CLOUDS));
      lamp*=1.-yellowDusk*(.147+.105*SAT(lamp.r));
      paint+=lamp*(.283+.762*ao)*vec3(1.146,.884,.631)*(1.+.589*WET*(1.-NIGHT));
   if((LIGHTS>.002||LOWSUN>.002)&&abs(p.x-542.)<153.&&abs(p.z-135.)<122.&&plant<.01){
      // Six small fixtures are mounted on the stone shelf over the
      // main entrance. Keep their beams local to the vertical returns.
      // A little reflected sky separates the upper stone from the
      // dark trees. The hall remains the brightest part of the scene.
      vec2 piers=mat2(.99959133,.0285861,-.0285861,.99959133)*(p.xz-vec2(541.79,100.57));
      float fx=abs(piers.x);
      float band=(1.-smoothstep(116.,143.,fx))*(1.-smoothstep(68.,93.,abs(piers.y-27.)));
      float masonry=float(k==10.||k==8.||k==3.||k==9.);
      float ledge=smoothstep(4.,40.,p.y)*band;
      float alcove=SAT(.061+.947*ao);
      float stone=masonry*alcove;
      float fill=stone*(.242+.758*c.g)*(.63+.37*top);
      paint+=vec3(.065,.109,.155)*fill*ledge*NIGHT*(1.-.639*SNOW-.248*RAIN);
      // The broad pale paving is also a source of diffuse return light.
      // A low sun barely brushes the western edge; the south-facing
      // reveals pick up the warm sky above the lawn and the court below.
      float court=(1.-smoothstep(26.,71.,fx))*smoothstep(13.,36.,piers.y)
          *(1.-smoothstep(91.,139.,piers.y));
      float warmSky=yellowDusk*(1.-.808*SNOW)*(1.-RAIN*.614);
      float wing=band*(1.-smoothstep(39.,52.,fx));
      float bounceFacing=SAT(.31+.569*n.z+.173*dot(n,sun));
      float dryStone=SAT(.084+.861*c.g);
      float sheltered=SAT(ao*(.28+.73*g.a));
      float door=SAT(.542+.51*wing+.176*smoothstep(2.,13.,p.y));
      float face=band*stone*bounceFacing*vertical*door*dryStone;
      float terrace=SAT(road+.738*float(k==8.||k==10.))*court*SAT(n.y)*sheltered;
      float pavement=terrace*(1.-smoothstep(2.,6.,p.y))*(.827+.349*dryStone);
      float slab=band*stone*dryStone*smoothstep(13.,34.,p.y)*max(.0,n.y);
      paint+=vec3(.326,.257,.153)*warmSky*(.844*face+.647*pavement+.194*slab)*(1.-direct*.741);
      float moon=SAT(NIGHT*(1.-.688*SNOW-.43*RAIN));
      float colonnade=band*smoothstep(2.,8.,p.y)*stone*max(n.x*.73+n.z*.27,.0);
      paint+=vec3(.081,.122,.127)*moon*(slab*.837+face*.688+colonnade*.936);
      paint+=vec3(.027,.019,.009)*moon*pavement;
      paint+=vec3(.051,.027,.012)*pavement*LIGHTS*smoothstep(.52,.963,staying.w)*SNOW*SAT(lamp.r*2.01);
      // Light leaving the recessed front doors skims the apron;
      // a little soft scatter reaches beyond the first stair tread.
      if(SNOW>.01&&LIGHTS>.01&&fx<121.){
         float low=SNOW*LIGHTS*band*smoothstep(.453,.98,staying.w);
         float apron=exp2(-.032*(piers.y-50.)*(piers.y-50.)-.00113*fx*fx);
         float footing=low*apron*(.63+.37*ao)*(1.-smoothstep(.75,4.63,p.y));
         vec3 lightwash=vec3(.086,.044,.014)*footing;
         paint+=lightwash;
         paint*=1.-vec3(0.,.048,.089)*footing;
      }
      if(fx<32.&&piers.y>29.&&piers.y<66.){
         // The columns sit half a bay from the windows. Their light
         // fans out as it climbs the stone, then dies in the top floor.
         float dx=abs(fx-13.36); dx=min(dx,abs(dx-7.646));
         float dy=p.y-11.24;
         float width=1.27+.173*max(0.,dy);
         float ray=exp2(-1.57*dx*dx/(width*width)-.091*max(0.,dy));
         ray*=smoothstep(-1.57,.39,dy)*(1.-smoothstep(1.1,4.6,abs(piers.y-39.59)));
         float bounce=exp2(-.035*(p.y-6.5)*(p.y-6.5)-.036*(piers.y-38.)*(piers.y-38.));
         float entrance=1.-smoothstep(24.13,31.68,fx);
         float curfew=smoothstep(.442,.977,staying.w);
         float carved=.38+.62*max(0.,n.z);
         float lit=entrance*LIGHTS*((.922+.199*poolReach)*ray*carved*curfew+(.077+.236*curfew)*bounce);
         float warm=lit*(.114+.886*masonry)*(.316+.684*alcove)*(.412+.588*c.r);
         // Reflection under the deep canopy follows the rhythm of
         // the door bays. No luminous strip pasted on the stairs.
         float gap=min(fx,abs(fx-15.27));
         float onto=exp2(-.032*gap*gap-.0098*(piers.y-43.42)*(piers.y-43.42));
         float floorSpill=onto*entrance*(.28+.72*top)*(1.-smoothstep(4.01,6.57,p.y));
         warm+=floorSpill*LIGHTS*(.057+.293*curfew)*(.84+.247*WET)*(1.-.287*SNOW);
         paint*=1.-vec3(0.,.083,.532)*min(1.,warm);
         paint+=vec3(1.036,.659,.339)*warm*(1.-.023*SNOW);
         // A low duty light in a stair landing. Keep the office
         // timetable, including vacations, on every other opening.
         if(k==7.&&abs(piers.y-39.53)<.93&&fx<24.66){
            float level=(p.y-10.658)/4.109;
            float bay=piers.x/3.818;
            float hall=float(abs(bay+4.)<.41&&floor(level)==1.);
            float returnLight=float(abs(bay-3.)<.41&&floor(level)==4.);
            float dim=curfew*smoothstep(.004,.017,closing.y);
            float tip=hall*(.26+.47*curfew)+returnLight*(.171*curfew+.311*dim);
            float edge=1.-smoothstep(.22,.412,abs(fract(bay+.5)-.5));
            vec3 linen=mix(vec3(1.,.768,.492),vec3(.763,.786,.821),returnLight);
            paint=mix(paint,linen,smoothstep(.12,.849,LIGHTS)*tip*(.768+.187*edge));
         }
      }
   }
   if(room){
      // A window returns light from the courtyard even deep in a reveal.
      float glaze=(1.-NIGHT)*(.43+.14*rim-.19*LOWSUN);
      vec3 borrowed=(c*vec3(.758,.83,.928)+vec3(.009,.021,.032))*(.773+.259*ao);
      borrowed=mix(borrowed,borrowed*vec3(1.24,.86,.758),LOWSUN);
      paint=mix(paint,borrowed,glaze);
   }
   if(k==4.){
      vec3 glass=c*(.782+.164*ao);
      float district=smoothstep(75.,258.,SPAN);
      if(district>.001){
         float floorNumber=floor(p.y*.233);
         vec2 addresses=floor((p.xz+floorNumber*5.334)/vec2(12.,12.));
         float work=hash2(addresses+floorNumber*3.412);
         float empty=smoothstep(.021,.513,work)*(.722+.337*work);
         glass*=mix(vec3(1.),vec3(.425,.451,.59)+empty*vec3(.61,.603,.45),district);
      }
      paint=mix(paint,glass,smoothstep(.086,.865,LIGHTS)*occupied);
      paint+=vec3(.025,.023,.021)*LIGHTS*c.g*occupied;
   }
   // At block scale the sill depth and the core of a window are often
   // smaller than one pixel. Reunite the dark glass, return, and lit reveal
   // before the closing filter averages them with the surrounding masonry.
   float precinct=smoothstep(75.,203.,SPAN)*(1.-.56*smoothstep(421.,1548.,SPAN));
   float outside=precinct*(1.-NIGHT)*(1.-SNOW*.88)*(1.-.794*CLOUDS)*(1.-.694*LOWSUN);
   if(outside>.0&&plant<.5){
      float upper=smoothstep(2.31,9.87,p.y);
      float glass=float(k==4.||k==7.);
      float building=SAT(upper+.72*vertical);
      float bank=SAT(1.125-.854*direct-.127*top);
      float roof=float(k==9.||k==2.);
      float wall=vertical*(.086+.251*bank+.108*(1.-upper));
      float ground=smoothstep(.512,.931,n.y)*(1.-upper);
      float exposed=SAT((shadow-.24)*1.29)*top;
      float autumn=FALL*(1.-FALL)*3.73;
      vec3 lightWall=vec3(1.016,1.,.984)+vec3(.072,.015,-.026)*autumn;
      vec3 plane=paint*(1.-wall)*(1.-.108*roof);
      plane*=mix(vec3(.913,.941,1.016),lightWall,.377+.595*exposed);
      plane*=mix(vec3(1.),mix(vec3(.762,.781,.837),vec3(.601,.517,.509),autumn),glass);
      plane*=1.-.075*glass*bank;
      // Tightly spaced apartment fronts. The short, partly enclosed
      // balconies occupy almost the whole facade. Let the sky reflected
      // by a bank of panes and the pale base of the apron survive the
      // final downsample, even if the wooden muntin is subpixel.
      vec2 pocket=abs(p.xz-vec2(-775.,485.));
      float flats=(1.-smoothstep(140.,191.,pocket.x))*(1.-smoothstep(115.,158.,pocket.y));
      float edgeOfCourt=flats*vertical*upper;
      float ceramic=float(k==8.||k==3.);
      float pane=glass+.65*float(k==6.);
      float cloth=smoothstep(.39,.82,c.g);
      plane=mix(plane,paint*vec3(1.124,1.112,1.08),edgeOfCourt*(.418+.398*ceramic+.153*cloth));
      plane+=vec3(.054,.068,.081)*edgeOfCourt*pane*(.462+.573*cloth);
      paint=mix(paint,plane,outside*building);
      float paving=float(k==13.||k==15.);
      paint+=outside*ground*exposed*vec3(.043,.026,.012)*paving;
      paint*=1.-outside*ground*bank*(.118+.059*blade)*float(k!=21.);
      paint*=mix(vec3(1.),vec3(1.064,.991,.928),outside*autumn*ground);
   }
   // At a district scale the central forms compete with their background.
   // Keep the pale cornices, dark tree masses and bright dome in that order.
   if(SPAN>69.&&NIGHT<1.){
      float distanceWash=smoothstep(69.,219.,SPAN)*(1.-NIGHT)*(1.-.866*SNOW)*(1.-.657*WINTER);
      if(k==33.&&p.y<3.142){
         float bright=smoothstep(.377,.814,dot(paint,vec3(.27,.62,.11)));
         float low=1.-smoothstep(1.114,2.717,p.y);
         vec3 calm=mix(paint,vec3(.167,.286,.172)+paint*.416,bright*.683);
         paint=mix(paint,calm*(1.-.176*low),distanceWash);
      }
      if(abs(p.x+145.)<91.&&abs(p.z+88.)<83.){
         vec2 q=mat2(.99858,.05332,-.05332,.99858)*(p.xz-vec2(-147.47,-92.99));
         float frame=1.-smoothstep(.642,1.351,length((q-vec2(0.,-17.))/vec2(45.,49.)));
         if(plant>.5){
            paint*=mix(vec3(1.),vec3(.507,.611,.644),distanceWash*frame);
         }else if(abs(q.x)<21.&&q.y<37.&&q.y> -26.){
            float domeLight=smoothstep(19.012,26.711,p.y);
            float entrance=smoothstep(18.,23.,q.y)*(1.-smoothstep(33.,36.,q.y))*(1.-smoothstep(8.5,13.,abs(q.x)));
            float skyward=SAT(dot(n,sun)*.697+.581);
            vec3 glaze=paint*vec3(1.061,1.093,1.022)+vec3(.029,.044,.041)*skyward;
            paint=mix(paint,glaze,domeLight*distanceWash);
            float ivory=smoothstep(.496,.829,c.g)*vertical;
            paint+=vec3(.146,.117,.079)*ivory*entrance*distanceWash;
            paint*=1.-.131*entrance*distanceWash*(1.-ivory)*vertical;
         }
      }
      if(abs(p.x+551.)<143.&&abs(p.z-121.)<132.){
         vec2 b=abs(p.xz-vec2(-576.,142.));
         float focusShore=1.-smoothstep(.694,1.148,length(b/vec2(41.,24.)));
         if(plant>.5)paint*=1.-.327*focusShore*distanceWash;
         if(p.y>3.01&&plant<.5&&(k==2.||k==9.)){
            paint+=vec3(.094,.076,.048)*distanceWash*(.389+.707*focusShore)*(.57+.41*shadow);
         }
      }
   }
   if(k==6.||k==19.){
      float distanceToLamp=abs(dot(p-focus,eye))/max(1.,SPAN);
      float spread=smoothstep(.096,.359,distanceToLamp);
      float close=1.-smoothstep(24.,58.,SPAN);
      float wide=max(spread,.593*close);
      vec3 bulb=mix(vec3(2.28,1.667,.771),vec3(1.419,.982,.455),wide*.83);
      bulb*=1.-.237*LOWSUN*(1.-NIGHT);
      bulb*=mix(vec3(1.),vec3(.537,.607,.792)*(.51+.49*staying.w),NIGHT);
      paint=mix(paint,bulb,smoothstep(.004,.643,LIGHTS));
   }
   if(k==41.)paint=c*(.416+.317*shadow+.295*ld)+vec3(.068,.112,.147);
   if(k==35.)paint=mix(paint,c*.858,LIGHTS);
   if(wet>.012)paint=wetPaving(p,paint,amount,lamp,wet,salt);
   float polish=wet>.012?.282+1.088*amount:1.;
   paint+=wetSpec*polish*(.582+textureLod(dabs,p.xz*.091,0.).g*.634);
   paint=volume(p,paint,salt);
   paint=atmosphere(p,paint,c,plant,shadow);
   float wide=smoothstep(114.,1150.,SPAN);
   if(NIGHT>.0&&wide>.0){
      float rise=smoothstep(0.,26.,p.y);
      float s=textureLod(field,mapUV(p.xz),1.).b;
      float spill=SAT((s-.124)*2.34);
      float opening=float(k==4.||k==6.||k==19.)*occupied;
      float glimmer=SAT(warmScale+opening);
      vec3 city=paint*mix(vec3(.648,.685,.789),vec3(1.118,1.029,.997),rise*.634+glimmer*.881);
      city+=vec3(.144,.111,.081)*opening*LIGHTS;
      city+=vec3(.094,.055,.025)*staying.w*spill*(1.-rise*.973);
      city+=lamp*vec3(.309,.246,.151);
      paint=mix(paint,city,wide*NIGHT);
   }
   if(wide>.004&&NIGHT<1.){
      float light=smoothstep(.393,.791,dot(paint,vec3(.297,.591,.112)));
      float distance=SAT(.353+tc.y*.562);
      vec3 grove=mix(paint*vec3(.931,.957,1.039),paint*vec3(.754,.871,.813),light);
      float dapple=textureLod(dabs,p.xz*.000318,1.).b;
      grove+=vec3(-.003,.029,.018)*dapple;
      float day=(1.-NIGHT)*(1.-FALL*.687)*(1.-SNOW*.86);
      paint=mix(paint,grove,wide*plant*day*.869);
      paint=mix(paint,veil,wide*pow(tc.y,3.)*(.144+.111*RAIN)*(1.-NIGHT));
   }
   // The district lens gathers the highlights on roofs and the pale
   // leaves into a quieter outer ring. Keep the same daylight on the
   // foreground masonry and the palette at the first two magnifications.
   if(SPAN>104.){
      float district=smoothstep(104.,241.,SPAN)*(1.-smoothstep(341.,658.,SPAN));
      float day=(1.-NIGHT)*(1.-.872*SNOW)*(1.-.627*FOG);
      vec2 center=(tc-.5)*vec2(1.128,1.046);
      float r=dot(center,center);
      float rim=smoothstep(.032,.349,r);
      float off=smoothstep(.181,.639,abs(dot(p-focus,eye))/SPAN);
      float nearAxis=(1.-smoothstep(.016,.141,r))*(1.-.61*off);
      float light=smoothstep(.281,.791,dot(paint,vec3(.262,.647,.091)));
      float item=smoothstep(.138,.591,n.y)*smoothstep(1.,9.,p.y);
      float gain=(.51+.49*light)*(.748+.33*plant+.415*item);
      float glare=clamp((rim*.632+.581*off)*gain,0.,1.);
      float clear=day*district*(1.-.665*WET);
      paint*=1.-vec3(.274,.258,.185)*glare*clear;
      paint+=vec3(.047,.032,.011)*clear*nearAxis*light*(1.-.596*plant);
      // Low-angle light on a strongly facing wall is brightest at the
      // masonry. Curb the surrounding sheen and keep skylight cool.
      float evening=clear*LOWSUN*(1.-CLOUDS);
      float gold=nearAxis*(.15+.851*vertical)*(.389+.611*ao);
      paint+=vec3(.112,.073,.014)*evening*gold*(1.-plant);
      paint*=1.-evening*vec3(.164,.095,.062)*(.7+glare)*(plant+.478*float(n.y>.7));
      paint*=1.-NIGHT*district*vec3(.128,.167,.107)*(.69*off+.321*rim);
   }
   ${overview}
   paint=paintedMargin(p,paint,k,ao,direct,top,shadow,plant,lamp);
   float anim=k==24.?.271:k==21.?.184:wet>.1?.499-.106*amount:plant>.5?.759:rye>.5?.922+.059*SAT(g.a):(k==11.||k==12.)?.58:1.;
   paint=timeTone(paint);
   colour=vec4(retainLight(paint,tc),anim);
}
`


// One inexpensive lighting pass for the reflected world. The water surface
// and wet pavement sample this at their own heights with different roughness.
export const reflection=global+'\n#define WATER_MIRROR\n'+lamps+/*glsl*/`
in vec2 tc;
out vec4 colour;
uniform sampler2D shell,normals;
uniform highp sampler2DShadow shadowTex;
uniform mat4 lightVP;
void main(){
    float z=textureLod(sight,tc,0.).r;
    if(z>.99996){
       vec3 skyImage=mix(veil,dome,.34+.40*tc.y);
       colour=vec4(skyImage,0.);
       return;
    }
    vec4 sw=textureLod(shell,tc,0.);
    vec4 g=textureLod(normals,tc,0.);
    vec3 p=worldAt(tc,z),n=normalize(g.xyz*2.-1.);
    float k=floor(sw.a*255.+.5),plant=float(k>=32.&&k<=39.);
    float occupied=k>=65.&&k<=128.?(k-65.)/63.:1.;
    if(k==62.||k==63.||k>=65.&&k<=128.)k=k==63.?7.:4.;
    vec3 q=(lightVP*vec4(p+n*.12,1.)).xyz*.5+.5;
    float facing=SAT(dot(n,sun));
    float light=textureLod(shadowTex,q,0.);
    vec3 c=sw.rgb;
    vec3 v=c*(sky*(.526+.174*n.y)+beam*(.266+.49*facing)*light)*(.487+.513*g.a);
    v=mix(v,sky*(.134+.341*dot(c,vec3(.25,.64,.11)))+beam*.237*facing,NIGHT);
    vec3 spec;
    vec3 lamp=lightAtNight(p,n,c,plant,k,0.,spec);
    v+=lamp*vec3(.986,.855,.66);
    if(k==4.)v=mix(v,c*1.34,smoothstep(.03,.722,LIGHTS)*occupied);
    if(k==6.||k==19.)v=mix(v,vec3(1.5,1.16,.618),smoothstep(0.,.528,LIGHTS));
    if(k==7.)v+=dome*.115;
    colour=vec4(v,1.);
}
`

