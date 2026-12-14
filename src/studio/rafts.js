// Bathymetry and individual lotus placements are stable. At a certain
// distance the scatter becomes smaller than a pixel. Accumulate a second
// representation of each bed in the free channel of the crown texture.
// The two maps have independent UVs. The atlas costs no extra texture unit.
const {max,min,hypot,sin,cos,floor}=Math
const saturate=x=>max(0,min(1,x))
export function density(x,z){
 const north=z<72,near=x<-587&&z>64
 const wave=.385*sin(x*.121+z*.158)+.32*cos(z*.242-x*.164)+.346*sin(z*.373+x*.162)
 const ripple=.147*sin(x*.72+z*.57)+.141*cos(x*.431-z*.257)
 let sheet=.37+wave+ripple+(near?.091:north?-.281:0)
 const west=sin(z*.167)*6.13+sin(z*.053)*6.37-615
 const open=saturate((z-63)*.041)*saturate((183-z)*.081)
 const east=saturate((x+555)*.036)*saturate((-466-x)*.045)
 const lane=sin(x*.179)*4.4+sin(x*.086)*8.67+165
 sheet-=1.212*open*saturate(1.71-.184*Math.abs(x-west))
 sheet-=1.092*east*saturate(1.54-.129*Math.abs(z-lane))
 sheet-=.632*saturate(1.54-hypot((x+587.31)/13,(z-149.45)/18))
 sheet-=.701*saturate(1.45-hypot((x+579)/14,(z-44)/10))
 return saturate(sheet+.18)
}
export function rafts(u,sites){
 if(!u.groveHeight)return
 // Both sites share this callback. Slot 127 lies to the north of z=0.
 // Keep the existing four texels per metre, with room for both basins
 // in the alpha channel. The three canopy channels keep their map UVs.
 const earlier=u.groveHeight.underlay
 u.groveHeight.underlay=(data,N)=>{
    earlier?.(data,N)
    const unit=N/512
    for(let n=0;n<sites.length;n++){
       for(const [x,z,a,r] of sites[n]){
          const s=x< -410?density(x,z):.728
          const x0=(x+656)*unit-.5,z0=(z+128)*unit-.5
          const R=(1.248+.46*s)*r*unit,radius=R*R
          const k=96+51*cos(4.164*a)+95*s
          const m=1.185+.174*sin(a)
          for(let j=max(0,floor(z0-R));j<=min(N-1,z0+R);j++){
             const dz=(j-z0)*(j-z0)*m
             for(let i=max(0,floor(x0-R));i<=min(N-1,x0+R);i++){
                const d=((i-x0)*(i-x0)+dz)/radius
                if(d>=1)continue
                const v=4*(i+j*N)+3
                data[v]=min(255,data[v]+k*(1-d))
             }
          }
       }
    }
 }
}
// mirror.js releases the reflection camera at 154 m on the low-power
// motion path, 812 m otherwise. Let its picture dissolve into the broad
// silhouette of the same trees, sampled along the reflected eye ray.
export const pondReflection=/*glsl*/`
   bool jinchun=p.x> -644.&&p.x< -433.&&p.z>19.&&p.z<254.;
   bool shuimu=p.x> -369.&&p.x< -235.&&p.z> -78.&&p.z< -36.;
   bool lotusPond=jinchun||shuimu;
   float leave=quality<.5?smoothstep(111.,154.,SPAN):smoothstep(641.,812.,SPAN);
   if(lotusPond&&leave>0.){
      vec2 ray=eye.xz/max(.34,eye.y);
      float nearTree=textureLod(groveHeight,.5+(p.xz-6.8*ray)/4800.,.29).r;
      float farTree=textureLod(groveHeight,.5+(p.xz-12.1*ray)/4800.,.53).r;
      float crown=max(.734*smoothstep(5.,11.,32.*nearTree),.612*smoothstep(10.,17.,32.*farTree));
      crown*=1.-.629*WINTER;
      // reflectionAt has already folded the captured image into the sky.
      image-=skyInWater(p)*(.793*crown)*leave;
      object+=crown*leave;
   }
`
export const pads=/*glsl*/`
   if(lotusPond&&SPAN>44.){
      // The coast texture saturates just short of six metres. Hold the
      // reflected banks there and let clear channels pick up open sky.
      // Colours come from the scene light (lit) and sky, so this holds in
      // every season and hour; only ice hides the channels.
      float farPond=smoothstep(44.,128.,SPAN)*(1.-.72*SNOW);
      float reach=smoothstep(.52,5.615,depth+.614*basin.g+.477*arc.b);
      float broad=SAT(.468+.514*bed.b+.424*bed.g+.347*basin.b+.144*arc.g);
      float cloudBand=smoothstep(-.143,.226,.626*bed.g+1.012*bed.b+.394*basin.b+.153*arc.g);
      vec3 jadePool=base*mix(.85,1.9,broad);
      vec3 highSky=lastSky*mix(vec3(.8,.92,.9),vec3(.84,.9,.93),WINTER);
      vec3 channel=mix(jadePool,highSky,.342+.394*cloudBand);
      channel+=highSky*.13*smoothstep(.174,.457,arc.g+.427*wave.r+.361*cap.b);
      float skyGap=(1.-.779*object)*(.286+.714*shade);
      pool*=1.-farPond*(1.-reach)*.307;
      pool=mix(pool,channel,farPond*reach*skyGap*(.679+.113*smoothstep(125.,235.,SPAN)));
   }
   if(lotusPond&&SPAN>68.&&air.z>.02){
      vec2 pond=(p.xz+vec2(656.,128.))/512.;
      float retreat=smoothstep(68.,153.,SPAN);
      float wide=smoothstep(229.,653.,SPAN);
      float mass=textureLod(groveHeight,pond,2.03+wide*2.398).a;
      float tier=textureLod(groveHeight,pond,3.59+wide*1.459).a;
      vec3 wash=textureLod(dabs,p.xz*.019,1.+wide*2.164).rgb-.5;
      vec3 fleck=textureLod(dabs,p.xz*.0081,.15+wide*2.).rgb-.5;
      float spray=.5+.527*wash.g+.584*fleck.g;
      float canopy=.347*mass+.948*tier+.089*wash.g+.146*fleck.b;
      float pair=smoothstep(.147,.478,canopy)*smoothstep(.241,.793,air.z);
      float film=smoothstep(.094,.941,canopy);
      float peak=SAT(.373+.377*canopy+.232*basin.b+.224*bed.g+.349*wash.g+.694*fleck.r);
      vec3 pad=mix(vec3(.094,.275,.171),vec3(.331,.487,.246),peak);
      pad=mix(pad,vec3(.476,.429,.165)*(.389+.71*film),FALL);
      pad*=sky*.527+beam*shade*(.417+.328*film);
      pad+=vec3(.026,.054,.028)*shade;
      pad*=.906+.191*basin.g+.136*wave.r+.141*spray+.144*wash.r;
      pad=mix(pad,vec3(.025,.113,.154)*(.764+.871*peak),NIGHT*.713);
      pool=mix(pool,pad,pair*retreat*(.849-.089*wide)*(1.-SNOW));
      lamp*=1.-.579*pair*retreat;
      sheen*=1.-.751*pair*retreat;
   }
`

