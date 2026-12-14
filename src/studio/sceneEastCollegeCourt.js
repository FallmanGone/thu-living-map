// The red gallery has two planes. The wall of the glazed garden rooms
// below is advanced to the rail line. Above, the upper doors open onto a
// real walkway, under rafters with strips of sky between them.
import {
  PI,Q,BOTH,row,k,round,vary,M,L,middle,box,bead,skin,slab,post,top,face,ribbon,steps,downlight,bed,
  slope,orb,courtPine
} from './sceneEastKit.js'
import {courses} from './sceneEastPanels.js'
import {
  X,U,B,F,C,greyBrick,red,rouge,garnet,whiteStone,greyStone,limestone,grid,glass,glassD,roofTile,
  panel,lattice,ceiling,cornice,lantern
} from './sceneEastCollegeKit.js'
import {students} from './sceneEastCollegeBlock.js'
import {library} from './sceneEastCollegeWings.js'
const balcony=4.048,roofLine=7.468,advance=2.059,portico=1.846,terrace=.184
function railing(g,w){
 const y=0
 slab(g,0,y+.066,0,w,.083,.121,red,k.wood)
 slab(g,0,y+.878,0,w,.091,.122,rouge,k.wood)
 M(g,()=>{
    slab(g,0,y+.459,0,w,.044,.069,grid,k.metal)
    for(const q of [.159,.812])slab(g,0,y+q,0,w,.048,.077,grid,k.metal)
    for(const s of BOTH){
       post(g,s*w*.384,y+.157,0,.043,.673,.059,grid,k.metal)
       post(g,s*w*.208,y+.171,0,.047,.304,.069,grid,k.metal)
       post(g,s*w*.056,y+.478,0,.043,.332,.071,grid,k.metal)
    }
    for(const u of [-w*.437,w*.437]){
       post(g,u,y+.051,0,.077,.991,.082,red,k.wood)
       orb(g,u,y+1.065,0,.082,rouge,k.wood,6)
    }
 })
}
function column(g){
 const w=.381
 post(g,0,0,portico,.304,roofLine-balcony,.314,red,k.wood)
 slab(g,0,0,portico,.431,.149,.439,whiteStone)
 slab(g,0,.135,portico,.372,.062,.396,greyStone)
 box(g,0,3.083,portico,.438,.166,.472,garnet,k.wood)
 post(g,0,-balcony+.17,advance+.054,.389,balcony-.17,.264,whiteStone,k.stone)
 bead(g,0,-balcony+.181,advance+.072,.468,.371,.309,greyStone)
 M(g,()=>{
   for(const s of BOTH)post(g,.087*s,.209,portico+.166,.063,2.926,.044,rouge,k.wood)
   bead(g,0,-.713,advance+.059,w+.102,.129,.314,whiteStone)
   bead(g,0,-.149,advance+.063,w+.159,.136,.353,whiteStone)
   bead(g,0,-balcony+.558,advance+.128,.427,.073,.228,whiteStone)
 })
}
function openGallery(ctx,g,w,east,west){
 const inside=w-2*portico,n=w>26?7:6,pitch=inside/n
 slab(g,0,.056,advance*.5,w,balcony-.054,advance,limestone)
 bead(g,0,balcony-.862,advance+.012,w,.108,.257,whiteStone)
 bead(g,0,balcony-.164,advance+.019,w,.154,.274,whiteStone)
 M(g,()=>courses(g,0,.315,advance,w,balcony-.349,limestone,.518,1.423))
 top(g,0,balcony+.011,advance*.5,w-.046,advance-.082,0x96887b,k.pave)
 skin(g,0,balcony,.018,w,roofLine-balcony,limestone)
 box(g,0,roofLine-.296,portico,w,.224,.35,red,k.wood)
 box(g,0,roofLine-.286,.174,w,.27,.362,garnet,k.wood)
 row(n,pitch,(x,i)=>{
   const vestibule=(east||west)&&(i===2||i===3)
   const w0=pitch-.718
   // Keep room light selection in the building's world coordinates.
   // The carved surrounds, red bars and handles all share two pitches.
   const pane=(y,z,h,c)=>ribbon(g,x,y,z,w0,h,1,{division:0,jambs:1,casework:garnet,glass:c,opening:0,brown:garnet})
   pane(.202,advance+.021,2.926,glass)
   pane(balcony+.066,.043,2.958,glassD)
   ctx.stock.put('741-doors-'+n+'-'+Number(vestibule),r=>{
      lattice(r,0,.202,advance+.021,w0,2.926,{doorway:vestibule,glassColor:glass,stock:true})
      lattice(r,0,balcony+.066,.043,w0,2.958,{doorway:true,glassColor:glassD,stock:true})
   },g,x,0,0)
   panel(ctx,g,x,balcony-.747,advance+.054,pitch-.374,.572)
   ctx.stock.put('741-rail-'+n,r=>railing(r,pitch-.207),g,x,balcony,portico+.188)
   M(g,()=>top(g,x,balcony+.023,.991,.036,2.018,greyStone,k.pave))
   if(vestibule){
      const s=i===2?-1:1
      lantern(ctx,g,x+s*(w0*.5+.348),2.341,advance+.188,.801,.354)
      steps(g,x,advance+.053,w0+.127,.261,1,.242,.351,.172,whiteStone)
   }
   if((east||west)&&i%2===1)downlight(ctx,g,x,roofLine-.292,portico-.127,.337,.115)
 })
 row(n+1,pitch,x=>ctx.stock.put('741-gallery-column',column,g,x,balcony,0))
 if(east){
    library(ctx,g,true)
    const d=2.352
    ceiling(g,0,roofLine+.146,d*.5,w,d)
    cornice(ctx,g,0,roofLine+.146,d,w)
    slope(g,[-w*.5,roofLine+.146,d],[w*.5,roofLine+.146,d],
       [w*.5,roofLine+.948,0],[-w*.5,roofLine+.948,0],roofTile,{warm:false,wide:.791})
    for(const s of BOTH)g.frame(s*(w*.5-.134),0,-s*Q,()=>{
      face(g,[[-d,roofLine],[0,roofLine],[0,roofLine+.948],[-d,roofLine+.146]].map(([u,y])=>[s*u,y]),[],0,greyBrick,k.brick)
    })
 }else{
    students(ctx,g,w,w>26?8:7,true)
    const count=round(w/.549)
    middle(g,()=>row(count,w/count,u=>ctx.stock.put('741-rods',r=>middle(r,()=>
        box(r,0,-.119,(advance+.166)*.5,.136,.142,advance+.347,rouge,k.wood)),g,u,roofLine,0)))
 }
}
function pavedCourt(ctx,g){
 const w=U-X-4.02,d=F-B-4.029,x=(U+X)*.5
 ctx.walk(g,x,C,w+.019,d,.158,0x9a8c7c)
 const step=2.043,Y=terrace
 const rows=7,cols=8
 const D=rows*step,L=cols*step
 slab(g,x,.14,C,L+.163,Y-.14,D+.164,0xbcb2a0,k.pave)
 row(cols,step,(u,i)=>row(rows,step,(v,j)=>{
   const c=vary(g,(j+i)%2?0x857d74:0x8b8579,.061)
   top(g,x+u,Y+.009,C+v,step-.069,step-.067,c,k.pave)
   M(g,()=>{
      top(g,x+u,Y+.017,C+v,.022,step-.064,greyStone,k.pave)
      top(g,x+u,Y+.019,C+v,step-.068,.023,greyStone,k.pave)
   })
 }))
 const t=ctx.garden
 for(const s of BOTH){
    const v=C+s*(d*.5-.964)
    bed(ctx,g,x,v,w-1.008,1.26,0,5,.63,.561,.119)
    for(const b of BOTH){
       const u=x+b*(w*.5-1.561)
       bed(ctx,g,u,v-s*1.213,2.127,1.793,0,3,.602,.516,.154)
       const h=b*s===1?.587:.496
       courtPine(ctx,g,u,v-s*.992,h,.514*b,.526)
       t.stone(g,u+.611,v-s*.731,.646,.984,.483,1)
    }
 }
}
export function privateCourt(ctx,g){
 const x=(X+U)*.5
 g.frame(X,C,-Q,()=>openGallery(ctx,g,F-B,false,true))
 g.frame(U,C,Q,()=>openGallery(ctx,g,F-B,true,false))
 g.frame(x,B,0,()=>openGallery(ctx,g,U-X,false,false))
 g.frame(x,F,PI,()=>openGallery(ctx,g,U-X,false,false))
 pavedCourt(ctx,g)
}
