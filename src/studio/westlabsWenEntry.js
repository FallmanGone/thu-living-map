// A stone stair that turns to the right at its intermediate landing.
// Two historical views supply different faces of the same mesh canopy.
import {k,level,row,wall,stairs,top,bead,slab,skin,vary,sides,Q,lamp} from './westlabsKit.js'
import {sash,apron,margin} from './westlabsBricks.js'
import {condenser} from './westlabsIron.js'
import {entrance} from './stacksScreen.js'
import {tub} from './westlabsReading.js'

export const red=0xcc795b,ochre=0xb86149,pale=0xe7dcc6,stone=0xcbbca3,
      brass=0xc49a58,iron=0x43484a,light=0xd8d1b8,base=0xa09785,
      ground=2.071,roof=14.079,brow=14.694

export function narrow(g,x,y,w=1.379,h=2.314,opts={}){
 const {cream=false,light=.267,wide=false,grille=0,off=.196}=opts
 if(cream)level(g,267,()=>margin(g,x,y,w,h,pale,.142,.086))
 else level(g,184,()=>{
    const n=Math.round(w/.213),pitch=(w+.136)/n
    row(n,pitch,u=>skin(g,u,y+h+.005,.009,pitch-.011,.213,vary(g,ochre,.13),0),x)
 })
 const cut=sash(g,x,y,w,h,{shade:iron,cols:wide?4:2,rows:h>2.53?3:2,light,
   sill:cream?pale:stone,depth:off,blind:.407,bars:grille,stool:.094})
 level(g,146,()=>{
    skin(g,x+.021,y+.091,-off+.047,.026,h-.176,0xbfa47b,k.metal)
    if(wide)for(const s of sides)skin(g,x+s*w*.25+.019,y+.079,-off+.053,.027,h-.177,0xa7957d,k.metal)
    skin(g,x,y+h*(h>2.53?.666:.5)+.012,-off+.054,w-.089,.026,0xb7a180,k.metal)
 })
 return cut
}
export function column(g,x,y,t,w,z=.026,dye=pale){
 slab(g,x,y,z*.5,w,t-y,.124+z,dye)
 level(g,146,()=>{
    const n=Math.ceil((t-y)/1.252)
    row(n-1,(t-y)/n,Y=>skin(g,x,Y,.071+z,w-.011,.025,0x827768,k.wall),(t+y)*.5)
 })
}
function grate(ctx,g,w,d,y){
 const beam=0xd7d0c0,edge=0xf1ebda
 slab(g,0,y,.5*d,w,.094,d,0x82918d,k.dim)
 level(g,267,()=>{
    row(6,(w-.193)/5,x=>{
       g.box(x,y-.134,.5*d,.103,.194,d+.033,beam,0,k.metal)
       bead(g,x,y-.158,.5*d,.167,.047,d+.093,edge,k.metal)
    })
    row(4,(d-.111)/3,z=>bead(g,0,y-.033,z,w-.125,.166,.115,beam,k.metal),d*.5)
    for(const q of sides)g.box(q*.5*w,y-.091,d*.5,.103,.241,d+.077,edge,0,k.metal)
    g.box(0,y-.083,d,w+.191,.244,.108,edge,0,k.metal)
 })
 level(g,105,()=>{
    row(35,w/35,x=>top(g,x,y+.102,.5*d,.038,d-.071,light,k.metal))
    row(23,d/23,z=>top(g,0,y+.107,z,w-.089,.036,light,k.metal),d*.5)
    row(6,(w-.191)/5,x=>{
       for(const z of [.169,1.063,d-.156]){
          top(g,x,y+.151,z,.156,.138,0x716961,k.metal)
          g.cyl(x,y+.153,z,.039,.036,.043,brass,6,k.metal)
       }
    })
 })
 for(const s of sides){
    g.cyl(.921*s,y-.193,.648,.196,.199,.089,0x756b5f,10,k.metal)
    g.cyl(.921*s,y-.209,.648,.172,.173,.073,0xffe6b0,10,k.lamp)
    lamp(ctx,g,.937*s,y-.492,.706,.441)
 }
}
function steps(ctx,g){
 const sienna=0xaf9472,buff=0xd2c1a5,mid=1.193
 slab(g,0,.082,.938,4.903,ground-.081,2.119,buff)
 slab(g,0,ground-.116,1.049,4.917,.132,2.214,0xdfd1be)
 g.frame(-2.449,1.131,Q,()=>stairs(g,0,mid,0,2.249,5,(ground-mid)/5,.389,0xdccfb9))
 slab(g,-5.628,.093,1.107,2.503,mid-.098,2.223,stone)
 slab(g,-5.64,mid-.072,1.096,2.609,.076,2.297,0xcebea7)
 slab(g,-2.174,.09,2.672,9.358,mid-.091,.939,stone)
 stairs(g,-2.174,.155,3.119,9.374,6,(mid-.155)/6,.373,0xd5c6ac)
 for(const x of [-7.091,2.735]){
    const Z=5.412
    const phase=t=>mid+.537-(t-3.058)*(mid-.107)/(Z-3.058)
    slab(g,x,.076,1.529,.351,mid+.433,3.154,sienna)
    slab(g,x,mid+.427,1.525,.411,.09,3.194,buff)
    for(const side of sides){
       const u=x+side*.175
       g.quad([u,.078,3.053],[u,.078,Z],[u,phase(Z),Z],[u,phase(3.053),3.053],sienna,k.stone)
    }
    g.quad([x-.175,phase(Z),Z],[x+.175,phase(Z),Z],[x+.175,phase(3.053),3.053],[x-.175,phase(3.053),3.053],buff,k.stone)
    slab(g,x,.075,Z,.351,phase(Z)-.074,.043,sienna)
    level(g,105,()=>g.beam([x,phase(Z),Z],[x,phase(3.053),3.053],.144,buff,4,k.stone))
 }
 slab(g,.004,mid-.017,2.167,5.107,1.738,.285,sienna)
 slab(g,.004,mid+1.701,2.166,5.187,.114,.341,buff)
 skin(g,.021,mid+.233,2.315,4.572,1.272,0x8a7661,k.stone)
 skin(g,.021,mid+.278,2.321,4.481,1.184,0xc4ae8f,k.stone)
 const P=(u,v,z=2.314)=>[u,v,z]
 for(const z of [2.014,2.314]){
    const strip=[[-2.513,mid+.048],[-4.477,mid-.029],[-4.477,mid+.796],[-2.513,mid+1.731]]
    g.quad(...strip.map(([u,v])=>P(u,v,z)),sienna,k.stone)
 }
 g.quad(P(-2.507,mid+1.732,2.303),P(-2.512,mid+1.732,2.009),P(-4.477,mid+.802,2.009),P(-4.477,mid+.802,2.308),buff,k.stone)
 g.beam(P(-2.511,mid+1.773,2.153),P(-4.466,mid+.838,2.153),.174,buff,4,k.stone)
 slab(g,2.468,mid-.024,1.078,.192,1.714,2.174,sienna)
 bead(g,2.467,mid+1.664,1.091,.258,.118,2.224,buff)
 for(const [x,z,s] of [[-7.439,5.626,1.327],[3.104,5.437,1.104],[3.143,4.878,.756]])tub(ctx,g,x,.164,z,s,x>0?'white':'apricot')
}
function tablet(g){
 const text='松山金炯珠楼'
 level(g,184,()=>{
    row(text.length,.499,(y,i)=>{
       const glyph=text[text.length-i-1]
       g.sign(glyph,-3.147,y,.023,.483,.431,0x724c2f)
       g.sign(glyph,-3.136,y+.023,.051,.473,.418,0xf7cf77)
    },5.548)
    slab(g,-6.309,3.134,.027,.469,.969,.092,0x60473d,k.wood)
    row(3,.267,(y,i)=>g.sign('文北楼'[2-i],-6.309,y,.078,.288,.213,0xbac2b4),3.611)
    for(let i=0;i<4;i++){
       const x=-5.319+i*.803
       slab(g,x,3.207,.013,.771,.524,.062,i%2===0?0xcfac6d:0xab936e,k.metal)
       skin(g,x,3.559,.051,.248,.031,0x615343,k.metal)
       skin(g,x,3.278,.052,.601,.027,0x6c5646,k.metal)
       for(let q=0;q<4;q++)skin(g,x+(.162*q-.242),3.353,.059,.114,.122,0x514337,k.metal)
    }
 })
}
export function bay(ctx,g,w){
 const offset=w*.5-3.739,width=4.899
 const slots=[]
 g.frame(offset,0,0,()=>{
    slots.push({outline:[[-1.84,ground],[1.84,ground],[1.84,ground+2.967],[-1.84,ground+2.967]],depth:.653,far:0x536771,lit:true})
    entrance(ctx,g,3.678,ground,-.653,4,2.869,.236)
    for(const x of [-1.491,0,1.491]){
       slots.push(narrow(g,x,6.141,1.016,2.438,{cream:true,light:.389,off:.237}))
       slots.push(narrow(g,x,10.324,1.016,2.452,{off:.239}))
    }
    skin(g,0,5.029,.009,width,.943,pale,k.wall)
    for(const s of sides){
       column(g,s*2.161,.836,5.239,.642,.166,0xe1ceb1)
       column(g,s*2.176,5.213,9.152,.556,.086,pale)
       column(g,s*.742,5.956,8.755,.424,.066,pale)
    }
    slab(g,0,8.664,.002,width,.553,.254,pale)
    bead(g,0,9.149,-.042,width+.256,.137,.461,0xe9d3b7)
    level(g,146,()=>row(5,.962,x=>skin(g,x,8.691,.135,.034,.412,0xb49c7c)))
    condenser(ctx,g,-2.294,6.371,.154,0,.874)
    condenser(ctx,g,2.522,10.482,.009,0,.876)
    grate(ctx,g,4.731,3.109,5.628)
    steps(ctx,g)
    tablet(g)
    g.threshold(0,.927,3.751,1.986,0,ground+2.868)
 })
 wall(g,w,roof,.172,slots.map(o=>({...o,outline:o.outline.map(([x,y])=>[x+offset,y])})),red)
 apron(g,w,.846,base)
}
