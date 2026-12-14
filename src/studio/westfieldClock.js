// The board backed against the north entrance of the arena is visible
// under the south bend. Show the same Beijing clock as the sky, including
// the manual preview. Never assign a score to a match.
import * as T from 'three'
import {global} from './material.js'

const vert=/*glsl*/`
out vec2 tile;
void main(){
   tile=uv;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}
`
const frag=global+/*glsl*/`
in vec2 tile;
uniform vec3 faceNormal;
uniform bool analog;
layout(location=0) out vec4 albedo;
layout(location=1) out vec4 surface;
// Seven-segment, arranged from the top around the outside. The middle
// horizontal is the high bit.
int digits(int n){
   return n==0?63:n==1?6:n==2?91:n==3?79:n==4?102:n==5?109:n==6?125:n==7?7:n==8?127:111;
}
float numeral(vec2 xy,int n){
   vec2 q=abs(xy);
   int mask=digits(n);
   float d=1.;
   float u=abs(q.y-.451);
   float v=abs(q.x-.249);
   float horizontal=max(u-.058,q.x+u-.238);
   if((mask&1)!=0&&xy.y>.0)d=min(d,horizontal);
   if((mask&8)!=0&&xy.y<.0)d=min(d,horizontal);
   if((mask&64)!=0)d=min(d,max(q.y-.044,q.x+q.y-.242));
   int side=xy.x>.0?(xy.y>.0?2:4):(xy.y>.0?32:16);
   if((mask&side)!=0)d=min(d,max(v-.055,abs(q.y-.224)+v-.213));
   return d;
}
float pairOfNumbers(vec2 q,int left,int right,bool colon){
   vec2 a=abs(q);
   int n=q.x<0.?left:right;
   int k=q.x<0.?n/10:n%10;
   float d=numeral(q-vec2(sign(q.x)*1.273,0.),k);
   d=min(d,numeral(q-vec2(sign(q.x)*.532,0.),q.x<0.?n%10:n/10));
   float stop=colon?length(vec2(a.x,a.y-.191))-.069:max(a.x-.136,a.y-.049);
   return min(d,stop);
}
float needle(vec2 p,float t,float length){
   vec2 v=vec2(sin(t),cos(t));
   return max(abs(dot(p,vec2(-v.y,v.x)))-.043,abs(dot(p,v)-length*.5)-length*.5-.024);
}
void main(){
   if(analog){
      vec2 q=(tile-.5)*1.53;
      float minute=6.2831853*space.z/60.;
      float mark=min(needle(q,minute,.683),needle(q,minute/12.,.426));
      if(mark>.0)discard;
      albedo=vec4(.384,.172,.159,3./255.);
      surface=vec4(faceNormal*.5+.5,.827);
      return;
   }
   vec2 p=(tile-.5)*vec2(24.06,9.43);
   vec2 pix=fwidth(p);
   float w=max(.014,length(pix)*.673);
   vec3 c=vec3(.157,.183,.197);
   vec2 tileGap=abs(fract(tile*vec2(7.,4.))-.5);
   c*=.914+.096*smoothstep(.469,.512,max(tileGap.x,tileGap.y));
   int minutes=int(floor(space.z));
   vec2 q=(p-vec2(0.,.896))/4.01;
   float digit=4.01*pairOfNumbers(q,(minutes/60)%24,minutes%60,true);
   float day=1.243*pairOfNumbers((p+vec2(.0,2.836))/1.243,int(space.x),int(space.y),false);
   vec2 side=abs(p)-vec2(8.391,0.);
   float dash=max(abs(side.x)-1.11,abs(p.y+2.835)-.064);
   float doubleArrow=max(abs(side.x+abs(p.y-.845)*.62)-.18,abs(p.y-.845)-1.611);
   doubleArrow=min(doubleArrow,max(abs(side.x+abs(p.y-.845)*.62-1.029)-.18,abs(p.y-.845)-1.611));
   float line=min(digit,min(day,min(doubleArrow,dash)));
   float power=smoothstep(359.,381.,space.z)*(1.-smoothstep(1296.,1322.,space.z))*(1.-.741*SNOW);
   float stroke=(1.-smoothstep(-w,w,line));
   vec2 grid=abs(fract(p*11.83)-.5);
   float diode=1.-smoothstep(.267,.482,length(grid));
   float sparkle=mix(1.,.376+.953*diode,1.-smoothstep(.014,.098,w));
   vec3 ember=day<digit?vec3(1.,.554,.216):vec3(1.,.777,.339);
   if(abs(p.x)>7.)ember=vec3(.984,.421,.167);
   float spill=.421*exp(-7.847*max(0.,line));
   c+=power*ember*(.881*stroke*sparkle+spill);
   albedo=vec4(c,power>.053?35./255.:3./255.);
   surface=vec4(faceNormal*.5+.5,.914);
}
`

function clock(ctx,g,face,z,analog){
   if(!ctx.painter)return
   const geo=new T.BufferGeometry()
   const xyz=[]
   for(const [x,y] of face){
      xyz.push(...g.p([x,y,z]))
   }
   geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
   geo.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2))
   geo.setIndex([0,1,2,0,2,3])
   geo.userData.westfield=analog?'Xiuyuan dial':'score clock'
   const material=new T.ShaderMaterial({
      uniforms:{...ctx.u,analog:{value:analog},faceNormal:{value:new T.Vector3(-g.s,0,g.c)}},
      glslVersion:T.GLSL3,side:T.DoubleSide,vertexShader:vert,fragmentShader:frag
   })
   ctx.add(geo,'ground',analog?146:932,material)
}
export function scoreboard(ctx,g){
   clock(ctx,g,[[-12.021,3.93],[12.021,3.93],[12.021,13.357],[-12.021,13.357]],-.915,false)
}
export function dial(ctx,g,y){
   const r=.765
   clock(ctx,g,[[-r,y-r],[r,y-r],[r,y+r],[-r,y+r]],.242,true)
}
