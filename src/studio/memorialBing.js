// 丙所. The north rooms are deeper in plan than the south range.
// A low, glazed veranda faces the courtyard. The only projection onto
// the street is at the west, close to the turnout in front of 甲所.
import {
 PI,Q,BOTH,row,tint,middle,close,far,box,B,F,bead,trim,line,port,
 elevation,plinth,eaves,joinery,flights,plumbing,rect,reveal,pane,lamp,candle,
 flatRoof,hip,gable,slope,ridge,segment,turn,plaque,brick,STONE,IRON,WOOD,GLASS
} from './memorialBrick.js'
import {oldBrick,greenbrick,grey,slate,stone,soot,timber,pale,metal,putty,
        guestWall,lodgeRoof,lodgeDeck,chimneyPot} from './memorialLodge.js'
import {reserve,taper,grated,stoneRun} from './memorialGround.js'
import {pathStones,paved,bench,edge} from './schoolBeds.js'

const rubbed=0xb79d80,cinder=0xa8937b,clay=0x847868,cedar=0x703d2b,red=0x934b34,
      green=0x526352,wood=0x543930,warm=0xc0a587,ash=0xa89c87
const N=-20.637,S=20.635,W=-15.823,X=-4.65,fore=-18.557,gateZ=-1.046
function pier(g){
 B(g,0,.427,0,.467,.214,.456,ash,.031)
 B(g,0,.619,0,.43,.123,.419,stone,.027)
 g.cyl(0,.733,0,.145,.176,2.928,cedar,10,WOOD)
 turn(g,0,3.443,0,[[0,.149],[.12,.153],[.133,.209],[.206,.209],[.227,.172],[.29,.195]],9,red,WOOD)
 B(g,0,3.713,0,.502,.117,.473,wood,.023,WOOD)
 middle(g,()=>{
    for(const s of BOTH){
       box(g,s*.32,3.812,0,.497,.119,.295,red,WOOD)
       g.beam([s*.098,3.463,0],[s*.539,3.872,0],.073,cedar,4,WOOD)
    }
    for(const y of [.757,3.367])g.cyl(0,y,0,.172,.17,.051,0xb58751,10,IRON)
 })
}
function gate(ctx,g){
 const w=8.654,y=.456,rise=2.793,door=rect(0,y,2.637,rise)
 const bays=[[-2.959,1.168,1.337,2.216],[2.959,1.168,1.337,2.216]]
 elevation(g,w,.042,4.104,rubbed,bays,[door],{sill:stone,strip:1,bars:1,wood,opening:0})
 reveal(g,door,.087,.584,0x806953,STONE)
 joinery(g,0,y,-.487,2.644,rise,cedar,0,2)
 trim(g,0,y,.119,2.827,rise+.124,.297,wood,.091,WOOD)
 for(const s of BOTH){
    g.frame(s*2.922,0,0,()=>plinth(g,2.831,.926,ash))
    g.stock.place(g,'bing-porch',pier,s*1.995,0,.911)
    box(g,s*1.998,3.878,.519,.224,.143,1.487,wood,WOOD)
    candle(ctx,g,s*1.658,2.894,.201,.761)
 }
 B(g,0,.129,.431,4.675,y-.127,1.458,stone,.027)
 flights(g,0,1.129,3.197,.149,y,2,.74,stone,.257)
 B(g,0,3.867,.539,4.826,.224,1.63,0x75533c,.029,WOOD)
 box(g,0,4.084,.511,5.214,.119,1.873,0x56463a,WOOD)
 // A modest sign under the eave. The form of the name board has not
 // survived in the available photos of the buildings in this grove.
 B(g,0,3.391,1.165,1.657,.653,.138,wood,.021,WOOD)
 trim(g,0,3.422,1.247,1.602,.589,.037,0xa1754b,.051,WOOD)
 plaque(g,'丙所',0,3.709,1.291,1.233,.505,0xd7bd85)
 g.threshold(0,1.441,2.855,1.477,0,3.034)
 lamp(ctx,g,0,3.486,.078,.329)
}
// A low roofed projection with carved brackets, paler on the sheltered
// side. The ridge of the brick house remains visible over its shoulder.
function west(ctx,g,bed,ivy){
 const y=4.92,doorL=gateZ-4.327,doorR=gateZ+4.327
 const opts={c:oldBrick,kind:'guest',water:2,wood:timber,decor:1.559}
 guestWall(ctx,g,ivy,[W,N],[W,doorL],4,y,{...opts,vines:5.018,xVines:-3.122,seed:484})
 guestWall(ctx,g,ivy,[W,doorR],[W,8.988],1,y,{...opts,water:1})
 guestWall(ctx,g,ivy,[X,N],[W,N],3,y,{...opts,kind:'small',ac:1})
 guestWall(ctx,g,ivy,[X,-16.338],[X,N],1,y,{...opts,water:1,kind:'small'})
 guestWall(ctx,g,ivy,[X,8.986],[X,-3.353],3,y,{...opts,door:1,bed})
 box(g,X-.053,.091,-9.774,.15,4.755,13.149,oldBrick,brick)
 box(g,W+.056,3.782,gateZ,.194,1.087,8.733,oldBrick,brick)
 box(g,(X+W)*.5,3.998,8.908,X-W,.916,.229,oldBrick,brick)
 // The north end is strongly rectangular. On the south end a small
 // triangular hip joins the lower roof of the connecting room.
 const long=27.293,mid=N+long*.5,D=X-W+1.01,xx=.5*(X+W)
 g.frame(xx,mid,-Q,()=>{
    const L=-long*.5-.458,R=long*.5+.492,T=D*.5,h=2.337
    box(g,0,y-.191,0,R-L-.015,.188,D-.051,0xba9e76)
    for(const s of BOTH){
       const A=[s>0?L:R,y,T*s],B0=[s>0?R:L,y,T*s]
       const C=[s>0?R:L+4.842,y+h,0],D0=[s>0?L+4.842:R,y+h,0]
       slope(g,A,B0,C,D0,clay,{warm:false})
       ridge(g,[L,y,T*s],[L+4.842,y+h,0],0x8a7a68,.145)
       segment(g,[R,y-.049,T*s],[R,y+h,0],.187,soot,WOOD)
       box(g,0,y-.153,T*s,R-L,.151,.16,metal,WOOD)
    }
    slope(g,[L,y,-T],[L,y,T],[L+4.842,y+h,0],[L+4.842,y+h,0],clay,{warm:false})
    ridge(g,[L+4.842,y+h,0],[R,y+h,0],0x8a7965,.172)
    g.frame(long*.5,0,-Q,()=>{
       g.tri([-T+.498,y-.274,0],[T-.498,y-.274,0],[0,y+h,-.003],oldBrick,brick)
       pane(g,0,y+.215,.054,1.541,.757,{wood:timber,high:0,bars:2,t:.087,dim:.617})
       trim(g,0,y+.147,.11,1.731,.895,.163,stone,.077)
    })
 })
 lodgeDeck(g,W,X,6.33,9.268,4.665,0x887965,[2,4])
 chimneyPot(g,-9.329,6.583,-15.274,1.036,grey)
 g.frame(fore,gateZ,Q,()=>gate(ctx,g))
 for(const [A,B0] of [[[fore,doorR],[W,doorR]],[[W,doorL],[fore,doorL]]]){
    guestWall(ctx,g,ivy,A,B0,0,4.124,{c:rubbed,dado:.897})
 }
 const depth=W-fore+1.176
 box(g,(W+fore)*.5,4.007,gateZ,depth+.031,.224,9.507,putty)
 hip(g,(W+fore)*.5,4.221,gateZ,depth+.306,9.681,0,5.827,1.137,0x786e61,{warm:false,round:.122})
}
function coveredWalk(ctx,g,bed){
 // The glazed gallery is pulled into the original envelope. Its
 // posts sit on a continuous stone step along the edge of the garden.
 const x=7.613,z=-3.372,w=24.674
 g.frame(x,z,0,()=>{
    const bays=[]
    row(7,w/7,(u,i)=>{
       if(i!==3)bays.push([u,.889,2.879,2.669,{bars:3}])
       if(i<6)g.stock.place(g,'bing-porch',pier,u+w/14,0,.061)
    })
    g.frame(0,-1.133,0,()=>{
       elevation(g,w,.212,3.92,oldBrick,bays,[rect(0,.433,2.797,2.876)],{wood,high:.727,strip:0,d:.159,sill:stone,opening:0})
       joinery(g,0,.429,-.151,2.841,2.919,cedar,0,1)
       trim(g,0,.434,.023,2.98,2.973,.181,wood,.122,WOOD)
       candle(ctx,g,-1.51,3.328,.069,.821)
       candle(ctx,g,1.51,3.328,.069,.826)
       g.threshold(0,1.357,2.88,1.673,0,2.886)
    })
    B(g,0,.148,-.433,w,.286,1.843,stone,.026)
    flights(g,0,.487,3.424,.144,.433,2,.715,stone,.139)
    box(g,0,3.86,-.458,w,.204,1.614,cedar,WOOD)
    box(g,0,4.061,-.362,w+.257,.124,1.996,wood,WOOD)
    const X=w*.5+.227
    slope(g,[-X,4.141,.618],[X,4.141,.618],[X,5.281,-4.234],[-X,5.281,-4.234],slate,{warm:false})
    for(const s of BOTH){
       segment(g,[s*X,4.12,.613],[s*X,5.27,-4.233],.163,0x554537,WOOD)
       g.frame(s*w*.5,0,-s*Q,()=>{
          const a=4.331*s,b=-.079*s
          F(g,2.093*s,.252,0,4.369,3.723,oldBrick,brick)
          g.tri([a,3.939,0],[b,3.939,0],[a,5.255,0],oldBrick,brick)
          g.tri([b,3.939,0],[b,4.21,0],[a,5.255,0],oldBrick,brick)
       })
       bed.bowl(g,s*2.089,-.31,'rose',.929,.438)
       plumbing(g,s*(w*.5-.119),.432,.15,3.66,0x84644e)
    }
    middle(g,()=>{
       row(12,w/12,x=>{
          B(g,x,3.684,.114,1.321,.137,.121,0x955932,.012,WOOD)
          for(const s of BOTH)F(g,x+s*.594,3.453,.128,.071,.271,0x79402f,WOOD)
       })
       row(38,w/38,x=>box(g,x,4.047,.421,.123,.097,.361,0xb38862,WOOD))
    })
 })
}
function ranges(ctx,g,bed,ivy){
 const r={c:cinder,head:0xbda486,kind:'guest',wood,water:2,decor:1.433}
 const north=-16.331,z=-7.371,R=19.955,y=5.092
 guestWall(ctx,g,ivy,[R,north],[X,north],7,y,{...r,vines:7.799,xVines:4.15,seed:493})
 guestWall(ctx,g,ivy,[R,z],[R,north],2,y,{...r,kind:'guest'})
 box(g,7.62,3.984,z-.091,24.61,1.096,.199,cinder,brick)
 lodgeRoof(g,(X+R)*.5,(z+north)*.5,0,R-X,z-north,y,2.313,0x83735f,{header:cinder,attic:[1]})
 chimneyPot(g,15.821,6.812,-13.101,1.014,cinder)
 coveredWalk(ctx,g,bed)
 const L=-15.611,E=18.89,south=8.99,h=5.26
 guestWall(ctx,g,ivy,[E,south],[X,south],6,h,{...r,kind:'long',vines:5.016,xVines:-8.256,seed:495})
 guestWall(ctx,g,ivy,[E,S],[E,south],3,h,{...r,kind:'small',ac:1})
 guestWall(ctx,g,ivy,[L,S],[E,S],9,h,{...r,door:4,bed,head:stone,c:0xb1977c,vines:6.844,xVines:8.711,seed:496,kind:'long'})
 guestWall(ctx,g,ivy,[L,south],[L,S],3,h,{...r,c:oldBrick,vines:4.696,xVines:-2.859,seed:497})
 box(g,(X+L)*.5,4.323,south+.092,X-L,.94,.231,cinder,brick)
 lodgeRoof(g,(E+L)*.5,(south+S)*.5,0,E-L,S-south,h,2.641,0x756958,{header:cinder,attic:[1,-1]})
 for(const x of [-10.983,11.612])chimneyPot(g,x,7.144,13.473,1.106,0x9b8168)
}
function garden(ctx,g,bed){
 reserve(ctx,g,43,
  (x,z)=>x> -20.886&&x<24.188&&z> -23.058&&z<24.439,
  (x,z)=>x> -21.252&&x<25.761&&z> -24.131&&z<28.369,
  (x,z)=>x> -21.438&&x<24.276&&z> -24.052&&z<26.161)
 pathStones(g,7.309,-1.459,24.529,4.229,.141,0xb8a791,true)
 pathStones(g,7.227,7.596,25.932,3.301,.139,0xbdaf97,true)
 pathStones(g,-2.684,2.741,3.942,9.628,.144,0xb8a792,true)
 pathStones(g,7.691,3.511,2.34,7.718,.15,0xb0a48f)
 pathStones(g,17.164,2.944,2.274,8.913,.145,0xb9ac92,true)
 for(const [x,w] of [[2.726,7.426],[12.493,7.164]]){
    taper(g,bed,x,3.268,w,4.947,{palette:x<5?0:2,mass:1.035,trim:.174})
    bed.stone(g,x+.719,3.134,1.823,.924,.211,2)
    bed.tree(g,x<5?'apple':'ginkgo',x-.474,3.015,x<5?7.149:8.871,x*.681,0,.248)
    bed.trail(g,x-.118,4.831,w-.65,-.036,.251,'violet',.794)
 }
 bed.hedge(g,'privet',9.991,2.763,1.71,.78,.241)
 bed.post(g,15.781,5.846,0,.792,.155,.476)
 bed.post(g,-1.329,.427,0,.784,.163,.516)
 bench(g,2.287,6.444,PI,.151)
 bench(g,12.181,6.489,PI,.15)
 bed.bank(g,[-1.082,.357],[5.485,.277],.17,.098,0,1.104)
 for(const [x,z] of [[.516,-1.458],[16.927,6.973],[-3.634,7.664]])grated(g,x,z,.162,.581,.287)
 // A broad stone apron turns around the projecting west lobby into
 // the grove. The southern end stops short of the existing red tablet.
 paved(g,[[-20.687,-21.808],[-20.928,10.712],[-19.649,22.972],[-15.081,22.922],[-15.42,-21.78]],.147,0xb1a48d,true)
 pathStones(g,2.061,22.375,40.463,3.942,.15,0xbaa78a,true)
 stoneRun(g,bed,[1.539,24.089],[1.535,28.783],2.519,.144,0xb3a488)
 pathStones(g,.192,-18.493,36.917,5.096,.132,0xad9e86,true)
 pathStones(g,20.369,2.365,3.927,37.234,.14,0xb6a68d,true)
 for(const [x,z,w,d,p] of [[-18.593,-13.411,11.388,2.457,3],[-17.173,14.537,10.441,2.142,1],[23.438,-6.363,19.328,1.988,3],[23.498,13.138,12.561,2.021,1]]){
    taper(g,bed,x,z,w,d,{a:Q,y:.268,palette:p,mass:.963})
 }
 for(const [x,z,h,k] of [
    [-18.341,-17.459,8.898,'plane'],[-18.586,-10.744,7.152,'apple'],
    [-17.613,12.485,8.843,'cedar'],[-17.291,18.283,6.621,'ginkgo'],
    [23.219,-13.489,10.816,'cedar'],[23.611,-3.824,7.713,'scholar'],
    [23.172,8.622,8.727,'ginkgo'],[23.728,17.231,9.261,'cedar']
 ])bed.tree(g,k,x,z,h,z*.36,0,.258)
 for(const [x,z,h,k] of [[-10.961,26.368,9.712,'plane'],[12.237,26.724,8.199,'scholar'],[18.814,25.766,6.686,'apple']]){
    bed.tree(g,k,x,z,h,x*.711)
    bed.flowering(g,x,z,7.172,2.669,.046,h>8?1:3,.89)
 }
 for(const s of BOTH){
    bed.bowl(g,-19.444,gateZ+s*2.497,'coral',.998,.162)
    bed.hedge(g,'box',-19.371,gateZ+s*3.737,1.191,.131,.161)
    grated(g,-20.016,gateZ+s*4.812,.159,.673,.36,Q)
 }
 bed.post(g,-20.202,-8.583,0,.883,.162)
 bed.post(g,-19.741,7.566,0,.896,.166)
 bed.post(g,20.943,2.673,0,.982,.161)
 bed.park(g,-17.833,5.687,4,Q,.158,.724,512)
 bed.park(g,-6.186,22.184,5,.043,.159,.696,514)
 bench(g,9.269,23.071,0,.173)
}
export function bing(ctx,g,bed,ivy){
 west(ctx,g,bed,ivy)
 ranges(ctx,g,bed,ivy)
 garden(ctx,g,bed)
}
