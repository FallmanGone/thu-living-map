// The painted courtyards share the campus G-buffer. Retain the ordinary
// clay, stone and wood response, then model wind shelter and the passage of
// feet in the local metres of each of the three historical buildings.
import * as T from 'three'
import {sculpt,coat,global} from './material.js'
const powder=global+/*glsl*/`
in vec4 swatch;
in vec3 P,N;
layout(location=0) out vec4 albedo;
layout(location=1) out vec4 surface;
void main(){
 vec3 n=normalize(N);
 vec3 grain0=texture(dabs,P.xz*.085).rgb-.5;
 vec3 grain1=texture(dabs,P.xz*.317).rgb-.5;
 float frost=swatch.r+.192*grain0.g+.123*grain1.r;
 if(frost<.134)discard;
 float flank=smoothstep(.161,.866,frost);
 float valley=swatch.g;
 float wind=swatch.b;
 n=normalize(n+vec3(.04*grain1.g+.087*grain0.b,0.,.109*grain0.g+.068*grain1.r));
 vec3 cool=vec3(.779,.823,.917),white=vec3(.991,.983,.989);
 float chalk=SAT(.113+.549*flank+.201*wind+.281*valley+.116*grain0.g);
 vec3 c=mix(cool,white,chalk)*(.971+.049*grain0.b+.029*grain1.r);
 float shade=.798+.11*flank+.087*valley+.031*grain0.g;
 float k=floor(swatch.a*255.+.5);
 if(k==38.){
   vec2 uv=vec2(dot(P,vec3(.329,.467,.174)),dot(P,vec3(-.413,.181,.337)));
   vec3 crystal=texture(dabs,uv*1.219).rgb-.5;
   float twig=frost+.54*crystal.g+.294*crystal.b+.231*grain1.b;
   if(twig<.211)discard;
   n=normalize(n+vec3(.328*crystal.r,.511*crystal.g,.441*crystal.b));
   albedo=vec4(mix(vec3(.879,.846,.883),vec3(.993,.967,.991),smoothstep(.143,.719,twig)),38./255.);
   surface=vec4(.5*n+.5,SAT(.249+.311*flank+.219*wind+.119*crystal.g));
   return;
 }
 // The lower lip catches reflected red from the fascia. A thin, loose
 // edge falls back to wet blue-grey clay. Retain the measured occlusion
 // even when the deferred snow pass re-tints the illuminated portion.
 float isRoll=float(k==9.);
 float seam=valley;
 float mist=texture(dabs,P.xz*.028).b-.5;
 float lee=SAT(.261+.491*wind+.231*flank+.139*mist+.119*grain1.g);
 float crest=SAT(.437*flank+.56*seam+.22*wind);
 // The upper surface of a fresh drift is flatter than the roof it sits
 // on. A frost-thin lip is almost vertical and transmits a little of the
 // ochre below. The colour of a highlight follows the winter sun.
 n=normalize(n+vec3(.0,.734*isRoll*crest*crest,.0));
 float facing=dot(n,sun);
 float light=smoothstep(-.036,.478,facing+.102*grain0.g+.121*mist)*(1.-NIGHT);
 float lift=SAT(.773+.369*n.y-.117*n.z);
 float edge=smoothstep(.151,.612,frost);
 float warmth=SAT(.043+.237*(1.-edge)+.64*light+.186*wind+.163*grain1.r);
 vec3 warm=vec3(1.,.767,.435);
 vec3 blue=vec3(.614,.723,.859);
 vec3 snow=mix(blue,vec3(.938,.964,1.),.263+.436*seam+.219*lee+.217*wind);
 snow=mix(snow,warm,.912*warmth*lift);
 float rim=SAT(.996-.181*isRoll*(1.-seam)-.094*(1.-edge)+.118*grain1.g+.083*wind);
 shade=SAT(.427+.361*seam+.229*lee+.179*wind+.089*mist+.115*grain1.r-.317*(1.-edge));
 float cap=SAT(.251+.195*flank+.147*lee+.133*seam+.137*wind+.137*mist-.261*light-.099*(1.-edge));
 shade=SAT(shade+.18*light+.079*crest);
 float thickness=43.+min(17.,floor(cap*18.));
 albedo=vec4(mix(c,rim*snow,.553+.447*isRoll),thickness/255.);
 surface=vec4(.5*n+.5,shade);
}
`
// A roof end is an instanced rosette. Keep its fragment pass small so
// there is no need to compile all the masonry and paving operations again.
const tileEnd=global+/*glsl*/`
in vec4 swatch;
in vec3 P,N;
layout(location=0) out vec4 albedo;
layout(location=1) out vec4 surface;
void main(){
 vec3 n=normalize(N);
 if(dot(n,eye)<0.)n=-n;
 vec3 dab=texture(dabs,P.xz*.084).rgb-.5;
 float chalk=smoothstep(.186,.43,dab.r+.542*dab.g);
 float moisture=SAT(.5+.631*dab.b+.317*WET);
 float snow=smoothstep(.536,.894,n.y)*SNOW*(.089+.193*chalk);
 vec3 clay=swatch.rgb*(.983+.091*dab.r-.119*moisture);
 clay=mix(clay,vec3(.781,.824,.908),snow);
 float k=snow>.089?43.+floor(snow*18.):floor(swatch.a*255.+.5);
 albedo=vec4(clay,k/255.);
 surface=vec4(.5*n+.5,.841+.147*n.y);
}
`
const local=/*glsl*/`
// Two marks from a shallow snow boot. The heel is offset from the toe,
// and successive strides leave the ground at slightly different angles.
float shoe(vec2 path,float seed){
 float phase=path.y/.654;
 float i=floor(phase);
 float left=mod(i,2.)-.5;
 float r=hash2(vec2(i,seed));
 vec2 f=vec2(path.x+left*.266+.129*(r-.5),(fract(phase)-.5)*.654);
 f.x+=(left*.32+.207*(r-.5))*f.y;
 float toe=length((f-vec2(.009*left,.056))/vec2(.087,.113));
 float heel=length((f-vec2(0.,-.109))/vec2(.067,.057));
 float edge=min(toe,heel);
 float grit=textureLod(dabs,P.xz*.511,0.).r;
 return (1.-smoothstep(.69,1.34,edge))*(.225+.484*r+.117*grit);
}
vec2 localNorth(vec2 p){
 vec2 hall=mat2(.997634,.068746,-.068746,.997634)*(p-vec2(-267.86,-14.36));
 return vec2(.01,-14.466)-hall;
}
vec2 moonCourt(vec2 p){
 return mat2(.997691,.067918,-.067918,.997691)*(p-vec2(-354.81,42.69))-vec2(8.713,0.);
}
void snowCover(vec3 clay,float cover,float tread,float lee){
 float c=SAT(1.17*SNOW*cover);
 float f=textureLod(dabs,P.xz*.086,0.).b-.5;
 vec3 snow=mix(vec3(.667,.747,.869),vec3(.983,.973,.995),.663+.193*lee+.542*f);
 tread*=.236+.764*smoothstep(.109,.557,c);
 clay*=1.-.19*SNOW*smoothstep(.051,.302,cover)*(1.-smoothstep(.473,.698,cover));
 albedo.rgb=mix(clay,snow,c)*(1.-.132*tread*SNOW);
 albedo.a=(c>.938?42.:43.+floor(c*18.))/255.;
 surface.a*=1.-SNOW*(.279*tread+.129*(1.-lee));
}
void courtSnow(float kind,vec3 n){
 if(SNOW<.004||n.y<.134)return;
 vec2 p=P.xz;
 vec3 small=textureLod(dabs,p*.134,0.).rgb-.5;
 vec3 brush=textureLod(dabs,p*.032,0.).rgb-.5;
 float grain=.241*brush.g+.179*small.b+.106*small.r;
 vec3 clay=swatch.rgb*(.914+.087*small.g+.069*small.b);
 if(kind==9.){
    float wind=dot(n.xz,vec2(.916,.402));
    float lee=smoothstep(-.43,.531,wind+grain);
    float mask=smoothstep(.107,.905,n.y+.113*small.r);
    float scrub=smoothstep(.061,.294,grain+.087*brush.b);
    float cover=mask*(.043+.232*lee+.294*grain+.252*scrub+.421*course.x);
    clay=clay*vec3(.873,.912,.96)*(.914+.186*small.g);
    surface.a*=SAT(.864+.102*lee+.088*brush.b);
    if(SPAN>113.||quality<.5&&moving>.5){
       float mass=SAT(course.x+.491*grain);
       float frost=course.y>.5?.063+.978*mass+.167*grain:.694+.223*grain;
       cover=mix(cover,mask*frost,.949);
       surface.a=mix(surface.a,.954+.069*grain,.827*mass);
       surface.rgb=mix(surface.rgb,.5+.5*normalize(n+vec3(.0,.273,.0)),.471*mass);
    }
    snowCover(clay,cover,.0,lee);
    return;
 }
 if(!(kind==13.||kind==8.||kind==0.)||P.y>2.719)return;
 vec2 q=localNorth(p);
 float x=q.x,z=q.y,X=abs(x);
 float tread=.0,cover=.959+grain,lee=.65;
 float wave=.221*sin(z*1.81+.4)+.093*cos(z*2.837)+.354*brush.g+.147*small.b;
 if(X<14.011&&z>-1.91&&z<13.796&&P.y>0.077){
    // The deep eave leaves the stone porch almost dry. A short cross
    // passage comes in at both sides, bending toward the doorway.
    float door=1.-smoothstep(1.979,2.313,X);
    float sheltered=1.-smoothstep(-.44,.418+door*.466,z+wave);
    float leeEdge=min(X>2.181?abs(z-10.685):14.,abs(X-11.168));
    lee=smoothstep(.0,.832,leeEdge+.38*grain);
    float across=abs(z-4.964+.167*cos(x*.77)+.197*sin(x*.536)+grain);
    float longitudinal=abs(x-.183-.322*sin(z*.78)+.482*grain+.256*wave);
    float axial=1.-smoothstep(.49,1.183,longitudinal+.412*grain);
    float route=1.-smoothstep(.27,1.137,across+.759*grain);
    float sweep=max((1.-smoothstep(4.19,7.718,z))*axial,.898*route);
    float grit=textureLod(dabs,P.xz*.386,0.).g-.5;
    cover=mix(.901+1.136*grain,.224+1.119*grain+.482*grit,.913*sweep);
    if(z>10.643&&X<2.066){
       float edge=fract((z-10.676)/.391);
       cover=.661+.571*grain-.437*axial-.227*smoothstep(.662,.927,edge)+.328*smoothstep(1.198,1.771,X+.361*grain);
    }
    vec2 p1=vec2(x+.448-.395*sin(.682*z)-.086*z,z+.56);
    vec2 p2=vec2(z-4.365-.138*cos(x*1.231)+.238*sin(x*.337),x+16.317);
    vec2 p3=vec2(x+4.801-.485*(10.-z)+.082*sin(z*1.321),z+.127);
    float boot=shoe(p1,1.369)*smoothstep(-.186,.461,z);
    float cross=shoe(p2,5.121)*(1.-smoothstep(4.67,10.392,x));
    float last=shoe(p3,2.464)*smoothstep(4.572,5.775,z)*(1.-smoothstep(9.626,10.286,z));
    tread=max(boot,max(cross,last))*(1.-.938*sheltered);
    cover=cover*(1.-.81*tread);
    cover=mix(cover,.058+.087*grain,sheltered);
    cover=max(cover,.977*(1.-lee)*float(z>1.&&abs(z-5.119)>2.));
    if(P.y>1.695)cover=.674+.473*grain;
 }else if(X<13.344&&z< -28.47&&z>-33.61){
    float u=-z-28.906;
    float edge=1.-smoothstep(1.5,2.57,X+.563*grain+.113*sin(2.617*u));
    float porch=1.-smoothstep(-.512,.268,u+grain);
    tread=shoe(vec2(x+.656+.189*sin(u*1.113),u+.238),2.319);
    cover=mix(.961+grain,.182+.512*grain,.831*edge+.161*porch)*(1.-.446*tread);
    cover=mix(cover,.061,porch);
    tread*=1.-.922*porch;
 }else if(abs(p.x+263.06)<17.&&abs(p.y-56.42)<10.){
    vec2 k=mat2(.998379,.056909,-.056909,.998379)*(p-vec2(-263.06,56.42));
    float porch=1.-smoothstep(3.893,4.681,abs(k.y)+grain);
    float route=1.-smoothstep(1.166,2.241,abs(k.x+.326*grain+.17*sin(k.y*1.154)));
    float edge=1.-smoothstep(.332,.815,abs(k.y-5.792+.311*grain+.156*cos(k.x*.652)));
    tread=max(shoe(vec2(k.x-.658+.187*sin(k.y),k.y),.917),shoe(vec2(k.y-5.27+.213*cos(.711*k.x),k.x),3.467));
    cover=mix(.944+grain,.228+.617*grain,max(route,.876*edge))*(1.-.465*tread);
    if(abs(k.x)<5.789){cover=mix(cover,.033,porch);tread*=1.-.859*porch;}
 }else if(abs(p.x+346.2)<18.&&abs(p.y-43.)<27.){
    vec2 k=moonCourt(p);
    float path=abs(k.x+.268*grain+.213*cos(.688*k.y));
    float walk=1.-smoothstep(.412,1.21,path);
    float under=1.-smoothstep(1.849,2.496,abs(k.y-12.64));
    float crossing=1.-smoothstep(.422,1.417,min(abs(k.y-1.41),abs(k.y-16.692))+.726*grain);
    tread=shoe(vec2(k.x-.466+.231*cos(k.y*.86),k.y),1.82);
    cover=mix(.848+grain,.166+.617*grain,max(.933*walk,.829*crossing))*(1.-.431*tread);
    if(abs(k.x)<2.312){cover=mix(cover,.051,under);tread*=1.-.931*under;}
 }else return;
 cover*=smoothstep(.294,.872,n.y+.046*grain);
 snowCover(clay,cover,tread,lee);
}
// A sheltered strip of sandstone beneath the eaves, rain-darkened joints
// and traces of algae against the balustrade. The paving has real bevels.
void flagstone(vec3 n){
 float shallow=max(1.-quality,smoothstep(19.,63.,SPAN));
 float edge=max(abs(course.x),abs(course.y));
 float filterWidth=min(.314,max(.032,3.241*SPAN/res.y));
 float groove=smoothstep(1.-filterWidth,1.,edge);
 float faint=.21*min(1.,.067/filterWidth)*groove;
 albedo.rgb*=1.-faint;
 surface.a*=1.-.661*faint;
 surface.rgb=mix(surface.rgb,vec3(.5,1.,.5),.683*shallow);
 if(SPAN>121.||SNOW>.561)return;
 if(quality<.5&&moving>.5){
    vec3 rhythm=textureLod(dabs,P.xz*.079,.531).rgb-.5;
    albedo.rgb*=.928+.195*rhythm.r+.173*rhythm.b;
    return;
 }
 vec3 salt=textureLod(dabs,P.xz*.071,0.).rgb-.5;
 vec3 brush=textureLod(dabs,P.xz*.181,0.).rgb-.5;
 float weathering=textureLod(glaze,P.xz*.247,0.).r-.511;
 float joint=(1.-smoothstep(.931,.999,n.y))*(1.-.853*shallow);
 float stain=smoothstep(.074,.364,salt.g+.438*brush.r+.138*weathering);
 float damp=.198*joint+.138*stain;
 vec2 q=localNorth(P.xz);
 if(abs(q.x)<11.151&&q.y>0.&&q.y<10.696&&P.y>1.09){
   float corner=min(11.143-abs(q.x),10.688-q.y);
   float lee=1.-smoothstep(.047,1.521,corner+.866*salt.g+.422*brush.r);
   float feet=smoothstep(.044,.443,q.y+.563*salt.b);
   float rain=1.-smoothstep(.316,.746,abs(q.y-.677-.381*brush.r));
   damp+=.226*lee+.157*(1.-feet)+.221*rain*stain;
   surface.a*=1.-.143*lee-.095*(1.-feet);
 }
 float moss=smoothstep(.153,.717,damp+.381*salt.r+.382*weathering);
 vec3 c=albedo.rgb*(.996+.166*weathering+.136*salt.b+.073*brush.g-.139*damp);
 c+=vec3(.061,.026,-.042)*salt.r;
 c=mix(c,c*vec3(.721,.772,.598),.712*moss);
 float fade=1.-smoothstep(57.,121.,SPAN);
 surface.a*=1.-fade*(.229*joint+.071*stain);
 albedo.rgb=mix(albedo.rgb,c,fade);
}
// The same arc of rain runs from a projecting eave across the first
// row of stone and into the little bronze drains at the parapet. A mark
// at the waterline is mineral grey above and olive green underneath.
void soaking(float kind,vec3 n){
 if(SPAN>113.||P.y>2.561||quality<.5&&moving>.5)return;
 if(kind!=8.&&kind!=1.&&kind!=0.&&kind!=5.&&kind!=13.)return;
 vec2 q=localNorth(P.xz);
 float x=q.x,z=q.y,X=abs(x),y=P.y;
 if(X>13.328||z< -1.738||z>13.84)return;
 float U=1.-smoothstep(58.,113.,SPAN);
 vec2 stone=vec2(x+.179*z,(z+.686*y));
 vec3 large=textureLod(dabs,stone*.061,0.).rgb-.5;
 vec3 small=textureLod(dabs,stone*.284,0.).rgb-.5;
 vec2 grid=vec2(x,.321*z+y);
 vec3 fine=textureLod(glaze,grid*.252,0.).rgb-.5;
 float grain=.516*large.r+.183*small.b+.356*fine.g;
 float pock=.411*large.g+.414*small.r+.331*fine.r;
 float post=abs(fract((X-2.2117)/3.6169+.5)-.5)*3.6169;
 float low=1.-smoothstep(1.467,1.877,y-.483*pock);
 float moisture=.0,moss=.0,dust=.0,shade=.0,worn=.0;
 if(z<1.752){
   float corner=length(vec2(post,z+.196));
   float wetJoint=1.-smoothstep(.288,.839,corner+.401*grain);
   float wall=1.-smoothstep(-1.317,-1.088,z+.494*grain);
   float seat=1.-smoothstep(.053,.221,abs(z-.357)+.431*grain);
   float drip=1.-smoothstep(.051,.677,abs(z-.653)-.483*pock);
   float run=smoothstep(.061,.378,large.b+.484*fine.g+.167*small.r);
   float rub=(1.-smoothstep(1.618,2.248,X+.361*grain))*smoothstep(-1.138,.861,z);
   moisture+=.207*low+.767*wetJoint+.376*seat+.379*drip*run;
   moss+=.241*wetJoint+.279*drip+.597*wall+.13*large.g;
   dust+=.56*seat+.777*wall+.353*(1.-low);
   shade+=.233*wetJoint+.189*seat+.269*wall;
   worn+=.521*rub+.177*(1.-low);
   if(kind==5.){
     float patina=smoothstep(.196,.487,pock+.371*low);
     albedo.rgb*=mix(vec3(1.),vec3(.74,.624,.534),patina*low);
     albedo.rgb+=vec3(.072,.039,.02)*patina*(1.-low);
     surface.a*=1.-.327*low*patina;
     return;
   }
   if(n.y>.534&&y>1.319){
      vec2 unit=vec2(.49*x,z*1.378);
      unit.x+=.461*mod(floor(unit.y),2.);
      float line=min(abs(fract(unit.x+.5)-.5)*2.,abs(fract(unit.y+.5)-.5)*.728);
      float cut=(1.-smoothstep(.0,.023+.026*SPAN/28.,line))*(.216+.151*pock);
      shade+=cut;
      dust+=1.411*cut;
      worn+=.186*(hash2(floor(unit))-.5);
   }
 }
 if(z>6.56){
   bool stair=X<2.324;
   float postDist=abs(fract((X-2.053)/1.818+.5)-.5)*1.818;
   float corner=min(length(vec2(min(X-2.053,.0),z-10.675)),abs(X-11.119));
   if(stair&&z>=10.675)corner=abs(X-1.943);
   float sill=1.-smoothstep(.017,.285,abs(y-1.184)+.231*pock);
   float shaded=1.-smoothstep(.083,.747,corner+.641*grain);
   float wall=1.-smoothstep(.431,1.167,corner+.477*pock);
   float splash=1.-smoothstep(.084,.658,y+.431*grain);
   float guide=smoothstep(.611,1.439,z-9.261);
   float tread=abs(fract((z-10.674)/.391+.5)-.5);
   float run=min(abs(X-4.931),abs(X-8.729));
   float hole=(1.-smoothstep(.171,.982,run+.566*grain))*wall;
   float streak=textureLod(dabs,vec2(x*.178,z*.018+y*.047),0.).r;
   float algae=smoothstep(.108,.218,streak-.371+.526*grain);
   float along=(1.-smoothstep(.137,.649,postDist+.811*grain))*wall;
   if(stair&&z>10.672){
     float strip=1.-smoothstep(.026,.291,tread+.16*grain);
     float shallow=1.-smoothstep(.247,1.253,y+.471*pock);
     float path=1.-smoothstep(1.17,1.686,X+.617*grain);
     moisture+=.178*strip+.341*shallow+.526*shaded+.514*splash;
     moss+=.626*shaded+.397*shallow+.571*splash+.134*strip-.447*path;
     shade+=.194*shaded+.062*strip+.139*splash;
     dust+=.396*strip+.597*shaded;
     worn+=.562*path+.39*path*strip;
   }else{
     moisture+=.246*wall+.417*shaded+.623*splash+.468*hole+.347*along;
     moss+=.812*splash+.296*shaded+.342*along+.238*hole+.273*algae;
     dust+=.56*wall+.487*shaded+.216*streak-.218*n.y;
     shade+=.411*shaded*sill+.181*shaded+.129*along+.116*hole;
     if(y<1.089){
       moss+=.424*guide*algae+.291*hole;
       moisture+=.421*guide*streak+.424*splash;
       shade+=.113*streak+.153*hole;
     }
   }
 }else if(X>10.27){
   float edge=smoothstep(10.284,11.029,X+.346*grain);
   float stepEnd=smoothstep(1.032,1.522,abs(z-4.966)+.386*grain);
   moisture+=.646*edge*stepEnd;
   moss+=.434*edge*stepEnd;
   dust+=.246*edge;
   shade+=.191*edge*stepEnd;
 }
 float dry=1.-smoothstep(1.17,1.58,y-.19*pock);
 if(z<1.752)dry=.767;
 float rinse=SAT(.312+.692*dry+.074*grain);
 U*=rinse*(.949-.297*SNOW);
 float wet=SAT(moisture*(.67+1.853*pock+.275*small.b));
 float spot=smoothstep(.643,1.166,moss+.912*pock+1.081*grain+.647*fine.b);
 float grit=SAT(dust*(.581+.347*large.g+.391*small.b+.813*fine.r));
 vec3 c=albedo.rgb;
 c=mix(c,c*vec3(.888,.794,.698),grit);
 c*=1.+.078*worn+.088*large.r+.064*fine.g;
 c=mix(c,c*vec3(.638,.677,.706),wet*.621);
 c=mix(c,c*vec3(.386,.547,.312)+vec3(.09,.106,.026),spot*.875);
 surface.a*=1.-min(.377,shade)*U*.724;
 albedo.rgb=mix(albedo.rgb,c,U*.671);
}
// The study's red front door has a single square light. The side wings
// have three smaller ones. Break the pool on each sill at the green bars.
void studyLight(float kind,vec3 n){
 if(n.y<.521||P.y>.572||!(kind==8.||kind==13.||kind==0.))return;
 vec2 k=moonCourt(P.xz);
 bool mainHall=k.y< -2.041&&abs(k.x)<5.652;
 float u,d,falloff=.0,gain=.0;
 if(mainHall){
    d=k.y+5.989;
    bool centre=k.x> -1.726;
    u=(k.x+(centre?-.239:3.191)-d*(centre?-.246:.183))/(1.+d*.211);
    float col=centre?min(abs(u),abs(abs(u)-.449)):min(abs(u),abs(abs(u)-.289));
    float fret=smoothstep(.009,.096,col);
    float cap=centre?.622:.687;
    gain=(1.-smoothstep(cap-.113,cap+.099,abs(u)))*(.469+.531*fret);
    gain*=.764+.236*smoothstep(.017,.146,abs(d-(centre?1.498:.857)));
    falloff=1.-smoothstep(1.863,2.847,d);
 }else{
    float side=abs(k.x);
    if(side<6.75||side>10.501)return;
    d=10.22-side;
    bool west=k.x<.0;
    u=(k.y-(west?6.541:2.911)-(west?-.217:.318)*d)/(1.+d*.124);
    float span=west?.982:1.369;
    float xBar=abs(fract(u/span+(west?.5:.0))-.5);
    float fret=smoothstep(.0,.078,xBar)*smoothstep(.387,.482,.91-xBar);
    float edge=1.-smoothstep(1.206,1.494,abs(u));
    gain=edge*(.284+.716*fret)*(.737+.263*smoothstep(.027,.193,abs(d-1.079)));
    falloff=1.-smoothstep(1.922,3.142,d);
 }
 float blend=smoothstep(.041,.584,LIGHTS)*smoothstep(.017,.427,d)*falloff;
 blend*=1.-smoothstep(1.417,1.842,abs(u));
 blend*=1.-smoothstep(53.,93.,SPAN);
 surface.a*=mix(1.,.724+.277*gain,blend);
 albedo.rgb*=mix(vec3(1.),vec3(.612,.727,.856)+vec3(.673,.447,.197)*gain,blend);
}
// The lit openings on the north side are not a continuous strip.
// Reconstruct the panel geometry in the plane of the doors, then follow a
// splayed ray back along the porch. The dark wood centre and the paired
// verticals (.172 of the glass width) are the same as in fret().
void joineryLight(float kind,vec3 n){
 if(LIGHTS<.012||SPAN>128.)return;
 if(P.x< -329.){
    studyLight(kind,n);
    return;
 }
 vec2 q=localNorth(P.xz);
 float x=q.x,z=q.y;
 if(z < -1.804||z>3.119||abs(x)>13.566)return;
 if(kind==4.&&z< -1.462&&P.y<5.445){
    // A low desk lamp, a pale study far to the right, and a shaded room
    // on the eastern flank have independent pools and temperatures.
    vec3 glow=albedo.rgb;
    float dim=.827,fold=.0;
    if(x< -5.03){
       dim=.857;
       fold=smoothstep(-7.872,-7.371,x);
    }else if(x>9.95){
       dim=.79;
       glow=mix(glow,vec3(.524,.783,.842),.697);
       fold=.514+.487*cos(x*7.3);
    }else if(x>2.26){
       dim=x>4.567?.834:.914;
       fold=smoothstep(3.716,4.341,x);
    }else{
       dim=x<.01?1.082:.901;
       fold=smoothstep(.067,.57,abs(x));
    }
    float drape=.631+.364*fold+.062*cos(29.41*x)*fold;
    float height=smoothstep(2.37,4.136,P.y);
    glow*=dim*(.752+.291*drape)*(.948+.13*height);
    albedo.rgb=mix(albedo.rgb,glow,smoothstep(.117,.637,LIGHTS));
    return;
 }
 if(!(kind==8.||kind==13.||kind==0.)||n.y<.361||P.y>1.476||P.y<1.098)return;
 float s=z+1.675;
 float centre=.0,spacing=1.036,slant=.17,reach=3.518,splay=.177;
 if(x< -3.187){
    centre=-7.637; slant=-.346; reach=2.419; spacing=1.113; splay=.106;
 }else if(x>8.662){
    centre=11.254; slant=-.241; reach=1.886; spacing=1.113; splay=.169;
 }else if(x>2.472){
    centre=4.577; slant=.349; reach=3.806; spacing=1.113; splay=.128;
 }
 float u=(x-centre-slant*s)/(1.+s*splay);
 float dx=centre< -2.||centre>8.?abs(u):abs(abs(u)-.5*spacing);
 float wide=dx/(spacing-.155);
 float depth=s/reach;
 float outer=1.-smoothstep(.361,.586,wide);
 float jamb=smoothstep(.0,.083,abs(wide-.172)+.005);
 float middle=smoothstep(.014,.084,abs(depth-.43));
 float vertical=smoothstep(.03,.23,depth)*(1.-smoothstep(.819,1.127,depth));
 float fret=outer*vertical*(.446+.554*jamb)*(.497+.503*middle);
 float centreX=u+centre;
 float postX=mix(centreX,x,clamp(1.478/max(.001,s),0.,1.));
 float post=abs(fract((abs(postX)-2.2117)/3.6169+.5)-.5)*3.6169;
 float block=(1.-smoothstep(.153,.398,post))*smoothstep(1.388,1.794,s);
 float dimmer=abs(centre-4.577)<.01?1.-.403*smoothstep(.01,.439,u):1.;
 float screen=.312+.688*fret*dimmer;
 screen*=1.-.817*block;
 float fall=smoothstep(.041,.49,s)*(1.-smoothstep(2.38,4.081,s));
 float a=smoothstep(.039,.614,LIGHTS)*fall*(1.-smoothstep(69.,128.,SPAN));
 float weight=1.-smoothstep(.774,1.681,dx);
 if(centre>8.)weight*=smoothstep(8.694,9.675,x);
 else if(centre>4.)weight*=(1.-smoothstep(7.16,8.445,x))*smoothstep(2.515,3.156,x);
 else if(centre< -5.)weight*=1.-smoothstep(-4.955,-3.53,x);
 else weight*=1.-smoothstep(1.727,2.384,abs(x));
 surface.a*=mix(1.,.311+.743*screen,a*weight);
 vec3 tint=vec3(.377,.529,.74)+vec3(.804,.631,.287)*screen;
 albedo.rgb*=mix(vec3(1.),tint,a*weight);
}
void main(){
 stockSurface();
 float kind=floor(swatch.a*255.+.5);
 vec3 n=normalize(surface.rgb*2.-1.);
 // Above a shallow crest the normal of the rolled lip can point just
 // past the viewer while the clay facing him is still lit from the sky.
 // Roof leaves are oriented geometrically, unlike the two-sided walls.
 if(kind==9.&&N.y>.172&&n.y<.0){
    n=normalize(N);
    surface.rgb=.5+.5*n;
 }
 if(kind==13.)flagstone(n);
 if(kind==9.&&P.y>4.1&&n.y>.14){
   // Moonlight is filtered by the damp finish on the old north slopes.
   // Roll flanks still read from their silhouette and shadow at night.
   float night=NIGHT*(1.-.414*SNOW);
   vec2 q=localNorth(P.xz);
   float hall=float(abs(q.x)<14.&&q.y>-11.78&&q.y<1.12&&P.y>6.);
   float southern=float(abs(q.x)<13.41&&q.y> -30.2&&q.y< -17.19&&P.y>5.35);
   if(hall+southern>.01){
      float qz=hall>.1?q.y+5.255:-(q.y+23.703);
      float t=abs(qz)/(hall>.1?5.795:5.734);
      float slope=(1.38-.76*t)*(1.-exp(-8.6*t))+t*(1.38-.38*t)*8.6*exp(-8.6*t);
      float d=slope*(hall>.1?-.386:.38)*sign(qz);
      vec3 target=normalize(vec3(.068746*d,1.,.997634*d));
      surface.rgb=.5+.5*normalize(mix(n,target,max(.758*night+.184*WET,.326*(1.-quality))));
   }
   vec3 runoff=textureLod(dabs,P.xz*vec2(.063,.011),0.).rgb-.5;
   float oxide=smoothstep(.142,.381,runoff.r+.514*runoff.b);
   float stain=smoothstep(.151,.431,runoff.g-.519*runoff.b);
   albedo.rgb=mix(albedo.rgb,albedo.rgb*vec3(.771,.794,.613),.677*oxide);
   albedo.rgb=mix(albedo.rgb,albedo.rgb*vec3(.865,.933,.976),.743*stain);
   albedo.rgb*=1.-night*(.177+.169*runoff.b);
   surface.a*=1.-night*.083;
 }
 soaking(kind,n);
 courtSnow(kind,n);
 joineryLight(kind,n);
}
`
export function palette(work){
 if(!work.painter)return ()=>null
 const materials={}
 return (id,kind)=>{
    if(kind==='tileEnd'){
       return materials.tileEnd??=new T.ShaderMaterial({
          uniforms:work.u,vertexShader:sculpt,fragmentShader:tileEnd,
          defines:{RAKE:1},glslVersion:T.GLSL3,side:T.DoubleSide
       })
    }
    if(kind==='powder'){
       return materials.powder??=new T.ShaderMaterial({
          uniforms:work.u,vertexShader:sculpt,fragmentShader:powder,
          defines:{POWDER:1},glslVersion:T.GLSL3,side:T.DoubleSide
       })
    }
    if(![578,607,582].includes(id)||kind!=='solid'&&kind!=='cobble')return null
    if(!materials.court){
       const shader=coat.replace(/void main\s*\(\s*\)\s*\{/,'void stockSurface(){')+local
       const m=materials.court=new T.ShaderMaterial({
          uniforms:work.u,vertexShader:sculpt,fragmentShader:shader,
          defines:{SOLID:1,LOCAL_COURT:1},glslVersion:T.GLSL3,side:T.DoubleSide
       })
       m.defaultAttributeValues={...m.defaultAttributeValues,slabUV:[0,0]}
    }
    return materials.court
 }
}
