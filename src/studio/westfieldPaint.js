// Six surveys, one striping tool. Distances are in metres. Feathering is
// in screen pixels: adjacent lanes still separate on a rotated overview,
// and there is only one ground fragment at the junction of oval and dash.
import * as T from 'three'
import {global,sculpt} from './material.js'
import {fields,base,zero,cos,sin,Q} from './westfieldKit.js'

const ink=global+/*glsl*/`
layout(location=0) out vec4 albedo;
layout(location=1) out vec4 surface;
in vec3 P,N;
uniform sampler2D glaze;
uniform vec4 home,turf,ring,markings;
uniform vec3 trackDye,surround,turfDark,turfLight;
uniform float site;
float edge;
float line(float d,float w){
   float width=w*.5;
   return clamp(.5+(width-abs(d))/edge,0.,1.)-clamp(.5-(width+abs(d))/edge,0.,1.);
}
float wash(float d){return 1.-smoothstep(-edge*.5,edge*.5,d);}
float boxD(vec2 q,vec2 extent){
   vec2 d=abs(q)-extent;
   return max(d.x,d.y);
}
// Two strokes of re-used rubber in each half-moon of the 2025 track.
// Their colours exchange places on the way around the bend.
vec3 westEnd(vec2 p,float r,vec3 dye){
   float t=clamp((abs(p.y)-54.2)/23.,0.,1.);
   float x=p.y<0.?p.x:-p.x;
   float w=sqrt(max(0.,1.-4.*(t-.5)*(t-.5)));
   float a=-2.1-12.6*(t>.5?w:1.);
   float b=-14.7+12.6*(t<.5?w:1.);
   float pod=wash(max(a-x,x-b));
   vec3 mint=vec3(.592,.835,.771),peach=vec3(.894,.647,.636);
   vec3 lens=mix(peach,mint,smoothstep(.48,.52,t));
   vec3 ribbon=mix(mint,peach,smoothstep(31.26,31.53,r));
   float foot=3.317+6.3*t-2.957*sin(t*3.1416);
   vec3 turn=mix(dye,dye*vec3(.797,.858,.943),wash(foot-x)*wash(24.4-r));
   turn=mix(turn,lens,pod);
   return mix(turn,ribbon,wash(26.24-r)*wash(foot-x)*wash(x-18.95-9.18*(1.-t)));
}
// A number seen down the home straight. The numerals are deliberately
// typeset on the rubber rather than raised above it with the railings.
float digit(vec2 p,int i){
   if(max(abs(p.x),abs(p.y))>.69)return 0.;
   vec2 q=abs(p);
   float dx=q.x-.231,dy=q.y-.424;
   float base=max(dx,abs(dy)-.061);
   float bar=max(dx,q.y-.054);
   float side=max(abs(dx)-.064,dy);
   float d=2.;
   if(i!=1&&i!=4&&i!=7)d=base;
   if(i==7)d=min(d,max(dx,abs(p.y-.431)-.061));
   if(i==1){
     d=min(max(q.x-.061,dy),max(dx,abs(p.y+.423)-.061));
     d=min(d,max(abs(p.y-p.x*.716-.416)-.065,max(-.209-p.x,p.x)));
     return wash(d);
   }
   if(i!=1&&i!=7)d=min(d,bar);
   if(i==2||i==5)d=min(d,max(side,(i==2?-1.:1.)*p.y*sign(p.x)));
   else if(i==6)d=min(d,max(side,min(p.x,p.y)));
   else if(i==8)d=min(d,side);
   else d=min(d,max(side,-p.x));
   if(i==4)d=min(d,max(side,-p.y));
   return wash(d);
}
void main(){
   vec2 q=P.xz-home.xy;
   vec2 p=vec2(dot(q,home.zw),dot(q,vec2(-home.w,home.z)));
   vec2 pix=fwidth(p);
   edge=max(.006,.742*length(pix));
   vec2 a=abs(p),b=abs(p-turf.xy);
   float R=ring.x,H=ring.y,spacing=ring.z,n=ring.w;
   float r=length(vec2(a.x,max(0.,a.y-H)));
   bool violet=site==261.,west=site==263.,east=site==265.;
   bool south=site==260.,school=site==259.;
   // At campus scale the running surface has to read as one contour.
   // Reduce the alternating cut before the goal lines, never after.
   float district=smoothstep(91.,202.,SPAN);
   float radius=r;
   if(violet){
      // Zijing has four almost straight sides. No circular bends at
      // the goal mouths. Both the auxiliary survey and track show them.
      vec2 v=a-vec2(R-3.68,H-3.68);
      radius=R-3.68+length(max(v,0.))+min(0.,max(v.x,v.y));
   }
   vec3 noise=texture(dabs,P.xz*.027).rgb-.5;
   vec3 tiny=texture(glaze,p*.247).rgb-.5;
   float mottled=texture(dabs,p*.093).r-.499;
   float warp=texture(dabs,p*.00783).g-.5;
   float zStart=markings.z,zFinish=markings.w;
   float extra=west?2.:0.;
   float side=p.x<0.?1.:(east?1.:0.);
   float homeStraight=max(max(R-a.x,a.x-R-(n+extra)*spacing),max(zStart-p.y,p.y-zFinish));
   float running=wash(radius-R-n*spacing);
   float dash=violet?0.:wash(homeStraight)*side;
   float lanes=wash(max(radius-R-n*spacing,R-radius));
   vec3 red=trackDye;
   float k=16.;
   vec3 c=mix(surround,red,max(running,dash));
   float band=(radius-R)/spacing;
   float lineCurve=abs(band-clamp(round(band),0.,n))*spacing;
   float stripe=(a.x-R)/spacing;
   float lineStraight=abs(stripe-clamp(round(stripe),0.,n+extra))*spacing;
   float width=clamp(.104+edge*.191,.108,.258);
   float trackMark=line(lineCurve,width);
   if(south){
      // The April meet shows three colours repeated through six lanes.
      // The first stripe of the outside sprint apron continues round
      // the bend before the second straight starts.
      float idx=mod(floor(mix(band,stripe,dash)),3.);
      vec3 colour=idx<.5?red:idx<1.5?vec3(.323,.498,.626):vec3(.415,.604,.502);
      c=mix(surround,colour,max(lanes,dash));
   }
   if(west){
      vec3 blue=vec3(.239,.611,.793);
      if(a.y>53.6)blue=westEnd(p,r,blue);
      c=mix(c,blue,wash(radius-R));
   }
   float trackLift=west?mix(.061,.018,lanes):east?.096:violet?.131:south?.142:school?.156:.154;
   c*=1.-district*trackLift;
   float homeMask=side*wash(max(zStart-p.y,p.y-zFinish))*(violet?0.:1.);
   if(!violet){
      float corner=smoothstep(H-1.,H+.5,a.y);
      float stagger=mod((a.y-H)*1.25+stripe*.161+.337,1.);
      float broken=.25+.75*(1.-smoothstep(.397,.536,stagger));
      float st=line(lineStraight,width)*homeMask;
      st*=mix(1.,broken,corner*lanes);
      float left=wash(R-a.x)*wash(a.x-R-(n+extra)*spacing);
      float start=line(p.y-zStart-3.021,.176),finish=line(p.y-H+.981,.222);
      float buffer=line(p.y-H+2.447,.103);
      st=max(st,max(max(start,finish),buffer)*left*side);
      trackMark=max(trackMark,st);
      if(edge<.281&&left*side>.0){
        vec2 d=vec2((fract(stripe)-.5)*spacing,(p.x>0.?1.:-1.)*(H-1.723-p.y));
        float nose=digit(d,int(clamp(ceil(stripe),1.,8.)));
        d.y=(p.x>0.?1.:-1.)*(zStart+2.026-p.y);
        nose=max(nose,digit(d,int(clamp(ceil(stripe),1.,8.))));
        trackMark=max(trackMark,nose*(1.-smoothstep(.144,.281,edge)));
      }
      if(lanes>.01){
         // Offset the start of each lane around the first arc.
         float theta=atan(a.x,max(a.y-H,.0001));
         float lag=radius*(1.5707963-theta)-max(0.,H-a.y);
         float lane=clamp(floor(band),0.,n-1.);
         float tick=abs(lag-(lane*spacing*3.141593+.727));
         float split=line(tick,.15)*lanes*step(.0,p.x*p.y);
         trackMark=max(trackMark,split);
         if(edge<.236&&a.y<H-.544){
            float shortLine=line(mod(a.y+1.81,9.14)-4.57,.163);
            float amber=shortLine*wash(.376-lineCurve)*lanes;
            c=mix(c,vec3(.993,.721,.313),amber*.896);
         }
      }
   }else{
      trackMark=max(trackMark,line(p.y-56.,.218)*lanes*step(.0,-p.x));
   }
   float innerEdge=wash(abs(radius-R-.279)-.096);
   float foot=max(dash,lanes);
   float weathered=(.666+.313*cos(3.145*band))*foot;
   c*=1.+tiny.g*.137+mottled*.082+noise.r*.087+noise.g*.071+.119*warp+.041*weathered;
   c*=1.-.186*innerEdge;
   c=mix(c,vec3(.957,.914,.819),trackMark*.909);
   float turfMask=violet?wash(radius-R+.173):wash(boxD(p-turf.xy,turf.zw));
   if(turfMask>.001){
      vec2 pitch=markings.xy;
      float unit=min(1.,pitch.x/31.8);
      float rows=violet?36.:east?20.:school?14.:south?20.:22.;
      float span=violet?H:turf.w;
      float stripe=rows*(p.y-turf.y)/(2.*span);
      float seam=abs(fract(stripe)-.5);
      float wetCorner=texture(dabs,p*vec2(.039,.018)).g-.5;
      float change=.574*edge*rows/span;
      float alternate=smoothstep(.5-change,.5+change,fract(stripe*.5));
      float shade=fract(floor(stripe)*.6180);
      vec3 cut=mix(turfLight,turfDark,mix(alternate,.5,.36*district));
      cut*=1.+district*(west?.003:.041);
      float worn=SAT(.1+.958*noise.b+.711*mottled+.673*wetCorner+.396*warp);
      float end=length((b-vec2(.0,pitch.y-3.))/vec2(6.1,4.367));
      float centre=length(b);
      worn*=.3+.74*wash(min(end-1.33,centre*.13-1.1))+(violet?.39:.0);
      cut=mix(cut,vec3(.728,.607,.311),.464*worn);
      cut*=1.+.112*noise.g+.121*tiny.g+.098*wetCorner+.06*mottled+.047*warp+.05*(shade-.5);
      cut*=1.-.064*wash((.484-seam)*span*2./rows);
      float y=pitch.y-b.y;
      float d=abs(max(b.x-pitch.x,b.y-pitch.y));
      d=min(d,max(abs(b.y),b.x-pitch.x));
      float penalty=length(vec2(b.x,y-11.*unit));
      if(max(b.x-pitch.x,b.y-pitch.y)<.31){
        d=min(d,abs(centre-9.15*unit));
        d=min(d,abs(length(pitch-b)-1.13*unit));
        d=min(d,abs(max(b.x-20.16*unit,y-16.5*unit)));
        d=min(d,abs(max(b.x-9.16*unit,y-5.5*unit)));
        d=min(d,max(abs(penalty-9.15*unit),16.5*unit-y));
      }
      float goalMarks=max(line(d,clamp(.191+edge*.143,.191,.414)),wash(min(centre-.236,penalty-.229)));
      cut=mix(cut,vec3(.964,.956,.807),goalMarks*((school?.289:.931)-.133*worn));
      c=mix(c,cut,turfMask);
      k=17.;
   }
   float drift=SAT(.713+.551*warp+.471*noise.b+.297*mottled);
   float path=abs(radius-R-1.918);
   float cleared=1.-smoothstep(1.014,2.42,path+warp*.97+noise.y*.693);
   float streak=sin(p.y*2.37+sin(p.x*.787));
   float sn=SNOW*SAT(.921+noise.r*.285+tiny.r*.17+.293*warp-.552*cleared-.197*foot+.057*streak);
   c=mix(c,vec3(.939,.938,.971)*(1.+.117*noise.r+.065*warp+.069*tiny.b),sn);
   if(sn>.51)k=42.;
   float wet=WET*(.68+.437*warp+.367*mottled+.253*noise.g);
   c*=1.-wet*(.193-.079*trackMark);
   vec3 norm=normalize(vec3(tiny.r*.096,1.,tiny.g*.081));
   albedo=vec4(c,k/255.);
   surface=vec4(norm*.5+.5,.944-.089*drift-.036*weathered);
}
`

export const plans={
 263:{site:263,frame:179,outline:99,r:36.57,h:40.71,separation:1.249,lanes:6,gx:33.33,gz:54.33,
    width:31.919,length:52.29,from:-67.48,to:58.44,red:0x446fb3,edge:0x5492bd,dark:0x598a45,light:0x81ab4f},
 261:{site:261,frame:197,outline:100,r:38.758,h:76.483,separation:1.205,lanes:8,gx:38.75,gz:76.48,
    width:33.16,length:51.647,from:-73.73,to:74.98,red:0xc46f51,edge:0xb8664e,dark:0x548643,light:0x78a653},
 265:{site:265,frame:265,outline:209,r:37.739,h:42.351,separation:1.261,lanes:8,gx:34.44,gz:54.717,
    width:32.71,length:52.452,from:-73.824,to:72.712,red:0xc2604d,edge:0x5b6683,dark:0x638940,light:0x82a154},
 262:{site:262,frame:98,outline:173,r:36.338,h:41.571,separation:1.189,lanes:8,gx:33.757,gz:53.682,
    width:32.09,length:51.972,from:-70.317,to:54.543,red:0xc47c59,edge:0x6f9075,dark:0x619051,light:0x77a965},
 260:{site:260,frame:38,outline:27,angle:-Q,r:26.116,h:33.946,separation:1.192,lanes:6,gx:24.768,gz:39.491,
    width:22.98,length:38.58,from:-66.24,to:65.68,red:0xc37b6a,edge:0x638eac,dark:0x4c7d3f,light:0x79a44b},
 259:{site:259,frame:22,outline:259,r:16.972,h:23.278,separation:1.225,lanes:4,gx:16.699,gz:30.412,
    width:14.891,length:28.789,from:-42.33,to:41.609,red:0xc47658,edge:0x628e75,dark:0x588748,light:0x81ab51}
}
export function layout(id){
 const plan=plans[id],b=fields[plan.frame]
 return {...b,a:b.a+(plan.angle||0),i:id,...plan}
}
const rgb=v=>new T.Vector3(v>>16,v>>8&255,v&255).multiplyScalar(1/255)
export function rubber(ctx,b){
 const {x,z,a,r,h,separation,lanes,gx,gz,width,length,from,to,site,outline,red,edge,dark,light}=b
 let material
 if(ctx.painter){
   const uniforms={...ctx.u,
      home:{value:new T.Vector4(x,z,cos(a),sin(a))},
      turf:{value:new T.Vector4(0,0,gx,gz)},
      ring:{value:new T.Vector4(r,h,separation,lanes)},
      markings:{value:new T.Vector4(width,length,from,to)},site:{value:site},
      trackDye:{value:rgb(red)},surround:{value:rgb(edge)},turfDark:{value:rgb(dark)},turfLight:{value:rgb(light)}
   }
   material=new T.ShaderMaterial({
     uniforms,vertexShader:sculpt,fragmentShader:ink,glslVersion:T.GLSL3,side:T.DoubleSide
   })
 }
 const g=base({...ctx,add:(geo,type,d)=>ctx.add(geo,type,d,material)},zero,'q'+site+' field')
 g.cap([fields[outline].rings[0]],.112,red,16)
 g.emit()
}
