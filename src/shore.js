// The campus water gardens, in local metres. Photographic and layout
// references are in research/shore.md. The water polygons belong to land.js.
import geo from './data/geo.json'
import {carvePlant} from './orchard.js'
import {Builder,Collection,random,ringsArea} from './geometry.js'

const TAU=Math.PI*2,PI=Math.PI,signs=[-1,1]
const gray='#a29885',sand='#c5b89d',pale='#e5dcc6',white='#f6edd7',cream='#ddd1b7'
const min=Math.min,max=Math.max,abs=Math.abs,sin=Math.sin,cos=Math.cos
const choose=(rand,a)=>a[Math.floor(rand()*a.length)]
const mix=(a,b,t)=>a+(b-a)*t
const clamp=x=>min(1,max(0,x))
const dist=(p,q)=>Math.hypot(q[0]-p[0],q[1]-p[1])
function blockPoints(g,p,q,h,width,c,k='stone'){
  const dx=q[0]-p[0],dz=q[2]-p[2],L=Math.hypot(dx,dz)
  if(L<.005)return
  const X=dz*width/(2*L),Z=-dx*width/(2*L)
  const pt=(v,j,y)=>[v[0]+j*X,v[1]+y,v[2]+j*Z]
  const a=pt(p,1,0),b=pt(q,1,0),u=pt(p,-1,0),v=pt(q,-1,0)
  const A=pt(p,1,h),B=pt(q,1,h),U=pt(p,-1,h),V=pt(q,-1,h)
  g.quad(A,B,V,U,c,k)
  g.quad(a,A,B,b,c,k)
  g.quad(u,U,V,v,c,k)
}
function belt(g,x,y,z,l,m,d,h,w,c,k='stone'){
  blockPoints(g,[x,y,z],[l,m,d],h,w,c,k)
}
function finial(g,x,y,z,r,c){
  const n=7
  for(let i=0;i<n;i++){
    const p=(j,h,s)=>[x+r*s*cos(j*TAU/n),y+r*h,z+r*s*sin(j*TAU/n)]
    g.quad(p(i,-.64,.73),p(i+1,-.64,.73),p(i+1,.33,1),p(i,.33,1),c,'stone')
    g.tri(p(i,.33,1),p(i+1,.33,1),[x,y+1.112*r,z],c,'stone')
  }
}
function pillar(g,x,y,z,r=.268,high=1.19,fin=true){
  g.box(x,y,z,r*.995,high,r,pale,0,'stone')
  g.box(x,y+high-.106,z,r*1.258,.116,r*1.257,white,0,'stone')
  if(fin)g.detail(()=>{
    g.box(x,y,z,r*1.367,.208,r*1.252,cream,0,'stone')
    finial(g,x,y+high+.099,z,.467*r,white)
  })
}
// The white humpback bridge at the north entrance of the former island.
// The arch is hollow through its whole depth. A second profiled strip around
// the aperture and the top of the two spandrels pick up direct light.
function marbleBridge(g,len,w){
  const h=4.663,L=len/2,B=Math.max(1.646,w/2+.534),R=3.151,spring=.702
  const crown=x=>.197+h*Math.pow(max(0,1-(x/L)**2),2.361)
  const lip=x=>crown(x)-.162
  const cuts=[-L]
  for(let x=-L+.7;x< -R-.3;x+=.627)cuts.push(x)
  const n=24
  for(let j=0;j<=n;j++)cuts.push(-R*cos(PI*j/n))
  for(let x=R+.349;x<L-.318;x+=.624)cuts.push(x)
  cuts.push(L)
  for(let i=1;i<cuts.length;i++){
    const x=cuts[i-1],u=cuts[i],inside=x>=-R-.001&&u<=R+.001
    const low=q=>inside?spring+Math.sqrt(max(0,R*R-q*q)):-.21
    const y=low(x),v=low(u),a=lip(x),b=lip(u)
    for(const s of signs){
      const z=s*B
      g.quad([x,y,z],[u,v,z],[u,b,z],[x,a,z],'#c7ae94','stone')
      belt(g,x,a,z,u,b,z,.172,.204,pale)
      g.detail(()=>{
        // Course joints on the granite piers.
        const dz=z+s*.017
        for(let k=.33;k<min(a,b)-.08;k+=.523){
          if(k<max(y,v)+.223)continue
          g.quad([x,k,dz],[u,k,dz],[u,k+.023,dz],[x,k+.023,dz],'#998a78','stone')
        }
      })
    }
    if(inside)g.quad([x,y,-B],[u,v,-B],[u,v,B],[x,y,B],'#b49d87','stone')
    g.quad([x,a,-B],[u,b,-B],[u,b,B],[x,a,B],cream,'stone')
  }
  for(const s of signs){
    g.quad([s*R,-.219,-B],[s*R,-.219,B],[s*R,spring,B],[s*R,spring,-B],gray,'stone')
    for(let j=0;j<n;j++){
      const p=(i,r,z)=>[r*cos(i*PI/n),spring+r*sin(i*PI/n),z]
      const z=s*(B+.097)
      g.quad(p(j,R,z),p(j+1,R,z),p(j+1,R+.341,z),p(j,R+.341,z),j%2?pale:cream,'stone')
      g.quad(p(j,R,z),p(j+1,R,z),p(j+1,R,s*B),p(j,R,s*B),cream,'stone')
    }
    for(const q of signs)g.box(q*(R+.159),-.028,s*(B+.022),.331,spring+.044,.161,pale,0,'stone')
    g.box(0,spring+R-.068,s*(B+.099),.38,.527,.173,white,0,'stone')
  }
  const stairs=25
  for(const s of signs)for(let i=0;i<stairs;i++){
    const dx=L/stairs,xc=L-(i+.5)*dx,x=s*xc
    const y=crown(xc),yy=i===0?.143:crown(xc+dx)
    g.quad([x-dx*.501,y,-B],[x+dx*.501,y,-B],[x+dx*.501,y,B],[x-dx*.501,y,B],i%3?pale:cream,'stone')
    g.quad([s*(xc+dx*.5),yy,-B],[s*(xc+dx*.5),yy,B],[s*(xc+dx*.5),y,B],[s*(xc+dx*.5),y,-B],sand,'stone')
    g.detail(()=>belt(g,s*(xc+.449*dx),y,-B,s*(xc+.449*dx),y,B,.02,.066,white))
  }
  // Openwork between the carved posts; the central diamond sits in the cutout.
  for(const s of signs){
    const z=s*(B-.103)
    const m=12,step=len/m
    for(let i=0;i<=m;i++){
      const x=i*step-L,y=crown(x)
      pillar(g,x,y-.114,z,.281,1.443)
      if(i===m)break
      const q=x+step,mx=x+step*.5,u=crown(q),v=crown(mx)
      for(const [l,lY,r,rY]of [[x,y,mx,v],[mx,v,q,u]]){
        belt(g,l,lY-.064,z,r,rY-.064,z,.481,.238,cream)
        belt(g,l,lY+.895,z,r,rY+.895,z,.173,.229,white)
        belt(g,l,lY+.402,z,r,rY+.402,z,.149,.191,pale)
      }
      g.detail(()=>{
        const h=v+.718,t=.326
        for(const k of signs)g.quad([mx-t,h,z+k*.091],[mx,h+.258,z+k*.091],[mx+t,h,z+k*.091],[mx,h-.258,z+k*.091],pale,'stone')
        for(const j of signs){
          const X=mx+j*.589,Y=crown(X)
          belt(g,X,Y+.497,z,X-j*.243,Y+.868,z,.087,.132,pale)
        }
      })
    }
  }
}
// The crossings are keyed by centerlines; no world-space bridge is fabricated
// where only an isolated patch of paving or a footpath exists.
function levelBridge(g,r,w,style){
  const board=style==='timber',flatRoad=style==='road',paved=style==='slate'
  const edge=board?'#754731':paved?'#b8a99a':cream
  const c=board?'#9d6748':paved?'#918579':'#c2b198'
  const wide=flatRoad?w+.961:w+.377, deck=flatRoad?.258:board?.452:.51
  for(let j=1;j<r.length;j++){
    const p=r[j-1],q=r[j],dx=q[0]-p[0],dz=q[1]-p[1],len=dist(p,q)
    if(len<.1)continue
    g.frame((p[0]+q[0])/2,(p[1]+q[1])/2,Math.atan2(dz,dx),()=>{
      const l=len*.5,n=Math.max(2,Math.round(len/(flatRoad?2.72:2.069)))
      g.box(0,deck-.394,0,len+.173,.39,wide+.189,c,0,board?'wood':'stone')
      g.flat(0,deck+.012,0,len+.131,wide-.083,board?'#b1835d':flatRoad&&w>=6?'#9c9b96':'#c5b8a1',0,board?'plank':flatRoad?'asphalt':'paving')
      if(flatRoad&&w>=6)g.flat(0,deck+.035,0,len,.106,'#ede6d1',0,'paint')
      const m=max(1,Math.round(len/5.435))
      for(let t=1;t<m;t++)g.box(len*(t/m-.5),-.182,0,.452,deck+.127,wide-.343,'#9d8874',0,'stone')
      for(const s of signs){
        const z=s*wide*.5
        g.box(0,deck-.061,z,len+.119,.202,.253,edge,0,board?'wood':'stone')
        g.box(0,deck+.899,z,len+.119,.139,.141,edge,0,board?'wood':'stone')
        if(!board)g.box(0,deck+.074,z,len+.026,.489,.139,c,0,'stone')
        else g.box(0,deck+.488,z,len+.035,.071,.11,c,0,'wood')
        for(let k=0;k<=n;k++){
          const x=len*(k/n-.5)
          if(board)g.box(x,deck-.021,z,.17,1.211,.179,'#723e2a',0,'wood')
          else pillar(g,x,deck-.007,z,paved?.207:.249,1.134,false)
          g.detail(()=>{
            if(board)g.box(x,deck+1.13,z,.229,.152,.232,'#875e3c',0,'wood')
            if(k===n)return
            const count=board?4:6
            for(let a=1;a<count;a++){
              const u=x+a*len/(n*count),y=deck+(board?.123:.522)
              g.quad([u-.042,y,z],[u+.042,y,z],[u+.042,deck+.943,z],[u-.042,deck+.943,z],board?'#88563f':pale,board?'wood':'stone')
            }
          })
        }
      }
      for(const s of signs){
        if(s<0&&j!==1||s>0&&j!==r.length-1)continue
        const edgeY=flatRoad?.129:.096,ext=flatRoad?1.823:1.211,x=s*l,u=x+s*ext
        g.quad([x,deck+.022,-wide/2],[u,edgeY,-wide/2],[u,edgeY,wide/2],[x,deck+.022,wide/2],board?'#ab805e':flatRoad&&w>=6?'#9c9b96':'#c5b8a1',board?'plank':'paving')
        for(const v of signs)belt(g,x,deck-.252,v*wide*.5,u,-.062,v*wide*.5,.214,.227,c)
      }
    })
    if(j<r.length-1) {
      // Mitre the rails at the bends. Without the two returns the outer
      // balustrade would finish just short of the corner post.
      const a=Math.atan2(dz,dx),b=Math.atan2(r[j+1][1]-q[1],r[j+1][0]-q[0])
      for(const s of signs){
        const at=(t,h)=>[q[0]-s*sin(t)*wide*.5,h,q[1]+s*cos(t)*wide*.5]
        g.tri([q[0],deck+.027,q[1]],at(a,deck+.027),at(b,deck+.027),c,'wood')
        for(const y of [-.062,.488,.899])blockPoints(g,at(a,deck+y),at(b,deck+y),.14,.157,edge,'wood')
      }
    }
  }
}
export function specialBridge(g,r,w){
  const [x,z]=r[0]
  if(Math.abs(x+579.75)<.17&&Math.abs(z-29.59)<.17){
    const q=r[r.length-1]
    g.frame((x+q[0])*.5,(z+q[1])*.5,Math.atan2(q[1]-z,q[0]-x),()=>marbleBridge(g,dist(r[0],q),w))
    return true
  }
  if(x< -425&&x> -650&&z>119&&z<260){
    levelBridge(g,r,w,r.length>2||x> -455?'timber':'slate')
    return true
  }
  if(x> -733&&x<90&&z< -9&&z> -545){
    const straight=dist(r[0],r[r.length-1])
    if(straight>5)levelBridge(g,[r[0],r[r.length-1]],w,w>3.1?'road':'slate')
    return straight>5
  }
  if(x> -248&&x< -24&&z>211&&z<265){levelBridge(g,r,w,'slate');return true}
  return false
}
export function shore(add,signs){
  const batches=new Map()
  function tile(x,z){
    const key=Math.floor((x+720)/317)+','+Math.floor((z+121)/317)
    if(!batches.has(key))batches.set(key,new Builder(new Collection(signs)))
    return batches.get(key)
  }
  const bridges=geo.roads.filter(a=>a[3]&&a[0][0][0]<114)
  for(const q of geo.ground){
    if(q.kind!=='water')continue
    const rand=random(6153141+q.i*7949)
    if(q.i===127||q.i===258){
      quietBank(q,tile,rand,bridges)
      lotus(q,add,random(816747+q.i*935911),bridges)
    }else if([10,11,24,92,184,185,186,187,188].includes(q.i))riverBank(q,tile,rand,bridges)
  }
  cascade(tile(-364,-54),random(62274))
  terrace(tile(-269,-38),random(1687))
  for(const g of batches.values())g.buf.emit(add)
}


// Water-line geometry. Work in a shoreline frame with the long axis along +x
// and the water to +z. The hollow polygon in the middle of Jinchun Garden has
// the opposite direction, independent of how the source rings were wound.
function inRing(r,x,z){
  let inside=false,a=r[r.length-1]
  for(const b of r){
    if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])inside=!inside
    a=b
  }
  return inside
}
function nearLine(x,z,a,b){
  const u=b[0]-a[0],v=b[1]-a[1],dx=x-a[0],dz=z-a[1]
  const t=clamp((dx*u+dz*v)/(u*u+v*v||1))
  return Math.hypot(dx-u*t,dz-v*t)
}
function closeTo(r,x,z,m){
  let a=r[r.length-1]
  for(const b of r){
    if(x<max(a[0],b[0])+m&&x>min(a[0],b[0])-m&&z<max(a[1],b[1])+m&&z>min(a[1],b[1])-m&&nearLine(x,z,a,b)<m)return true
    a=b
  }
  return false
}
function crossingClearance(x,z,bridges){
  for(const [r,w] of bridges)for(let i=1;i<r.length;i++){
    if(nearLine(x,z,r[i-1],r[i])<=w*.5+1.18)return false
  }
  return true
}
function eachEdge(q,fn){
  q.rings.forEach((r,ri)=>{
    const cw=(ringsArea(r)>0)!==(ri>0)
    let a=r[r.length-1]
    for(const b of r){
      const l=dist(a,b)
      if(l>.166)fn(cw?a:b,cw?b:a,l,ri)
      a=b
    }
  })
}
const limestone=['#928573','#9b917d','#8d8170','#a19784','#857966','#776f60','#a99b84']
const wetStone=['#6f6c5e','#7b7666','#80786e','#6e7166','#7e7c71']
function rock(g,rand,x,z,w,d,h,y=-.18,c=choose(rand,limestone),n=5){
  // A chipped horizontal bed with its broad faces clipped to three different
  // levels. Using a low side and one high shoulder avoids rounded pebble chains.
  const a=.473+rand()*.543,slope=.21+rand()*.303,bias=rand()-.5
  let first,prior
  const useCarving=w*d>2.94&&h>.505
  if(useCarving){
    const id=Math.floor(5*Math.abs(Math.sin(x+g.x*21.684+g.z*14.71+bias*19.312)))%5
    carvePlant(g,'stone'+id,x,y,z,w*1.029,h*.966,d*1.05,bias*.331)
  }
  const top=[x+w*.144*bias,y+h,z+d*.119*bias]
  for(let i=0;i<=n;i++){
    const phase=a+TAU*i/n,k=.765+.342*rand(),X=cos(phase)*k*w*.5,Z=sin(phase)*k*d*.5
    const hi=[x+X*(.683+rand()*.274)+bias*.087*w,y+h*(.92-slope*(.5+.399*sin(phase))+.201*rand()),z+Z*(.677+rand()*.279)]
    const lo=[x+X,y,z+Z]
    const cur=i===n?first:[lo,hi]
    if(prior&&!useCarving){
      g.tri(prior[1],cur[1],top,c,'rock')
      g.quad(prior[0],cur[0],cur[1],prior[1],c,'rock')
    }else first=cur
    prior=cur
  }
}
function reeds(g,rand,x,z,r,h,n=9){
  const phase=TAU*rand(),green=['#84954c','#657d45','#a2a75c','#788d42','#7e8845']
  for(let i=0;i<n;i++){
    const a=phase+i*2.399,dx=cos(a),dz=sin(a),u=r*(.23+.687*rand())
    const X=x+dx*u,Z=z+dz*u,H=h*(.56+.54*rand()),v=.059+.081*rand(),col=choose(rand,green)
    g.tri([X-v*dz,.019,Z+v*dx],[X+v*dz,.019,Z-v*dx],[X+u*.72*dx,H,Z+.728*u*dz],col,'leaves')
    g.detail(()=>{
      const U=X+.347*u*cos(a),V=Z+.347*u*sin(a)
      const direction=i%2?.411:-.411
      const p=[U+v*.526*cos(a+direction),H*.697,V+v*.526*sin(a+direction)]
      const q=[U-v*.526*cos(a+direction),H*.697,V-v*.526*sin(a+direction)]
      g.quad([X+v*.442,0,Z],[X-v*.442,0,Z],q,p,col,'leaves')
      g.tri(q,p,[X+.591*u*dx,H*1.032,Z+.614*u*dz],col,'leaves')
      if(i%4===1){
        const f=[X,H*1.185,Z],t=[X+.043,H*1.421,Z-.098]
        g.tri([X-.026,.03,Z],[X+.026,.03,Z],t,'#9b9553','leaves')
        g.quad([X-.053,f[1],Z],[X+.053,f[1],Z],[t[0]+.033,t[1],t[2]],[t[0]-.033,t[1],t[2]],'#80593b','bark')
      }
    })
  }
}
function quietBank(q,tile,rand,bridges){
  const edge=q.i===127
  eachEdge(q,(p,t,len,ri)=>{
    const a=Math.atan2(t[1]-p[1],t[0]-p[0]),sx=cos(a),sz=sin(a)
    let walk=0
    while(walk<len){
      const L=min(len-walk,1.169+2.571*rand()),u=walk+L*.5
      walk+=L
      const x=p[0]+u*sx,z=p[1]+u*sz
      if(!crossingClearance(x,z,bridges))continue
      if(!edge&&ri&&x>-578&&x< -564&&z>153)continue
      if(edge&&x> -284&&x< -257&&z> -44)continue
      const g=tile(x,z)
      const field=sin(.129*x+.058*z)+.648*sin(.067*x-.162*z)
      const bush=field>.321
      g.frame(x,z,a,()=>{
        const W=L*(1.043+.513*rand()),D=.884+rand()*.871,H=.37+.388*rand()
        const c=choose(rand,limestone)
        if(field< -1.17&&rand()<.446)return
        rock(g,rand,0,-.151+rand()*.411,W,D,H,-.224,c)
        if(field>.813||edge&&x< -352){
          rock(g,rand,.441*L,-.524,1.641+rand()*1.532,1.231+rand()*.941,H+.419+.446*rand(),-.136)
        }
        if(bush&&rand()<.514)reeds(g,rand,rand()*.68,D*.431+.14,.479+.256*rand(),.872+rand()*.774,6)
        g.detail(()=>{
          if(rand()<.663)rock(g,rand,L*(rand()-.4),D*.352+.081,.489+.838*rand(),.657+rand()*.666,.222+.336*rand(),-.116,choose(rand,wetStone),4)
          if(rand()<.183)reeds(g,rand,.3*W,D*.224,.414,.978,5)
        })
      })
    }
  })
}
// Trees and construction are at the campus datum. A low quay suggests the
// retaining walls of Wanquan River without raising the street at every bridge.
function riverBank(q,tile,rand,bridges){
  const formal=[92,185,186,187,188].includes(q.i)
  eachEdge(q,(p,t,len)=>{
    const a=Math.atan2(t[1]-p[1],t[0]-p[0]),sx=cos(a),sz=sin(a)
    const nx=Math.ceil(len/(formal?3.283:4.701))
    const spans=[]
    for(let i=0;i<nx;i++){
      const u=(i+.5)*len/nx,x=p[0]+u*sx,z=p[1]+u*sz
      const near=abs(x)<784&&abs(z)<986
      if(!near||!crossingClearance(x,z,bridges))continue
      const last=spans.at(-1)
      if(last&&last.b===i)last.b++
      else spans.push({a:i,b:i+1})
    }
    // Join adjacent copings and retaining walls. Posts and metal spindles
    // remain individually resolved at close scale.
    for(const run of spans){
      const count=run.b-run.a,step=len/nx,span=step*count
      const u=.5*(run.a+run.b)*step,x=p[0]+u*sx,z=p[1]+u*sz
      const g=tile(x,z),h=formal?.312:.257
      g.frame(x,z,a,()=>{
        const X=span*.501
        const color=formal?'#8b8071':'#8e8777'
        g.quad([-X,h,-.31],[X,h,-.31],[X,h,.228],[-X,h,.228],formal?'#bfb29c':'#ada18c','stone')
        g.quad([-X,-.132,.336],[X,-.132,.336],[X,h,.228],[-X,h,.228],color,'brick')
        g.quad([-X,h,-.31],[X,h,-.31],[X,-.15,-.337],[-X,-.15,-.337],color,'stone')
        if(formal&&span>.278){
          // Broad base with overhanging cap and periodic square stone posts.
          g.quad([-X,h,.049],[X,h,.049],[X,h+.414,.049],[-X,h+.414,.049],'#caba9e','stone')
          belt(g,-X,h+.747,0,X,h+.747,0,.129,.209,'#dbcbb0')
          g.detail(()=>g.quad([-X,h+.381,-.11],[X,h+.381,-.11],[X,h+.381,.11],[-X,h+.381,.11],cream,'stone'))
        }
        for(let i=0;i<count;i++){
          const t=i*step-span*.5,v=t+step*.5,px=x+sx*v,pz=z+sz*v
          const wave=sin(px*.102+pz*.061)+.78*sin(pz*.267-px*.039)
          if(!formal){
            if(wave>1.247&&rand()<.46)reeds(g,rand,v,.472,.41,.712+.476*rand(),5)
            continue
          }
          if(step<.278)continue
          const r=.119
          g.quad([t-r,h,.115],[t+r,h,.115],[t+r,h+.987,.115],[t-r,h+.987,.115],pale,'stone')
          g.quad([t,h,-r],[t,h,r],[t,h+.987,r],[t,h+.987,-r],cream,'stone')
          g.flat(t,h+.994,0,.274,.261,white,0,'stone')
          g.detail(()=>{
            for(let m=1;m<=5;m++) {
              const k=t+step*m/6
              g.quad([k-.039,h+.397,0],[k+.039,h+.397,0],[k+.039,h+.757,0],[k-.039,h+.757,0],'#827762','metal')
            }
          })
          if(wave>.131&&z> -482){
            const n=min(5,max(1,Math.floor(step/.65)))
            for(let j=0;j<n;j++){
              const U=t+(j+.5)*step/n,W=step/(2*n)*1.234,H=h+.081+.476*rand(),Z=.334+rand()*.175
              const c=choose(rand,['#50723d','#48633a','#608247','#557640'])
              g.quad([U-W,H,.114],[U+W,H*.867,.114],[U+W*.85,.117,Z],[U-W*.783,.154,Z],c,'leaves')
              g.detail(()=>g.tri([U-W,.273,Z],[U+W,.317,Z],[U,.074,Z+.144],c,'leaves'))
            }
          }
        }
      })
    }
  })
}


// The small cascade west of Shuimu Tsinghua consists of broken, horizontal
// limestone shelves. The stream divides around stones and reaches the pond
// below the final two ledges instead of terminating as a painted vertical sheet.
function cascade(g,rand){
  g.frame(-364.13,-54.483,-1.719,()=>{
    for(let i=0;i<5;i++){
      const m=6-i,Y=i*.59,Z=2.024-i*1.238
      for(let j=0;j<m;j++){
        const x=(j-(m-1)*.5)*2.293
        const d=abs(x)<1.69?(i===0?.463:.307):0
        rock(g,rand,x,Z,3.717,3.896,Y+1.083-d,-.182,choose(rand,limestone),6)
        rock(g,rand,x,Z+.457,3.528,2.765,.518,Y+.295-d,choose(rand,wetStone),6)
      }
      for(const s of signs)rock(g,rand,s*(6.677-i*.361),Z+1.041,2.765,3.663,Y+1.217+rand(),-.136)
    }
    // Vary the width and offset along each channel. The upper rills collect
    // at a broad lip; below it, part of the sheet drops onto a second shelf.
    const flow=(stations,count=5)=>{
      const stripes=Array.from({length:count+1},(_,j)=>j/count+(j&&j<count?(rand()-.5)*.526/count:0))
      const colors=['#b3c9c2','#d3deda','#c3d7d1','#e1eae3','#ccdfdb','#b0c4c4']
      for(let k=1;k<stations.length;k++){
        const [x,y,z,w]=stations[k-1],[u,v,r,d]=stations[k],fall=y-v>.25
        const p=(f,t,e=0)=>{
          const a=(f-.5)*2
          return [mix(x,u,t)+a*mix(w,d,t),mix(y,v,fall?t*t:t)+.018*sin(a*7)+e,mix(z,r,t)+.053*sin(a*4)+e]
        }
        const n=fall?5:1
        for(let j=0;j<n;j++)for(let l=0;l<count;l++){
          const a=stripes[l],b=stripes[l+1],t=j/n,h=(j+1)/n
          const c=fall?colors[l%colors.length]:l%2?'#b3c9c1':'#abc4bd'
          g.quad(p(a,t),p(b,t),p(b,h),p(a,h),c,'water')
          if(fall)g.detail(()=>{
            const m=mix(a,b,.47),f=mix(a,b,.613)
            g.quad(p(m,t,.023),p(f,t,.023),p(f,h,.023),p(m,h,.023),'#eef5f0','water')
          })
        }
      }
    }
    flow([[-.392,3.317,-2.972,.743],[-.378,3.302,-2.174,.866],[.129,2.717,-1.176,.947],[.224,2.68,-.903,1.084],[.636,2.107,.111,1.196],[.304,2.039,1.208,1.42],[.033,1.871,2.124,1.946]])
    rock(g,rand,.042,1.249,5.927,2.13,1.994,-.173,'#726c60',7)
    rock(g,rand,.583,2.748,2.386,1.836,1.445,-.122,'#787668',7)
    rock(g,rand,.262,3.773,1.518,1.62,.822,-.15,'#7d7968',6)
    flow([[-1.367,1.894,2.103,.471],[-1.416,1.862,2.433,.479],[-1.497,.981,3.398,.426],[-1.136,.137,4.315,.624]],4)
    flow([[-.679,1.899,2.102,.321],[-.597,1.778,2.587,.283],[-.713,.114,4.124,.458]],3)
    flow([[.637,1.904,2.101,.889],[.764,1.377,2.922,.686],[.912,1.34,3.317,.718],[1.354,.104,4.34,.561]],5)
    flow([[1.762,1.871,2.104,.12],[1.852,.101,3.915,.194]],2)
    for(let j=0;j<19;j++){
      const x=(rand()-.5)*4.154
      if(abs(x)<.448)continue
      rock(g,rand,x,4.096+rand()*.584,.347+rand()*.631,.327+.272*rand(),.083+.071*rand(),.001,'#d7e4d5',5)
    }
    g.detail(()=>{
      for(const s of signs)for(let i=0;i<3;i++){
        const R=.678+i*.416
        const p=(j,r)=>[s*1.183+r*cos(j),.068+.003*i,4.01+.57*r*sin(j)]
        for(let j=0;j<12;j++){
          if(rand()<.29)continue
          const a=j*PI/12,b=a+PI/12,r=R+.063+.089*rand()
          g.quad(p(a,R),p(a,r),p(b,r),p(b,R),'#a9c3b9','water')
        }
      }
    })
    for(const s of signs)for(let i=0;i<5;i++){
      const z=-1.483+i*.993
      rock(g,rand,s*(7.153+rand()),z,2.536,1.599,1.123+rand(),-.144)
      reeds(g,rand,s*(6.671+rand()),z,.436,.962+rand()*.776,7)
    }
  })
}
// Lotus distribution. Position fields describe dense and open stretches. A
// broad sightline remains to the marble bridge and to the white stone steps.
const beds={
  127:[[-343,-52,23,12,.98],[-313,-57,21,9,.94],[-292,-62,16,7,.88],[-286,-43,11,6,.52],[-255,-63,17,9,.54],[-244,-52,12,6,.48],[-260,-41,10,5,.32]],
  258:[[-603,164,25,14,.91],[-576,164,25,9,1.44],[-545,165,32,11,1.05],[-501,165,28,11,.74],[-476,158,21,11,.92],[-618,120,12,41,.8],[-615,79,16,28,.51],[-595,60,11,16,.58],[-556,33,17,9,.46],[-518,31,16,11,.29],[-468,76,13,29,.34],[-451,118,8,24,.53],[-448,191,13,22,.31],[-627,207,14,22,.42]]
}
function density(i,x,z){
  let m=0
  for(const [p,q,w,d,maxD] of beds[i]){
    const u=(x-p)/w,v=(z-q)/d,t=u*u+v*v
    if(t<2.9)m+=maxD*max(0,1-.464*t)**1.21
  }
  if(!m)return 0
  const wave=sin(x*.474+z*.252)+.621*cos(z*.724-x*.316)+.788*sin(x*.193-z*.291)
  return clamp(m*(.851+wave*.333))
}
const leafShades=['#417954','#658748','#669545','#537f50','#548849','#428654','#6d9949','#4b7346','#86a250','#82a452']
function pad(g,rand,x,z,y,r,tilt,dir,idx){
  const n=idx===0?18:13
  const c=choose(rand,leafShades),a=dir+1.529,bias=rand()*TAU
  const p=(t,s=1,off=0)=>{
    const R=r*s*(1.+.056*cos(t*2.3+bias)+.02*sin(t*6))
    const X=cos(t)*R,Z=sin(t)*R*.96
    return [x+X*cos(a)-Z*sin(a),max(.069,y+r*s*(.145*s+cos(t)*tilt+.112*sin(3*t+bias)+.071*sin(5*t+bias)))+off,z+X*sin(a)+Z*cos(a)]
  }
  const start=[x,y,z],t0=.086
  let last=p(t0)
  for(let j=1;j<=n;j++){
    const t=t0+(TAU-2*t0)*j/n,q=p(t)
    g.tri(start,q,last,c,'lily')
    if(idx===0||idx===2&&j%2===0)g.detail(()=>{
      g.tri([x,y+.009,z],p(t,.92,.011),p(t-.041,.93,.011),'#95b960','lily')
    })
    last=q
  }
  if(y>.148){
    const end=[x-.126,.021,z+.169]
    g.tri(end,[x-.019,y,z],[x+.019,y,z],'#48662b','leaves')
    g.detail(()=>g.tri(end,[x,y,z+.022],[x,y,z-.022],'#637c39','leaves'))
  }
}
function blossom(g,rand,x,z,y,r,opening){
  const c1=choose(rand,['#f6889b','#f998ae','#f4a1ab','#f6cabc','#e57888']),c2='#ffd9cf'
  g.quad([x-.11,.021,z+.12],[x-.045,.021,z+.12],[x+.027,y,z],[x-.02,y,z],'#577135','leaves')
  const petal=(n,t,size,up,phase,inner)=>{
    const a=phase+t*TAU/n
    const p=(u,d,h)=>[x+d*r*cos(u+a),y+h*r,z+d*r*sin(u+a)]
    const m=opening*size,apex=p(0,m,up),l=p(-.371,m*.615,.416*up),rt=p(.371,m*.615,.416*up),foot=p(0,.126,.024)
    g.quad(foot,l,apex,rt,inner?c2:c1,'flora')
    if(!inner)g.detail(()=>g.tri(p(0,m*.21,.127),p(-.194,m*.53,.43*up),p(.072,m*.87,.97*up),c2,'flora'))
  }
  for(let j=0;j<6;j++)petal(6,j,1.026,1.079,1.07,false)
  g.detail(()=>{
    for(let t=0;t<5;t++)petal(5,t,.664,1.313,.77,true)
    for(let i=0;i<5;i++){
      const p=k=>[x+r*.392*cos(k*TAU/5),y+r*.836,z+r*.392*sin(k*TAU/5)]
      g.tri([x,y+r*.973,z],p(i),p(i+1),'#edb142','flora')
    }
  })
}
function leafPatch(g,rand,index){
  const n=3+(index%3)
  for(let i=0;i<n;i++){
    const a=i*TAU/n+.193*rand()
    const r=.309+rand()*.311,offset=.37+.35*rand()
    const y=i===0?.463+rand()*.369:i%2?.129+rand()*.111:.231+.213*rand()
    pad(g,rand,cos(a)*offset,sin(a)*offset,y,r,.117+.359*rand(),a,i)
  }
  if(index%3===1)blossom(g,rand,.132,.028,.871+.266*rand(),.26+rand()*.062,index===4?.611:1.157)
  g.detail(()=>{
    for(let i=0;i<2;i++){
      const a=i*3.084+index
      pad(g,rand,cos(a)*1.025,sin(a)*1.025,.116+rand()*.087,.217+.134*rand(),.121,a,i+3)
    }
    if(index===5)blossom(g,rand,.113,.118,.976,.246,.403)
  })
}
function lotus(q,add,rand,bridges){
  const r=q.rings[0],holes=q.rings.slice(1),x=r.map(p=>p[0]),z=r.map(p=>p[1]),xmin=min(...x),xmax=max(...x),zmin=min(...z),zmax=max(...z)
  const groups=Array.from({length:6},()=>[]),spacing=1.762
  for(let p=xmin;p<xmax;p+=spacing)for(let m=zmin;m<zmax;m+=spacing){
    const X=p+rand()*spacing,Z=m+rand()*spacing
    if(rand()>density(q.i,X,Z)||!inRing(r,X,Z)||holes.some(h=>inRing(h,X,Z)))continue
    if(!crossingClearance(X,Z,bridges)||q.rings.some(a=>closeTo(a,X,Z,1.272)))continue
    const s=.721+rand()*.566,i=Math.floor(rand()*groups.length),a=rand()*TAU
    if(q.i===127&&X< -356.7&&Math.hypot(X+362.61,(Z+55.05)*.744)<6.335)continue
    groups[i].push([X,Z,a,s,.008])
  }
  groups.forEach((sites,i)=>{
    if(!sites.length)return
    const col=new Collection(),g=new Builder(col,undefined,'lotus')
    leafPatch(g,random(745579+i*752157),i)
    col.emit((geom,type,fine)=>add(geom,type,fine?192:false,undefined,undefined,sites))
  })
}


// A flush landing joins the footpath (620) to the stone steps of the rear hall.
// The path alignment and pond perimeter are fixed source geometry.
function terrace(g,rand){
  g.frame(-269.163,-35.787,PI-.036,()=>{
    const left=-11.479,right=11.476
    g.box(0,-.149,-.071,22.921,.351,7.692,'#aaa08c',0,'stone')
    g.box(0,.198,-.041,23.064,.042,7.663,'#bdb19d',0,'paving')
    g.box(0,.166,3.926,23.165,.147,.411,'#d2c7b2',0,'stone')
    g.box(0,.091,4.221,6.235,.121,.367,'#baa88b',0,'stone')
    for(const s of signs){
      const x=7.478*s
      belt(g,x-3.975,.276,3.732,x+3.975,.276,3.732,.143,.317,cream)
      for(let j=0;j<5;j++){
        const u=s*(11.983+.643*j)
        rock(g,rand,u,2.944+.341*sin(j),2.299,2.172,.619+rand()*.774)
        if(j%2)reeds(g,rand,u+.372,3.77,.529,1.187,7)
      }
    }
    g.detail(()=>{
      for(let i=0;i<14;i++){
        const x=mix(left,right,(i+.5)/14)
        g.flat(x,.259,-.087,.043,7.532,'#a89b87',0,'stone')
      }
      for(const z of [-2.891,-1.337,1.332,2.824])g.flat(0,.263,z,22.898,.047,'#ab9f8b',0,'stone')
    })
  })
}

