import {LoadingManager, NoColorSpace, RGBAFormat} from 'three'
import {KTX2Loader} from 'three/addons/loaders/KTX2Loader.js'

// Only shared while decoding. One worker bounds peak WASM memory when both
// masks arrive together. Release it when the full maps are resident.
const running=new WeakMap()
function create(renderer,resources){
  if(!resources?.js||!resources?.wasm||typeof Worker==='undefined'||typeof WebAssembly==='undefined'){
    throw Error('KTX2 transcoding unavailable')
  }
  const manager=new LoadingManager()
  manager.setURLModifier(path=>path==='basis_transcoder.js'?resources.js:
    path==='basis_transcoder.wasm'?resources.wasm:path)
  const loader=new KTX2Loader(manager).setWorkerLimit(1).detectSupport(renderer)
  const formats=loader.workerConfig
  if(!formats.bptcSupported&&!formats.etc2Supported&&!formats.dxtSupported&&!formats.astcSupported){
    throw Error('No GPU compressed mask format available')
  }
  const entry={loader,active:0}
  running.set(renderer,entry)
  return entry
}

// Field and contact are numeric data, including RGB under zero alpha.
// Preserve their WebP UV convention and the encoder's linear mip chain.
export async function decodeKTX(renderer,url,resources){
  const entry=running.get(renderer)||create(renderer,resources)
  entry.active++
  let timer
  try{
    const texture=await Promise.race([
      entry.loader.loadAsync(url),
      // A page may block worker startup without rejecting Loader.loadAsync.
      new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('KTX2 worker timed out')),45000)})
    ])
    const {width,height}=texture.image
    if(texture.format===RGBAFormat||Math.max(width,height)>renderer.capabilities.maxTextureSize){
      texture.dispose()
      throw Error('Keep the small WebP on this device')
    }
    texture.flipY=false
    texture.colorSpace=NoColorSpace
    texture.premultiplyAlpha=false
    return texture
  }finally{
    clearTimeout(timer)
    if(!--entry.active){
      running.delete(renderer)
      if(entry.loader.transcoderPending)entry.loader.dispose()
    }
  }
}
