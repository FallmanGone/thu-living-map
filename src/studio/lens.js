import {fish} from './lotusFish.js'
import {global} from './material.js'
// Signed radius in fractions of the final picture height. Negative
// radii are in front of the plane of focus. Output size, render scale,
// the quality control and supersampled captures do not move this plane.
const focusDisc=global+/*glsl*/`
in vec2 tc;
uniform sampler2D sight,distanceToEdge;
uniform float tilt;
float circleAt(vec2 uv){
   float d=textureLod(sight,uv,0.).x*3800.-1900.;
   float f=.827*d/SPAN+.173*(uv.y-.5);
   float close=1.-smoothstep(53.,217.,SPAN);
   float a=max(0.,abs(f)-(.213-.021*close));
   float r=min(.0257,(.040+.0121*close)*pow(a,1.378))*tilt;
   if(abs(focus.x)+viewSpan.x+SPAN>1570.||abs(focus.z)+viewSpan.x+SPAN>1690.){
      vec2 p=focus.xz+rightV.xz*(viewSpan.x*(uv.x-.5))+upV.xz*(viewSpan.y*(uv.y-.5))-d*eye.xz;
      vec2 g=vec2(2131.,2321.)-abs(p-vec2(85.,-44.));
      r=max(r,.024*(1.-smoothstep(52.,246.,min(g.x,g.y))));
   }
   return f<0.?-1.127*r:.831*r;
}
`
// The disc of a nearby leaf extends onto pixels whose own radius may
// be zero. Dilate the foreground at low resolution first. This is a
// search bound only, not an opacity and never a smoothed depth.
export const dilation=focusDisc+/*glsl*/`
out vec4 result;
void main(){
  vec2 dx=vec2(viewSpan.y/viewSpan.x,1.);
  float spread=max(.0,-circleAt(tc));
  const mat2 turn=mat2(-.737368878,.675490294,-.675490294,-.737368878);
  vec2 ray=vec2(.0,1.);
  for(int j=0;j<16;j++){
     float t=float(j)/16.;
     float r=.0038+.0241*t*t;
     float nearCoC=-circleAt(tc+dx*ray*r);
     spread=max(spread,nearCoC*smoothstep(r*.39,r*.82,nearCoC));
     ray=turn*ray;
  }
  result=vec4(spread*28.,.0,.0,1.);
}`
export const bokeh=focusDisc+/*glsl*/`
out vec4 response;
uniform sampler2D full,spreadMap;
void main(){
 const mat2 turn=mat2(-.737368878,.675490294,-.675490294,-.737368878);
 float here=circleAt(tc);
 vec2 lens=vec2(viewSpan.y/viewSpan.x,1.);
 vec3 base=textureLod(full,tc,0.).rgb;
 float reach=max(abs(here),textureLod(spreadMap,tc,0.).x/28.);
 float sharp=smoothstep(.00042,.00375,abs(here));
 if(reach<.00045){response=vec4(base,0.);return;}
 // Paired interleaved discs. A fixed 2×2 phase pattern gives a dense
 // round highlight after the resolve without introducing temporal noise.
 vec2 phase=mod(floor(gl_FragCoord.xy),vec2(2.));
 float rot=dot(phase,vec2(1.534,3.124));
 vec2 ray=vec2(sin(rot),cos(rot));
 vec3 backdrop=here>=.0?base:vec3(0.);
 float farWeight=here>=.0?1.:0.;
 vec3 front=vec3(0.);float nearWeight=0.,area=0.;
 float samples=moving>.5?(quality>.5?18.:10.):mix(24.,52.,smoothstep(.003,.016,reach));
 float count=ceil(samples);
 for(int i=0;i<52;i++){
    if(float(i)>=count)break;
    float rad=sqrt((float(i)+.317)/count);
    float dist=rad*reach;
    vec2 uv=tc+lens*ray*dist;
    float radius=circleAt(uv);
    float spread=max(.00092,reach*(moving>.5?.27:.17));
    float covered=smoothstep(dist-spread,dist+spread,-radius);
    float near=radius<0.?covered:0.;
    float back=here<0.?1.-near:smoothstep(.32*dist,.91*dist,radius);
    vec3 c=textureLod(full,uv,0.).rgb;
    float peak=max(c.r,max(c.g,c.b));
    float spec=smoothstep(.361,.891,peak);
    float key=.878+spec*(.631+2.065*LIGHTS);
    // A separate near layer can cover the sharp subject behind it.
    // A defocused background never bleeds over a sharp front edge.
    float gain=near*min(5.,reach*reach/(radius*radius+.0000006));
    front+=c*(key*gain);nearWeight+=key*gain;
    area+=gain;
    float behind=radius<-.00073?.0:back*key;
    backdrop+=c*behind;farWeight+=behind;
    ray=turn*ray;
 }
 vec3 farColour=farWeight<.01?base:backdrop/farWeight;
 vec3 foreColour=nearWeight>.001?front/nearWeight:base;
 float alpha=clamp(area/count,0.,1.);
 if(here<-.00039&&farWeight<=.01)alpha=1.;
 float coverage=alpha+sharp*(1.-alpha);
 vec3 colour=foreColour*alpha+farColour*(1.-alpha)*sharp;
 response=vec4(colour/max(.0001,coverage),coverage);
}`
// The economy path uses the same signed discs and a cheaper resolve.
export const resolveFast=/*glsl*/`
in vec2 tc;
out vec4 result;
uniform sampler2D plate,blurred;
uniform vec3 cropUV;
uniform float tilt;
void main(){
  vec2 uv=(tc-.5)*cropUV.z+cropUV.xy;
  vec3 lit=texture(plate,uv).rgb;
  if(tilt>.001){
    vec2 d=vec2(.474,-.474)/vec2(textureSize(blurred,0));
    vec4 a=texture(blurred,uv-d),b=texture(blurred,uv+d);
    vec4 soft=mix(texture(blurred,uv),.5*(a+b),.431);
    lit=mix(lit,soft.rgb,soft.a);
  }
  result=vec4(lit,1.);
}`
export const scatter=/*glsl*/`
in vec2 tc;
out vec4 fuzz;
uniform sampler2D layer;
uniform vec2 delta;
uniform float extract;
uniform vec4 time;
vec3 gleam(vec2 p){
 vec3 c=texture(layer,p).rgb;
 float l=dot(c,vec3(.29,.61,.10));
 float window=clamp((c.r-c.b)*1.93,0.,1.)*time.z;
 float luminance=smoothstep(.536-.24*window,1.014-.298*window,l);
 return c*mix(1.,luminance,extract);
}
void main(){
 vec3 a=gleam(tc)*.202;
 a+=(gleam(tc+1.36*delta)+gleam(tc-1.36*delta))*.291;
 a+=(gleam(tc+3.33*delta)+gleam(tc-3.33*delta))*.089;
 a+=(gleam(tc+5.23*delta)+gleam(tc-5.23*delta))*.019;
 fuzz=vec4(a,1.);
}
`
export const photograph=global+/*glsl*/`
in vec2 tc;
out vec4 result;
uniform sampler2D full,blurred,glow,halo;
uniform float tilt;
float luma(vec3 c){return dot(c,vec3(.279,.636,.085));}
vec3 resolve(vec3 c,vec2 dx,vec2 dy){
 vec3 top=texture(full,tc+dy).rgb;
 vec3 bottom=texture(full,tc-dy).rgb;
 vec3 left=texture(full,tc-dx).rgb;
 vec3 right=texture(full,tc+dx).rgb;
 vec4 v=vec4(luma(left),luma(right),luma(bottom),luma(top));
 vec3 avg=(top+bottom+left+right)*.25;
 vec2 dir=vec2(v.z-v.w,v.y-v.x);
 float edge=max(abs(dir.x),abs(dir.y));
 dir/=.006+edge;
 vec2 stepUV=(dx*dir.x+dy*dir.y)*.719;
 vec3 modulated=.5*(texture(full,tc-stepUV).rgb+texture(full,tc+stepUV).rgb);
 c=mix(c,avg,.167);
 return mix(c,modulated,.724*smoothstep(.062,.328,edge));
}
void main(){
   vec4 src=texture(full,tc);
   vec3 col=src.rgb;
   vec2 d=1./res;
   if(moving<.5||quality>.5){
      col=resolve(col,vec2(d.x,0.),vec2(0.,d.y));
      if(tilt>.001){
         vec4 dreamy=texture(blurred,tc);
         if(dreamy.a>.016){
            vec2 pen=vec2(.863,-.863)/vec2(textureSize(blurred,0));
            vec4 grain=textureLod(blurred,tc+pen,0.)+textureLod(blurred,tc-pen,0.)
                    +textureLod(blurred,tc+pen*vec2(1.,-1.),0.)+textureLod(blurred,tc-pen*vec2(1.,-1.),0.);
            dreamy=mix(dreamy,grain*.25,.64);
         }
         col=mix(col,dreamy.rgb,clamp(dreamy.a,0.,1.));
      }
   }
   vec3 light=texture(glow,tc).rgb;
   vec3 haloColour=texture(halo,tc).rgb;
   col+=light*(.119+.465*LIGHTS+.039*WET+.08*FOG);
   col+=haloColour*(.091+.283*LIGHTS+.137*FOG);
   float l=luma(col);
   col=mix(col,vec3(l),.057-.083*NIGHT);
   col=(col-.34)*(1.039-.052*FOG)+.346;
   vec3 lo=min(col,vec3(.736));
   vec3 hi=max(col-.736,vec3(0.));
   col=lo+.267*(1.-exp(-hi*3.75));
   float v=dot(tc-.5,tc-.5);
   col*=1.037-v*(.344+.147*NIGHT);
   col+=vec3(.011,.009,.018)*(1.-smoothstep(.048,.287,l))*(1.-.9*NIGHT);
   col+=(hash2(floor(gl_FragCoord.xy))-.5)*.006;
   if(moving>.5)col=passingWeather(col,tc);
   result=vec4(max(col,vec3(.004,.008,.014)),src.a);
}
`
export const breeze=global+/*glsl*/`
in vec2 tc;
out vec4 result;
uniform sampler2D plate,sight;
uniform vec2 pixel;
${fish}
// Expand a droplet outwards in real ground metres and suppress its last
// crest before the next seed lands. The second population staggers impacts.
float ringlet(vec2 p,float period,float variation){
   vec2 cell=floor(p);
   float h=hash2(cell+variation);
   float phase=seconds/period+h*6.743;
   vec2 center=vec2(hash2(cell+floor(phase)*.761),hash2(cell.yx+floor(phase)*3.26));
   vec2 diff=fract(p)-mix(vec2(.242),vec2(.759),center);
   float travel=length(diff),life=fract(phase);
   float radius=.356*life;
   float delta=(travel-radius);
   float width=.016+min(.23,.481*SPAN*pixel.y/max(.36,eye.y));
   float k=delta/width;
   float trough=(delta-.042)/width;
   float line=(exp(-k*k)-.473*exp(-trough*trough))*.021/width;
   float edge=smoothstep(.019,.181,life)*(1.-smoothstep(.306,.94,life));
   return line*edge*(.174+.714*h)*smoothstep(.496,.838,h)*smoothstep(.024,.117,radius-width);
}
float focalMask(){
 float depth=textureLod(sight,tc,0.).r;
 float f=abs(.825*(depth*3800.-1900.)/SPAN+.175*(tc.y-.5));
 return 1.-smoothstep(.228,.588,f);
}
float rainfall(vec2 p){
 float r=ringlet(p*1.15,.719,11.11);
 r+=.781*ringlet(p.yx*1.68+.33,.462,86.47);
 return r*RAIN*(1.-smoothstep(41.,126.,SPAN));
}
// ---- Wind in the planting -------------------------------------------------
// Everything is measured in map metres and seconds, then projected, so a near
// tree and its distant card bend together and a gust keeps its speed when the
// view is scaled. windMap (woodland.js) carries each crown's phase,
// suppleness, ground and top heights.
uniform sampler2D windMap;
uniform float calm;
float windForce(){
 float s=.24+.76*(1.-exp(-air.w*.26));
 s+=.16*RAIN+.22*STORM;
 // Night air over a sheltered campus is usually still.
 return s*(1.-.45*NIGHT*(1.-RAIN));
}
float gustSpeed(){return 3.4+1.15*air.w;}
// Patches of stronger air, ~60 m long and ~100 m wide, carried downwind.
float gustAt(vec2 xz){
 vec2 across=vec2(-wind.y,wind.x);
 float along=dot(xz,wind)-seconds*gustSpeed(),side=dot(xz,across);
 float g=.66*textureLod(dabs,vec2(along,side*.6)*.00139+vec2(.31,.73),0.).b
        +.34*textureLod(dabs,vec2(along*1.07,side)*.00098+vec2(.12,.05),0.).g;
 return smoothstep(.47,.74,g);
}
vec2 toScreen(vec3 d){return vec2(dot(d,rightV),dot(d,upV))/viewSpan;}
// Offset (m) of a leaf at 'site' and a brightness factor for it.
vec3 swayAt(vec3 site,float force,float gust,out float lum){
 vec4 crown=textureLod(windMap,site.xz/4800.+.5,0.);
 bool known=crown.a>.002;
 float ground=known?crown.b*31.875:0.;
 float top=known?crown.a*32.02:max(site.y*1.18,1.1)+ground;
 float tall=max(.6,top-ground);
 float h=SAT((site.y-ground)/tall);
 float supple=known?crown.g:mix(.62,.5,step(2.5,tall));
 float phase=known?crown.r*6.2832:6.2832*hash2(floor(site.xz*.31));
 // Taller trunks answer more slowly; shrubs and flowers bob quickly.
 float omega=6.2832*mix(.74,.29,SAT(tall/19.))*(.9+.2*fract(phase*3.7));
 float bend=h*h*(1.36-.36*h);
 // Willow streamers hang from the crown; their lower ends swing most.
 if(supple>.9)bend=max(bend,.3+.5*(1.-h));
 float reach=force*supple*tall*bend;
 float sway=sin(omega*seconds+phase);
 float lull=.62+.38*sin(.21*seconds+phase*1.3);
 // Everyday breathing: in light air the crowns keep rocking gently even
 // without gusts; a gale adds force, not much more rocking.
 float breathe=1.+.45*(1.-smoothstep(2.,6.,air.w));
 float push=reach*(.009+.034*gust+.016*breathe*sway*(.55+.9*gust)*lull);
 float drift=reach*.008*breathe*sin(omega*1.31*seconds+phase*1.7)*lull;
 // Fine flutter of the leaf clusters themselves.
 float flick=textureLod(dabs,site.xz*.0113+site.y*.0071+vec2(.0066,.0041)*seconds*(1.+gust),0.).r-.5;
 float flick2=textureLod(dabs,site.zx*.0187-site.y*.009-vec2(.0053,.0089)*seconds,0.).r-.5;
 lum=1.+force*(.065+.07*gust)*(flick+flick2)*mix(1.,.45,step(supple,.3))+.045*force*gust*h;
 vec2 across=vec2(-wind.y,wind.x);
 vec2 planar=wind*push+across*drift+(vec2(flick,flick2))*.03*force*supple*(.6+gust)*bend;
 return vec3(planar.x,-.28*abs(push)*h,planar.y);
}
float settle(){return smoothstep(0.,1.6,seconds-calm);}
void main(){
 vec4 src=texture(plate,tc);
 vec3 col=src.rgb;
 vec2 drift=pixel*min(1.77,111./SPAN)*min(1.56,.49+air.w*.244);
 if(src.a<.377){
   vec2 p=worldAt(tc,textureLod(sight,tc,0.).r).xz;
   float r=0.;
   if(RAIN>.002)r=rainfall(p);
   float sheet=1.-smoothstep(.24,.81,SNOW*WINTER);
   vec2 axis=vec2(-wind.y,wind.x);
   vec2 q=vec2(dot(p,wind),dot(p,axis));
   float rate=.176;
   vec3 v=textureLod(dabs,q*vec2(.053,.033)-vec2(rate*.047,0.)*seconds,.13).rgb-.5;
   vec2 f=q+v.gb*.073;
   vec2 h=textureLod(dabs,(mat2(.84,.543,-.543,.84)*f)*vec2(.127,.071)-seconds*vec2(.016,.003),.17).gb-.5;
   vec2 u=.73*v.gb+.83*h;
   vec2 slope=wind*u.x+axis*u.y;
   vec2 d=vec2(dot(slope,rightV.xz),dot(slope,normalize(eye.xz)));
   float reach=1.-smoothstep(82.,273.,SPAN);
   r*=(.916+.472*u.y)*focalMask();
   vec2 shift=drift*(d*vec2(1.14,2.31)*sheet*reach+vec2(0.,r*1.717));
   col=mix(col,textureLod(plate,tc+shift,0.).rgb,.807);
   float fleck=smoothstep(.326,.667,d.y+.231*v.g);
   float warm=SAT((col.r-col.b)*3.66);
   col*=1.+warm*sheet*reach*(.182*u.x+.262*u.y);
   col+=mix(vec3(.036,.049,.053),vec3(.149,.083,.029),warm)*fleck*sheet*reach;
   col+=vec3(.213,.288,.36)*r;
   if(src.a<.228&&SPAN<65.)fish(p,col);
   if(src.a>.237&&src.a<.32&&SPAN<126.){
      vec3 site=worldAt(tc,textureLod(sight,tc,0.).r);
      float stream=textureLod(dabs,vec2(dot(site.xz,vec2(.153,.261)),site.y*.078+seconds*.069),.4).g-.5;
      float ripple=sin(site.y*9.233+stream*5.+seconds*7.09)*.018+stream*.102;
      col+=vec3(.73,.856,.892)*ripple*reach*sheet*(1.-NIGHT*.366);
   }
 }else if(src.a<.524&&RAIN>.002&&SPAN<133.){
   vec2 p=worldAt(tc,textureLod(sight,tc,0.).r).xz;
   float puddle=clamp((.50-src.a)*9.462,0.,1.);
   float splash=rainfall(p)*(.033+.885*smoothstep(.061,.81,puddle))*focalMask();
   vec2 o=drift*vec2(.597,2.612)*splash;
   col=mix(col,textureLod(plate,tc+o,0.).rgb,.782);
   col+=mix(vec3(.348,.434,.539),col*1.041,.44)*splash;
 }else if(src.a>.535&&src.a<.626){
   // Mown lawn: no blades to move, only the sheen of a gust crossing it.
   vec2 site=worldAt(tc,textureLod(sight,tc,0.).r).xz;
   float force=windForce()*settle()*(1.-SNOW);
   float g=gustAt(site),back=gustAt(site+wind*11.);
   float comb=textureLod(dabs,vec2(dot(site,wind)*1.7-seconds*(1.9+.3*air.w),dot(site,vec2(-wind.y,wind.x))*.6)*.0109,0.).r-.5;
   col*=1.+force*(.05*g-.022*back+.03*comb*(.5+g));
 }else if(src.a>=.92&&src.a<.988){
   // Long grass and meadow: lie down under the gust, spring back after it.
   vec3 site=worldAt(tc,textureLod(sight,tc,0.).r);
   float force=windForce()*settle()*(1.-.6*SNOW);
   float g=gustAt(site.xz),back=gustAt(site.xz+wind*9.);
   float tall=smoothstep(.93,.985,src.a);
   float ripple=sin(dot(site.xz,wind)*1.27-seconds*(2.3+.35*air.w)+6.*textureLod(dabs,site.xz*.0071,0.).g);
   float lean=force*(.22+1.05*g-.42*back+.18*ripple);
   vec3 d=vec3(wind.x,-.3,wind.y)*lean*(.035+.05*tall);
   col=textureLod(plate,tc-toScreen(d),0.).rgb*(1.+lean*(.045+.05*tall)+.018*force*ripple);
 }else if(src.a>.62&&src.a<.919){
   // Trees, shrubs and flower beds.
   vec3 site=worldAt(tc,textureLod(sight,tc,0.).r);
   float force=windForce()*settle();
   float g=gustAt(site.xz);
   float lum;
   vec3 d=swayAt(site,force,g,lum);
   // Far away the moving crowns read as a slow, lighter swell over the grove.
   float far=smoothstep(110.,420.,SPAN);
   lum+=far*force*(.068*g-.014);
   vec4 moved=textureLod(plate,tc-toScreen(d),0.);
   col=moved.rgb*lum;
 }
 if(RAIN>.005&&SPAN<63.&&abs(focus.x+576.49)<68.&&abs(focus.z-142.06)<68.)eaveRain(col);
 result=vec4(passingWeather(col,tc),1.);
}
`

