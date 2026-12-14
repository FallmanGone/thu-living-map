import {sheet} from './spring.js'
import {pads,pondReflection} from './rafts.js'
import {coastUniform} from './wave.js'

// A water film first collects in broad depressions and follows minute chips
// around their margins. Keep it anchored in metres as the observer turns.
export const wetMask=/*glsl*/`
float puddle(vec2 p){
  vec2 t=mat2(.998578,.053315,-.053315,.998578)*p;
  vec3 low=textureLod(dabs,t*vec2(.00421,.00832),0.).rgb;
  vec3 high=textureLod(dabs,mat2(.692,.722,-.722,.692)*t*.02231+.386,0.).rgb;
  float basin=.491*low.g+.274*low.b+.201*high.g+.126*high.b+.056*high.r-.068;
  if(moving<.5){
     vec3 grit=textureLod(dabs,p*.121,.281).rgb-.5;
     basin+=.042*grit.b+.028*grit.g+.013*grit.r;
  }
  if(vergeArea.z>.0){
     vec4 wear=streetAt(p);
     basin+=(1.-smoothstep(.021,.174,wear.x))*.039+.024*(1.-wear.b)-.117*(1.-smoothstep(.34,.54,wear.g));
  }
  // Fill the deepest chips first. The surrounding stone can already
  // be wet without showing a recognisable reflection.
  float depth=smoothstep(.0,.64,PUDDLES);
  return depth*smoothstep(.453,.556,basin-.123*(1.-depth));
}
`


export const reflected=wetMask+coastUniform+/*glsl*/`
uniform sampler2D mirror;
uniform mat4 mirrorVP;
uniform vec4 mirrorInfo;
float lum3(vec3 c){return dot(c,vec3(.299,.587,.114));}
// An orthographic view gives every pool the same reflected elevation, so a
// literal sky lookup paints one flat colour over all water. Paint what a
// perspective camera would see instead: rows near the top of the frame
// mirror the pale horizon, rows at the bottom the deeper zenith. Soft
// clouds float over it, anchored in map metres. Everything follows the
// scene's own sky (veil, dome).
//
// dimSky: dim colours read less saturated and a little darker (rod vision).
// One rule for day, dusk and night: a bright colour keeps its saturation,
// a dark one turns to indigo without a separate night palette.
vec3 dimSky(vec3 c){
    float l=lum3(c);
    float lit=smoothstep(.03,.32,l);
    return mix(vec3(l),c,mix(.66,1.,lit))*mix(vec3(.74,.84,.93),vec3(1.),lit);
}
vec3 skyInWater(vec3 p){
    float row=SAT(.5+dot(p-focus,upV)/max(1.,viewSpan.y));
    float q=textureLod(dabs,p.xz*.001176,0.).b;
    vec3 base=mix(veil,dome,SAT(.86-.52*row+.4*(q-.5)));
    // A clear sky is never as pale as the haze palette: give the reflected
    // sky at least a modest saturation (a winter dome turns steel blue, a
    // summer or sunset sky is already richer and stays as it is).
    float chroma=max(base.r,max(base.g,base.b))-min(base.r,min(base.g,base.b));
    float least=.25*(1.-CLOUDS)*(1.-FOG);
    base=vec3(lum3(base))+(base-lum3(base))*clamp(least/max(chroma,.01),1.,2.5);
    base*=mix(.78,1.08,row);
    vec2 c=mat2(.83,.56,-.56,.83)*(p.xz*.00213)-wind*seconds*.00055;
    vec3 n=textureLod(dabs,c,1.1).rgb;
    float puff=smoothstep(.45,.81,.62*n.g+.38*n.b+.2*(q-.5));
    float cover=(.2+.62*CLOUDS)*(1.-.45*FOG);
    // City light on the low sky and on cloud bellies, only where lamps are lit.
    vec3 glow=vec3(.074,.062,.046)*row*row*LIGHTS;
    vec3 cloud=mix(base,vec3(lum3(base))*1.35+.035,.5)+glow*.7;
    return dimSky(mix(base,cloud,puff*cover))+glow;
}
vec3 lastSky;
vec2 lastUV;
float mirrorKeep=0.;
vec3 reflectionAt(vec3 p,vec2 wiggle,float lod,float smear,out float object){
    vec3 skyTone=skyInWater(p);
    lastSky=skyTone;
    object=.0;
    if(mirrorInfo.x<.5)return skyTone;
    vec2 uv=(mirrorVP*vec4(p,1.)).xy*.5+.5;
    float height=mirrorInfo.z;
    vec2 offset=wiggle*vec2(height/mirrorInfo.y,1.)/mirrorInfo.w;
    uv+=offset;
    lastUV=uv;
    float clip=1.-smoothstep(.47,.501,max(abs(uv.x-.5),abs(uv.y-.5)));
    vec4 c=textureLod(mirror,uv,lod);
    if(smear>.01&&quality>.5&&moving<.5){
       vec2 blur=vec2(0.,smear/mirrorInfo.w);
       vec4 near=textureLod(mirror,uv+blur,lod+.28)+textureLod(mirror,uv-blur,lod+.28);
       vec4 far=textureLod(mirror,uv+blur*2.517,lod+.495)+textureLod(mirror,uv-blur*2.517,lod+.495);
       c=c*.352+near*.233+far*.091;
    }
    // The reflection pass paints empty sky with the plain palette. Swap
    // it for the water sky so near and far pools share one gradient.
    c.rgb=mix(skyTone,c.rgb,SAT(c.a));
    // Release the planar reflection progressively. This also covers
    // the northern stream, wet pavement and the raised mirror basin.
    float last=quality<.5?smoothstep(111.,154.,SPAN):smoothstep(641.,812.,SPAN);
    clip*=1.-last;
    mirrorKeep=1.-last;
    object=c.a*clip;
    return mix(skyTone,c.rgb,clip);
}
// Bright lamps and windows in the captured reflection, gathered along
// the view's vertical. Ripples stretch each one into a column of light.
vec3 brightOnly(vec4 c){
   // Alpha marks reflected objects; the empty sky never counts as a lamp.
   float l=max(c.r,max(c.g,c.b));
   return c.rgb*SAT(c.a)*smoothstep(.2,.7,l)*(.45+.55*SAT((c.r-c.b)*2.6+.1));
}
vec3 streakAt(float len,float lod,float taps){
   if(mirrorInfo.x<.5)return vec3(0.);
   vec3 sum=vec3(0.);
   float span=len/mirrorInfo.w;
   for(int i=1;i<=4;i++){
      float f=float(i);
      if(f>taps)break;
      float o=span*f*f/(taps*taps);
      float w=1.-.16*f;
      sum+=w*(brightOnly(textureLod(mirror,lastUV+vec2(0.,o),lod))
             +.8*brightOnly(textureLod(mirror,lastUV-vec2(0.,o*.75),lod)));
   }
   return sum*(4./taps)*mirrorKeep;
}
vec3 wetPaving(vec3 p,vec3 base,float amount,vec3 lamp,float wet,float salt){
   float damp=SAT((PUDDLES-.324)*2.11);
   // Several hundred paving slabs fit in a district frame. Their slight
   // changes of pitch break up the bright windows in a wide reflection.
   float district=smoothstep(76.,195.,SPAN);
   vec2 join=mat2(.9964,.0847,-.0847,.9964)*p.xz;
   vec2 course=floor((join+.18)/vec2(3.24,2.28));
   float set=hash2(course);
   float dryHigh=smoothstep(.223,.702,textureLod(dabs,p.xz*vec2(.00761,.0131)+.177,0.).b+.257*(set-.5));
   float pool=SAT(amount+.33*(damp-.563));
   pool*=1.-district*(.37*dryHigh+.42*(1.-smoothstep(.08,.87,pool)));
   vec3 rough=textureLod(dabs,p.xz*vec2(.121,.267),0.).rgb-.5;
   vec3 grain0=textureLod(dabs,p.xz*vec2(.0261,.063),.3).rgb-.5;
   vec2 normal=rough.gr+vec2(grain0.g,grain0.r)*.737;
   float polish=.174+.794*pool;
   vec2 d=normal*vec2(.148,.316)*(.964-.641*pool)+district*(vec2(set,fract(3.13*set))-.5)*vec2(.227,.686);
   float level=clamp(1.+log2(48./max(8.,SPAN))+(1.-pool)*1.179+district*(1.54+.488*dryHigh),0.,3.);
   float object;
   vec3 mirrorColour=reflectionAt(p,d,level,.138+.64*(1.-pool),object);
   float viewAngle=1.-eye.y;
   float fresnel=.114+.568*viewAngle*viewAngle;
   float sparkle=SAT((mirrorColour.r-mirrorColour.b)*1.473)*LIGHTS;
   float weight=SAT(wet*(.285+fresnel+.125*damp+.095*grain0.g)*polish)*(1.-district*(.15+.47*dryHigh));
   vec3 dry=mix(base,base*(.93-.173*wet)+dome*.029,smoothstep(.012,.42,wet));
   vec3 tint=mix(dry,mirrorColour*vec3(.86,.919,.997),weight);
   tint+=mirrorColour*(.164+.273*pool)*sparkle*wet*(1.-district*(.426+.524*dryHigh));
   return tint;
}
// Rain on everything that is not paving. Each class keeps its own
// response: roofs darken and mirror the sky, flat roofs and sports
// surfaces collect shallow ponds, lawns deepen with a fine broken glitter
// (never a mirror), leaves turn darker and glossier. All follow the same
// continuous WET and PUDDLES tracks as the streets.
vec3 wetSurface(vec3 p,vec3 n,float k,vec3 c,vec3 paint,float ao,float top,float plant,float blade,float vertical,float shadow){
   float wet=SAT(WET*1.4);
   float up=smoothstep(.6,.95,n.y);
   float turf=float(k==17.&&c.g>c.r*1.08&&c.g>c.b*1.04);
   float sport=float(k==16.||k==17.)*(1.-turf);
   float roof=SAT(float(k==9.||k==2.||k==3.)+up*float(k==0.||k==8.||k==10.||k==1.))*float(p.y>2.4);
   float lawn=SAT(blade+turf);
   float leaf=plant;
   float stone=SAT(1.-roof-sport-lawn-leaf);
   vec3 r=reflect(-eye,n);
   float upward=smoothstep(-.05,.6,r.y);
   float facing=1.-SAT(dot(n,eye));
   float fres=mix(.1,.62,facing*facing);
   float pixel=SPAN/res.y;
   vec3 skyR=skyInWater(p);
   vec3 h=normalize(eye+sun);
   float glint=pow(SAT(dot(h,n)),72.)*shadow*(1.-NIGHT*.4);
   float lum=dot(paint,vec3(.299,.587,.114));
   // Wet albedo: darker, slightly richer. Lawns and leaves gain colour.
   float darken=wet*(.3*roof+.34*sport+.2*lawn+.15*leaf+.11*stone*(.6+.4*vertical));
   paint=mix(vec3(lum),paint,1.+wet*(.28*lawn+.2*leaf+.08*roof));
   paint*=1.-darken*(1.-.35*NIGHT);
   // Roofs and rubber: a sky film over the whole surface, broken along
   // tile flutes and joints by a small sub-metre mottle.
   float mottle=.62+.76*textureLod(dabs,p.xz*.083+p.y*.031,max(0.,log2(pixel*9.))).g;
   float gloss=wet*mottle*(.62*roof+.7*sport+.16*stone)*ao;
   paint=mix(paint,skyR*.78,SAT(gloss*fres*upward*.75));
   paint+=beam*glint*gloss*.5;
   // Flat roofs and courts hold shallow ponds once PUDDLES rises.
   if(PUDDLES>.02&&roof>.3&&n.y>.85){
      float pool=puddle(p.xz*1.31+vec2(37.,-11.))*smoothstep(.85,.97,n.y)*roof;
      vec3 pond=mix(paint*.5,skyR*(.72+.2*facing),.55+.2*NIGHT)+beam*glint*.5;
      paint=mix(paint,pond,pool*.75);
   }
   // Lawns: deeper and fine glitter on blade tips, fading to a soft
   // sheen where single drops are smaller than a pixel.
   if(lawn>.01||leaf>.01){
      float far=smoothstep(.07,.32,pixel);
      vec3 drops=textureLod(dabs,p.xz*vec2(1.83,1.61)+p.y*.7,0.).rgb;
      float sparkle=smoothstep(.83,.97,drops.g*.7+drops.b*.3)*(1.-far);
      vec3 shine=skyR*.55+beam*shadow*.42+vec3(.02,.025,.03);
      float wetGrass=wet*lawn*(sparkle*.42+.05*far+.04*upward)*ao;
      float wetLeaf=wet*leaf*ao*(.1*top*top+.07*pow(facing,2.)+sparkle*.22);
      paint+=shine*(wetGrass+wetLeaf);
   }
   return paint;
}
// Broken, milky pressure lines in cold ice. Two unequal scales, bent by
// sub-metre noise. Only a few stretches of each seam have trapped snow.
vec2 fractures(vec2 p, float f){
    vec2 cell=floor(p),u=fract(p)-.5;
    float a=5.,b=5.;vec2 i=vec2(0.),j=i;
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
      vec2 q=vec2(float(x),float(y));
      vec2 r=textureLod(dabs,(cell+q+.5)/256.,0.).rg-.5;
      vec2 v=q+vec2(r.x,fract(r.x*5.197+r.y*3.03)-.5)*.876-u;
      float d=dot(v,v);
      if(d<a){j=i;b=a;a=d;i=v;}
      else if(d<b){j=v;b=d;}
    }
    float separation=.5*(b-a)*inversesqrt(max(.011,dot(i-j,i-j)));
    return vec2(1.-smoothstep(.0,.011+f,separation),1.-smoothstep(.0,.047+f,separation));
}
vec3 frostGlaze(vec2 pos,float shade,float nearBank,float cell,vec3 flow,vec3 basin,vec3 bed,vec3 reflection,vec3 pool,float ice){
   vec2 chisel=textureLod(dabs,pos*.06317,.0).gb-.5;
   vec2 chip=textureLod(dabs,(pos+chisel*.11)*.235,.0).gb-.5;
   float gap=(1.-nearBank)*.067+bed.b*.17+basin.g*.056+flow.g*.043;
   float cover=smoothstep(.192,.618,ice-gap);
   float drift=SAT(.171+bed.g*.376+basin.b*.249+basin.g*.112+flow.g*.177+nearBank*.446+chisel.x*.124+chip.y*.046);
   vec3 pane=mix(vec3(.089,.197,.289), vec3(.398,.577,.663), .415+.26*bed.g+.332*drift);
   pane*=sky*(.701+.186*drift)+beam*shade*.873;
   pane+=vec3(.038,.083,.107)*(1.-.675*NIGHT);
   pane=mix(pane,reflection*vec3(.786,.856,.963),.211-.123*drift);
   float seam=0.;
   if(cell<.4){
      vec2 bend=bed.bg*.885+basin.gb*.553+flow.gb*.186;
      bend+=chisel*.241+chip*.123+.062*(textureLod(dabs,pos*.7,.0).bg-.5);
      vec2 big=fractures((pos+bend)*.179,.073*cell);
      vec2 hair=fractures(mat2(.548,.837,-.837,.548)*(pos+bend*.731)*.447,.283*cell);
      seam=(.512*big.x+.198*big.y)*smoothstep(-.537,.197,bed.g+.52*basin.g+.371*chisel.y+.17*chip.x);
      seam+=.284*hair.x*smoothstep(-.202,.488,flow.b+bed.g*.647+chisel.x*.329);
      seam*=(1.-smoothstep(.076,.4,cell))*(.397+.617*smoothstep(-.11,.467,bed.g-.619*flow.g));
   }
   vec3 snow=(sky*.696+beam*.476*shade+vec3(.046,.044,.078))*(.866+.118*drift);
   float cap=smoothstep(.431,.686,drift+.127*flow.b+.176*flow.g+.127*chip.x);
   pane=mix(pane,snow,SAT(cap+seam*.58+.133*drift));
   pane+=vec3(.094,.097,.103)*(seam+.124*chisel.y+.132*chip.x)*(1.-.82*NIGHT);
   return mix(pool,pane,cover);
}
// Wind across the water is fixed in map metres. Long swell turns gently at
// the banks. A second set of finer facets crosses its crests. Only the
// reflected displacement is projected into the view's coordinate system.
${sheet}
vec3 waterColour(vec3 p,float shade,float salt,inout vec3 sheen,inout vec3 lamp,vec3 lit,vec3 albedo){
   float depth=max(.0,bankDistance(p.xz));
   float nearBank=1.-smoothstep(.047,2.712,depth);
   float ice=SNOW*WINTER*(1.-WET);
   vec2 side=vec2(-wind.y,wind.x);
   vec2 xy=vec2(dot(p.xz,wind),dot(p.xz,side));
   float cell=SPAN/(res.y*max(.34,eye.y));
   float blur=clamp(log2(11.*cell),0.,4.);
   float close=1.-smoothstep(.048,.42,cell);
   float gust=.74+min(1.,air.w*.13)+RAIN*.249;
   vec3 bed=textureLod(dabs,p.xz*.0032,.2).rgb-.5;
   vec3 basin=textureLod(dabs,p.xz*.011,.2).rgb-.5;
   vec3 arc=textureLod(dabs,xy*vec2(.0271,.0183),blur).rgb-.5;
   vec2 bend=xy+arc.bg*.21+basin.gb*.368;
   vec3 wave=textureLod(dabs,bend*vec2(.0156,.00923),blur).rgb-.5;
   mat2 oblique=mat2(.827,.562,-.562,.827);
   vec3 cap=textureLod(dabs,oblique*(bend+wave.gb*.061)*vec2(.0341,.0191),blur).rgb-.5;
   vec2 face=vec2(wave.r+.414*arc.g,.49*wave.g-.39*arc.b);
   face+=oblique*vec2(.752*cap.r,.58*cap.g)*close;
   face*=gust*(1.-.92*ice)*(.817-.327*nearBank);
   vec2 slope=(face.x*wind+face.y*side);
   vec2 shift=vec2(dot(slope,rightV.xz),dot(slope,normalize(eye.xz)));
   shift*=vec2(.238,.416);
   float object;
   float level=clamp(log2(20./max(7.,SPAN))+.318,.03,1.611);
   vec3 image=reflectionAt(p,shift,level,.012+.034*RAIN,object);
   ${pondReflection}
   // Without the mirror camera (far away, or moving on the light path)
   // keep the reflected banks as broad silhouettes of the actual trees,
   // sampled up the reflected eye ray, on every river and pond.
   // lit is the map's water albedo shaded like the banks, so lit/albedo is
   // the light falling on this spot (see the body below).
   vec3 light=lit/max(albedo,vec3(.05));
   float noMirror=1.-mirrorKeep;
   vec2 ray=eye.xz/max(.34,eye.y);
   if(noMirror>.001&&!lotusPond){
      float nearTree=textureLod(groveHeight,.5+(p.xz-6.8*ray)/4800.,.29).r;
      float farTree=textureLod(groveHeight,.5+(p.xz-12.1*ray)/4800.,.53).r;
      float crown=max(.76*smoothstep(5.,11.,32.*nearTree),.63*smoothstep(10.,17.,32.*farTree));
      crown*=(1.-.629*WINTER)*noMirror;
      // Reflected crowns: the shaded side of the same light the banks get.
      vec3 leafDark=light*vec3(.07,.1,.075);
      image=mix(image,leafDark,.8*crown);
      object=max(object,crown);
   }
   // One water for every time and weather, with only its material
   // changing by season. The light comes from the ground lighting of this
   // very spot: lit is the map's water albedo shaded like the banks (sun
   // and shadow, sky, low-sun gilding, the night palette, snow light), so
   // light is that light itself. The material: in summer a jade body
   // rich in algae with an olive rim over silt; in autumn browner; in
   // winter clear, cold and dark over a grey bed.
   float deep=SAT(smoothstep(.4,5.,depth)+.3*bed.g+.18*basin.g);
   float moss=SAT(.472+.574*basin.g+.361*arc.b+.427*wave.g+.379*cap.g);
   vec3 rim=albedo*mix(vec3(.86,1.,.8),vec3(1.12,1.1,.82),moss);
   vec3 body=albedo*vec3(.5,.68,.72);
   rim=mix(rim,vec3(.33,.36,.26)+.05*moss,FALL*.5);
   body=mix(body,vec3(.15,.23,.22),FALL*.5);
   rim=mix(rim,vec3(.25,.28,.27)+.04*moss,WINTER*.85);
   body=mix(body,vec3(.13,.185,.215),WINTER*.85);
   // The same reading of dim colour as for the sky: at night the body
   // turns to a quiet indigo instead of the saturated ground blue.
   vec3 base=dimSky(light*mix(rim,body,deep));
   // How much of the world above is mirrored depends only on the angle:
   // more for reflected objects, more for the far rows of a perspective
   // view, less on the shallow rim. Never on the time of day.
   float sees=1.-smoothstep(.17,.881,eye.y);
   float camera=dot(slope,normalize(eye.xz));
   float row=SAT(.5+dot(p-focus,upV)/max(1.,viewSpan.y));
   float weight=mix(.26+.24*sees,.42+.2*sees,object)+.14*camera;
   weight+=(.22*row-.07)*(1.-.5*nearBank)*(.35+.65*smoothstep(40.,160.,SPAN));
   weight=SAT(weight-.22*nearBank-.04*shade);
   // Water keeps a little of its own green in every reflection.
   vec3 pool=mix(base,image*mix(vec3(.76,.88,.86),vec3(.84,.9,.93),WINTER),weight);
   vec3 h=normalize(sun+eye);
   vec3 normal=normalize(vec3(-slope.x*.194,1.,-slope.y*.194));
   float sunward=SAT(dot(normal,h));
   float gleam=pow(sunward,142.);
   float splash=smoothstep(.223,.549,dot(-slope,sun.xz))*.243;
   float chain=smoothstep(.36,.61,camera+.064*basin.b+.148*cap.g);
   pool+=beam*shade*close*(gleam*.281+splash*.137+chain*.156);
   // Far away single facets are smaller than a pixel. Wind-ruffled lanes
   // gather them into a soft sheen of the whole sky, calm lanes stay
   // glassy and hold the reflection. The lanes run long along the wind.
   float far=smoothstep(.055,.5,cell);
   float r1=textureLod(dabs,xy*vec2(.0039,.047)+vec2(seconds*.0012*gust,0.)+bed.gb*.035,.6).g;
   float r2=textureLod(dabs,xy*vec2(.011,.103)+.31,.5).b;
   float lanes=.62*r1+.38*r2+.1*basin.b;
   float ruffle=smoothstep(.38,.66,lanes)*(.5+.5*min(1.,air.w*.2+RAIN))*(1.-.9*ice);
   float toward=SAT(dot(reflect(-eye,vec3(0.,1.,0.)),sun));
   float glitter=pow(toward,4.)*.5+pow(toward,36.)*1.4;
   // A ruffled lane mirrors a wider patch of sky: the gradient averaged
   // toward the zenith, never brighter than the sky itself.
   vec3 hemisphere=mix(lastSky,dimSky(mix(veil,dome,.5)),.42);
   vec3 gloss=hemisphere*.96+beam*shade*glitter*(.3+.2*LOWSUN);
   float ruffleMix=ruffle*(.1+.9*far)*(1.-.55*nearBank)*(1.-.4*object);
   pool=mix(pool,mix(pool,gloss,.45),ruffleMix);
   // Thin painted lines where the lanes turn catch the light far off.
   float edge=1.-smoothstep(.0,.016+.022*far,abs(lanes-.55));
   pool+=edge*far*(1.-nearBank)*(hemisphere*.1+beam*shade*glitter*.2)*(1.-ice);
   // Thin light around the waterline, not a continuous white outline.
   float glint=smoothstep(-.02,.38,basin.g+.384*wave.r+.267*arc.b);
   float width=.068+min(.123,cell);
   float lip=1.-smoothstep(.0,width,abs(depth-.277+.086*wave.g));
   pool*=1.-.51*exp(-3.15*depth);
   pool+=lip*glint*(mix(base,lastSky,.5)*.3+beam*.242*shade);
   // The night palette lifts every surface to one blue. Water is the
   // darkest thing on the map and steps back below its banks, so a pond
   // still reads as a pond. The far lotus channels follow in the same
   // light; lamps and their columns are added on top afterwards.
   float nightStep=1.-.24*NIGHT;
   pool*=nightStep; base*=nightStep; lastSky*=nightStep;
   ${pads}
   // Ripple crests across the view break each lamp column into dashes,
   // finer with distance, drifting with the wind.
   float period=max(.75,6.5*cell);
   float along=dot(p.xz,normalize(eye.xz));
   float crest=sin(along*6.2832/period+3.6*wave.r+2.8*cap.g+4.7*arc.b+seconds*1.25*gust);
   float dash=smoothstep(-.1,.7,crest)*(.6+.4*smoothstep(.3,.7,r1));
   if(LIGHTS>.002){
      // Light travelling through water loses the direct orange cast. Fine
      // waves break up each warm reflection into small disconnected facets.
      float hit=SAT((image.r-image.b)*2.77);
      float shine=smoothstep(-.036,.336,camera+.097*cap.g-.37*cap.r);
      float glow=.418+.318*basin.b+.327*arc.g;
      float touch=SAT(nearBank*.624+.616*ice);
      float diffuse=mix(.328,.811,touch);
      lamp*=diffuse*vec3(1.08,.953,.794);
      sheen*=mix(.292+.99*shine+.637*glow,.114,ice);
      // Far away each lamp's column must stay readable: brighter, broken.
      sheen*=(1.+2.6*far)*mix(1.,.3+1.4*dash,.35+.65*far);
      pool+=vec3(1.,.476,.119)*(.272+.423*shine)*hit*LIGHTS;
   }
   if(LIGHTS>.015){
      // Windows and lamps captured by the mirror, stretched into columns.
      vec3 column=streakAt(1.8+.026*SPAN,level,quality>.5&&moving<.5?4.:2.)*1.4;
      pool+=column*dash*LIGHTS*(.36-.22*ice)*(1.-.45*nearBank)*(.45+.55*far);
   }
   if(ice>.14)pool=frostGlaze(p.xz,shade,nearBank,cell,arc,basin,bed,image,pool,ice);
   return pool;
}
`
