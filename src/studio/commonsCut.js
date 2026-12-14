// Bounds follow the four corners of grass polygon 102. Because the space
// is so long, use broad alternating swaths, with a double turn at each end.
// The strongest marks live at the corners. The centre stays mostly quiet.
export const mown=/*glsl*/`
       // Three very long lawns on the south-facing ginkgo axis. The
       // surrounding beds and banks keep the uncut grass pigment.
       if(p.x>526.&&p.x<577.&&p.z>271.&&p.z<582.&&abs(p.y-.096)<.014){
          vec2 axis=mat2(.999258,.03850,-.03850,.999258)*(p.xz-vec2(551.46,439.24));
          float dx=axis.x-(axis.y>30.?1.721:axis.y< -114.?1.18:0.);
          float line=sin((dx+.031*axis.y+.226*area+.067*fleck)*.684);
          float trim=smoothstep(-.248,.143,line)-.5;
          float growth=(1.-WINTER*.71)*(1.-.493*FALL);
          float edge=1.-smoothstep(12.35,15.,abs(dx));
          float m=smoothstep(15.,197.,SPAN);
          vec3 grass=c*vec3(1.062,.982,.856)+vec3(.038,.009,.003);
          grass*=1.+growth*((.093+.071*m)*trim*edge-.103*(1.-edge));
          c=mix(c,grass,.938-.42*WINTER);
       }
       if(p.x>-174.&&p.x< -106.&&p.z>-37.&&p.z<92.){
          vec2 greenPos=mat2(.99743,.07158,-.07158,.99743)*(p.xz-vec2(-135.1,89.45));
          float along=-greenPos.y;
          float lateral=greenPos.x-.00723*greenPos.y;
          float crossLine=27.96-.0016*along-abs(lateral);
          float width=min(crossLine,min(along,124.77-along));
          float outline=smoothstep(-.47,.43,width+fleck*.42+mote*.173);
          float turn=smoothstep(1.193,1.981,min(along,124.77-along)+area*.661);
          float age=SAT(.46+.836*fleck+.31*pigment+.183*hue);
          float slope=lateral-.043*along+2.721+.14*fleck+.286*area;
          float fringe=smoothstep(.007,1.42,crossLine);
          float blade=smoothstep(-.283,.216,sin(slope*.733))-.5;
          float evenLine=smoothstep(-.289,.192,sin(.711*along))-.5;
          float seam=mix(.41*evenLine-.21,blade,fringe*turn);
          float detail=smoothstep(23.,115.,SPAN);
          float passes=mix(.091,.169,detail)*(1.-smoothstep(337.,931.,SPAN)*.72);
          float arid=SAT(.728-.337*width-.281*age);
          float chalk=1.-smoothstep(.041,2.681,max(0.,along)+.147*abs(lateral));
          float line=1.-smoothstep(.36,2.06,width+age*.367);
          // Larger fields of tone survive beyond the last individual blade.
          c*=1.-.081*detail*fresh.g*area;
          vec3 blades=mix(c,vec3(.545,.673,.303),(.388+.267*age)*detail*(1.-WINTER)*(1.-FALL*.53));
          blades+=vec3(.021,.009,-.012)*(.644+.387*age)*(1.-WINTER);
          c=mix(c,blades*(1.+passes*seam-.12*line+.017*area)+vec3(.0136,.003,-.009)*seam,outline);
          c=mix(c,vec3(.647,.527,.341),outline*(arid*.378+.253*chalk));
       }
`

