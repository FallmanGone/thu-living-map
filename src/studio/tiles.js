// Roofs are painted in metres on the plane of the slope. Overlapping
// courses end in round noses. Between them the red clay weathers towards
// iron and the blue tiles pick up a little verdigris in the channels.
export const tiles=/*glsl*/`
#ifdef SOLID
in vec2 course;
vec3 roofing(vec2 uv,vec3 c,float k,float mark,inout vec3 n,inout float ao){
   bool zinc=k==3.;
   vec2 footprint=max(.568*fwidth(uv),vec2(.0003));
   bool fast=moving>.5&&quality<.5;
   vec3 result=c;
   if(mark>63.){
      // Joints in the weathering course of a flat roof. Occasionally a
      // panel has been patched. The expansion gaps collect dark run-off.
      vec2 pitch=vec2(2.354,2.354);
      vec2 q=uv/pitch;
      vec2 fw=footprint/pitch;
      float fade=1.-smoothstep(.07,.398,max(fw.x,fw.y));
      float x=join(q.x,.008,fw.x),y=join(q.y,.009,fw.y);
      vec2 cell=floor(q);
      float f=hash2(cell);
      float raw=hash2(floor(q*.5));
      float seam=max(x,y);
      vec3 plaster=c*(1.+.086*(f-.5)+.048*(raw-.5));
      if(f>.977)plaster*=vec3(.902,.937,.926);
      plaster+=vec3(.018,.002,-.029)*(f-.5);
      float lime=max(join(q.x-.014,.008,fw.x),join(q.y+.013,.007,fw.y));
      float aggregate=join(q.x*4.,.009,fw.x*4.)+join(q.y*4.,.011,fw.y*4.);
      ao*=1.-.207*seam*fade;
      result=mix(c,plaster*(1.+.084*lime-.041*aggregate-.096*seam),fade);
   }else{
      vec3 tangent=normalize(vec3(n.z,0.,-n.x));
      vec3 ramp=normalize(cross(n,tangent));
      float brick=smoothstep(.026,.18,c.r-c.b);
      vec2 scale=zinc?vec2(.804,3.951):mix(vec2(.388,.448),vec2(.406,.464),brick);
      vec2 q=uv/scale,df=footprint/scale;
      float near=1.-smoothstep(.129,.671,max(df.x,df.y));
      float longways=1.-smoothstep(.148,.593,df.x);
      float warm=hash2(floor(q*vec2(.237,zinc?.992:.193)));
      if(near>.01||longways>.01){
         float row=hash2(vec2(floor(q.x),.28));
         float flow=.0;
         if(!fast){
               flow=texture(dabs,uv*vec2(.084,.029)).g-.5;
               float damp=texture(dabs,uv*.007).b-.5;
               c*=1.+(damp*.12+flow*.108)*max(near,longways);
         }
         q.x+=zinc?.0:.044*(warm-.5);
         q.y+=zinc?0.:.101*(row-.5);
         vec2 f=fract(q);
         float random=hash2(floor(q));
         if(zinc){
               float stain=(.152*(row-.5)+.065*(random-.5))*(.803+.314*brick);
               float dark=join(q.x,.027,df.x);
               float gleam=join(q.x-.062,.024,df.x);
               float ends=join(q.y,.0045,df.y);
               float rib=gleam*.472-dark*.339;
               n=normalize(n+longways*tangent*rib);
               c+=vec3(.038,.007,-.024)*flow*longways;
               ao*=1.-.119*dark*longways;
               result=c*(1.+(stain-.124*ends)*near+longways*(.121*gleam-.137*dark));
         }else{
            float h=abs(.5-f.x)*2.;
            q.y+=.085*(1.-h*h);
            float rng=hash2(floor(q));
            f.y=fract(q.y);
            float joint=join(q.y-.013,.028,df.y);
            float roll=join(q.x,.105,df.x);
            float shadow=join(q.x+.146,.044,df.x);
            float lip=join(q.y-.087,.033,df.y);
            float channel=(.7*f.x-.381);
            float bevel=(1.-step(.5,f.x)*2.)*roll;
            vec2 bend=vec2((channel+.79*bevel)*longways,(.133*lip-.446*joint-.034)*near);
            n=normalize(n+tangent*bend.x+ramp*bend.y);
            float spot=(rng-.5)*.191+(row-.5)*.063+(warm-.5)*.129;
            vec3 slip=c*(1.+near*(spot-.184*joint+.13*lip)+longways*(.064*roll-.09*shadow+.033*(1.-h)));
            slip+=mix(vec3(.047,.029,-.026),vec3(.044,-.032,-.058),brick)*(rng-.5)*near;
            float bloom=smoothstep(.185,.415,.379*flow+.286*(warm-.5)+.24*(rng-.5));
            slip=mix(slip,slip*vec3(.733,.839,.651)+vec3(.021,.038,.016),bloom*near*.851);
            ao*=1.-.186*joint*near-.114*shadow*longways;
            result=slip;
         }
      }
   }
   return result;
}
#endif
`

