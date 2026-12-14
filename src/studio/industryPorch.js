// The 1983 corner in the alumni photograph. Both flights turn the same
// square landing. Each leaf runs behind the single freestanding pier.
import {
 Q,BOTH,k,M,L,row,skin,top,slab,bead,box,post,tint,ribbon,door,socle,
 downlight,title,air,segment,square,flagsLane,kerbstones,gutter
} from './techKit.js'
import {rainwater,roofline,ivory,smoke} from './industryKit.js'
import {margin} from './techGround.js'

const red=0x924e3f,sill=0xa69d90,ink=0x795852,porcelain=0xd5cec0,concrete=0xc9beb0
const cap=0xb3aca2,rail=0x9d9e91,screen=0x909789,trim=0x827b71
export const lower=4.129,upper=9.834

function grille(g,x,y,w,h){
 // Iron grilles on the old steel casements. Keep the bent centre
 // diamond and the much thinner vertical rods in the nearest cut.
 g.frame(x,0,0,()=>{
   const u=w*.5
   M(g,()=>{
      for(const s of BOTH){
         bead(g,0,y+(h-.06)*(s+1)*.5,.029,w+.124,.057,.063,rail,k.metal)
         post(g,u*s,y,.024,.054,h,.064,rail,k.metal)
      }
      bead(g,0,y+h*.62,.047,w,.049,.058,screen,k.metal)
   })
   L(g,()=>{
      const n=Math.max(5,Math.round(w/.228))
      row(n-1,w/n,a=>skin(g,a,y+.057,.054,.034,h-.094,screen,k.metal))
      for(const s of BOTH){
         for(const t of BOTH)segment(g,[0,y+h*.697+t*.266,.067],[.224*s,y+h*.697,.067],.035,rail)
      }
   })
 })
}
function panel(g,x,y,w,h,c,kind,pane=0){
 if(!pane){skin(g,x,y,0,w,h,c,kind);return}
 const margin=(w-pane)*.5
 for(const s of BOTH){
   const u=x+s*pane*.5
   skin(g,u+s*margin*.5,y,0,margin,h,c,kind)
   g.quad([u,y,0],[u,y,-.231],[u,y+h,-.231],[u,y+h,0],tint(c,.823),kind)
   top(g,x,y+(h-.046)*(s+1)*.5,-.071,pane,.342,sill)
 }
 ribbon(g,x,y,-.219,pane,h,pane>1.6?3:2,{casework:trim,glass:smoke,division:.713,bar:.069,opening:0})
 bead(g,x,y-.096,-.007,pane+.154,.107,.311,cap)
 grille(g,x,y,pane,h)
}
function brickStorey(g,w,n,window){
 const p=w/n
 skin(g,0,0,0,w,1.406,red,k.brick)
 skin(g,0,3.15,0,w,lower-3.15,red,k.brick)
 row(n,p,(x,i)=>panel(g,x,1.406,p,1.744,red,k.brick,window(i)*.977))
 socle(g,w,.584,0x8b766b)
 M(g,()=>bead(g,0,lower-.14,.038,w,.102,.183,0xab7360,k.brick))
}
function blockStorey(g,w,n,window){
 const p=w/n,Y=5.788,H=1.934
 skin(g,0,lower,0,w,Y-lower,porcelain)
 skin(g,0,Y+H,0,w,upper-Y-H,porcelain)
 row(n,p,(x,i)=>panel(g,x,Y,p,H,porcelain,k.wall,window(i)))
 for(const y of [Y,Y+H]){
    skin(g,0,y-.027,.015,w,.051,0x827d76)
    M(g,()=>skin(g,0,y+.022,.014,w,.028,0xe1dacd))
 }
 row(n-1,p,x=>skin(g,x,lower,.016,.042,upper-lower,trim))
 roofline(g,w,upper,porcelain,{up:.175,drop:.047,edge:cap,depth:.181})
}
function landing(ctx,g){
 const t=ctx.garden,base=.641,east=-3.817,west=.117,left=-3.942,right=.028
 const frame=0x979993
 // The glass doors turn through ninety degrees into a fixed sidelight.
 g.frame(-2.106,-1.494,0,()=>{
    door(g,0,base,0,2.514,2.497,{n:2,trim:frame,glass:0x536e75,sash:0x714040,light:true})
    ribbon(g,0,3.121,0,2.543,.774,2,{glass:smoke,casework:frame,opening:0,division:0})
    for(const s of BOTH)post(g,s*1.247,base,.036,.098,3.322,.103,frame,k.metal)
    g.threshold(0,.006,2.424,1.228,0,3.936)
 })
 g.frame(-.861,-2.653,-Q,()=>ribbon(g,0,base,0,2.379,3.258,2,{casework:frame,glass:smoke,division:.769,opening:0}))
 slab(g,-3.681,base,-.831,.572,3.519,1.962,concrete)
 slab(g,-.262,base,-.246,.539,3.492,.517,ivory)
 slab(g,-.432,.16,east,.883,lower-.154,.423,red,k.brick)
 skin(g,-2.003,.16,east,3.917,lower-.154,red,k.brick)
 box(g,-1.947,3.873,-1.832,4.156,.264,4.057,concrete)
 bead(g,-1.947,3.854,.199,4.186,.089,.075,sill)
 bead(g,.089,3.851,-1.815,.118,.089,4.012,sill)
 M(g,()=>{
    // Dark underside at the square turn. The glazed door and the one
    // light pier stand proud of this recess in the entrance photograph.
    top(g,-1.859,3.859,-1.841,3.837,3.811,0x8f8070)
    for(const v of [-.68,-2.881])bead(g,-1.866,3.802,v,3.896,.064,.118,0xafaa9d)
 })
 downlight(ctx,g,-2.311,3.891,-.572,.379,.113)
 downlight(ctx,g,-.537,3.89,-2.914,.274,.128)
 // Three shallow treads, projecting beyond both edges of the landing.
 for(let i=0;i<3;i++){
    const u=west+.157+i*.337,v=right+.274+i*.336
    const h=base-i*.162,w=v-left,d=u-east
    slab(g,(v+left)*.5,.117,(u+east)*.5,w,h-.144,d,sill)
    box(g,(v+left)*.5,h-.048,(u+east)*.5,w+.063,.066,d+.061,0xd0c8b9)
    M(g,()=>{
       skin(g,(v+left)*.5,h-.101,u+.005,w,.054,0x736e67)
       row(3,w/4,a=>top(g,(v+left)*.5+a,h+.025,u-.118,.024,.286,sill))
    })
 }
 top(g,-1.762,base+.026,-1.587,3.788,3.688,0x9e6756)
 M(g,()=>{
   row(4,.79,u=>top(g,-1.762+u,base+.039,-1.587,.029,3.681,0x82513e))
   row(4,.78,u=>top(g,-1.762,base+.041,-1.587+u,3.781,.031,0x82513e))
 })
 // The two-line plate is inset in the short brick return.
 g.frame(-.023,-2.247,-Q,()=>{
    skin(g,0,.128,-.079,2.637,3.987,red,k.brick)
    bead(g,0,2.101,-.053,1.146,.674,.088,ivory)
    title(g,'清华大学',0,2.615,.006,.676,.146,ink)
    title(g,'加速器实验室',0,2.428,.006,.933,.16,ink)
    L(g,()=>title(g,'一九八三年',.162,2.237,.006,.489,.078,ink))
 })
 // Exposed brick planter on the north side of the steps.
 slab(g,-4.878,.119,1.074,1.812,.772,1.865,red,k.brick)
 top(g,-4.878,.901,1.074,1.522,1.631,0x795945)
 t.hedge(g,'spiraea',-4.871,1.146,1.137,.395,.911)
 t.trail(g,-4.871,1.383,1.306,0,.889,'rose',.718)
 t.drift(g,-4.764,2.445,.163,.347,.999,1)
}
export function octEntrance(ctx,g){
 // Local x runs south on the west wall and west to east on the return.
 g.frame(6.426,25.546,Q,()=>{
    landing(ctx,g)
    g.frame(-6.058,0,0,()=>blockStorey(g,12.116,3,j=>j<2?1.406:0))
    g.frame(-8.029,0,0,()=>brickStorey(g,8.174,2,()=>1.406))
    rainwater(g,-7.091,upper,.154,rail)
    rainwater(g,-7.251,upper,.156,rail)
 })
 g.frame(6.426,25.546,0,()=>{
    const w=23.644
    g.frame(w*.5,0,0,()=>blockStorey(g,w,6,j=>[1.951,1.872,0,1.745,1.881,1.417][j]))
    g.frame((w+3.817)*.5,0,0,()=>brickStorey(g,w-3.817,5,j=>j===2?0:1.802))
    air(ctx,g,.563,6.494,.057,0,.912)
    rainwater(g,7.867,upper,.187,rail)
    rainwater(g,19.741,upper,.187,rail)
 })
}
export function octGate(ctx,g){
 const t=ctx.garden
 square(ctx,g,16.081,27.174,32.244,3.347,.136,0xa99e8f,0,2.566)
 square(ctx,g,3.791,20.898,5.418,15.187,.143,0xc5b8a2,0,2.719)
 flagsLane(ctx,g,4.803,27.332,7.112,3.613,0,.157,0xcabca5)
 top(g,1.522,.161,20.638,.283,9.93,0x9f8973)
 top(g,3.364,.163,16.132,3.423,.219,0x9f8973)
 M(g,()=>{
    g.cyl(2.286,.151,26.927,.393,.394,.036,0x716d65,12,k.metal)
    row(5,.101,u=>top(g,2.286,.194,26.927+u,.443,.039,0x898578,k.metal))
 })
 gutter(g,3.174,23.674,5,Q,.169)
 // The low open gate points along the paved margin of the lane.
 g.frame(10.618,27.341,Q,()=>{
    for(const s of BOTH){
       slab(g,s*1.38,.133,0,.594,2.391,.548,red,k.brick)
       slab(g,s*1.38,2.486,0,.631,.093,.593,0x864435,k.brick)
       g.frame(s*1.119,-.036,s*Q,()=>{
          bead(g,.505,.333,0,1.022,.098,.072,0x474549,k.metal)
          bead(g,.505,2.284,0,1.022,.081,.072,0x474549,k.metal)
          M(g,()=>row(7,.158,u=>post(g,.512+u,.209,0,.044,2.214,.06,0x403e43,k.metal)))
       })
    }
 })
 t.cycle(g,11.936,26.399,.035,.159,2)
 t.cycle(g,14.019,26.611,.156,.164,3)
 t.cycle(g,4.875,16.787,Q+.168,.166,1)
 t.pole(g,.646,15.819,.122,.899)
 t.pot(g,5.204,14.464,.246,.154)
 kerbstones(g,[1.223,14.228],[1.223,25.544],.169,.186,cap)
 margin(ctx,g,-.964,20.814,9.321,3.889,Q,.989,2,{rocks:false})
 t.grove(g,-1.986,18.615,'scholar',7.672,1,.234)
 t.trail(g,.54,20.818,7.293,Q,.237,'salvia',1.006)
 t.fence(g,-1.183,26.617,4.433,0,.79,.026)
 kerbstones(g,[11.049,28.768],[29.957,28.768],.188,.142,sill)
}
