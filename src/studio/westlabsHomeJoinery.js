// Shutters and the narrow segment arches restored at Beiyuan. The light
// mortar and low stone socle differentiate it from the red reading rooms.
import {k,tint,vary,level,row,sides,PI,sin,cos,slab,skin,bead,rect,face,ceil,round,max,min,wall,
        casement,lamp} from './westlabsKit.js'
export const coal=0x615f59,bricks=0x7c8481,oak=0x503b32,rouge=0x794c33,plinth=0xbcb19a
export const floor=.501,eave=4.108

function stones(g,w){
 slab(g,0,-.011,-.043,w,.485,.299,0x938c7f,k.granite)
 slab(g,0,.408,-.037,w+.031,.092,.372,0xd0c6af,k.stone)
 level(g,105,()=>{
    const n=ceil(w/.594)
    row(n,w/n,x=>{
       const W=w/n*.468,h=.194,c=vary(g,0xb7a48b,.138)
       const a=.201+.034*g.rand()
       const p=(u,v)=>[x+u*W,a+v*h,.113+.042*g.rand()]
       const ring=[p(-.9,.535),p(-.48,.95),p(.423,.91),p(.939,.616),p(.986,-.562),p(.351,-1.17),p(-.77,-1.061),p(-.983,-.237)]
       for(let i=0;i<ring.length;i++)g.tri([x,a,.164],ring[i],ring[(i+1)%ring.length],vary(g,c,.056),k.granite)
    })
 })
}
function shutter(g){
 level(g,184,()=>{
    slab(g,0,0,0,.626,1.816,.089,0x503a30,k.wood)
    for(const s of sides)bead(g,s*.279,0,.047,.063,1.823,.061,0x6e4e3b,k.wood)
    for(const y of [.018,.851,1.761])bead(g,0,y,.047,.525,.054,.061,0x6d4a35,k.wood)
 })
 level(g,84,()=>{
    for(const a of [.096,.928]){
       row(10,.081,y=>{
          const shade=vary(g,oak,.174)
          g.quad([-.249,y,.09],[.249,y,.09],[.249,y+.051,.046],[-.249,y+.051,.046],shade,k.wood)
          skin(g,0,y+.004,.096,.498,.014,tint(shade,1.377),k.wood)
       },a+.359)
    }
    for(const s of sides)for(const y of [.158,1.513])slab(g,.274*s,y,.091,.084,.121,.019,0x413832,k.metal)
 })
}
export function archTop(g,x,y,w,rise,h=.266,depth=.031){
 const r=w*.5
 const point=(u,e=0,z=depth)=>[x+u*(r+e*.311),y+rise*(1-u*u)+e,z]
 for(let j=0;j<10;j++){
    const a=j*.2-1,b=a+.2
    g.quad(point(a),point(b),point(b,h),point(a,h),0x838273,k.stone)
 }
 level(g,146,()=>{
    const n=max(7,round(w/.109))
    for(let j=0;j<n;j++){
       const a=2*(j+.059)/n-1,b=2*(j+.949)/n-1,z=depth+.011+g.rand()*.014
       g.quad(point(a,.001,z),point(b,.001,z),point(b,h,z),point(a,h,z),vary(g,0x99998c,.134),0)
    }
 })
}

export function sash(ctx,g,x,w=1.344,lit=false,opt={}){
 const {arched=true,closed=false,bottom=1.341,height=1.872,shutters=true}=opt
 const y=bottom,t=y+height,r=w*.5,raise=arched?.161:.004
 const profile=u=>[x+u*r,t+(1-u*u)*raise]
 const outline=[[x-r,y],[x+r,y],...Array.from({length:9},(_,i)=>profile(1-i*.25))]
 const d=.151
 const color=lit?0x4d554e:0x4b6068
 level(g,267,()=>{
    face(g,outline,[],-d,color,lit?k.lit:k.dim)
    slab(g,x,y-.125,-.048,w+.206,.138,.416,0xcac1ab,k.stone)
    archTop(g,x,t,w,raise,.263)
 })
 level(g,184,()=>{
    const edge=0x392d26
    for(const s of sides){
       bead(g,x+s*(r-.044),y,-.112,.088,height,.083,oak,k.wood)
       bead(g,x+r*.49*s,y,-.103,.036,height+.097,.053,edge,k.wood)
    }
    bead(g,x,y,-.113,.08,height+raise,.072,oak,k.wood)
    bead(g,x,t-.354,-.101,w,.093,.079,oak,k.wood)
    skin(g,x,y+.727,-.061,w,.034,oak,k.wood)
    for(let i=0;i<8;i++)g.beam([...profile(i*.25-1),-.079],[...profile((i+1)*.25-1),-.079],.056,oak,4,k.wood)
 })
 level(g,105,()=>{
    bead(g,x,y-.061,.128,w+.212,.064,.118,0xddd4be,k.stone)
    bead(g,x,y+.042,-.058,w,.087,.065,rouge,k.wood)
    for(const s of sides){
       const X=x+s*.103
       g.box(X,y+.573,-.049,.027,.184,.069,0xab8553,0,k.metal)
    }
 })
 if(shutters)for(const s of sides){
    const offset=closed?r-.298:r+.332
    const angle=closed?.037*s:(-.16-.183*g.rand())*s
    ctx.put(g,'Old walnut shutters',shutter,x+offset*s,y+.013,.118,angle,min(1,w/1.261))
 }
 return {outline,lit,depth:d,far:0x473e35}
}

function covers(g,x,w,lit){
 const d=.206,t=2.968
 g.threshold(x,.928,w+.81,2.225,0,t)
 const outline=rect(x,floor,w,t-floor)
 level(g,267,()=>{
    casement(g,x,floor,-d,w,t-floor,2,3,lit,oak,184,84)
    bead(g,x,.532,-.087,w,.413,.144,0x543932,k.wood)
    archTop(g,x,t,w,.002,.248)
    g.box(x,1.385,-.063,.039,.268,.074,0xcc9e69,0,k.metal)
 })
 return {outline,depth:d,lit}
}

export function section(ctx,g,w,windows,door=null,shade=bricks,Y=eave,holes=[]){
 stones(g,w)
 const cuts=windows.map(([x,d,lit,opts])=>sash(ctx,g,x,d,lit,opts))
 if(door)cuts.push(covers(g,...door))
 wall(g,w,Y,.488,[...cuts,...holes],shade)
 // A few header bricks stand proud above the rough lime joint beneath
 // the eaves. The ordinary stretchers continue into the window reveals.
 level(g,146,()=>{
    const n=ceil(w/.46)
    row(n,w/n,x=>skin(g,x,Y-.244,.033,w/n-.012,.114,vary(g,shade,.101),0))
    for(const y of [Y-.286,.526])bead(g,0,y,.005,w+.026,.044,.094,tint(shade,1.063),0)
 })
}

export function halfMoon(g,x,y,r=.427){
 const p=(i,f=0)=>[x+(r+f)*cos(PI*i),y+(r+f)*.812*sin(PI*i)]
 const edge=[...Array(15)].map((_,i)=>p(i/14))
 face(g,edge,[],.024,0x3e332d,k.wood)
 for(let j=0;j<14;j++){
    const a=j/14,b=(j+1)/14
    g.quad([...p(a),.038],[...p(a,.194),.038],[...p(b,.194),.038],[...p(b),.038],vary(g,0xa09c89,.169),0)
    level(g,105,()=>{
       g.beam([...p(a,.027),.054],[...p(b,.027),.054],.027,oak,4,k.wood)
       g.beam([...p(a),.047],[...p(a,.2),.047],.007,0xc8c1af,4,0)
    })
 }
 level(g,146,()=>{
    for(let j=1;j<=4;j++){
       const h=r*.164*j,d=Math.sqrt(r*r-(h/.812)**2)
       bead(g,x,y+h,.057,d*1.88,.031,.068,0x665348,k.wood)
    }
    slab(g,x,y-.084,.027,r*2+.386,.081,.179,0xb0a796,k.stone)
 })
}

// South-facade screens have double-height glazing, oak bottom panels
// and a head of three by four little lights above each movable leaf.
export function screen(ctx,g,w,n,door=false){
 stones(g,w)
 const pitch=w/n,y=floor,t=3.713
 row(n,pitch,(x,i)=>{
    const u=(i%3===0)||(!door&&i===2)
    const pane=door?(i%2===0?0x536973:0x4e696a):0x566c6d
    skin(g,x,y,-.127,pitch+.007,t-y,pane,u?k.lit:k.dim)
    level(g,267,()=>{
       slab(g,x,y,-.046,pitch-.092,door?.383:.641,.084,vary(g,0x604137,.123),k.wood)
       for(const z of [...door?[y+.372]:[y+.663],2.911,t-.114])
          bead(g,x,z,-.015,pitch,.118,.127,oak,k.wood)
       for(const s of sides)bead(g,x+(pitch-.083)*.5*s,y,-.074,.095,t-y,.176,oak,k.wood)
    })
    level(g,146,()=>{
       row(5,pitch/5,v=>skin(g,v,3.024,-.051,.029,t-3.122,oak,k.wood),x)
       for(const Y of [3.207,3.392,2.038])skin(g,x,Y,-.044,pitch,.034,tint(oak,1.109),k.wood)
       if(!door)bead(g,x,y+.741,-.036,.048,1.741,.071,oak,k.wood)
       if(door&&(i===n/2-1||i===n/2)){
          bead(g,x+(i===n/2?-.332:.332),1.406,.091,.038,.563,.081,0xd7af76,k.metal)
       }
       const X=x+pitch*.292
       g.tri([X-.231,2.462,-.103],[X,2.816,-.103],[X+.088,2.816,-.103],u?0xa07d58:0x79908b,u?k.metal:k.dim)
    })
 })
 slab(g,0,t-.011,-.107,w+.041,.431,.309,0x543b2e,k.wood)
 if(door){
    for(const u of [-2.13,2.13])lamp(ctx,g,u,3.168,.408,.383)
    level(g,146,()=>{
       for(const u of [-2.13,2.13]){
          g.cyl(u,3.527,.182,.146,.147,.071,oak,7,k.metal)
          g.cyl(u,3.493,.182,.117,.114,.037,0xffdea1,7,k.lamp)
       }
    })
    g.threshold(0,1.434,w-.242,2.895,0,2.911)
 }
}

export function rain(g,x,y,z,t){
 const col=0x966040,shade=0x754331
 level(g,184,()=>{
    g.beam([x,y,z],[x,t,z],.063,col,7,k.metal)
    g.beam([x,t,z],[x,t+.142,z+.246],.061,shade,7,k.metal)
    g.beam([x,t+.142,z+.246],[x,t+.142,z+.688],.067,col,7,k.metal)
 })
 level(g,105,()=>{
    for(let u=y+.411;u<t-.241;u+=1.419)g.cyl(x,u,z,.083,.079,.067,shade,7,k.metal)
    g.beam([x,y,z],[x,y-.052,z+.178],.069,shade,7,k.metal)
    g.cyl(x,t-.081,z,.111,.119,.12,tint(col,1.094),7,k.metal)
 })
}
