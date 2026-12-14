// The two long sides of Beiyuan have different lives. The restored
// folding screen opens towards the reading lawn. On the lane side are
// the little blue house number, a pair of doors and a clipped bay.
import {buildings,k,vary,level,row,sides,Q,PI,slab,skin,bead,face,workshop,along,nameplate,
        porchLight,top,reserve} from './westlabsKit.js'
import {bricks,oak,rouge,eave,section,screen,halfMoon,rain} from './westlabsHomeJoinery.js'
import {field,roll,verge} from './westlabsPantile.js'

export const villa={...buildings[469],a:buildings[469].a+Q}
const X=12.324,Z=4.135,E=4.803,R=6.187,W=12.947,SH=5.782,M=3.541,N=8.023,G=2.743,S=.397
const trim=0x55443a,tile=0x888989

function twoEnds(ctx,g){
 for(const d of sides){
    g.frame(X*d,0,-Q*d,()=>{
       const tall={bottom:1.284,height:2.095}
       const apertures=d===-1?[[-2.69,1.263,false,tall],[.011,1.292,true,tall]]:
          [[-2.577,1.289,false],[.114,1.215,true],[2.667,1.248,false]]
       if(d===-1)g.frame(-.977,0,0,()=>{
          section(ctx,g,2*Z-1.954,apertures.map(([x,...opt])=>[x+.977,...opt]))
       })
       else section(ctx,g,Z*2,apertures)
       face(g,[[-Z,4.077],[Z,4.077],[Z,4.243],[.366,6.029],[-.366,6.029],[-Z,4.243]],[],0,bricks,k.brick)
       halfMoon(g,0,4.551,.397)
       verge(g,0,W-X,E,4.112,R,.126)
       g.frame(0,0,0,()=>{
          level(g,105,()=>{
             for(const s of sides){
                g.beam([s*3.476,4.514,.061],[s*3.476,4.476,.614],.096,rouge,5,k.wood)
                g.beam([s*1.758,5.193,.042],[s*1.758,5.142,.641],.091,rouge,5,k.wood)
             }
          })
       })
    })
 }
}

function fronts(ctx,g){
 // The gable windows receive a shallow brick arch. Above it is a small
 // half-round vent with black horizontal louvres.
 for(const d of sides)g.frame(0,0,d===1?0:PI,()=>{
    const reach=d===1?Z:5.339
    if(d===1){
       g.frame(0,Z,0,()=>screen(ctx,g,M*2,8,true))
    }else{
       g.frame(0,Z,0,()=>{
          section(ctx,g,2*M,[[-2.499,1.091,false,{shutters:false}],[0,1.238,true],[2.499,1.091,false,{shutters:false}]])
          rain(g,3.171,.327,.129,3.752)
       })
    }
    for(const s of sides){
       const x=s*SH
       g.frame(x,reach,0,()=>{
          if(d>0){
             section(ctx,g,N-M,[[0,1.512,s>0]])
             rain(g,-s*2.097,.429,.138,3.784)
          }else{
             section(ctx,g,N-M,[[s*.823,1.187,s>0,{closed:s===1}]],[-s*1.267,1.002,true])
             porchLight(ctx,g,-s*1.952,2.492,.049,.843,.326)
             if(s<0)nameplate(g,.396,2.494,.061,'北院16号',.519,.348,0x344e8b,0xf4e9d1,0xe4dfcd)
          }
          const end=N-SH
          face(g,[[-end,4.081],[end,4.081],[end,4.373],[.415,6.041],[-.415,6.041],[-end,4.373]],[],0,bricks,k.brick)
          halfMoon(g,0,4.394,.478)
          verge(g,0,d>0?.721:.623,G,4.109,R,S,trim)
       })
       if(d<0){
          g.frame(x-s*(N-M)*.5,(reach+Z)*.5,Q*s,()=>section(ctx,g,reach-Z,[]))
          g.frame(x+s*(N-M)*.5,(reach+Z)*.5,-Q*s,()=>section(ctx,g,reach-Z,[]))
       }
    }
 })
 // Timber corner, open towards both the lawn and the northern walk.
 g.frame(-(X+N)*.5,Z,0,()=>screen(ctx,g,X-N,4))
 g.frame(-X,3.158,Q,()=>screen(ctx,g,1.954,2))
 for(const x of [-X+.013,-N,-M,M,N])bead(g,x,.453,Z,.157,3.544,.176,oak,k.wood)
 g.frame((X+N)*.5,-Z,PI,()=>section(ctx,g,X-N,[[0,1.382,true]]))
}

function clippedBay(ctx,g){
 // Measured from the chamfered north-east window. The two mitred faces
 // turn the sill, brick lintels and the drip of the roof through 45°.
 const wall=[[-12.324,-4.135],[-8.018,-4.135],[-8.018,-6.832],[-9.062,-7.876],
             [-11.272,-7.876],[-12.324,-6.824]]
 const eaves=[[-12.891,-3.611],[-7.419,-3.611],[-7.419,-7.061],[-8.821,-8.455],[-11.539,-8.455],[-12.891,-7.079]]
 const ridge=[[-10.161,-2.104],[-10.161,-2.104],[-10.161,-5.889],[-10.161,-5.889],
              [-10.161,-5.889],[-10.161,-5.889]]
 for(let j=1;j<wall.length;j++){
    const k0=(j+1)%wall.length
    along(g,...wall[j],...wall[k0],w=>{
       const angled=j===2||j===4
       const dims={arched:false,shutters:!angled,height:1.894}
       section(ctx,g,w,[[0,angled?.871:j===3?1.124:1.142,j===3,dims]],null,bricks,3.927)
       if(angled){
          for(const s of sides)level(g,184,()=>{
             bead(g,.57*s,1.353,.069,.213,1.897,.104,oak,k.wood)
             row(14,.127,y=>skin(g,.57*s,y,.141,.196,.027,rouge,k.wood),2.284)
          })
       }
    })
    field(g,eaves[j],eaves[k0],ridge[j],ridge[k0],3.933,5.243,{dye:0x888a89})
    roll(g,[eaves[j][0],3.971,eaves[j][1]],[ridge[j][0],5.288,ridge[j][1]],.079)
 }
 roll(g,[-10.161,5.269,-5.889],[-10.161,5.269,-2.104],.122)
}

function terrace(ctx,g){
 const w=4.187,cx=10.139,b=Z,f=7.808,L=cx-w*.5,U=cx+w*.5
 const outlines=[[L,f-.573],[L+.573,f],[U-.593,f],[U,f-.593],[U,b],[L,b]]
 for(let i=0;i<5;i++){
    along(g,...outlines[i],...outlines[i+1],d=>{
       const wins=i===1?[[0,1.381,false,{arched:false}]]:i===3?[[0,1.381,true,{arched:false}]]:[]
       section(ctx,g,d,wins,null,bricks,3.766)
       slab(g,0,3.625,.073,d+.045,.158,.286,0xa19989,k.brick)
       slab(g,0,3.806,-.035,d+.034,.492,.254,bricks,k.brick)
       slab(g,0,4.286,-.019,d+.092,.099,.318,0xbcaf97,k.stone)
       if(i===1){
          rain(g,1.321,.623,.157,3.517)
          level(g,146,()=>row(20,d/20,t=>slab(g,t,3.524,.027,d/20*.673,.117,.182,vary(g,0x817e72),k.stone)))
       }
    })
 }
 g.frame(L,(b+f-.573)*.5,Q,()=>{
    section(ctx,g,f-b-.573,[[0,1.176,false,{arched:false}]],null,bricks,3.826)
    slab(g,0,3.632,.011,f-b-.543,.673,.298,bricks,k.brick)
    slab(g,0,4.302,.014,f-b-.528,.089,.323,0xb9ab93)
 })
 g.slab([outlines],3.684,.138,0x9a9588,k.slate)
 level(g,146,()=>{
    row(7,.452,x=>top(g,x,3.834,5.993,.442,2.822,vary(g,0xa39f94,.087),k.slate),cx)
    g.box(10.49,3.828,5.426,1.374,.293,.962,0xada79a,0,k.metal)
    g.box(10.49,4.127,5.413,1.403,.132,.996,0xd2c8b2,0,k.metal)
    row(9,.142,x=>top(g,x,4.264,5.41,.078,.731,0x696e66,k.metal),10.491)
 })
}

function roofs(g){
 const dye=0x858a8b
 for(const d of sides)g.frame(0,0,d>0?0:PI,()=>{
    const front=d>0?Z+.721:5.962
    const P=SH-G,T=SH-S
    // From eave to ridge, the central panel widens into the valleys.
    for(const [a,b,c,e] of [[-W,-SH-G,-W,-SH-S],[-P,P,-T,T],[SH+G,W,SH+S,W]]){
       field(g,[a,E],[b,E],[c,0],[e,0],4.114,R,{dye})
    }
    for(const s of sides){
       const h=SH*s
       for(const e of sides){
          const x=h+G*e,u=h+S*e
          field(g,[x,E],[x,front],[u,0],[u,front],4.114,R,{dye})
          g.beam([x,4.13,E],[u,R+.048,.014],.074,0x736757,5,k.metal)
          roll(g,[x,4.153,front],[u,R+.043,front],.078,tile)
       }
       field(g,[h-S,front],[h+S,front],[h-S,.004],[h+S,.004],R,R+.043,{dye,fascia:trim})
    }
    for(const s of sides)roll(g,[s*W,4.149,E],[s*W,R+.033,0],.081,tile)
 })
 roll(g,[-W,R+.101,0],[W,R+.101,0],.149,0x999a94)
}
export function home(ctx){
 reserve(ctx,villa,-21.27,21.71,-19.45,15.614)
 const g=workshop(ctx,'North court 16',villa)
 fronts(ctx,g)
 twoEnds(ctx,g)
 terrace(ctx,g)
 roofs(g)
 clippedBay(ctx,g)
 g.emit()
}
