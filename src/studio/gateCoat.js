// This insert runs only on the paving pass. A footprint in the joint
// shadow texture would be smaller than a texel for most of these objects.
// Work in the gate frame and a band 8 cm high. No extra textures or lights.
const frame=/*glsl*/`mat2(.9995699,.0293258,-.0293258,.9995699)*(p.xz-vec2(-147.73,208.68))`
export const gateContact=/*glsl*/`
     if(p.y>.111&&p.y<.187&&abs(p.x+147.73)<7.25&&abs(p.z-209.97)<5.91){
        vec2 P0=${frame};
        float X0=abs(P0.x);
        float cap0=min(length(max(vec2(0.),abs(vec2(X0-2.547,P0.y-.055))-vec2(.741,1.479))),
                       length(max(vec2(0.),abs(vec2(X0-5.401,P0.y)) -vec2(.426,.619))));
        float post0=min(min(abs(X0-1.389),abs(X0-3.661)),min(abs(X0-4.986),abs(X0-6.086)));
        float postBase0=length(max(vec2(0.),vec2(post0,abs(P0.y+1.849))-vec2(.277)));
        float wall0=min(cap0,postBase0);
        float contact0=1.-smoothstep(.013,.214,wall0);
        float shade0=max(.79*(1.-smoothstep(.031,.634,wall0)),.38*(1.-smoothstep(.59,2.584,abs(P0.y))));
        if(P0.y>1.63&&X0<6.275){
           // The urn, its projecting bowl and the little pots in front
           // cast concentric gradients. The darkest ring stays relatively
           // dry as the wet surface reflects the lights around each basin.
           float u=2.546*min(2.,floor(X0/2.546+.5));
           float scl=u<.1?1.109:1.032;
           float bowl=length(vec2(X0-u,P0.y-3.268+.0159*u*u))/scl;
           float pot=1.5;
           if(P0.y>3.294){
              float t=clamp(floor(P0.x/.451)+.5,-11.5,11.5);
              if(t!=-7.5&&t!=3.5){
                 float v=.451*t+.037*sin(t*2.443);
                 float z=4.434-.0237*v*v+.103*sin(t*1.783)+.068*cos(t*.802);
                 float scale=.937+.179*sin(t*2.146)+.149*cos(t*1.619);
                 pot=length(P0-vec2(v,z))-.149*scale;
              }
           }
           float w=X0>2.585?3.812:1.245;
           float palm=length(vec2(X0-w,P0.y-2.673+.0159*w*w));
           float foot=min(min(bowl-.378,pot*1.242),palm-.248);
           contact0=max(contact0,1.-smoothstep(-.009,.189,foot));
           shade0=max(shade0,1.-smoothstep(.001,.693,foot));
        }
        float occl0=SAT(contact0*.591+shade0*.423);
        ao*=1.-.593*occl0;
        c*=vec3(1.)-vec3(.392,.404,.376)*occl0;
        if(contact0>.507)k=0.;
        else if(contact0>.21)k=8.;
     }
`
// In material.coat, right before the snow extent. The roads are a little
// lower than the stone island. Use the measured gate angle, independent
// footprints and the prevailing wind, with no dependence on the camera.
export const gateSnow=/*glsl*/`
#if defined(COBBLE) || defined(GROUND) || defined(SOLID)
       if(abs(p.x+147.73)<29.&&abs(p.z-208.68)<36.&&p.y<2.21){
          vec2 G0=${frame};
          float X=abs(G0.x),Z=G0.y;
          float taper=(1.-smoothstep(21.,28.,X))*(1.-smoothstep(26.,35.,abs(Z)));
          float shelter=1.-smoothstep(.612,1.887,abs(Z));
          float chip=rough*.216+windrow*.199+.087*pigment;
          if(p.y<.188&&(k==13.||k==15.||k==8.||k==14.||k==18.||k==0.)){
             if(X<6.74&&Z<6.7-.026*G0.x&&Z> -16.82){
                float walk=1.-smoothstep(.26,1.082,abs(Z-5.196+.011*X*X+.184*sin(G0.x*1.67)+chip));
                float edge=1.-smoothstep(5.032,6.588,X+windrow*.742+.109*cos(2.236*Z));
                float pass=1.-smoothstep(.64,1.881,X+.204*sin(Z*1.46)+.47*windrow);
                float under=1.-smoothstep(.689,1.044,abs(Z-3.331+.0159*X*X));
                float worn=max(edge*walk*.784,max(under*.874,max(.71*pass,.938*shelter)));
                float powder=mix(1.,.146,worn)+chip;
                // A thin belt of smooth, worn flagstones shows through
                // wherever the kerb has been swept. Keep the side banks.
                float lip=6.429-.026*G0.x;
                float ledge=min(lip-Z,6.531-X);
                float k0=X>6.041?Z-.353:G0.x;
                float scrape=.551+.291*sin(k0*1.438+.773)+.331*cos(2.961*k0+Z)+chip;
                float salt=(1.-smoothstep(.087,.47,ledge+.132*windrow))*smoothstep(.132,.749,scrape);
                powder=mix(powder,.131+.293*chip,.891*salt);
                // Staggered boot marks curve around the edge of the urns.
                bool across=Z>3.512;
                float x0=across?Z-5.206+.117*sin(1.17*G0.x)+X*X*.009:G0.x+.347+.214*sin(1.492*Z);
                float y0=across?G0.x:Z;
                float foot=floor(y0/.612),side=mod(foot,2.)-.5;
                vec2 mark=vec2(x0+side*.293,mod(y0,.612)-.306);
                mark.x+=mark.y*side*.421;
                float shoe=1.-smoothstep(.571,1.29,length(mark/vec2(.088,.165)));
                float track=shoe*(.484+.255*sin(7.641*foot))*(across?1.:1.-smoothstep(-1.71,-.936,Z));
                fall=min(fall,SAT(powder*(1.-.831*track)));
                ao*=1.-.39*track*smoothstep(0.,.46,SNOW);
             }
             if(p.y<.113){
                float roadZ=9.984-.025*G0.x+.257*max(0.,-G0.x-7.71)-.03*max(0.,G0.x-8.44);
                float main0=abs(Z-roadZ+.054*sin(G0.x*1.23)+chip*.577);
                float tire=min(abs(main0-.899),abs(main0-2.307));
                float mark=1.-smoothstep(.061,.294,tire);
                float lane=X-8.041-.034*Z;
                float curved=abs(lane)-.762+.132*sin(Z*.611)+chip;
                float path=abs(G0.x-.64)-.704+.084*cos(Z*.919)+chip;
                float worn=max(mark,max((1.-smoothstep(.046,.363,abs(curved)))*smoothstep(-7.,-3.71,Z)*(1.-smoothstep(8.,10.,Z)),
                                  (1.-smoothstep(.083,.361,abs(path)))*smoothstep(10.,14.,Z)));
                float crown=1.-smoothstep(2.713,3.623,main0);
                float trace=.093+.155*smoothstep(-.301,.386,windrow+.197*cos(.738*G0.x+1.313*Z)+.183*sin(2.726*G0.x+Z*.838));
                float roadSnow=.501-trace*worn-.114*crown+.692*chip;
                float limit=max(crown,max(smoothstep(13.,15.,Z)*(1.-smoothstep(1.433,2.261,abs(path))),
                                       (1.-smoothstep(1.36,2.31,abs(lane)))*smoothstep(-7.,-3.85,Z)*(1.-smoothstep(7.,11.,Z))));
                fall=mix(fall,min(fall,SAT(roadSnow)),limit*taper);
             }
          }else if(p.y>.19&&Z>1.71&&Z<5.164&&X<6.142&&k==8.){
             float u=2.546*clamp(floor(G0.x/2.546+.5),-2.,2.);
             vec2 b=G0-vec2(u,3.268-.0159*u*u);
             if(length(b)<.823){
                float drift0=cos(3.823*u+G0.x+Z);
                float lee=dot(b,wind)+.37*chip+.26*drift0+.083*cos(b.y*11.+u);
                float rim=smoothstep(.436,.669,length(b));
                float cover=.074+.834*smoothstep(-.163,.496,lee)+chip-.293*rim;
                fall*=SAT(cover)*(.443+.571*smoothstep(.734,1.143,p.y));
             }
          }
       }
#endif
`
