// A handful of small carp in the island's rock pool. Pigment sits behind
// the reflected light. Work in metres on the water, never in screen UV.
// Depth and the swift tap of the tail precede a turn toward the surface.
export const fish=/*glsl*/`
float lotusWake(vec2 q,float life,float aa){
   float d=length(q)-life*.474;
   return (1.-smoothstep(.004,.012+aa,abs(d)))*life*(1.-life)*3.91;
}

// Run-off is solved in eave space. Depth-test each curtain against the
// opaque scene: a drip may pass in front of a column or behind a bough.
// Evaluated in the inexpensive live pass so it keeps falling in still views.
float lotusDrip(vec3 surface,vec3 dir,float gutter,float centre,float halfSpan,float height,float base,float seed,float aa){
   float side=abs(dir.x);
   if(side<.151)return 0.;
   float front=(gutter-surface.x)/dir.x;
   if(front<0.)return 0.;
   vec2 uv=surface.yz+dir.yz*front-vec2(centre,0.);
   if(abs(uv.x)>halfSpan||uv.y<base||uv.y>height+.467)return 0.;
   float e=uv.x/halfSpan;
   float lip=height+(seed<1.?0.:.429*e*e*e*e*e*e);
   if(uv.y>lip)return 0.;
   float slide=uv.x-.019*(lip-uv.y);
   float runs=slide/.291,slot=floor(runs);
   float h=hash2(vec2(slot,seed));
   float age=seconds*(.837+.277*h)+9.743*h;
   float turn=fract(age);
   float head=hash2(vec2(slot+16.424*seed,floor(age)));
   float running=smoothstep(.377,.953,head+.324*RAIN);
   if(running<.018)return 0.;
   float width=aa*.584/side;
   float across=abs(fract(runs)-.518-.234*(h-.5))*.291;
   float filament=1.-smoothstep(.003,.012+width,across);
   float fall=lip-uv.y;
   float tip=turn*(.392+turn)*4.611;
   float streak=1.-smoothstep(.012,.058+.127*turn+.835*aa,abs(fall-tip));
   float bead=1.-smoothstep(.008,.052+.069*turn+aa,abs(fall-.661*tip));
   float thread=1.-smoothstep(.025,.117+.436*head,fall);
   float light=(streak+.511*bead+.659*thread)*running;
   return filament*light*min(1.,.019/max(.01,width));
}
void eaveRain(inout vec3 col){
   vec3 p=worldAt(tc,textureLod(sight,tc,0.).x)-vec3(-576.49,0.,142.06);
   vec2 vicinity=p.xz+eye.xz*((2.431-p.y)/max(.152,eye.y));
   if(max(abs(vicinity.x),abs(vicinity.y))>26.)return;
   mat2 axis=mat2(.999916,.01296,-.01296,.999916);
   vec3 a=vec3(axis*p.xz,p.y);
   vec3 r=vec3(axis*eye.xz,eye.y);
   float px=SPAN*pixel.y;
   float drip=0.,splash=0.;
   // Only the face visible from the current azimuth contributes. No loop,
   // shadow update or particle buffer is needed on the integrated GPU.
   if(r.x<-.059){
      drip+=lotusDrip(a,r,-10.513,1.21,6.338,4.106,1.012,.611,px);
      drip+=lotusDrip(a,r,-12.123,-8.062,3.181,5.448,.071,3.49,px);
   }else{
      drip+=lotusDrip(a,r,-7.192,-.718,5.12,4.106,1.076,.733,px);
   }
   float edge=r.y>0.?15.978:7.112;
   drip+=lotusDrip(a.yxz,r.yxz,edge,5.714,5.391,5.617,r.y>0.?.033:1.082,1.183,px);
   if(abs(r.x)>.33){
      float e=r.x<0.?.226:11.201;
      drip+=lotusDrip(a,r,e,11.545,4.354,5.617,.03,2.447,px);
   }
   if(a.z<.149&&a.z>-.04&&a.y>15.511&&a.y<16.891&&a.x>.39&&a.x<11.011){
      // The south side clears the stone plinth. Sync little ringlets to a
      // subset of its overflowing pans and let the rest soak into the bank.
      float run=floor((a.x-5.714)/.291);
      float slot=3.*floor((run+1.5)/3.);
      float h=hash2(vec2(slot,1.183));
      float phase=seconds*(.837+.277*h)+9.743*h-.927;
      float wave=smoothstep(.377,.953,hash2(vec2(slot+16.424*1.183,floor(phase)))+.324*RAIN);
      vec2 delta=a.xy-vec2(5.822+.291*(slot+.518+.234*(h-.5)),15.993);
      splash=lotusWake(delta*1.247,fract(phase),px*.691)*wave;
   }
   float fade=RAIN*(1.-smoothstep(37.,63.,SPAN))*(1.-.553*NIGHT);
   vec3 pale=mix(vec3(.309,.398,.429),vec3(.517,.432,.268),LIGHTS*SAT(col.r*2.051));
   col+=pale*fade*(drip+.443*splash);
}
void lotusCarp(vec2 q,inout vec3 col,vec2 center,vec2 radius,float phase,float speed,float size,vec3 paint,float aa){
   float t=phase+speed*seconds;
   float angle=t+.226*sin(2.*t+phase);
   vec2 u=vec2(cos(angle),sin(angle));
   vec2 point=center+u*radius;
   vec2 v=q-point;
   if(max(abs(v.x),abs(v.y))>.891)return;
   vec2 dir=normalize(radius*vec2(-u.y,u.x))*sign(speed);
   float h=phase*3.168+seconds*(.824+.079*phase);
   float bob=.47+.346*sin(h)+.239*cos(h*.71+phase);
   float surface=smoothstep(.659,.954,bob);
   vec2 body=vec2(dot(v,dir),dot(v,vec2(-dir.y,dir.x)))/size;
   float x=body.x,y=body.y;
   float a=aa/size+.011*(1.-bob);
   // Keep the head steady. The spine flexes under the tail and the two
   // caudal lobes flex against one another just after the body.
   float tail=1.-smoothstep(-.451,.054,x);
   float beat=sin(seconds*5.57+2.33*phase+6.48*x);
   y+=tail*(.112*beat+.034*sin(.53*h));
   y+=.009*sin(14.*x+h*2.);
   float ky=.117+.037*x-.029*tail;
   float mid=1.-smoothstep(1.-a*6.,1.+a*7.,length(vec2((x-.032)/.314,y/ky)));
   float fin=abs(y)-(.124-.339*abs(x+.021));
   float finMask=(1.-smoothstep(.016,.029+a,fin))*smoothstep(-.173,-.091,x)*(1.-smoothstep(-.009,.087,x));
   float fork=abs(y)-.023+.568*(x+.194);
   float edge=-x-.369-.849*abs(y)-.029*beat;
   float caudal=(1.-smoothstep(-a,a,max(fork,edge)))*(1.-smoothstep(-.273,-.162,x));
   float ink=(.336+.39*SAT(bob))*(1.-.583*NIGHT)*(1.-.372*RAIN);
   float silver=.5+.5*cos(24.*x+phase*7.33+y*10.+.572*cos(34.*y));
   float spot=smoothstep(.519,.753,silver);
   vec3 scales=mix(paint,vec3(1.,.909,.707),.719*spot);
   float centerline=(1.-smoothstep(.018,.096,abs(y)))*smoothstep(-.249,.011,x);
   scales*=.826+.269*centerline;
   scales=mix(scales,scales*vec3(.183,.291,.432),.719*NIGHT);
   scales=mix(scales,col,.171);
   float mask=max(mid,max(.494*caudal,.504*finMask));
   col*=1.-.165*mask*(1.-bob);
   col=mix(col,scales,ink*mask);
   // A short glint on the back is only visible as the fish rises.
   col+=vec3(.136,.084,.032)*surface*centerline*mid*(1.-NIGHT*.713);
   float ring=lotusWake(v-.264*size*dir,fract(.377*seconds+phase*.228),aa);
   col+=vec3(.123,.167,.169)*surface*ring*(1.-.771*NIGHT);
}
void fish(vec2 p,inout vec3 col){
   vec2 xz=p-vec2(-534.03,113.919);
   if(abs(xz.x)>6.61||abs(xz.y)>3.366||WINTER>.46||SNOW>.16||SPAN>64.)return;
   vec2 q=mat2(-.997803,-.066251,.066251,-.997803)*xz;
   float aa=min(.061,.641*SPAN/max(366.,res.y)/max(.411,eye.y));
   vec3 orig=col;
   if(q.x< -1.12){
      lotusCarp(q,col,vec2(-3.574,.895),vec2(1.192,.693),1.34,.399,.956,vec3(.989,.338,.089),aa);
      lotusCarp(q,col,vec2(-3.328,.809),vec2(.774,.429),2.96,.327,.75,vec3(.953,.666,.177),aa);
      lotusCarp(q,col,vec2(-3.697,.974),vec2(1.376,.447),4.61,.412,.617,vec3(.846,.239,.041),aa);
   }else if(q.x>1.788){
      lotusCarp(q,col,vec2(4.047,.914),vec2(1.293,.596),.317,-.331,.862,vec3(.916,.554,.193),aa);
      lotusCarp(q,col,vec2(4.177,.82),vec2(1.001,.452),1.492,-.373,.702,vec3(.964,.281,.063),aa);
   }
   // Broken arcs spread from each of the two small falls. The masonry and
   // the rocks occlude water, so no ring can cross a ledge or a pavement.
   vec2 foot=q-(q.x<1.74?vec2(.203,.126):vec2(3.204,-.392));
   if(length(foot)<1.826&&foot.y>-.22){
      float life=fract(seconds*.744+.3*step(1.74,q.x));
      float offset=.021*cos(9.43*foot.x+3.179*seconds)+.028*sin(6.118*foot.y+7.236*foot.x);
      vec2 v=foot*vec2(.518,.753)+vec2(0.,offset);
      float wave=lotusWake(v*.67,life,aa)+.64*lotusWake(v*.613,fract(life+.516),aa);
      float edge=smoothstep(-.134,.311,foot.y);
      col+=vec3(.087,.132,.13)*wave*edge*(1.-.436*NIGHT);
   }
   col=mix(orig,col,(1.-smoothstep(33.,64.,SPAN))*(1.-smoothstep(.16,.46,WINTER))*(1.-smoothstep(.01,.16,SNOW)));
}
`
