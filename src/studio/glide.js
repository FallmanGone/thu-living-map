// Orthographic rays remain parallel and depth order is invariant when
// dragging an unrotated map. Keep a small reserve outside the visible crop.
// Never reproject during a turn, a change of weather, or a focus pull.
function sameSky(a,b){
 if(a===b)return true
 if(Math.abs(a.sun.alt-b.sun.alt)>.002||Math.abs(a.minute-b.minute)>.002)return false
 for(const key of ['leaves','autumn','winter','bloom','rain','wet','snow','fog','clouds','aerosol']){
    if(Math.abs(a[key]-b[key])>.00015)return false
 }
 return true
}

export function movingCrop(engine,v,env,seconds,ratio,allowed){
 const prior=engine.boundsCrop
 const locked=engine.lastHeading===v.angle&&engine.lastSpan>0&&Math.abs(v.scale/engine.lastSpan-1)<.018
 engine.lastHeading=v.angle
 engine.lastSpan=v.scale
 engine.boundsCrop=null
 if(!locked||!allowed||engine.fine||v.scale<281||engine.reserve===false)return 1
 const {width,height,dpr,u}=engine
 const ar=width/height
 const t=performance.now()
 if(prior&&prior.ratio===ratio&&prior.width===width&&prior.height===height&&prior.dpr===dpr&&
    t-prior.t<128&&seconds>=prior.seconds&&seconds-prior.seconds<.147&&
    prior.view.angle===v.angle&&prior.view.tilt===v.tilt&&sameSky(prior.env,env)){
    const old=prior.view,dx=v.x-old.x,dz=v.z-old.z,dy=v.y-old.y
    const extent=old.scale*prior.guard
    const x=.5+(dx*u.rightV.value.x+dz*u.rightV.value.z)/(extent*ar)
    const y=.5+(dx*u.upV.value.x+dy*u.upV.value.y+dz*u.upV.value.z)/extent
    const fraction=v.scale/extent
    // A 1.5-pixel inset ensures bilinear fetches never sample a border.
    const spare=.5*(1-fraction)-1.5/(dpr*height*ratio)
    if((dx||dy||dz||v.scale!==old.scale)&&Math.abs(v.scale/old.scale-1.)<.028&&
        Math.max(Math.abs(x-.5),Math.abs(y-.5))<spare){
       engine.boundsCrop=prior
       engine.fx.reframe(x,y,fraction)
       return 0
    }
 }
 const guard=1.088
 engine.boundsCrop={view:{...v},env,t,seconds,ratio,width,height,dpr,guard}
 return guard
}

