// The west-facing gallery is open on both sides. A single unoccluded light
// disc made the rooms run together. Bake a small local map of timber contact,
// eave cover, post shadows from the actual lanterns, and swept paths. The
// shared deferred lighting pass still computes sky, sunlight and reflections.
import * as T from 'three'
import {global,sculpt} from './material.js'
import {sat,mix} from './lotusCraft.js'
const {max,min,sqrt,hypot,floor,ceil,round,sin,cos,abs}=Math
const dim=320,extent=36,step=extent/dim,mid=dim/2
const smooth=(a,b,c)=>{let t=sat((c-a)/(b-a));return t*t*(3-2*t)}
function field(posts,lamps,hall){
  const data=new Uint8Array(dim*dim*4)
  const box=(x,z,w,d,r,fn)=>{
     const u=max(0,floor(mid+(x-w-r)/step)),v=min(dim-1,ceil(mid+(x+w+r)/step))
     const a=max(0,floor(mid+(z-d-r)/step)),b=min(dim-1,ceil(mid+(z+d+r)/step))
     for(let j=a;j<=b;j++)for(let i=u;i<=v;i++){
        const dx=(i+.5-mid)*step-x,dz=(j+.5-mid)*step-z
        fn(dx,dz,4*(i+j*dim))
     }
  }
  const stamp=(channel,x,z,w,d,r,p=1)=>{
     box(x,z,w,d,r,(a,b,k)=>{
        const U=max(0,abs(a)-w),V=max(0,abs(b)-d)
        const distance=sqrt(U*U+V*V)
        data[k+channel]=max(data[k+channel],round(255*p*(1-smooth(0,r,distance))))
     })
  }
  // Capillary darkening below stools and columns is only a few centimetres
  // wide. The soft second shoulder extends a little further around the base.
  for(const [x,z,r]of posts){
     stamp(0,x,z,r,r,.466,.61)
     stamp(0,x,z,r*1.38,r*1.38,.173,.972)
  }
  if(!hall)for(const k of [-1,0,1]){
     const z=.2635+k*4.462
     stamp(0,-15.912,z,.187,1.324,.447,.469)
     for(const l of [-1,0,1])stamp(0,-15.935,z+l*.992,.172,.073,.217,.874)
  }
  if(!hall)for(const [x,z,w,d,r,p]of [
      [-10.252,.231,.018,6.134,.326,.792],[-10.853,-2.631,.073,.471,.189,.824],
      [-3.116,-8.229,2.641,2.321,.773,.878],[12.081,-8.983,.65,1.817,.476,.681],
      [12.081,7.431,.653,1.816,.483,.753],[-13.463,-5.917,.147,.148,.267,.912],
      [-13.463,6.766,.145,.149,.271,.866],[-11.449,-8.062,.031,2.67,.42,.616],
      [-8.82,-10.73,2.641,.072,.367,.651],[5.679,8.023,4.391,.038,.336,.617],
      [-.882,12.913,2.698,.063,.413,.741],[-7.546,8.76,.062,2.574,.377,.753]
  ])stamp(0,x,z,w,d,r,p)
  // Snow and rain reach only the margin under the overhanging rafters.
  if(!hall)for(const [x,z,w,d]of [[-8.86,-8.062,2.426,2.463],[-8.86,.073,.874,5.934],
      [-7.616,6.123,1.796,.876],[-6.31,8.812,.891,3.116],[-2.314,11.545,4.317,.899],[5.714,11.545,4.567,3.489]])
       stamp(1,x,z,w,d,1.019)
  // A directional soft penumbra for each source at the platform height.
  // Do this once per construction. A frame samples one RGBA texel.
  for(const [x,z,y,p]of lamps){
     if(y<1.54||p<.1)continue
     for(const [u,v,r]of posts){
        const d=hypot(u-x,v-z)
        if(d>5.17||d<r)continue
        const dx=(u-x)/d,dz=(v-z)/d
        const strength=sat(p*2.14)/(1+.21*d*d)
        const fade=6.02-d*.566
        box(u+dx*fade*.484,v+dz*fade*.484,abs(dx)*fade*.512,abs(dz)*fade*.512,1.711,(A,B,k)=>{
           const a=A+dx*fade*.484,b=B+dz*fade*.484
           const f=a*dx+b*dz
           if(f<0||f>=fade)return
           const offset=abs(b*dx-a*dz),R=r*(1+f/d)
           const coverage=1.-smooth(R*.862-.019,R+.083+f*.096,offset)
           const shade=coverage*(1.-smooth(.124,fade,f))*strength
           data[k+2]=max(data[k+2],round(255*sat(shade*1.167)))
        })
     }
  }
  // The swept lane follows the actual stairs rather than a fixed world axis.
  if(!hall)for(const [x,z,w,d,r,p] of [[-13.673,.291,.798,5.377,1.111,.713],
       [-10.93,.163,2.978,1.239,.791,.831],[-14.82,.184,1.169,.793,.812,.522],
       [1.779,-.066,13.211,1.194,1.986,.635],[3.2,-5.797,.784,6.67,1.727,.717],
       [5.713,3.937,.749,4.646,1.196,.584]]) stamp(3,x,z,w,d,r,p)
  if(hall){
     const [sides,base,top,radius]=hall
     stamp(3,0,0,sides===8?.427:.377,17.12,.763,.811)
     if(sides===8){
        stamp(3,0,0,17.121,.359,.779,.739)
        stamp(0,0,0,.123,.123,.456,.921)
     }
     box(0,0,radius,radius,1.872,(x,z,k)=>{
        const r=hypot(x,z)
        data[k+1]=round(255*(1-smooth(radius-.587,radius+.366,r)))
     })
  }
  const t=new T.DataTexture(data,dim,dim,T.RGBAFormat,T.UnsignedByteType)
  t.magFilter=t.minFilter=T.LinearFilter
  t.needsUpdate=true
  return t
}
const fragment=global+/*glsl*/`
uniform vec4 basis,hall;
uniform sampler2D mortise,glaze;
layout(location=0) out vec4 albedo;
layout(location=1) out vec4 surface;
in vec3 N,P;
in vec4 swatch;
void main(){
   vec3 p=P,n=normalize(N),c=swatch.rgb;
   if(dot(n,eye)<0.)n=-n;
   float k=floor(swatch.a*255.+.5);
   vec2 xz=p.xz-basis.xy;
   vec2 q=mat2(basis.z,-basis.w,basis.w,basis.z)*xz;
   vec4 m=texture(mortise,q/36.+.5);
   vec2 plane=abs(n.y)>.52?q:vec2(dot(q,vec2(-n.z,n.x)),p.y);
   vec3 mark=texture(dabs,plane*.026).rgb-.5;
   vec3 broad=texture(dabs,q*.00419).rgb-.5;
   vec3 bits=texture(dabs,plane*.172).rgb-.5;
   float grit=texture(glaze,plane*.256).r-.5;
   float ao=1.;
   float low=1.-smoothstep(1.31,2.158,p.y);
   float shade=low*m.b*LIGHTS;
   float shelter=m.g*(1.-smoothstep(3.36,4.39,p.y));
   float under=(1.-smoothstep(1.273,1.414,p.y))*m.r;
   if(q.x< -14.574&&p.y>.812)under*=.17;
   float rise=p.y-1.31;
   if(hall.x>.5){
      // A view pavilion is open to the sides on all levels. Use the same
      // contact field, but put the obstruction where each ceiling really is.
      float upper=step(hall.z-.314,p.y);
      rise=p.y-mix(hall.y,hall.z,upper);
      float rad=length(q);
      float cap=hall.x>7.?4.491:2.928;
      float cover=mix(m.g,1.-smoothstep(2.79,3.66,rad),upper);
      shelter=cover*(1.-smoothstep(cap-.864,cap-.148,rise));
      under=(1.-smoothstep(.03,.177,rise))*m.r;
      under*=smoothstep(-.31,-.061,rise)*max(.091,n.y);
      low=1.-smoothstep(.163,1.21,rise);
      shade=low*m.b*LIGHTS*max(.128,n.y)*(.724-.277*upper);
      if(k==8.&&p.y<hall.y-.082) {
         under*=.177;
         shade*=.46;
      }
   }
   bool beamWork=k==5.||k==0.;
   if(k==9.){
      // Salt streaks on the pans and a finer variation of the fired glaze.
      float dry=SAT(.418+mark.g*.736+.826*broad.b);
      c*=1.+.16*mark.r+.117*grit+.1*bits.b;
      c=mix(c,c*vec3(.772,.849,.819)+vec3(.018,.017,.0),smoothstep(.23,.46,.563*broad.g+.481*mark.b+.264*grit));
      n=normalize(n+vec3(bits.r,0.,bits.b)*(.016+.146*dry)+.063*vec3(mark.b,0.,mark.g));
      ao*=.843+.113*n.y+.067*mark.r;
      if(hall.x<.5){
         // Each slope has a down-slope run and a cross-slope weathering
         // pattern. Adjacent flutes share a highlight, apart from bare clay.
         float gallery=1.-smoothstep(4.637,5.343,p.y);
         float across=step(.5,gallery)*step(.71,abs(q.y-8.447))*step(8.337,q.y);
         vec2 r=abs(q-vec2(-8.86,-8.062));
         if(q.x< -5.481&&q.y< -5.13)across=step(r.x,r.y);
         if(p.y>5.488&&q.x>-.166&&q.y>6.932)across=1.;
         vec2 course=mix(q.yx,q,across);
         vec3 s=texture(dabs,course*vec2(.01942,.0037)).rgb-.5;
         float salt=smoothstep(.173,.468,.541*mark.r+.427*s.b+.371*broad.r+.267*grit);
         float soot=smoothstep(.093,.441,.572*s.g-.164*mark.r+.313*broad.g+.22*bits.r);
         c=mix(c,c*vec3(.697,.784,.778),soot);
         c=mix(c,c*vec3(1.073,1.104,1.098),salt);
         c*=mix(vec3(1.),vec3(.949,.984,1.023),FALL);
         if(WET>.016&&SNOW<.116){
            float runs=.582*s.g+.367*broad.r+.316*mark.g-.147*grit;
            float glazeWet=smoothstep(-.085,.233,runs);
            float dark=SAT(WET*1.457);
            c*=1.-.104*dark*(.436+glazeWet);
            if(runs<-.074)k=8.;
            ao*=1.-.146*dark*(1.-glazeWet);
            n=normalize(n+vec3(bits.g,.424,bits.r)*dark*(.052+.314*(1.-glazeWet)));
         }
         if(NIGHT>.013){
            // A narrow cool return from rake edges that catch the moon.
            float catchLight=pow(SAT(dot(n,normalize(vec3(-.341,.738,.611)))),6.);
            float rim=smoothstep(6.372,7.894,p.y)+.361*smoothstep(4.136,4.646,p.y);
            c+=vec3(.115,.287,.407)*NIGHT*catchLight*rim*(.895+.744*s.g);
            if(catchLight*rim>.791)k=8.;
         }
      }
   }else if(k==8.||k==13.){
      float moss=smoothstep(.19,.497,.536*broad.g+.392*mark.r+.176*bits.b+.137*grit);
      float worn=.973+.168*mark.r+.143*grit+.088*bits.g+.142*broad.r;
      c*=mix(vec3(1.,.997,.979),vec3(.736,.811,.67),.857*moss)*worn;
      float dust=SAT(.346+mark.g+.527*broad.b);
      n=normalize(n+vec3(.036*bits.x,.013*mark.g,.03*bits.b)*dust);
      c*=mix(vec3(1.),vec3(.591,.653,.691),under);
      c*=1.-.103*shelter;
      ao*=1.-.512*under;
      ao*=1.-.173*shelter;
      if(hall.x<.5){
         float wash=SAT(.923*m.a+.389*broad.r+.282*mark.g+.116*bits.r)*low;
         float margin=SAT(.173+1.019*broad.b+.366*mark.g);
         if(q.x> -7.938&&p.y>.931&&p.y<1.12){
            // The centre takes on a polished, lighter cast from footfall.
            // Old, cooler mineral stains survive near the sheltered edges.
            vec2 joint=abs(fract((q+vec2(7.938,10.814))*vec2(1.066,1.041))-.5);
            float stain=smoothstep(.188,.513,margin-.293*wash+.119*max(joint.x,joint.y));
            c=mix(c,c*vec3(.842,.913,.891),stain*(.597+.344*mark.r));
            c+=vec3(.029,.037,.043)*wash;
            c*=vec3(1.)+vec3(-.049,.022,.059)*FALL*margin;
         }
         if(q.x< -10.1&&p.y<1.17){
            // The weathered side of the steps, rounded bench arrises and
            // stones near the water carry a little more cold reflected sky.
            float rim=smoothstep(5.139,8.266,abs(q.y-.292));
            float foot=1.-smoothstep(.012,.451,p.y+mark.r*.184+.067*bits.b);
            float seam=smoothstep(14.897,16.536,-q.x+mark.g*.167);
            float damp=SAT(.078+foot+.61*rim+.537*seam-.64*mark.r);
            float veil=smoothstep(.354,.914,damp-.186*grit+.326*mark.b);
            c*=mix(vec3(1.),vec3(.838,.914,.854),veil);
            c*=1.-.139*foot;
            c+=vec3(.003,.009,.016)*seam;
         }
         if(FALL>.054&&q.x< -10.1&&p.y<1.17){
            c+=vec3(.002,.024,.064)*FALL*(1.-n.y*.736);
         }
         if(WET>.031){
            float dry=m.g*1.5+mark.b*.124+grit*.081;
            float edge=(1.-smoothstep(.211,.742,abs(dry-.612)))*m.g;
            c*=1.-WET*(.266*edge+.237*margin+.132*wash);
            // Switch off mirror puddles beneath the covered walk.
            if(dry>.891)k=0.;
         }
      }
      c*=1.-.547*shade;
      ao*=1.-.651*shade;
   }else if(beamWork){
      float grain=texture(dabs,plane*vec2(.131,.0083)).g-.5;
      c*=.971+.128*grain+.067*mark.g+.062*grit;
      float foot=1.-smoothstep(-.013,.519,rise);
      float lip=smoothstep(1.86,2.687,rise)*m.g;
      if(hall.x>.5)lip*=.71;
      if(hall.x>7.&&k==0.&&c.r>.774&&rise>2.495&&rise<3.885&&q.y< -4.298&&abs(q.x)<1.57){
         // Soft light on the name board. It is lit from just beneath
         // the eave; avoid a glaring pool on the stair landing.
         c*=1.-.578*LIGHTS;
         k=35.;
         lip=0.;
      }
      if(hall.x<.5&&LIGHTS>.011){
         vec3 lamp=vec3(-10.098,2.763,-.293);
         vec3 delta=lamp-vec3(q.x,p.y,q.y);
         float reach=dot(delta,delta);
         float facing=SAT(dot(n,delta)*inversesqrt(.027+reach));
         float warm=LIGHTS*SAT(1.-.033*reach)*(.41+.67*facing)/(1.+.246*reach);
         c+=vec3(.477,.317,.177)*warm;
         ao+=warm*.071;
      }
      c*=1.-.139*foot-.226*lip;
      ao*=1.-.138*foot-.219*lip-.113*shelter;
   }else if(k==28.)c*=vec3(1.,.98,.913)*(.933+.137*mark.g);
   if(SNOW>.001&&k!=6.&&k!=19.){
      float mask=smoothstep(.198,.861,n.y+.173*bits.b);
      float powder=.88+.231*mark.r+.153*grit+.271*broad.g;
      if(k==9.){
         float haze=.441*broad.g+.392*mark.g+.143*grit;
         float lee=SAT(.476+.271*n.x-.476*n.z+haze);
         float toe=smoothstep(.457,.881,n.y+.114*bits.b);
         powder=smoothstep(.284,.807,lee+.133*toe)*(.874+.219*mark.r);
         mask=toe;
         n=normalize(mix(n,vec3(0.,1.,0.),.437*SNOW*powder));
      }else if(hall.x>.5){
         float faded=SAT(m.a+.216*mark.g+.111*grit);
         float track=faded*low*SAT(1.-.514*(1.-smoothstep(.46,.961,n.y)));
         float crosswind=mix(0.,.123*broad.g+.237*mark.b+.317*grit,track);
         powder*=SAT(1.-shelter-.91*track+crosswind);
      }else if(p.y<1.64){
         float drift=.143*broad.r+.186*mark.b+.197*grit;
         float track=SAT(m.a+drift)*low;
         if(p.y>.493&&p.y<.657&&q.x< -11.5){
            float v=q.y+6.019+.061*sin(2.47*q.y);
            float idx=floor(v/.619);
            vec2 foot=vec2(q.x+13.554+.19*cos(1.49*q.y)+.114*sin(idx*9.791)+.116*(-1.+mod(idx,2.)*2.),mod(v,.619)-.312+.058*cos(idx*2.19));
            foot.x+=foot.y*.228*sin(idx*1.61);
            float stamp=1.-smoothstep(.633,1.297,length(foot/vec2(.096,.183)));
            float heel=1.-smoothstep(.47,1.41,length((foot+vec2(.013,.128))/.08));
            float depth=max(.069,.653+.377*sin(1.271*idx)+.788*grit);
            float walked=max(stamp,heel)*depth*smoothstep(-6.33,-5.04,q.y)*(1.-smoothstep(5.027,6.37,q.y));
            track=SAT(track+walked*.477);
            ao*=1.-walked*.212;
         }
         powder*=SAT(1.-.949*shelter-.973*track+drift*.47);
      }else powder*=1.-.778*shelter;
      float deep=SAT(SNOW*mask*powder*1.179);
      c=mix(c,vec3(.951,.95,.968)*(1.002+.039*mark.g+.03*bits.r),deep);
      if(deep>.174)k=deep>.932?42.:43.+floor(deep*18.);
      ao=mix(ao,.999,deep*.793);
   }
   if(k!=6.&&k!=19.&&k<42.){
      float damp=WET*(1.-.897*shelter);
      c*=1.-damp*(.088+.173*SAT(.51+.537*broad.b+.617*mark.b));
   }
   albedo=vec4(c,k/255.);
   surface=vec4(n*.5+.5,SAT(ao));
}
`
export function terrace(ctx,b,hall=null){
   const poles=[],c=cos(b.a),s=sin(b.a)
   const local=(x,z)=>[(x-b.x)*c+(z-b.z)*s,(z-b.z)*c-(x-b.x)*s]
   let material
   const add=(geo,type,detail)=>ctx.add(geo,type,detail,type==='solid'?material:null)
   const post=(g,x,z,r)=>{
      const [u,,v]=g.p([x,0,z])
      poles.push([...local(u,v),r])
   }
   const finish=lights=>{
      if(!ctx.painter)return
      const lamps=lights.map(([x,y,z,p])=>[...local(x,z),y,p])
      material=new T.ShaderMaterial({
         vertexShader:sculpt,fragmentShader:fragment,glslVersion:T.GLSL3,
         uniforms:{...ctx.u,basis:{value:new T.Vector4(b.x,b.z,c,s)},hall:{value:new T.Vector4(...(hall||[0,0,0,0]))},mortise:{value:field(poles,lamps,hall)}},
         defines:{SOLID:1},side:T.DoubleSide
      })
      material.defaultAttributeValues={...material.defaultAttributeValues,slabUV:[0,0]}
   }
   return {add,post,finish}
}

