import {random} from '../geometry.js'
import campus from '../data/geo.json'
import buildings from '../data/buildings.json'
import {eachBank} from './brook.js'
import {inPond} from './lotusLeaves.js'
import {tau,H,col as F,sides,pick,mix,lerp,raise,tone,glaze,sat,xy} from './lotusCraft.js'
import {up,polar,add,unit,cross,Draw,stem,brush} from './lotusBotany.js'
const {sin,cos,abs,round,min,max,floor,sqrt,PI,hypot,pow}=Math
const pond=campus.ground[258],main=buildings[608]
const sv=(r,n)=>floor(r()*n)
const paths=[]
for(const [road,w,tag,bridge] of campus.roads){
   for(let i=1;i<road.length;i++){
     const [x,z]=road[i-1],[X,Z]=road[i]
     if(max(x,X)< -649||min(x,X)> -342||min(z,Z)>323||max(z,Z)<6)continue
     const a=X-x,b=Z-z
     paths.push({x,z,a,b,L2:a*a+b*b||.0001,margin:.5*w+(bridge?.419:.033)})
   }
}
export function canGrow(x,z,r){
  for(const t of paths){
    const u=x-t.x,v=z-t.z
    const f=sat((u*t.a+v*t.b)/t.L2)
    if((u-f*t.a)**2+(v-f*t.b)**2<(r+t.margin)**2)return false
  }
  return true
}
// Leave the short eastern branch open under the surveyed footbridge.
const cut=(x,z)=>x> -451.2&&x< -442.1&&abs(.283*(x+447.37)+.959*(z-241.82))<2.036
const edge=(x,z)=>.086+.097*sin(1.383*x+.384*z)+.069*cos(.267*x-1.769*z)+.037*sin(2.53*x+3.37*z)
const rim=(x,z)=>.187+.064*sin(.682*x-.19*z)+.041*cos(.391*x+.843*z)+.056*sin(2.249*x+1.037*z)
function strip(g,t,L){
   const rows=max(1,round(L/.713)),rnd=random(819437+t.ri*463+t.i*189)
   let prev
   for(let j=0;j<=rows;j++){
      const f=L*j/rows,p=t.point(f,0,0),x=p[0],z=p[2]
      if(cut(x,z)){prev=null;continue}
      const d=edge(x,z),h=rim(x,z)*(canGrow(x,z,.33)?1:.276)
      const w=canGrow(x,z,.895)?.869+.292*cos(.74*x+z):.348
      const dark=.887+.179*rnd()
      const q=(y,u,r,c,k,a=1)=>g.v(t.point(f,y,u),[-t.s*r,a,t.c*r],tone(c,dark),k)
      const bank=[q(-.027,-w,-.274,0x7c914a,28),q(h*.792,-w*.42,-.277,0x81944b,28),
        q(h,d-.087,.105,0x839541,28),q(h*.744,d+.032,.49,0x798045,28),
        q(h*.744,d+.032,.49,0x798045,8),q(.012,d+.12,1,0x66583e,8,.193)]
      // Do not interpolate the grassy bank's material id 28 into stone 8.
      // A pixel halfway between them can decode as the emissive id 19.
      if(prev)for(let m=1;m<bank.length;m++)if(m!==4)g.quad(prev[m-1],bank[m-1],bank[m],prev[m])
      prev=bank
   }
}
function grow(t,garden){
   const {point,L,i,ri,angle}=t
   const rd=random(46739+371*i+19438*ri)
   const add=(group,f,d,y,h,k,a)=>{
      const [x,,z]=point(f,0,d)
      if(cut(x,z))return
      // Low herbs still emerge on both sides of the white seats.
      if(x> -479&&x< -454&&z>139&&z<164){
         const u=-.59*(x+457.01)+.807*(z-149.04),v=-.807*(x+457.01)-.59*(z-149.04)
         const a=-.962*(x+467.07)+.272*(z-142.69),b=-.272*(x+467.07)-.962*(z-142.69)
         if((u>2.31&&u<14.71&&v<.481&&v> -2.57)||(a>.416&&a<11.118&&b>.031&&b<1.497))
            h=min(h,group==='shrub'?.294:group==='stone'?.487:.556)
      }
      if(d<0&&!canGrow(x,z,h*.273))return
      if(x>-593.634&&x< -586.16&&z>134.48&&z<150.383)return
      if(x> -575.86&&x< -559.98&&z>148.936&&z<157.78)return
      garden[group](rd,x,z,y,h,k,a)
   }
   const scale=rd()*.25+.83
   for(let f=.081+rd()*.49;f<L;){
      const [x,,z]=point(f,0,.74)
      const [X,,Z]=point(f,0,0)
      const hue=sin(.441*x-.198*z)+.746*cos(.203*x+.689*z)+.518*sin(.834*z+.727*x)+.216*cos(1.381*z-.98*x)
      const h=sat(.367+.491*hue)
      const tone=sat(.47+.422*sin(.379*x+.727*z)+.296*sin(.972*z-1.243*x))
      const stand=sat(.326+.426*cos(.711*x+.214*z)+.338*sin(.429*x-.417*z)+.247*h)
      const near=ri===1&&x> -601&&x< -562&&z>118&&z<167||
           x>-591&&x< -560&&z>14&&z<67
      const k=.6+scale*(.503*stand+.141*rd())+.086*h
      const D=edge(X,Z),Y=rim(X,Z)
      const size=(.771+.563*rd())*k
      if(inPond(x,z,.078)&&canGrow(X,Z,.295)){
         if(rd()<.466+.596*h+.25*near){
            add('stone',f,D+rd()*.157,.016,size,undefined,angle+.52*rd()-.266)
            const count=1+sv(rd,3)
            for(let j=0;j<count;j++)if(rd()<(near?.827:.45)+.223*h)
              add('stone',f+.461*(rd()-.5)*size,D+.2+size*rd()*.519,.005,size*(.197+.36*rd()),undefined,angle+rd()*1.37-.689)
         }
         if(rd()<.074+.803*tone*tone+.213*near){
            const n=1+sv(rd,2+3*tone)
            const s=.561+.518*tone
            for(let j=0;j<n;j++){
               const d=.141+rd()*(rd()>.581?1.091:.658)
               const k=rd()>.79?2:tone>.72?1:0
               add('herb',f+.837*(rd()-.5),D+d,-.032,(.479+.481*rd())*s,k)
            }
         }
         // Larger stones and taller purple flowers gather in sheltered
         // clusters. Leave breaks where a bridge or a stair meets the land.
         const grass=1+sv(rd,near?5:3)
         for(let j=0;j<grass;j++){
            const d=rd()*.568
            const e=d<.276?Y*.554:Y*.383
            add('herb',f+(rd()-.5)*.906,-.174-d,e,.581+.653*rd(),rd()<.748?3:4+sv(rd,4))
         }
         if(rd()<.536*stand+.146*near){
            const gap=1.04+rd()*.24
            const tall=.596+.836*stand*rd()
            add('shrub',f,-gap,.017,tall)
            if(rd()<.633)add('shrub',f-.556,-gap-rd()*.69,.001,tall*.673)
            if(rd()<.477)add('stone',f+.393,-.815,.088,tall*.768)
            for(let j=0;j<2;j++)add('herb',f+(rd()-.5)*.995,-gap+.241*rd(),.039,1.211*rd()+.219,4+sv(rd,4))
         }
         if(rd()<.584){
            const n=rd()<.316?2:1
            for(let j=0;j<n;j++)add('leaf',f+rd()-.5,1.06+rd()**2*2.89,.053,.672+rd()*.722)
         }
      }
      f+=.483+.427*k+.191*rd()-.183*near
   }
}
function plantedCourt(garden){
   const rnd=random(73534)
   const scatter=(group,x,z,y,h=1,k,a)=>{
      const [X,Z]=xy(main,x,z)
      garden[group](rnd,X,Z,y,h,k,a)
   }
   for(const [x,z,w,d,y]of [[-3.116,-8.229,4.776,4.05,1.737],[12.081,-8.983,.851,3.358,1.522],[12.081,7.431,.873,3.325,1.522]]){
      const n=round(max(w,d)*4)
      for(let i=0;i<n;i++){
        const a=i/(n-1)-.5
        const X=x+(w>d?a:rnd()-.5)*w,Z=z+(w>d?rnd()-.5:a)*d
        const h=.485+.429*rnd()
        scatter('shrub',X,Z,y,h,1+sv(rnd,5))
        scatter('herb',X+.073,Z-.081,y+.13,h*1.23,4+sv(rnd,4))
      }
      if(w>d)for(const s of sides)for(let j=0;j<9;j++){
         const u=x+s*w*.5,v=z+.46*(j-4)
         scatter('herb',u,v,y,.724+.663*rnd(),4+sv(rnd,4))
         if(j%2===0)scatter('shrub',u,v,y,.561+.271*rnd(),1)
      }
      for(const s of sides)for(let j=0;j<6;j++)scatter('leaf',x+s*(w*.5+.593),z+d*(rnd()-.5),1.087,.666+.673*rnd())
   }
   // The narrow lawns at the ends of the apron. Scatter the peonies and
   // the understorey in drifting groups, drawing the eye to the open stair.
   for(const [x,z,w,d,n,high]of [
      [-13.997,10.551,4.173,3.427,31,1.016],[-10.685,10.741,2.146,2.946,12,.757],
      [-8.427,11.354,1.19,1.784,11,.772],[-14.391,-10.337,4.709,4.073,37,1.167],
      [-11.759,-12.333,1.769,1.667,17,1.413],[-6.273,-12.554,1.429,1.476,16,1.137],[-3.213,-12.736,5.674,1.693,24,.926],
      [6.92,-12.523,1.896,1.547,16,.797],[13.863,-7.567,1.678,7.321,29,1.213],[17.847,8.23,1.892,6.321,26,1.279]
   ]){
      for(let i=0;i<n;i++){
        const X=x+(rnd()-.5)*w,Z=z+(rnd()-.5)*d,t=.546+.754*rnd()
        if(i<n*.331)scatter('shrub',X,Z,.017,(.606+.642*rnd())*high)
        if(i%4===0)scatter('stone',X-.114,Z,.017,.417+.479*rnd())
        scatter('herb',X-.19,Z-.131,.018,t,rnd()<.629?3:4+sv(rnd,4))
        if(i%3===0)scatter('herb',X-.426,Z+.266,.035,t*high,4+sv(rnd,4))
      }
   }
   for(let i=0;i<5;i++){
      const s=i<2?-1:1
      const q=i%2?-1:1
      const c=4+sv(rnd,4)
      for(let j=0;j<11;j++)scatter('herb',-12.199+s*(1.214+.273*rnd()),q<0?-8.571-.47*rnd():8.944+.447*rnd(),.076,.571+.966*rnd(),c)
   }
   // Lower the tufts until some of their blades disappear behind the
   // lip of each ledge. Let reeds follow water and lilies use its gaps.
   for(const [x,z,w,d,n,s]of [
       [-17.164,-8.647,.879,.964,8,0],[-16.834,9.087,.939,1.291,12,1],
       [-15.861,10.434,1.463,1.473,19,0],[-6.951,13.217,2.379,1.142,19,1],
       [-4.841,13.487,2.371,.711,12,2],[-1.822,13.123,1.947,.504,8,1]
   ]){
      const c=4+sv(rnd,4)
      for(let i=0;i<n;i++){
          const u=x+(rnd()-.5)*w,v=z+(rnd()-.5)*d
          const h=.537+.529*rnd()
          const k=sv(rnd,3)
          scatter('herb',u,v,.053,h,i%4?s:k)
          if(i%3===0){
             scatter('stone',u+.03,v-.04,.009,h*.427)
             scatter('herb',u+.147,v+.049,.109,1.13*h,c)
          }
      }
   }
   for(let i=0;i<9;i++){
      const u=-7.114+.783*i
      scatter('shrub',u,-11.387,.027,.842+.14*rnd(),1)
      scatter('herb',u-.29,-11.281,.016,.759+.46*rnd(),3)
   }
   // Broken arcs of leaves bank up on the leeward side of the planter,
   // beside the long gallery and where feet miss the corners of the stairs.
   const drifts=[
      [-2.819,-5.312,4.729,.45,.023,11,1.086],[-.351,-4.673,2.361,.573,.847,7,1.086],
      [1.46,-3.373,4.773,1.429,.562,6,1.085],[4.692,-2.22,3.676,.991,.188,5,1.089],
      [8.224,-1.94,3.241,.814,.37,4,1.088],[-6.881,.846,5.546,.762,1.571,12,1.088],
      [-5.463,3.829,2.121,.739,.673,5,1.091],[.823,8.633,5.816,.846,-.028,7,1.092],
      [7.948,7.156,3.384,.726,-.118,5,1.091],[9.724,6.396,2.761,1.113,-.316,6,1.09],
      [-14.071,7.159,2.771,.876,.027,6,.607],[-15.457,5.927,3.813,.699,1.211,4,.607]
   ]
   for(const [x,z,w,d,a,n,y]of drifts)for(let i=0;i<n;i++){
      const t=(i+.637*rnd())/n-.5,u=t*w,v=d*(.393*sin(t*5.228)+.793*(rnd()-.5))
      const size=.663+.951*rnd()-.719*abs(t)
      scatter('leaf',x+u*cos(a)-v*sin(a),z+u*sin(a)+v*cos(a),y,size,i%5?0:1)
   }
   // Individual curled leaves gather at the sheltered sides of the steps.
   for(let i=0;i<16;i++){
      scatter('leaf',-12.087-rnd()*3.982,i%2===0?-7.03+1.118*rnd():7.521-1.026*rnd(),.617,1.046*rnd()+.372)
      scatter('leaf',-15.564+rnd()*1.612,-6.71+rnd()*13.1,.617,.386+rnd()*.712)
      scatter('leaf',-6.827+rnd()*12.879,-8.479+rnd()*15.891,1.094,.628+rnd()*.789)
      scatter('leaf',-6.936+rnd()*1.114,-6.112+rnd()*10.587,1.093,.82*rnd()+.479)
   }
}
// The global flower survey also includes the island and the approach
// paths. A small grid restricts distance checks to the adjacent bank.
export function bankMask(ctx,water,margin){
   if(!ctx.skipGrass)return
   const grid=new Map(),scale=1/9
   const pad=margin+2
   let left=Infinity,right=-Infinity,front=Infinity,back=-Infinity
   const key=(i,j)=>i+j*7919
   for(const ring of water.rings){
      let [X,Z]=ring.at(-1)
      for(const [x,z]of ring){
         const u=X-x,v=Z-z,S=1/(u*u+v*v||.01)
         const slot={x,z,u,v,S}
         left=min(left,x-pad);right=max(right,x+pad)
         front=min(front,z-pad);back=max(back,z+pad)
         for(let i=floor((min(x,X)-pad)*scale);i<=floor((max(x,X)+pad)*scale);i++)
         for(let j=floor((min(z,Z)-pad)*scale);j<=floor((max(z,Z)+pad)*scale);j++){
            const id=key(i,j)
            if(!grid.has(id))grid.set(id,[])
            grid.get(id).push(slot)
         }
         X=x;Z=z
      }
   }
   ctx.skipGrass.push((x,z,r=0)=>{
      if(x<left||x>right||z<front||z>back)return false
      const edges=grid.get(key(floor(x*scale),floor(z*scale)))
      if(!edges)return false
      const length=(margin+r)**2
      for(const e of edges){
         const u=x-e.x,v=z-e.z,t=sat((u*e.u+v*e.v)*e.S)
         if((u-t*e.u)**2+(v-t*e.v)**2<length)return true
      }
      return false
   })
}
export function banks(ctx,garden){
   bankMask(ctx,pond,1.982)
   ctx.skipGrass?.push((x,z,r=0)=>x> -596.4-r&&x< -557.3+r&&z>124.89-r&&z<159.73+r)
   // Split upper ribbons by quadrant so a close view of one cove does
   // not submit the entire island's shore to every shadow pass.
   const pieces=Array.from({length:4},()=>new Draw())
   eachBank(pond,t=>{
      const m=(t.x< -534?0:1)+(t.z<127?0:2)
      strip(pieces[m],t,t.L)
      grow(t,garden)
   })
   pieces.forEach((g,i)=>g.emit(ctx,null,{type:'solid',id:'bank'+i,detail:462}))
   plantedCourt(garden)
}
