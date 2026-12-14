// 何添楼 · Dark metal sash, louvres and projecting brick ribs. The
// uninterrupted window reveals run all the way to the upper storey.
import {
 PI,Q,BOTH,row,tint,vary,pick,close,middle,far,box,B,F,bead,rect,face,reveal,
 flecks,trim,studs,plumbing,lamp,port,plinth,brick,IRON,STONE,GLASS,DARK
} from './memorialBrick.js'
import {cooling} from './memorialLab.js'
export const wall=0xc07450,earth=0xb4664a,collar=0xce8763,shade=0x984a38,
      chalk=0xe3d2b6,stone=0xc5b595,lead=0x443d3a,steel=0x4e4d47,
      cap=0x756f65,sill=.821,step=3.755,high=16.683
const top=sill+4*step-.219
const dusk=[0x6a767e,0x607582,0x5b6a74,0x596d78,0x55676e,0x6f807f,0x73787a]
function mullions(g,w,narrow){
 const H=top-sill
 const louvre=narrow?0x5e6551:0x58605a
 for(let j=0;j<4;j++){
    const y=j*step
    // Vitreous enamel spandrels and thin horizontal sun louvres.
    F(g,0,y+.021,-.134,w,.958,louvre,IRON)
    bead(g,0,y+.954,-.079,w,.102,.126,steel,IRON)
    if(j)bead(g,0,y-.259,-.071,w,.316,.122,lead,IRON)
    if(!narrow)far(g,()=>bead(g,0,y+1.606,-.099,w,.078,.083,steel,IRON))
    middle(g,()=>{
       row(6,.137,v=>F(g,0,y+v+.467,-.121,w,.048,tint(louvre,1.368),IRON))
       F(g,0,y+.077,-.112,w,.086,lead,IRON)
       F(g,0,y+.843,-.113,w,.074,lead,IRON)
    })
 }
 if(!narrow)bead(g,0,-.034,.064,.134,H+.471,.296,lead,IRON)
 for(const s of BOTH)bead(g,s*(w*.5-.049),0,-.117,.111,H,.123,lead,IRON)
 bead(g,0,H-.091,-.044,w,.104,.203,steel,IRON)
 middle(g,()=>{
    if(!narrow)F(g,.021,0,.068,.041,H+.424,0x8f8073,IRON)
    F(g,0,H+.083,.014,w+.082,.033,shade,brick)
    row(Math.max(1,Math.floor(w/.18)),.178,u=>F(g,u,H+.091,.011,.021,.239,0x924c39,brick))
 })
}
function vent(g){
 // A top-hung sash. Only a few interrupt the long lines of the south wall.
 far(g,()=>{
    g.quad([-.547,0,.371],[.547,0,.371],[.547,1.782,-.122],[-.547,1.782,-.122],0x89a09d,DARK)
    for(const s of BOTH){
       const u=s*.547
       g.beam([u,.013,.377],[u,1.781,-.111],.042,lead,4,IRON)
       g.tri([u,0,-.133],[u,.015,.367],[u,1.779,-.13],0x353d3e,IRON)
    }
    box(g,0,-.038,.371,1.126,.071,.074,lead,IRON)
 })
 middle(g,()=>F(g,0,.012,.413,1.041,.021,0xc4bdab,IRON))
}
export function strip(g,x,narrow=false,ventStorey=-1,ventHand=1,w=narrow?.856:2.371){
 const glass=rect(x,sill,w,top-sill)
 reveal(g,glass,.023,.265,0x824832,brick)
 for(let j=0;j<4;j++){
    const col=vary(g,pick(g.rand,dusk),.116),Y=sill+j*step
    const kind=g.rand()<(narrow?.418:.734)?GLASS:DARK
    F(g,x,Y,-.216,w,step-.226,col,kind)
    if(!narrow){
       F(g,x+w*.241,Y+.972,-.196,w*.486,2.532,tint(col,1.066),kind)
       if(j===ventStorey)g.stock.place(g,'hetian-awning',vent,x+ventHand*w*.241,Y+1.724,0)
    }
 }
 g.stock.place(g,'hetian-sash-'+w,t=>mullions(t,w,narrow),x,sill,0)
 return glass
}
function blade(g){
 // The brick channel stops below the window head. The slim lighter
 // face of its square cap lines up with the tail of the next fin.
 box(g,0,.588,.072,.786,15.573,.319,wall,brick)
 box(g,0,.028,.106,.859,1.556,.362,stone)
 B(g,0,16.051,.102,.958,.184,.418,chalk,.019)
 far(g,()=>{
    F(g,0,13.509,.24,.407,2.519,shade,brick)
    for(const s of BOTH)bead(g,s*.334,13.372,.322,.145,2.717,.119,collar,brick)
    bead(g,0,15.567,.266,.443,.447,.078,stone)
    bead(g,0,1.418,.317,.872,.145,.301,tint(stone,1.093))
 })
 middle(g,()=>{
    F(g,0,13.526,.247,.363,.077,0x834232,brick)
    bead(g,0,15.927,.309,.581,.134,.136,chalk)
    for(const s of BOTH)F(g,.13*s,15.627,.277,.026,.293,tint(stone,.846))
    F(g,0,.427,.293,.024,.915,tint(stone,.813))
 })
}
function sideDoor(ctx,g,x){
 const W=2.353,H=3.462
 reveal(g,rect(x,.143,W,H),0,.346,shade,brick)
 F(g,x,.119,-.295,W,H,0x384849,DARK)
 for(const s of BOTH){
    const u=x+s*W*.248
    trim(g,u,.182,-.214,W*.493,2.642,.122,steel,.092,IRON)
    F(g,u,.217,-.147,W*.443,.459,0x6a6259,IRON)
    B(g,x+s*.147,.982,-.086,.042,.881,.049,0xb29c71,.014,IRON)
 }
 box(g,x,2.856,.187,W+.716,.144,1.139,cap,IRON)
 box(g,x,2.811,.641,.581,.043,.116,0xffdf99,6)
 lamp(ctx,g,x,2.722,.571,.484,1)
 g.threshold(x,.577,W,1.539,0,2.973)
}
export function bayLine(ctx,g,A,D,n,o={}){
 port(g,A,D,w=>{
    const {margin=.258,blank=[],vents=[],drains=0,ac=false,door=-1,intro=false}=o
    const p=(w-2*margin)/n,holes=[]
    row(n,p,(x,j)=>{
       if(blank.includes(j))return
       if(door===j){
          holes.push(rect(x,.143,2.353,3.462))
          sideDoor(ctx,g,x)
          holes.push(rect(x,4.126,2.351,11.438))
          reveal(g,holes.at(-1),0,.259,shade,brick)
          F(g,x,4.126,-.218,2.351,11.438,0x687a85,DARK)
          bead(g,x,4.125,.029,.122,11.949,.341,steel,IRON)
          for(const y of [7.433,11.188,14.943])bead(g,x,y,-.085,2.367,.68,.137,steel,IRON)
          return
       }
       holes.push(strip(g,x,false,vents.includes(j)?(j%3+1):-1,j%4===2?-1:1))
       if(ac&&j%3!==1){
          cooling(g,x+(j%2?.531:-.478),8.588,.112,.874)
          if(j%2)cooling(g,x-.533,4.896,.089,.821)
       }
    })
    const c=intro?wall:earth
    face(g,rect(0,.017,w,high-.017),holes,0,c,brick)
    flecks(g,0,.031,0,w,high-.034,c,holes,.029)
    row(n+1,p,(u,j)=>{
       const x=j===n?Math.min(w*.5-.389,u):j===0?Math.max(-w*.5+.389,u):u
       g.stock.place(g,'hetian-blade',blade,x,0,0)
       if(j&&j<n)bead(g,x,.099,.052,p-2.382,1.416,.141,stone)
    })
    if(door===-1)plinth(g,w,.808,stone,.069,1.216)
    else for(const s of BOTH){
       const x=(door-(n-1)*.5)*p
       const size=w*.5-s*x-1.219
       g.frame(s*(w-size)*.5,0,0,()=>plinth(g,size,.808,stone,.069,1.216))
    }
    for(const s of BOTH)if(drains===2||drains===s)plumbing(g,s*(w*.5-.116),.073,.286,high-.241,cap)
 })
}
export function blankWall(g,A,D,accent=false){
 port(g,A,D,w=>{
    F(g,0,.026,0,w,high-.026,wall,brick)
    plinth(g,w,1.537,stone,.065,1.245)
    flecks(g,0,.064,0,w,high-.195,wall,[],.037)
    if(accent&&w>1.891)g.stock.place(g,'hetian-blade',blade,0,0,0)
 })
}
