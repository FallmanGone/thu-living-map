// Two divided road surveys and an east cycle path all cross the same
// water just south of West Gate. A single extruded deck follows their
// measured mean bearing. Never put a transverse parapet between lanes.
export const westSpans=new Set([37,39,41])
export function westBay(g){
 const warm=0xc0b8a3,stone=0xada48f,iron=0x756c60,mark=0xd7cfb8
 const asphalt=0x756f69
 g.frame(-933.19,359.21,.03445,()=>{
    const L=20.602
    g.box(.811,-.624,0,28.592,.713,L,0x91897b,0,'stone')
    const layer=g.layer
    // Read the same asphalt, water film and worn tracks as the approaches.
    g.layer='ground'
    g.flat(-.043,.093,0,26.774,L+.133,asphalt,0,'asphalt')
    const line=(a,b,w,c)=>g.flat((a+b)*.5,.107,0,w,L+.176,c,-Math.atan2(b-a,L),'paint')
    line(-.57,-.15,.16,0xc6ac69)
    line(.39,.38,.16,0xc6ac69)
    line(-12.75,-12.72,.16,0xe4dbc7)
    line(12.57,12.58,.16,0xe4dbc7)
    // Continue the two existing dash phases across the expansion joints.
    for(const x of [3.439,6.481,9.524]){
       for(const z of [-3.957,3.511])g.flat(x,.111,z,.16,3.353,0xe4dbc7,0,'paint')
    }
    for(const [x,X] of [[-3.62,-3.3],[-6.64,-6.43],[-9.69,-9.57]]){
       for(const z of [-9,-1.081,6.781])g.flat(x+(X-x)*(z+10)*.05,.111,z,.16,3.238,0xe4dbc7,-(X-x)*.05,'paint')
    }
    g.layer=layer
    g.flat(13.987,.094,0,2.148,L+.121,0x9e9581,0,'asphalt')
    for(const s of [-1,1]){
       const x=s<0?-13.264:14.974
       g.box(x,.073,0,.551,.198,L+.256,stone,0,'stone')
       g.box(x,.244,0,.571,.089,L+.292,warm,0,'stone')
       g.box(x,1.163,0,.172,.148,L+.325,warm,0,'stone')
       g.box(x,.751,0,.089,.087,L,iron,0,'metal')
       for(let j=-5;j<=5;j++){
          const z=j*2.03
          g.box(x,.273,z,.202,.913,.198,stone,0,'stone')
          g.box(x,1.142,z,.287,.223,.287,warm,0,'stone')
          if(j<5)g.detail(()=>{
             for(let k=1;k<5;k++)g.box(x,.321,z+k*.406,.066,.884,.064,iron,0,'metal')
          })
       }
       g.flat(1.051,.109,s*10.138,27.871,.112,0x645f54,0,'metal')
    }
    g.detail(()=>{
       for(const s of [-1,1])for(const z of [-7.726,0,7.721]){
          const x=s>0?14.39:-12.683
          g.flat(x,.117,z,.374,.655,0x645f59,0,'metal')
          for(let j=-2;j<=2;j++)g.flat(x,.126,z+j*.119,.323,.038,stone,0,'metal')
       }
    })
 })
}

