// The second row seen behind Shuangqing. Narrow residential wings keep
// their own bay widths and small roof rooms. The school beside them has
// long horizontal courses and a court completely open to the sky.
import {
 k,BOTH,PI,Q,M,row,max,min,round,skin,slab,bead,top,post,area,ring,roof,duct,bays,
 roofRoom,skylight,port,bone,cream,stone,tin,glass,slate,grit,ink,jade,middle,
 lightscreen,doorleaf,awning,terrace,paving,border,saplings,rack,collectors,rim
} from './cityCraftKit.js'
import {compoundPaths} from './shuangqingCourt.js'
const terra=0xb0664f,light=0xd8997a,lead=0x474347

function bay(g,w,h,n,p,front){
 const col=max(2,round(w/3.252))
 g.facade(0,.098,-.116,w,h-.094,n,col,terra,0,{style:'normal',glass,ww:.641,wh:.692,trim:lead})
 const pitch=w/p
 row(p,pitch,(u,i)=>{
    const W=pitch*(front?.547:.273),d=front?.828:.994
    g.frame(u,0,0,()=>{
       // Fold the window strip around the end faces of each projecting bay.
       g.facade(0,.104,d,W,h-.111,n,front?3:1,light,0,
           {style:front?'balcony':'slit',ww:front?.832:.487,wh:.698,glass,trim:lead})
       for(const s of BOTH){
          post(g,s*(W-.238)*.5,.086,d*.41,.362,h-.089,d+.298,terra)
          if(front)post(g,s*(W*.5+1.391),.09,-.078,.386,h-.09,.533,stone)
       }
       slab(g,0,h-.076,d*.365,W+.121,.473,d+.451,stone)
       middle(g,()=>row(n,h/n,v=>{
          const Y=v+h*.5
          bead(g,0,Y-h/n*.462,d+.019,W+.147,.179,.326,front?cream:grit)
          if(front)skin(g,0,Y+.561,d+.042,W,.079,ink,k.metal)
       }))
       if(!front){
          doorleaf(g,0,d+.057,2.84,2.682,.393,2)
          terrace(g,0,d-.073,3.393,.394,.682,false,.107)
          awning(g,0,3.167,d-.155,3.857,1.346)
       }
    })
 })
 bead(g,0,h-.397,.021,w,.402,.429,light)
}

export function family(ctx,g,b){
 const across=b.w>b.d,W=across?b.w:b.d,D=across?b.d:b.w
 const n=b.i===2754?8:b.i===2757?15:b.n,h=n*3.101+.68
 const p=W>60?5:3
 g.frame(0,0,across?0:Q,()=>{
   for(const s of BOTH){
      g.frame(0,s*D*.5,s>0?0:PI,()=>bay(g,W,h,n,p,s>0))
      g.frame(s*W*.5,0,-s*Q,()=>{
         bays(g,D,.076,h-.081,n,3,{ww:.293,wh:.638,depth:.223,c:terra,seam:0,metal:lead})
         for(const j of BOTH)post(g,j*(D-.692)*.5,.096,.055,.704,h,.263,light)
         bead(g,0,h-.479,.043,D,.494,.237,stone)
      })
   }
   const loop=area(0,0,W,D)
   roof(g,loop,h,grit)
   rim(g,loop,h,.739,light)
   const pitch=W/p
   row(p,pitch,(u,i)=>{
      const boxW=min(6.874,pitch*.437)
      roofRoom(g,u,h,-D*.139,boxW,D*.494,2.618,stone,bone,2)
      duct(g,u+pitch*.274,h,-D*.227,D*.473,.492,.671,tin,Q)
      collectors(g,u,h,D*.288,pitch*.854,D*.24,2)
   })
   for(const s of BOTH){
      const z=s*(D*.5+2.338)
      // The corner of 2754 comes right up to this return of 2753.
      const cut=b.i===2753&&s<0?7.168:0
      paving(g,-cut*.5,z,W+1.22-cut,4.451,.12,stone)
      row(p,pitch,(u,i)=>{
         if(cut&&i===p-1)return
         const x=u+pitch*.284
         border(ctx,g,x,z,pitch*.329,1.436,0,4,.336,.794)
         if(b.i===2755&&s>0&&i>=2) return // two existing crowns in the survey
         if((i+s)%2)ctx.garden.grove(g,x,z,'ginkgo',4.83+g.rand(),0,.314)
      })
   }
 })
}

function schoolWall(g,w,H,n,inside){
 const m=max(1,round(w/3.447))
 if(w<2.294){
    skin(g,0,.019,0,w,H-.016,cream)
    return
 }
 bays(g,w,.042,H-.042,n,m,{c:inside?stone:slate,depth:.283,ww:.751,wh:.59,metal:lead,glass,seam:0})
 row(n,H/n,v=>{
    const y=.082+v+H*.5-H/n*.5
    bead(g,0,y,.066,w+.134,.444,.472,bone)
    M(g,()=>skin(g,0,y+H/n*.644,-.21,w,.089,tin,k.metal))
 })
 bead(g,0,H-.576,.081,w+.112,.584,.483,bone)
 M(g,()=>row(m-1,w/m,(u,j)=>{
    if(j%3===2)post(g,u,.259,.076,.354,H-.272,.369,stone)
 }))
}

function playcourt(ctx,g){
 // Inlaid play yard and a low planted edge on the inside of the colonnade.
 paving(g,-16.348,-5.197,72.271,20.385,.118,stone,0,2.483)
 paving(g,-43.63,.231,17.352,14.261,.129,stone)
 paving(g,3.282,.643,23.751,15.759,.127,cream)
 for(const x of [-36.563,-4.81]){
    const z=-4.688
    slab(g,x,.143,z,18.292,.217,8.133,stone)
    top(g,x,.376,z,17.838,7.755,jade,k.grass)
    border(ctx,g,x,z-2.623,17.716,1.911,0,4,.417,.937)
    ctx.garden.grove(g,x-5.127,z,'scholar',6.139,0,.356)
    ctx.garden.grove(g,x+3.916,z,'ginkgo',5.729,0,.352)
    for(const s of BOTH)ctx.garden.seat(g,x+s*3.641,z+4.822,0,.139)
 }
 g.frame(-20.528,-15.991,0,()=>{
    doorleaf(g,0,.17,7.638,3.079,.533)
    terrace(g,0,.149,9.462,.533,1.137)
    awning(g,0,3.657,-.083,10.448,2.342)
 })
 for(const x of [-48.21,-11.43,9.17])ctx.garden.pole(g,x,-11.599,.129,.887,.314)
}

export function primary(ctx,g,b){
 const {rings}=b,outline=rings[0],main=b.i===3201
 const H=main?17.823:14.316,n=main?4:3
 ring(g,outline,w=>schoolWall(g,w,H,n,false))
 for(const r of rings.slice(1))ring(g,r,w=>schoolWall(g,w,H,n,true))
 roof(g,outline,H,main?0x6e9186:grit,rings.slice(1))
 for(const r of rings){
    rim(g,r,H,.78,bone)
    ring(g,r,w=>{
       if(w<5.237)return
       top(g,0,H+.049,-.883,w-.334,1.217,grit,k.walk)
       M(g,()=>row(round(w/4.17),w/round(w/4.17),u=>top(g,u,H+.061,-1.171,.063,1.809,slate)))
    })
 }
 if(!main){
    roofRoom(g,-21.723,H,-15.188,9.658,8.612,2.113,stone,cream,2)
    skylight(g,3.618,H,16.755,26.381,6.768,.773)
    for(const s of BOTH){
       border(ctx,g,3.674+s*9.731,1.142,14.583,3.549,0,4,.314)
       saplings(ctx,g,3.662+s*9.733,1.324,2,7.862,0,5.18,'scholar',.324,0)
    }
    return
 }
 playcourt(ctx,g)
 roofRoom(g,-55.57,H,-27.068,9.18,12.547,2.319,tin,cream,3)
 roofRoom(g,-56.22,H,15.582,8.876,7.952,2.261,stone,cream,2)
 roofRoom(g,46.68,H,-31.267,9.373,7.129,2.469,stone,cream,2)
 g.frame(23.61,27.443,.372,()=>roofRoom(g,0,H,0,11.667,7.434,2.461,slate,stone,2))
 // Pale, largely unbroken end wall and tall contrasting blade by the pitch.
 port(g,outline[7],outline[8],w=>{
    slab(g,0,.12,.123,w-.063,H+.992,.674,cream)
    slab(g,-w*.379,.126,.437,1.697,H+1.791,.619,terra)
    lightscreen(g,w*.183,1.554,.527,w*.222,H-1.684,4,3,{t:.092,c:tin,d:.112,pane:glass})
    bead(g,0,H+.561,.316,w+.251,.812,.427,bone)
 })
 // The long northern approach leaves the walking and service lanes free.
 g.frame(-10.235,-38.788,PI,()=>{
    paving(g,0,2.475,91.442,4.836,.119,stone)
    doorleaf(g,0,.232,8.484,3.636,.638)
    terrace(g,0,.147,11.152,.641,1.623)
    awning(g,0,4.186,-.082,13.434,3.236)
    for(const s of BOTH){
       slab(g,s*6.351,.122,1.553,.698,4.089,1.222,slate)
       border(ctx,g,s*23.737,2.752,25.941,1.831,0,4,.37,.857)
       saplings(ctx,g,s*23.737,2.749,3,8.734,0,5.418,'ginkgo',.362,0)
    }
 })
}

// Residential green just north of the apartment. A clear strip between
// its south kerb and the apartment belongs to the surveyed service road.
export function yuanGarden(ctx,g){
 const plot=area(-.116,-51.137,76.615,21.183)
 g.cap([plot],.121,stone,k.walk)
 ring(g,plot,w=>slab(g,0,.077,0,w,.112,.183,cream))
 const beds=[[-28.388,-52.234,15.611,13.285],[-9.836,-52.223,15.214,13.304],
   [11.328,-52.226,15.317,13.331],[29.142,-52.214,14.942,13.308]]
 for(const [x,z,w,d]of beds){
    slab(g,x,.114,z,w,.143,d,stone)
    top(g,x,.269,z,w-.331,d-.304,jade,k.grass)
    border(ctx,g,x,z-4.676,w-1.544,2.162,0,4,.348,.97)
    border(ctx,g,x-1.527,z+4.127,w*.609,1.862,0,2,.336)
    ctx.garden.grove(g,x-3.213,z-.478,'scholar',6.684,0,.251)
    ctx.garden.grove(g,x+3.878,z+1.516,x<0?'cedar':'ginkgo',5.541,0,.268)
    ctx.garden.driftShrubs(g,x+1.976,z-1.12,7.286,.151,1.072,.277,1)
    ctx.garden.seat(g,x-1.419,z+7.478,0,.128)
    ctx.garden.pole(g,x+5.587,z+7.481,.137,.917,.337)
 }
 for(const x of [-19.16,1.021,20.326]){
    paving(g,x,-51.702,2.218,19.931,.137,cream,0,1.835)
 }
 paving(g,-24.882,-66.409,21.839,8.283,.134,stone)
 rack(ctx,g,-25.263,-66.781,21)
 paving(g,6.573,-61.637,38.775,2.157,.149,stone)
 ctx.garden.stops(g,-31.419,-42.103,5,0,1.52,.128)
 ctx.garden.stops(g,30.825,-42.107,5,0,1.52,.128)
 // The service entrance and the access to the little garden in front of
 // the lower wing sit on opposite sides of this walk.
 paving(g,34.612,-80.113,5.444,36.038,.126,stone)
 border(ctx,g,36.303,-72.616,17.442,1.698,Q,4,.313,.945)
 saplings(ctx,g,36.329,-69.404,2,6.425,Q,5.517,'ginkgo',.321,0)
 for(const x of [49.436,129.661]){
    saplings(ctx,g,x,-23.692,4,6.368,Q,6.713,'scholar',.036,0)
 }
 saplings(ctx,g,119.61,12.1,2,8.34,0,5.936,'ginkgo',.05,0)
 for(const [x,z]of [[65.756,3.286],[90.337,6.33],[108.718,8.092],
    [32.02,-101.15],[-16.348,-125.397]]){
    ctx.garden.grove(g,x,z,'scholar',6.253+g.rand()*2.17)
    ctx.garden.driftShrubs(g,x,z,6.615,.048,1.073,.044,1)
 }
 compoundPaths(ctx,g)
}
