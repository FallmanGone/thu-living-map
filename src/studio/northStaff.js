// On the eastern edge of the school's track the west walls read as a
// single line of punched windows, a drain and horizontal concrete joints.
// On the north returns the stair recesses have a conspicuous curved head.
import {PI,Q,duo,max,min,round,abs,level,tint,cos,sin,local,layout,rowOf,row,surface,bead,skin,
   lip,slab,top,wall,tin,stone,path,stair,drop,planter,coping,boundary,sheet,furnish,kerb,pad,
   verge,pot,ribbon,thicket} from './northKit.js'
import {condenser,vent,windowAt} from './northJoinery.js'
import {frontDoor,guard,plaque} from './northMasonry.js'
import {normalWindow,balcony} from './northXibei.js'
import {grass,trail} from './northPaths.js'

export const rowHouses=[524,525,526,527,574]
const concrete=[0xc5af98,0xc9b59f,0xc1ae98,0xcabbaa,0xc3b09a]
const chalk=0xd5c7ae,board=0x937e67,iron=0x585958,spandrel=0xbaa78e
const step=j=>.43+j*2.889,floors=6,y=step(floors)+.183
const high=+(y+.989).toFixed(3)
export const staffHeights=Object.fromEntries(rowHouses.map(i=>[i,high]))

function lines(g,w,c){
 const n=max(1,round(w/3.235)),lo=tint(c,.822)
 skin(g,0,.021,0,w,y,c,wall)
 skin(g,0,.018,.024,w,.594,tint(c,.751),stone)
 lip(g,0,.604,.093,w+.12,.108,.113,0xac987b)
 skin(g,0,y-.217,.041,w,.304,tint(c,.923),wall)
 coping(g,w,y-.176,tint(c,1.054),.291,.078,.727)
 level(g,184,()=>{
    for(let j=0;j<=12;j++){
       const h=step(j/2)-.123
       skin(g,0,h,.022,w,j%2?.027:.036,lo,stone)
    }
    for(let j=1;j<n;j++)skin(g,w*(j/n-.5),.628,.018,.031,y-.72,lo,stone)
 })
}
function balconyBar(g){
 const c=0x675e54
 level(g,146,()=>{
    for(const s of duo){
       bead(g,s*1.779,-.067,.064,.064,1.968,.099,c,tin)
       lip(g,0,.525+s*.299,.159,3.654,.056,.051,c,tin)
    }
    row(19,.184,x=>skin(g,x,.077,.131,.033,.739,c,tin))
 })
}
function sunRoom(ctx,g,x,p,j,o){
 const {n,paint}=o,w=3.54,h=w/2,d=1.478,mat=tint(paint,1.07+g.rand()*.051)
 // Small changes of balcony infill do not interrupt the stacked parapets.
 bead(g,x,.086,d/2,w,y-.079,d,mat,wall)
 for(const s of duo)g.frame(x+s*h,d*.5,-s*Q,()=>{
    for(let k=0;k<floors;k++)windowAt(ctx,g,k===5?'wash':'slit',0,step(k)+.924,0,.243)
    lip(g,0,y-.131,.118,d+.19,.21,.174,0xd1c4ad)
 })
 for(let k=0;k<floors;k++){
    const v=step(k),roll=g.rand()
    const id=roll<.102?'oxide':roll<.358?'loggia':'balcony'
    windowAt(ctx,g,id,x,v+.934,d,.566)
    lip(g,x,v-.139,d+.142,w+.119,.164,.155,0xcaba9e)
    skin(g,x,v+.015,d+.029,w+.023,.784,k<2?tint(mat,.919):mat,wall)
    if(k===0||k===1&&roll>.658)guard(ctx,g,x,v+.826,d,true)
    else if(roll<.194||k===5&&j%2===1){
       ctx.repeat('steel balcony',balconyBar,g,x,v+.887,d+.083)
    }else if(roll>.845){
       planter(ctx,g,x+.58,v+.713,d+.273,.829)
    }else if(roll>.377&&roll<.514){
       level(g,146,()=>{
          lip(g,x,v+2.714,d+.764,3.666,.107,.86,n%2?0x586774:0x608070,tin)
          for(const s of duo)g.beam([x+s*1.498,v+2.229,d+.122],[x+s*1.512,v+2.733,d+.696],.039,iron,5,tin)
       })
    }
    if(k>0&&roll<.263)condenser(ctx,g,x-.896,v+.029,d+.283,.978)
 }
 // The broad pale caps, paired short vents and a dark square behind
 // them are individually legible in the overhead reference.
 slab(g,x,y-.101,-1.208,3.764,.29,5.622,tint(chalk,.929),stone)
 top(g,x,y+.196,-1.132,3.51,5.234,0xb2a48d,stone)
 for(const s of duo){
    g.frame(x+s*1.922,-1.119,-s*Q,()=>lip(g,0,y+.114,.061,5.654,.213,.153,chalk))
    vent(ctx,g,x+s*min(3.456,p*.345),y,-7.781,s<0?.664:.719)
 }
 vent(ctx,g,x,y,-5.112)
 if(j%2===1)level(g,146,()=>slab(g,x-.167,y,-6.203,.233,.494,.263,board,tin))
}
function sun(ctx,g,w,o){
 const n=round(w/9.14)
 rowOf(n,w,(x,i,p)=>{
    sunRoom(ctx,g,x,p,i,o)
    for(const s of duo){
       const u=x+p*.359*s
       for(let j=0;j<floors;j++){
          if(j>0&&j<5&&s<0&&i%2===0)normalWindow(ctx,g,u,j,'frame',0,true,true)
          else normalWindow(ctx,g,u,j,s<0?'wing':'frame')
       }
    }
    level(g,146,()=>skin(g,x,y+.12,1.717,3.788,.231,spandrel,wall))
    if(i)drop(g,x-p*.5,.126,y-.386,0xbdb196)
    if((i+o.n)%3===0)verge(ctx,g,x-p*.22,2.846,.566,.894,(i+o.n)%4,true)
 })
 pad(ctx,g,0,.819,w+.102,1.689,0xa08c72,.088,stone)
 kerb(g,-.039,1.68,w+.104,.001,.034,.147,0xb7a68c)
 thicket(ctx,g,[[-.471*w,2.438,.835],[-.234*w,2.249,1.118],[-.064*w,2.196,.796]],o.n,1.083)
 thicket(ctx,g,[[.071*w,2.292,.924],[.259*w,2.479,1.197],[.452*w,2.211,.817]],o.n+3,1.021)
 ribbon(ctx,g,[[.113*w,3.337,.779],[.256*w,3.413,1.113],[.364*w,3.228,.879]],o.n,.566)
}
function archCrown(g){
 const count=10
 for(let i=0;i<count;i++){
    const p=PI*i/count,q=PI*(i+1)/count
    const rim=(a,d,z)=>[cos(a)*(1.14+d),sin(a)*(1.233+d),z]
    const u=rim(p,0,.264),v=rim(q,0,.264)
    g.quad(u,v,rim(q,.214,.264),rim(p,.214,.264),chalk,wall)
    g.quad(u,v,rim(q,0,.043),rim(p,0,.043),0x9c8a75,stone)
    g.tri([0,0,.041],rim(p,0,.041),rim(q,0,.041),0x99846e,wall)
    level(g,105,()=>g.quad(rim(p,.062,.281),rim(q,.062,.281),rim(q,.116,.281),rim(p,.116,.281),0xbaab92,stone))
 }
}
function stairBay(ctx,g,x,n,t,o,entrance){
 const h=y-1.818
 skin(g,x,1.716,.04,2.317,h-1.716,0x9c8a75,wall)
 for(const s of duo)bead(g,x+1.237*s,.18,.131,.219,h-.177,.27,chalk,wall)
 ctx.repeat('stair arch',archCrown,g,x,h,0,0,1,267)
 for(let j=entrance?1:0;j<floors;j++){
    const Y=step(j)+.187
    windowAt(ctx,g,'stair',x,Y,.05,.225)
    lip(g,x,Y-.322,.138,2.214,.191,.129,0xb39f81)
    level(g,146,()=>lip(g,x,Y+1.651,.136,1.468,.073,.142,0xb4a98e))
 }
 for(const s of duo){
    const X=x+s*t*.329
    for(let j=0;j<floors;j++)normalWindow(ctx,g,X,j,s>0?'half':'frame',0,true,false)
 }
 drop(g,x+t*.489,.122,y-.434,0xd9cdb3)
 if(!entrance){
    grass(ctx,g,x,3.638,t-.098,4.736,0,o.n%2?0x849544:0x839049)
    const X=x+t*.216
    if(o.n===19||o.n===21){
       surface(g,()=>slab(g,x,.038,3.042,t-.295,.123,3.167,0x718246,11))
       kerb(g,x,4.612,t-.211,0,.134,.091,0xb6a07f,.113)
    }
    if(o.n%2===0)verge(ctx,g,X,3.657,.242,.807,2,true)
    else {
       thicket(ctx,g,[[x-t*.325,2.269,.783],[x-.472,2.153,1.119],[X+.499,2.446,.863]],o.n,1.145)
       ribbon(ctx,g,[[x-t*.316,3.12,.828],[x-.866,3.246,1.087],[X+.218,3.356,.749]],o.n+2,.493)
       ctx.put(g,'lilac',x+t*.246,4.256,.886)
    }
    return
 }
 frontDoor(ctx,g,x,n,1)
 const localLine=layout.roads[o.n===23?961:663-o.n][0].map(([x,z])=>local(x,z,g))
 const a=localLine.at(-2),b=localLine.at(-1)
 const u=max(min(x,max(a[0],b[0])),min(a[0],b[0]))
 const z=o.n===23?(t>9.13?5.025:5.202):a[1]+(b[1]-a[1])*(u-a[0])/(b[0]-a[0])
 const stop=o.n===23?z:max(3.882,z-.313)
 const bend=o.n!==23&&abs(x-u)>1.192
 trail(ctx,g,bend?[[x,1.765],[x,stop-.994],[u,stop-.297]]:[[x,1.765],[x,stop]],2.527,0xb19d81,.122,path,true)
 pad(ctx,g,x,2.918,4.117,1.844,0xb09d86,.118)
 if(n%2===0){
    pot(ctx,g,x+1.637,2.411,.124,1.103,'white')
    pot(ctx,g,x+1.599,3.233,.126,.923,'rose')
 }else furnish(ctx,g,'bin',x-1.633,2.63,0,.119,0,true)
 if(n===1||n===3)furnish(ctx,g,'lamp',x+1.629,3.422,0,.108,.857,true)
 const half=t/2
 grass(ctx,g,x,3.446,t-.137,4.611,0,0x899945)
 for(const s of duo){
    const X=x+s*(half-1.248)
    thicket(ctx,g,[[X-.607,1.557,.874],[X+.699,1.38,1.051]],n+o.n,.959)
    if(s>0&&t>8.735)ribbon(ctx,g,[[X-.711,2.292,.851],[X+.912,2.21,.916]],n,.497)
 }
}
function back(ctx,g,w,o){
 const total=max(1,round(w/9.147))
 const gates=total===5?[0,2,4]:total>=3?[0,total-1]:[0]
 rowOf(total,w,(x,j,t)=>{
    const active=gates.includes(j)
    if(active)o.units++
    stairBay(ctx,g,x,o.units,t,o,active)
    if(!active&&j%2===1)ctx.ivy.cover(g,min(t*.392,3.073),.626,5.517,[[x-.583,1.008,1.274,2.379]],
       {x,grade:.893,depth:.288,amount:(x,y)=>1.147-y*.125})
 })
 pad(ctx,g,0,.596,w+.216,1.288,0x9e8b72,.09,stone)
}
function end(ctx,g,w,o,west){
 const s=west?1:-1,u=w*.028*s
 for(let j=0;j<floors;j++){
    const h=step(j)
    windowAt(ctx,g,'slit',u,h+.858,.019,.196)
    lip(g,u,h+.754,.243,1.202,.093,.254,0x988971)
    if(j===0)level(g,105,()=>row(6,.151,t=>skin(g,t+u,h+.881,.167,.027,1.577,iron,tin)))
 }
 drop(g,w*.271*s,.177,y-.286,0xd9cdaf)
 plaque(ctx,g,west?-w*.263:-w*.407,4.446,o.n,'宿舍')
 if(west&&o.n%2===0)ctx.ivy.cover(g,w*.365,.486,6.431,[],{
   x:w*.319,depth:.169,grade:.997,amount:(x,y)=>.986-y*.102})
 if(!west){
    for(let j=0;j<floors;j++)normalWindow(ctx,g,-u+w*.271,j,'wash')
 }
}
function shortWing(ctx,g,w,o,front){
 const t=front?1:-1
 for(let j=0;j<floors;j++){
    normalWindow(ctx,g,-w*.259,j,t===1?'frame':'half')
    normalWindow(ctx,g,w*.242,j,'frame')
    if(w>9.028)windowAt(ctx,g,'end',0,step(j)+.911,0,.36)
 }
 if(front)drop(g,-w*.457,.134,y-.381,0xbaae94)
 if(!front)for(const s of duo){
    vent(ctx,g,w*.269*s,y,-2.716,.74)
    vent(ctx,g,w*.245*s,y,-8.931,.674)
 }
}
function flank(ctx,g,w,o,east){
 const t=east?1:-1
 if(w>13.72&&o.n!==23)balcony(ctx,g,-t*w*.299,3.17,0,o,t,true)
 else for(let j=0;j<floors;j++)normalWindow(ctx,g,-t*w*.257,j,'half')
 for(let j=0;j<floors;j++){
    normalWindow(ctx,g,t*w*.263,j,'frame',0,true,true)
    if(w>=11.817)windowAt(ctx,g,'wash',0,step(j)+1.026,0,.419)
 }
 drop(g,t*w*.441,.107,y-.457,0xd9c6b1)
 if(east&&w>12.621)plaque(ctx,g,-w*.117,5.526,o.n,'宿舍')
}
function staffHouse(ctx,g,b){
 const n=rowHouses.indexOf(b.i)+19,paint=concrete[n-19]
 const o={n,y,paint,floors,units:0,ground:0x9e8b77}
 sheet(g,b.rings,y,n===20||n===23?0x8d8a7b:0x807d71)
 boundary(g,b.rings[0],(w,j,c,s)=>{
    const [x,z]=local(g.x,g.z,b)
    const west=x< -b.w/2+.654,east=x>b.w/2-.593
    lines(g,w,paint)
    if(w<4.026)return
    if(c>.831){
       if(w>20.377)sun(ctx,g,w,o)
       else shortWing(ctx,g,w,o,true)
    }else if(c<-.813){
       if(w>19.933)back(ctx,g,w,o)
       else shortWing(ctx,g,w,o,false)
    }else if(abs(s)>.83){
       if(west||n===23&&east)end(ctx,g,w,o,west)
       else if(w>8.143)flank(ctx,g,w,o,east)
       else if(w>5.38)for(let k=0;k<floors;k++)windowAt(ctx,g,'wash',0,step(k)+1.057,0,.314)
    }
    pad(ctx,g,0,.458,w+.076,1.038,0xa69073,.087,stone)
 })
}
export function staff(ctx){
 for(const i of rowHouses)ctx.draw(i,staffHouse)
}
