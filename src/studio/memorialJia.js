// 甲所 · Old rooms surround the western garden. The newer, much
// lower, glazed passages have different roofs at each turn. The east
// porch opens onto the short walk across the grove toward 丙所.
import {
 PI,Q,BOTH,row,tint,close,middle,box,B,F,bead,rect,pane,trim,line,port,
 flatRoof,gable,slope,ridge,segment,plenum,plumbing,joinery,candle,flights,
 granite,steel,lead,brick,IRON,WOOD,STONE,GLASS,DARK
} from './memorialBrick.js'
import {chimney,cooling} from './memorialLab.js'
import {oldBrick,greenbrick,grey,slate,stone,soot,timber,pale,metal,putty,
        guestWall,lodgeRoof,lodgeDeck,chimneyPot} from './memorialLodge.js'
import {jiaEntrance,frontX,frontZ} from './memorialJiaDoor.js'
import {jiaGarden} from './memorialJiaGarden.js'

// Projecting dormers from the photograph of the old principal's
// residence. Their placement in the additions is conjectural.
function garret(g){
 box(g,0,.09,-.847,2.381,1.052,1.73,0x9c907b,brick)
 pane(g,0,.277,.036,1.811,.758,{wood:metal,bars:2,high:0,dim:.362})
 trim(g,0,.205,.085,1.967,.936,.174,timber,.082,WOOD)
 for(const s of BOTH)line(g,0,1.864,s*1.451,1.176,.218,.124,.201,stone,STONE)
 bead(g,0,.143,.162,2.217,.152,.154,0xb19c78)
 g.frame(0,-1.612,-Q,()=>gable(g,0,1.219,0,3.753,2.841,.707,0x80705f,{warm:false,over:.25,header:greenbrick,facing:soot}))
}
function north(ctx,g,bed,ivy){
 const facade=(A,B,n,eave,opts)=>guestWall(ctx,g,ivy,A,B,n,eave,opts)
 // West service rooms. The bright narrow band between the two flat
 // portions in the roof survey is a raised joint with shallow glazing.
 const high=5.138,L=-35.207,R=-21.687,N=-28.182,S=-13.494
 const small={c:grey,kind:'small',water:2}
 facade([L,S],[R,S],4,high,{...small,vines:4.739,xVines:-3,ac:3})
 facade([L,N],[L,S],4,high,{...small,door:1,canopy:true,doorW:1.723,water:1})
 facade([R,N],[L,N],4,high,{...small,kind:'bath',grille:true})
 facade([R,-25.171],[R,N],1,high,{c:grey,kind:'bath',water:1})
 lodgeDeck(g,L,R,N,S,high,0x978e7e)
 lodgeDeck(g,R,-10.684,-25.18,-13.48,4.624,0x847966,[1,3])
 box(g,R-.106,4.479,-19.368,.332,.773,11.878,grey,brick)
 for(const [x,z] of [[-32.277,-19.947],[-26.171,-22.922],[-16.831,-21.412]]){
    const y=x< -21?high:4.633
    B(g,x,y,z,1.791,.663,1.126,0x8f8879,.035,IRON)
    plenum(g,x,y+.045,z+.474,1.523,.517)
    box(g,x,y+.661,z,1.915,.079,1.19,0xb6ae9d,IRON)
    g.cyl(x,y+.736,z,.419,.444,.316,0xa8a28d,9,IRON)
    g.cyl(x,y+1.048,z,.374,.374,.01,0x4c443f,9,IRON)
    middle(g,()=>row(5,.122,t=>box(g,x+t,y+1.064,z,.037,.039,2*Math.sqrt(.129-t*t),0xb9af9a,IRON)))
 }
 box(g,-28.324,high+.161,-26.842,9.758,.465,.813,0xbfb8a8,IRON)
 middle(g,()=>row(6,1.494,x=>box(g,-28.324+x,high+.116,-26.842,.097,.581,.879,0x847d73,IRON)))
 chimney(g,-24.413,high+.154,-26.811,1.154,.219,0x928878)
 for(const x of [-20.321,-18.311]){
    B(g,x,4.623,-17.182,1.413,.269,4.621,0x958c7e,.021)
    g.flat(x,4.898,-17.182,1.292,4.388,0x909893,0,DARK)
    middle(g,()=>row(4,.878,t=>box(g,x,4.91,-17.182+t,1.351,.041,.082,stone,IRON)))
 }
 for(const [A,B,s] of [[[R,S],[-10.73,S],1],[[-10.73,-25.179],[R,-25.179],-1]]){
    facade(A,B,3,4.673,{kind:'guest',door:1,doorW:2.186,water:2,c:greenbrick,wood:metal,bed:s>0?bed:null})
 }
 const W=-10.709,E=7.027,north=-30.032,south=-13.457,Y=5.147
 facade([W,south],[E,south],5,Y,{c:greenbrick,water:2,kind:'long',decor:1.748,vines:4.824,xVines:4.021,seed:417})
 facade([E,north],[W,north],5,Y,{c:greenbrick,water:2,kind:'guest',head:0xc5b69c})
 facade([W,north],[W,-25.18],1,Y,{kind:'small',c:greenbrick})
 facade([E,-24.42],[E,north],1,Y,{kind:'small',c:greenbrick})
 // Close the little half-metre turn linking the north hall to the
 // eyeline of the east lobby. The broad eaves overlap the joint.
 box(g,7.228,.081,-18.988,.716,4.699,11.208,greenbrick,brick)
 box(g,7.211,4.708,-18.923,.847,.179,11.354,0x988569)
 box(g,W+.04,4.154,-19.216,.126,1.002,11.636,greenbrick,brick)
 lodgeRoof(g,(E+W)*.5,(south+north)*.5,0,E-W,south-north,Y,2.811,0x8c7d67,{header:greenbrick,attic:[-1]})
 chimneyPot(g,-7.137,7.261,-23.694,1.288,grey)
 g.frame(-1.986,south-2.416,0,()=>{
    // Ridge at y=7.96, front intersection at y=6.06.
    const dy=5.971
    // Reuse the small roof insert as an instance.
    g.stock.place(g,'guest-attic',garret,0,dy,0,0,.842)
 })
}

function spine(ctx,g,bed,ivy){
 const W=7.513,E=14.826,N=-24.402,S=3.116,y=4.823,z=(N+S)*.5
 guestWall(ctx,g,ivy,[W,-13.441],[W,4.774],5,y,{kind:'guest',door:2,water:2,c:greenbrick,wood:metal,decor:1.12})
 guestWall(ctx,g,ivy,[frontX,N],[W,N],2,y,{kind:'long',water:1,c:grey})
 // The dark, slightly recessed line of old brick behind the new gallery.
 box(g,14.74,4.043,z,.231,.811,S-N,greenbrick,brick)
 box(g,15.908,3.947,z,.127,.264,S-N,stone)
 flatRoof(g,15.463,4.219,z,1.319,S-N,0xa99c86)
 lodgeRoof(g,(E+W)*.5,z,-Q,S-N,E-W,y,2.194,0x8d7b68,{header:greenbrick,attic:[1],over:.432})
 jiaEntrance(ctx,g)
}

function southern(ctx,g,bed,ivy){
 const facade=(A,B,n,eave,opts)=>guestWall(ctx,g,ivy,A,B,n,eave,opts)
 const W=5.712,E=35.232,N=2.709,S=19.155,y=5.954
 const rooms={c:greenbrick,kind:'long',water:2,wood:timber,sill:stone,decor:1.416}
 facade([E,N],[frontX,N],5,y,{...rooms,door:2,water:-1,foot:.524,run:.821,landing:.368})
 facade([E,S],[E,N],4,y,{...rooms,kind:'guest',water:1,head:0xbba38a,vines:5.116,xVines:4.764,seed:418})
 facade([17.013,S],[E,S],5,y,{...rooms,kind:'guest',water:2,vines:6.718,xVines:-4.164,ac:4,seed:419})
 facade([W,10.364],[W,S],2,y,{...rooms,water:1,ac:1})
 facade([W,4.777],[W,10.364],1,y,{...rooms,water:0,kind:'small'})
 // Full-height backing behind the lower storey at the turn.
 box(g,10.957,4.462,N+.143,10.569,1.427,.316,greenbrick,brick)
 box(g,6.623,.046,3.777,1.911,5.821,2.104,greenbrick,brick)
 box(g,11.468,4.845,S-.081,11.201,1.073,.178,greenbrick,brick)
 lodgeRoof(g,(W+E)*.5,(N+S)*.5,0,E-W,S-N,y,3.472,0x7e7261,{header:greenbrick,attic:[1,-1]})
 chimneyPot(g,16.814,8.503,9.216,1.236,oldBrick)
 chimneyPot(g,31.689,8.38,12.904,1.387,grey)
 g.stock.place(g,'guest-attic',garret,24.908,6.727,S-1.762,0,.971)
 // The small transverse wing has four hips in the survey. Its ridge
 // stops short of the principal tiled slope.
 const x=.806,X=17.013,z=19.154,Z=30.041,h=5.064
 const endRoom={kind:'guest',c:oldBrick,head:0xb59c82,water:2,wood:timber,decor:1.651}
 facade([x,Z],[X,Z],5,h,{...endRoom,door:2,bed})
 facade([X,Z],[X,z],3,h,{...endRoom,vines:5.144,xVines:-1.694,seed:424})
 facade([x,z],[x,Z],3,h,{...endRoom,kind:'guest',ac:1})
 facade([W,z],[x,z],1,h,{...endRoom,water:1,kind:'small'})
 lodgeRoof(g,(x+X)*.5,(z+Z)*.5,0,X-x,Z-z,h,2.832,0x776f63,{hipped:5.881})
 chimneyPot(g,5.752,7.043,24.853,1.398,0x948371)
}

function western(ctx,g,bed,ivy){
 const L=-33.899,R=-15.374,N=-.023,S=15.344,gap=7.434,y=4.704
 // Parallel short ridges with a narrow drain between them, a very
 // different footprint from the broad single pitch of the east hall.
 const wing={kind:'long',c:grey,head:0xb8a890,water:2,decor:1.582,wood:metal}
 guestWall(ctx,g,ivy,[L,S],[R,S],5,y,{...wing,kind:'guest',vines:4.346,xVines:-5.86,seed:453})
 guestWall(ctx,g,ivy,[R,N],[L,N],5,y,{...wing,door:2,bed,water:1})
 guestWall(ctx,g,ivy,[L,N],[L,S],4,y,{...wing,kind:'guest',ac:1,vines:6.818,xVines:4.418,seed:451})
 for(const [z,Z] of [[S,10.346],[4.735,N]]){
    guestWall(ctx,g,ivy,[R,z],[R,Z],1,y,{...wing,kind:'small',water:1})
 }
 box(g,R-.053,3.831,7.577,.146,.946,5.784,grey,brick)
 for(const [n,s] of [[N-.31,gap-.052],[gap+.051,S+.309]]){
    const over=.294
    lodgeRoof(g,(L+R)*.5,(n+s)*.5,0,R-L,s-n-over*2,y,1.964,0x867969,{header:grey,over,attic:[-1]})
 }
 box(g,(L+R)*.5,y-.213,gap,R-L+.584,.198,1.121,0x887765,IRON)
 for(const x of [-31.247,-24.688,-17.637]){
    chimney(g,x,6.223,3.937,.84,.186,0x938475)
 }
}

function walk(ctx,g,bed,ivy){
 const L=-15.456,R=5.736,N=4.774,S=10.367,y=3.951
 for(const [a,b,s] of [[ [L,S],[R,S],1 ],[ [R,N],[L,N],-1 ]]){
    const options={c:0xbfa991,kind:'low',water:2,door:s>0?-1:3,doorH:2.575,doorW:1.804,dado:.816,
      wood:metal,decor:0,canopy:false,opening:0,sill:stone,foot:.443,steps:2,run:.771}
    guestWall(ctx,g,ivy,a,b,6,y,options)
 }
 lodgeDeck(g,L,R,N,S,y,0xb0a48d,[1,3])
 // Slim roof light on the low connector. The rest of the courtyard
 // stays open under the old plane trees.
 const depth=1.542,z=7.579,sill=y+.26
 box(g,-4.321,y+.013,z,11.112,.258,depth,0x9a948b,IRON)
 row(8,1.368,x=>{
    const X=x-4.321
    g.flat(X,sill+.021,z,1.285,depth-.127,0x94a29b,0,GLASS)
    middle(g,()=>box(g,X+.668,sill,z,.074,.063,depth+.033,0xd9cdb9,IRON))
 })
}
export function jia(ctx,g,bed,ivy){
 north(ctx,g,bed,ivy)
 spine(ctx,g,bed,ivy)
 southern(ctx,g,bed,ivy)
 western(ctx,g,bed,ivy)
 walk(ctx,g,bed,ivy)
 jiaGarden(ctx,g,bed)
}
