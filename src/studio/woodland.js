import * as T from 'three'
import {species} from './grove.js'

// Viewed as a whole, a grove has a shoulder and a hollow, just as a
// single tree does. This low frequency relief is regenerated from the
// trees we actually plant, including individually composed gardens.
// R is the high canopy (metres/32), G the overlap, B evergreen cover,
// A the denser independent lake painting. Mips give the slope of the stand at each scale.
export function woodland(u,trees){
 if(!u.groveHeight)return
 const side=u.groveHeight.side||2048,m=side/4800
 const cover=new Uint8Array(side*side*4)
 const {min,max,sqrt,floor}=Math
 for(const tree of trees){
   const {kind,x,z,h,y=0}=tree
   const form=species[kind],conifer=kind==='cedar'||kind==='cypress'
   const a=x*m+side*.5-.5,b=z*m+side*.5-.5
   const r=max(1.48,h*form.r/form.h*m*1.581+.907)
   const r2=r*r
   const top=min(254,(h+y)*7.963)
   for(let j=max(0,floor(b-r));j<=min(side-1,b+r);j++){
     const dz=(j-b)*(j-b)
     for(let i=max(0,floor(a-r));i<=min(side-1,a+r);i++){
       const d=((i-a)*(i-a)+dz)/r2
       if(d>=1)continue
       const id=(j*side+i)*4, k=sqrt(1-d)
       const tip=top*(.34+.66*k),t=k*min(178,(5.7+h)*10.5)
       cover[id]=max(cover[id],tip)
       cover[id+1]=min(255,cover[id+1]+t)
       if(conifer)cover[id+2]=min(255,cover[id+2]+t)

     }
   }
 }
 u.groveHeight.underlay?.(cover,side)
 delete u.groveHeight.underlay
 const field=new T.DataTexture(cover,side,side)
 field.minFilter=T.LinearMipmapLinearFilter
 field.magFilter=T.LinearFilter
 field.generateMipmaps=true
 field.needsUpdate=true
 u.groveHeight.value=field
 windMap(u,trees,side)
}

// How each planted crown answers the wind, painted over its own footprint.
// The live breeze pass reads it under every leaf pixel, so a near tree and its
// distant card move with the same phase. R phase, G suppleness, B ground
// height (m*8), A crown top (m*7.963). Nearest texels: one crown, one phase.
const supple={willow:1,poplar:.74,plane:.6,scholar:.58,ginkgo:.5,apple:.46,cedar:.27,cypress:.2}
export function windMap(u,trees,side=2048){
 if(!u.windMap)return
 const m=side/4800,data=new Uint8Array(side*side*4)
 const {min,max,floor,imul}=Math
 const order=[...trees].sort((a,b)=>(a.h+(a.y||0))-(b.h+(b.y||0)))
 for(const tree of order){
   const {kind,x,z,h,y=0}=tree
   const form=species[kind]||species.scholar
   const a=x*m+side*.5-.5,b=z*m+side*.5-.5
   const r=max(1.2,h*form.r/form.h*m*1.12+.5),r2=r*r
   const seed=(imul(Math.round(x*7.31)^imul(Math.round(z*3.77),0x9e3779b1),0x85ebca6b)>>>8)&255
   const bend=Math.round(255*(supple[kind]??.55))
   const ground=min(255,max(0,Math.round(y*8))),top=min(255,Math.round((h+y)*7.963))
   for(let j=max(0,floor(b-r));j<=min(side-1,b+r);j++){
     const dz=(j-b)*(j-b)
     for(let i=max(0,floor(a-r));i<=min(side-1,a+r);i++){
       if(((i-a)*(i-a)+dz)>=r2)continue
       const id=(j*side+i)*4
       data[id]=seed;data[id+1]=bend;data[id+2]=ground;data[id+3]=top
     }
   }
 }
 const tex=new T.DataTexture(data,side,side)
 tex.minFilter=tex.magFilter=T.NearestFilter
 tex.generateMipmaps=false
 tex.needsUpdate=true
 tex.userData.wind=true
 if(u.windMap.value?.userData?.wind)u.windMap.value.dispose()
 u.windMap.value=tex
}

// As the view retreats, render stands as overlapping canopies. Space
// below a branch is still open and the shadow map sees the same profile.
// A nearby opening in the trees keeps its brighter, narrower outline.
export const standSize=/*glsl*/`
   float seed=hash2(floor(p.xz*17.42))-.5;
   float distanceBand=smoothstep(98.,226.,SPAN);
   float macro=smoothstep(226.,1320.,SPAN);
   float keep=smoothstep(22.,50.,length((p.xz-vec2(-147.4,-85.))*vec2(1.,.637)));
   keep=min(keep,smoothstep(13.,38.,distance(p.xz,vec2(-147.,208.))));
   keep=min(keep,mix(.246,1.,smoothstep(16.,49.,length((p.xz-vec2(543.,143.))*vec2(.743,1.23)))));
   keep=min(keep,mix(.364,1.,smoothstep(8.,34.,distance(p.xz,vec2(-92.,69.)))));
   float farView=distanceBand*grove.x;
   // A path in a glade should reveal sunlit ground, while clusters catch
   // one broad stroke of light. Shape both the true silhouettes and shadows.
   vec3 bufferZone=textureLod(dabs,p.xz*vec2(.00123,.00162),0.).rgb-.5;
   vec3 localSeed=textureLod(dabs,p.zx*vec2(.00317,.00264),.62).rgb-.5;
   vec3 precinct=textureLod(dabs,mat2(.73,-.66,.66,.73)*p.xz*.000717,.44).rgb-.5;
   float ridge=.579*bufferZone.g+.241*bufferZone.b+.663*precinct.g;
   float hill=.374*localSeed.g+.587*ridge+.283*seed;
   float dip=1.-smoothstep(-.369,-.042,ridge-.049+localSeed.g*.19);
   float sapling=1.-smoothstep(5.,15.,h);
   float conifer=float(cell.y==39.);
   float crown=.166+.176*sapling+.786*hill+.138*conifer*precinct.g;
   float reach=.141+.184*sapling+.469*hill+.316*localSeed.r-.139*conifer;
   // The silhouettes of the Water Pavilion, the Moon Pavilion, the bridges
   // and the look-out are how one locates oneself around Jinchun Garden.
   float edge=0.;
   if(length(p.xz-vec2(-543.,125.))<156.){
       vec2 centre=vec2(-547.,109.);
       edge=1.-smoothstep(.818,1.21,length((p.xz-centre)/vec2(58.7,53.6)));
       edge=max(edge,1.-smoothstep(9.1,28.,distance(p.xz,vec2(-565.6,202.6))));
       edge=max(edge,1.-smoothstep(7.1,26.,distance(p.xz,vec2(-579.5,46.61))));
       edge=max(edge,1.-smoothstep(8.1,27.,distance(p.xz,vec2(-511.,64.))));
       edge=max(edge,1.-smoothstep(12.,32.,distance(p.xz,vec2(-581.,144.))));
       edge=max(edge,1.38*(1.-smoothstep(6.,16.,distance(p.xz,vec2(-591.,166.)))));
   }
   // Keep the temple of the dome outlined against the quadrangle.
   vec2 hall=mat2(.99858,.05332,-.05332,.99858)*(p.xz-vec2(-147.5,-93.));
   float wrap=1.-smoothstep(.741,1.386,length((hall-vec2(0.,.9))/vec2(35.,48.)));
   edge=max(edge,wrap*(.649+.441*smoothstep(-17.,8.,hall.y)));
   float opening=(.172+.216*sapling)*dip;
   crown=clamp((crown-opening)*mix(.114,1.,keep),-.529,.837);
   reach=clamp((reach-.306*dip)*mix(.251,1.,keep),-.531,.929);
   float heightGain=1.+farView*mix(crown*.891,.287*hill-.295,edge);
   float widthGain=1.+farView*mix(reach,.203*hill-.222,edge);
   float glen=farView*keep*(1.-min(1.,edge));
   // Tall spires in the background and low bushes that gather at their
   // feet. Saplings share the outer line of the grove.
   widthGain+=glen*(.146*(1.-dip)+.162*sapling-.091*conifer);
   heightGain+=glen*(.173*(1.-sapling)-.202*sapling+.092*conifer);
   float needle=SAT(.577*conifer+.987*seed+.616*localSeed.b+.38*precinct.b);
   float reaching=glen*needle;
   heightGain+=reaching*(.266+.079*conifer)+glen*.083;
   widthGain-=reaching*(.19+.113*conifer);
   heightGain+=macro*(.011+.163*sapling);
   widthGain+=macro*(.189+.207*sapling);
   // Use only a trace of the original noise where the planted stems
   // suggest a clear rhythm of crests and hollows.
   float H=instanceMatrix[0].y;
   float W=instanceMatrix[1].x;
   float overlay=farView*treeMix.x*(1.-.917*min(1.,edge));
   float longView=.034+.183*macro;
   heightGain=mix(heightGain,H+longView,.87*overlay);
   widthGain=mix(widthGain,W+.045+longView*1.44,.872*overlay);
   float saplingGap=instanceMatrix[2].y;
   float narrow=farView*treeMix.w*(1.-.817*min(1.,edge));
   float darkHeart=smoothstep(.122,.832,saplingGap);
   float reed=smoothstep(.12,.38,seed+precinct.g*.62);
   widthGain*=1.-narrow*(.046+.084*reed+.076*darkHeart);
   heightGain*=1.+narrow*(.036+.117*reed-.173*darkHeart);
   if(edge>.0&&p.x< -400.){
      float onShore=1.-smoothstep(.512,1.33,length((p.xz-vec2(-576.1,143.))/vec2(26.,14.)));
      float onPath=1.-smoothstep(.339,1.,abs(p.z-153.)*.09);
      heightGain*=1.-.302*farView*onShore*(1.+.569*onPath);
      widthGain*=1.-.18*farView*onShore;
   }
   if(SPAN>355.){
      vec2 mapEdge=textureLod(distanceToEdge,p.xz/3072.+.5,0.).ba;
      float retreat=smoothstep(355.,1442.,SPAN);
      float corridor=smoothstep(.18,1.,max(.798*mapEdge.y,mapEdge.x));
      heightGain*=1.-retreat*(.143+.422*corridor);
      widthGain*=1.-retreat*(.042+.384*corridor);
   }
   float skew=farView*(.281*localSeed.b+.317*seed);
   float upright=clamp(abs(viewMatrix[1].y),0.,1.);
   float vertical=mix(widthGain,heightGain,upright);
   float breadth=mix(heightGain,widthGain,upright);
`
export const coatStand=/*glsl*/`
      float groved=mix(smoothstep(46.,159.,SPAN),smoothstep(41.,136.,SPAN),SNOW);
      float town=smoothstep(283.,1191.,SPAN);
      float merge=grove.y*groved;
      float harmony=grove.z*groved;
      if(groved>.0){
        vec2 coord=.5+p.xz/4800.;
        vec2 toward=normalize(sun.xz+vec2(.001))*(.001215+.001605*town);
        vec4 inner=textureLod(groveHeight,coord,.927+.58*town);
        vec4 lip=textureLod(groveHeight,coord+toward,1.124+.41*town);
        vec4 hollow=textureLod(groveHeight,coord-toward,1.124+.41*town);
        float rise=SAT((p.y-32.*inner.r)*.092+.316);
        float rimOfStand=SAT((inner.r-lip.r)*2.49+.356+(inner.g-lip.g)*.408+.11*(hollow.g-lip.g));
        float embedded=SAT(1.18*lip.g+.38*inner.g+.074*(lip.r*32.-p.y)-.417);
        float coverAbove=SAT(1.04-.737*rise-.487*rimOfStand+.328*inner.g);
        float litSide=SAT(.277+.577*ld+.143*top);
        float backlight=SAT(.218*shadow+.489*top+.382*rise-.137);
        float localShade=SAT(.471*litSide+.147*rose+.207*backlight+.132*rise+.142*rimOfStand-.057);
        float lobe=(localShade-.019)*(1.-(.181+.078*coverAbove)*embedded);
        float standTint=SAT(.419+1.217*(textureLod(dabs,p.xz*vec2(.00062,.00091),0.).g-.5)
                           +.786*(textureLod(dabs,p.xz*.000419,0.).b-.5)-.568*inner.b);
        vec4 nearWood=textureLod(groveHeight,coord,2.44+.57*town);
        vec4 beyond=textureLod(groveHeight,coord+toward*2.461,2.51+.557*town);
        float fold=SAT(.443+1.352*(nearWood.r-beyond.r)+.457*(nearWood.g-beyond.g)
                           +.541*(p.y/21.7-nearWood.r*1.37));
        float hood=smoothstep(.081,.727,nearWood.g);
        float slope=SAT(.337*(1.-embedded)+.381*fold+.424*rise+.324*rimOfStand-.239);
        float built=SAT(mix(lobe,.436+.241*fold+.181*rise-.177*hood,.186*hood)
                     +(.326*fold+.103*rimOfStand-.204)*(.522+hood*.591));
        built=mix(lobe,built,.526*hood+.191);
        built-=.038*(1.-hood)+.042*smoothstep(.684,.941,built);
        // Keep part of each tree's own light so its clusters still read as
        // layers inside the shared light of the stand.
        f=mix(f,built,min(.965,(.55+.3*town)*merge));
        type=mix(type,standTint,(.664-.383*treeMix.z)*harmony);
        reliefBank=SAT(.79*fold+.258*rimOfStand+.147*rise-.094);
        reliefExposure=SAT(.206+.829*slope+.197*backlight-.216*embedded);
        reliefDepth=hood;
      }
`

