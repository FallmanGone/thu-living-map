import * as T from 'three'

// Kick off compilation before any costly mesh generation. Program keys include
// the output framebuffer colour space and USE_INSTANCING. No real draw, no
// readback, no temporary material and no draw-buffer resize occur here.
function collect(p,meshes){
  // A reused program already has live sampler assignments from another
  // camera. Issuing bare warmup draws against those bindings is invalid.
  if(p.prewarmed||p.device?.mobile)return
  // ANGLE can defer translation of a pixel shader until the first draw.
  const ids=p.warming??=new Set()
  for(const {material} of meshes){
    if(!material.colorWrite||material.defines?.CAST)continue
    if(!material.fragmentShader.match(/location\s*=\s*1\b/)||/sampler2DShadow|sampler2DArray/.test(material.fragmentShader.replace(/#ifdef SIGN[\s\S]*?#endif/g,m=>material.defines?.SIGN?m:'')))continue
    const programs=p.renderer.properties.get(material)?.programs
    if(programs)for(const {program:id} of programs.values())
       if(id&&!p.heated?.has(id))ids.add(id)
  }
}
export function prime(p){
  // WebKit proxies getProgramParameter through a synchronous GPU-process
  // fence. Request compilation above as usual, avoid stalling JS to poll it.
  if(p.device?.apple||!p.warming?.size)return
  const {renderer,gl}=p
  const khr=gl.getExtension('KHR_parallel_shader_compile')
  if(!khr)return
  const ready=[...p.warming].filter(id=>gl.getProgramParameter(id,khr.COMPLETION_STATUS_KHR))
  if(!ready.length)return
  const prev=renderer.getRenderTarget()
  const vao=gl.createVertexArray(),vbo=gl.createBuffer()
  gl.bindVertexArray(vao)
  gl.bindBuffer(gl.ARRAY_BUFFER,vbo)
  gl.bufferData(gl.ARRAY_BUFFER,48,gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0)
  renderer.setRenderTarget(p.shapes)
  renderer.state.bindTexture(gl.TEXTURE_2D,null,gl.TEXTURE0)
  p.heated??=new Set()
  for(const id of ready){
     renderer.state.useProgram(id)
     gl.drawArrays(gl.TRIANGLES,0,3)
     p.warming.delete(id);p.heated.add(id)
  }
  renderer.state.useProgram(null)
  gl.bindVertexArray(null)
  gl.deleteBuffer(vbo)
  gl.deleteVertexArray(vao)
  renderer.setRenderTarget(prev)
  gl.flush()
}
function request(p, fbo, output, instanced=[]) {
   const {renderer,camera}=p,geometry=new T.BufferGeometry(),target=renderer.getRenderTarget()
   function pass(dest,materials,instances=[]){
      const group=new T.Scene()
      for(const material of materials)if(material)group.add(new T.Mesh(geometry,material))
      for(const material of instances)if(material)group.add(new T.InstancedMesh(geometry,material,1))
      renderer.setRenderTarget(dest)
      renderer.compile(group,camera)
      if(dest)collect(p,group.children)
      for(const mesh of group.children)if(mesh.isInstancedMesh)mesh.dispose()
   }
   try{
      pass(p.fx.still,fbo,instanced)
      pass(null,output)
      p.gl.flush()
   }finally{
      renderer.setRenderTarget(target)
      geometry.dispose()
   }
}

export function prepareWorld(p,variant='all'){
  if(!p.gl.getExtension('KHR_parallel_shader_compile'))return
  const {light,defocus,glow,film,quick,live}=p.fx
  const fbo=[p.fx.radius,light,defocus,glow,film,p.glass.shade,p.meadow.mask.material,p.meadow.plant.material],instances=[]
  const output=[live,p.air.material,p.fx.frame]
  // Keep material sorting stable: instantiate types in their natural order.
  const pieces=[
    ['water',1],['solid',3,1],['facade',1,1],['sprout',3,1],['bough',2,1],
    ['litter',3,1],['cobble',1],['ground',1,1],['sign',1]
  ]
  if(variant==='all'){
     if(!p.fast){pieces.push(['pith',2,1]);fbo.push(p.travel);instances.push(p.travel)}
     pieces.push(['powder',1,1])
     if(!p.fast)fbo.push(...Object.values(quick))
     if(p.fast)output.push(film)
  }
  for(const [type,mask,cast] of pieces){
    for(let i=0;i<=(cast||0);i++){
        const mat=p.getMaterial(type,!!i)
        if(mask&1)fbo.push(mat)
        if(mask&2)instances.push(mat)
    }
  }
  request(p,fbo,output,instances)
}
// Issue link requests for region-specific programs as soon as each area has
// registered its drawables. Driver translation can then overlap construction
// of the rest of campus, instead of blocking input on the first trip there.
export function prepareArea(p){
  if(!p.gl.getExtension('KHR_parallel_shader_compile'))return
  const unique=p.areaPrograms??=[new Set(),new Set()]
  const pending=[[],[]]
  for(let i=p.firstPending||0;i<p.parts.length;i++){
     const {brush,block,mesh}=p.parts[i],j=mesh.isInstancedMesh?1:0
     for(const m of [brush,block])if(m&&!unique[j].has(m)){
        pending[j].push(m)
        unique[j].add(m)
     }
  }
  p.firstPending=p.parts.length
  if(pending[0].length||pending[1].length)request(p,pending[0],[],pending[1])
}
export function prepareActors(p){
  if(!p.gl.getExtension('KHR_parallel_shader_compile'))return
  request(p,[p.life.person,p.lantern.mat,p.lantern.bounce.mat],[p.life.overlay,p.highlights?.shader])
}

