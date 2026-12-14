// Positive z looks out of the pi-shaped west face. The oval is visible in
// the winter orthophoto before the above-grade structure was erected. Its
// bottom is genuinely below the path. Give it the same hole in the lawn.
export const museum={i:369,x:878.45,z:200.06,a:Math.PI*.5-.03113}
export const floorLevel=-4.55
export const ovalPoint=(t,d=0)=>[.21+(11.91+d)*Math.cos(t),57.05+(23.59+d)*Math.sin(t)]
export const ovalWell=Array.from({length:72},(_,i)=>ovalPoint(Math.PI*i/36))
export const sunken={rings:[ovalWell.map(([u,v])=>[
   museum.x+Math.cos(museum.a)*u-Math.sin(museum.a)*v,
   museum.z+Math.sin(museum.a)*u+Math.cos(museum.a)*v
]) ]}
