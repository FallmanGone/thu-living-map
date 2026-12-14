// Every near tree and its far relief share an anchor, even once their
// individual instance arrays have been sorted into culling cells. Give
// each anchor one scale at which the change of medium is least intrusive.
// Do this on the CPU rather than dithering individual leaves or fading
// transparent images over the actual architecture behind the crown.
function rank(x,z){
 let q=Math.imul(Math.round(x*79),0x81ef2305)^Math.imul(Math.round(z*71),0x47a229b9)
 q=Math.imul(q^(q>>>16),0x45d9f3b)
 return ((q^(q>>>16))>>>0)/4294967296
}
export function splitAt(span,enabled,fine,motion){
  if(!enabled)return 0
  // Keep the accepted close study at full fidelity. At the other end
  // of the band, introduce reliefs before the deep, shared colour wash.
  const t=fine?(span-65)/32:motion?(span-20)/15:(span-38)/27
  return Math.max(0,Math.min(1,t))
}
export function wholeTree(part,phase,near){
  part.slice=0
  if(phase===0)return near
  if(phase===1)return !near
  const data=part.instances
  if(!data){
    const m=part.mesh.instanceMatrix.array
    return (rank(m[12],m[14])>=phase)===near
  }
  part.slice=near?-phase:phase
  return true
}
export function inBand(src,i,f){
  const k=16*i+12
  return (rank(src[k],src[k+2])>=Math.abs(f))===(f<0)
}
