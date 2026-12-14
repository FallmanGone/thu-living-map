// Two or three parallel room bars tied by a deeper transverse flight.
// All planes have their own tile coordinates. Each inside corner and
// ridge intersection uses exactly the same endpoints on the two slopes.
import {slope,ridge,segment,box,tint} from './memorialBrick.js'
import {top} from './memorialHalls.js'

const edge=.402
export function crossRoof(g,bars,links,pigment=0x766f63,rise=1.594){
 const v=(x,z,h=0)=>[x,top+h,z],c=tint(pigment,1.087)
 const plane=(A,B,C,D)=>slope(g,A,B,C,D,pigment,{warm:false})
 const middle=bars.map(([, ,N,S])=>(S+N)*.5)
 for(let i=0;i<bars.length;i++){
    const [west,east,north,south]=bars[i],m=middle[i]
    const X=west-edge,Y=east+edge,A=north-edge,B=south+edge
    const offset=(B-A)*.473
    const L=v(X+offset,m,rise),R=v(Y-offset,m,rise)
    box(g,(west+east)*.5,top-.454,m,east-west,.436,south-north,0xc7987a)
    // Four hip lines run to the end of the ridge. One or both
    // eaves may break around the spine of the building.
    plane(v(X,A),v(X,B),L,L)
    plane(v(Y,B),v(Y,A),R,R)
    for(const z of [A,B]){
       ridge(g,v(X,z),L,c,.124)
       ridge(g,v(Y,z),R,c,.124)
    }
    ridge(g,L,R,c,.158,.595)
    const southLink=links[i],northLink=links[i-1]
    if(northLink){
       const [x0,x1]=northLink,P=v((x0+x1)*.5,m,rise)
       plane(v(Y,A),v(x1+edge,A),P,R)
       plane(v(x0-edge,A),v(X,A),L,P)
    }else plane(v(Y,A),v(X,A),L,R)
    if(southLink){
       const [x0,x1]=southLink,P=v((x0+x1)*.5,m,rise)
       plane(v(X,B),v(x0-edge,B),P,L)
       plane(v(x1+edge,B),v(Y,B),R,P)
    }else plane(v(X,B),v(Y,B),R,L)
 }
 links.forEach(([W,E],i)=>{
    const N=bars[i][3],S=bars[i+1][2]
    const x=(W+E)*.5,L=W-edge,R=E+edge
    const P=v(x,middle[i],rise),Q=v(x,middle[i+1],rise)
    box(g,x,top-.451,(N+S)*.5,E-W,.425,S-N+.058,0xc8916f)
    plane(v(L,N+edge),v(L,S-edge),Q,P)
    plane(v(R,S-edge),v(R,N+edge),P,Q)
    for(const X of [L,R]){
       segment(g,v(X,N+edge,.026),P,.075,0x645a52)
       segment(g,v(X,S-edge,.026),Q,.075,0x645a52)
    }
    ridge(g,P,Q,tint(c,1.027),.168,.633)
 })
}
