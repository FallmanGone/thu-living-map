// Room bays in the three southern dormitories of the 1930s. A long run
// can turn into either an open court or the short end of a wing. The
// pediments and the different porch depths are drawn in the site files.
import {
 BOTH,Q,PI,row,tint,abs,level,plumbing,bead,box,F,B,trim,rect,reveal,joinery,flights,
 plinth,elevation,middle,close,far,lamp,steel,ivory,brick,IRON,STONE,WOOD
} from './memorialBrick.js'
import {cooling} from './memorialLab.js'

export const lintel=0xc09270, peach=0xd08a62, berry=0xb76a51, smoke=0x8b786a,
      clay=0x7b776f, foot=0xb69f85, plaster=0xdfc29c, grout=0x986949, architrave=0x684235
export const y1=1.239,y2=4.742,y3=8.238,top=11.452
export const hallSash={wood:0x513b33,high:.735,sill:0,strip:0,dim:.414,shade:.183,t:.077,d:.209,density:.038}
export const primary={...hallSash,strip:1,t:.067}
export function bays(n,span,opts={}){
 const {skip=()=>false,grills=false}=opts,windows=[]
 row(n,span,(x,j)=>{
    for(const y of [y1,y2,y3]){
       if(skip(x,y,j))continue
       windows.push([x,y,1.387,1.908,y===y1&&grills?{grille:true}:undefined])
    }
 })
 return windows
}
export function course(g,w,y,c=0xbc7953){
 bead(g,0,y,.047,w,.102,.084,c,brick)
 middle(g,()=>{
    F(g,0,y-.039,.011,w,.043,tint(c,.873),STONE)
    F(g,0,y+.079,.052,w,.029,tint(c,1.143),STONE)
 })
}
export function hem(g,w,c,stone=foot){
 // A thin band of light stone above the head of the top-floor
 // casements, with a cast-iron weather strip in front of the tiles.
 bead(g,0,10.184,.049,w,.569,.083,stone,STONE)
 box(g,0,10.794,-.043,w,.635,.083,c,brick)
 bead(g,0,11.104,.082,w,.195,.123,stone)
 box(g,0,11.227,.119,w+.078,.212,.399,architrave,WOOD)
 bead(g,0,11.301,.369,w+.098,.125,.156,smoke,IRON)
 middle(g,()=>{
    bead(g,0,11.186,.167,w,.085,.138,tint(stone,1.068))
    bead(g,0,11.355,.404,w+.081,.064,.113,0xa79682,IRON)
    const n=Math.max(1,Math.round(w/2.059))
    row(n-1,w/n,x=>F(g,x,10.197,.061,.024,.531,tint(stone,.878),STONE))
 })
}
export function lintels(g,windows,c=0xa56346,courseAll=false){
 // Short herringbone headers over each grille. Only the main street
 // elevations have a full bond of diagonal brick between the floors.
 middle(g,()=>{
    for(const [x,y,w,h] of windows){
       F(g,x,y+h,.008,w+.066,.152,tint(c,.942),brick)
       bead(g,x,y-.069,.054,w+.072,.076,.102,c,brick)
       F(g,x,y-.112,.009,w+.125,.047,tint(c,.829),STONE)
    }
 })
 close(g,()=>{
    for(const [x,y,w,h] of windows){
       if(w<1.05)continue
       row(7,w/8,t=>F(g,x+t,y+h,.015,.013,.157,tint(c,1.147),STONE))
       if(courseAll&&y===y1)row(4,.293,t=>{
          for(const s of BOTH)g.quad([x+t,y+h+.186,.013],[x+t+s*.137,y+h+.254,.013],
           [x+t+s*.137,y+h+.652,.013],[x+t,y+h+.587,.013],tint(c,s>0?1.133:1.035),brick)
       })
    }
 })
}
export function service(ctx,g,h=3.133){
 const w=1.846,y=.48,c=0xc6ae92
 reveal(g,rect(0,.123,w,h),0,.343,c,STONE)
 joinery(g,0,y,-.289,w,h-y+.129,architrave)
 trim(g,0,y-.12,.069,w+.318,h-y+.43,.227,c,.144)
 B(g,0,h+.239,.435,2.837,.187,1.269,c,.038)
 B(g,0,h+.401,.449,2.918,.081,1.343,0x81756b,.022,IRON)
 B(g,0,.048,.213,2.258,y-.047,1.243,foot,.023)
 flights(g,0,.818,2.228,.159,y,2,.695,0xb7a48e)
 for(const s of BOTH)middle(g,()=>g.beam([s*.947,h-.484,.093],[s*.947,h+.298,.889],.041,steel,5,IRON))
 lamp(ctx,g,0,h-.104,.323,.337)
 g.threshold(0,.636,2.308,1.526)
}
export function wing(ctx,g,w,n,opts={}){
 const {c=berry,sash=hallSash,drain=false,shaft=false,air=[],plants,grills=false,entry=false,skip}=opts
 const span=w/n,cut=entry?[rect(0,.123,1.846,3.133)]:[]
 const windows=bays(n,span,{grills,skip:(x,y,j)=>entry&&y===y1&&abs(x)<1.61||skip?.(x,y,j)})
 elevation(g,w,.103,top-.116,c,windows,cut,sash)
 if(entry){
    service(ctx,g)
    for(const s of BOTH)g.frame(s*(w+2.06)*.25,0,0,()=>{
       plinth(g,(w-2.06)*.5,.628,foot)
       course(g,(w-2.06)*.5,1.121,0xd1ad88)
    })
 }else{
    plinth(g,w,.628,foot)
    course(g,w,1.121,0xd1ad88)
 }
 course(g,w,4.331,lintel)
 hem(g,w,c)
 lintels(g,windows,tint(c,.866))
 if(drain){
    const u=span*(n/2-1)
    for(const x of w<12?[u]:[-u,u])plumbing(g,x,.1,.158,11.227,0xc8b6a0)
 }
 if(shaft)for(const s of BOTH){
    const x=s*(w*.5-.235)
    bead(g,x,.634,.24,.434,10.547,.344,tint(c,.918),brick)
    bead(g,x,10.268,.243,.438,.483,.363,foot)
 }
 for(const [i,y] of air)cooling(g,span*(i-(n-1)*.5),y-.786,.038)
 if(plants){
    const [ivy,x,width,h,seed]=plants
    ivy.cover(g,width,.121,h,windows,{x,name:seed,amount:.468,depth:.142,grade:.83})
 }
}
