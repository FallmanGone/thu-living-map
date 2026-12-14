// Paired low bays and library. Four exposures turn narrow stone reveals
// around the ends of the two wings. The three tall openings are grouped
// on the centre line of the east lawn and the west sunken court.
import {PI,Q,BOTH,row,k,M,bead,skin,slab,post,top,door,steps,lamp} from './sceneEastKit.js'
import {courses} from './sceneEastPanels.js'
import {
  X,V,B,F,P,H,O,flanks,greyBrick,jet,soot,red,whiteStone,greyStone,limestone,glassD,bronze,plain,
  panel,plinth,casement,lattice,drain,lantern
} from './sceneEastCollegeKit.js'

function stacked(ctx,g,x,z,y=H,scale=1,w=2.265){
 const h=1.299*scale,k0=.11
 panel(ctx,g,x,y+.042,z+.063,w,h)
 panel(ctx,g,x,y+3.517*scale,z+.071,w,1.367*scale)
 for(const v of [1.482,5.009]){
    casement(g,x,y+v*scale,z,w-.283,1.846*scale,whiteStone,.19,k0)
 }
 for(const s of BOTH)post(g,x+s*(w*.5-.048),y,z+.103,.142,7.026*scale,.218,limestone,k.stone)
}
function tip(ctx,g,x,w,front){
 const ww=front?3.196:2.917
 const head=O-1.779,y=H+.377
 lattice(g,x,y,.031,ww,head-y,{balcony:true})
 for(const s of BOTH){
    const width=(w-ww)*.5-.497
    if(width>1.381){
       const count=front?2:1
       row(count,width/count,u=>panel(ctx,g,x+s*((w+ww)*.25+.066)+u,head+.119,.069,width/count-.092,1.209))
    }
 }
 panel(ctx,g,x,head+.113,.073,ww+.467,1.218)
 for(const s of BOTH)post(g,x+s*(ww*.5+.163),H-.042,.104,.216,7.006,.277,whiteStone,k.stone)
}
function sideRoom(ctx,g,w,east,doorway=false){
 const span=16.263,px=span/5,x=east*(span-w)*.5
 plinth(g,w)
 plain(g,0,H,0,w,O-H)
 row(5,px,(v,i)=>{
    const X=x+v
    if(doorway&&i===2){
       bead(g,X,.163,.049,2.529,3.718,.243,whiteStone)
       door(g,X,.219,.194,2.073,3.367,{trim:red,glass:glassD,sash:0,light:true})
       for(const s of BOTH)lantern(ctx,g,X+s*1.271,2.719,.186,.654,.314)
    }else casement(g,X,1.247,.019,1.734,2.22,whiteStone,.252,.182)
    stacked(ctx,g,X,.023)
    M(g,()=>row(2,2.701,u=>post(g,X+u,H-.063,.066,.147,7.124,.203,greyBrick,k.brick)))
 })
 const d=w-span,corner=(w-d)*.5*east
 casement(g,corner,1.233,.017,1.954,2.277,whiteStone,.245,.209)
 tip(ctx,g,corner,d,false)
 drain(g,east*(span-w*.5+.022),.084,.172,11.532)
}
export function lowWings(ctx,g){
 for(const {s,center,width,edge,inside} of flanks){
    const angle=s===1?0:PI
    g.frame((P+V)*.5,edge,angle,()=>sideRoom(ctx,g,P-V,s))
    g.frame((P+V)*.5,inside,angle+PI,()=>sideRoom(ctx,g,P-V,-s,true))
    g.frame(P,center,-Q,()=>{
       plinth(g,width)
       plain(g,0,H,0,width,O-H)
       row(3,3.609,x=>casement(g,x,1.225,.036,1.687,2.154,whiteStone,.241,.175))
       tip(ctx,g,0,width,true)
       for(const sign of BOTH)post(g,sign*(width*.5-.209),H,.046,.143,O-H-.239,.139,greyBrick,k.brick)
    })
 }
}
export function library(ctx,g,west=false){
 const w=F-B,y=west?7.468:H,top=west?13.472:O,f=(top-y)/(O-H)
 const center=3.994
 plain(g,0,y,0,w,top-y)
 for(const s of BOTH){
    for(const d of [7.992,11.008])stacked(ctx,g,s*d,.021,y,f,2.205)
    drain(g,6.549*s,y,.186,top-y-.135)
 }
 row(3,center,x=>{
    const a=y+.127+f*.556,b=top-1.649*f
    bead(g,x,y,.016,center-.016,top-y-.261,.191,whiteStone)
    lattice(g,x,a,.143,3.15,b-a,{stone:true})
    panel(ctx,g,x,b+.18,.15,3.374,1.021*f)
    if(!west)panel(ctx,g,x,3.532,1.66,3.721,1.094)
 })
 row(4,center,x=>post(g,x,y,.219,.301,top-y-.253,.312,limestone,k.stone))
}
export function vestibule(ctx,g){
 const width=F-B,D=1.647
 plinth(g,width)
 for(const s of BOTH){
    casement(g,10.764*s,1.261,.032,1.267,2.501)
    casement(g,7.818*s,1.261,.019,.977,2.484)
 }
 const w=13.483
 slab(g,0,.013,D*.5,w,H-.031,D,limestone)
 courses(g,0,.117,D,w,H-.116,limestone,.581,1.283)
 for(const s of BOTH){
    bead(g,s*3.958,.171,D+.085,3.422,3.327,.267,whiteStone)
    skin(g,s*3.958,.827,D+.235,2.499,2.448,greyStone,k.stone)
    bead(g,s*3.958,.867,D+.229,2.294,2.347,.057,limestone)
    M(g,()=>courses(g,s*3.958,.884,D+.261,2.241,2.274,limestone,.631,1.099))
    lantern(ctx,g,s*2.114,2.7,D+.244,1.094,.589)
    lantern(ctx,g,s*6.29,3.096,D+.188,.707,.32)
 }
 row(4,3.992,x=>{
   post(g,x,.158,D+.044,.451,4.359,.318,whiteStone,k.stone)
   bead(g,x,.126,D+.047,.519,.823,.531,greyStone)
   bead(g,x,4.501,D+.086,.523,.148,.427,whiteStone)
 })
 bead(g,0,3.31,D+.171,w+.116,.263,.492,whiteStone)
 bead(g,0,4.577,D+.161,w+.243,.142,.531,whiteStone)
 bead(g,0,.146,D+.141,3.298,3.264,.341,whiteStone)
 bead(g,0,.178,D+.321,2.715,3.002,.076,jet)
 door(g,0,.313,D+.377,2.499,2.687,{trim:bronze,glass:glassD,sash:0,light:true})
 for(const s of BOTH){
    bead(g,.623*s,.3,D+.481,1.231,.979,.088,bronze,k.metal)
    M(g,()=>bead(g,.623*s,.392,D+.526,1.102,.788,.061,soot,k.metal))
 }
 bead(g,0,3.091,D+.293,3.242,.337,.382,whiteStone)
 g.sign('SCHWARZMAN COLLEGE',0,3.251,D+.494,2.816,.218,0x72604e)
 steps(g,0,D+.167,5.829,.314,1,.41,.923,.137,limestone)
 lamp(ctx,g,0,3.011,D+.796,.318)
}
