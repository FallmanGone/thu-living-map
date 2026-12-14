import * as T from 'three'
// Metre-aligned irradiance sketch. Small lights share two channels instead of
// hundreds of uniform lights in the fragment shader. The second layer reaches
// higher, to graze selected entrances, stairs and old brick walls.
export function luminanceField(uniforms,spots){
 const width=2560,radius=width*.5
 const data=new Uint8Array(width*width*2)
 function glow(x,z,spread,strength,kind=0,sz=spread){
    x+=radius-.5;z+=radius-.5
    for(let j=Math.floor(z-sz*2.85);j<z+sz*2.85;j++){
       const v=(j-z)/sz
       for(let i=Math.floor(x-spread*2.85);i<x+spread*2.85;i++){
          if(i<0||i>=width||j<0||j>=width)continue
          const u=(i-x)/spread,p=2*(j*width+i)+kind
          const lamp=Math.exp(-.5*(u*u+v*v))*strength
          data[p]=Math.min(255,Math.round(data[p]+lamp*239))
       }
    }
 }
 for(const [x,y,z,w,t] of spots){
   glow(x,z,y*.411,w*(t?.273:.617))
   glow(x,z,y*.982,w*(t?.093:.15))
 }
 for(const [x,z,r,w,d] of [
     [-147.6,208.78,5,.573,2.94],[-151.6,208.9,1.21,.47,1.6],[-143.65,208.51,1.21,.51,1.6],
     [-147,-74,8.21,.91,5.4],[-158.4,-86.7,3.6,.48,6.72],[-136.78,-89.6,3.6,.48,6.72],
     [-144.2,-93.52,9.54,.471,11.43],[-268.46,41.51,6.14,.636,3.06],
     [-270.71,-29.81,8.36,.745,3.89],[-197.84,-100.9,3.6,.365,3.3],[-228.41,-59.1,2.9,.357,3.1],
     [-571.41,153.04,6.76,.728,4.1],[-585.14,152.3,3.15,.641,3.11],[-562.42,203.51,3.19,.26,3.12],[-580,39.44,4.44,.47,4.62],
     [-914.43,329.89,3.6,.767,6.21],[-57.31,68.23,10.63,.64,4.09],
     [-99.6,-184.27,12.9,.631,7.51],[-406.62,-218.74,7.86,.522,6.67],
     [564.85,732.8,6.23,.773,3.54],[542.4,139.85,24.67,1.07,7.13],[542.41,106.18,23.81,.57,27.31],
     [246,146.4,8.25,.708,18.04],[798.86,139.78,29.07,.47,5.09],[807.21,82.99,30,.5,5.34],
     [186.66,-763.6,13.77,.45,5.15],[234.7,663.24,8.13,.643,11.07]
 ])glow(x,z,r,w,1,d)
 const tex=new T.DataTexture(data,width,width,T.RGFormat,T.UnsignedByteType)
 tex.magFilter=T.LinearFilter
 tex.minFilter=T.LinearMipMapLinearFilter
 tex.generateMipmaps=true;tex.needsUpdate=true
 uniforms.uNight.value=tex
}
