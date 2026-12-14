// 荷园. A long strip of trees and a pair of broad, level approaches
// meet in front of the moon gate. The working face of the kitchen is
// tucked into the notch of the plan, away from the entrance.
import {
 BOTH,PI,Q,row,level,far,middle,close,tint,box,B,F,bead,pane,
 segment,IRON,STONE,GLASS,WOOD
} from './memorialBrick.js'
import {taper,grated,reserve,stoneRun} from './memorialGround.js'
import {pathStones,bench,paved,edge} from './schoolBeds.js'

const pale=0xcbbba5,shade=0xa09785,metal=0x605b51,aluminium=0xb5b3a6
function rack(g){
 B(g,0,.161,0,1.214,.182,.711,0x87796a,.031,IRON)
 for(const s of BOTH)for(const v of BOTH){
    const x=s*.546,z=v*.313
    box(g,x,.237,z,.043,1.099,.041,aluminium,IRON)
    g.beam([x-.037,.139,z],[x+.037,.139,z],.096,0x4f4540,7,IRON)
 }
 for(const y of [.412,.793,1.23]){
    B(g,0,y,0,1.153,.082,.676,aluminium,.014,IRON)
    middle(g,()=>row(3,.318,x=>{
       B(g,x,y+.073,0,.282,.067,.463,0xcfc9b4,.011,IRON)
       g.flat(x,y+.145,0,.25,.417,0x938e83,0,IRON)
    }))
 }
}
function sign(g){
 // The slim card here communicates a changing menu without tiny
 // simulated words, and faces the queue on the inside of the pavement.
 B(g,0,.087,0,.846,.143,.33,shade,.038)
 B(g,0,.173,0,.117,1.471,.094,metal,.026,IRON)
 B(g,0,.742,.028,.869,1.063,.115,0x765440,.027,WOOD)
 F(g,0,.806,.096,.745,.936,0xddd0b4,STONE)
 middle(g,()=>{
    F(g,0,1.511,.113,.678,.167,0x937343,STONE)
    row(4,.115,y=>F(g,-.048,1.194+y,.118,.525,.031,0x8e7d65,STONE))
    row(4,.115,y=>F(g,.289,1.195+y,.119,.057,.031,0x978466,STONE))
 })
}
function delivery(g,bed){
 const rear=[[-18.484,-9.476],[-3.135,-9.459],[-3.044,-18.696],[-18.372,-18.631]]
 paved(g,rear,.144,0x9e9685,true)
 const d=3.721,x=-12.376
 g.frame(x,-10.853,PI,()=>{
    for(const s of BOTH){
       B(g,s*3.387,.231,1.389,.136,3.399,.132,metal,.019,IRON)
       B(g,s*3.387,.158,1.389,.277,.279,.231,shade,.023)
       g.beam([s*3.387,2.913,1.427],[s*2.689,3.574,1.416],.047,metal,5,IRON)
    }
    box(g,0,3.556,1.446,7.126,.173,.178,metal,IRON)
    row(6,1.174,u=>{
       g.quad([u-.581,3.629,1.654],[u+.578,3.629,1.654],[u+.578,3.916,-1.469],[u-.58,3.916,-1.469],0x818478,IRON)
       segment(g,[u-.573,3.626,1.678],[u-.573,3.92,-1.518],.071,shade)
    })
    box(g,0,3.584,1.679,7.314,.139,.162,aluminium,IRON)
 })
 g.stock.place(g,'lotus-rack',rack,-9.93,.124,-11.079,-.08)
 g.stock.place(g,'lotus-rack',rack,-9.821,.127,-11.87,.018)
 g.stock.place(g,'lotus-rack',rack,-14.908,.126,-13.128,Q+.448)
 for(const x of [-16.87,-7.236,-4.94])grated(g,x,-15.311,.162,.757,.378)
 bed.park(g,-6.101,-14.365,4,Q,.16,.693,287)
 bed.post(g,-4.41,-17.264,1,.935,.164)
 edge(g,[-18.36,-16.833],[-18.448,-10.239],.163,.136)
 g.flat(-18.33,.144,3.515,.939,27.783,0xa59b8c,0,STONE)
 pathStones(g,7.299,-17.664,22.341,1.976,.151,0xada58e,true)
 bed.bank(g,[-3.471,-17.559],[17.462,-17.671],.176,.317,2,.476)
}
export function heTerrace(ctx,g,bed,x,z){
 reserve(ctx,g,42,
  (a,b)=>a> -18.899&&a<32.614+b*.075&&b> -18.895&&b<19.373,
  (a,b)=>a> -18.623&&a<33.188+b*.072&&b> -19.217&&b<19.141,
  (a,b)=>a> -18.133&&a<32.838&&b> -18.634&&b<19.038)
 delivery(g,bed)
 pathStones(g,3.446,17.913,43.915,2.572,.128,0xa69e8d,true)
 const side=[[17.558,-18.657],[17.571,19.128],[33.94,19.27],[31.133,-18.672]]
 paved(g,side,.148,0xb8aa94,true)
 const step=[[x-.233,z-3.239],[x-.227,z+3.424],[x+6.376,z+3.676],[x+7.357,z+2.717],[x+7.339,z-2.934],[x+6.338,z-3.365]]
 paved(g,step,.169,0xc6b59d)
 for(const s of BOTH){
    bed.bowl(g,x+1.126,z+s*2.368,s===1?'rose':'daisy',1.011,.198)
    grated(g,x+3.713,z+s*2.558,.189,.773,.377,Q)
    bed.bank(g,[x+3.66,z+s*3.113],[x+7.128,z+s*3.181],.194,.061,s+1,.524)
 }
 g.frame(x+2.761,z+2.597,-Q+.472,()=>sign(g))
 edge(g,[31.206,-18.547],[32.987,7.663],.191,.152,shade)
 edge(g,[33.127,8.348],[33.279,10.971],.187,.149,shade)
 edge(g,[33.741,16.358],[33.919,18.936],.176,.148,shade)
 for(const [u,v,w,d,p] of [
    [25.197,-11.224,11.969,5.833,2],[26.319,2.647,10.822,4.993,0]
 ]){
    taper(g,bed,u,v,w,d,{a:Q,palette:p,mass:1.017,y:.29})
    bed.trail(g,u+d*.371,v,w-.594,Q,.283,'grass',.837)
    bed.bank(g,[u-d*.579,v-.429*w],[u-d*.579,v+.429*w],.182,.097,p,.69)
 }
 for(const [u,v,h,k] of [
   [23.671,-14.381,9.342,'cedar'],[26.865,-9.886,11.307,'plane'],[24.043,-7.468,7.563,'apple'],
   [25.114,-.688,10.732,'cedar'],[27.632,3.588,8.323,'cypress'],[26.117,5.557,6.751,'apple']
 ])bed.tree(g,k,u,v,h,u*.689,0,.303)
 bed.park(g,19.825,-10.619,8,Q,.162,.722,421)
 bed.park(g,19.581,-1.333,5,Q,.165,.664,618)
 bed.park(g,20.172,4.158,5,Q+.152,.162,.714,863)
 bed.park(g,30.703,-11.414,7,Q,.159,.737,675)
 bed.bowl(g,19.351,8.84,'rose',1.239,.18)
 bed.bowl(g,28.181,8.853,'daisy',1.087,.177)
 bench(g,22.074,-9.763,Q,.181,2.056)
 bench(g,29.39,2.284,-Q,.18)
 bed.post(g,29.799,-5.684,0,1.037,.168)
 bed.post(g,23.087,8.312,0,1.126,.167)
 bed.post(g,30.974,18.214,0,.988,.169)
 bed.bank(g,[18.773,-15.187],[18.768,8.203],.184,-.194,1,.593)
 grated(g,20.721,-5.79,.184,.704,.499,Q)
 grated(g,28.283,14.226,.184,.771,.394,Q)
}
