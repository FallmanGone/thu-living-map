// Joinery in the local space of one bay. Dimensions are metres. The same
// apartment key drives the room pigment, the lights on the paving and the
// small light volumes falling across the wall. Stay stable during rotation.
export function tenant(wall,bay,story){
 let k=(Math.floor(wall*8192)*4096+story*64+bay)>>>0
 k=Math.imul(k^(k>>>16),0x7feb352d)
 k=Math.imul(k^(k>>>15),0x846ca68b)
 return (k^(k>>>16))>>>0
}
// Fade the same room in its own pane, in the light below the window and
// on the neighbouring wall. The seed stays fixed for the life of the room.
export const roomSchedule=/*glsl*/`
float roomLevel(float seed,float occupation){
   if(seed>.645)return 0.;
   return lampsOn(occupation,seed);
}
`
export const envelope=/*glsl*/`
#ifdef FACADE
${roomSchedule}
vec4 household(){
   uvec2 bay=uvec2(uvPane.xy);
   uint k=uint(wallId*8192.)*4096u+bay.y*64u+bay.x;
   k=(k^(k>>16u))*0x7feb352du;
   k=(k^(k>>15u))*0x846ca68bu;
   k=k^(k>>16u);
   return vec4(uvec4(k,k>>8u,k>>16u,k>>24u)&255u)/255.;
}
float lineMask(float d,float w,float pixel){
   return (1.-smoothstep(max(.0,w-pixel),w+pixel,abs(d)))*min(1.,w/pixel);
}
vec2 archSize(vec2 q,vec2 halfPane,float style){
   if(style==5.){
      float radius=min(halfPane.x,halfPane.y*.793);
      float v=max(.0,q.y-halfPane.y+radius)/max(.023,radius);
      halfPane.x*=sqrt(max(0.,1.-v*v));
   }
   return halfPane;
}
void fenestration(vec3 p,vec3 axis,vec2 wall,float style,float pigment,float hue,
                  inout vec3 c,inout vec3 n,inout float k,inout float ao){
   // A true orthographic ray through the masonry can see the inner jamb
   // and the bottom of a return. The front lip hides the opposite frame.
   vec2 room=max(vec2(.21),uvPane.zw),u=(fract(uvPane.xy)-.5)*room;
   vec2 fw=max(vec2(.00039),fwidth(uvPane.xy)*room*.51);
   float pixel=max(fw.x,fw.y),detailed=1.-smoothstep(.14,.563,pixel);
   bool swift=moving>.5&&quality<.5;
   vec4 person=household();
   float occupied=roomLevel(person.x,expectedLight(p.xz));
   float lamplight=occupied*smoothstep(.014,.731,LIGHTS);
   vec3 lamp=lampColour(person.y);
   if(person.y>.923)lamp=vec3(.781,.913,1.);
   lamp*=.762+.312*person.z;
   bool loggia=style==3.,grid=style==1.,strip=style==2.,curtain=style==4.,slit=style==6.;
   vec2 opening=.5*vec2(glassTint.a,trim.a)*room;
   if(curtain)opening=room*vec2(.499,.48);
   if(strip)opening.x=min(.499*room.x,opening.x+.012);
   vec2 h=archSize(u,opening,style);
   vec2 t=vec2(.07,.082);
   if(k==1.) {
      c=stonePattern(wall,c,k,ao,n,axis);
      c*=.981+.095*hue+.044*pigment;
      t=vec2(.057,.071);
   }else if(!swift){
      float patina=texture(dabs,wall*vec2(.054,.012)).g-.5;
      float spot=texture(glaze,wall*.239).r-.5;
      float joint=join(wall.y/.654,.014,fw.y*1.529);
      float seam=join(wall.x/1.336,.0081,fw.x*.749);
      float mortar=max(joint,seam)*smoothstep(.46,.79,c.r);
      c*=1.+.111*patina+.073*spot+.053*hue+.067*pigment-.097*mortar;
   }
   vec3 enamel=trim.rgb;
   if(loggia||curtain||strip)enamel*=vec3(.939,.964,.993);
   float outer=boxMask(u,h+t,fw);
   float cut=boxMask(u,h,fw);
   float fade=1.-smoothstep(.36,1.304,pixel);
   float outward=dot(normalize(N),eye);
   vec3 tangent=normalize(vec3(N.z,0.,-N.x));
   vec2 dir=vec2(dot(eye,tangent),eye.y)/max(.175,abs(outward));
   // Tile returns on large balconies are deeper than muntins on a school.
   float reveal=curtain?.032:strip?.064:loggia?.229:k==1.?.164:.126;
   vec2 v=u-dir*reveal*detailed;
   vec2 back=archSize(v,opening,style);
   float sandstone=(float(k==1.)*.077+.174)*(1.-float(curtain));
   float drip=boxMask(u+vec2(.0,opening.y+.13),vec2(opening.x+.102,.129),fw);
   float sill=boxMask(u+vec2(.0,opening.y+.066),vec2(opening.x+.106,.064),fw);
   float apron=smoothstep(.0,.42,-u.y-opening.y)*(1.-smoothstep(.33,.74,-u.y-opening.y));
   float streak=(1.-smoothstep(.052,.264,abs(abs(u.x)-opening.x)))*apron;
   
   float cornice=1.-smoothstep(.0,.286,room.y*.5-u.y);
   c*=1.-(.058*cornice+.068*streak+.204*(drip-sill))*detailed-.137*(1.-smoothstep(.036,1.18,p.y));
   vec3 edging=mix(c,enamel,curtain?.87:k==1.&&style!=5.?.17:.61);
   vec3 stone=mix(enamel,c,sandstone);
   float returnLight=smoothstep(.0,.196,u.y+opening.y);
   if(curtain||strip)drip=sill=0.;
   c=mix(c,edging,outer*fade);
   c=mix(c,stone,sill*fade);
   if(SNOW>.01)c=mix(c,vec3(.893,.925,.997),sill*SNOW*fade);
   float facing=SAT((u.y+opening.y)/max(.13,opening.y));
   float panel=boxMask(v,back,fw)*cut;
   float inside=boxMask(v,back-vec2(.065,.074),fw)*panel;
   vec3 timber=mix(enamel,c,.394)*(.613+.62*(1.-returnLight));
   if(curtain)timber=enamel*.517;
   float lintel=(.131+.327*facing)*(1.-smoothstep(.1,1.245,pixel));
   c=mix(c,timber,cut*fade);
   if(!swift&&cut-panel>.032){
      vec2 bw=max(abs(dir)*reveal,vec2(.018));
      float revealSill=smoothstep(.44,1.09,(opening.y+v.y+bw.y)/bw.y);
      float sillPlane=SAT((cut-panel)*step(v.y,-opening.y)*revealSill);
      n=normalize(n+vec3(.0,1.1*sillPlane,.0));
      ao=mix(ao,.961,sillPlane);
      c=mix(c,mix(enamel,vec3(.94,.95,1.),SNOW),.46*sillPlane);
   }
   float weathering=.12+.174*smoothstep(.08,.21,reveal);
   vec3 sash=mix(enamel,vec3(.266,.29,.312),curtain?.38:strip?.23:weathering);
   sash*=.775+.131*person.w;
   c=mix(c,sash,panel*fade);
   ao*=1.-(cut-panel)*lintel;
   if(cut<.008&&pixel<.213)return;
   float y=v.y-opening.y*(loggia?.526:style==5.?.23:.443);
   float panes=loggia?max(3.,floor(opening.x*1.96+.5)):curtain?max(1.,floor(opening.x*1.393+.41)):grid?max(3.,floor(opening.x*2.4)):slit?1.:strip?max(2.,floor(opening.x*1.81+.66)):opening.x>1.116?3.:2.;
   float width=2.*opening.x/panes;
   float x=(fract((v.x+opening.x)/width+.5)-.5)*width;
   float uprights=panes==1.?0.:lineMask(x,curtain?.038:loggia?.039:.034,fw.x);
   float ledge=lineMask(y,loggia?.048:.039,fw.y);
   if(loggia||curtain)ledge=max(ledge,lineMask(v.y+opening.y*(curtain?.794:.553),loggia?.061:.047,fw.y));
   float bars=max(uprights,ledge);
   if(grid||style==5.)bars=max(bars,lineMask(v.y+opening.y*.358,.024,fw.y));
   if(strip)bars*=.84;
   // A transom has its own highlight. Darken the side of the glazing bar.
   float rim=1.-smoothstep(.032,.244,min(back.x-abs(v.x),opening.y-v.y));
   vec3 edge=sash*(.921-.086*rim+.231*lineMask(y-.024,.024,fw.y));
   vec2 w=v/max(vec2(.071),opening);
   float reflectHeight=SAT(.139+.029*p.y+.094*hue);
   vec3 moss=mix(vec3(.117,.227,.24),vec3(.292,.309,.222),FALL);
   vec3 slateglass=mix(vec3(.248,.404,.462),vec3(.545,.733,.813),reflectHeight);
   vec3 reflection=mix(glassTint.rgb,slateglass,.65);
   float screen=.0;
   float warm=.688+.221*person.w;
   vec3 shade=mix(vec3(.546,.463,.362),vec3(.826,.792,.667),person.w);
   if(person.z<.289)shade=vec3(.512,.631,.674);
   float opaque=person.z>.719?.781:.358*person.z;
   if(!swift&&detailed>.03){
      // A ray in the glass grazes an opposite tree, the edge of a building
      // or the sky. The pigments follow a moving viewpoint but the interior
      // remains fixed to the room. No photograph in this texture.
      vec3 ray=reflect(-eye,n);
      float plane=min(23.,(p.y+1.5)/max(.147,-ray.y));
      vec2 trail=p.xz+ray.xz*plane;
      vec2 garden=textureLod(field,mapUV(trail),.0).rg;
      float breadth=texture(dabs,(trail+wall.y*.62)*.0147).g;
      float low=SAT(garden.g*1.41+.421*breadth+.142*smoothstep(.06,.76,abs(w.y)));
      float trace=texture(dabs,(trail+v.x*.227)*.064).g;
      vec3 trees=moss+vec3(.123,.157,.044)*(breadth+trace-.67);
      reflection=mix(reflection,trees,low*.753*(1.-SNOW*.67));
      reflection+=vec3(.087,.116,.143)*smoothstep(.29,.824,trace)*(.41+.62*reflectHeight);
      reflection+=vec3(.075,.068,.041)*garden.x;
      float sheer=.948+.056*sin(v.x*28.+person.x*56.)-.076*cos(v.x*16.+person.x*17.);
      float pull=person.z>.804?.84:.046+.632*person.z;
      float trimA=.037*sin(w.y*3.+1.);
      float left=1.-smoothstep(pull-.07,pull+.023,1.+w.x-trimA);
      float right=1.-smoothstep(pull-.07,pull+.023,1.-w.x-.032*cos(3.1*w.y));
      float drape=max(left,right)*(.881-.16*person.w);
      if(grid||strip||curtain||person.w<.263){
         float valance=1.024-1.846*person.z*person.z;
         drape=smoothstep(valance-.07,valance+.011,w.y);
         sheer=.889+.095*lineMask(fract(v.y*7.)-.5,.179,fw.y*7.);
      }
      screen=drape;
      opaque=mix(opaque,drape,detailed);
      shade*=sheer;
      warm=1.-.324*screen-.186*rim+.049*w.y+.081*(sheer-.9);
   }
   float vertical=smoothstep(-.964,.123,w.y);
   vec3 apartment=mix(vec3(.163,.197,.257),vec3(.292,.387,.442),person.w);
   apartment*=.913+.216*vertical-.233*rim;
   vec3 interior=mix(apartment,shade,opaque*.835);
   float through=.42+.245*person.y+.108*float(curtain)-.26*opaque;
   vec3 pane=mix(interior,reflection,through)*(.89+.166*vertical+.061*float(y>.0));
   pane*=1.-.14*rim*detailed;
   // Keep the set-back, sill and an unlit curtain around a compact core.
   float coreEdge=max(abs(w.x+.121*(person.z-.5)),abs(w.y-.172));
   occupied*=mix(1.,1.-smoothstep(.63,.911,coreEdge),.706*detailed);
   lamplight=occupied*smoothstep(.014,.731,LIGHTS);
   vec3 candle=lamp*warm;
   candle*=.872+.177*vertical+.13*smoothstep(.31,.814,person.z);
   candle+=vec3(.092,.085,.048)*lineMask(y-.16,.074,fw.y)*person.y;
   pane=mix(pane,candle,lamplight);
   float glass=inside*(1.-bars*detailed);
   // Conserve the window coverage as the bay shrinks below one pixel.
   float ratio=clamp(4.*opening.x*opening.y/(room.x*room.y),.0,.994);
   glass=mix(ratio*.84,glass,fade);
   c=mix(c,edge,inside*bars*detailed);
   if(glass>.001){
      float seat=SAT(.966-.109*rim-.068*abs(w.x));
      ao=mix(ao,seat,glass*fade);
      c=mix(c,pane,glass);
      if(glass>.35*fade+.096){
         // IDs 65..128 retain partial occupancy in the deferred pass.
         k=occupied>=1.?62.:occupied<=0.?63.:65.+floor(occupied*63.+.5);
         c=mix(c,candle,.582*lamplight);
      }
   }
}
#endif
`

