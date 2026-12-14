// 735 • Rectified around the passage that keeps the old north–south
// axis open. Its two southern pavilions frame the lawn and the passage.
import {
  atelier,Q,TAU,BOTH,row,k,sin,cos,M,box,bead,skin,slab,post,top,port,ribbon,downlight,lamp,plumbing
} from './sceneEastKit.js'
import {elevation,porch,air} from './sceneEastPanels.js'
import {
  terra,clay,ironGrey,stone,basalt,pearlGrey,glass,glassDark,hallFloor,lobby,eave,JX,front,back,
  offices,arcadeHead,innerCourt
} from './sceneEastScienceGallery.js'
import {scienceLawn} from './sceneEastScienceLawn.js'
import {scienceBowl} from './sceneEastScienceBowl.js'
import {mainRoofs} from './sceneEastScienceRoof.js'
import {laboratories} from './sceneEastScienceLabs.js'
const start=front-.581,end=back,C=4.311,B=hallFloor,coffer=9.226,shadeStone=0x997960
function passage(ctx,g){
 const D=end-start,z=(start+end)*.5
 g.frame(JX,z,0,()=>{
    const h=coffer-B
    box(g,0,coffer,0,2*C+.163,.421,D+.431,stone)
    box(g,0,.018,0,2*C+.311,B-.018,D+.101,0xb48364,k.pave)
    const topY=coffer-.404
    row(7,1.275,x=>box(g,x,topY,0,.198,.442,D,pearlGrey))
    row(9,D/9,u=>box(g,0,topY,u,2*C,.437,.188,pearlGrey))
    // The shallow projecting bays over the crossing are set into the
    // two side walls. Beneath them is a columned, shaded gallery.
    for(const s of BOTH)g.frame(s*C,0,s*Q,()=>{
       elevation(g,D,B,h*.539,1,{kind:'brick',c:clay,trim:ironGrey,
          glass:glassDark,n:4,ww:.706,wh:.743,recess:.94,plinth:.607})
       row(4,(D-2.727)/3,v=>{
          post(g,v,B,-.211,.774,h*.54,.904,terra,k.brick)
          slab(g,v,B,-.137,.819,1.089,1.096,stone)
       })
       elevation(g,D,B+h*.529,h*.477,1,{kind:'brick',c:clay,trim:ironGrey,glass,
          n:5,ww:.527,wh:.637,recess:.011})
       slab(g,0,B+h*.528,.219,D,.092,.638,clay,k.brick)
       box(g,0,B+h*.553,.371,2.787,1.119,.932,stone)
       for(const x of [-4.856,3.612])air(ctx,g,x,6.813,.076,0,.871)
       downlight(ctx,g,0,B+h*.553,.706,.322,.137)
       M(g,()=>{
          for(const x of [-3.328,3.336])slab(g,x,B+.052,-.248,2.332,.418,.743,basalt)
          bead(g,0,B+h*.573,.867,2.789,.088,.141,basalt)
       })
    })
    // A single hanging lantern, rather than a light at every beam.
    const y=coffer-2.048
    g.cyl(0,y,0,.362,.421,1.21,0xffd8a5,8,k.glow)
    for(const v of [y-.122,y+1.217])g.cyl(0,v,0,.449,.464,.127,ironGrey,8,k.metal)
    post(g,0,y+1.314,0,.104,1.108,.096,ironGrey,k.metal)
    M(g,()=>row(8,TAU/8,u=>post(g,.391*cos(u),y-.011,.391*sin(u),.046,1.275,.053,ironGrey,k.metal)))
    lamp(ctx,g,0,y+.16,0,.746)
    for(const v of [-4.499,4.537])downlight(ctx,g,0,topY,v,.491,.175)
    M(g,()=>{
       row(4,1.734,x=>top(g,x,B+.023,0,.074,D,stone,k.pave))
       row(6,2.149,z=>top(g,0,B+.027,z,C*2,.072,stone,k.pave))
    })
 })
 g.frame(JX,back,0,()=>{
    arcadeHead(g,2*C,B+2.786,1.337,1.032,lobby+1.211,clay,.417)
    const w=9.217-JX
    for(const s of BOTH){
       const x=s*(w+C)*.5
       slab(g,x,.026,-.841,w-C,lobby+1.828,1.687,terra,k.brick)
       bead(g,x,.111,.123,w-C+.137,B+1.024,.337,stone)
       bead(g,x,B+1.062,.116,w-C+.265,.201,.452,pearlGrey)
       for(const u of [-1,1])post(g,x+u*2.271,B+1.121,.104,.279,14.391,.442,clay,k.brick)
       ribbon(g,x,4.321,.113,1.591,3.116,2,
         {casework:ironGrey,glass:glassDark,division:.71})
       bead(g,x,4.147,.137,1.899,.186,.467,stone)
    }
    const topY=lobby+1.114
    offices(ctx,g,20.4,6,topY,eave-topY,3,{fins:false})
    slab(g,0,topY-.629,.311,6.217,1.079,1.653,stone)
    ribbon(g,0,topY+.459,.951,5.719,9.074,5,{rows:3,casework:ironGrey,glass,division:.724})
    for(const s of BOTH)post(g,3.053*s,topY+.431,.519,.374,9.081,1.344,pearlGrey,k.stone)
    box(g,0,eave-1.321,.521,6.427,1.357,1.241,pearlGrey)
 })
}
function southFront(ctx,g){
 // Oblique returns and two deep flat-topped wings frame the grass.
 const wall=(p,q,n,opts={})=>port(g,p,q,w=>{
    offices(ctx,g,w,n,.171,eave-.192,4,{aircons:opts.ac||0,decor:!opts.blank})
    bead(g,0,.089,.057,w,.799,.279,stone)
    if(opts.entrance)porch(ctx,g,0,.495,.913,4.628,3.311,4,ironGrey,glass,{depth:1.663,shade:stone})
    if(opts.reveal)for(const s of BOTH)plumbing(g,s*(w*.5-.296),.184,.183,eave-.584)
 })
 const edges=[
   [[-52.211,-.104],[-52.211,7.84],2], [[-52.211,7.84],[-42.834,18.297],4],
   [[-42.834,18.297],[-35.519,18.297],2], [[-35.519,18.297],[-35.519,20.857],1],
   [[-35.519,20.857],[-14.497,20.857],6,{ac:2,reveal:true}],
   [[-14.497,20.857],[-14.443,19.158],1], [[-14.443,19.158],[-11.911,19.158],1],
   [[-11.911,19.158],[-11.911,back],1],
   [[9.217,back],[9.217,20.608],1], [[9.217,20.608],[31.237,20.608],6,{ac:3,reveal:true}],
   [[31.237,20.608],[31.237,16.488],1], [[31.237,16.488],[37.779,16.787],2],
   [[37.779,16.787],[47.519,16.787],3],[[47.519,16.787],[50.239,13.981],1]
 ]
 for(const [p,q,n,opts] of edges){
   if(Math.hypot(q[0]-p[0],q[1]-p[1])>2.917)wall(p,q,n,opts)
   else port(g,p,q,w=>{
       skin(g,0,0,0,w+.093,eave,terra,k.brick)
       bead(g,0,eave-1.155,0,w+.118,1.173,.388,stone)
   })
 }
 for(const [u,z,w] of [[-25.103,20.861,20.761],[20.118,20.609,21.827]]){
    g.frame(u,z,0,()=>{
       row(6,w/6,x=>{
           const d=w/6
           box(g,x,13.643,.154,d-.616,1.027,.881,stone)
           M(g,()=>{
              bead(g,x,14.483,.636,d-.592,.222,.154,pearlGrey)
              for(const s of BOTH)post(g,x+s*d*.339,13.682,.608,.047,.844,.065,basalt,k.stone)
           })
       })
       for(const x of [-.322,.331])air(ctx,g,x*w,4.422,.216,0,.866)
    })
 }
 // Complete the shallow inset either side of the southern crossing.
 port(g,[-11.911,back],[JX-10.158,back],w=>skin(g,0,.027,0,w,eave,terra,k.brick))
}
export function scienceBuilding(ctx){
 const g=atelier(ctx,735)
 innerCourt(ctx,g)
 passage(ctx,g)
 southFront(ctx,g)
 mainRoofs(ctx,g)
 laboratories(ctx,g)
 g.emit()
 scienceBowl(ctx)
 scienceLawn(ctx)
}
