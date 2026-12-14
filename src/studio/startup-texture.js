import * as T from 'three'

// Both images encode masks, so preserve the RGB channels even under a zero
// alpha. Accept the offline bundle's data URL, web URLs and in-memory blobs.
export async function image(src){
 const blob=src instanceof Blob
 const standard=async()=>{
   const url=blob?URL.createObjectURL(src):src
   try{
     const t=await new T.TextureLoader().loadAsync(url)
     t.flipY=false
     return t
   }finally{if(blob)URL.revokeObjectURL(url)}
 }
 if(!globalThis.createImageBitmap)return standard()
 let data
 try{
   if(blob)data=src
   else if(src.startsWith('data:image/webp;base64,')){
     if(!Uint8Array.fromBase64)return standard()
     const bytes=Uint8Array.fromBase64(src.slice(src.indexOf(',')+1))
     data=new Blob([bytes],{type:'image/webp'})
   }else{
     if(location.protocol==='file:'&&!src.startsWith('blob:'))return standard()
     const response=await fetch(src)
     if(!response.ok)return standard()
     data=await response.blob()
   }
   const img=await createImageBitmap(data,{
     imageOrientation:'none',premultiplyAlpha:'none',colorSpaceConversion:'none'
   })
   const tex=new T.Texture(img)
   tex.flipY=false;tex.needsUpdate=true
   tex.addEventListener('dispose',()=>img.close())
   return tex
 }catch{return standard()}
}
