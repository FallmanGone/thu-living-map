// Finishes shared across Yuyuan's three classroom wings.
import {
   k,M,L,N,level,BOTH,Q,PI,vary,tint,max,min,round,roof,skin,board,seams,ribbon,panel,
   door,rails,steps,downlight,post,slab,bead,box,block,top,port,ring,lamp,label,
   steel,grey,sand,grout,ink,ash,blue,zinc,alum,chrome,limestone,ivory,brass,night,row
} from './civilKit.js'
export const terracotta=0xc3694c,oxide=0x994d3c,apricot=0xd78765,brown=0x654339,bronze=0xa97940
export function slat(g,x,y,z,w,d,n=3,c=alum){
 level(g,146,()=>{
   const pitch=d/n
   for(let j=0;j<n;j++){
     const a=z-d/2+pitch*j,b=a+pitch*.893
     g.quad([x-w/2,y,a],[x+w/2,y,a],[x+w/2,y-.044,b],[x-w/2,y-.044,b],j%2?c:tint(c,.969),k.metal)
     skin(g,x,y-.075,b,w,.034,c,k.metal)
   }
   row(max(2,round(w/1.872)),w/max(2,round(w/1.872)),u=>slab(g,x+u,y-.113,z,.057,.071,d+.008,steel,k.metal))
 })
}
export function wallLamp(ctx,g,x,y,z,s=1){
 M(g,()=>{
    box(g,x,y-.211*s,z+.139*s,.196*s,.442*s,.286*s,0x614740,k.metal)
    box(g,x,y-.159*s,z+.244*s,.153*s,.294*s,.247*s,0xffdd9c,k.glow)
    box(g,x,y+.136*s,z+.223*s,.263*s,.083*s,.371*s,steel,k.metal)
 })
 N(g,()=>{
   for(const v of BOTH)post(g,x+.073*s*v,y-.187*s,z+.372*s,.026*s,.384*s,.021*s,bronze,k.metal)
 })
 lamp(ctx,g,x,y,z+.573*s,.427*s)
}
// Grade-level red return around a secondary entry, often used to reach
// the lower classrooms directly from the diagonal cycle route.
export function portals(ctx,g,x,y,z,w,name='',lift=.424){
 g.frame(x,z,0,()=>{
   const entrance=min(w*.566,6.51),wall=(w-entrance)*.5
   const n=max(1,round(wall/2.329))
   for(const s of BOTH){
     const u=s*(entrance+wall)*.5
     if(wall>.371)ribbon(g,u,y+.436,.073,wall-.221,4.139,n,{casework:brown,division:.634})
     if(wall>1.41)post(g,s*(entrance*.5+.256),y,.242,.391,5.02,.512,terracotta,k.wall)
   }
   ribbon(g,0,y+lift+2.789,.084,entrance,2.113-lift,4,{casework:brown,opening:0})
   door(g,0,y+lift,.131,entrance,2.812,{n:entrance>5.35?6:4,trim:brown,light:true})
   steps(g,0,.071,entrance+.44,y+lift,max(2,round(lift/.146)),.34,.338,y+.017,sand)
   const canopy=entrance+.84
   box(g,0,y+4.791,.449,canopy,.278,1.35,oxide,k.wall)
   M(g,()=>bead(g,0,y+5.024,.471,canopy+.11,.112,1.362,apricot,k.metal))
   for(const s of BOTH){
     downlight(ctx,g,s*entrance*.266,y+4.798,.671,.537)
     M(g,()=>{
       const u=s*(entrance*.5+.138)
       rails(g,u,y+lift,.483,u,y+.038,.478+.34*max(2,round(lift/.146)),3,chrome,.91,.034,2)
     })
   }
   if(name)label(g,name,-entrance*.5-.263,y+3.341,.492,1.027,.636)
 })
}

