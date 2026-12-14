import {Builder,Collection,random} from '../geometry.js'
import {distance2} from './grove.js'
import plans from '../data/doorways.json'
import buildings from '../data/buildings.json'
import bikes from '../data/bikes.json'
import {bicycles} from './physics.js'
const {sin,cos,max,min,floor,abs}=Math
const both=[-1,1]
const silhouette=0x393d3d,brass=0xb5915e,stone=0xb9aa93,granite=0x938b7e

// Courtyard paths and stoops only affect a handful of 12m cells. A planting
// query should never iterate over all doors in the city.
function lanes(ctx){
  const cells=new Map(),key=(i,j)=>i+512*j
  function register(a,b,w){
    const r=w+2
    for(let i=floor((min(a[0],b[0])-r)/12);i<=floor((max(a[0],b[0])+r)/12);i++)
    for(let j=floor((min(a[1],b[1])-r)/12);j<=floor((max(a[1],b[1])+r)/12);j++){
       const k=key(i,j)
       if(!cells.has(k))cells.set(k,[])
       cells.get(k).push({a,b,w})
    }
  }
  function intersects(x,z,w){
    const candidates=cells.get(key(floor(x/12),floor(z/12)))
    if(candidates)for(const l of candidates)
       if(distance2(x,z,l.a,l.b)<(l.w+w)**2)return true
    return false
  }
  ctx.skipGrass.push((x,z,r)=>intersects(x,z,r*.882))
  ctx.skipTree.push((x,z,r)=>intersects(x,z,max(.74,r*.396)))
  ctx.skipLamp.push((x,z)=>intersects(x,z,.16))
  return {register,intersects}
}

function porch(g,k){
  const north=k===9,old=k===7,h=north?2.87:old?2.47:2.74,w=north?2.22:old?1.74:2.31
  const color=north?0x744238:old?0x415554:0x485059,frame=north?0x51352c:old?0x303b3a:0x3b4044
  const z=north?1.357:1.14,bottom=north?.355:.244
  g.box(0,.018,.387,w+.72,bottom-.018,z-.36,granite,0,'stone')
  g.box(0,bottom-.066,.494,w+.79,.072,z-.29,stone,0,'stone')
  if(north)g.box(0,.025,1.205,w+.61,.193,.442,granite,0,'stone')
  g.box(0,.025,north?1.557:1.09,w+.78,.12,.367,stone,0,'stone')
  g.box(0,bottom,.036,w,h-bottom,.109,frame,0,'metal')
  // A dark bead inside the glazed door, a separate kick rail, a little
  // awning lamp and a thin handle give this face a human scale.
  const cap=h-.443
  for(const s of both){
    const X=w*.237*s
    g.box(s*(w*.508),.112,.047,.164,h-.101,.242,north?0xd6bda0:0xa39886,0,'stone')
    g.box(X,bottom+.018,.098,w*.458,h-bottom-.141,.091,color,0,old?'metal':'wood')
    g.box(X,bottom+.41,.153,w*.375,cap-bottom-.517,.026,0x3d4b4e,0,north?'glass':'darkglass')
    g.box(X,cap+.03,.149,w*.397,.262,.024,0x4c5a5c,0,'glass')
    g.box(X,h*.593,.178,w*.389,.061,.04,frame,0,'metal')
    g.box(X,bottom+.021,.148,w*.417,.102,.04,brass,0,'metal')
    g.box(w*.052*s,1.08,.246,.033,.406,.063,brass,0,'metal')
    for(const y of [1.1,1.441])g.box(w*.052*s,y,.177,.048,.034,.073,brass,0,'metal')
    if(!north)g.box(X,bottom+.437,.181,.036,cap-bottom-.507,.031,color,0,'metal')
  }
  g.box(0,h-.121,.443,.56,.071,.286,silhouette,0,'metal')
  g.box(0,h-.163,.443,.493,.063,.213,0xffdda3,0,'light')
  g.box(0,h-.074,.164,w+.357,.108,.303,stone,0,'stone')
  g.box(0,h-.033,north?1.854:1.472,w+(north?1.18:.95),.051,.091,0x776959,0,'metal')
  // A shallow iron grate lies on the landing.
  g.box(0,bottom+.01,.583,w*.572,.033,.429,0x48443a,0,'metal')
  for(let j=-5;j<=5;j++)g.box(w*j*.049,bottom+.044,.583,.031,.014,.387,0x777065,0,'metal')
}
function mail(g,k){
  const cap=k===0?0x4a635c:0x6f5b4b
  g.box(0,.625,.028,.694,.731,.267,cap,0,'metal')
  g.box(0,1.34,.053,.74,.047,.357,0x485147,0,'metal')
  for(const x of [-.161,.161])for(let j=0;j<4;j++){
    const y=.647+.168*j
    g.box(x,y,.147,.319,.154,.051,k===0?0x668376:0xb79463,0,'metal')
    g.box(x,y+.077,.176,.192,.022,.032,0x3c3934,0,'darkglass')
    g.box(x+.097,y+.027,.184,.027,.028,.018,stone,0,'metal')
  }
}

export function thresholds(ctx,custom){
 const {signs,add,lights}=ctx,{register,intersects}=lanes(ctx),tiles=new Map()
 const pots=ctx.thresholdPlants=[],park=[]
 const sets=[[],[],[]],letters=[[],[]],numbers=new Map()
 const r=random(231995)
 for(const [i,x,z,a,width,d,h,k,l,wing,w,left] of plans){
   if(custom.has(i))continue
   const slot=floor(x/144)+32*floor(z/144)
   if(!tiles.has(slot)){
     const buffer=new Collection(signs)
     tiles.set(slot,{buffer,f:new Builder(buffer,undefined,'ground'),g:new Builder(buffer)})
   }
   const {f,g}=tiles.get(slot)
   const c=cos(a),s=sin(a)
   const pt=(u,v)=>[x+c*u-s*v,z+s*u+c*v]
   const hue=r()
   const ext=max(.98,min(2.413,width*.59))
   const depth=l<0?max(d+.66,1.931):l
   register(pt(0,.0),pt(0,d+.334),ext)
   if(l!==0)register(pt(0,.0),pt(0,depth),w*.505)
   if(wing)register(pt(0,l),pt(wing,l),w*.508)
   if(left)register(pt(0,l),pt(left,l),w*.508)
   // Slabs sit underneath the surveyed road deck. Keep the variants at
   // separate depths even where two of the walks share a turn.
   const base=k===6?0xb3a791:k===7?0xb3a78e:hue>.45?0xb4ab99:0xc2b6a4
   if(l!==0)f.frame(x,z,a,()=>{
      const y=.041+.012*r()
      const arm=wing||left
      f.flat(0,y,depth*.5,w,depth+(arm?w:.29),base,0,'path')
      if(arm){
         for(const d of [wing,left])if(d)f.flat(d*.5,y+.004,depth,abs(d)+w,w,base,0,'path')
      }
      if(l<0||l>d+.63)f.flat(0,y+.003,d*.48,ext*2+.387,d+.768,base,0,'path')
   })
   if(k>=7&&l>d+.731){
      const rd=random(((i+21)*5013+Math.round(3901*x))|0)
      const edge=w*.5
      for(const s of both){
         const depth=min(4.1,l-d-.1)
         const front=d+.737
         if(depth<1.71)continue
         if(k===9&&s===-1&&depth>2.41&&hue>.113){
            const m=2+floor(rd()*3)
            const [X,Z]=pt(s*(edge+.774+m*.443),front+.626)
            const breadth=m*.927+.209
            const [Ax,Az]=pt(s*(edge+breadth*.5),front+.626)
            f.flat(Ax,.054,Az,breadth+1.16,2.143,0x9b8e7a,a,'path')
            register(pt(s*(edge+.787),front+.626),pt(s*(edge+.586+breadth),front+.626),.921)
            for(let j=0;j<m;j++){
               if(j===2&&rd()>.5)continue
               const [xx,zz]=pt(s*(edge+1.126+.855*j),front+.602+.268*(rd()-.5))
               park.push([xx,zz,a-1.362-rd()*.446,.92+rd()*.145,.061,floor(rd()*6)])
            }
            continue
         }
         if(rd()>.789)continue
         const mode=rd(),bush=mode>.55?'box':'spiraea'
         const accent=i%3===0?'blush':i%3===1?'rose':'daisy'
         for(let t=0;t<3;t++){
            const scale=.57+.363*rd(),u=s*(edge+.737+.819*t)
            const v=front+.126+.521*rd()
            pots.push([t===1?bush:mode>.43?'privet':accent,...pt(u,v),scale,rd()*6.283])
            if(depth>2.41)for(let j=0;j<5;j++){
               const x=u+rd()-.5,z=v+.367+rd()*.572
               pots.push([j<2?'carpet':rd()>.4?accent:'sedge',...pt(x,z),.37+rd()*.489,rd()*6.28])
            }
         }
      }
   }
   if(k>=7){
      const m=k-7,n=numbers.get(i)||0
      numbers.set(i,n+1)
      sets[m].push([x,z,a])
      if(hue>.27)letters[i%2].push([...pt(-width*.5-.553,-.119),a])
      const X=width*.5+.362
      g.frame(x,z,a,()=>{
        g.box(X,1.714,-.074,.531,.371,.205,0x30536a,0,'metal')
        g.sign(String(n+1)+'单元',X,1.901,.038,.43,.207,0xf2e1bc)
        if(k===9&&n===1){
          const name=buildings[i].name
          g.box(0,h+.19,1.761,2.33,.519,.124,0x38585a,0,'metal')
          g.sign(name,0,h+.45,1.831,2.021,.393,0xf9e6b7)
        }
      })
   }
   if(k===3||k===6&&hue<.45)continue
   const [X,Z]=pt(.0,min(d*.674+.18,1.82))
   lights.push([X,h-.242,Z,k>=7?.887+.327*r():k===6?.488+.189*r():.681+.353*r(),+(hue<.213&&k!==6)])
 }
 // Existing cycle pads were traced in building-local space in living.js.
 // Stagger the wheels and keep free gaps where a path meets a stand.
 for(const [x,z,a,count] of bikes){
    if(ctx.skipBike?.some(fn=>fn(x,z)))continue
    const c=cos(a),s=sin(a)
    const p=(t,f=0)=>[x+c*t-s*f,z+s*t+c*f]
    const rd=random(Math.round(193*x+4023*z))
    for(let j=0;j<count;j++){
       const [X,Z]=p((j+.5-count*.5)*.953+.208*(rd()-.5),(rd()-.5)*.341)
       if(intersects(X,Z,.53)||rd()<.171)continue
       park.push([X,Z,a+(rd()>.47?-1.37:1.773)+.368*(rd()-.5),.895+.153*rd(),.052,floor(rd()*6)])
    }
    register(p(-count*.48),p(count*.48),1.14)
 }
 bicycles(add,park,true)
 for(const {buffer} of tiles.values())buffer.emit((geo,type)=>add(geo,type,type==='ground'?397:102))
 const render=(sites,fn,kind,d)=>{
    if(!sites.length)return
    const b=new Collection(signs);fn(new Builder(b),kind)
    b.emit((geo,k)=>add(geo,k,d,null,null,sites))
 }
 sets.forEach((sites,j)=>render(sites,porch,j+7,154))
 letters.forEach((sites,j)=>render(sites,mail,j,64))
}

