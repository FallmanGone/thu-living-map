import * as T from 'three'
import {screen,reflection} from './radiance.js'
import {mix,smooth} from '../environment.js'

// Reflection rays on every horizontal plane share a single orthographic
// direction. Intersect the same captured frustum at the height of each pool.
// Unlike a screen-space smear, this sees windows outside the main viewport.
export function lookingGlass(painter){
 const {u,renderer,scene}=painter
 const target=new T.WebGLRenderTarget(2,2,{
     count:2,depthBuffer:true,magFilter:T.NearestFilter,minFilter:T.NearestFilter})
 target.depthTexture=new T.DepthTexture(2,2,T.UnsignedIntType)
 const photo=new T.WebGLRenderTarget(2,2,{
     depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter})
 const camera=new T.OrthographicCamera(-1,1,1,-1,.1,3800.1)
 const focus=new T.Vector3(),eye=new T.Vector3(),up=new T.Vector3()
 const span=new T.Vector2(),res=new T.Vector2()
 const shade=new T.ShaderMaterial({vertexShader:screen,fragmentShader:reflection,glslVersion:T.GLSL3,
   depthTest:false,depthWrite:false,
   uniforms:{...u,shell:{value:target.textures[0]},normals:{value:target.textures[1]},
       sight:{value:target.depthTexture},focus:{value:focus},eye:{value:eye},upV:{value:up},
       viewSpan:{value:span},res:{value:res}}})
 const none=u.mirror.value
 // Reject dry views before issuing the second geometry pass. For a map
 // this is normally most frames. Use the projected triangle bounds so a
 // close view from inside a long, narrow canal still intersects the test.
 // Intersect the projected water surface with the screen, triangle by
 // triangle. It is common to see only the last metre of a canal at the
 // edge of the image, sometimes through a whole block of trees.
 const one=new Float64Array(16),two=new Float64Array(16)
 function cut(src,dst,count,axis,s,lim){
    if(!count)return 0
    let ib=count-2,prior=src[ib+axis]*s-lim,n=0
    for(let i=0;i<count;i+=2){
       const d=src[i+axis]*s-lim
       if((d>0)!==(prior>0)){
          const t=prior/(prior-d)
          dst[n++]=src[ib]+t*(src[i]-src[ib])
          dst[n++]=src[ib+1]+t*(src[i+1]-src[ib+1])
       }
       if(d<=0){dst[n++]=src[i];dst[n++]=src[i+1]}
       ib=i;prior=d
    }
    return n
 }
 let samples
 function waterFrame(){
    if(!samples){
       samples=[]
       for(const {mesh,type} of painter.parts){
          if(type!=='water')continue
          const g=mesh.geometry,index=g.index.array,p=g.attributes.position.array
          for(let j=0;j<index.length;j+=3){
             const a=3*index[j],b=3*index[j+1],c=3*index[j+2]
             samples.push([p[a],p[a+1],p[a+2],p[b],p[b+1],p[b+2],p[c],p[c+1],p[c+2]])
          }
       }
    }
    const {x,y,z}=u.focus.value,r=u.rightV.value,d=u.upV.value
    const ex=u.viewSpan.value.x*.501,ey=u.viewSpan.value.y*.501
    const px=r.x*x+r.z*z,py=d.x*x+d.y*y+d.z*z
    let minx=1e4,miny=1e4,maxx=-1e4,maxy=-1e4
    for(const v of samples){
       let code=15,n=0
       for(let j=0;j<9&&code;j+=3){
          const xx=v[j]*r.x+v[j+2]*r.z-px,yy=v[j]*d.x+v[j+1]*d.y+v[j+2]*d.z-py
          code&=(xx<-ex?1:xx>ex?2:0)|(yy<-ey?4:yy>ey?8:0)
          one[n++]=xx;one[n++]=yy
       }
       if(code)continue
       n=cut(one,two,n,0,1,ex);n=cut(two,one,n,0,-1,ex)
       n=cut(one,two,n,1,1,ey);n=cut(two,one,n,1,-1,ey)
       for(let j=0;j<n;j+=2){
          const a=one[j],b=-one[j+1]+2*v[1]*d.y
          minx=Math.min(a,minx);miny=Math.min(b,miny)
          maxx=Math.max(a,maxx);maxy=Math.max(b,maxy)
       }
    }
    if(maxx<=minx||maxy<=miny)return null
    return [(maxx+minx)*.5,(maxy+miny)*.5,maxx-minx,maxy-miny]
 }
 let prev
 function disable(){
   u.mirror.value=none;u.mirrorInfo.value.set(0,0,0,0)
 }
 function capture(v,e,w,h,motion){
   const coarse=motion&&!painter.fine
   if(v.scale>812||coarse&&v.scale>154){disable();return}
   const paving=smooth(.007,.286,e.wet)
   const pool=paving===1?null:waterFrame()
   if(!pool&&!paving){disable();return}
   // A close pond uses one stable projection even when the first wet
   // paving appears. For wider views grow the crop with the wet surface.
   const full=pool?1-(1-paving)*smooth(42,145,v.scale):1
   const frame=full===1?[0,0,u.viewSpan.value.x,v.scale]:[
     pool[0]*(1-full),pool[1]*(1-full),
     mix(pool[2],u.viewSpan.value.x,full),mix(pool[3],v.scale,full)]
   const aspect=u.viewSpan.value.x/u.viewSpan.value.y
   // With no turn, reuse the overdraw around the pool until it moves out
   // of bounds. The matrix is tied to the old capture, never to the screen.
   const wintry=coarse?smooth(.127,.44,e.snow)*(1-paving):0
   const turn=coarse?mix(Math.min(.045,v.scale*.000631),.068,wintry):.003
   const same=prev&&Math.abs(v.angle-prev.angle)<turn&&Math.abs(v.tilt-prev.tilt)<turn*.91&&
     Math.abs(e.minute-prev.e.minute)<.24&&Math.abs(e.sun.alt-prev.e.sun.alt)<.08&&
     Math.abs(e.wet-prev.e.wet)+Math.abs(e.rain-prev.e.rain)+Math.abs(e.clouds-prev.e.clouds)+
     Math.abs(e.snow-prev.e.snow)+Math.abs(e.fall-prev.e.fall)+Math.abs(e.leaves-prev.e.leaves)+
     Math.abs(e.autumn-prev.e.autumn)+Math.abs(e.winter-prev.e.winter)+Math.abs(e.lights-prev.e.lights)<.024&&
     Math.abs(v.y-prev.y)<1.21&&prev.width===painter.width
   const [x,y,fw,fh]=frame
   const dx=same?v.x-prev.x:0,dz=same?v.z-prev.z:0
   const tx=same?x-prev.tx+dx*u.rightV.value.x+dz*u.rightV.value.z:0
   const ty=same?y-prev.ty-(dx*u.upV.value.x+dz*u.upV.value.z+(v.y-prev.y)*u.upV.value.y):0
   if(motion&&same&&prev.scale>=.926*v.scale&&prev.scale<1.411*v.scale&&
     fw+2*Math.abs(tx)<.946*prev.wide&&fh+2*Math.abs(ty)<.946*prev.side){
      u.mirror.value=photo.texture;u.mirrorInfo.value.set(1,res.x,res.y,prev.side)
      return
   }
   const margin=(motion?mix(.419,.239,wintry):.112)*v.scale+mix(1.7,5.84,full)
   const side=fh+margin,wide=fw+margin*aspect
   const r=(!motion?(painter.fine?.421:.477):coarse?.278:.413)
   // Quantise allocation in pixels while the clip rectangle drifts.
   const nx=Math.max(64,Math.min(1760,Math.ceil(w*r*wide/(v.scale*aspect+margin*aspect)/32)*32))
   const ny=Math.max(48,Math.min(1024,Math.ceil(h*r*side/(v.scale+margin)/32)*32))
   photo.setSize(nx,ny);target.setSize(nx,ny)
   res.set(nx,ny);span.set(wide,side)
   eye.copy(u.eye.value);eye.y*=-1
   focus.copy(u.focus.value);focus.y*=-1
   up.copy(u.upV.value).multiplyScalar(-1);up.y*=-1
   focus.addScaledVector(u.rightV.value,x).addScaledVector(up,y)
   camera.left=-wide*.5;camera.right=wide*.5
   camera.bottom=-side*.5;camera.top=side*.5
   camera.position.copy(focus).addScaledVector(eye,1900.1)
   camera.lookAt(focus);camera.updateProjectionMatrix();camera.updateMatrixWorld()
   u.mirrorVP.value.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
   u.mirrorInfo.value.set(-1,nx,ny,side)
   const actual=u.eye.value
   u.eye.value=eye
   painter.visibleTo(camera)
   for(const p of painter.active){
      const m=p.mesh
      if(!m.visible)continue
      if(p.type==='spray'||p.type==='water'||p.type==='ground'||p.type==='cobble'||p.type==='litter'||p.type==='sprout'||p.type==='powder'||p.type==='sign'||p.type==='moss'||p.detail==='near'||p.detail==='fine'||m.userData.branchlets)m.visible=false
      if(wintry&&p.detail>1&&p.detail<90*wintry)m.visible=false
      if(coarse&&p.type==='bough'&&!m.geometry.userData.evergreen&&e.leaves>.89)m.visible=false
   }
   renderer.setClearColor(0,1);renderer.setRenderTarget(target)
   painter.drawVisible(camera)
   u.eye.value=actual
   painter.fx.blit(photo,shade)
   u.mirror.value=photo.texture;u.mirrorInfo.value.set(1,nx,ny,side)
   prev={...v,side,wide,tx:x,ty:y,e,width:painter.width}
 }
 return {capture,photo,target,shade,reset(){prev=null;disable()}}
}

