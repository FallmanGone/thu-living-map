// Steel casements and vehicle bays for the small laboratory buildings.
// Each wall is in a survey frame with +z directed out of the doorway.
import {
 studio,crafts,buildings,PI,BOTH,row,k,min,max,round,M,L,
 skin,top,post,bead,slab,box,tint,vary,parapet,slope,segment,
 ribbon,socle,downlight,steel,chrome
} from './techKit.js'

export function campusLabs(scene){
 return studio({...scene,add(geo,...args){
   geo.userData.industry??=geo.userData.sceneEast||geo.userData.civil
   delete geo.userData.sceneEast
   return scene.add(geo,...args)
 }})
}
export function facility(ctx,id,part=''){
 return crafts({...ctx,add(geo,...args){
   geo.userData.industry=String(id)+(part?'-'+part:'')
   return ctx.add(geo,...args)
 }},buildings[id],114)
}

export const brick=0xa65d49,sand=0xc4b8a5,plaster=0xd8c9b4,ivory=0xede7d9,
 smoke=0x516f78,teal=0x476569
const limestone=0xb7aba2,coal=0x464847,dusk=0x374b54,lead=0x838484

// The low apron stays flush across tracks and service entrances. The
// metal jambs carry two separate door leaves below a row of fixed panes.
export function vehicleDoor(ctx,g,w,h,opts={}){
 const {base=.146,hue=0x697e7a,cap=0xc3bcad,lintel=1.073,over=1.071,
        panes=4,hinged=false,lit=true}=opts
 const pitch=w/panes,head=h-lintel
 const d=.29
 top(g,0,base+.009,-.043,w+.381,.781,0x9a9489)
 for(const sign of BOTH){
    const a=sign*(w/2-.128)
    slab(g,a,base,-.087,.253,h-base,.51,cap)
    M(g,()=>bead(g,a,base+.019,.069,.254,.671,.217,tint(cap,.692)))
 }
 if(lintel>.05)ribbon(g,0,head,-.193,w-.441,lintel,panes,{casework:steel,glass:smoke,division:0})
 skin(g,0,base,-d,w-.412,head-base,hue,k.metal)
 bead(g,0,head-.058,-.187,w-.346,.154,.384,steel,k.metal)
 if(hinged){
    row(panes,pitch,(x,i)=>{
       post(g,x,base+.026,-.236,.074,head-base-.06,.115,tint(hue,.844),k.metal)
       skin(g,x,head*.48,-.181,pitch*.648,.561,dusk,k.dark)
       L(g,()=>{
          for(const u of BOTH)skin(g,x+u*pitch*.336,head*.48-.039,-.171,.034,.634,cap,k.metal)
          for(const y of [-.047,.557])skin(g,x,head*.48+y,-.168,pitch*.702,.045,cap,k.metal)
       })
    })
    bead(g,0,base+.1,-.214,w-.514,.137,.194,coal,k.metal)
    post(g,0,base+.123,-.162,.114,head-base-.183,.094,coal,k.metal)
 }else{
    const n=max(5,round((head-base)/.25))
    M(g,()=>row(n-1,(head-base)/n,y=>skin(g,0,(base+head)*.5+y,-d+.014,w-.451,.044,tint(hue,.758),k.metal)))
    bead(g,0,base,-.223,w-.453,.136,.194,steel,k.metal)
 }
 if(lit)downlight(ctx,g,0,h-.021,over*.55,.363,.123)
 if(over>.1){
    box(g,0,h-.034,over*.5,w+.61,.137,over+.34,lead,k.metal)
    bead(g,0,h-.089,over+.157,w+.636,.154,.108,cap,k.metal)
    M(g,()=>{
      for(const s of BOTH)g.beam([s*w*.393,h+.113,over*.837],[s*w*.393,h+.712,.014],.036,steel,5,k.metal)
      row(panes+1,pitch,u=>top(g,u,h+.109,over*.5,.067,over+.32,chrome,k.metal))
    })
 }
 g.threshold(0,0,w-.513,.532,0,h)
}

// A double-height room has a solid waist, then steel-framed glazing near
// the trusses. Split the window line at the actual structural spacing.
export function clerestory(g,w,H,n,opts={}){
 const {wall=brick,kind=k.brick,trim=coal,glass=smoke,base=0,pane=.664,
    above=.862,depth=.226,height=2.176,lower=0,lights=3,rail=.629,
    plinth=base<.149?.527:0,piers=.151,panels=1,cap=limestone}=opts
 const p=w/n,t=H-above,sill=t-height,width=p*pane
 if(lower){
    const h=sill-base
    g.facade(0,base,-.07,w,h,1,n,wall,0,{kind:kind===k.brick?'brick':'wall',
      trim,glass,ww:pane*.856,wh:lower})
    M(g,()=>row(n,p,x=>bead(g,x,base+.5*(1-lower)*h-.122,.012,width*.893,.11,.364,cap)))
 }else skin(g,0,base,0,w,sill-base,wall,kind)
 skin(g,0,t,0,w,above,wall,kind)
 // Hide the strip between bays at all viewing distances.
 ribbon(g,0,sill,-depth,w,height,n*lights,{
   rows:panels,casework:trim,glass,division:rail,bar:.079,jambs:2,opening:.024
 })
 row(n+1,p,(x,i)=>{
   const end=i===0||i===n,r=(p-width)*(end?.5:1),X=x+(i===0?.5:i===n?-.5:0)*r
   const colour=vary(g,wall,.018)
   skin(g,X,sill,.004,r,height,colour,kind)
   for(const s of BOTH){
      const a=X+s*r*.5
      g.quad([a,sill,-depth],[a,sill,.005],[a,t,.005],[a,t,-depth],tint(wall,.756),kind)
   }
   if(piers&&i>0&&i<n)slab(g,x,base,-.059,min(r,.403),H-base-.121,piers*2+.118,wall,kind)
 })
 if(plinth)socle(g,w,plinth,tint(cap,.87))
 top(g,0,sill+.005,-depth*.5,w,depth+.013,cap)
 top(g,0,t,-depth*.5,w,depth+.013,tint(wall,.728),kind)
 M(g,()=>row(n,p,x=>{
    bead(g,x,sill-.091,.013,width+.13,.108,.292,cap)
    if(lights>2)row(lights-1,width/lights,u=>skin(g,x+u,sill,-.076,.067,height,trim,k.metal))
    if(rail)skin(g,x,sill+height*rail,-.069,width,.063,trim,k.metal)
 }))
}

// Along a shared edge a parapet belongs only to the higher volume.
export function roofline(g,w,h,c=brick,opts={}){
 const {depth=.266,edge=limestone,drop=.181,up=.441}=opts
 parapet(g,w,h-.024,up,c,{cap:edge,d:depth})
 bead(g,0,h-drop,.051,w+.073,drop+.006,.311,edge)
 M(g,()=>skin(g,0,h-drop-.051,.017,w,.052,tint(c,.671),k.metal))
}
export function rainwater(g,x,h,z=.268,c=0x999888){
 M(g,()=>{
   const n=max(2,round(h/3.134))
   g.cyl(x,.343,z,.075,.079,h-.32,c,6,k.metal)
   g.beam([x,.371,z],[x,.201,z+.278],.081,c,6,k.metal)
   for(let j=0;j<n;j++)slab(g,x,.932+(h-.779)*j/n,z*.5,.186,.081,z+.218,tint(c,.913),k.metal)
 })
}

// Shallow corrugated sheets on a continuous ridge. All skylines survive
// the far cut. Narrow cross-ribs appear in the same material at close range.
export function trusses(g,x,z,w,d,h,rise,c,opts={}){
 const {side=.27,end=.23,edge=lead,a=0,gables=true,wall=tint(edge,.891),wide=1.04}=opts
 g.frame(x,z,a,()=>{
    const l=w*.5+end,r=d*.5+side,Y=h+rise
    for(const s of BOTH){
       g.frame(0,0,s>0?0:PI,()=>{
          slope(g,[-l,h,r],[l,h,r],[l,Y,0],[-l,Y,0],c,{metal:true,wide})
          bead(g,0,h-.17,r-.098,l*2,.204,.294,edge,k.metal)
          M(g,()=>skin(g,0,h-.077,r+.053,l*2,.054,tint(c,1.133),k.metal))
          if(gables)g.tri([w/2,h,d/2],[w/2,h,-d/2],[w/2,Y,0],wall,k.wall)
          for(const t of BOTH)segment(g,[l,h,r*t],[l,Y,0],.143,edge,k.metal)
       })
    }
    bead(g,0,Y-.061,0,w+2*end+.147,.158,.299,tint(edge,1.132),k.metal)
 })
}
