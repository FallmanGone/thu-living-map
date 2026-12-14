// This is a miniature lighting programme, not a timetable. Outdoor sport
// shares two pigment IDs with the original grounds. Unlit and unrelated
// pixels are rejected before any field-space maths. The same light falls
// on the rubber, grass, white paint, nets, boards and the coloured seats.
export const stadiumLight=/*glsl*/`
   if((k==16.||k==17.)&&LIGHTS>.003&&space.z>903.&&space.z<1360.){
      bool junior=p.z>584.||(p.x< -200.&&p.z< -562.);
      bool east=p.x>342.&&p.z> -533.;
      bool dorm=p.z< -647.&&p.x>133.;
      vec2 centre=(junior?(p.z<0.?vec2(-367.88,-754.27):p.x< -468.?vec2(-545.4,849.4):vec2(-243.76,753.61)):
                   east?vec2(522.8,-315.5):dorm?vec2(286.7,-781.39):vec2(-322.27,-242.07));
      vec2 q=p.xz-centre;
      float bias=junior?.071:east?.043:dorm?.056:.072;
      q=abs(q+vec2(-q.y,q.x)*bias);
      if(junior&&centre.y>690.&&centre.x> -468.)q=q.yx;
      vec2 halfSize=junior&&centre.y>0.?(centre.x< -468.?vec2(22.,45.):vec2(33.,68.)):
                    vec2(east?65.:51.,dorm||east?91.:87.);
      vec2 field=q/halfSize;
      float big=1.-smoothstep(.994,1.12,max(field.x,field.y));
      // Sun elevation controls the initial switch-on, even on the
      // shortest days. The stadium banks also have quiet evenings.
      float programme=east?fieldLights.y:dorm?fieldLights.z:fieldLights.x;
      float full=programme*(1.-smoothstep(.234,.91,max(SNOW,WET)));
      float end=junior?1181.:mix(1260.,1340.,dorm?.965:.724*full);
      float nightRun=smoothstep(903.,966.,space.z)*(1.-smoothstep(end-18.,end+14.,space.z));
      float dusk=1.-smoothstep(.25,7.45,space.w);
      float live=dusk*nightRun*mix(.978,mix(.273,1.,full),big)*(1.-.74*SNOW-.097*WET);
      if(live>.001){
         vec2 cone=(field-vec2(.619,.692))/vec2(.621,.484);
         float beam=exp2(-dot(cone,cone)*1.471);
         float rim=1.-smoothstep(.829,1.091,max(field.x,field.y));
         float wide=(.291+.457*beam+.127*rim)*(.883+.117*rim);
         float local=.384+.187*abs(sin(p.z*.148+p.x*.011));
         float spread=mix(local,wide,big);
         float amount=spread*live*(junior?.567:1.)*(.843+.144*SAT(n.y));
         vec3 bounce=(.068+c*vec3(.85,.934,.867))*(.217+.813*ao);
         paint=paint*(1.-amount*.539)+bounce*amount;
         if(k==17.&&p.y>7.33&&c.r>.919&&c.g>.90)paint=mix(paint,vec3(1.62,1.796,1.981),live);
      }
   }
`
