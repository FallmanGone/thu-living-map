// The survey shows considerably more roof equipment than the early
// proposal. Keep the silhouettes of three longitudinal bands and the
// little row of square housings visible above the west court window.
import {
 PI,Q,BOTH,row,tint,vary,far,middle,close,box,B,F,bead,port,rect,trim,
 plenum,flatRoof,segment,brick,IRON,STONE,DARK
} from './memorialBrick.js'
import {brickRed,copper,lightRed,deepRed,pale,stone,ash,smoke,iron,
        faceY,crown,deck,foundation} from './memorialNorthBays.js'
import {chimney} from './memorialLab.js'

const grey=0x989788,metal=0x8f897a,silver=0xaca699,glint=0xc1b8a4,
      coal=0x615c55,loose=0x6f706e,base=deck+.088
function outdoor(g){
 // Square casings above the short end, with a low sloped collar.
 box(g,0,.037,0,.963,1.004,1.183,metal,IRON)
 for(const s of BOTH)g.frame(0,s*.591,s>0?0:PI,()=>{
    F(g,0,.137,.096,.769,.798,coal,IRON)
    middle(g,()=>{
       row(4,.159,x=>F(g,x,.165,.103,.033,.717,silver,IRON))
       row(7,.097,y=>F(g,0,.512+y,.107,.747,.031,grey,IRON))
    })
 })
 box(g,0,.994,0,1.066,.139,1.279,silver,IRON)
 g.cyl(0,1.126,0,.471,.347,.199,silver,9,IRON)
 g.cyl(0,1.329,0,.306,.306,.009,loose,10,IRON)
 for(const s of BOTH)box(g,s*.362,0,0,.072,.129,1.44,coal,IRON)
 middle(g,()=>{
    row(5,.104,u=>box(g,u,1.343,0,.029,.031,2*Math.sqrt(.089-u*u),glint,IRON))
    box(g,0,.266,.689,.221,.173,.033,lightRed,IRON)
 })
}
function manifold(g){
 B(g,0,.06,0,2.426,.746,1.576,grey,.047,IRON)
 box(g,0,.787,0,2.472,.09,1.641,silver,IRON)
 for(const s of BOTH){
    const x=s*.599
    g.cyl(x,.869,0,.507,.517,.162,silver,12,IRON)
    g.cyl(x,1.029,0,.473,.471,.015,coal,12,IRON)
    box(g,s*1.064,.007,0,.164,.168,1.778,coal,IRON)
    middle(g,()=>{
       g.cyl(x,1.053,0,.136,.141,.039,silver,8,IRON)
       row(6,.132,u=>box(g,x+u,1.056,0,.034,.037,2*Math.sqrt(.198-u*u),metal,IRON))
       F(g,x,.198,.797,.911,.423,coal,IRON)
       row(4,.093,v=>F(g,x,.393+v,.808,.896,.038,glint,IRON))
    })
 }
}
function raised(g,x,z,length,width,y,thickness,c){
 B(g,x,y,z,length,thickness,width,c,.042,IRON)
 const n=Math.max(1,Math.round(length/1.672)),p=length/n
 middle(g,()=>row(n,p,(u,j)=>{
    const X=x+u-p*.415
    box(g,X,y-.021,z,.048,thickness+.062,width+.074,silver,IRON)
    if(j%2===1||j===0){
       box(g,X,deck+.023,z,.146,y-deck+.026,.147,smoke,IRON)
       box(g,X,y-.094,z,.167,.117,width+.136,loose,IRON)
    }
 }))
}
function apparatus(g){
 // Paired low fan decks interspersed with offset risers and clipped
 // return bends. The gaps keep the hand-laid roof visible at an angle.
 // The outlets are not aligned to the brick bays. Two close pairs at
 // the west, then an open slot between the supply and return trunks.
 for(const [i,[x,z,s,duct,cap]] of [
    [-22.05,-7.721,.988,7.94,1.04],[-18.662,-7.718,.942,7.953,0],
    [-15.163,-7.553,.979,8.17,.827],[-11.632,-7.644,1.028,8.17,.833],
    [-7.578,-8.021,.818,5.77,0],[-4.547,-7.994,.857,0,0],
    [.417,-7.455,1.153,8.467,1.205],[4.583,-7.387,1.132,8.49,0],
    [8.489,-7.977,.936,6.29,1.01],[11.904,-8.065,.943,0,1.014],
    [16.431,-7.446,1.022,8.24,0],[19.762,-7.541,.846,7.96,0]
 ].entries()){
    g.stock.place(g,'guoq-manifold',manifold,x,base+.041,z,0,s)
    if(cap){
       const u=x+(i%4===2?.412:.104),y=base+.024,w=1.585*cap,h=.973*cap,d=2.293*cap
       B(g,u,y,-4.139,w,h,d,metal,.038,IRON)
       box(g,u,y+h-.012,-4.139,w+.074,.117,d+.069,silver,IRON)
       plenum(g,u,y+.232,-4.123+d*.5,w-.223,h*.578)
    }
    if(i%2===0){
       chimney(g,x+1.501,base+.472,-9.782,.953,.211,loose)
       chimney(g,x+1.52,base+.354,-11.011,.876,.156,metal,false)
    }
    if(duct)g.frame(x-1.269*s-.29,-10.726+duct*.5,Q,()=>{
       raised(g,0,0,duct,.516,base+.458,.527,i%3?grey:metal)
       middle(g,()=>{
          box(g,duct*.5-.187,base+.089,0,.489,.452,.461,metal,IRON)
          box(g,-duct*.5+.152,base+.034,0,.549,.558,.529,grey,IRON)
       })
    })
 }
 raised(g,-5.141,-4.927,6.688,.562,base+.418,.531,metal)
 raised(g,11.738,-4.716,7.91,.517,base+.433,.596,grey)
 g.frame(-6.048,-3.765,Q,()=>raised(g,0,0,2.58,2.07,base+.159,.796,metal))
 plenum(g,-6.061,base+.249,-2.451,1.713,.634)
 for(const [x,w] of [[-19.326,5.479],[.787,8.932],[12.119,4.562]]){
    raised(g,x,-12.872,w,.728,base+.278,.454,metal)
 }
 for(const [x,z,n,w,h,d,c] of [
    [-3.92,-2.561,40.424,.534,.414,.457,grey],[-4.821,-2.056,41.262,.234,.224,.278,loose],
    [-10.476,-10.728,29.629,.891,.403,.628,metal],[12.937,-10.729,16.903,.891,.391,.622,metal],
    [-4.587,-11.764,40.716,.572,.677,.467,grey],[1.828,-5.988,39.562,.374,.258,.281,silver]
 ])raised(g,x,z,n,w,base+h,d,c)
 // A few narrow, brighter weather hoods along the east end.
 for(const x of [17.756,20.496,22.431]){
    g.stock.place(g,'guoq-outdoor',outdoor,x,base,-3.192,0,.968)
 }
 for(const z of [-11.836,-9.568,-7.553]){
    B(g,22.418,base+.031,z,2.788,.556,1.176,grey,.045,IRON)
    box(g,22.418,base+.577,z,2.834,.112,1.287,silver,IRON)
 }
}
function western(g){
 // Seven units protrude just above the parapet on the return facade.
 row(7,1.249,(u,i)=>{
    const z=9.836+u
    g.stock.place(g,'guoq-outdoor',outdoor,-28.191,base+.061,z,-Q,.933+(.067*i)% .121)
 })
 for(const x of [-30.131,-31.706,-33.292,-34.866]){
    g.frame(x,5.55,Q,()=>raised(g,0,0,17.347,.969,base+.242,.566,x< -32?metal:grey))
 }
 for(const z of [-.322,1.146]){
    raised(g,-30.334,z,10.991,.769,base+.793,.561,metal)
 }
 for(const [x,z] of [[-26.424,-10.321],[-27.014,-7.847],[-29.281,-8.916],[-32.569,-6.737]]){
    g.stock.place(g,'guoq-manifold',manifold,x,base,z,x< -29?Q:0,.847)
 }
 B(g,-38.423,base,-.894,5.38,1.553,4.608,brickRed,.046,brick)
 box(g,-38.423,base+1.497,-.894,5.568,.163,4.791,stone)
 flatRoof(g,-38.423,base+1.676,-.894,5.399,4.616,0x997b68)
 plenum(g,-39.116,base+.254,1.362,2.417,.988)
 g.frame(-35.732,-.399,-Q,()=>plenum(g,0,base+.433,.024,2.582,.733))
 box(g,-35.892,base+.087,-2.289,2.193,.934,1.68,copper,brick)
 box(g,-35.892,base+1.009,-2.289,2.257,.137,1.744,stone)
}
export function northRoof(g,ring){
 g.slab([ring],deck-.204,.218,0x8a7f6f,STONE)
 // The two wall ends step above the deck at unequal levels.
 for(const [j,A] of ring.entries()){
    const D=ring[(j+1)%ring.length]
    port(g,A,D,w=>{
       box(g,0,deck-.156,-.24,w+.171,.421,.342,copper,brick)
       if(j===3||j===7){
          // The front frames pass through this back curb.
          box(g,0,deck+.181,-.276,w,.143,.383,0x766d5f,IRON)
       }
       middle(g,()=>{
          const n=Math.max(1,Math.round(w/3.818))
          row(n,w/n,x=>box(g,x,deck+.243,-.361,.037,.391,.038,0x988b78,IRON))
          box(g,0,deck+.609,-.361,w+.113,.039,.037,0x9f937d,IRON)
       })
    })
 }
 flatRoof(g,-.964,deck+.021,-6.149,51.843,18.497,0x877f72)
 flatRoof(g,-33.91,deck+.024,6.223,13.376,17.839,0x8b7d6b)
 flatRoof(g,-30.249,deck+.028,-6.658,6.159,6.822,0x827565)
 apparatus(g)
 western(g)
}
