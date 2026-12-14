// Hand-sized objects shared by the two cafés at Xuetang Road.
// All are local meshes. The two overlapping scales on the chair legs
// and bent rails disappear independently of the broad seats.
import {
  k,PI,Q,BOTH,row,cos,sin,max,round,tint,M,L,box,skin,slab,post,top,arch,turn,orb,lamp,brass,ivory
} from './sceneEastKit.js'
const frame=0x4c4742,oiled=0x946548,beech=0xc28855,charcoal=0x3d3835,
 evergreen=0x455d4e,darkWood=0x624535,stoneware=0xeee2cb,mat=0x30816d,
 leather=0xc4a580,tea=0x7b4529,clay=0xb66b4d
function bentwood(g){
 M(g,()=>{
   g.cyl(0,.445,0,.243,.246,.061,beech,9,k.wood)
   turn(g,0,.494,0,[[0,.224],[.046,.21],[.051,.012]],9,leather,k.wood)
   const p=(t,y=.892)=>[.242*cos(t),y,.224*sin(t)+.027]
   for(const s of BOTH){
      for(const t of BOTH)g.beam([s*.213,.013,t*.183],[s*.143,.465,t*.131],.027,frame,5,k.metal)
      g.beam([.166*s,.469,.128],[.143*s,.892,.218],.027,frame,5,k.metal)
   }
   for(let i=0;i<7;i++){
      const a=i*PI/7,b=a+PI/7
      g.quad(p(a),p(b),p(b,.977),p(a,.977),beech,k.wood)
   }
   L(g,()=>{
      for(const s of BOTH)g.beam([s*.147,.859,.194],[s*.237,.703,-.006],.019,darkWood,4,k.wood)
      row(4,.083,u=>g.beam([u,.485,.191],[u,.953,.237],.016,frame,4,k.metal))
      for(let i=0;i<7;i++){
         const a=i*PI/7,b=a+PI/7
         g.beam(p(a,.974),p(b,.974),.022,darkWood,4,k.wood)
      }
   })
 })
}
function paper(g,x,z,w=.241,d=.346){
 slab(g,x,.845,z,w,.024,d,0xb27158,k.wood)
 slab(g,x+.013,.876,z-.018,w*.936,.014,d*.916,ivory,k.wood)
 for(const s of BOTH)row(4,d*.16,v=>top(g,x+w*.235*s,.896,z+v,w*.293,.008,0x93836a,k.wood))
}
function coffee(g,x,z,a=0){
 g.frame(x,z,a,()=>{
   turn(g,0,.847,0,[[0,.058],[.018,.123],[.028,.119],[.024,.011]],10,stoneware,k.metal)
   turn(g,0,.864,0,[[.008,.048],[.02,.061],[.091,.084],[.106,.081],[.093,.068]],10,ivory,k.metal)
   g.cyl(0,.948,0,.069,.071,.015,tea,9,k.wood)
   arch(g,.084,.923,.013,.043,.035,.012,.014,ivory,k.metal,8,-Q,Q)
 })
}
function worktop(g){
 M(g,()=>{
   turn(g,0,0,0,[[.026,.258],[.063,.247],[.108,.084],[.371,.044],[.701,.046],[.774,.213]],9,frame,k.metal)
   g.cyl(0,.754,0,.594,.596,.082,oiled,16,k.wood)
   g.cyl(0,.83,0,.608,.609,.021,beech,16,k.wood)
   L(g,()=>{
      row(6,.169,u=>top(g,0,.858,u,Math.sqrt(.344-u*u)*2,.014,oiled,k.wood))
      coffee(g,.334,-.134,.059)
      coffee(g,-.287,-.115,-PI)
      g.frame(.068,.227,-.181,()=>paper(g,0,0))
   })
 })
}
function fourSeat(g){
 M(g,()=>{
    for(const s of BOTH)for(const t of BOTH)post(g,s*.588,.013,t*.388,.08,.75,.086,frame,k.metal)
    slab(g,0,.748,0,1.469,.091,.977,oiled,k.wood)
    L(g,()=>{
       row(6,.157,v=>top(g,0,.848,v,1.45,.145,beech,k.wood))
       for(const s of BOTH)coffee(g,.421*s,.221*s,s*Q)
       paper(g,-.414,.204,.309,.297)
       turn(g,.496,.845,-.173,[[0,.047],[.083,.061],[.158,.051],[.157,.024]],7,mat,k.metal)
       for(const s of BOTH){
          g.beam([.483,1,-.157],[.481+s*.059,1.182,-.203],.012,evergreen,4,k.wood)
          orb(g,.482+s*.049,1.181,-.206,.061,s>0?0xffdfa0:0xe88571,k.wall,5)
       }
    })
 })
}
export function table(ctx,g,x,z,a=0,y=.143,long=false,s=1){
 const t=ctx.stock
 t.put(long?'tea-rectangle':'tea-round',long?fourSeat:worktop,g,x,y,z,a,s)
 const site=(u,v,b,r=1)=>t.put('tea-cane',bentwood,g,u*s,y,v*s,b,s*r)
 g.frame(x,z,a,()=>{
   if(long){
     site(-.39,-.761,PI-.076)
     site(.426,-.784,PI+.192)
     site(-.409,.789,.141)
     site(.387,.941,-.341)
   }else{
     site(-.829,.067,Q-.026)
     site(.922,.093,-Q+.115,.978)
   }
 })
}
function palette(g){
 const green=0x395047,lime=0xe1d9be,edge=0x966c45
 M(g,()=>{
   for(const s of BOTH)for(const t of BOTH)g.beam([s*.371,.028,.361*t],[s*.371,1.353,-.044*t],.052,edge,4,k.wood)
   // Give the board an actual incline so it can stand on a brick terrace.
   const p=(x,y,s,d=0)=>[x,y,s*(.352-.269*y+d)]
   for(const s of BOTH){
      const a=p(-.34,.277,s),b=p(.343,.277,s),c=p(.343,1.229,s),d=p(-.34,1.229,s)
      g.quad(a,b,c,d,green,k.wall)
      for(const [i,j] of [[a,b],[b,c],[c,d],[d,a]])g.beam(i,j,.049,beech,4,k.wood)
      L(g,()=>{
         const line=(x,y,u,v,r=.014,col=lime)=>g.beam(p(x,y,s,.017),p(u,v,s,.017),r,col,4,k.wall)
         line(-.159,.833,.152,.833,.019)
         line(-.174,.588,.184,.588,.013)
         for(let i=0;i<7;i++){
            const a=i*PI/7,b=(i+1)*PI/7
            line(.144*cos(a),.834-.182*sin(a),.144*cos(b),.834-.182*sin(b))
         }
         line(.141,.808,.219,.822)
         line(.219,.822,.206,.753)
         line(.206,.753,.124,.713)
         row(3,.081,u=>{
            line(u,.889,u+.037,.969,.011)
            line(u+.037,.969,u,1.057,.011)
         })
         row(4,.112,u=>line(u-.039,.414,u+.039,.414,.019,0xe5b36c))
      })
   }
 })
}
export function menu(ctx,g,x,z,a=0,y=.167,s=1){
 ctx.stock.put('tea-menu',palette,g,x,y,z,a,s)
}
function picket(g){
 M(g,()=>{
   post(g,0,.069,0,.113,1.043,.074,0x9a6c50,k.wood)
   const p=[0,1.253,0]
   for(const s of BOTH){
      g.tri([-.057,1.112,s*.037],[.057,1.112,s*.037],p,beech,k.wood)
      g.tri([s*.057,1.112,-.037],[s*.057,1.112,.037],p,oiled,k.wood)
   }
   L(g,()=>{for(const v of [.313,.839])skin(g,0,v,.042,.033,.032,tint(frame,1.461),k.metal)})
 })
}
export function railing(ctx,g,x,z,w,a=0,y=.139,h=1){
 g.frame(x,z,a,()=>{
   const n=max(3,round(w/.206))
   row(n,w/n,(u,i)=>ctx.stock.put('tea-picket',picket,g,u,y,0,0,h*(i%5?.978:1.019)))
   for(const s of BOTH)post(g,s*w*.5,y-.021,-.084,.142,1.211*h,.149,darkWood,k.wood)
   for(const v of [.274,.811])slab(g,0,y+v*h,-.08,w,.099,.122,darkWood,k.wood)
 })
}
function metalSconce(g){
 slab(g,0,-.258,.061,.189,.551,.133,charcoal,k.metal)
 box(g,0,-.238,.282,.247,.452,.268,0xffffdb,k.glow)
 for(const y of [-.296,.218])slab(g,0,y,.295,.324,.092,.331,frame,k.metal)
 M(g,()=>{
    for(const s of BOTH)for(const t of BOTH)post(g,.129*s,-.237,.287+t*.123,.038,.481,.04,frame,k.metal)
    g.cyl(0,.29,.295,.081,.059,.061,brass,7,k.metal)
 })
}
export function sconce(ctx,g,x,y,z,s=1,v=.239){
 ctx.stock.put('tea-sconce',metalSconce,g,x,y,z,0,s)
 lamp(ctx,g,x,y,z+.514*s,v)
}
export function shade(ctx,g,x,y,z,drop=.551,lit=.147){
 const bottom=y-drop
 g.cyl(x,bottom+.081,z,.018,.029,drop,frame,5,k.metal)
 turn(g,x,bottom,z,[[-.077,.228],[-.022,.216],[.078,.116],[.136,.076],[.189,.055]],9,charcoal,k.metal)
 orb(g,x,bottom-.097,z,.083,0xffdfad,k.glow,6)
 if(lit)lamp(ctx,g,x,bottom-.179,z,lit)
}
export function patio(ctx,g,x,z,a=0,y=.17){
 const t=ctx.garden
 g.frame(x,z,a,()=>{
    // A cluster of old pots. The back is crooked and trailing, with a
    // smaller pair of pale flowers and an exposed piece of the planter.
    t.bowl(g,-.362,-.391,'blue',1.094,y)
    t.bowl(g,.441,.006,'blush',.784,y)
    t.bowl(g,-.416,.473,'rose',.561,y)
    t.hedge(g,'fern',.024,-.081,.767,2,y+.339)
    t.hedge(g,'sedge',-.536,-.441,.828,-.742,y+.451)
    t.hedge(g,'hosta',.261,.198,.832,-.06,y+.179)
 })
}
