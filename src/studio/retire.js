import {variants} from './filigree.js'

// The public edition builds the next view on the same WebGL context while the
// old view is still live. Inventory only at retirement, never in the draw loop.
// Three owns the shared shader program cache, VAOs, renderer and context.
const live=new WeakMap()
export function registerPainter(p){
  if(!live.has(p.renderer))live.set(p.renderer,new Set())
  live.get(p.renderer).add(p)
}
function inventory(p){
  const held=new Set()
  function uniforms(block){
    if(block)for(const item of Object.values(block)){
      if(item?.value?.isTexture)add(item.value)
    }
  }
  function add(x){
    if(!x||held.has(x))return
    if(Array.isArray(x)||x instanceof Set||x instanceof Map){
      for(const child of x.values())add(child)
    }else if(x.isObject3D){
      if(x.isInstancedMesh)held.add(x)
      add(x.geometry)
      add(x.material)
      add(x.children)
    }else if(x.isBufferGeometry){
      held.add(x)
      const cache=variants(x)
      if(cache)for(const item of cache)add(item?.geo)
    }else if(x.isMaterial){
      held.add(x)
      uniforms(x.uniforms)
    }else if(x.isRenderTarget||(x.isTexture&&!x.isRenderTargetTexture&&!x.isDepthTexture)){
      // Render-target colour and depth attachments are freed by their target.
      held.add(x)
    }
  }
  add([p.resources,p.shapes,p.shadow,p.horizon,p.roomImage,p.glass.target,
    p.glass.photo,p.glass.shade,p.scene,p.library,p.areaPrograms,p.travel,p.canopy?.resources?.()])
  uniforms(p.u)
  for(const part of p.parts){
    add(part.mesh);add(part.original);add(part.brush);add(part.block)
  }
  return held
}
const storage=a=>a?.isInterleavedBufferAttribute?a.data:a
function releaseGeometry(g,shared){
  // Separate LOD geometries may share attributes. During the synchronous
  // 'dispose' event let Three see only the buffers exclusive to this scene.
  const {index,attributes}=g
  const skip=key=>shared.has(storage(attributes[key]))
  const keys=Object.keys(attributes)
  if(keys.some(skip))g.attributes=Object.fromEntries(keys.filter(k=>!skip(k)).map(k=>[k,attributes[k]]))
  if(index&&shared.has(storage(index)))g.index=null
  try{g.dispose()}finally{g.index=index;g.attributes=attributes}
}
export function retirePainter(p){
  if(p.disposed)return
  p.disposed=true
  // Three polls material.currentProgram from a timer in compileAsync.
  // Let that poll finish before removing the material's program record.
  if(p.atlasCompile){
    const finish=()=>release(p)
    p.atlasCompile.then(finish,finish)
  }else release(p)
}
function release(p){
  const peers=live.get(p.renderer)
  peers.delete(p)
  const pending=inventory(p),shared=new Set()
  for(const other of peers)for(const resource of inventory(other)){
    pending.delete(resource)
    if(resource.isBufferGeometry){
      if(resource.index)shared.add(storage(resource.index))
      for(const a of Object.values(resource.attributes))shared.add(storage(a))
    }
  }
  if(pending.has(p.renderer.getRenderTarget()))p.renderer.setRenderTarget(null)
  for(const item of pending){
    if(item.isBufferGeometry&&shared.size)releaseGeometry(item,shared)
    else item.dispose()
  }
  p.scene.clear()
  p.library.clear()
  p.resources.clear()
  p.parts.length=p.drawList.length=p.active.length=0
}
