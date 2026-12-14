import {lit} from './radiance.js'
import {smooth} from '../environment.js'

// The integrated adapter should never compute the elaborate daylight
// canopy after the sun has set. Fade it into the diffuse contribution
// before using the shorter programme. Only fold constants at exact limits.
export function quickFilm(materials,u){
 const {x:night,z:lights}=u.time.value
 const {x:rain,y:snow,z:fog}=u.weather.value
 const wash=Math.max(1-smooth(9.42,19,u.space.value.w),smooth(.05,.52,rain),smooth(.08,.46,snow),smooth(.39,.81,fog))
 const mode=night===1?'NIGHT':wash===1?'TWILIGHT':lights===0&&!wash?'DAY':'BLEND'
 const mat=materials[mode]
 mat.uniforms.quickWash.value=wash
 return mat
}

// Shared projection, fog colour, water and material IDs; no separate palette
// textures. On integrated hardware the motion path uses one hardware-PCF tap
// and four probes in the tangent plane of the first visible surface.
function specialize(source,name,body){
 const head=new RegExp('\\b'+name+'\\s*\\([^;{}]*\\)\\s*\\{').exec(source)
 if(!head)return source
 const first=head.index+head[0].length
 let level=1
 for(let i=first;i<source.length;i++){
    if(source[i]==='{')level++
    if(source[i]==='}'&&!--level)return source.slice(0,first)+body+source.slice(i)
 }
 return source
}

const probes=/*glsl*/`
    returnLight=vec3(0.);
    // Compare depth to the projected local plane rather than to the raw
    // centre depth. A flat tilted roof then stays smooth. The crossed probes
    // use different radii for nearby joints and larger-scale recesses.
    float unit=SPAN/res.y;
    vec2 distance=max(vec2(2.),round(vec2(.0052,.0138)*res.y));
    vec2 r=distance*unit;
    vec2 d=distance/res;
    vec2 e=vec2(d.x,0.);
    vec2 f=vec2(0.,d.y);
    vec4 z=vec4(textureLod(sight,tc+e,0.).r,textureLod(sight,tc-e,0.).r,
                textureLod(sight,tc+f,0.).r,textureLod(sight,tc-f,0.).r);
    vec4 dz=(depth-z)*3800.;
    vec2 slope=vec2(dot(n,rightV),dot(n,upV))*r;
    vec4 diff=vec4(slope.x,-slope.x,slope.y,-slope.y)+dot(n,eye)*dz;
    vec4 r2=dz*dz+r.xxyy*r.xxyy;
    vec4 w=clamp(1.075-r2*.108,0.,1.);
    return min(.63,dot(max(vec4(0.),diff*inversesqrt(r2)-.057),w)*.56);
`
const lamp=/*glsl*/`
  sheen=vec3(0.);
  vec3 spill=vec3(0.);
  if(p.y>9.8||LIGHTS<.015)return spill;
  vec2 uv=(p.xz-roomArea.xy)*roomArea.z+.5;
  if(roomArea.z>0.&&p.y<5.4&&all(lessThan(abs(uv-.5),vec2(.498))))spill+=textureLod(rooms,uv,0.).rgb*(1.-smoothstep(413.,669.,SPAN))*SAT(1.18-p.y*.204)*(.66+.34*base);
  ivec2 cell=nearbyLamps(p.xz);
  vec2 front=normalize(eye.xz);
  for(int i=0;i<min(cell.y,8);i++){
    vec4 s=atlasLamp(cell.x+i);
    if(s.w==0.)break;
    vec3 ray=s.xyz-p;
    float d2=max(.00001,dot(ray,ray));
    float d=sqrt(d2);
    vec3 incoming=ray*inversesqrt(d2);
    float range=clamp(s.y*.829,1.28,4.26);
    float f=range*range/(range*range+d2);
    float ld=dot(incoming,n);
    float response=mix(.137+.863*max(0.,ld),.42+.58*abs(ld),plant);
    float cutoff=lampEdge(range,d);
    vec3 warmth=s.w>0.?vec3(1.,.635,.195):s.w<-1.36?vec3(.587,.808,1.):vec3(1.,.825,.448);
    vec3 colour=warmth*abs(s.w)*cutoff;
    float wrap=clamp(.834+.768*incoming.y,.273,1.);
    float power=f*response*wrap;
    float vista=smoothstep(113.,1487.,SPAN);
    if(vista>.001){
       float fall=SAT(1.-d2*.00431);
       float radius=.73+vista*2.38;
       float dx=dot(ray,rightV),dy=dot(ray,upV);
       float point=SAT(1.-(dx*dx+dy*dy)/(radius*radius));
       power+=vista*(fall*fall*.186+point*point*1.671)*SAT(1.72+.34*ray.y);
       power*=1.+vista*.371;
    }
    spill+=colour*power;
    if(damp>.01&&ray.y>0.){
      float u=dot(ray.xz,vec2(-front.y,front.x))/(.122+.047*d);
      float v=(-dot(ray.xz,front)*eye.y-ray.y*length(eye.xz))/(.31+.42*s.y);
      sheen+=colour*(.915/(1.+u*u*1.84+v*v*1.46))*damp;
    }
  }
  float glow=LIGHTS*smoothstep(.015,.065,LIGHTS);
  sheen*=glow;
  return spill*glow*(base*.766+.349);
`

const functions={
   measureAO:probes,
   lightAtNight:lamp,
   dirSample:'return vec2(1.,0.);',
   volume:'return inputLight;',
   contactSky:'return 1.;',
   sunlight:/*glsl*/`
     float slope=abs(dot(n,sun));
     vec3 v=sunUV(p+n*shadowInfo.y*(1.-slope*.68)+sun*(plant*.068));
     v.z-=(shadowInfo.y*(1.109-.839*slope)+.0036)/4320.;
     return mix(textureLod(shadowTex,v,0.),1.,smoothstep(.452,.499,max(abs(v.x-.5),abs(v.y-.5))));
   `
}
const switches=/*glsl*/`
// The specialised shaders omit only terms that are exactly zero or one.
// Cloud, lamp, snow and twilight exposure share a single response curve.
uniform float quickWash;
#if defined(SWIFT_DAY)
 #define quickWash 0.
 #undef NIGHT
 #undef LIGHTS
 #define NIGHT 0.
 #define LIGHTS 0.
#elif defined(SWIFT_BLEND)
 #undef NIGHT
 #define NIGHT 0.
#elif defined(SWIFT_NIGHT)
 #undef NIGHT
 #undef LOWSUN
 #undef LIGHTS
 #define NIGHT 1.
 #define LOWSUN 0.
 #define LIGHTS 1.
#endif
#if defined(SWIFT_TWILIGHT) || defined(SWIFT_NIGHT)
 #define DIFFUSE_ONLY
#endif
`

// Both variants evaluate exactly the same diffuse term. Its amplitude
// reaches one before any expensive direct-daylight work is skipped.
const diffuse=/*glsl*/`
 #else
   float facing=SAT(n.x*.276-n.z*.43+.421);
   float chroma=dot(c,vec3(.247,.647,.106));
   float vertical=SAT(.997-abs(n.y));
   float limestone=smoothstep(.266,.91,chroma);
   vec3 paint=vec3(0.);
 #endif
   vec3 indirectSky=sky*(.26+.40*top)+SNOW*vec3(.053,.033,.038)*(1.-top);
   vec3 broad=(c+.18)*indirectSky*ao+c*beam*direct*.712;
   float crownTone=0.,crownShare=0.;
   if(plant>.5){
      float leaf=SAT(ld*.657+.312+top*.103);
      broad=c*(sky*.53+beam*leaf*leaf*.73);
      if(k==38.||k==39.){
         crownTone=SAT(.274*leaf+.17*top+.254*shadow+.33*g.a-.086);
         crownShare=smoothstep(60.,189.,SPAN);
      }
   }
 #ifdef DIFFUSE_ONLY
   paint=broad;
   reliefValue=crownTone;leafMix=crownShare;
 #else
   paint=mix(paint,broad,quickWash);
   reliefValue=mix(reliefValue,crownTone,quickWash);
   leafMix=mix(leafMix,crownShare,quickWash);
   reliefBank=mix(reliefBank,.5,quickWash);
   reliefDepth*=1.-quickWash;
   reliefExposure=mix(reliefExposure,.75,quickWash);
 #endif
`
const film=/*glsl*/`
#ifdef SWIFT_FILM
  // A display frame has no cached animation mask.
  anim=1.;
  float outer=dot(tc-.5,tc-.5);
  vec3 nightFilm=paint*(1.055-.453*outer)+vec3(.002,-.004,-.006)+vec3(.054,.016,-.026)*warmScale;
  #ifndef SWIFT_NIGHT
    // Approximate the soft warmth of volumetric light while the expensive
    // high-resolution bloom passes are asleep.
    float orange=SAT(LOWSUN*(1.-CLOUDS))*(1.-NIGHT);
    vec3 offset=vec3(.004,.011,.006)+vec3(.012,.0,.002)*WET+vec3(.005,-.003,-.004)*SNOW;
    offset=mix(offset,vec3(-.002,-.002,.004),NIGHT*NIGHT);
    offset+=vec3(.043,.028,.016)*orange*(.86+.24*plant-.78*direct-.61*vertical*limestone);
    offset+=vec3(.078,.059,.041)*SNOW*vertical*SAT((chroma-.156)*1.873)*(1.-plant)*(1.-NIGHT);
    vec3 duskFilm=paint*(1.048+smoothstep(.46,.99,dot(paint,vec3(.28,.634,.086)))*.175-outer*(.343+NIGHT*.15))+offset;
    #ifdef DIFFUSE_ONLY
    paint=duskFilm;
    #else
    float l=dot(paint,vec3(.279,.636,.085));
    paint*=1.+smoothstep(.536,1.02,l)*(.166+.182*LIGHTS+.039*WET+.145*FOG);
    paint=mix(paint,vec3(l),.057-.083*NIGHT);
    paint=(paint-.34)*(1.039-.052*FOG)+.346;
    vec3 excess=max(paint-.736,vec3(0.));
    paint=min(paint,vec3(.736))+excess/(1.+excess*(2.18+excess*1.28));
    paint*=1.037-outer*(.344+.147*NIGHT);
    paint+=vec3(.011,.009,.018)*(1.-smoothstep(.048,.287,l))*(1.-.9*NIGHT);
    paint=mix(paint,duskFilm,quickWash);
    #endif
  #endif
  paint=passingWeather(mix(paint,nightFilm,NIGHT*NIGHT),tc);
#endif
`

const lean=Object.entries(functions).reduce((s,[fn,body])=>specialize(s,fn,body),lit)
export const swift=lean
 // windowlight.js supplies a black litWalls while moving at low quality.
 .replace(/if\(LIGHTS>\.012&&k!=4\.\)\{[^}]*?litWalls[^}]+\}/,'')
 .replace(/\buniform\s+(?:highp\s+)?sampler2DShadow\s+shadowTex\s*;/,s=>switches+s)
 .replace(/\bvec3\s+earth\s*=[\s\S]*?(?=if\s*\(\s*SNOW\s*>[^)]*\)\s*\{)/,s=>'\n#ifndef DIFFUSE_ONLY\n'+s+diffuse)
 .replace('float incidence=pow(SAT(ld),.873);','float incidence=SAT(ld)*(1.19-.19*SAT(ld));')
 .replace('texture(dabs,p*.00982)','textureLod(dabs,p*.00982,0.)')
 .replace('paint+=wetSpec*polish*(.582+textureLod(dabs,p.xz*.091,0.).g*.634);','paint+=wetSpec*polish*.899;')
 .replace(/\bcolour\s*=\s*vec4\(\s*retainLight\(paint,tc\)\s*,\s*anim\s*\)\s*;/,s=>film+s)

