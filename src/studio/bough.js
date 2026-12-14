import * as T from 'three'
import {random} from '../geometry.js'
import {skeleton,treeSites} from './grove.js'
const V=(...c)=>new T.Vector3(...c)
const zJitter=i=>(i*61%37)/37
const tau=Math.PI*2,up=V(0,1,0)
const sat=x=>Math.min(1,Math.max(.0,x))
// Author a family of connected silhouettes. A whole stem with opposite leaves is
// one mark in the image. Red stores leaf age and green stores a soft tip gradient.
export function stencil(){
 const canvas=document.createElement('canvas')
 const n=256
 canvas.width=4*n;canvas.height=8*n
 const ctx=canvas.getContext('2d')
 const rand=random(593425)
 for(let i=0;i<32;i++){
   ctx.save()
   ctx.translate((i%4+.5)*n,(Math.floor(i/4)+.5)*n)
   ctx.scale(n/2,n/2)
   ctx.beginPath();ctx.rect(-.953,-.953,1.906,1.906);ctx.clip()
   const arm=i>=12?3:i<4?1:2
   const width=i===15?.074:i<4?.081:i%2?.101:.078
   function leaf(x,y,a,len,w,l){
      const bend=.258*len*(rand()-.5)
      const green=57+143*sat(.27-y*.81+rand()*.14)
      const r=Math.floor(165+90*l)
      ctx.save()
      ctx.translate(x,y);ctx.rotate(a)
      ctx.beginPath()
      ctx.moveTo(-.022,0)
      ctx.bezierCurveTo(len*.254,-w*.87+bend,len*.69,-w*1.16,len,.013+bend)
      ctx.bezierCurveTo(len*.781,w*.945+bend,len*.42,w*1.29,.0,.0)
      ctx.fillStyle='rgb('+r+','+Math.round(green)+',210)'
      ctx.fill()
      ctx.restore()
   }
   function strand(x,y,X,Y,count,f){
     const dx=X-x,dy=Y-y,angle=Math.atan2(dy,dx)
     ctx.strokeStyle='#be70a9';ctx.lineWidth=.026*f
     ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+dx*.66,y+dy*.488,X,Y);ctx.stroke()
     const delta=.263+rand()*.129
     for(let j=0;j<count;j++){
       let q=j/count
       for(let s of [1,-1]){
         const t=q+(s===1?.043:.108)
         const m=x+dx*(t+.27*t*(1.-t)),h=y+dy*t
         const a=angle+s*(.569+.648*rand()-.265*t)
         const len=Math.min(delta*(1.137-t*.321)*(.89+rand()*.311)*f,.966-Math.abs(h)*.42)
         leaf(m,h,a,len,width*(.862+rand()*.23)*f,rand())
       }
     }
     leaf(X-dx*.133,Y-dy*.133,angle+.361*(rand()-.5),.31*f,width*.938*f,.924)
   }
   if(i>=16 && i<24){
      // A cedar bough is a fan of sprays with a blunt collar, hanging lateral
      // needles and a thin tip. Adjacent fans share a ridge of brighter green.
      const splay=i%4, gravity=.131+(i%3)*.087
      const turn=rand()*.5-.25
      const spine=t=>[turn*t*t+.039*Math.sin(5*t),.858-1.54*t]
      function spray(x,y,a,len,width,colour){
        ctx.save()
        ctx.translate(x,y);ctx.rotate(a)
        const tip=b=>[b*len,gravity*len*b*b*(.67+turn)]
        const [ex,ey]=tip(1)
        ctx.strokeStyle='#ca6593';ctx.lineCap='round';ctx.lineWidth=.047
        ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(ex*.57,ey*.16,ex,ey);ctx.stroke()
        for(let j=0;j<8;j++){
          const t=(j+.191*rand())/8
          const [sx,sy]=tip(t)
          for(const side of [1,-1]){
            const size=(1.-t*.49)*width*(.727+.362*rand())
            const slant=side*(.482+.411*rand())+gravity*t
            leaf(sx,sy,slant,.236*size,.052*size,colour*.747+rand()*.23)
          }
        }
        leaf(ex*.87,ey*.77,gravity,.135,.027,colour)
        ctx.restore()
      }
      for(let j=0;j<7;j++){
        const b=(j+rand()*.271)/7
        for(const side of [1,-1]){
          const [x,y]=spine(b+rand()*.104)
          const angle=-Math.PI/2+side*(.888+.276*rand()-.55*b)
          const len=(.391+.453*(1.-b))*(.733+.272*rand())*(splay===3?.807:.943)
          spray(x,y,angle,len,(1.-b*.24)*(splay===1?1.21:1),rand()*.619+.375*b)
        }
      }
      spray(.0,.752,-1.569+.57*turn,1.469,1.,.76)
      ctx.restore()
      continue
   }
   if(i>=24 && i<28){
      // Hanging willow, with fewer and narrower leaves toward the end.
      for(let j=0;j<3;j++){
        let x=(j-1)*.177,y=.892-rand()*.125,dx=x*(1.5+rand()),dy=-1.72+rand()*.43
        const rot=Math.atan2(dy,dx)
        ctx.lineWidth=.026
        ctx.lineCap='round'
        ctx.strokeStyle='#b69783'
        ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+dx*.211,y+dy*.609,x+dx,y+dy);ctx.stroke()
        for(let k=0;k<12;k++){
           const t=(k+.109*rand())/12
           const len=.261+.168*rand()-.094*t
           const u=t*(.607+.393*t)
           leaf(x+dx*u,y+dy*t,rot+(k%2?1:-1)*(.35+.306*rand()),len,len*(.109+.029*rand()),rand())
        }
      }
      ctx.restore()
      continue
   }
   if(i>=28){
     // Ginkgo leaves. Their split fan reads as a small scallop at a distance.
     const tilt=rand()*.401-.201
     ctx.strokeStyle='#b77697';ctx.lineWidth=.039;ctx.lineCap='round'
     ctx.beginPath();ctx.moveTo(-.081,.83);ctx.lineTo(tilt,-.73);ctx.stroke()
     for(let j=0;j<6;j++){
        for(const side of [-1,1]){
           let t=(j+rand()*.571)/6
           const x=tilt*t-.081*(1.-t),y=.59-t*1.21
           ctx.save()
           ctx.translate(x,y)
           ctx.rotate(-Math.PI/2+side*(.672+rand()*.931-.4*t))
           const l=.428+.174*rand()-.157*t
           ctx.scale(l,l)
           ctx.fillStyle='rgb('+Math.round(154+101*rand())+','+Math.round(99+126*t)+',170)'
           ctx.beginPath();ctx.moveTo(0,.018);ctx.lineTo(.33,.049)
           ctx.bezierCurveTo(.642,.26,.77,.457,.921,.384)
           ctx.quadraticCurveTo(1.12,.276,1.054,.042)
           ctx.lineTo(.88,.004);ctx.lineTo(1.073,-.026)
           ctx.quadraticCurveTo(1.13,-.24,.897,-.394)
           ctx.quadraticCurveTo(.681,-.309,.38,-.049)
           ctx.lineTo(0,-.018);ctx.closePath();ctx.fill()
           ctx.restore()
        }
     }
     ctx.restore()
     continue
   }
   strand(-.131+rand()*.231,.768,.313*(rand()-.5),-.681,4+Math.round(rand()*2),i<4?1.17:.962)
   if(arm>1){
      strand(.02,.438,.412+rand()*.15,-.268-rand()*.241,3+Math.round(rand()*2),.983)
      strand(-.034,.418,-.471-rand()*.123,-.162-rand()*.284,3+Math.round(rand()*2),1.011)
   }
   if(arm>2){
      strand(-.05,.686,-.523,.37,3,.734)
      strand(.03,.679,.51,.251,3,.777)
   }
   ctx.restore()
 }
 const t=new T.CanvasTexture(canvas)
 t.flipY=false;t.anisotropy=2
 return t
}
export function tuft(tree,level){
 const {r,h,shoots,kind,low,high}=tree
 const dense=level===0,rd=random(tree.seed*1889627+7)
 const leaf=tree.ink
 const a=[],n=[],p=[],s=[],idx=[],dir=[],stamp=[],grade=[],host=[]
 let support=-1
 const byte=q=>Math.round(sat(q)*255)
 const norm3=u=>n.push(Math.round(127*u.x),Math.round(127*u.y),Math.round(127*u.z))
 function mark(center,norm,growth,len,span,form,z,hue,reach,hs,amount,importance=1){
   const i=a.length/3
   host.push(support)
   const exposure=sat(hs*.501+hue*.243+norm.y*.097+reach*.164)
   const tone=low.map((v,i)=>Math.round((v+(high[i]-v)*exposure)*amount))
   for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      a.push(center.x,center.y,center.z)
      norm3(norm)
      dir.push(growth.x,growth.y,growth.z)
      stamp.push(x*span,y*len,(form%4+.5+x*.482)*.25,(Math.floor(form/4)+.5-y*.482)*.25)
      s.push(byte(reach),byte(hs),byte(z),byte(hue))
      p.push(...tone,leaf)
      grade.push(byte(importance))
   }
   idx.push(i,i+1,i+2,i,i+2,i+3)
 }
 const broad=kind==='plane'||kind==='scholar'
 const weeping=kind==='willow',fir=kind==='cedar', juniper=kind==='cypress',ginkgo=kind==='ginkgo'
 const patches=dense?broad?1536:864:broad?311:256
 const weight=shoots.reduce((w,l)=>w+l.area,0)
 const radius=Math.sqrt(weight/patches)*2.71
 for(const l of shoots){
    support++
    if(fir){
       const a=l.rays
       if(!a){
          for(let j=0;j<16;j++){
             const t=j*2.39996
             const d=V(Math.cos(t),1.95*rd()+.28,Math.sin(t)).normalize()
             const b=l.center.clone().addScaledVector(d,.37).addScaledVector(up,(j/16-.5)*.686)
             mark(b,d,d,.519,.236,17+j%6,rd(),.62,.809,.988,1.06)
          }
          continue
       }
       const {path,len,size,forward,cross,drop,bloom,dy}=a
       const spread=.723+rd()*.362
       const total=Math.ceil((dense?5.96:2.29)*(len+1.163))
       for(let j=0;j<total;j++){
          const t=(j+.812*rd())/total
          const side=(j%2?1:-1)*(.512+.694*rd())
          const head=path(t)
          const wing=side*spread*(1.523-.739*t)
          const dist=(.196+.534*size)*(1.233-.381*t)*(.89+.31*rd())
          const droop=.205+.397*t+Math.max(drop*2.09,0.)-dy*.143
          const leader=forward.clone().addScaledVector(cross,wing).addScaledVector(up,-droop+.32*rd()).normalize()
          const n=forward.clone().addScaledVector(cross,wing*.54).addScaledVector(up,1.22+.21*rd()-t*.81).normalize()
          const hue=sat(.581*bloom+.497*rd())
          const value=sat(.258+.412*t+.153*dy+.122*rd())
          for(let m=0;m<(dense?2:1);m++){
             const facing=n.clone().addScaledVector(up,m?-.773:.265).addScaledVector(cross,.227*(rd()-.5)).normalize()
             const dir=leader.clone().addScaledVector(up,m?-.374:.082).addScaledVector(cross,m?side*.28:0.).normalize()
             const at=head.clone().addScaledVector(leader,dist*(m?.994:.336)).addScaledVector(up,(.211+.23*rd()-.272*m)*dist)
             const width=dist*(dense?.728:1.172)*(m?.652:1.)
             mark(at,facing,dir,dist*(m?.839:1.056),width,16+Math.floor(rd()*8),rd(),hue,value+.041*(1-m*2),dy,1.,(.572*t+.286*hue+.168*m+.13*(rd()-.5)))
          }
       }
       continue
    }
    const count=Math.ceil(patches*l.area/weight)
    const neighbors=shoots.filter(v=>v!==l&&v.center.distanceTo(l.center)<v.maxR+l.maxR+.6)
    const drift=rd()*.93-.48, turn=rd()*.731-.39
    for(let j=0;j<count;j++){
       const v=(j+rd())*2/count-1.,t=2.39996323*j+l.phase+.421*rd()
       const q=Math.sqrt(1.-v*v), u=q*Math.cos(t), w=q*Math.sin(t)
       const d=l.x.clone().multiplyScalar(u).addScaledVector(l.y,v).addScaledVector(l.z,w)
       const shell=rd()
       const outward=.547+.414*Math.pow(shell,.91)+.068*Math.cos(t*3+v*5.)
       const center=l.center.clone().addScaledVector(d,outward)
       const local=l.x.clone().multiplyScalar(u*l.xx).addScaledVector(l.y,v*l.yy).addScaledVector(l.z,w*l.zz).normalize()
       let overlap=0
       for(const other of neighbors){
           const diff=center.clone().sub(other.center)
           const rho=(diff.dot(other.x)*other.xx)**2+(diff.dot(other.y)*other.yy)**2+(diff.dot(other.z)*other.zz)**2
           overlap=Math.max(overlap,1-rho)
       }
       if(overlap>.54&&rd()<.823)continue
       const hs=sat((center.y/h-tree.floor)/(1-tree.floor))
       const big=V(center.x/r,(center.y/h-.664)*3.31,center.z/r).normalize()
       const norm=big.clone().multiplyScalar(.708).addScaledVector(local,.316).normalize()
       const growth=big.clone().multiplyScalar(.52).addScaledVector(local,.475)
       growth.addScaledVector(up,.522+drift).add(V(rd()-.5,.38*(rd()-.5),rd()-.5).multiplyScalar(.531))
       growth.applyAxisAngle(up,turn)
       if(weeping)growth.y-=1.67
       if(juniper)growth.y+=.739
       growth.normalize()
       const hue=sat(l.dye*.78+rd()*.27-.035)
       const density=sat(.268+.241*shell+.176*hs+.062*local.y+.116*l.dye+.109*rd()-.232*overlap)
       const outer=.753+.281*rd(), rad=radius*(.713+.498*rd())*(1.-.272*shell)
       let form=Math.floor(4*rd())+(shell<.67?12:rd()>.5?4:8)
       if(shell>.803&&zJitter(j)>.225)form=form%4
       if(weeping)form=24+(form%4)
       if(juniper)form=20+(form%4)
       if(ginkgo&&shell>.487)form=28+(form%4)
       mark(center,norm,growth,rad*(weeping?1.21:1),rad*outer*(juniper?.721:1),form,.014+rd()*.982,hue,density,hs,.967+.047*rd(),sat(shell*.737+.234*density+.129*zJitter(j)-.331*overlap))
    }
 }
 support=-1
 if(weeping)for(const {point,a,dye,leave,bend} of tree.streamers||[]){
   const pathLen=point(1).distanceTo(point(0))
   const levels=Math.max(2,Math.ceil(pathLen*(dense?.941:.479)))
   for(let j=0;j<levels;j++){
      const t=(j+.491)/levels
      const c=point(t)
      const shoot=point(t+.107).sub(point(t-.092)).normalize()
      const n=V(Math.cos(a),.479-.862*t+.11*Math.sin(bend+t*7.),Math.sin(a)).normalize()
      const len=pathLen/levels
      const span=(.698-.331*t)*(dense?.891:1.33)
      mark(c,n,shoot,len*1.164,span,24+Math.floor(4*rd()),leave+t*.097,dye,.809+.073*rd()-.069*t,.698-.374*t,1.016)
   }
 }
 const g=new T.BufferGeometry()
 // The highest and outermost sprays are drawn first. The core and these
 // first ranks alone preserve the silhouette while the user is dragging.
 const order=Array.from({length:grade.length/4},(_,i)=>i).sort((a,b)=>grade[4*b]-grade[4*a])
 const ids=order.flatMap(i=>idx.slice(i*6,i*6+6))
 g.setIndex(ids)
 g.userData.limb=new Int16Array(host)
 g.userData.budget=6*order.filter(i=>grade[i*4]>=255*(fir?.344:weeping?.268:.446)).length
 g.userData.evergreen=leaf===29
 g.setAttribute('position',new T.Float32BufferAttribute(a,3))
 g.setAttribute('paint',new T.Uint8BufferAttribute(p,4,true))
 g.setAttribute('normal',new T.Int8BufferAttribute(n,3,true))
 g.setAttribute('shoot',new T.Float32BufferAttribute(dir,3))
 g.setAttribute('stamp',new T.Float32BufferAttribute(stamp,4))
 g.setAttribute('importance',new T.Uint8BufferAttribute(grade,1,true))
 g.setAttribute('touch',new T.Uint8BufferAttribute(s,4,true))
 g.computeBoundingSphere()
 g.boundingSphere.radius+=radius*1.52
 return g
}
// Opaque, re-lit volume for the fast path. Each lobe follows its own limb.
// It stays inside the leaf envelope, so only the leafy silhouette is exposed.
function pith(tree){
  const pos=[],normal=[],paint=[],touch=[],ix=[]
  const {shoots,kind,r,h,low,high}=tree, evergreen=tree.ink===29, conifer=kind==='cedar'
  const unit=q=>Math.round(sat(q)*255), zig=random(tree.seed*73)
  for(const l of shoots){
     const first=pos.length/3
     const sides=conifer?6:8, bands=4
     for(let j=0;j<=bands;j++){
        for(let i=0;i<sides;i++){
           const t=(i+.33*(j%2))*tau/sides+l.phase
           const f=Math.PI*(j/bands-.5), a=Math.cos(f)*Math.cos(t),b=Math.sin(f),c=Math.cos(f)*Math.sin(t)
           const width=(conifer?.427:.441)+(j===0||j===bands?0:.156*zig())
           const p=l.center.clone().addScaledVector(l.x,width*a).addScaledVector(l.y,(conifer?.955:.983)*width*b).addScaledVector(l.z,width*c)
           if(conifer)p.y-=.168+a*a*.178
           pos.push(...p.toArray())
           const nl=l.x.clone().multiplyScalar(a*l.xx).addScaledVector(l.y,b*l.yy).addScaledVector(l.z,c*l.zz).normalize()
           const nw=V(p.x/r,(p.y/h-.661)*3.26,p.z/r).normalize()
           const n=conifer?V(p.x/r,.183+nl.y*.498,p.z/r).normalize():nw.lerp(nl,.149).normalize()
           normal.push(Math.round(n.x*127),Math.round(n.y*127),Math.round(n.z*127))
           const hs=sat((p.y/h-tree.floor)/(1-tree.floor)),rise=sat(.586*hs+.219*l.dye+.165*n.y)
           paint.push(...low.map((v,i)=>Math.round(v+(high[i]-v)*rise)),tree.ink)
           touch.push(unit(.328+.167*hs+.064*b+.045*zig()),unit(hs),1,unit(l.dye))
           if(j>0){
              const k=first+j*sides+i,w=first+j*sides+(i+1)%sides
              if(j>1)ix.push(k-sides,k,w-sides)
              if(j<bands)ix.push(k,w,w-sides)
           }
        }
     }
  }
  const g=new T.BufferGeometry()
  g.setIndex(ix);g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('normal',new T.Int8BufferAttribute(normal,3,true))
  g.setAttribute('paint',new T.Uint8BufferAttribute(paint,4,true))
  g.setAttribute('touch',new T.Uint8BufferAttribute(touch,4,true))
  g.computeBoundingSphere()
  g.userData.evergreen=evergreen
  return g
}
function relief(leafTexture){
  const n=512,sprigs=leafTexture.image
  const c=document.createElement('canvas')
  c.width=c.height=n
  const b=c.getContext('2d'),tile=document.createElement('canvas')
  tile.width=tile.height=128
  const buf=tile.getContext('2d')
  const rd=random(756521)
  b.fillStyle='#677667';b.fillRect(0,0,n,n)
  for(let j=0;j<252;j++){
     const x=n*rd(),y=n*rd(),idx=4+(12*rd()|0),rot=(rd()-.5)*2.6
     const s=76+75*rd(),color=52+159*rd()|0
     buf.globalCompositeOperation='copy'
     buf.drawImage(sprigs,(idx%4)*256,(idx>>2)*256,256,256,0,0,128,128)
     buf.globalCompositeOperation='source-in';buf.fillStyle='rgb('+color+',0,0)';buf.fillRect(0,0,128,128)
     for(let a=-n;a<=n;a+=n)for(let k=-n;k<=n;k+=n){
       if(x+a < -s||x+a>n+s||y+k < -s||y+k>n+s)continue
       b.save();b.translate(x+a,y+k);b.rotate(rot)
       b.drawImage(tile,-s/2,-s/2,s,s);b.restore()
     }
  }
  const t=new T.CanvasTexture(c)
  t.wrapS=t.wrapT=T.RepeatWrapping
  return t
}
export function boughs(add,signs,u,plants=treeSites(),headings){
 u.sprigs.value=stencil()
 if(u.glaze)u.glaze.value=relief(u.sprigs.value)
 const by=new Map(),templates=new Map(),forest=[]
 for(const {x,z,h,a,kind,variant,y=0} of plants){
    const id=kind+variant
    if(!by.has(id))by.set(id,{kind,variant,bias:headings?.[id]??a,sites:[]})
    // Each species has its own prevailing bearing. For example the big
    // plane by the portico keeps its study orientation at every zoom.
    const cluster=by.get(id),bias=cluster.bias
    const angle=bias+Math.round((a-bias)*2/Math.PI)*Math.PI/2
    cluster.sites.push([x,z,angle,h,y])
    forest.push({x,z,a:angle,h,y,kind,variant,bias})
 }
 for(const {kind,variant,sites} of by.values()){
   const tree=skeleton(kind,true,variant)
   const leaves=tuft(tree,0),stub=skeleton(kind,false,variant)
   templates.set(kind+variant,{tree,leaves,stub})
   const centers=sites.map(([x,z,a,h,y])=>[x,z,a,h/tree.h,y])
   function piece(geometry,layer){
     const obj=add(geometry,layer,109,null,null,centers)
     obj.userData.nearTree=true
     return obj
   }
   const top=piece(tree.wood,'solid')
   top.userData.woodLod=0
   const bottom=piece(stub.wood,'solid')
   bottom.userData.woodLod=1
   piece(pith(tree),'pith')
   if(tree.detail)piece(tree.detail,'solid').userData.branchlets=true
   piece(leaves,'bough')
 }
 return {forest,templates}
}
