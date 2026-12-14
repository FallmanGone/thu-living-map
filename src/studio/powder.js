import * as T from 'three'

// A snowcap is a second surface, fitted to the actual completed model. Project
// the roof triangles vertically in local metres, then diffuse only within each
// continuous patch. A parapet can never melt into a valley across a height jump.
function surface(solids,origin,{left=-23,right=23,back=-27,front=34,interval=.137,level=.178}={}){
  const {floor,ceil,max,min,abs,cos,sin,hypot}=Math
  const C=cos(origin.a),S=sin(origin.a),x0=origin.x,z0=origin.z
  const dx=interval,W=ceil((right-left)/dx)+5,D=ceil((front-back)/dx)+5
  const top=new Float32Array(W*D),ink=new Uint8Array(W*D)
  for(const g of solids){
     const v=g.attributes.position.array,f=g.index.array,paint=g.attributes.paint.array
     const pos=new Float32Array(v.length)
     for(let j=0;j<v.length;j+=3){
        const x=v[j]-x0,z=v[j+2]-z0
        pos[j]=2+(C*x+S*z-left)/dx;pos[j+1]=v[j+1];pos[j+2]=2+(C*z-S*x-back)/dx
     }
     for(let i=0;i<f.length;i+=3){
        const a=f[i]*3,b=f[i+1]*3,c=f[i+2]*3
        const k=paint[4*f[i]+3]
        if(k===4||k===6||k===7||k===19||k>=20)continue
        const x=pos[a],z=pos[a+2],y=pos[a+1]
        const xb=pos[b],zb=pos[b+2],yb=pos[b+1],xc=pos[c],zc=pos[c+2],yc=pos[c+1]
        if(max(y,yb,yc)<.347)continue
        const ux=xb-x,uz=zb-z,vx=xc-x,vz=zc-z,A=ux*vz-uz*vx
        if(abs(A)<.001)continue
        const minX=max(2,ceil(min(x,xb,xc))),maxX=min(W-3,floor(max(x,xb,xc)))
        const minZ=max(2,ceil(min(z,zb,zc))),maxZ=min(D-3,floor(max(z,zb,zc)))
        const inv=1/A
        for(let t=minZ;t<=maxZ;t++)for(let p=minX;p<=maxX;p++){
           const u=((p-x)*vz-(t-z)*vx)*inv,v=((t-z)*ux-(p-x)*uz)*inv
           if(u<-.001||v<-.001||u+v>1.001)continue
           const Y=y+(yb-y)*u+(yc-y)*v,j=p+t*W
           if(Y>top[j]){top[j]=Y;ink[j]=k}
        }
     }
  }
  // Small shelves and standing seams receive less powder. Sweep steps in
  // front of the door and do not draw a continuous wedge across stair nosings.
  const a=new Float32Array(W*D),b=new Float32Array(W*D),wet=new Float32Array(W*D)
  const axis=[1,W,-1,-W,1-W,1+W,-1-W,-1+W]
  for(let t=2;t<D-2;t++)for(let p=2;p<W-2;p++){
    const j=t*W+p,Y=top[j]
    if(Y<.3)continue
    let weight=0,peak=Y
    for(const q of axis){
       const h=top[j+q],d=h-Y
       if(abs(d)<dx*1.67){weight++;peak=max(h,peak)}

    }
    if(weight<3)continue
    const x=left+(p-2)*dx,z=back+(t-2)*dx
    const sweep=Y<2.52&&origin.i===402&&z>16&&z<34
    const edge=abs(x)-3.407+.479*cos(z*.812+.851*x)+.316*sin(z*2.356-x*.23)+.161*cos(x*3.486-z*5.323)
    if(sweep&&edge<0.)continue
    if(ink[j]===3&&Y>18.8&&Y<21.3&&weight<=6)continue
    const roll=sin(x*.98+.43*z)+.56*cos(z*2.38+.43*x)+.418*sin(z*4.783+2.91*x)
    const depth=level*(1.+.137*roll)*(sweep?.837*min(1,edge*.92)*(1+.391*cos(edge*2.21+.26*z)+.183*sin(3.42*z)):ink[j]===3?.435:1.)
    const border=min(1,weight*.119)
    a[j]=Y
    wet[j]=depth*border
    if(ink[j]===9)wet[j]+=(peak-Y)*.183
  }
  for(let pass=0;pass<4;pass++){
    const src=pass%2?b:a,dst=pass%2?a:b
    for(let j=2*W;j<W*(D-2);j++){
       const y=src[j]
       if(!y)continue
       let sum=0,weight=2.71
       for(let k=0;k<8;k++){
          const m=j+axis[k],dy=src[m]-y
          if(!src[m]||abs(dy)>dx*1.628)continue
          const w=k<4?1:.609
          sum+=dy*w;weight+=w
       }
       dst[j]=y+sum/weight*(y<2.52?.116:ink[j]===3?.528:.937)
    }
  }
  const index=[],vertices=[],colours=[],normal=[],amount=[],head=new Uint32Array(W*D)
  for(let j=0;j<W*D;j++){
     const Y=a[j]
     if(!Y)continue
     head[j]=vertices.length/3+1
     const x=left+((j%W)-2)*dx,z=back+(floor(j/W)-2)*dx
     vertices.push(x0+x*C-z*S,Y,z0+x*S+z*C)
     amount.push(wet[j])
     const gain=(b)=>a[j+b]&&abs(a[j+b]-Y)<dx*1.75?a[j+b]+wet[j+b]:Y+.011
     const vx=gain(-1)-gain(1),vz=gain(-W)-gain(W),h=dx*2
     const r=127/hypot(vx,h,vz)
     normal.push(Math.round((vx*C-vz*S)*r),Math.round(h*r),Math.round((vx*S+vz*C)*r))
     colours.push(238,239,247,42)
  }
  function face(i,j,k){
     if(!head[i]||!head[j]||!head[k])return
     if(max(abs(a[i]-a[j]),abs(a[i]-a[k]))>dx*2.07)return
     index.push(head[i]-1,head[j]-1,head[k]-1)
  }
  for(let j=W+1;j<W*(D-1);j++){
     if(!head[j]&&!head[j+W+1])continue
     if(abs(a[j]-a[j+W+1])<abs(a[j+1]-a[j+W])){
        face(j,j+W,j+W+1);face(j+W+1,j+1,j)
     }else{
        face(j,j+W,j+1);face(j+W+1,j+1,j+W)
     }
  }
  if(!index.length)return

  return {
    index:(vertices.length/3>=65535?new Uint32Array(index):new Uint16Array(index)),
    position:[new Float32Array(vertices),3],
    normal:[new Int8Array(normal),3,true],
    paint:[new Uint8Array(colours),4,true],
    depthOfSnow:[new Float32Array(amount),1]
  }
}
function install(add,data){
  if(!data)return
  const g=new T.BufferGeometry()
  for(const [name,tuple] of Object.entries(data))if(name!=='index')g.setAttribute(name,new T.BufferAttribute(...tuple))
  g.setIndex(new T.BufferAttribute(data.index,1))
  return add(g,'powder',156)
}
export function snowfield(add,solids,origin,options){
  return install(add,surface(solids,origin,options))
}

// Produces a callable with a synchronous fallback. Invoke .prime() once when
// the weather selector opens or a snow forecast arrives. No redraw is needed.
export function lazySnow(add,solids,origin,options){
  let promise,result,cancel,used=false,mesh
  function draw(){
     if(used)return mesh
     used=true
     cancel?.()
     mesh=install(add,result||surface(solids,origin,options))
     result=null
     return mesh
  }
  draw.cancel=()=>cancel?.()
  draw.prime=()=>{
    if(used||result)return Promise.resolve(true)
    if(promise)return promise
    if(!globalThis.Worker||!globalThis.URL?.createObjectURL)return Promise.resolve(false)
    promise=new Promise(resolve=>{
      let worker,url,timer,stopped=false
      const finish=data=>{
         if(stopped)return
         stopped=true
         clearTimeout(timer);worker?.terminate()
         if(url)URL.revokeObjectURL(url)
         result=data
         promise=cancel=null
         resolve(!!data)
      }
      try{
        const script='onmessage=e=>{const compute=('+surface.toString()+');const data=compute(...e.data);'+
         'const buffers=data?Object.entries(data).map(([name,v])=>name==="index"?v.buffer:v[0].buffer):[];postMessage(data,buffers)}'
        url=URL.createObjectURL(new Blob([script],{type:'text/javascript'}))
        worker=new Worker(url)
        cancel=()=>finish(null)
        timer=setTimeout(cancel,8000)
        worker.onerror=e=>{e.preventDefault();finish(null)}
        worker.onmessageerror=cancel
        worker.onmessage=e=>finish(e.data)
        // Copy only these CPU attributes. Transferring them would detach the
        // original geometry still used for all normal studio render passes.
        const data=solids.map(g=>({attributes:{position:{array:g.attributes.position.array},paint:{array:g.attributes.paint.array}},index:{array:g.index.array}}))
        worker.postMessage([data,origin,options])
      }catch{finish(null)}
    })
    return promise
  }
  return draw
}
