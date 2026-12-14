// Brick, anodised steel and precast concrete in the classroom quarter.
// Coordinates stay in the survey frame of each separate building.
import {
  crafts,origin,buildings,block,level,flat,random,row,list,BOTH,pick,world,local,
  PI,Q,TAU,sin,cos,max,min,round,ceil,floor,abs,hypot,atan2,tint,blend,vary,lamp,rect,
  face,reveal,box,area,port,turn,orb,crest,lerp,put
} from './schoolCraft.js'
import {skin,top,slab,bead,post} from './forumKit.js'
export {
  crafts,origin,buildings,block,level,flat,random,row,list,BOTH,pick,world,local,
  PI,Q,TAU,sin,cos,max,min,round,ceil,floor,abs,hypot,atan2,tint,blend,vary,lamp,rect,
  face,reveal,box,area,port,turn,orb,crest,lerp,put,skin,top,slab,bead,post
}

export const k={brick:1,metal:3,glass:4,wood:5,glow:6,dark:7,stone:8,roof:9,wall:10,
 grass:11,pave:13,road:14,walk:15,paint:18,lamp:19,bark:23,rock:26,gold:27,leaf:28}
export const ink=0x39383b,steel=0x52565b,alum=0xb5b3a9,night=0x363a43,chrome=0xd3d5ce,
  blue=0x63828c,lagoon=0x557784,bronze=0xa87b4b,brass=0xe8c283,ivory=0xf4e8d0,
  limestone=0xd9c6ad,sand=0xbeae99,grey=0x938878,grout=0x756961,ash=0xaea69a,
  asphalt=0x918c80,putty=0xb8afa4,zinc=0x899297,slate=0x6b6f72
export const L=(g,fn)=>level(g,105,fn)
export const M=(g,fn)=>level(g,184,fn)
export const N=(g,fn)=>level(g,65,fn)
export const arc=(x,z,r,from,to,n)=>list(n+1,i=>[x+r*cos(lerp(from,to,i/n)),z+r*sin(lerp(from,to,i/n))])
export const perp=(x,z,d,a)=>[x-d*sin(a),z+d*cos(a)]
export const spin=(p,theta)=>[p[0]*cos(theta)-p[1]*sin(theta),p[1]*cos(theta)+p[0]*sin(theta)]
export const along=(p,q,t)=>[lerp(p[0],q[0],t),lerp(p[1],q[1],t)]
export const choose=(seed,v)=>v[floor(seed*v.length)]
export const panel=(g,x,y,z,w,h,c,kind=k.wall)=>{if(w>.002&&h>.002)skin(g,x,y,z,w,h,c,kind)}
export const ring=(g,loop,f,closed=true)=>{
 for(let i=0;i<loop.length-(closed?0:1);i++){
   const a=loop[i],b=loop[(i+1)%loop.length]
   if(hypot(b[0]-a[0],b[1]-a[1])>.003)port(g,a,b,len=>f(len,i,a,b))
 }
}
export function shop(ctx,site=origin,move=127){
 const item=typeof site==='number'?buildings[site]:site
 const add=(geo,...args)=>{
   geo.userData.civil=item===origin?'court':String(item.i)
   return ctx.add(geo,...args)
 }
 return crafts({...ctx,add},item,move)
}
export const relative=(g,x,z)=>[g.x+g.c*x-g.s*z,g.z+g.s*x+g.c*z]
export function stock(ctx){
 const all=new Map()
 return {
   put(key,fn,g,x,y,z,a=0,s=1){
     let row=all.get(key)
     if(!row)all.set(key,row={fn,sites:[]})
     put(g,row.sites,x,y,z,a,s)
   },
   finish(){
     for(const [key,{fn,sites}] of all){
        const g=shop(ctx,origin,105)
        fn(g)
        g.emit(sites,(m,geo)=>{
          geo.userData.civil=key
          if(m&&key.startsWith('bike-')){
            const old=m.userData.crop
            m.userData.crop=(quick,span)=>span<267&&old?.(quick,span)!==false
          }
        })
     }
   }
 }
}

// A roof face keeps one set of grain and slate coordinates through its
// concave corners. In particular the seams do not rotate around a drum.
export function roof(g,outline,y,c=ash,holes=[],angle=0,scale=1){
 const b=g.buf.get('solid',g.useDetail),first=b.pos.length
 g.cap([outline,...holes],y,c,73)
 const uv=[],s=sin(angle+g.a),a=cos(angle+g.a)
 for(let i=first;i<b.pos.length;i+=3){
   const x=b.pos.data[i]-g.x,z=b.pos.data[i+2]-g.z
   uv.push((a*x+s*z)/scale,(a*z-s*x)/scale)
 }
 ;(g.clay??=[]).push([first/3*2,uv])
}
// Flat-roof upstand with a folded metal cap and a shadow at the join.
export function parapet(g,w,y,h,c,{x=0,z=0,d=.291,cap=putty,t=.084,joint=2.54,over=.027}={}){
 slab(g,x,y,z-d*.5,w+over,h,d,c,k.wall)
 top(g,x,y+h+.018,z-d*.5,w+over,d+.106,cap,k.metal)
 M(g,()=>{
   panel(g,x,y+h-.098,z+.009,w,.074,tint(c,.807))
   bead(g,x,y+h-t+.019,z-d*.5,w+.016,t,d+.102,cap,k.metal)
   panel(g,x,y+.012,z-d-.014,w,.144,tint(c,.706),k.roof)
 })
 L(g,()=>{
   const n=max(1,round(w/joint))
   row(n-1,w/n,u=>{
     top(g,x+u,y+h+.026,z-d*.5,.025,d+.102,tint(cap,.658),k.metal)
     skin(g,x+u,y+h-t+.019,z+.056,.019,t,tint(cap,.679),k.metal)
   })
 })
}
export function coping(g,loop,y,h,c,options={}){
 ring(g,loop,(w,i)=>parapet(g,w,y,h,c,{...options,over:options.over??min(.27,w*.079)}))
}

// Horizontal joints divide broad panels of terra-cotta cement. Their
// slight differences of hue are most visible in the shade under an eave.
export function seams(g,x,y,z,w,h,c,{step=1.011,width=2.293,fade=.162,vertical=true,salt=.083}={}){
 const m=max(1,round(h/step)),n=max(1,round(w/width)),dy=h/m,dx=w/n
 const tone=tint(c,1-fade)
 level(g,146,()=>row(m-1,dy,v=>skin(g,x,y+h*.5+v,z+.017,w,.027,tone,k.wall)))
 L(g,()=>{
   if(vertical)row(n-1,dx,u=>skin(g,x+u,y,z+.016,.022,h,tint(c,1-fade*.648),k.wall))
   const r=random(round(8731*g.x+6733*g.z+x*5461+y*911))
   for(let j=0;j<m;j++)for(let i=0;i<n;i++)if(r()<.296){
     skin(g,x+(i+.5-n*.5)*dx,y+j*dy+.042,z+.012,dx-.04,dy-.058,tint(c,1+salt*(r()-.5)),k.wall)
   }
 })
}
export function board(g,x,y,z,w,h,c,opts={}){
 panel(g,x,y,z,w,h,c,opts.kind||k.wall)
 if(w>.29&&h>.45)seams(g,x,y,z,w,h,c,opts)
}

// Actual window wall behind the sun screens. Each cell has its own dusk
// light while the central rails and the little opening lights cast shadows.
export function ribbon(g,x,y,z,w,h,n,opts={}){
 if(w<.03||h<.03)return
 const {casework=0x51403b,glass=blue,style='ribbon',bar=.087,stop=.107,depth=.118,
     jambs=1,opening=.089,division=.732,brown=0x5f4438,foot=false,rows=1}=opts
 const d=w/n,story=h/rows
 g.facade(x,y,z,w,h,rows,n,brown,0,{kind:'wall',glass,trim:casework,ww:.982,wh:.955,style})
 M(g,()=>{
   for(const s of BOTH){
     panel(g,x+s*(w*.5-.039),y,z+.036,.093,h,casework,k.metal)
     panel(g,x,y+(h-.091)*(s+1)*.5,z+.034,w,.091,casework,k.metal)
   }
   for(let j=0;j<rows;j++){
     if(division)skin(g,x,y+(j+division)*story,z+.044,w,.079,casework,k.metal)
     if(foot)skin(g,x,y+j*story+.183,z+.046,w,.053,alum,k.metal)
   }
   if(jambs)row(n-1,d,(u,i)=>{
     if((i+1)%jambs===0)post(g,x+u,y,z+depth*.421,bar,h,depth,casework,k.metal)
   })
 })
 L(g,()=>{
   for(let j=0;j<rows;j++){
     const bottom=y+j*story
     if(division)bead(g,x,bottom+story*division,z+.082,w,.071,.085,casework,k.metal)
     bead(g,x,bottom-.023,z+.083,w+stop*.226,.085,stop+.073,tint(casework,1.21),k.metal)
     if(!opening||!division)continue
     row(n,d,u=>{
       if(g.rand()>opening)return
       const p=x+u,Y=bottom+story-.104,H=story*(1-division)-.193,W=d-.122,D=.143+g.rand()*.282
       if(H<.139||W<.181)return
       const a=[p-W/2,Y-H,z+.066+D],b=[p+W/2,Y-H,z+.066+D],
         A=[p-W/2,Y,z+.066],B=[p+W/2,Y,z+.066]
       panel(g,p,Y-H,z+.033,W,H,night,k.metal)
       g.quad(a,b,B,A,vary(g,glass,.113),k.dark)
       for(const [P,R] of [[a,b],[a,A],[b,B]])g.beam(P,R,.043,casework,4,k.metal)
       N(g,()=>g.beam([p-W/2,Y-H,z+.017],a,.019,alum,4,k.metal))
     })
   }
 })
}
export function door(g,x,y,z,w,h,{n=2,trim=steel,glass=0x52717a,sash=0x805487,light=false}={}){
 const p=w/n
 panel(g,x,y,z,w,h,night,k.metal)
 row(n,p,(u,i)=>{
   panel(g,x+u,y+.059,z+.018,p-.081,h-.146,glass,light?k.glass:k.dark)
   M(g,()=>{
     post(g,x+u-p*.5+.012,y,z+.058,.069,h,.082,trim,k.metal)
     bead(g,x+u,y+.037,z+.069,p-.061,.087,.062,alum,k.metal)
     if(sash)skin(g,x+u,y+1.071,z+.086,p-.07,.151,sash,k.wall)
   })
   L(g,()=>{
     const X=x+u+(i%2===0?1:-1)*(p*.5-.159)
     g.cyl(X,y+.889,z+.186,.025,.025,.65,chrome,6,k.metal)
     for(const Y of [.905,1.527])g.beam([X,y+Y,z+.19],[X,y+Y,z+.054],.027,chrome,5,k.metal)
     if(sash)row(6,.079,v=>skin(g,x+u+v,y+1.124,z+.091,.021,.039,ivory,k.wall))
   })
 })
 M(g,()=>{
   post(g,x+w*.5-.023,y,z+.058,.069,h,.082,trim,k.metal)
   bead(g,x,y+h-.116,z+.063,w,.129,.132,trim,k.metal)
 })
}
export function rails(g,x,y,z,X,Y,Z,count,c=alum,h=.943,r=.033,bars=1){
 const a=[x,y+h,z],b=[X,Y+h,Z]
 M(g,()=>{
   g.beam(a,b,r*1.258,c,6,k.metal)
   for(let j=0;j<=count;j++){
     const t=j/count,u=lerp(x,X,t),v=lerp(z,Z,t),d=lerp(y,Y,t)
     g.beam([u,d-.078,v],[u,d+h,v],r,c,5,k.metal)
   }
 })
 L(g,()=>{
   row(bars,(h-.12)/(bars+1),o=>{
     const offset=h*.488+o
     g.beam([x,y+offset,z],[X,Y+offset,Z],r*.78,c,5,k.metal)
   })
 })
}
export function steps(g,x,z,w,h,n=4,run=.358,landing=.71,base=.102,c=limestone){
 const rise=(h-base)/n
 if(landing>0)slab(g,x,.009,z+landing/2,w,h-.009,landing+.02,c)
 for(let i=0;i<n;i++){
   const v=z+landing+(i+.5)*run,y=h-i*rise
   slab(g,x,.011,v,w,y-.035,run+.014,tint(c,.861))
   M(g,()=>{
     bead(g,x,y-.055,v+.021,w+.031,.057,run+.047,c)
     const m=max(1,round(w/1.726))
     row(m,w/m,u=>top(g,x+u,y+.006,v+.013,w/m-.016,run-.01,vary(g,c,.065),k.stone))
   })
   N(g,()=>skin(g,x,y-.027,v+run*.5+.046,w,.019,tint(c,1.12),k.stone))
 }
}
export function downlight(ctx,g,x,y,z,power=.46,r=.168,cold=0){
 M(g,()=>{
   g.cyl(x,y-.058,z,r*1.16,r*1.28,.081,steel,10,k.metal)
   g.cyl(x,y-.086,z,r,r*1.083,.042,cold?0xfff0ca:0xffdea1,10,k.glow)
 })
 if(power>0)lamp(ctx,g,x,y-.255,z,power,cold)
}
export function glyphs(g,text,x,y,z,w,h,c,vertical=false){
 const s=[...text],d=(vertical?h:w)/s.length
 for(let i=0;i<s.length;i++){
   const u=(i-(s.length-1)*.5)*d
   g.sign(s[i],vertical?x:x+u,vertical?y-u:y,z,vertical?w:d*1.103,vertical?d*1.044:h,c)
 }
}
export function label(g,name,x,y,z,w=1.54,h=.847){
 M(g,()=>slab(g,x,y-h/2,z+.046,w,h,.093,0xb78d4e,k.gold))
 L(g,()=>{
   skin(g,x,y-h*.441,z+.099,w*.94,h*.887,0xd6ae75,k.gold)
   if(name)g.sign(name,x,y+.027,z+.107,w*.859,h*.497,ink)
   for(const s of BOTH)for(const t of BOTH)skin(g,x+s*w*.414,y+t*h*.364,z+.107,.041,.045,brass,k.gold)
 })
}

// HVAC cabinet. One compressor, cranked rain hood and circular fan serve
// all the roof pockets, with different plinths/duct routes drawn on site.
function compressor(g){
 const h=1.061
 level(g,267,()=>{
   slab(g,0,.013,0,1.201,h,.865,0xb1afa5,k.metal)
   top(g,0,h+.018,0,1.028,.754,steel,k.metal)
 })
 M(g,()=>{
   for(const s of BOTH)slab(g,s*.448,0,0,.115,.104,.951,slate,k.metal)
   slab(g,0,h-.04,0,1.256,.101,.926,0xcac6b9,k.metal)
   g.cyl(0,h+.063,0,.362,.358,.047,slate,14,k.metal)
   g.cyl(0,h+.102,0,.314,.316,.024,night,14,k.metal)
   for(const s of BOTH)panel(g,s*.01,.241,s*.443,.941,.638,slate,k.metal)
 })
 L(g,()=>{
   for(const s of BOTH){
     g.frame(0,0,s<0?PI:0,()=>row(7,.081,v=>skin(g,0,.548+v,.451,.957,.034,alum,k.metal)))
   }
   for(let j=0;j<5;j++)g.frame(0,0,j*PI/5,()=>bead(g,0,h+.127,0,.622,.017,.023,alum,k.metal))
   g.cyl(0,h+.131,0,.084,.081,.027,ash,8,k.metal)
 })
}
export function condensers(ctx,g,x,y,z,n,a=0,scale=1){
 const pitch=1.462*scale,w=n*pitch+.311
 g.frame(x,z,a,()=>{
   level(g,267,()=>slab(g,0,y,0,w,.242,1.306*scale,grey))
   row(n,pitch,u=>ctx.stock.put('compressor',compressor,g,u,y+.212,0,0,scale))
   M(g,()=>{
     bead(g,0,y+.301,-.602*scale,w-.071,.224,.158,slate,k.metal)
     for(const s of BOTH)bead(g,s*(w*.5-.189),y+.273,-.464*scale,.119,.216,.458,alum,k.metal)
   })
 })
}
export function roofHatch(g,x,y,z,w,d,h,c=putty,cap=ash,a=0){
 g.frame(x,z,a,()=>{
   slab(g,0,y,0,w,h,d,c,k.wall)
   slab(g,0,y+h,0,w+.22,.141,d+.229,cap,k.roof)
   M(g,()=>{
     panel(g,-w*.16,y+.114,d*.5+.014,min(1.418,w*.394),min(h-.186,2.014),steel,k.metal)
     top(g,0,y+h+.145,0,w-.174,d-.191,tint(cap,.916),k.roof)
     for(const s of BOTH)slab(g,s*(w*.5-.129),y+h+.145,0,.106,.116,d-.071,tint(cap,1.106),k.stone)
     for(const s of BOTH)bead(g,0,y+h+.147,s*(d*.5-.084),w-.132,.121,.114,tint(cap,1.106),k.stone)
   })
   L(g,()=>{
     for(const s of BOTH)skin(g,-w*.16+s*min(.641,w*.183),y+.182,d*.5+.023,.046,min(h-.39,1.867),alum,k.metal)
     row(max(1,round(w/1.148)),w/max(1,round(w/1.148)),u=>skin(g,u,y+.019,-d*.5-.028,.021,h-.04,tint(c,.754),k.metal))
   })
 })
}
export function trunk(ctx,g,x,z,h,kind='scholar',variant=0,y=0){
 const [X,Z]=relative(g,x,z)
 ctx.trees.push({x:X,z:Z,h,kind,variant,a:g.a+g.rand()*TAU,y})
}

