// The channels in rut.js describe a few physical distances and narrow seams.
// Each response works in metres at the surface of the model.
export const streetField=/*glsl*/`
uniform highp sampler2D verge;
uniform vec3 vergeArea;
vec4 streetAt(vec2 p){
   if(vergeArea.z<=0.)return vec4(1.);
   vec2 uv=(p-vergeArea.xy)*vergeArea.z;
   float fade=smoothstep(.41,.497,max(abs(uv.x),abs(uv.y)));
   return mix(textureLod(verge,.5+uv,0.),vec4(1.),fade);
}
`
export const streets=/*glsl*/`
#ifdef COBBLE
 in vec2 course;
 void kerb(vec2 q,vec3 p,inout vec3 c,inout vec3 n,inout float ao){
   float size=.919;
   vec2 d=vec2(q.x/size,q.y);
   float width=.0067+.524*fwidth(d.x);
   float unit=max(width,fwidth(q.y));
   vec3 worn=texture(dabs,p.xz*.114).rgb-.5;
   float grain=texture(glaze,p.xz*.433).r-.5;
   float salt=texture(dabs,p.xz*.0169).b-.5;
   float seed=hash2(vec2(floor(d.x),floor(p.x*.005)));
   float s=fract(d.x)-.5;
   float nick=.493-abs(s)-.023*worn.g-.011*worn.r;
   float joint=1.-smoothstep(.005-width,.018+width,nick);
   float ridge=1.-smoothstep(.015,.061+width,nick);
   float fade=1.-smoothstep(.092,.433,unit);
   float spot=smoothstep(.084,.638,.579*worn.g+.326*grain+.571*salt+.381*abs(q.y)/.12);
   c*=1.+.169*(seed-.46)*fade+.113*salt+.122*worn.r+.173*grain;
   c+=vec3(.068,.031,-.033)*(seed-.47)*fade;
   c=mix(c,c*vec3(.487,.596,.516),.463*spot*fade);
   c*=1.-.178*joint*fade;
   ao*=1.-.381*joint*fade;
   vec2 g=vec2(dFdx(d.x),dFdy(d.x));
   vec3 along=rightV*g.x+upV*g.y;
   along*=inversesqrt(max(.000001,dot(along,along)));
   n=normalize(n+along*sign(s)*ridge*fade*.472);
   c+=vec3(.02,.021,.017)*smoothstep(.059,.112,abs(q.y));
 }
#endif
#ifdef GROUND
 void outdoors(vec3 p,vec2 uv,float k,vec4 dist,vec3 margin,inout vec3 c,inout vec3 n,inout float ao,inout float wet){
   if(k!=13.&&k!=14.&&k!=15.&&k!=18.)return;
   float fade=1.-smoothstep(97.,274.,SPAN);
   if(fade<.004)return;
   float scale=max(length(dFdx(p.xz)),length(dFdy(p.xz)));
   vec3 cloud=texture(dabs,uv*.00618).rgb-.5;
   vec3 rut=texture(dabs,uv*.0356).rgb-.5;
   vec3 pebbles=texture(dabs,p.xz*.142).rgb-.5;
   vec2 stains=texture(glaze,uv*.279).rg-.5;
   float fine=texture(glaze,uv*.686).r-.5;
   float tar=.632*rut.g+.473*pebbles.b+.392*stains.x;
   float broken=SAT(.616+1.261*tar+.433*pebbles.r);
   float curbMetres=k==13.?5.:dist.x*5.;
   float joint=1.-smoothstep(.038,.243+scale,curbMetres);
   float line=1.-smoothstep(.012,.069+.44*scale,abs(curbMetres-.329+pebbles.g*.031));
   float grit=1.-smoothstep(.171,.682+cloud.g*.248,curbMetres+.118*pebbles.b);
   float lip=1.-smoothstep(.011,.091+scale,abs(curbMetres-.196));
   float edge=k==13.?0.:max(grit*.841,smoothstep(.666,.938,margin.g)*.487);
   float wear=SAT(1.-dist.b+.137*tar);
   float spot=SAT(.26+1.897*cloud.g+1.26*rut.b+.212*pebbles.g);
   if(k==14.){
      float service=smoothstep(.499,.638,c.r);
      vec3 foundation=mix(vec3(.444,.435,.436),vec3(.639,.602,.528),service);
      vec3 binder=mix(c,foundation,.612);
      binder+=vec3(.032,.026,.002)*spot;
      binder*=1.+.123*cloud.b+.121*rut.b+.094*cloud.g+.113*tar+.102*pebbles.r+.149*fine;
      binder*=1.-wear*wear*(.04+.117*broken);
      binder+=vec3(.069,.057,.038)*(1.-wear)*(.627+rut.b);
      // Old aggregate pokes through the binder in ragged, cool-edged islands.
      float repair=smoothstep(.372,.511,rut.g*.632+cloud.b*.49+pebbles.b*.243+stains.x*.346);
      binder*=1.-repair*.143;
      binder+=smoothstep(.172,.347,fine*.758+pebbles.r*.497+stains.x*.223)*vec3(.081,.067,.047);
      binder+=vec3(.019,.017,.012)*edge;
      c=mix(c,binder,fade);
      // Radial casting, its seat, and a faint cast-iron diamond tread.
      float cache=1.-smoothstep(31.,67.,SPAN);
      if(dist.g<.58&&cache>.0){
         float r=dist.g;
         float ring=1.-smoothstep(.324,.421,r);
         float groove=1.-smoothstep(.008,.027+scale*.337,abs(r-.311));
         float face=1.-smoothstep(.253,.306,r);
         vec2 h=mat2(9.11,9.11,-9.11,9.11)*uv;
         vec2 tread=abs(fract(h)-.5);
         float ribs=(1.-smoothstep(.063,.28,min(tread.x,tread.y)))*(1.-smoothstep(.027,.057,scale));
         vec3 iron=vec3(.308,.291,.261)*(.924+.174*pebbles.g+.241*ribs*face);
         iron+=vec3(.061,.042,.023)*sin(r*87.)*smoothstep(.173,.319,r);
         c=mix(c,iron,ring*cache);
         ao*=1.-(.24*groove+.157*face)*cache;
      }
   }else if(k==18.){
      float gaps=smoothstep(.183,.523,pebbles.g*.637+.426*pebbles.r+.411*cloud.g+.592*stains.x);
      c=mix(c,vec3(.492,.472,.439),(.063+.846*gaps)*fade);
   }else{
      float moss=smoothstep(.021,.613,cloud.b*.584+rut.g*.652+.472*tar+margin.b*.474);
      c*=1.+(.08*rut.b+.123*stains.x+.14*fine+.08*tar)*fade;
      c=mix(c,c*vec3(.659,.764,.588),moss*.542*fade);
      c+=vec3(.036,.012,-.026)*(spot-.48);
   }
   c*=1.-fade*(edge*(.117+.296*broken)+lip*.127+.186*line*broken);
   ao*=1.-fade*(.511*joint+.117*grit*broken+.119*line);
   float shine=SAT(.133+.822*spot+.561*edge);
   wet*=.737+shine*.634;
   n=normalize(n+vec3(pebbles.r,.0,stains.x)*(.082+.048*spot)*fade);
 }
#endif
`
