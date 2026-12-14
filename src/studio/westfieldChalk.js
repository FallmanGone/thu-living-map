// Paint a court in local metres. A rectangle costs two triangles even
// with all the interrupted curves at the free-throw line. Several courts
// (and colours) from the same block occupy a single draw.
import * as T from 'three'
import {global} from './material.js'
import {xz,plate,tartan} from './westfieldKit.js'

const vertex=/*glsl*/`
in vec4 courtDye;
in vec4 marks;
out vec3 P;
out vec4 data,dye;
void main(){
   P=position;
   data=marks;
   dye=courtDye;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(P,1.);
}
`
const ink=global+/*glsl*/`
in vec3 P;
in vec4 data,dye;
layout(location=0) out vec4 albedo;
layout(location=1) out vec4 surface;
uniform sampler2D glaze;
float edge;
float swath(float d){return 1.-smoothstep(-.5*edge,.5*edge,d);}
float rim(float d,float t){return clamp(.5+(.5*t-d)/edge,0.,1.)-clamp(.5-(.5*t+d)/edge,0.,1.);}
float border(vec2 p,float w,float h){return max(p.x-w,p.y-h);}
void main(){
   vec2 p=data.xy,a=abs(p);
   int game=int(data.z+.5);
   vec3 noise=texture(dabs,P.xz*.068).rgb-.5;
   vec3 grain=texture(glaze,P.xz*.211).rgb-.5;
   vec3 speckle=texture(dabs,P.xz*.428).rgb-.5;
   float warp=texture(dabs,P.xz*.0129).r-.51;
   edge=max(.012,.667*length(fwidth(p)));
   vec3 base=dye.rgb;
   float d=10.,key=0.;
   float thickness=.107;
   vec3 paint=vec3(.981,.946,.849);
   float windrow=0.;
   if(game<=1||game==6||game==7){
      // The half courts share a backboard and a corner radius with
      // the full courts. Their own baseline is the south side.
      vec2 q=vec2(a.x,game==1||game==7?p.y:a.y);
      // Purple half courts tuck up against the mature poplars and maple
      // planters. The apron remains visible outside each rounded end.
      float petal=length(vec2(q.x/7.494,(14.-q.y)/13.986));
      if(game==7&&petal>1.)discard;
      float extent=border(q,7.5,14.);
      float y=14.-q.y;
      float keyBox=max(q.x-2.45,y-5.797);
      float centre=length(p);
      vec3 keyColour=vec3((int(data.w)>>16)&255,(int(data.w)>>8)&255,int(data.w)&255)/255.;
      d=min(abs(extent),abs(q.y));
      if(game==1)d=min(d,abs(q.y+.004));
      if(game==7)d=min(d,abs(petal-1.)*8.49);
      float freeThrow=length(vec2(q.x,q.y-8.2));
      float toRing=length(vec2(q.x,y-1.576));
      float arc=toRing-6.75;
      if(y<3.018)arc=q.x-6.595;
      float gap=abs(fract(atan(q.y-8.2,q.x)*4.45+.5)-.5);
      float dash=step(.26,gap)*step(8.204,q.y);
      if(game==6){
         // Coloured washed-out islands on the Zijing basketball apron.
         float lobe=sin(p.x*.53+sin(p.y*.312)*.84+p.y*.217);
         float contour=sin(p.y*.46+sin(p.x*.533)*.73)+lobe*.51;
         vec3 cool=vec3(.293,.452,.514);
         base=mix(base,cool,.89*swath(contour+.051*p.x));
      }else{
         base=mix(base,keyColour,swath(keyBox));
         if(game!=7)base=mix(base,keyColour,swath(centre-1.789)*.96);
         base*=1.+.041*swath(arc);
      }
      if(extent<.06){
         if(game!=7)d=min(d,abs(centre-1.79));
         d=min(d,abs(arc));
         d=min(d,abs(keyBox));
         d=min(d,abs(freeThrow-1.798)+dash);
         d=min(d,max(abs(toRing-1.288),1.576-y));
         float tick=max(abs(fract((y-.75)*1.153)-.5)*.864-.016,abs(q.x-2.55)-.112);
         d=min(d,max(tick,max(y-5.247,1.079-y)));
      }
      key=max(swath(freeThrow-2.267)*.551,swath(toRing-2.743));
      windrow=1.-smoothstep(1.186,1.914,abs(q.x-4.131));
   }else if(game==8){
      // Brown inner arc of the softball diamond. The larger curve is
      // centred on home plate. Only the northern turf stays green.
      vec2 b=p+vec2(21.74,64.81);
      float outer=length(b),fair=min(b.x,b.y);
      float clay=length(b-10.38);
      float mound=length(b-9.582);
      float path=abs(outer-54.643);
      vec3 soil=vec3(.769,.436,.303)*(1.+.055*noise.g+.071*warp);
      vec3 grass=base*(1.+.133*speckle.r+.134*warp);
      float green=swath(clay-17.22)*swath(-fair);
      grass=mix(grass,soil,max(green,swath(outer-5.42)));
      grass=mix(grass,soil*.986,swath(max(path-1.497,-fair-1.91)));
      d=max(abs(fair),-fair);
      vec2 side=abs(b-9.145);
      float square=border(side,9.145,9.145);
      d=min(d,abs(square)+.036);
      d=min(d,abs(mound-2.398));
      float pads=border(abs(side-9.145),.261,.261);
      d=min(d,max(pads,0.));
      vec2 batter=vec2(b.x+b.y,b.x-b.y)*.707107;
      d=min(d,abs(border(abs(vec2(batter.x-.04,abs(batter.y)-1.016)),1.088,.583)));
      d=min(d,abs(border(abs(vec2(batter.x-13.558,batter.y)),.124,.471)));
      vec2 h=p-vec2(12.866,-31.664);
      h=abs(vec2(h.x-h.y,h.x+h.y)*.707107);
      float serif=border(abs(h-vec2(2.29,3.115)),1.34,.661);
      float capital=min(max(abs(h.x-2.253)-.727,h.y-3.155),border(h,2.38,.64));
      d=min(d,max(0.,min(capital,serif)));
      float interval=abs(fract(p.y*.222)-.5);
      vec3 meadow=mix(vec3(.383,.541,.277),vec3(.745,.595,.393),SAT(WINTER+.476*FALL));
      float nap=.921+.083*noise.g+.114*warp+.041*speckle.r+.036*interval;
      base=mix(grass,meadow*nap,swath(-8.713-p.y));
      if(p.y> -8.713)d=10.;
      key=swath(mound-4.64);
      thickness=.154;
   }else if(game==2){
      float extent=border(a,5.488,11.887);
      d=abs(extent);
      d=min(d,abs(a.x-4.117));
      d=min(d,max(abs(a.y-6.402),a.x-4.106));
      d=min(d,max(a.x,a.y-6.402));
      d=min(d,max(a.x,11.686-a.y));
      base=mix(base,base*.889,swath(4.117-a.x));
      key=swath(abs(a.y-10.628)-1.34);
      windrow=key*.889;
   }else if(game==9){
      // Doubles badminton and the narrower singles sideline.
      d=abs(border(a,3.05,6.7));
      d=min(d,abs(a.x-2.59));
      d=min(d,abs(a.y-1.98));
      d=min(d,abs(a.y-5.94));
      d=min(d,max(a.x,1.98-a.y));
      key=swath(abs(a.y-4.41)-.863);
      thickness=.086;
   }else if(game==5){
      // Team handball, turned across the little court west of the gym.
      float y=20.-a.y;
      float radius=length(vec2(max(a.x-1.511,0.),y));
      d=abs(border(a,10.,20.));
      d=min(d,a.y);
      d=min(d,abs(radius-6.));
      float tooth=step(.246,abs(fract((a.x+y*1.272)*1.323)-.5));
      d=min(d,abs(radius-9.)+tooth);
      d=min(d,max(a.x-.508,abs(y-7.)));
      d=min(d,max(a.x-.104,abs(y-4.)));
      base=mix(base,vec3(.293,.397,.585),swath(radius-6.02));
   }else{
      d=abs(border(a,4.5,9.));
      if(game==4){
         paint=vec3(.191,.374,.527);
         thickness=.188;
         key=swath(border(a,4.5,9.));
         base*=.951+.079*noise.r+.088*speckle.g+.046*key;
      }else{
         d=min(d,a.y);
         d=min(d,abs(a.y-3.));
         base=mix(base,base*vec3(1.083,.998,.942),swath(a.y-3.));
      }
   }
   vec3 c=base;
   float distress=SAT(key*(.413+.797*warp+.895*noise.y+.501*grain.r));
   c*=1.+.119*grain.g+.117*noise.r+.117*warp+.089*speckle.r+.048*distress;
   float line=rim(abs(d),clamp(thickness+edge*.255,thickness,.311));
   if(game==8&&d==0.)line=1.;
   c=mix(c,paint,line*(.919-.127*distress));
   float snow=SNOW*SAT(.964+noise.y*.296+grain.r*.187+warp*.213-.326*windrow-.202*distress);
   c*=1.-WET*(.149+noise.r*.178+warp*.114+grain.g*.156);
   c=mix(c,vec3(.944,.941,.972)*(1.+.085*grain.r+.137*noise.b),snow);
   vec3 n=normalize(vec3(grain.g*.074,1.,grain.r*.079));
   albedo=vec4(c,(snow>.524?42.:16.)/255.);
   surface=vec4(n*.5+.5,.957);
}
`

export function courtBrush(ctx,g,name){
   const positions=[],marks=[],paint=[],index=[]
   function panel(width,length,sport,col,key=0,y=.138){
      const unit=[
         [7.5,14],[7.5,7],[5.488,11.887],[4.5,9],[4.5*2.158,9*1.959],[10,20],[7.5,14],[7.5,7],[width/2,length/2],[3.05,6.7]
      ][sport]
      if(!ctx.painter){
         plate(g,0,0,width,length,col,tartan,y)
         return
      }
      const offset=positions.length/3
      for(const [x,z] of [[-1,1],[1,1],[1,-1],[-1,-1]]){
         const [u,v]=xz(g,x*width/2,z*length/2)
         positions.push(u,y,v)
         marks.push(x*unit[0],z*unit[1]+(sport===1||sport===7?7:0),sport,key)
         paint.push(col>>16,(col>>8)&255,col&255,255)
      }
      index.push(offset,offset+1,offset+2,offset,offset+2,offset+3)
   }
   function emit(){
      if(!index.length)return
      const geo=new T.BufferGeometry()
      geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
      geo.setAttribute('marks',new T.Float32BufferAttribute(marks,4))
      geo.setAttribute('courtDye',new T.Uint8BufferAttribute(paint,4,true))
      geo.setIndex(index)
      geo.userData.westfield=name+' paint'
      ctx.chalk??=new T.ShaderMaterial({uniforms:ctx.u,vertexShader:vertex,fragmentShader:ink,glslVersion:T.GLSL3,side:T.DoubleSide})
      ctx.add(geo,'ground',false,ctx.chalk)
   }
   return {panel,emit}
}
