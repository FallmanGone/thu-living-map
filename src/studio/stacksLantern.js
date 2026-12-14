// At the north-west corner the entry pavilion turns diagonally to face
// Mingzhai. Open steel slats, not a stone roof, cast the striped shadow.
import {k,sides,PI,Q,H,abs,ceil,min,max,vary,row,level,local,slab,bead,skin,square,lamp,lerp,
        workshop,hypot,sin,cos,tau} from './stacksKit.js'
import {northSite,frame,fired} from './stacksScreen.js'
import {flags,edge,standard,bench,poster} from './stacksGarden.js'
import {rail,retain,bank,descent,canopy,bankY,paving,bed,soil} from './stacksBanks.js'

const red=0xb8684e,brown=0x493e38,stone=0xc5bda9
function portal(g){
 const a=bankY+3.081,w=3.826,r=w/2,d=.718,y=bankY+3.856
 const arch=(t,offset=0,z=d/2)=>[t*r,a+.342*(1-t*t)+offset,z]
 const n=15
 for(let j=0;j<n;j++){
    const l=j*2/n-1,h=(j+1)*2/n-1
    const u=arch(l),v=arch(h)
    g.quad(u,v,[v[0],y,d/2],[u[0],y,d/2],fired,k.brick)
    g.quad(u,arch(l,0,-d/2),arch(h,0,-d/2),v,vary(g,red,.087),k.brick)
    g.quad(arch(l,0,-d/2),arch(h,0,-d/2),[v[0],y,-d/2],[u[0],y,-d/2],red,k.brick)
    level(g,184,()=>{
       for(let i=0;i<2;i++){
          const p=l+i/n+.004,q=l+(i+1)/n-.004,z=d/2+.026
          g.quad(arch(p,.004,z),arch(q,.004,z),arch(q,.253,z),arch(p,.253,z),vary(g,0xc97b5a,.129),k.brick)
       }
    })
 }
 for(const s of sides){
    const x=s*(r+.361)
    g.box(x,bankY,0,.722,y-bankY,d,fired,0,k.brick)
    slab(g,x,bankY,0,.838,.497,.844,stone)
    level(g,146,()=>{
       bead(g,x,bankY+.449,0,.861,.091,.829,0xd8c8af)
       bead(g,x,bankY+3.066,0,.757,.08,.752,0xb7674e,k.brick)
       skin(g,x-s*.309,bankY+.556,.371,.064,2.468,0xce805f,k.brick)
    })
 }
 slab(g,0,y-.017,0,w+1.483,.437,.779,stone)
 bead(g,0,y+.407,0,w+1.538,.108,.829,0xd7cbb8)
}
function pavilion(ctx,g){
 g.frame(-21.872,-80.695,PI-H,()=>{
    for(let i=0;i<4;i++)g.frame(0,0,Q*i,()=>g.frame(0,2.284,0,()=>portal(g)))
    for(const s of sides)slab(g,s*1.697,bankY+4.326,0,.193,.207,4.816,brown,k.metal)
    row(7,.637,(z,i)=>{
       const r=3-abs(3-i),w=4.739-.747*r
       const h=bankY+4.461+r*.204
       slab(g,0,h,z,w,.189,.188,brown,k.metal)
       level(g,146,()=>bead(g,0,h+.166,z,w+.021,.049,.222,0x645246,k.metal))
    })
    for(const s of sides){
       g.beam([s*2.149,bankY+4.361,1.992],[s*1.137,bankY+5.06,0],.114,brown,4,k.metal)
       g.beam([s*1.137,bankY+5.06,0],[s*2.151,bankY+4.361,-1.992],.114,brown,4,k.metal)
    }
    level(g,184,()=>{
       g.box(0,bankY+4.031,-1.669,.689,.151,.38,0x584533,0,k.metal)
       bead(g,0,bankY+3.981,-1.672,.632,.087,.334,0xffdc9b,k.lamp)
    })
    lamp(ctx,g,0,bankY+3.821,-1.741,.591)
    poster(g,2.314,2.481,-.312,bankY+.027,true)
 })
}

function landing(ctx,g){
 // The plan changes direction on the common landing of steps 816/817.
 const y=bankY
 slab(g,-21.915,.047,-80.642,7.954,y-.094,7.967,0x9a988e,k.granite)
 flags(g,-25.892,-17.939,-84.634,-76.647,y-.011,0xc4bba7,.987,.987)
 rail(g,-19.914,-76.783,-18.067,-76.783,y)
 rail(g,-18.078,-76.792,-18.078,-78.811,y)
 descent(g,-17.963,-80.725,-Q,3.819,4.587)
 descent(g,-21.858,-76.693,0,4.078,4.551)
 // Diagonal walk rises through the clipped corner of the planted bank.
 g.frame(-24.501,-83.416,PI-H,()=>{
    const len=7.97,flat=1.071,w=4.317
    const at=(s,Z,raise=0)=>[w*.5*s,lerp(y,.154,max(0,(Z-flat)/(len-flat)))+raise,Z]
    const A=at(-1,.011),B=at(1,.011),C=at(1,len),D=at(-1,len)
    g.quad(A,B,C,D,0x9d9787,k.stone)
    for(const s of sides){
       g.quad(at(s,0),at(s,len),[w*s/2,.018,len],[w*s/2,.013,0],0x988f7f,k.granite)
       for(const Z of [flat,len])slab(g,s*w/2,at(s,Z)[1]-.091,Z,.269,.274,.268,0xb6ab96)
       g.beam(at(s,0,.094),at(s,flat,.094),.149,0xbab4a7,4,k.stone)
       g.beam(at(s,flat,.094),at(s,len,.094),.147,0xbfb7a6,4,k.stone)
       rail(g,s*w/2,0,s*w/2,flat,y+.079)
       rail(g,s*w/2,flat,s*w/2,len,y+.078,.236)
    }
    level(g,267,()=>{
       for(let j=0;j<11;j++){
          const z=j*(len/11),Z=z+len/11-.013
          row(4,.5,x=>g.quad(at(x-.246,z,.059),at(x+.246,z,.059),at(x+.246,Z,.059),at(x-.246,Z,.059),vary(g,0xc9bfad,.087),k.stone))
       }
    })
 })
 // Retaining granite is exposed only on the side facing the lower lawn.
 retain(g,-18.094,-83.037,4.192,-83.037,y,.576)
 retain(g,4.186,-83.047,9.292,-82.995,y,.607)
 retain(g,9.188,-82.966,9.17,-77.541,y,.673)
 retain(g,-24.494,-58.542,-24.494,-76.759,y,.6)
 retain(g,-24.496,-58.624,-14.573,-58.624,y,.539,true,true)
 retain(g,-14.548,-58.731,-14.548,-54.267,y,.586,true,true)
 flags(g,-24.584,9.382,-82.894,-51.222,paving-.046,0xc2bcab,1.426,1.318)
 flags(g,-14.41,9.236,-58.625,-51.268,paving-.003,0xb5b3a7,1.316,.919)
 // Tuck the walk into the western eave, beside its own secondary entrance.
 flags(g,-27.747,-24.455,-75.287,-54.127,.142,0xbab3a4,1.041,.972)
 flags(g,-24.479,-14.734,-58.621,-54.138,.148,0xbcb4a3,1.171,.828)
 flags(g,-38.031,-27.738,-56.644,-54.872,.136,0xb6ad9c,1.263,.827)
 ctx.beds.trail(g,['box','privet','iris'],.859,[[-25.089,-57.731,.618],[-15.617,-57.828,.783]],.133,.161)
}

function shoulders(ctx,g){
 const ash=bankY-.036
 bank(g,[-17.961,-83.044,ash],[4.187,-83.044,ash],[5.123,-91.361,.011],[-22.753,-91.088,.012])
 bank(g,[4.167,-83.064,ash],[9.413,-82.987,ash],[10.021,-91.281,.008],[5.069,-91.319,.011])
 bank(g,[-24.683,-58.596,ash],[-24.661,-76.685,ash],[-33.818,-78.091,.008],[-32.863,-57.494,.007])
 // The raised garden behind the portal has a clipped north-west shoulder.
 bank(g,[-25.835,-76.756,ash],[-25.813,-81.869,ash],[-31.734,-87.683,.007],[-33.791,-78.046,.016])
 bank(g,[-22.938,-84.517,ash],[-17.94,-84.513,ash],[-22.671,-91.093,.013],[-28.555,-90.693,.009])
 bank(g,[-18.047,-83.056,ash],[-15.164,-83.066,ash],[-19.374,-90.836,.083],[-19.841,-85.22,ash-.304])
 for(const [x,z,h,kind,r] of [
    [-31.482,-82.312,8.849,'scholar',1.24],[-29.045,-76.178,6.859,'apple',1.13],
    [-30.381,-69.832,12.641,'cedar',1.255],[-28.091,-65.127,8.313,'ginkgo',.946],
    [-31.929,-60.169,9.431,'plane',1.127],
    [-19.746,-87.557,6.913,'apple',1.152],[-14.519,-85.377,8.544,'ginkgo',.98],
    [-9.872,-86.825,10.278,'scholar',1.118],[-2.435,-87.762,8.842,'apple',1.159],
    [4.739,-85.41,11.673,'cedar',1.17]
 ]){
    const west=x< -22.4
    const y=max(.04,ash*(1-(west?(-24.642-x)/9.239:(-83.061-z)/8.186)))
    canopy(ctx,g,x,z,r,h,y,kind,0,x< -15)
 }
 for(const [x,z,X,Z,a] of [[-24.986,-59.123,-25.248,-75.983,-1],[-17.672,-83.678,6.021,-83.733,1]]){
    const n=ceil(hypot(x-X,z-Z)/1.033)
    for(let i=0;i<n;i++){
       const t=i/n,u=lerp(x,X,t),v=lerp(z,Z,t)
       ctx.beds.at(g,i%3===1?'box':'privet',u,v,.934+.347*g.rand(),ash-.251)
       if(i%3===0)ctx.beds.at(g,'iris',u+a*.112,v-.142,.889+.355*g.rand(),ash-.298)
    }
 }
}

function courtGarden(ctx,g){
 const {trail,clump,posy,at}=ctx.beds
 const lawn=[[-16.778,-62.413],[-14.214,-60.283],[-9.871,-60.276],[-8.507,-59.104],[-1.519,-59.147],
    [-.651,-65.527],[.777,-67.283],[.793,-77.796],[-10.614,-77.879],[-11.862,-75.793],[-16.735,-75.561]]
 soil(g,()=>g.slab([lawn],.105,.103,bed,k.grass))
 edge(g,[...lawn,lawn[0]],.113,.137,.151,0xbcb59d)
 for(const [x,z,h,kind,r] of [[-5.081,-65.986,7.837,'scholar',1.143],[-11.493,-64.278,4.812,'apple',1.093],
    [-4.647,-73.973,5.496,'apple',1.219],[-13.313,-70.919,3.971,'cedar',.889]]){
    canopy(ctx,g,x,z,r,h,.201,kind,1,x< -7)
    for(let i=0;i<10;i++){
       const a=i*tau/10
       at(g,i%3?'box':'privet',x+1.878*r*cos(a),z+1.456*r*sin(a),.625+.27*g.rand(),.177)
    }
 }
 // Flowing ground cover follows the edges, leaving an uninterrupted lawn.
 trail(g,['meadow','lawn','ground'],.571,[[-15.641,-72.791,.831],[-15.619,-65.288,.621],[-13.535,-62.964,1.046],
    [-6.588,-61.301,.748],[-2.239,-61.671,.661]],.747,.202)
 trail(g,['lawn','iris','meadow'],.696,[[-6.783,-77.209,.951],[-.024,-76.892,.704],[-.473,-70.183,.81],[-2.173,-68.529,.681]],.444,.188)
 for(const [x,z,w,d,n] of [[-10.129,-68.858,5.916,6.153,24],[-4.361,-70.516,4.134,6.44,21],[-9.211,-63.13,5.102,2.475,14]]){
    clump(g,['lawn','ground','meadow'],x,z,w,d,n,.819,.187)
 }
 for(const [x,z,w,d,n,r] of [[7.998,-68.553,.716,7.819,18,.961],[-1.021,-52.286,3.324,.612,9,1.078],
    [-11.472,-52.216,1.491,.536,6,1.002],[-22.796,-63.817,.746,3.117,8,1.096],[-9.228,-81.589,3.48,.544,9,.858]]){
    clump(g,['box','yew','privet'],x,z,w,d,n,r,.147)
    clump(g,['lawn','ground','iris','plume'],x,z+.421,w,d,n+3,r,.141)
    posy(g,x-.823*w,z+.288*d,.733*r,x>0,.159)
 }
 // Narrow reading benches face the planted island.
 for(const [x,z,a] of [[-20.166,-63.874,-Q],[-20.19,-66.479,-Q],[-4.187,-79.298,0],[-1.613,-79.298,0],
       [-9.224,-56.12,PI],[-6.747,-56.139,PI],[5.724,-69.912,Q]])bench(ctx,g,x,z,a,.139)
 for(const [x,z] of [[-22.971,-69.815],[-11.276,-82.022],[6.977,-78.984],[-10.866,-57.006]]){
    standard(ctx,g,x,z,.154,3.426,.589)
 }
 poster(g,3.368,-52.534,PI-.274,.174)
 ctx.leaves.scatter(g,-13.021,-59.386,-1.674,-58.849,1.089,79,.193)
 ctx.leaves.scatter(g,1.139,-76.824,1.437,-67.774,.885,57,.191)
}

export function lanternCourt(ctx){
 const within=(x,z,r=0)=>{
   if(x< -262-r||x> -209+r||z< -331-r||z> -281+r)return false
   const [u,v]=local(x,z,northSite)
   return u> -34.12-r&&u<9.53+r&&v> -91.697-r&&v< -51.133+r
 }
 ctx.skipTree.push((x,z,r=0)=>within(x,z,min(r*.127,.581)))
 ctx.skipGrass.push((x,z,r=0)=>within(x,z,min(r,.451)))
 ctx.skipLamp.push((x,z)=>within(x,z))
 const g=workshop(ctx,'Bookshop sunken square',northSite)
 landing(ctx,g)
 shoulders(ctx,g)
 pavilion(ctx,g)
 courtGarden(ctx,g)
 g.emit()
}
