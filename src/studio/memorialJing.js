// 静斋. A long, pale block with a short transverse hall at the south
// end. The two distant sides in the period photographs are deliberately
// different: one broad row of room windows looks onto the garden.
import {
 Q,PI,TAU,BOTH,abs,row,tint,vary,level,close,middle,far,
 box,B,F,bead,trim,pane,segment,lamp,candle,flights,port,rect,face,reveal,elevation,
 plinth,plumbing,flatRoof,plenum,vertical,nameplate,
 brick,granite,steel,brown,coal,WOOD,STONE,IRON,DARK,GLASS
} from './memorialBrick.js'
import {reserve,taper,stoneRun,grated,plaquePost} from './memorialGround.js'
import {bench,paved,pathStones,edge} from './schoolBeds.js'

const pear=0xe0c3a7,cream=0xe5cdb1,rose=0xd7b69a,taupe=0xb09b84,rock=0xafa597,
      amber=0xc8af91,shade=0x998774,grain=0xc6ab92,woodBrown=0x4c403a
const west=-5.495,east=5.987,south=25.184,rear=17.603,back=-25.163
const long=rear-back,across=9.398,first=1.145,level2=4.813,level3=8.445,top=12.29
const sash={wood:woodBrown,sill:0,strip:0,high:.713,t:.089,kind:STONE,d:.242,opening:.066,shade:.211}
function plasterWall(g,w,windows,lines,c=pear,holes=[]){
 elevation(g,w,first-.014,top-first+.094,c,windows,holes,sash)
 const t=1.876,m=Math.max(2,Math.round(w/t))
 // Stacked grey footing slabs and three incised grooves stand in for
 // the elaborate stone aprons of the older science buildings.
 bead(g,0,.02,.051,w,first+.004,.154,rock)
 bead(g,0,first-.074,.077,w,.075,.131,tint(rock,1.103))
 middle(g,()=>{
    for(const [x,y,W] of windows)if(y>3){
       const edge=x+(x>0?1:-1)*W*.471
       const drop=.292+.357*abs(Math.sin(x*.414+y*.818))
       F(g,edge,y-drop,.009,.094,drop,tint(c,.914),STONE)
       F(g,x,y-.074,.007,W+.075,.071,tint(c,.877),STONE)
    }
    for(const y of [.431,.791])F(g,0,y,.059,w,.023,tint(rock,.743),STONE)
    row(m-1,w/m,x=>F(g,x,.068,.066,.019,first-.087,tint(rock,.78),STONE))
    for(const x of lines){
       F(g,x,first+.026,.007,.193,top-first-.127,tint(c,.916),STONE)
       row(3,.068,t=>F(g,x+t,first+.026,.015,.026,top-first-.128,tint(c,.78),STONE))
       F(g,x+.118,first+.041,.022,.043,top-first-.174,tint(c,1.058),STONE)
    }
 })
 // No tile fascia. The small pale step belongs to the parapet itself.
 box(g,0,11.684,-.135,w+.044,.679,.245,c)
 B(g,0,12.297,-.103,w+.084,.121,.334,cream,.022)
}
const midDoor=-long/14,wayIn=(back+rear)*.5-midDoor
function longElevation(ctx,g,s,ivy){
 const windows=[],lines=[],w=long,pitch=w/14
 row(14,pitch,(x,j)=>{
    for(const y of [level2,level3])windows.push([x,y,1.289,2.046])
    if(s>0){
       if(abs(x-midDoor)>pitch*2)windows.push([x,1.252,1.289,2.046])
    }else if(j%2===0)windows.push([x+pitch*.5,1.314,4.022,1.853,{bars:3,high:.774,strip:1,opening:0}])
    if(s>0||j%2===1)lines.push(x+pitch*.5-.064)
 })
 const doorW=2.131
 const cut=s>0?[rect(midDoor,1.132,doorW,2.312)]:[]
 if(s>0)for(const sign of BOTH){
    for(let i=0;i<3;i++)windows.push([midDoor+sign*(2.83+i*1.729),1.246,1.081,2.035,{opening:0}])
 }
 plasterWall(g,w,windows,lines,s>0?pear:0xd7bd9d,cut)
 if(s>0)g.frame(midDoor,0,0,()=>entrance(ctx,g))
 for(const x of [-18.332,6.103,18.326])plumbing(g,x,.104,.144,12.037,s>0?0xd6c9b2:0xb7a083)
 if(s<0){
    ivy.cover(g,4.121,.179,7.813,windows,{x:-13.681,name:61,depth:.108,amount:.391,grade:.814})
    for(const x of [-14.871,-2.833,8.547])plenum(g,x,3.799,.191,.849,.56,4)
 }
}
function entrance(ctx,g){
 // In the more recent, head-on views the glass hood is between two
 // groups of three narrow ground-floor windows on the long east wall.
 const base=.719,w=2.147,h=2.729,stone=0xb5aa96,roof=0xc3c1b5
 B(g,0,.141,.157,3.599,base-.142,1.502,0xada28f,.023)
 // The threshold is slightly proud of the stone plinth and covers
 // the central joints where the two rows of stone end at the door.
 F(g,0,base,.214,w,h,woodBrown,WOOD)
 pane(g,0,base+.06,.242,w-.136,h-.129,{wood:0x42372d,high:.824,bars:1,t:.092,dim:.247,glass:0x496062})
 trim(g,0,base,.257,w,h,.097,woodBrown,.092,WOOD)
 for(const s of BOTH){
    const u=s*1.433
    B(g,u,base,.177,.713,2.953,.632,stone,.019)
    B(g,u,.146,.666,.615,.682,1.107,rock,.032)
    B(g,u,.703,.668,.647,.152,1.161,stone,.022)
    B(g,s*1.667,base,.07,.219,3.452,.233,amber,.024)
    candle(ctx,g,u,3.108,.473,.818)
    middle(g,()=>{
       row(3,.601,y=>F(g,u,2.227+y,.503,.677,.016,0x988b78,STONE))
       g.cyl(s*.134,1.612,.398,.032,.036,.642,0xb29b79,6,IRON)
       for(const z of [.367,1.152])g.beam([u,3.285,.442],[s*1.667,3.751,z],.033,steel,5,IRON)
    })
 }
 B(g,0,3.458,.11,3.642,.618,.578,stone,.031)
 B(g,0,4.014,.076,2.286,.202,.495,stone,.017)
 B(g,0,3.84,.075,3.389,.245,.41,0x938674,.029)
 // Deep, segmented glass hood rising gently to the centre.
 const arc=(x,z)=>[x,4.155-.127*x*x,z]
 for(let i=0;i<8;i++){
    const x=(i-4)*.534,X=x+.534
    g.quad(arc(x,1.333),arc(X,1.333),arc(X,.331),arc(x,.331),0x9fa994,GLASS)
    segment(g,arc(x,1.346),arc(X,1.346),.094,roof,IRON)
    if(i%2===0)segment(g,arc(x,.328),arc(x,1.355),.05,steel,IRON)
 }
 segment(g,arc(2.136,.328),arc(2.136,1.355),.051,steel,IRON)
 B(g,1.433,1.778,.519,.544,1.034,.083,0x556366,.02,IRON)
 vertical(g,1.425,2.506,.566,.812,'靜齋',0x62ab99)
 flights(g,0,.874,2.991,.152,base,3,.951,0xb7a995)
 for(const s of BOTH){
    const x=s*1.737
    B(g,x,.112,1.359,.487,.599,1.178,stone,.023)
    B(g,x,.643,1.396,.544,.118,1.189,0xc3bba9,.015)
 }
 g.threshold(0,.977,2.332,1.472,0,h+.171)
 lamp(ctx,g,0,3.285,.601,.262)
}
function transverse(g){
 g.frame(0,south,0,()=>{
    const windows=[]
    row(6,across/3,x=>{for(const y of [1.252,level2,level3])windows.push([x,y,1.289,2.046])})
    plasterWall(g,across*2,windows,[-6.24,-3.08,0,3.09,6.22])
    for(const s of BOTH)plumbing(g,s*(across-.545),.094,.137,12.033,cream)
 })
 for(const s of BOTH){
    const u=s>0?east:west
    g.frame(s*across,(rear+south)*.5,-s*Q,()=>{
       const windows=[]
       row(2,3.421,x=>{for(const y of [1.252,level2,level3])windows.push([x,y,1.289,2.046])})
       plasterWall(g,south-rear,windows,[0],cream)
    })
    g.frame((s*across+u)*.5,rear,PI,()=>{
       const windows=[1.252,level2,level3].map(y=>[0,y,1.131,2.046])
       plasterWall(g,across-abs(u),windows,[],0xe1c8a9)
    })
 }
}
function litRoof(g){
 const slab=[[-across,south],[across,south],[across,rear],[east,rear],[east,back],[west,back],[west,rear],[-across,rear]]
 g.slab([slab],11.293,.349,0xc8b29d,STONE)
 flatRoof(g,(west+east)*.5,11.648,(rear+back)*.5,east-west-.229,long+.084,0x88847a)
 flatRoof(g,0,11.662,(rear+south)*.5,2*across-.212,south-rear-.208,0x878174)
 for(const s of BOTH){
    // A removable drain cover on each end of the narrow roof apron.
    for(const z of [-22.134,15.306,22.47])grated(g,s*4.822,z,11.678,.606,.303)
 }
 // The small dark panel and separate cluster of equipment are clearly
 // visible on the current roof. Their use is uncertain.
 B(g,-.827,11.598,-5.82,5.118,.492,3.39,0x918c82,.049)
 B(g,-.827,12.013,-5.82,5.179,.153,3.425,0x71675d,.032,IRON)
 g.flat(-.827,12.177,-5.82,4.976,3.238,0x41494c,0,DARK)
 middle(g,()=>{
    row(5,.843,x=>g.flat(-.827+x,12.187,-5.82,.069,3.279,steel,0,IRON))
    row(3,.849,z=>g.flat(-.827,12.189,-5.82+z,5.014,.061,steel,0,IRON))
    for(const x of [-2.562,2.283])box(g,x,11.788,4.226,.099,.12,6.699,0xb1ae9e,IRON)
 })
 for(const s of BOTH)for(const z of [3.075,5.551,8.025]){
    const x=s*1.168,y=11.673
    B(g,x,y,z,1.482,.586,1.246,0x9d988c,.046,IRON)
    B(g,x,12.214,z,1.576,.093,1.312,0xc1b9a7,.029,IRON)
    g.cyl(x,12.306,z,.476,.484,.092,0x666764,9,IRON)
    middle(g,()=>row(5,.144,t=>box(g,x+t,12.402,z,.054,.032,2*Math.sqrt(.202-t*t),rock,IRON)))
 }
}

function court(g,bed){
 // There are only six metres to the next building south of this end.
 // The stone apron turns east toward the street.
 const apron=[[-10.466,23.516],[-10.447,30.504],[1.069,30.677],[5.584,33.492],[14.457,33.703],[18.88,31.136],[18.23,25.135],[13.613,22.23],[6.723,22.112]]
 paved(g,apron,.161,0xc2b29b,true)
 edge(g,[-9.718,30.487],[.561,30.664],.22,.187)
 bed.bowl(g,-3.089,26.763,'rose',1.087,.172)
 bed.bowl(g,2.971,26.624,'coral',1.163,.17)
 bed.bowl(g,10.551,26.392,'marigold',1.264,.169)
 grated(g,-1.818,29.851,.177)
 grated(g,12.487,32.629,.177)
 bed.park(g,-6.339,26.807,7,.009,.182,.678,219)
 bed.park(g,7.74,26.965,5,-.134,.181,.715,411)
 bed.post(g,12.934,30.693,0,.991,.169)
 for(const [x,z,h,k] of [[-9.214,28.373,8.593,'cedar'],[-5.584,29.639,5.873,'ginkgo'],[9.916,30.117,9.214,'cedar']]){
    taper(g,bed,x,z,2.358,1.427,{mass:.684,palette:1})
    bed.tree(g,k,x,z,h,x,0,.224)
 }
 bed.bank(g,[2.982,27.588],[9.111,28.101],.188,-.493,0,.589)
}
function yard(ctx,g,bed){
 reserve(ctx,g,45,
  (x,z)=>x> -13.649&&x<19.784&&z> -28.326&&z<(x>0?33.624:30.766),
  (x,z,r)=>x> -14.683&&x<19.346&&z> -28.485&&z<33.576||
      x>19&&x<32.65&&abs(z-wayIn-(x-east)*.321)<2.973+.411*r,
  (x,z)=>x> -14.225&&x<19.536&&z> -27.518&&z<32.781)
 court(g,bed)
 // The road-side photograph shows a long curb planting strip bounded by
 // grey flags, bicycle parking against the plinth and sparse grass below.
 const eastFoot=[[5.672,-27.426],[5.721,18.251],[9.932,24.726],[18.289,26.287],[17.907,3.864],[17.422,-20.058],[17.181,-27.289]]
 paved(g,eastFoot,.144,0xafa799,true)
 for(const [z,d] of [[-14.102,18.786],[11.046,14.908]]){
    taper(g,bed,15.598,z,d,2.458,{a:Q,y:.277,palette:3,mass:.583})
    bed.trail(g,15.116,z,d-.581,Q,.283,'grass',.66)
 }
 for(const [x,z,k,h] of [
   [15.646,-21.681,'cedar',10.611],[15.317,-17.451,'cypress',8.483],
   [15.397,-12.247,'cedar',11.277],[15.687,-8.165,'plane',7.979],
   [15.426,9.293,'ginkgo',5.921],
   [15.758,12.817,'cedar',8.374],[15.489,16.531,'plane',10.849]
 ])bed.tree(g,k,x,z,h,z*.354,0,.283)
 for(const [z,n] of [[-19.646,3],[-12.483,7],[-5.553,6],[5.258,8],[13.438,4]]){
    bed.park(g,7.574,z,n,Q,.15,.681,n+52)
    grated(g,9.47,z-.351,.157,.698,.346,Q)
 }
 bed.post(g,14.151,-13.694,1,1.11,.147)
 bed.post(g,14.179,12.014,1,1.092,.15)
 bench(g,13.583,9.411,Q,.151)
 plaquePost(g,'静斋',10.248,wayIn-3.329,-Q)
 edge(g,[17.319,-26.537],[18.452,24.858],.187,.182,0xa09786)
 pathStones(g,.058,-27.022,21.216,3.974,.147,0xb3a793,true)
 stoneRun(g,bed,[-11.115,-27.123],[-11.166,28.71],2.626,.151,0xb8a890)
 for(const [z,d,p] of [[-20.638,8.341,1],[-6.361,14.669,2],[9.372,13.214,0]]){
    g.frame(-7.744,z,Q,()=>bed.flowering(g,0,0,d,3.536,.041,p,1.074,p+131))
    bed.trail(g,-9.229,z,d,Q,.055,'violet',.826)
 }
 for(const [z,h,k] of [[-21.334,8.638,'ginkgo'],[-10.883,9.199,'scholar'],[-4.143,6.778,'apple'],[6.217,9.113,'cedar'],[13.976,6.957,'apple']]){
    bed.tree(g,k,-8.134,z,h,z*.741,0,.051)
 }
 bed.post(g,-9.507,-7.97,0,.889,.053)
 bed.post(g,-9.71,14.117,0,.969,.058)
}
export function jing(ctx,g,bed,ivy){
 for(const s of BOTH)g.frame(s>0?east:west,(rear+back)*.5,-s*Q,()=>longElevation(ctx,g,s,ivy))
 g.frame((east+west)*.5,back,PI,()=>{
    const windows=[]
    row(3,3.451,x=>{for(const y of [1.252,level2,level3])windows.push([x,y,1.289,2.046])})
    plasterWall(g,east-west,windows,[-1.684,1.676],0xd8be9f)
 })
 transverse(g)
 litRoof(g)
 yard(ctx,g,bed)
}
