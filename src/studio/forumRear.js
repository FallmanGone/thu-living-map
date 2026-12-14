// The two low buildings filling the re-entrant angles of the main
// footprint have different lengths, different grids and independent
// approaches. A narrow walk runs right around the semicycle between them.
import {bench,layout,zero,c,k,duo,PI,Q,TAU,round,hypot,abs,atan2,level,post,skin,bead,slab,block,
        top,row,tree,lamp,vary,tint} from './forumKit.js'
import {bayMap,stair,doorPane,bikeRow} from './forumSchool.js'
import {standard} from './forumSquare.js'
import {footpath} from './forumYards.js'
import {slots,settee} from './forumFurniture.js'
import {group} from './forumStone.js'

function hatch(ctx,g,x,y,w,west){
 const pane=west?0x5e787d:0x546770
 g.frame(x,0,0,()=>{
    const W=w-.936
    skin(g,0,.211,.128,w,.413,c.clay,k.wall)
    doorPane(g,0,y,.186,W,y+2.727,pane)
    skin(g,0,y+2.749,.188,W-.041,.628,0x628185,k.glass)
    for(const s of duo){
       post(g,s*(W*.5+.128),y,.237,.287,3.517,.332,c.biscuit,k.wall)
       post(g,s*.39,y+2.704,.226,.058,.671,.131,c.iron,k.metal)
       if(!west){
          post(g,s*(W*.5+.148),y+.151,.439,.183,.166,.115,c.brass,k.bronze)
          g.cyl(s*(W*.5+.148),y+.245,.441,.136,.129,2.848,c.slate,6,k.metal)
       }
    }
    stair(g,0,.142,w-.034,y,3,.348,.582)
    const d=west?1.77:2.118
    block(g,0,y+3.464,d*.5,w+.426,.229,d,c.clay,.049,k.wall)
    top(g,0,y+3.702,d*.5,w+.173,d-.204,c.steel,k.roof)
    bead(g,0,y+3.412,d-.09,w+.51,.148,.247,c.bone,k.wall)
    slab(g,0,y+3.392,1.008,1.052,.096,.316,0xffdd8e,k.lamp)
    level(g,108,()=>{
      for(const s of duo){
        const X=s*(W*.5+.057)
        g.beam([X,y+2.82,.337],[X,y+3.494,d-.146],.048,c.iron,5,k.metal)
        slab(g,X,y+2.794,.487,.242,.158,.162,c.brass,k.metal)
      }
      for(const q of [0,.12,.24,.36,.48])bead(g,0,y+2.778+q,.211,W-.104,.04,.075,c.grout,k.metal)
    })
    lamp(ctx,g,0,3.608,1.044,.867,west?.153:.347)
 })
}

export function lowerWing(ctx,g,b,H){
 const west=b.i===696
 const ring=b.rings[0],dye=west?0xcdb9a3:0xd8c5ac
 const y=.726,Y=(H+y)*.5
 // The two inner faces are completely inside the taller blocks and
 // have no need of a second skin of lit windows or duplicated wall panels.
 g.slab(b.rings,.014,y-.024,c.quartz,k.stone)
 for(const i of [0,1]){
    let [x,z]=ring[i],[u,v]=ring[i+1]
    if(!west){[x,u]=[u,x];[z,v]=[v,z]}
    const W=hypot(x-u,z-v),n=i===0?(west?7:6):5,step=W/n
    g.frame((x+u)/2,(z+v)/2,atan2(v-z,u-x),()=>{
       const tint={tone:dye,ww:west?.542:.618,wh:west?.586:.549,trim:0x75685e,style:west?'grid':'normal',side:false}
       if(i===0){
          const door=west?4:5
          bayMap(ctx,g,0,0,0,W,n,{...tint,f:1,y:Y,H:H-Y,active:.338,open:.163})
          const offer=(j,m)=>{
             if(m>0)bayMap(ctx,g,step*(j+m*.5)-W*.5,0,0,m*step,m,{...tint,f:1,y,H:Y-y,screen:west?.272:.679})
          }
          offer(0,door);offer(door+1,n-door-1)
          const X=step*(door+.5)-W*.5
          skin(g,X,y,-.022,step+.056,Y-y+.14,dye,k.wall)
          hatch(ctx,g,X,y,step,west)
       }else {
          bayMap(ctx,g,0,0,0,W,n,{...tint,f:2,y,H:H-y,active:.433,open:.179,screen:.517})
       }
       for(const [h,d,Z,t] of [[y-.071,.186,.222,c.clay],[Y-.143,.158,.171,c.bone],[H-.216,.287,.317,c.biscuit]]){
          slab(g,0,h,.034,W+.113,d,Z,t,k.wall)
       }
       level(g,156,()=>{
          for(const side of duo){
             const X=side*(W*.5-.243)
             post(g,X,.143,.066,.457,H-.178,.29,c.bone,k.wall)
             const w=side*(W*.5-.629)
             g.cyl(w,.341,.222,.083,.083,H-.377,0x968570,6,k.metal)
             for(const h of [1.061,3.464,5.56,7.523])bead(g,w,h,.241,.196,.068,.184,0x635754,k.metal)
             g.beam([w,.386,.227],[w,.243,.436],.087,c.grout,6,k.metal)
          }
          row(n-1,step,X=>skin(g,X,y,.109,.079,H-y-.209,c.sand,k.wall))
       })
    })
 }
 // Closed returns have small offsets from the measured eastern and
 // western wall axes. They catch the light where two stone faces join.
 for(let i=2;i<ring.length;i++){
   const [x,z]=ring[i],[u,v]=ring[(i+1)%ring.length]
   g.quad([x,0,z],[u,0,v],[u,H,v],[x,H,z],dye,k.wall)
 }
}

export function curvedDoor(ctx,g,w){
 const y=.622
 doorPane(g,0,y,.228,2.573,3.417,0x45636b)
 skin(g,0,3.441,.289,2.54,.608,0x627e86,k.glass)
 for(const s of duo){
    post(g,s*.473,3.442,.309,.067,.662,.151,c.iron,k.metal)
    post(g,s*1.488,.536,.203,.265,3.711,.394,c.biscuit,k.wall)
    post(g,s*1.529,2.437,.525,.186,.692,.211,0xffdfb7,k.lamp)
    slab(g,s*1.526,3.068,.556,.279,.147,.266,c.iron,k.metal)
    slab(g,s*1.526,2.347,.555,.277,.116,.269,c.iron,k.metal)
    g.beam([s*1.544,3.511,.265],[s*1.544,4.283,1.932],.068,c.iron,6,k.metal)
 }
 top(g,0,4.611,1.117,w+.351,2.118,c.slate,k.roof)
 block(g,0,4.319,2.259,w+.688,.261,.249,c.bone,.047,k.wall)
}


function terraces(ctx,g,p){
 const {trail,plant,knot}=p
 const a=(name,d,path,j=.147)=>trail(name,d,path,j,zero)
 const fit=(x,z,K,W,D,n,size,y=.018)=>knot(K,x,z,W,D,n,size,y,zero)
 // A second axis enters from the north. Follow its original curve past
 // the windows and widen only the small threshold at the apex.
 footpath(g,layout.roads[1056][0].slice(1,8),2.642,0xbca78b,.138,false)
 footpath(g,[[506.34,71.16],[505.79,75.937],[505.51,79.813],[505.284,82.071]],2.536,0xc4b59a,.144,true)
 footpath(g,[[561.284,68.671],[562.146,73.186],[562.971,76.932],[562.886,83.308]],2.776,0xc6b498,.149,true)
 footpath(g,[[562.835,82.654],[568.153,82.695],[582.729,82.414],[598.374,82.243],[603.947,83.168]],1.672,0xb59f86,.141)
 footpath(g,[[488.287,100.918],[489.547,101.763],[490.422,102.616],[492.566,103.107],[495.81,102.832]],1.636,0xb4a081,.137,true)
 footpath(g,[[589.927,82.399],[596.445,85.18],[598.115,91.21],[600.339,94.77],[604.485,95.923]],1.719,0xc9b093,.145,true)
 slab(g,541.184,.009,59.952,6.417,.147,3.009,0xbba98b,k.walk)
 for(const [x,z,kind,height,variant] of [
    [498.114,75.814,'ginkgo',13.648,1],[516.96,75.119,'scholar',11.552,0],
    [512.227,79.943,'apple',5.899,1],[493.317,101.258,'apple',5.634,0],
    [517.665,61.932,'cedar',11.759,1],[528.607,57.866,'apple',7.753,0],
    [549.518,56.711,'scholar',11.027,1],[560.258,60.347,'ginkgo',14.221,0],
    [566.477,73.637,'apple',5.163,1],
    [587.471,89.765,'plane',13.318,0],[602.128,88.873,'poplar',13.448,1],
    [599.07,99.525,'cedar',12.441,0],[589.979,97.418,'apple',8.341,1],
    [591.392,96.739,'ginkgo',10.558,2]
 ]){
    tree(ctx,zero,x,z,kind,height,g.rand()*TAU,variant)
    const m=height>8?1.296:.957
    fit(x,z,['box','privet'],1.79*m,1.414*m,4,m)
    fit(x+.383,z-1.493*m,['sedge','hosta','meadow'],1.771*m,.827*m,6,m)
    fit(x,z,'cast',2.177*m,2.432*m,9,m,.055)
 }
 a('yew',1.278,[[496.147,82.336,1.137],[501.549,82.211,1.323],[502.172,82.341,.807]])
 a(['privet','spiraea'],1.345,[[507.764,82.012,1.06],[513.157,81.893,1.346],[520.752,81.686,1.067]])
 a('box',1.343,[[495.021,95.615,1.313],[495.067,85.283,1.137]])
 a(['hosta','oats'],.718,[[494.267,95.677,1.371],[494.173,89.356,1.156]],.391)
 a('meadow',.552,[[501.849,72.228,1.127],[503.034,74.213,1.237],[503.913,79.947,.914]],.614)
 a('yew',1.22,[[564.752,83.886,.742],[574.477,83.731,1.016],[581.667,83.961,.793]])
 a('privet',1.254,[[565.243,71.442,.694],[565.872,75.341,1.149],[566.546,80.594,1.339]])
 a('spiraea',1.53,[[584.571,85.566,1.25],[584.534,91.03,1.577],[584.839,99.162,1.026]])
 a('yew',1.46,[[588.714,100.611,1.331],[595.086,100.161,1.397]])
 a(['fern','hosta'],.796,[[585.224,86.493,1.267],[586.273,93.166,1.531],[585.376,99.918,1.267]],.721)
 for(const [x,z,w,d,name,n,r] of [
   [498.243,78.869,2.171,1.247,'blue',6,1.338],[501.695,78.344,1.317,.958,'rose',6,1.583],
   [502.428,76.691,1.262,.651,'white',6,1.393],[517.852,80.541,2.684,.872,'hosta',7,1.741],
   [514.575,80.977,1.568,.581,'apricot',6,1.457],[516.94,73.55,2.468,.834,'oats',7,1.439],
   [519.176,61.858,1.986,1.773,'privet',5,1.264],[520.77,63.447,1.611,.635,'salvia',7,1.446],
   [527.721,59.862,2.119,.913,'white',6,1.567],[529.727,60.342,2.139,.739,'blush',5,1.461],
   [557.577,59.18,2.093,.767,'lilac',6,1.549],[565.881,79.469,1.237,.768,'rose',6,1.611],
   [566.164,81.033,1.03,.467,'white',6,1.193],[597.753,98.677,1.856,1.121,'blue',5,1.348],
   [591.683,88.027,2.849,1.445,'privet',8,1.633],[593.748,87.744,1.285,.863,'blush',6,1.567],
   [594.673,89.411,1.66,.774,'rose',5,1.268],[588.094,94.322,1.872,.912,'oats',7,1.558],
   [593.874,96.768,1.164,.976,'fern',5,1.673],[589.163,93.139,1.885,1.889,'box',6,1.419],
   [590.417,98.289,1.783,1.376,'privet',5,1.387]
 ])fit(x,z,name,w,d,n,r)
 for(const [x,z,a,r,high] of [
    [501.711,75.571,.438,1.293,true],[498.116,80.368,-.266,.989,false],
    [519.849,77.108,-.713,1.351,true],[515.456,73.31,.291,1.081,false],
    [525.543,60.488,-.517,1.314,true],[550.291,57.362,.183,1.342,true],
    [565.389,75.763,.924,1.071,false],[594.375,91.879,-.412,1.863,true],
    [598.886,97.664,.591,1.293,false],[588.188,95.321,-.753,1.459,true]
 ])group(ctx,g,x,z,a,r,.044,high)
 for(const [x,z,r,a] of [
    [495.695,85.146,1.273,Q-.009],[501.663,83.438,1.21,PI-.024],
    [516.631,83.061,1.276,PI-.031],[583.124,88.451,1.461,-Q-.024],
    [583.33,96.517,1.997,-Q-.021]
 ])plant('ivy',x,z,r,.019,a,zero)
 for(const [x,z] of [[502.927,79.353],[512.146,74.219],[565.181,71.692],[599.28,92.991]]){
    standard(ctx,g,x,z,.022,.793,.211)
 }
 for(const [x,z,a] of [[511.183,72.967,PI-.047],[520.038,56.767,-.038],[595.448,92.154,-1.947]]){
    g.frame(x,z,a,()=>{
       slab(g,0,.014,0,3.958,.118,1.598,0xc1b29b,k.walk)
       settee(ctx,g,0,.098)
    })
 }
}

function places(ctx,g,p){
 // Survey polygons q222 and q223 are open car parks. Their white bays
 // remain exposed. Short stops pick up the changing light by the grass.
 const stripe=(x,z,a,L,s=1)=>{
   g.frame(x,z,a,()=>{
      slab(g,0,.006,0,L,.133,.256,0x877a6c,k.stone)
      const n=round(L/1.622),step=L/n
      level(g,177,()=>row(n,step,X=>slab(g,X,.126,0,step-.031,.059,.267,vary(g,0xbaac99),k.stone)))
      if(!s)return
      const m=Math.floor(L/2.837)
      row(m,2.842,X=>{
         block(g,X,.033,s*.619,1.367,.227,.214,0xa99c84,.047)
         level(g,138,()=>{for(const side of duo)top(g,X+side*.433,.269,s*.619,.108,.156,0xe0c786,k.mark)})
      })
   })
 }
 stripe(486.049,74.678,-.03,13.803,0)
 stripe(493.189,86.964,Q-.025,25.406,1)
 stripe(483.291,100.78,.013,7.462,0)
 stripe(585.614,70.995,-.027,25.764,1)
 stripe(598.681,75.843,Q-.032,10.57,0)
 // One small open rack beside the northernmost landing in each garden.
 for(const [x,z,a,n,h] of [
    [510.082,75.553,PI-.05,6,.134],[596.189,87.521,1.257,5,.137]
 ]){
    g.frame(x,z,a,()=>{
       slab(g,0,.006,0,(n+1)*.69+.277,h-.007,2.63,0xa19480,k.walk)
       slots(ctx,g,0,0,0,n,.697,h)
       bikeRow(ctx,g,0,0,0,n,.697,h+.024,.083)
    })
 }
}

export function backGarden(ctx,p){
 const g=bench(ctx,zero,'back-garden',113)
 terraces(ctx,g,p)
 places(ctx,g,p)
 g.emit()
 ctx.skipTree.push((x,z,r=.289)=>x>478&&x<602&&z<114.563&&(z>53.493||x>532-r&&x<545+r&&z>42.633))
 ctx.skipGrass.push((x,z,r=.177)=>x>479&&x<604&&z>53.443&&z<103.647&&(
  abs(x-505.717)<1.566&&z>70||abs(x-562.041)<2.634&&z>68||
  z>81.181&&z<83.883&&x>562||z>58.271&&z<61.949&&x>536&&x<546||
  x>594.473&&z>85&&z<97||x>507.094&&x<512.446&&z>74.812&&z<77.412))
}
