// 国强楼 · Eight deep brick frames on the south face. The opening
// between the head of each window pair and its lintel is real air.
// The interleaved glass slits have alternating stone and metal sills.
import {
 PI,Q,BOTH,row,tint,vary,pick,far,middle,close,box,B,F,bead,port,rect,
 face,reveal,trim,flecks,lamp,plumbing,nameplate,brick,IRON,STONE,DARK,GLASS
} from './memorialBrick.js'
import {cooling} from './memorialLab.js'

export const brickRed=0xc37351,copper=0xb5654b,lightRed=0xcc8059,deepRed=0x9d513f,
      pale=0xe1d0b5,stone=0xc5b69f,ash=0xa09485,smoke=0x67615b,iron=0x4d4642,
      faceY=16.358,crown=17.489,deck=16.123,foundation=.682
const W=4.237,w=3.046,u=1.061,h=2.338,s=.832,lintel=3.462,wallGap=.544
const rows=[4.746,8.505,12.264]
const colors=[0x536a71,0x6e7c85,0x76898e,0x5d6870,0x858078,0x525e6a,0x61737a]
function casements(g){
 // Six paired lights above the deep ground-floor recess.
 for(const q of BOTH){
    const x=q*s
    for(const y of rows){
       const opening=rect(x,y,u,h)
       reveal(g,opening,0,.241,0x8e4b39,brick)
       bead(g,x,y+.952,-.117,u,.091,.138,iron,IRON)
       far(g,()=>{
          F(g,x,y,-.151,u,.074,iron,IRON)
          F(g,x,y+h-.076,-.151,u,.076,iron,IRON)
          for(const sign of BOTH)F(g,x+sign*(u*.5-.041),y,-.143,.082,h,iron,IRON)
          F(g,x,y+h+.01,.016,u+.127,.197,lightRed,brick)
       })
       middle(g,()=>{
          F(g,x,y+.979,-.106,u,.036,0x92857b,IRON)
          row(5,.181,t=>F(g,x+t,y+h+.017,.021,.014,.179,deepRed,brick))
          bead(g,x,y-.067,.048,u+.123,.076,.252,copper,brick)
       })
       close(g,()=>{
          F(g,x-q*.446,y+.229,-.134,.037,h-.532,0x857971,IRON)
          F(g,x+q*.188,y+.899,-.094,.16,.057,0x806d53,IRON)
       })
    }
 }
}
function frame(g){
 // The two cheeks are carried continuously over the paired windows.
 const p=(W-w)*.5
 for(const sign of BOTH){
    const x=sign*(W-p)*.5
    box(g,x,.092,-.129,p,crown-.087,1.463,brickRed,brick)
    middle(g,()=>{
       F(g,x,.251,.609,p-.159,.082,deepRed,brick)
       F(g,x,15.361,.611,p-.166,.043,tint(brickRed,.841),brick)
       bead(g,x,crown-.084,.621,p+.021,.126,1.534,lightRed,brick)
    })
 }
 box(g,0,crown-.379,-.123,w+.014,.383,1.451,brickRed,brick)
 far(g,()=>{
    bead(g,0,lintel,.063,.047,faceY-lintel,.104,deepRed,brick)
    bead(g,0,lintel,.118,.373,.722,.181,pale)
    bead(g,0,faceY-.701,.119,.373,.712,.179,pale)
    bead(g,0,faceY-.071,.063,w,.094,.331,lightRed,brick)
 })
 casements(g)
 // Lined entrance alcove. The first tread remains below the reveals.
 reveal(g,rect(0,.538,w,lintel-.538),0,1.493,stone,STONE)
 box(g,0,.16,-.576,w,.372,1.937,0xa59582)
 for(let i=0;i<3;i++){
    const z=.287+i*.28,y=.531-i*.122
    box(g,0,.14,z,w-.054,y-.164,.307,stone)
    bead(g,0,y-.048,z+.164,w-.038,.059,.314,0xd9cbb7)
 }
 for(const sign of BOTH)bead(g,sign*1.253,.563,-1.366,.556,2.879,.127,0xaf9d87)
 bead(g,0,3.328,-1.331,2.017,.119,.169,iron,IRON)
 middle(g,()=>{
    for(const q of BOTH){
       F(g,q*1.389,.706,-1.347,.023,2.622,0x766455)
       F(g,q*1.286,1.573,-1.35,.481,.028,0x766455)
    }
    row(2,1.267,x=>box(g,x,3.425,-.765,.396,.059,.213,0xe8d4a1,6))
 })
}
function opened(g){
 far(g,()=>{
    const tilt=.424,H=1.311,W=.906
    g.quad([-.453,0,tilt],[.453,0,tilt],[.453,H,-.145],[-.453,H,-.145],0x9daeb5,DARK)
    for(const q of BOTH){
       const u=q*W*.5
       g.beam([u,0,tilt],[u,H,-.14],.043,iron,5,IRON)
       g.tri([u,0,-.175],[u,0,tilt],[u,H,-.165],0x3c3836,IRON)
    }
    box(g,0,-.046,tilt,W+.087,.082,.071,iron,IRON)
 })
 middle(g,()=>F(g,0,-.023,.478,.893,.023,0x928b84,IRON))
}
function portal(ctx,g,x,j,south){
 g.frame(x,0,0,()=>{
    const holes=[rect(0,.538,w,lintel-.538)],Y=.061
    for(const q of BOTH){
       for(const [t,y] of rows.entries()){
          holes.push(rect(s*q,y,u,h))
          const col=vary(g,pick(g.rand,colors),.09),kind=g.rand()<.693?GLASS:DARK
          F(g,s*q,y,-.211,u,h,col,kind)
          if(t===1&&(j+q)%3===0||t===2&&j%5===1&&q<0){
             g.stock.place(g,'guoq-window',opened,s*q,y+1.031,0)
          }
       }
    }
    face(g,rect(0,Y,W,faceY-Y),holes,0,vary(g,brickRed,.029),brick)
    flecks(g,0,Y,0,W,faceY-Y,brickRed,holes,.057)
    g.stock.place(g,'guoq-frame',frame,0,0,0)
    F(g,0,.527,-1.462,w,lintel-.489,0x665d50,STONE)
    for(const q of BOTH){
       const x=.495*q
       F(g,x,.576,-1.416,.946,2.769,0x445157,DARK)
       trim(g,x,.577,-1.401,.984,2.833,.088,iron,.084,IRON)
       far(g,()=>{
          F(g,x,.594,-1.353,.813,.184,smoke,IRON)
          F(g,x,2.749,-1.344,.928,.096,iron,IRON)
       })
       middle(g,()=>{
          B(g,q*.153,1.401,-1.282,.057,.664,.066,0xa69068,.015,IRON)
          F(g,x,1.852,-1.338,.868,.042,pale,IRON)
       })
    }
    if(south){
       lamp(ctx,g,0,3.224,-.369,.328,1)
       g.threshold(0,.461,2.377,1.507,0,3.263)
       if(j===7||j===2)nameplate(g,-1.228,2.145,-1.303,.426,.199)
    }
 })
}
function slot(g,x,horizontal,t,j){
 const width=wallGap
 g.frame(x,0,0,()=>{
    F(g,0,.275,-.254,width+.011,faceY-.307,0x484844,IRON)
    for(let k=0;k<4;k++){
       const y=.586+k*3.758
       F(g,0,y,-.2,width+.007,2.927,0x43545b,(j+k)%4?DARK:GLASS)
       bead(g,0,y+2.903,-.108,width+.044,.937,.178,t%2?smoke:0x7d7b73,IRON)
       bead(g,0,y+1.483,-.101,width,.069,.161,iron,IRON)
       middle(g,()=>{
          if(t&&k===2&&j%3===1){
             g.quad([-.246,y+1.522,.128],[.246,y+1.522,.128],[.246,y+2.865,-.158],[-.246,y+2.865,-.158],0x778d99,DARK)
             bead(g,0,y+1.502,.166,width,.059,.079,iron,IRON)
          }
       })
    }
    for(const q of BOTH)box(g,q*.281,.082,-.039,.057,16.278,.584,iron,IRON)
    box(g,0,.078,-.043,width,.607,.565,stone)
    bead(g,0,faceY-.106,.044,width+.063,.16,.423,ash)
 })
}
function pier(g,x,v){
 if(v<=.03)return
 box(g,x,.043,-.097,v,faceY-.042,.519,brickRed,brick)
 box(g,x,0,-.062,v+.052,foundation,.628,stone)
 box(g,x,faceY-.173,-.087,v+.058,.242,.591,pale)
 middle(g,()=>{
    if(v>1.29)row(Math.floor(v/.941),.932,u=>F(g,x+u,.111,.259,.02,.526,ash))
    F(g,x,faceY-.24,.169,v,.049,deepRed,brick)
 })
}
export function arcade(ctx,g,A,D,south=true){
 port(g,A,D,L=>{
    const count=8,pitch=6.231,first=-(count-1)*pitch*.5,last=-first,
          mid=pitch-2*wallGap-W,end=(L-(last-first)-W)*.5-wallGap
    row(count,pitch,(u,j)=>{
       portal(ctx,g,u,j,south)
       for(const s of BOTH)slot(g,u+s*(W+wallGap)*.5,pitch,s>0?1:0,j)
       if(j!==count-1)pier(g,u+pitch*.5,mid)
       if(south&&(j===3||j===6)){
          cooling(g,u+pitch*.5,.247,.159,.987)
          if(j===6)cooling(g,u+pitch*.5,.942,.152,.976)
       }
       if(!south&&j%3===1)plumbing(g,u+pitch*.5,.088,.337,faceY-.187,0x9c8b77)
    })
    for(const s of BOTH)pier(g,s*(L-end)*.5,end)
    if(south)cooling(g,L*.5-1.792,.281,.221,1.094)
 })
}
