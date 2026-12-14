// Shuangqing Plaza. The three tall bars carry the full-height stone comb.
// Building 1 is the low three-storey shopfront along Shuangqing Road.
import {
 k,BOTH,PI,Q,TAU,M,L,row,level,cos,sin,max,round,abs,box,skin,slab,bead,top,post,tint,
 vary,area,ring,roof,duct,roofRoom,skylight,bone,cream,stone,iron,tin,glass,slate,grit,
 ink,middle,glazing,fins,lightscreen,doorleaf,awning,terrace,paving,border,saplings,
 rack,fanbank,rim
} from './cityCraftKit.js'

const base=4.633,h=57.573,n=14,pitch=(h-base)/n
const seal=0xd6c6aa

// Two alternating widths are visible in the photograph. The projecting
// edge and the dark gasket behind it give each pair a different afternoon
// shadow. Thin opening lights sit in the glass plane, behind the fin.
function elevation(g,w,end,entrance){
 const count=round((w-1.21)/(end?1.752:1.786)),p=(w-1.21)/count
 const width=p*count
 const H=h-base
 g.facade(0,base,-.484,w,H,n,count,0x444c51,0,{...glazing,glass:0x344f63,trim:ink})
 for(const s of BOTH){
    post(g,s*(w-.801)*.5,base,-.073,.81,H,.974,bone)
    M(g,()=>row(n,pitch,y=>skin(g,s*(w-.798)*.5,base+y+H*.5,.426,.793,.036,grit)))
 }
 row(count-1,p,(u,j)=>{
    const broad=j%3===1,c=broad?cream:bone
    const face=broad?.192:.354,span=broad?.488:.527
    skin(g,u,base,face,span,H,c)
    for(const s of BOTH){
       const x=u+s*span*.5
       g.quad([x,base,-.491],[x,base,face],[x,h,face],[x,h,-.491],tint(c,.74),k.wall)
    }
    M(g,()=>{
       row(n,pitch,v=>skin(g,u,base+v+H*.5,face+.008,span,.029,grit))
       if(j%3===1)skin(g,u,base,face+.019,.061,H,tint(c,.729))
    })
 })
 row(n-1,pitch,v=>skin(g,0,base+H*.5+v-.28,-.414,width,.631,0x5b6267,k.metal))
 middle(g,()=>row(n,pitch,v=>{
    const y=base+v+H*.5
    skin(g,0,y+.604,-.361,width,.081,iron,k.metal)
    skin(g,0,y-.964,-.37,width,.087,tin,k.metal)
 }))
 L(g,()=>row(count,p,u=>row(n,pitch,v=>{
    const t=g.rand()
    if(t>.112)return
    const y=base+v+H*.5+.639,w=p*.293
    const z=-.318+.234*g.rand(),a=[u-w,y,z],b=[u+w,y,z]
    const c=[u+w,y+.889,-.411],d=[u-w,y+.889,-.411]
    g.quad(a,b,c,d,tint(glass,1.17),k.dark)
    g.beam(a,b,.042,ink,4,k.metal)
    g.beam(b,c,.031,iron,4,k.metal)
 })))
 // A recessed shop window sits below the full height precast panels.
 const lightCount=max(3,round(w/5.86))
 lightscreen(g,0,.144,-.886,w,base-.144,1,lightCount*4,{c:iron,d:.211,t:.098,transom:true})
 row(lightCount+1,w/lightCount,(u,i)=>{
    const wing=i===0||i===lightCount,X=u+(i===0?1:i===lightCount?-1:0)*.194
    post(g,X,.098,-.319,wing?.399:.556,base-.098,1.22,stone,k.stone)
    slab(g,X,.103,-.305,wing?.432:.629,.352,1.266,slate)
 })
 top(g,0,base-.037,-.211,w+.841,1.416,grit)
 bead(g,0,base-.19,-.088,w+.704,.279,1.078,cream)
 bead(g,0,h-.38,-.039,w+.796,.671,.963,bone)
 if(entrance){
    const [caption,u]=entrance
    g.frame(u,0,0,()=>{
       terrace(g,0,-.488,12.366,.572,1.723,true,.143)
       doorleaf(g,0,-.146,8.463,3.344,.579,6)
       awning(g,0,3.886,-.252,10.603,3.392)
       for(const s of BOTH){
          slab(g,s*4.693,.528,2.637,.197,3.384,.206,iron,k.metal)
          slab(g,s*4.693,.143,2.637,.411,.437,.411,stone)
       }
       slab(g,-5.42,.559,.154,1.249,3.722,.368,slate)
       g.sign(caption,-5.42,2.953,.345,.951,1.248,bone)
       M(g,()=>row(6,.119,v=>skin(g,-5.421,1.807+v,.359,.741,.035,cream)))
    })
 }
}

function crown(g,b){
 const {i,w,d}=b,X=w*.5,Z=d*.5
 const outline=area(0,0,w,d)
 roof(g,outline,h,0xa39588)
 rim(g,outline,h,.898,cream)
 const core=i===2737?18.037:12.58
 roofRoom(g,-1.57,h,-4.61,core,10.067,3.538,stone,bone,5)
 for(const s of BOTH)g.frame(-1.57+s*core*.5,-4.61,-s*Q,()=>{
    skin(g,0,h+.314,.013,8.318,2.873,iron,k.metal)
    M(g,()=>fins(g,0,h+.319,.028,8.302,2.908,16,.217,.138,tin))
 })
 if(i===2737){
    // Row of cylindrical coolers on the southern edge of No. 2.
    slab(g,0,h,6.733,29.15,.844,4.11,slate,k.metal)
    row(8,3.579,x=>{
       g.cyl(x,h+.836,6.749,1.459,1.486,1.374,stone,14,k.metal)
       g.cyl(x,h+2.209,6.749,1.523,1.289,.4,cream,14,k.metal)
       g.cyl(x,h+2.608,6.749,1.137,1.098,.096,iron,14,k.metal)
       M(g,()=>row(5,TAU/5,a=>g.beam([x,h+2.71,6.749],[x+1.012*cos(a),h+2.709,6.749+1.012*sin(a)],.114,tin,4,k.metal)))
    })
    duct(g,0,h,3.281,30.21,.571,.772)
    for(const s of BOTH)duct(g,s*8.082,h,1.582,4.627,.746,1.023,stone,Q)
 }else{
    const steel=i===2738
    duct(g,10.155,h,-6.892,8.437,.927,.87)
    if(steel)fanbank(g,12.635,h,-.64,4,Q)
    else fanbank(g,10.436,h,-4.154,4,0,1.991,.758)
    row(3,5.841,u=>{
       slab(g,u,h,6.121,.647,.326,.744,cream)
       g.cyl(u,h+.323,6.113,.207,.174,.621,grit,7,k.metal)
       M(g,()=>g.cyl(u,h+.876,6.113,.334,.298,.207,stone,8,k.metal))
    })
 }
 // Narrow perimeter access path and a few separating strips on the planted
 // roof. The service rooms, louvres and pipe bends do not project over it.
 M(g,()=>{
    for(const s of BOTH){
       top(g,s*(X-1.08),h+.03,0,1.369,d-.716,slate,k.walk)
       top(g,0,h+.034,s*(Z-1.06),w-3.537,1.28,slate,k.walk)
       row(max(3,round(w/4.6)),4.2,x=>top(g,x,h+.024,s*(Z*.461),.062,Z*.818,slate))
    }
    for(const x of [-X+2.367,X-2.36])for(const z of [-Z+2.314,Z-2.32]){
       slab(g,x,h,z,.734,.268,.759,stone,k.metal)
       top(g,x,h+.28,z,.514,.516,iron,k.metal)
    }
 })
}
export function plazaTower(ctx,g,b){
 const {w,d,i}=b
 const number=i===2736?'3':i===2737?'2':'4'
 for(const s of BOTH){
    g.frame(0,s*d*.5,s>0?0:PI,()=>{
       const inside=s===(i===2738?-1:1)
       const u=i===2736?-1.591:i===2738?-.764:0
       elevation(g,w,false,inside?[number,u]:null)
       if(inside){
          paving(g,0,1.856,w+.684,4.231,.146,stone,0,2.101)
          border(ctx,g,-w*.5+3.444,2.143,5.523,2.321,0,4,.409)
          border(ctx,g,w*.5-3.751,2.127,5.883,2.351,0,5,.412)
          ctx.garden.pot(g,u+6.574,2.421,0,.156)
          ctx.garden.seat(g,-w*.5+3.27,3.634,0,.159)
          ctx.garden.pole(g,u-7.013,3.42,.148,.859,.331)
       }else{
          paving(g,0,1.029,w,2.362,.137,stone)
          doorleaf(g,0,-.244,4.27,3.118,.369)
          terrace(g,0,-.333,5.49,.374,.605,false,.141)
       }
    })
    g.frame(s*w*.5,0,-s*Q,()=>elevation(g,d,true,null))
 }
 crown(g,b)
}

function shops(g,w,front=false){
 const grid=max(1,round(w/8.182))
 const height=13.694,level=4.769
 lightscreen(g,0,.163,-.463,w,level-.16,1,grid*5,{t:.106,c:iron,transom:true})
 row(grid+1,w/grid,(u,j)=>{
    const end=j===0||j===grid
    post(g,u+(j===0?.269:j===grid?-.269:0),.137,-.081,end?.551:1.032,level-.141,.986,cream)
 })
 bead(g,0,level-.377,.061,w,.77,.822,seal)
 row(grid,w/grid,(u,j)=>{
    const span=w/grid-1.013
    if(span<.7)return
    lightscreen(g,u,level+.392,-.244,span,height-level-1.089,2,max(1,round(span/1.643)),
      {d:.109,t:.083,c:iron,r:.112,transom:true})
    for(const side of BOTH)post(g,u+side*(span+.501)*.5,level+.391,-.015,.518,height-level-.377,.738,seal)
    bead(g,u,level+4.03,.009,span+.015,.853,.608,seal)
 })
 bead(g,0,height-.714,.01,w,1.106,.714,seal)
 M(g,()=>{
    for(const y of [4.78,8.981,13.569])skin(g,0,y,.491,w,.037,grit,k.wall)
    row(max(1,round(w/1.42)),w/max(1,round(w/1.42)),u=>{
       for(const y of [4.398,8.814,13.292])skin(g,u,y,.495,.018,.495,grit,k.wall)
    })
 })
 if(!front)return
 for(const [x,title]of [[-24.923,''],[1.765,''],[25.211,'']]){
    doorleaf(g,x,-.093,6.251,3.349,.234,4)
    awning(g,x,3.923,-.102,7.211,1.312,title)
    terrace(g,x,-.362,7.573,.263,.373,false,.128)
 }
 // The bank occupies the north corner unit, with signs on both floors.
 for(const y of [4.22,12.195]){
    const w=y<5?16.486:19.142
    slab(g,25.043,y,.371,w,1.431,.354,stone)
    g.sign('中国民生银行',25.043,y+.749,.562,w*.63,1.263,ink)
 }
}
export function promenade(ctx,g,b){
 const loop=b.rings[0]
 ring(g,loop,(w,i)=>{
   if(i===1||i===2||i===0||i===3)shops(g,w,i===1)
   else skin(g,0,.034,-.015,w,13.739,stone)
 })
 roof(g,loop,13.694,tin)
 rim(g,loop,13.694,.766,bone)
 roofRoom(g,3.157,13.695,-34.024,7.125,12.296,3.537,stone,bone,3)
 fanbank(g,-3.726,13.695,-3.29,5,Q)
 duct(g,1.027,13.694,1.956,23.701,1.064,.984,slate,Q)
 skylight(g,4.128,13.694,18.931,13.36,3.99,.49,Q)
 g.frame(8.39,0,-Q,()=>{
    paving(g,0,.474,85.09,1.167,.121,stone)
    for(const s of BOTH)ctx.garden.stops(g,s*8.942,.731,3,0,1.874,.126)
 })
}

function marker(ctx,g){
 // The name is cut into a boulder by the north-east gate. Its side and
 // shoulder are faceted so it casts a recognisable shadow on the rail.
 const rim=[[-3.28,.456],[-3.193,1.082],[-2.413,1.816],[-1.621,2.091],[.067,1.979],
    [.862,2.16],[2.348,1.976],[3.029,1.333],[3.38,.463],[3,.188],[-2.847,.184]]
 const back=rim.map(([x,y])=>[x*.913,.167+(y-.167)*.947,-.732+.16*g.rand()])
 const fg=rim.map(([x,y])=>[x,y,.713-.059*abs(y-1.035)-.03*abs(x)])
 for(let j=0;j<rim.length;j++){
    const i=(j+1)%rim.length
    g.tri(fg[j],fg[i],[0,.989,.759],vary(g,stone,.083),k.rock)
    g.quad(fg[j],back[j],back[i],fg[i],vary(g,tin,.168),k.rock)
    g.tri(back[j],back[i],[0,1.012,-.804],vary(g,stone,.104),k.rock)
 }
 g.sign('双清大厦',0,1.18,.783,4.721,.936,ink)
 slab(g,0,.124,0,7.41,.271,2.73,grit)
 border(ctx,g,0,-1.79,8.46,1.882,0,5,.392,1.304)
 for(const s of BOTH){
    border(ctx,g,s*4.937,.028,2.836,2.538,0,4,.354,1.075)
    ctx.garden.hedge(g,'box',s*4.441,.387,1.534,0,.335)
 }
}

function railings(g,w){
 const n=max(1,round(w/2.9))
 slab(g,0,.083,0,w,.298,.382,grit)
 row(n+1,w/n,u=>post(g,u,.372,0,.122,1.09,.118,iron,k.metal))
 bead(g,0,1.413,0,w,.087,.083,iron,k.metal)
 M(g,()=>{
   row(n*9,w/(n*9),u=>post(g,u,.391,0,.039,1.028,.048,slate,k.metal))
   bead(g,0,.524,0,w,.081,.064,iron,k.metal)
 })
}

// The back lane runs from the bank to the outer edge of the north walk.
// Follow that turn with the kerb rather than running a square of paving
// over the asphalt. A short row of bollards closes the footway to cars.
function lane(ctx,g){
 const pts=[[1.42,-44.46],[16.21,-45.377],[37.2,-46.751],[41.5,-46.527],[49.4,-43.984]]
 for(let i=1;i<pts.length;i++){
    const [u,v]=pts[i-1],[x,z]=pts[i]
    g.quad([u,.123,v],[x,.123,z],[x,.123,-42.187],[u,.123,-42.187],stone,k.walk)
    g.frame((x+u)*.5,(v+z)*.5,Math.atan2(z-v,x-u),()=>{
       const w=Math.hypot(x-u,z-v)
       slab(g,0,.041,.061,w+.018,.133,.181,cream)
       M(g,()=>row(round(w/1.3),w/round(w/1.3),a=>top(g,a,.178,.064,.021,.183,grit)))
    })
 }
 // Only the unrecorded few metres between the round end of the drive
 // and the pedestrian paving are modelled as a stone drop-off.
 paving(g,9.46,-47.156,16.067,4.564,.107,grit,-.064)
 ctx.garden.stops(g,1.596,-46.653,4,Q,1.309,.125)
 // The old lane west of No. 3 terminates in the existing orchard. Keep
 // the road closed. The path alone continues to the side of the building.
 g.frame(-77.5,-34.1,-.414,()=>{
    paving(g,3.514,0,6.164,9.563,.117,stone,0,1.59)
    ctx.garden.stops(g,2.06,0,5,Q,1.579,.122)
    for(const s of BOTH){
       border(ctx,g,1.238,s*5.283,10.131,1.653,0,5,.319,.829)
       saplings(ctx,g,.577,s*5.321,2,5.866,0,6.171,'scholar',.325,0)
    }
    paving(g,16.764,-.088,21.771,2.456,.121,stone,0,2.572)
    ctx.garden.pole(g,6.795,-2.148,.127,.984,.366)
    ctx.garden.seat(g,9.101,-1.927)
 })
 g.frame(-50.663,-29.444,0,()=>{
    paving(g,0,0,3.968,33.195,.121,stone,0,1.983)
    for(const s of BOTH){
       border(ctx,g,-2.558,s*7.27,10.692,1.594,Q,4,.324,.832)
       ctx.garden.pole(g,-1.518,s*11.932,.128,.918,.341)
    }
 })
}

export function plazaWalks(ctx,g){
 // The trees of the old village occupy the western half of the court.
 // Follow the surveyed gaps with a paved walk, leaving those trees in situ.
 paving(g,-6.396,-33.547,15.788,44.334,.128,stone,0,3.076)
 paving(g,12.177,-13.713,45.948,6.393,.133,cream,0,2.347)
 paving(g,-28.725,-13.339,41.377,6.587,.135,stone,0,2.833)
 paving(g,31.439,-.159,8.067,37.572,.127,stone,0,3.18)
 paving(g,20.263,16.219,30.725,5.72,.139,stone,0,2.681)
 paving(g,1.534,-1.472,8.847,23.526,.137,stone,0,2.779)
 paving(g,5.821,.136,6.144,23.284,.122,stone)
 paving(g,-34.235,-48.519,38.702,14.422,.128,stone,0,2.842)
 paving(g,22.124,46.931,43.426,9.031,.137,stone,0,2.882)
 paving(g,5.264,31.672,4.374,26.747,.127,stone)
 // Narrow bands of shrubs surround the two existing stands of trees.
 border(ctx,g,-9.881,-31.608,20.026,2.523,Q,4,.325,1.046)
 border(ctx,g,-2.794,-29.911,18.641,2.826,Q,2,.363,.911)
 saplings(ctx,g,-2.894,-30.171,3,6.81,Q,6.946,'ginkgo',.356,0)
 for(const [x,z,w,d,a]of [[17.43,-10.736,18.821,1.862,0],[26.079,.456,19.543,1.736,Q],
     [17.411,12.481,17.623,1.674,0],[9.553,.078,19.668,1.732,Q],[-1.726,25.683,15.692,1.983,Q]]){
    border(ctx,g,x,z,w,d,a,4,.314,.953)
 }
 ctx.garden.seat(g,27.771,6.713,-Q)
 ctx.garden.seat(g,27.779,-5.347,-Q)
 ctx.garden.seat(g,15.438,13.826)
 ctx.garden.pole(g,27.799,.66,.141,.913,.337)
 ctx.garden.pole(g,-3.293,-18.004,.131,.926,.397)
 ctx.garden.pole(g,-47.547,-44.908,.137,1.011,.343)
 ctx.garden.pot(g,27.997,9.899)
 rack(ctx,g,-45.282,-46.221,11,PI)
 rack(ctx,g,-21.19,-46.227,14)
 rack(ctx,g,15.841,46.812,13)
 saplings(ctx,g,-32.552,-53.207,5,8.293,0,6.572,'scholar')
 saplings(ctx,g,28.449,49.911,5,7.443,0,5.789,'ginkgo')
 for(const s of BOTH)border(ctx,g,-32.918+s*11.59,-55.373,16.128,2.551,0,4,.382)
 g.frame(-32.549,-57.412,-.045,()=>railings(g,37.79))
 // Shopfront on the right, surveyed car lane at x=55 and sidewalk x=65.
 paving(g,61.047,-1.603,6.557,88.449,.127,stone,Q*.015)
 for(const z of [-35.84,-14.622,7.191,29.422]){
   border(ctx,g,61.521,z,15.243,2.434,Q,5,.377,.909)
   if(z<22)saplings(ctx,g,61.45,z,2,8.344,Q,5.732,'ginkgo',.338,0)
 }
 ctx.garden.pole(g,59.133,-22.392,.129,.998,.355)
 ctx.garden.pole(g,59.131,17.873,.129,1.029,.298)
 paving(g,24.628,-54.612,62.859,8.848,.129,cream,-.032,3.108)
 border(ctx,g,15.658,-56.545,28.716,2.014,-.047,4,.376,1.059)
 saplings(ctx,g,15.521,-56.544,4,7.653,-.047,5.961,'ginkgo',.338,0)
 g.frame(56.35,-47.941,-2.274,()=>marker(ctx,g))
 g.frame(32.064,-52.842,-.041,()=>railings(g,28.347))
 g.frame(47.156,-53.058,0,()=>{
   slab(g,0,.161,0,1.414,.412,1.413,slate)
   g.cyl(0,.56,0,.103,.052,10.831,tin,7,k.metal)
   g.cyl(0,11.373,0,.128,.043,.186,cream,8,k.metal)
 })
 lane(ctx,g)
}
