// 善斋. A single, very shallow porch, two square side lights and
// the pronounced vertical brickwork on the otherwise level street face.
import {
 PI,Q,BOTH,row,abs,tint,vary,level,middle,close,far,
 box,B,F,line,pane,flatRoof,plumbing,elevation,plinth,bead,band,trim,studs,
 nameplate,candle,lamp,flights,hatch,
 brick,steel,IRON,STONE,WOOD,DARK,GLASS
} from './memorialBrick.js'
import {y1,y2,y3,hallSash,bays,course,lintels} from './memorialHalls.js'
import {cooling} from './memorialLab.js'
import {taper,reserve,grated,stoneRun} from './memorialGround.js'
import {pathStones,paved,bench,edge} from './schoolBeds.js'

const w=60.907,d=12.539,half=d*.5,pitch=w/19,cornice=11.825
const orange=0xd58c61,cotta=0xb86647,rust=0x9e573c,apricot=0xe0a66f,
      stone=0xbba48a,ash=0x91867b,snow=0xe3c8a0,concrete=0xd3bea0,panel=0x61372c
function parapet(g,w){
 box(g,0,10.676,-.192,w,.951,.381,orange,brick)
 band(g,0,0,w,[
    [10.634,0],[10.68,.163,rust],[10.757,.205,0xa15639],[10.894,.209,cotta],
    [10.913,.122,orange],[11.437,.128,apricot],[11.511,.19,snow],
    [11.656,.229,0xc48b62],[11.71,.274,stone]
 ],orange,brick)
 box(g,0,11.659,-.067,w+.266,.156,.696,0xc9a780)
 middle(g,()=>{
    // A deep band of vertical headers immediately under the apron.
    studs(g,0,10.783,.241,w,.21,.123,.055,.148,0xc58960,brick)
    bead(g,0,11.719,.318,w+.397,.076,.098,0xdec296)
    F(g,0,11.147,.132,w,.019,0xb5784f,brick)
 })
}
function body(g,s,ivy){
 const W=s===1?w:d,n=s===1?19:4
 const windows=bays(n,W/n)
 elevation(g,W,.229,10.578,s===1?0xc07652:0xcb7d56,windows,[],hallSash)
 plinth(g,W,.515,stone)
 course(g,W,4.206,0xb76546)
 course(g,W,7.693,0xc68960)
 parapet(g,W)
 if(s===1){
    row(4,5*pitch,x=>plumbing(g,x,.179,.094,11.318,0xc3a986))
    for(const [x,y] of [[-7,y2],[-4,y3],[-4,y2],[1,y3],[3,y2],[7,y3]]){
       cooling(g,x*pitch,y-.796,.038,.935)
    }
 }else {
    for(const x of [-5.244,5.244])plumbing(g,x,.173,.118,11.221,0xb29279)
 }
 if(ivy)ivy.cover(g,4.432,.207,8.744,windows,{x:3.677,name:19,depth:.117,amount:.556,grade:.742})
 lintels(g,windows,0xae6043)
}
function street(g){
 // The down-facing ribs continue past both floor strips, rising almost
 // to the coping. They are most visible on the ends furthest from the door.
 const windows=bays(19,pitch,{grills:true,skip:(x,y)=>abs(x)<4.328&&y===y1})
 elevation(g,w,.11,10.71,orange,windows,[],hallSash)
 lintels(g,windows,0xba704b)
 course(g,w,4.208,cotta)
 course(g,w,7.687,0xc7845c)
 parapet(g,w)
 const W=(w-7.488)*.5
 for(const s of BOTH){
    g.frame(s*(w-W)*.5,0,0,()=>plinth(g,W,.517,stone))
    for(const m of [3.5,4.5,5.5,6.5,7.5]){
       const x=m*pitch*s
       bead(g,x,.419,.193,.434,10.854,.224,0xb96743,brick)
       bead(g,x,.422,.323,.185,10.955,.185,0xd0855c,brick)
       bead(g,x,.204,.334,.435,.405,.397,stone)
       middle(g,()=>{
          for(const v of BOTH)F(g,x+v*.086,.719,.339,.023,10.374,tint(cotta,.884),brick)
          bead(g,x,11.104,.33,.368,.312,.256,apricot,brick)
          bead(g,x,11.379,.392,.465,.107,.251,snow)
       })
    }
    plumbing(g,s*8.014,.17,.119,11.331,0xcdb89e)
    plumbing(g,s*27.266,.17,.131,11.367,0xd5b899)
 }
}
function bars(g,x,y,z,w,h){
 close(g,()=>{
    for(const s of BOTH)line(g,x-w*.5,y+(s>0?0:h),x+w*.5,y+(s>0?h:0),z,.033,.048,0x382929,IRON)
    bead(g,x,y,z+.021,.048,h,.054,0x42322b,IRON)
    bead(g,x,y+.49*h,z+.026,w,.037,.043,0x3e2f2c,IRON)
 })
}
function door(ctx,g){
 const y=.614,x=1.04,H=2.721
 F(g,0,y,.041,x*2,H,0x462e29,WOOD)
 trim(g,0,y-.084,.087,x*2+.145,H+.179,.132,panel,.127,WOOD)
 for(const s of BOTH){
    const u=.515*s
    B(g,u,y,.099,.983,H,.136,panel,.045,WOOD)
    for(const Y of [1.907,2.611]){
       const h=.549,w=.612
       pane(g,u,Y,.178,w,h,{wood:0x4c3027,high:0,bars:0,t:.045,glass:0x405256})
       bars(g,u,Y,.238,w,h)
    }
    middle(g,()=>{
       row(2,.362,t=>{
          trim(g,u+t,y+.166,.187,.311,.649,.079,0x784933,.041,WOOD)
          trim(g,u+t,1.531,.187,.308,.266,.054,0x74402f,.039,WOOD)
       })
       g.cyl(.079*s,1.658,.298,.022,.022,.458,0xc39152,6,IRON)
       for(const Y of [1.676,2.109])g.beam([s*.079,Y,.168],[s*.079,Y,.294],.024,0xd2a453,5,IRON)
    })
    const v=s*2.412
    pane(g,v,1.606,.035,.914,1.735,{wood:0x543128,high:.497,bars:0,t:.071,dim:.631})
    for(const Y of [1.619,2.48])bars(g,v,Y,.172,.84,.726)
    bead(g,v,1.532,.19,1.046,.108,.262,rust,brick)
    candle(ctx,g,1.479*s,2.704,.074,.731)
 }
 B(g,0,.088,.956,7.696,y-.086,2.157,concrete,.033)
 flights(g,0,1.989,6.643,.154,y,3,1.057,0xc7b295)
 for(const s of BOTH){
    const x=s*3.955
    B(g,x,.096,1.575,1.12,.535,2.885,stone,.023)
    B(g,x,.534,1.602,1.151,.166,2.914,concrete,.019)
    box(g,x,.661,1.009,1.056,2.874,2.167,cotta,brick)
    box(g,x,.66,2.307,1.101,2.87,.692,0xc87e55,brick)
    box(g,s*3.444,.65,1.471,.378,2.918,1.218,0xae5d42,brick)
    B(g,x,3.286,2.346,1.227,.186,.741,stone,.018)
    B(g,x,3.443,2.36,1.316,.134,.788,snow,.024)
    B(g,x,3.548,2.354,1.31,.082,.772,stone,.012)
    box(g,x,3.433,.867,1.151,.12,1.963,snow)
    if(s<0){
       nameplate(g,x,2.541,2.661,.891,.579,'',0x9c907f)
       nameplate(g,x,1.918,2.663,.875,.524,'',0xd0a158)
    }else{
       row(3,.543,h=>nameplate(g,x,2.016+h,2.657,.883,.517,'',0xe1bd73))
    }
 }
 B(g,0,3.384,1.425,9.245,.874,2.952,concrete,.043)
 B(g,0,4.054,1.389,9.46,.193,2.867,stone,.015)
 B(g,0,4.223,1.478,9.82,.167,3.031,0xe1d1bc,.031)
 B(g,0,4.369,1.441,9.613,.089,2.962,0xb9ab95,.013)
 g.flat(0,4.466,1.474,9.27,2.694,0x9d9183,0,STONE)
 middle(g,()=>{
    bead(g,0,3.394,2.921,9.173,.094,.135,0xdac7ac)
    row(7,1.201,x=>F(g,x,4.067,2.831,.021,.164,ash,STONE))
    row(3,2.496,x=>g.flat(x,4.477,1.471,.021,2.636,0x796e60,0,STONE))
 })
 for(const s of BOTH){
    const char=s>0?'善':'齋'
    g.sign(char,.842*s+.026,3.762,2.919,.57,.614,0x98785c)
    g.sign(char,.842*s,3.794,2.94,.549,.611,0x453632)
 }
 lamp(ctx,g,0,3.241,1.817,.481)
 g.threshold(0,.806,2.239,2.047,0,2.761)
}
function roof(g){
 box(g,0,10.492,0,w-.106,.718,d-.036,0xb48868)
 flatRoof(g,0,11.231,0,w-.43,d-.48,0x979285)
 const zinc=0xa6a090,stain=0x74695e
 // A broad, pale area in the orthophoto, with a single cross seam
 // visible above the entrance. Leave most of this low roof uninterrupted.
 box(g,0,11.242,0,.192,.103,d-.741,zinc,IRON)
 for(const s of BOTH){
    far(g,()=>box(g,s*15.126,11.22,0,29.822,.114,.186,zinc,IRON))
    const x=s*21.933
    hatch(g,x,11.185,-3.8,1.037,.86,.64,0x996c51)
    middle(g,()=>{
       for(const u of [-28.607,-14.211,-1.754,12.715,26.641])grated(g,u,s*5.321,11.255,.628,.298)
       row(12,2.396,u=>g.flat(u+s*15.095,11.245,.016,.024,d-.875,stain,0,IRON))
       for(const z of [1.913,3.802])g.flat(0,11.254,s*z,w-.891,.029,stain,0,IRON)
    })
 }
}
function screen(g,w){
 const n=Math.round(w/.553),p=w/n
 // A short porous red-brick screen behind the hedge. The holes in
 // four offset courses let the leaves behind them catch the sun.
 box(g,0,.117,0,w,.437,.268,cotta,brick)
 box(g,0,1.502,0,w+.108,.129,.354,orange,brick)
 far(g,()=>{
    for(let i=0;i<4;i++)row(n,p,x=>{
       const X=x+(i%2?.133:-.133)
       box(g,X,.543+i*.241,0,.291,.247,.231,vary(g,orange,.098),brick)
    })
 })
 level(g,-267,()=>F(g,0,.519,.134,w,.996,0x985937,brick))
 for(const s of BOTH){
    box(g,s*w*.5,.182,0,.376,1.412,.426,cotta,brick)
    box(g,s*w*.5,1.557,0,.424,.13,.509,0xd39065,brick)
 }
}
function court(ctx,g,bed){
 reserve(ctx,g,46,
  (x,z)=>x> -40&&x<35&&z> -9.863&&z<15.777+x*.025,
  (x,z)=>x> -40&&x<35.42&&z> -9.762&&z<16.123+x*.025,
  (x,z)=>abs(x)<33.82&&z> -9.379&&z<15.613+x*.025)
 const pavement=[[-35.835,5.996],[-35.941,14.800],[34.353,16.557],[34.778,6.015]]
 paved(g,pavement,.148,0xb8ac99,true)
 pathStones(g,0,-7.542,62.381,2.731,.148,0xaea48e,true)
 for(const s of BOTH){
    const x=s*32.64
    stoneRun(g,bed,[x,-8.269],[x,8.746],3.582,.122,0xb1a892,s>0?1:2)
    const p=s*21.572,z=11.143+p*.022
    taper(g,bed,p,z-.457,15.783,3.779,{y:.229,mass:.861,palette:s>0?1:2})
    g.frame(p,z+.654,.01,()=>screen(g,15.623))
    bed.trail(g,p,z+1.233,15.514,.021,.235,'grass',.536)
    bed.bank(g,[p-7.753,z+1.811],[p+7.441,z+1.944],.183,.135,s+1,.867)
    row(17,.913,u=>bed.hedge(g,'box',p+u,z+1.128+u*.022,.651,g.rand()*.87,.239))
    bed.bowl(g,s*4.987,8.71,'rose',.96,.179)
    bed.park(g,s*7.519,8.123,s>0?7:6,.029,.161,.703,143+s)
    bed.park(g,s*8.582,11.503,s>0?6:7,.193*s,.158,.707,73+s)
    bed.post(g,12.687*s,13.382+s*.319,0,1.076,.158)
    bed.bank(g,[5.369*s,7.206],[17.329*s,7.063],.176,-.316,1,.528)
    grated(g,s*2.736,10.794,.179)
    for(const n of [4.555,19.068,30.237])edge(g,[s*(n-3.081),15.533+s*n*.025],[s*(n+2.884),15.533+s*n*.025],.189,.186)
 }
 for(const [x,z,h,k] of [
   [-26.424,10.74,13.725,'plane'],[-20.839,9.401,8.781,'ginkgo'],[-15.358,10.233,11.85,'scholar'],
   [14.264,10.442,12.136,'plane'],[23.757,10.573,10.946,'plane'],[26.911,10.724,6.882,'apple']
 ])bed.tree(g,k,x,z,h,x*.24,0,.244)
 for(const [x,z,h,k] of [[-36.797,5.324,10.921,'scholar'],[-37.341,-3.336,9.847,'plane'],[-36.687,-7.888,7.375,'cedar']]){
    bed.tree(g,k,x,z,h,z*.378,0,.037)
    g.frame(x,z,Q,()=>bed.flowering(g,0,0,5.339,3.876,.041,2,.93))
 }
 pathStones(g,-36.269,12.156,7.608,2.186,.142,0xb1a58f)
 bed.post(g,-35.274,-4.939,0,.956,.054)
 bed.park(g,-31.688,-.773,6,Q,.153,.732,97)
 bed.park(g,31.939,2.514,4,-Q,.156,.752,213)
 bed.stone(g,-36.413,8.542,.861,-.182)
 bench(g,-31.864,9.748,-.782,.178)
}
export function shan(ctx,g,bed,ivy){
 g.frame(0,half,0,()=>{street(g);door(ctx,g)})
 g.frame(0,-half,PI,()=>body(g,1))
 for(const s of BOTH)g.frame(s*w*.5,0,-s*Q,()=>body(g,0,s<0?ivy:null))
 roof(g)
 court(ctx,g,bed)
}
