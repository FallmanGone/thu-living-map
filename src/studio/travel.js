// Motion-only pigment pass. Keep all paint IDs, relief, window occupancy,
// texture coordinates and lighting. While dragging, subpixel joints share
// a wash so that they do not shimmer as the projection moves.
import {global} from './material.js'
export const brush=global+/*glsl*/`
layout(location=0) out vec4 albedo;
layout(location=1) out vec4 surface;
in vec4 swatch;
in vec2 course;
in vec3 P,N;
float line(float x,float a,float w){
   return (1.-smoothstep(w-a,w+a,abs(fract(x+.5)-.5)))*(1.-smoothstep(.13,.38,a));
}
void main(){
  vec3 n=normalize(N);
  if(dot(n,eye)<0.)n=-n;
  vec3 c=swatch.rgb;
  float code=floor(swatch.a*255.+.5),k=mod(code,32.);
  float light=1.;
  float footprint=SPAN/res.y;
  float rise=SAT(n.y);
  float floorLine=1.-smoothstep(.02,1.42,P.y);
  if(k==4.||k==7.){
     float high=SAT(.349+.035*P.y);
     c=mix(c,mix(vec3(.139,.201,.233),vec3(.419,.554,.615),high),.54);
     if(k==4.&&LIGHTS>.0){
       float seed=paneKey(swatch.rgb);
       float occupant=lampsOn(expectedLight(P.xz),seed);
       k=glassCode(occupant);
       c=mix(c,lampColour(seed)*.931,smoothstep(.002,.548,LIGHTS)*occupant);
     }
  }else{
     if((k==1.||k==2.||code>=32.)&&footprint<.69){
        bool flatPlane=code>=64.;
        vec2 uv=code>=32.?course:k==1.?vec2(dot(P.xz,vec2(n.z,-n.x)),P.y):P.xz;
        vec2 size=flatPlane?vec2(2.354):k==1.?vec2(.523,.219):k==3.?vec2(.804,3.951):vec2(.399,.449);
        vec2 q=uv/size;
        if(k==1.)q.x+=.5*mod(floor(q.y),2.);
        vec2 df=vec2(footprint*.683)/size;
        float v=line(q.y,df.y,flatPlane?.009:.032);
        float u=line(q.x,df.x,flatPlane?.008:k==1.?.013:.091);
        float t=hash2(floor(q))-.5;
        float f=1.-smoothstep(.071,.517,max(df.x,df.y));
        light-=max(u,v)*(k==1.?.083:.183);
        c*=1.+t*f*(flatPlane?.086:k==1.?.131:.191);
        if(k==1.)c+=vec3(.092,.051,.034)*max(u,v);
        else if(!flatPlane)n=normalize(n+vec3(n.z,0.,-n.x)*(fract(q.x)-.5)*.641*f);
     }
     if(SNOW>.001&&k!=6.&&k!=19.){
        bool clay=k==9.||k==2.;
        float mask=clay?smoothstep(.052,.573,n.y):smoothstep(.238,.859,n.y);
        if(clay)n=normalize(mix(n,vec3(0.,1.,0.),.316*SNOW*mask));
        if((k==13.||k==15.||k==8.)&&P.y<2.93){
          vec2 p=mat2(.998578,.053315,-.053315,.998578)*(P.xz-vec2(-147.47,-92.99));
          vec2 d=textureLod(dabs,P.xz*.0069,0.).gb-.5;
          float stripe=1.-smoothstep(2.58,4.746,min(abs(p.x)+max(0.,abs(p.y-34.)-11.),abs(p.y-46.03))+d.y);
          mask*=mix(.767+.341*d.x,.204+.136*d.y,stripe);
        }
        float extent=SAT(SNOW*1.338*mask);
        c=mix(c,vec3(.938,.938,.959),extent);
        light=mix(light,.993,extent);
        if(coveredBySnow(extent,P))k=42.;
     }
     if(k!=6.&&k!=19.)c*=1.-WET*mix(.048,.17,smoothstep(.05,.92,n.y));
  }
  c*=1.-.097*floorLine;
  albedo=vec4(c,k/255.);
  surface=vec4(n*.5+.5,SAT(light));
}
`
// Coarsen at the speed of a moving eye. A still view always selects the
// original geometry, including on the integrated adapter.
export function movingRange(p,span,attrs){
 const {type:t,detail:l}=p
 if(t==='sign'&&span>134||t==='litter'&&span>42)return false
 if(t==='sprout'){
    if(span>292)return false
    if(span>122&&l>0)return false
    if(span>52&&(l===75||l===84)&&!attrs.shrub)return false
    if(span>29&&p.mesh.geometry.name==='vine')return false
 }
 if(t==='cobble'&&span>201)return false
 if(t==='solid'&&l>0&&!attrs.crop){
    if(l===true&&span>81)return false
    if(l>=105&&l<=180&&span>l*.42)return false
    if(l>=200&&span>l*.67)return false
 }
 return true
}
