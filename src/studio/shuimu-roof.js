// Two-section swept gables and single-curvature garden roofs.
// Barrel covers, the concave pans below them and the dark leading lip
// have different normals. A thin snow mantle bridges their seams in winter.
import {random} from '../geometry.js'
import {directions,tint,mix,ink,front,stroke,stand,array} from './shuimu-core.js'
const {PI,sin,cos,pow,max,min,round,abs,exp,sqrt}=Math
const sat=x=>max(0,min(1,x))
// Smooth, non-repeating changes in clay colour, snow thickness and growth.
function wash(a,b,seed){
 const x=Math.floor(a),y=Math.floor(b)
 const unit=t=>t*t*(3.-2.*t),f=unit(a-x),h=unit(b-y)
 const hash=(u,v)=>{
   let k=Math.imul(u+seed,1103515245)^Math.imul(v-193,4233581)
   k=Math.imul(k^(k>>>16),0x45d9f3b)
   return ((k^(k>>>16))>>>0)/2147483648-1
 }
 return (1-h)*((1-f)*hash(x,y)+f*hash(x+1,y))+h*((1-f)*hash(x,y+1)+f*hash(x+1,y+1))
}
const joint=(t,round)=>round?
  1-t*(1.38-.38*t)*(1-exp(-8.6*t)):
  1-t*(1.436-.436*t)
function dust(cover,ridge,wind){
 return round(sat(cover)*255)<<16|round(sat(ridge)*255)<<8|round(sat(wind)*255)
}
function snow(g,w,D,y,rise,arc,lift,b,n,large){
 const p=g.paint('powder','powder',116)
 p.depth??=[]
 // Follow the roll pitch. A single, oblique windward strip halfway
 // down a large roof reveals some of the real tiles below this mesh.
 const nx=large?3*n:max(8,2*n),nz=2*max(5,round(D/(large?.391:.479)))
 const seed=round(b*391)
 for(let i=0;i<=nx;i++){
   const x=(i/nx-.5)*(w-.245),k=abs(2*x/w)
   const angle=i/nx*n*2*PI+(large?.0:1.006)+.329*wash(x*.731,.34,seed-23)
   const crest=.5-.5*cos(angle)
   const band=wash(x*.177,.488,seed)
   const phase=wash(x*.621,.351,seed+11)
   for(let j=0;j<=nz;j++){
     const z=(2*j/nz-1)*(D+.052),t=abs(z/D),s=z<0?-1:1
     const slope=rise*(joint(abs(t-.012),arc)-joint(t+.012,arc))/(.024*D)
     const wake=wash(x*.296+z*.213,z*.496,seed+568)
     const gust=wash(x*.921-z*.302,z*.811,seed-618)
     const wind=.427*band+.298*phase+.439*wake+.247*gust
     const lee=sat(.591+wind*.59)
     const cold=sat(.3+.56*phase+.51*band)
     const edge=sat(.311+3.93*(t-.811)+.324*wind-.228*phase)
     const crestRelief=.018*crest
     const whisk=wash(x*1.913-z*.521,z*1.44,seed+21)
     const pan=wash(x*2.419,.277,seed+17)
     const crack=sat((.423*wind+.141*phase+.126*cos(x*.692+z*.793)+.133*pan+.176*whisk-.141)*4.086)
     const scoured=crack*sat((t-.309)*2.687)
     const shelter=sat((k-.838)*5.931)
     const h=y+rise*joint(t,arc)+lift(k,t)+.006
     const d=.139+.064*lee+.031*wind+.021*cold+.029*shelter+crestRelief-.092*edge-.122*scoured+.015*whisk
     const cover=.429+.479*lee+.129*shelter-.328*edge-1.102*scoured+.113*whisk
     const normal=-sin(angle)*(.112+.136*edge+.028*scoured+.087*gust-.159*wind+.057*whisk)+.063*phase+.083*gust
     const ink=dust(cover,crest,lee)
     const idx=p.vertex(g,x,h,z,normal,1,s*slope+.066*wake+.033*phase+.087*gust,ink,9)
     p.depth.push(max(.019,d))
     if(i&&j)p.grid(idx,nz+1)
   }
 }
}

// A row of round covers and the two pans beneath it do not lose their
// snow at the same rate. Use precisely the same pitch, course breaks and
// displacement as the sculpted tiles. A windward corner can go bare while
// a deep rounded scallop stays in the adjacent channel.
function corniceSnow(g,W,D,y,rise,arc,lift,bounds,bands,joints,seed,basic){
 const p=g.paint('powder','powder',116)
 p.depth??=[]
 const n=bounds.length-1
 const S=4
 const L=n*S+1
 const banks=[]
 for(const s of directions){
    const mask=new Float32Array((3*bands+1)*L)
    banks.push(mask)
    const id=seed+993
    for(let j=0;j<=3*bands;j++){
       const row=Math.floor(j/3),f=j%3
       const next=min(row+1,bands)
       const foot=row===bands,ridge=!row&&!f
       const gap=row&&!f&&!foot
       const low=f===1
       const tab=f===2
       const xj=low?.129:tab?.786:0
       for(let u=0;u<=n*S;u++){
          const i=min(n-1,Math.floor(u/S)),b=u-i*S
          const slope=b>2?1:b<2?-1:0
          const inPan=b===0||b===4
          const cover=b===2
          const cap=basic?(inPan?1:cover?0:.526):(inPan?0:cover?1:.45)
          const a=basic?b*.25:(inPan||cover?b*.25:b===1?.233:.766)
          const x=bounds[i]+(bounds[i+1]-bounds[i])*a
          const span=(k)=>D*(joints(k,row)*(1.-xj)+joints(k,next)*xj)
          const base=D*(row+xj)/bands
          const dist=span(i)
          const reach=cover?.922:inPan?.0:.536
          const eased=base+(dist-base)*reach
          const run=eased+(foot?.097:gap?.018:0)
          const t=eased/D
          const z=run*s,k=abs(x/W)
          const wide=wash(.197*x+.154*z,.319*z,id)
          const bent=wash(.497*x-.113*z,.694*z,id+760)
          const grit=wash(1.461*x,1.71*z,id-299)
          const finger=wash(x*1.508,.611*run,id+429)
          const upper=wash(.348*x-.647*z,.28*z,id-839)
          const melt=.871+.183*wide+.227*bent+.102*grit+.103*finger+.078*upper
          // Low wind pours over the ridge at one end. The exposed streaks
          // here, runnels at the foot and warm patch above the centre door
          // are tall enough to reveal whole sections of the dark wet clay.
          const well=exp(-1*((x+.45)/3.19)**2)*(.184+.062*s)*sat(t*2.411)
          const bank=exp(-1*((k-.961)/.07)**2)
          const gust=wash(x*.678+z*.221,z*.473,id-816)
          const wake=exp(-1*((t-.462+.191*upper)/.233)**2)
          const erosion=sat((.518*gust+.237*grit+.473*bent+.315*finger+.316*wide+.071*cap-.136)*1.532)
          const scar=erosion*wake*sat(2.416*(k-.034))
          const score=melt-t-.761*scar-.461*well+.092*bank+.051*(.438-cap)+.053*upper
          const amount=sat(.371+score*2.584)
          const high=amount*amount*(3.-2.*amount)
          const close=low?.518:tab?.966:ridge?.891:foot?.074:.633
          const fold=gap?.757:low?.104:tab?.991:ridge?.884:.41
          const bulk=.046*wide+.039*bent+.021*grit+.046*upper
          const edge=1.-high
          const surface=basic?.048+.038*cap:.032+.087*cap
          const glaze=basic?.012:.027
          const envelope=.073+.071*high+.049*close+.071*bank+bulk+glaze*cap
          const hills=(surface*.921+.024)*(1.-high)+(.075+glaze*.49*cap)*high
          const start=y+rise*joint(t,arc)+lift(k,t)+hills
          const relief=max(.002,(envelope*high+.033)*(foot?.593:1.))
          const side=(cover||inPan?.0:slope)*(basic?-.121:.189)
          const crimp=tab?.057:low?-.193:gap?.351:foot?.714:ridge?-.01:.206
          const slopeZ=rise*(joint(abs(t-.012),arc)-joint(t+.012,arc))/(.024*D)
          const dx=side*(.732+.96*edge+.263*bent)+.212*gust+.157*grit+.182*wide
          const dz=s*(slopeZ+crimp*(.77+.464*edge+.437*bent)+.163*grit+.17*upper)
          const shade=.154+.536*fold+.077*cap+.128*high+.119*bent+.155*grit
          const shine=.241+.463*cap+.28*high+.223*wide+.154*gust
          const coverage=.247+3.831*score+.093*grit-.117*(low?1:0)
          mask[j*L+u]=sat((coverage-.063)*2.415)
          const cur=p.vertex(g,x,start,z,dx,1,dz,dust(coverage,shade,shine),9)
          p.depth.push(relief)
          if(u&&j)p.grid(cur,L)
       }
    }
 }
 // Keep the same thawed patches if the renderer skips the snow blanket
 // on a low-power drag. Sample its edge at the clay vertices only once.
 return (s,i,t)=>{
    const mask=banks[s<0?0:1],row=3*bands*t
    const lo=min(3*bands-1,Math.floor(row)),left=lo*L+i
    return round(127*(mask[left]+(row-lo)*(mask[left+L]-mask[left])))
 }
}
// The narrow lip of a cornice retains a soft ridge of powder. At each
// end of the ridge the leading point narrows, thins and returns to stone.
export function drift(g,x,z,y,w,d,h,a=0,lean=0){
 const p=g.paint('powder','powder',116)
 p.depth??=[]
 const m=max(3,round(w/.339)),seed=round(7+x*21+z*73+y*123)
 g.frame(x,z,a,()=>{
   for(let i=0;i<=m;i++){
      const X=(i/m-.5)*w
      const profile=wash(X*.941,.71,seed)
      const thickness=(.744+.227*profile)*min(1,(min(i,m-i)+.07)*.81)
      const wide=d*(.953+.161*profile+.131*wash(X*.47,2.55,seed))
      for(let j=-2;j<=2;j++){
         const v=j*.5,top=max(.067,sqrt(max(0,1-v*v))+.137*lean*v)
         const h0=thickness*top
         const Y=y-.008-(abs(j)===2?.025:0)
         const idx=p.vertex(g,X,Y,v*wide*.5,-.083*profile,1,v*(.343+1.34*h/d),dust(.443+.361*h0,top,.71),8)
         p.depth.push(max(.003,h0*h))
         if(i&&j>-2)p.grid(idx,5)
      }
   }
 })
}
// The channel is made from short, cupped pan tiles. The almost cylindrical
// covers above it run at another pitch. They meet only under the raised
// shoulder, leaving a shadow line and a separate lip on each pan.
function vault(g,batch,W,D,y,rise,arc,lift,c,bounds,bands,joints,seed,snowAt){
 const n=bounds.length-1,channels=bands+4,rows=2*bands,drains=2*channels
 const p=batch.page(g,2*(5*n*rows+4*(n+1)*drains),
      12*(4*n*(rows-1)+3*(n+1)*(drains-1)),54)
 p.drift=new Int8Array(2*p.nv)
 const colours=random(seed+422)
 const center=k=>k<0?bounds[0]-.016:k>=n?bounds[n]+.016:(bounds[k]+bounds[k+1])*.5
 for(const s of directions){
   let coarse=[]
   for(let side=0;side<=1;side++){
     const pan=side===0
     const m=pan?channels:bands
     const count=pan?4:5
     const keys=[0,1,round(.322*m),round(.671*m),m]
     for(let i=0;i<n+pan;i++){
        const left=center(i-1),right=center(i)
        const x=pan?(left+right)*.5:right
        const width=pan?0:bounds[i+1]-bounds[i]
        const worn=wash(x*.764,.413,seed+49)
        const bore=pan?(right-left)*.5:min(.112,.048+.126*width+.009*worn)
        const roll=.104+.012*worn+.009*wash(i*.724,.517,seed+21)
        const body=wash(x*.131,.342,seed)
        const lay=.512+.318*wash(i*.489,.623,seed+112)+.247*wash(i*.344,.172,seed+179)
        const base=tint(c,.962+.069*colours(),6.116*body)
        const kept=[]
        let value=1,finish=base
        for(let j=0;j<=m;j++){
           const outer=j===m,top=j===0,overlap=!top&&!outer
           const t=pan?
             (j+(overlap?.331*wash(.839*i,.411*j,seed-843)+.184*wash(.691*i,.976*j,seed+412):0))/m:
             joints(i,j)
           const run=D*t,z=s*run
           const altitude=y+rise*joint(t,arc)
           const grade=s*rise*(joint(abs(t-.012),arc)-joint(t+.012,arc))/(D*.024)
           const spread=wash(x*.381+z*.231,z*.415,seed+728)
           const shift=wash(x*.779-z*.614,z*.771,seed+483)
           const tilt=(.022*shift+.013*worn+.025*spread)*sin(t*PI)
           const bias=wash(x*.204-z*.254,z*.296,seed+336)
           const swale=wash(.193*x-.072*z,.217*z,seed+127)
           const shadow=wash(.561*x-.132*z,.831*z,seed+822)
           const rust=wash(.364*x+.157*z,.687*z,seed-358)
           const pigment=sat(.441+.326*spread+.441*swale+.277*rust+.097*shift+.083*bias)
           // Patches of gritty old lead-grey clay and replacement courses
           // from two younger firings. Keep each individual pan one colour.
           const repair=sat((.801*shadow+.464*spread+.173*shift-.556)*6.116)
           const dust=sat(.331+(.306+.416*lay)*t+.317*rust+.284*bias+.142*shift)
           const moss=sat((rust+.248*worn+.323*swale+.417*t-.768)*3.54)
           const change=sat(.446+.419*bias+.218*swale)
           const old=mix(0x627786,0xb69e7d,pigment)
           const fresh=mix(0x708497,0xbaa995,change)
           const ceramic=mix(base,old,.514+.371*abs(swale))
           const raw=mix(ceramic,fresh,repair*.82)
           const bed=pan?mix(raw,0x615e4e,dust*.286):raw
           const colour=mix(bed,0x76784a,.693*moss*(pan?1:.723))
           const dye=.922+.132*colours()+.073*bias+.057*shift+.073*shadow+.038*repair
           const line=p.v
           const cover=snowAt(s,4*i+(pan?0:2),t)
           // Exposed ends step slightly downhill, holding an angular rim.
           // Keep both sides of a sample of overlaps. Shift the sampled
           // course on each roll, so that distant ledges do not align
           // into a bright band when the view is dragged sideways.
           if(!overlap)kept.push(line)
           else{
              const at=(j+round(i*1.641)+side)%(pan?3:2)
              if(at===0)kept.push(line,line+count)
              else if(at===2||j===1||j===m-1)kept.push(line)
           }
           if(keys.includes(j)){
             const axis=pan?(i===0?0:i===n?3:1):2
             if(!coarse[2*i+side])coarse[2*i+side]=[]
             coarse[2*i+side].push(line+axis)
           }
           for(let pass=0;pass<=(overlap?1:0);pass++){
              const lip=overlap&&!pass
              if(top||pass){finish=colour;value=dye}
              const projecting=lip?.017+.006*shadow:pass?-.018:outer?.062+.018*worn:0
              const q=pan?.287:.166
              const high=lip?pan?.021+.009*worn:.024+.007*spread:0
              const jy=pan?.003*shift:.007*spread
              for(let u=0;u<count;u++){
                 const a=pan?[-1,-.302,.263,1][u]:[-1,-.883,.0,.889,1][u]
                 const arm=abs(a)
                 const X=x+(pan?0:tilt)+a*bore*(pan?1:lip?1.049:.981)
                 const h=pan?.031+.031*arm*arm:roll-[.065,.023,.0,.021,.067][u]
                 const H=altitude+h+jy+high+lift(abs(X/W),t)+.022*(1.-sat(t*5.64))
                 const Z=z+s*(projecting+(top?0:a*shift*.011))
                 const nx=pan?-.134*a:[-.351,-.183,.0,.178,.323][u]
                 const normal=nx*(.736+.147*shadow+.221*spread)+.032*shift+.045*worn
                 const dx=lip?q+.096*shift:pass?-.074:.025
                 const shade=(pan?1.072-.154*arm:1.017-.086*arm)
                    *(lip?1.049+.024*shift:pass?.836+.063*bias:1.)
                 const at=p.point(X,H,Z,normal,1,grade+s*(.037*rust+dx),finish,shade*value)
                 p.drift[2*at]=cover
                 p.drift[2*at+1]=127
                 if(u&&j)p.grid(at,count)
              }
           }
        }
        const vertices=pan?[0,i%2?2:1,3]:[0,2,4]
        for(let j=1;j<kept.length;j++)for(let u=1;u<vertices.length;u++){
           const a=kept[j-1]+vertices[u-1],b=kept[j-1]+vertices[u]
           const c=kept[j]+vertices[u],d=kept[j]+vertices[u-1]
           p.coarse.push(a,b,c,a,c,d)
        }
        if(!pan){
           const h=y+lift(abs(x/W),1)+roll-.069
           const site=stand(g,x,s*(D+.076+.012*worn),s>0?0:PI,h,min(1.269,11.48*bore))
           g.work.shuimuTileEnds.push(site)
        }
     }
   }
   for(let i=1;i<coarse.length;i++)for(let j=1;j<coarse[i].length;j++){
      const a=coarse[i-1][j-1],b=coarse[i][j-1],c=coarse[i][j],d=coarse[i-1][j]
      p.distant.push(a,b,c,a,c,d)
   }
 }
}
// Raised rolls are laid in short sections. A short overlap darkens one
// edge of each section. The concave pan rises a little toward the outer lip.
function rows(g,W,D,y,rise,arced,lift,n,c,rand,large,style,sections){
 const pitch=(2*W-.245)/n
 const batch=g.paint(large?'upper':'lower','solid',large?275:249,'tile')
 const basic=style==='small'
 const bands=large?max(6,round(D/.556)):max(5,round(D/(sections?.546:.683)))
 const profile=basic?
   [[-.5,.056,-.22,.95],[-.32,.038,.61,.911],[.02,.004,0,.909],[.34,.038,-.57,.979],[.5,.056,.22,1.08]]:
   [[-.5,.008,0,.897],[-.273,.029,-.092,.899],[-.208,.079,-.482,.968],[-.103,.102,-.134,1.016],[.101,.102,.127,1.011],[.206,.077,.439,.976],[.261,.028,.077,.918],[.5,.008,0,.891]]
 const side=profile.length
 const ny=large||sections?2*bands:bands+1
 const shape=basic?[0,2,4]:[0,3,4,7]
 const patchSeed=round(rand()*16241)
 const boundaries=Array.from({length:n+1},(_,i)=>pitch*(i-n*.5+(i&&i<n?.203*wash(i*.644,.711,patchSeed):0)))
 const joints=(i,j)=>{
   if(!j||j===bands)return j/bands
   const local=wash(i*.807,j*.833,patchSeed+491)
   const course=wash(i*.51,j*.297,patchSeed-122)
   return (j+.213*local+.183*course+.122*sin(i*.514+j*.499))/bands
 }
 const snowAt=large&&corniceSnow(g,W,D,y,rise,arced,lift,boundaries,bands,joints,patchSeed,basic)
 if(large&&!basic)return vault(g,batch,W,D,y,rise,arced,lift,c,boundaries,bands,joints,patchSeed,snowAt)
 const p=batch.page(g,n*2*(side*ny+(large?0:4)),n*12*((side-1)*(ny-1)+(large?0:1)),large?51:sections&&g.b?.i===582?46:34)
 // One crest stop and a varying valley per adjoining pair. The same
 // highlights survive across the LOD transition without drawing each roll.
 const keys=large?[0,1,round(.286*bands),round(.604*bands),bands]:[0,1,round(.518*bands),bands]
 const far=keys.map(k=>side*((large||sections)&&k?2*k-1:k))
 for(const s of directions){
   let last=p.v
   function stitch(next){
     for(let k=1;k<far.length;k++){
       const a=far[k-1],b=far[k]
       p.distant.push(last+a,next+a,next+b,last+a,next+b,last+b)
     }
     last=next
   }
   for(let i=0;i<n;i++){
     const x=(boundaries[i]+boundaries[i+1])*.5,tilt=rand()-.5
     const span=boundaries[i+1]-boundaries[i]
     const body=wash(x*.227,.34,patchSeed)
     const h0=.011*wash(i*.79,.18,patchSeed+752),base=tint(c,.951+rand()*.096,4.673*tilt+5.84*body)
     const start=p.v,list=[]
     stitch(start+(i%2?(basic?3:4):(basic?2:1)))
     if(i===n-1)stitch(start+side-1)
     let pigment=base
     const v=min(1.118,.417+.588*span/.347)
     let dye=1
     for(let j=0;j<=bands;j++){
       const t=joints(i,j)
       const run=t*D
       const z=s*(run+(j===bands?.081+.022*tilt:0))
       const slope=s*rise*(joint(t-.012,arced)-joint(t+.012,arced))/(.024*D)
       const offset=y+rise*joint(t,arced)+.015+h0+(j!==bands&&j!==0?.019*(rand()-.486):0)
       const jt=(large||sections)&&j&&j!==bands
       // Share indexed vertices on small roofs. On principal roofs the
       // overlapping edge gets a separate side profile, catching sunlight.
       const plate=wash(x*.42+run*.146,z*.615,patchSeed)
       const age=wash(x*.236-run*.122,z*.282,patchSeed+136)
       const warm=wash(x*.776+run*.128,run*.751,patchSeed-113)
       const cloud=wash(x*.21+z*.128,z*.493,patchSeed+617)
       const gust=wash(x*.262-.087*z,z*.213,patchSeed+939)
       const glaze=cloud*.41+plate*.332+body*.113+warm*.145
       const repair=wash(x*.521-.062*z,z*.742,patchSeed+221)
       const block=sat((repair+.32*plate+.24*age-.471)*3.14)
       const swale=sat(.36+.436*glaze+.247*age+.285*gust)
       const flower=wash(x*.327+.162*z,z*.438,patchSeed+816)
       const colour=mix(base,glaze<0?0x637380:0xbea276,.274+.387*abs(glaze))
       const slate=mix(0x526774,0xac9885,swale)
       const firing=mix(colour,slate,.282+.271*abs(gust))
       const scold=sat(.49+.543*cloud+.318*gust)
       const fresh=mix(0x687b86,0xbeac94,scold)
       let hue=tint(mix(firing,fresh,.729*block),1.,plate*4.841+warm*3.244)
       const stone=sat((flower+.211*warm+.317*body+.628*t-.864)*3.218)
       hue=mix(hue,0x707553,.513*stone)
       const value=.903+.209*rand()+.052*plate+.098*age+.071*cloud
       const stains=sat(.085+.447*t+.342*flower+.491*wash(i*.574,j*.236,patchSeed+392))
       const stainDust=mix(0x5c503c,0x686a41,.418+.466*age)
       // The two lips on a seam meet the neighbouring pan at a shared
       // location. A hairline crack here becomes a dark dotted line at
       // lower resolution. A few deep overlaps survive in the coarse strip.
       const shared=j/bands,edgeY=y+rise*joint(shared,arced)+(basic?.076:.028)
       const edgeZ=s*(D*shared+(j===bands?.081:0))
       if(j%2===0||j===bands){
          list.push(p.v)
          if(jt&&(large||sections))list.push(p.v+side)
       }
       for(let pass=0;pass<=(jt?1:0);pass++){
         if(!j||pass||!jt&&!large){
           pigment=hue
           dye=value
         }
         for(let u=0;u<side;u++){
           const [a,b,nx,shade]=profile[u]
           const boundary=u===0||u===side-1
           const px=x+span*a+(boundary?0:(tilt*.043+.032*warm)*sin(t*PI))
           const height=boundary?edgeY:offset+b*v
           const front=jt&&!pass
           const low=jt&&pass
           const pan=basic?1.-2*abs(a):sat((abs(a)-.143)*5.012)
           const lip=front?(.021+.011*warm+.009*rand())*(.93+.516*pan):0
           const h=height+lift(abs(px/W),boundary?shared:t)+lip
           const d=low?.817+.084*age:front?1.022+.064*age:1
           const roll=basic?.861:large?.511+.116*age:.727
           const section=front?.114+.151*pan:low?-.066:.0
           const inscribed=boundary?0:sin(4.03*i+2.*t)*.072
           const glaze=mix(pigment,stainDust,pan*stains*.593)
           const id=p.point(px,h,(boundary?edgeZ:z)+s*(front?.021:low?-.013:0),
             nx*roll+.082*warm+inscribed,low?.963:1,slope+s*(.057*age+section),glaze,dye*shade*d)
           if(u&&j)p.grid(id,side)
         }
       }
     }
     // Use the existing surface vertices at a coarser spacing during
     // distant or integrated motion. No second copy of the vertex data.
     for(let j=1;j<list.length;j++)for(let m=1;m<shape.length;m++){
       const a=list[j-1]+shape[m-1],b=list[j-1]+shape[m],u=list[j]+shape[m],v=list[j]+shape[m-1]
       p.coarse.push(a,b,u,a,u,v)
     }
     if(!large){
       const h=y+lift(abs(x/W),1)+.012
       const point=(dx,dh)=>p.point(x+dx*pitch,h+dh,(D+.092)*s,0,.201,s,pigment)
       const a=point(-.234,.029),b=point(0,.107),u=point(.234,.03),v=point(0,-.063)
       p.quad(a,b,u,v)
     }else{
       const h=y+lift(abs(x/W),1)+.054
       const site=stand(g,x,s*(D+.081+.023*tilt),s>0?0:PI,h+h0,min(1.267,span/.276))
       g.work.shuimuTileEnds.push(site)
     }
   }
 }
}
// A few leaves settle in the low pans. Short dark lichen flecks cling to
// damp corners and around the face of the drip moulding, without flattening
// the light along a roll. Autumn and snow thin the loose leaves separately.
function weathering(g,rand,h,W,D,n,c,long){
 const p=g.work.lichen,q=g.work.fallen
 const pitch=(2*W-.245)/n,span=round(W*(long?1.565:.677))
 const leaf=[0xbd783b,0xe9b65b,0xeda136,0xec812f,0x994a2d]
 for(let j=0;j<span;j++){
    const s=rand()>.5?-1:1
    const r=rand()
    const course=round((r<.51?rand()*.061:r<.742?.958+rand()*.042:rand())*n)
    const u=Math.min(n-1,Math.max(1,course))
    const run=D*(.586+.392*rand())
    for(let k=0;k<6;k++){
       const x=(u-n*.5)*pitch+(rand()-.5)*pitch*.282
       const y=Math.min(D-.083,run+rand()*.611-.305)
       const z=s*y,T=y/D,dT=(h(x,T-.01)-h(x,T+.01))/(.02*D)
       const loose=rand()>.627
       const L=loose?.091+rand()*.063:.046+rand()*.057,wide=L*(loose?.496:.353)
       const a=(rand()-.5)*1.133
       const b=h(x,T)+(loose?.084:.057)
       const pigment=loose?leaf[Math.floor(rand()*leaf.length)]:mix(c,0x767c43,.384+.373*rand())
       const order=.162+.718*rand(),glaze=rand()
       const vertex=(l,w,d)=>{
          const px=x+l*L*Math.sin(a)+wide*w*Math.cos(a),v=l*L*Math.cos(a)-wide*w*Math.sin(a)
          const pz=z+s*v,py=b-dT*v+(w===0?.004:.011)
          const color=tint(pigment,d)
          return loose?q.leaf(g,px,py,pz,w*.134,1,s*dT,color,18,.914,.968,order,glaze)
            :p.vertex(g,px,py,pz,w*.171,1,s*dT,color,8)
       }
       const e=vertex(-1,.0,.875),b1=vertex(.124,1,1.031),c1=vertex(.76,.0,1.091),a1=vertex(-.341,-1,.97)
       if(loose)q.quad(e,b1,c1,a1)
       else p.quad(e,b1,c1,a1)
    }
 }
}
export function roof(g,w,d,y,rise,opts={}){
 const {arc=true,flip=.151,large=false,style='tube',side=true,sub=0,cap=.157,
    c=0x797982,edge=0xa6a29a,rim=0x9a968f,beams=large,timber=false}=opts
 const W=w*.5,D=d*.5
 const rand=random(round(w*109+d*137+g.x*492+g.z*17))
 const b=rand()*31.9, hue=tint(c,1,rand()*4.35-2.11)
 const lift=(k,t)=>{const q=k*k;return flip*q*q*q*(.317+.683*t*t)}
 const h=(x,t)=>y+rise*joint(t,arc)+lift(abs(x/W),t)
 const pitch=style==='small'?.311:large?.374:.356
 const nt=max(6,round((w-.245)/pitch))
 const xy=(x,t,s)=>[x,h(x,t),t*s*D]
 const bands=arc?[0,.051,.151,.299,.495,.736,1]:[0,.138,.395,.713,1]
 const sections=max(4,round(w/(large?2.453:3.654)))
 const xs=[-W,...Array.from({length:sections-1},(_,k)=>(k+1-sections/2)*w/sections),W]
 for(const s of directions){
   for(let i=1;i<xs.length;i++){
     const x=xs[i-1],X=xs[i],tone=tint(hue,.924+.084*rand())
     // The lower continuous shell is visible in the distance and through
     // the joints. Shape and eave remain unchanged at every distance.
     for(let j=1;j<bands.length;j++){
       const a=bands[j-1],t=bands[j]
       const dye=tint(tone,.928+.076*rand(),rand()*5.-2.2)
       g.quad(xy(x,a,s),xy(X,a,s),xy(X,t,s),xy(x,t,s),dye,'roof')
     }
     const skirt=(x,dy,dx=0)=>[x,h(x,1)-dy,s*(D-dx)]
     g.quad(skirt(x,0),skirt(X,0),skirt(X,.157),skirt(x,.157),rim,'roof')
     g.quad(skirt(x,.156),skirt(X,.156),skirt(X,.219,.831),skirt(x,.219,.831),ink.blood,'wood')
   }
   // Red fascia below pale edge. Alternating painted rafter ends are
   // intentionally a little wider than scale for a 19 m close view.
   g.frame(0,0,s===1?0:PI,()=>{
     g.box(0,y-.332,D-.268,w-.063,.19,.367,0x87382b,0,'wood')
     if(beams)g.detail(()=>{
       array(nt,(w-.28)/nt,(x,i)=>{
         const height=y-.272+.448*lift(abs(x/W),1)
         front(g,x,height-.057,D-.054,.127,.13,i%2?0x265f69:0x346a6a)
         front(g,x,height-.048,D-.047,.098,.103,0xe7bc67)
         front(g,x-.015,height-.024,D-.04,.049,.071,0x426365)
       })
     })
   })
   if(opts.junction)continue
   for(const f of directions){
     let prev
     for(const t of bands){
       const X=f*W,l=max(0,t-.73)
       const H=h(X,t),Z=t*s*D
       const edge0=[X,H,Z],end=[X+f*.009,H+cap+.641*l*l,Z]
       if(prev){
          const [px,pe]=prev
          // The gable's sunken brick panel ends just short of the fascia.
          if(side){
            const short=side===true?.01:side
            const edgeQ=([x,h,z])=>[x-f*short,h,z]
            const floor=([x,h,z])=>[x-f*short,y-.277,z]
            g.quad(edgeQ(px),edgeQ(edge0),floor(edge0),floor(px),timber?0x77352a:mix(ink.brick,c,.36),timber?'wood':'brick')
            g.quad(px,edge0,edgeQ(edge0),edgeQ(px),ink.char,'stone')
          }
          const enter=([x,h,z])=>[x-f*.192,h,z]
          g.quad(enter(pe),enter(end),end,pe,edge,'stone')
          g.quad(px,pe,end,edge0,rim,'stone')
          g.quad(enter(px),enter(pe),enter(end),enter(edge0),rim,'stone')
          g.detail(()=>{
             const high=([x,h,z])=>[x-f*.083,h+.021,z]
             g.beam(high(pe),high(end),.078,edge,6,'stone')
             if(large){
                const u=high(pe),v=high(end)
                const L=Math.hypot(v[1]-u[1],v[2]-u[2]),count=max(1,round(L/.731))
                const stop=(t,shift)=>[u[0]+shift,u[1]+t*(v[1]-u[1])+.007,u[2]+t*(v[2]-u[2])]
                for(let j=0;j<count;j++){
                  const t=(j+.271)/count
                  g.beam(stop(t,-.102),stop(t,.101),.018,tint(rim,.72),4,'stone')
                }
             }
             if(large)g.beam([pe[0]+f*.011,pe[1]-.089,pe[2]],[end[0]+f*.011,end[1]-.089,end[2]],.026,tint(edge,1.21),5,'stone')
          })
       }
       prev=[edge0,end]
     }
     const [p,e]=prev
     const last=()=>[e[0]-.095*f,e[1]+.015,e[2]+.068*s]
     g.detail(()=>{
       g.box(e[0]-.088*f,p[1]-.154,e[2]-.014*s,.206,e[1]-p[1]+.16,.162,ink.ash,0,'stone')
       g.beam(last(),[e[0]-.093*f,e[1]+.029,e[2]+.151*s],.086,edge,7,'stone')
     })
   }
 }
 if(!arc){
   const rise0=y+rise
   g.box(0,rise0-.096,0,w+.018,.298,.268,edge,0,'roof')
   g.detail(()=>{
     g.box(0,rise0+.147,0,w+.087,.103,.319,rim,0,'stone')
     array(max(2,round(w/.84)),w/round(w/.84),(x,i)=>{
       g.box(x,rise0+.241,0,w/round(w/.84)-.013,.061,.284,tint(edge,.962+.068*rand()),0,'stone')
     })
     for(const s of directions){
       g.box(s*(W-.157),rise0+.117,0,.316,.236,.291,tint(edge,.908),0,'stone')
       g.box(s*(W-.15),rise0+.34,0,.242,.104,.167,edge,0,'stone')
     }
   })
 }
 if(sub===2)return
 rows(g,W,D,y,rise,arc,lift,nt,hue,rand,large,style,opts.sections)
 if(large||sub===0)weathering(g,rand,h,W,D,nt,hue,large)
 if(sub===0&&!large)snow(g,w,D,y,rise,arc,lift,b,nt,large)
}
