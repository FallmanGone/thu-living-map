// Edge treatments used within a single house lot. Side strips line up with
// the two different setbacks to the measured road. Larger shared spaces
// are composed separately in residencesWest and residencesEast.
import {duo,Q,level,top,walk} from './residencesKit.js'
import {pad,kerb,patch,ribbon,thicket,silverTile,puttyTile,sandstone} from './residencesGarden.js'
import {pot,stand,seat} from './residencesProps.js'
import {lines,table} from './residencesRest.js'

export function skirts(ctx,g,b,z0,z1,options={}){
   const {left=-b.w*.5-1.838,right=b.w*.5+1.838,width=2.781,finish,cap=b.front+.492,tone=puttyTile,corner=.116}=options
   const {w,d}=b
   const D=finish??(cap+1.492)
   for(const [x,s,north] of [[left,-1,z0],[right,1,z1]]){
      if(x==null)continue
      const travel=north-2.017
      pad(ctx,g,x,(D-travel)*.5,width,D+travel,silverTile,corner)
      if(!b.tower)kerb(g,x-s*(width*.5+.045),-.604,d+.438,Q,.086,.117,0xaa9985)
      else kerb(g,x-s*(width*.5+.045),-d*.241,d*.47,Q,.071,.106)
   }
   if(cap===null||cap<0)return
   pad(ctx,g,0,cap,w+.533,.991,tone,.091)
   kerb(g,0,cap+.507,w+.417,.0,.042,.094,0xaa967d,.153)
}
export function lane(ctx,g,x,z,w,d=2.624,c=puttyTile,edge=true,y=.111){
   pad(ctx,g,x,z,w,d,c,y)
   if(edge){
      for(const s of duo)kerb(g,x,z+s*(d*.5-.036),w-.051,0,y,.036,0xad9a80,.154)
   }else{
      level(g,146,()=>{
         for(const s of duo)top(g,x,y+.011,z+s*(d*.5-.121),w,.189,0x9d8266,walk)
      })
   }
}
export function lowBed(ctx,g,x,z,w,d=2.234,tone=1,base=.234){
   patch(ctx,g,x,z,w,d,base,tone%2?0xb08c65:0x987865)
   const hedges=[[x-w*.422,z-d*.071,1.011],[x-w*.221,z-.211,1.373],
      [x+w*.061,z-d*.147,1.124],[x+w*.293,z-.13,1.412],[x+w*.469,z-.0,.917]]
   thicket(ctx,g,hedges,tone,1.062,base+.023)
   ribbon(ctx,g,[[x-w*.429,z+d*.29,.951],[x-.481,z+d*.266,1.172],[x+w*.43,z+d*.36,1.101]],tone,.614,base+.027)
}
export function wheelPad(ctx,g,x,z,w,n,a=.0,arch=true){
   g.frame(x,z,a,()=>{
      pad(ctx,g,0,0,w,2.995,0x9a9285,.121)
      kerb(g,0,-1.511,w,0,.123,.078)
      stand(ctx,g,0,.06,0,n,.199,.129,arch)
   })
}
export function linePad(ctx,g,x,z,a=.0,c=0){
   g.frame(x,z,a,()=>{
      pad(ctx,g,0,0,5.01,2.974,0xbdac8d,.118)
      lines(ctx,g,0,-.111,.0,.121,c)
      pot(ctx,g,-2.102,.924,.121,.766,'daisy')
   })
}
export function recess(ctx,g,x,z,w,a=0,games=false){
   g.frame(x,z,a,()=>{
      pad(ctx,g,0,0,w,4.987,sandstone,.113)
      kerb(g,0,-2.464,w,0,.115,.099)
      seat(ctx,g,-w*.5+1.914,-1.669,0)
      if(games)table(ctx,g,w*.5-2.039,-.414,.212)
      else seat(ctx,g,w*.5-.681,-.447,Q)
      pot(ctx,g,-w*.5+.464,-.673,.119,.922,'rose')
      thicket(ctx,g,[[-w*.476,-3.263,1.381],[-1.304,-3.91,1.828],[w*.417,-3.537,1.046]],2,1.254)
      ribbon(ctx,g,[[-w*.387,-2.793,.872],[.437,-2.852,1.071],[w*.437,-2.853,1.113]],0,.611)
   })
}
