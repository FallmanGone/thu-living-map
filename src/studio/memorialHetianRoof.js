// A stepped service deck above a grey tile skirt. The hips follow the
// survey outline through the diagonal entrance and back around the court.
import {
 PI,Q,BOTH,row,tint,vary,close,middle,far,box,B,F,bead,rect,face,port,plenum,
 slope,segment,ridge,flatRoof,trim,brick,IRON,STONE,GLASS,DARK
} from './memorialBrick.js'
import {chimney} from './memorialLab.js'
import {wall,earth,collar,chalk,stone,lead,steel,cap,shade,high} from './memorialHetianWall.js'

const top=17.789,base=16.226,eve=16.351
export const contour=(k=0)=>[
  [-17.157+k,28.273-k],[9.231-k*.418,28.273-k],[17.163-k,20.264-k*.411],
  [17.163-k,-28.252+k],[-17.066+k,-28.252+k],[-17.066+k,-12.017-k],
  [5.193+k,-12.017-k],[5.193+k,1.887+k],[-17.157+k,1.887+k]
]
const metal=0x948c80,light=0xb4ad9f,lace=0x675e57,pipe=0x897e6e
function fold(g){
 const ring=contour(),low=contour(.894),crown=contour(4.119)
 g.slab([ring],base-.137,.138,0x8a7d6c,STONE)
 g.slab([crown],top-.162,.166,0x948774,STONE)
 for(let i=0;i<ring.length;i++){
    const j=(i+1)%ring.length
    if(i!==1)port(g,ring[i],ring[j],w=>{
       box(g,0,base-.083,-.192,w+.033,high-base+.097,.38,earth,brick)
       bead(g,0,high-.086,.066,w+.11,.214,.542,chalk)
       middle(g,()=>row(Math.max(2,Math.floor(w/1.432)),1.412,u=>F(g,u,high-.072,.074,.022,.182,0xac9579)))
    })
    const p=(pt,h)=>[pt[0],h,pt[1]]
    port(g,low[i],low[j],w=>box(g,0,base-.013,.024,w+.021,eve-base+.042,.186,cap,IRON))
    slope(g,p(low[i],eve),p(low[j],eve),p(crown[j],top),p(crown[i],top),0x75746d,{warm:false,wide:1.077})
    const valley=i===6||i===7
    ridge(g,p(low[i],eve),p(crown[i],top),valley?0x68625c:0x898274,valley?.086:.133)
    port(g,crown[i],crown[j],w=>{
       box(g,0,top-.194,-.082,w+.153,.268,.241,0x8f7965)
       box(g,0,top+.062,-.072,w+.197,.096,.278,0xb29b7f)
    })
 }
 // Three inset rectangles share a single perimeter. Sheet seams are
 // concentrated inside the perimeter coping, away from the tiled hips.
 for(const [x,z,w,d] of [[-.144,-20.166,25.271,7.42],[11.117,-4.924,3.155,22.664],
                         [-2.472,14.953,20.106,17.331],[10.064,11.671,4.804,10.346]]){
    flatRoof(g,x,top+.016,z,w,d,0x978b79)
 }
}
function fanBank(g){
 B(g,0,0,0,1.446,.874,1.417,metal,.039,IRON)
 plenum(g,0,.146,.654,1.257,.563)
 box(g,0,.867,0,1.493,.062,1.482,light,IRON)
 g.cyl(0,.928,0,.587,.581,.179,light,11,IRON)
 g.cyl(0,1.079,0,.507,.504,.04,lace,11,IRON)
 middle(g,()=>{
    row(7,.137,x=>box(g,x,1.124,0,.026,.031,2*Math.sqrt(.249-x*x),light,IRON))
    g.cyl(0,1.123,0,.119,.114,.046,metal,8,IRON)
    for(const s of BOTH)box(g,s*.747,.133,.038,.043,.663,.128,0x736a5f,IRON)
 })
}
function conduit(g,x,z,w,y=top+.186,r=.541){
 B(g,x,y,z,w,r*.883,r,metal,.032,IRON)
 middle(g,()=>{
    row(Math.max(2,Math.round(w/1.419)),1.371,u=>{
       box(g,x+u,y-.033,z,.057,r+.027,r+.054,light,IRON)
       box(g,x+u,top+.021,z,.091,.203,.124,lace,IRON)
    })
 })
}
function skylight(g){
 const x=-3.859,z=19.458,w=12.689,d=2.793,y=top+.304
 box(g,x,top+.012,z,w,.312,d,metal,IRON)
 for(const s of BOTH){
    const A=[x-w*.5,y,z+s*d*.5],B=[x+w*.5,y,z+s*d*.5],C=[x+w*.5,y+.483,z],D=[x-w*.5,y+.483,z]
    g.quad(A,B,C,D,s>0?0xa0a9a3:0x88979b,DARK)
    g.tri(s<0?A:B,s<0?D:C,[x+s*w*.5,y,z-s*d*.5],0x767b77,IRON)
    row(11,w/10,u=>segment(g,[x+u,y+.02,z+s*d*.5],[x+u,y+.521,z],.072,light))
 }
 box(g,x,y+.462,z,w+.147,.097,.157,light,IRON)
}
export function hetianRoof(g){
 fold(g)
 skylight(g)
 const plant=(x,z,a,s=1)=>g.stock.place(g,'hetian-fan',fanBank,x,top+.047,z,a,s)
 // Rows of little pale exhaust heads along the rear face. Keep the
 // courtyard ridge clear of the tall masonry at the south-east.
 for(const x of [-10.814,-8.456,-4.319,-1.934,1.281,3.692,8.377,10.717]){
    plant(x,-22.418,PI,.88)
    if(x<5)plant(x,9.519,PI,.916)
 }
 conduit(g,-1.217,-20.87,21.369)
 conduit(g,-3.021,11.09,17.234,top+.156,.629)
 conduit(g,-3.614,21.528,12.379,top+.164,.531)
 for(const x of [-9.621,-7.123,-3.256,-1.612,1.124]){
    plant(x,22.595,0,.793)
    if(x< -3)chimney(g,x+.906,top+.409,11.088,.701,.162,pipe)
 }
 g.frame(-11.542,16.213,Q,()=>conduit(g,0,0,11.726,top+.221,.758))
 g.frame(7.067,11.47,Q,()=>conduit(g,0,0,8.362,top+.162,.513))
 for(const [x,z] of [[-11.514,14.149],[-11.509,18.348],[6.552,-20.863],[8.327,9.567]]){
    chimney(g,x,top+.522,z,.814,.168,pipe)
 }
}
