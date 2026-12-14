// Small repairs and variation on the limewashed masonry. Hand-shaped
// arrises follow the building, including returns into the pedestrian arches.
// Distances are metres. The wash is a few millimetres, nicks up to 13 mm.
import {vertex,indices,tint,blend,random,sin,cos,pick,level,min,max,round,lerp,STONE} from './gateKit.js'

const clay=[0xb08c77,0x8b7d6c,0x716669,0x787469,0x76838a,0x6b6f7c]
const stone=[0xc6b3a0,0x9e998c,0x9e9482,0xd9d2c6,0xbcb7b1,0xa99780]
function nick(g,x,y,z,w,h,s,base,r,flank=1){
 // A nick has a recessed dark bed and a pale lip on the opposite side.
 // Give neighbouring chips different facets to catch raking light.
 const pigment=tint(base,.814+.128*r())
 const a=[x-w*.49,y,z],b=[x-w*(.119+.176*r()),y+h*s*.61,z+.003],
       c=[x+w*.17,y+h*s,z+.002],d=[x+w*(.29+.211*r()),y+h*.263*s,z+.004],
       e=[x+w*.533,y,z],m=[x+w*(r()-.461)*.39,y+.373*h*s,z+.007]
 g.tri(a,b,m,pigment,STONE)
 g.tri(b,c,m,tint(base,flank>0?.792:1.187),STONE)
 g.tri(c,d,m,tint(base,.927),STONE)
 g.tri(d,e,m,tint(base,flank>0?1.19:.786),STONE)
 g.tri(e,a,m,tint(base,flank>0?.843:.757),STONE)
}

// The contact stain runs up the wall a different distance at each joint.
// Under a projecting course the darkening starts at the upper edge. On a
// panel in the open there is only a muted temperature difference and grain.
export function wash(g,...args){
 level(g,86,()=>patina(g,...args))
}
function patina(g,x,y,z,w,h,c,seed,style='base'){
 const r=random(seed),b=g.buf.get(g.layer,g.useDetail)
 const cap=style==='soffit',low=style==='base',plain=style==='face'
 const n=max(4,round(w/(cap?.176:.116))),u0=r()*4.9,v0=r()*3.7
 const cool=blend(c,0x9ca7b1,plain?.156:cap?.181:.241)
 const warm=blend(c,0xe9b386,plain?.116:cap?.162:.183)
 const bottom=blend(c,low?0x5d5945:0x89796c,low?.671:cap?.462:.223)
 const light=blend(c,0xe6ded2,.279)
 const base=b.pos.length/3
 for(let i=0;i<=n;i++){
    const t=(i+(i&&i!==n?.42*r()-.21:0))/n,xx=x+(t-.5)*w
    const f=.44+.203*cos(4.713*t+u0)+.182*sin(17.3*t-v0)+.109*r()
    const b1=.079+.123*r()+.061*cos(t*8.58+v0)
    const b2=.221+.238*f+.139*r()+.129*sin(2.7*i+u0)
    const b3=.645+.209*r()
    const pigment=blend(cool,warm,min(1,max(0,f)))
    const value=[bottom,blend(bottom,pigment,.478+.441*r()),pigment,light,c]
    const heights=plain?[0,.18,.46,.76,1]:[0,b1,max(b1+.063,min(.531,b2)),b3,1]
    for(let j=0;j<5;j++){
       const v=heights[j],yy=cap?y+h*(1-v):y+h*v
       const col=tint(value[j],.949+.083*r()+(j===0?.059*(1.-f):.019*cos(t*8.34-v0)))
       vertex(g,b,xx,yy,z+.001+.0027*r(),.071*(r()-.5),.068*(r()-.5),1,col,STONE)
    }
    if(i)for(let j=0;j<4;j++){
       const p=base+5*i+j
       indices(b.idx,p-5,p,p+1,p-4,cap)
    }
 }
 if(low&&seed%4!==0){
    // A damp trail follows a few bedding joints. Flecks taper toward the
    // dry part of each block. Keep the joint and the edge of each return
    // clean so that the major silhouette remains apparent at a distance.
    const a=x+(.648*r()-.324)*w
    for(let j=0;j<9;j++){
       const u=r()**1.813
       const X=a+w*(r()-.5)*(.067+.228*u),Y=y+h*(.031+.358*u)
       const W=(.028+.039*r())*(1-.591*u),H=W*(.213+.416*r())
       const t=blend(bottom,pick(r,[0xb1a07f,0x706c58,0x6b7157,0x8c7860]),.347+.264*r())
       g.quad([X-W,Y,z+.005],[X-.377*W,Y-H,z+.0057],
              [X+W,Y+H*.621,z+.006],[X+.11*W,Y+H,z+.0067],t,STONE)
    }
 }
 const count=plain?1:round(w*(cap?2.491:4.167))
 for(let j=0;j<count;j++){
    const xx=x+(r()-.5)*w*.886,up=cap?-1:1
    const yy=y+(cap?h:0)+up*r()*h*(plain?.841:.223)
    const tone=blend(c,pick(r,stone),.331+.366*r())
    const span=min(h*.446,.046+.112*r())
    nick(g,xx,yy,z+.006,span,span*(.146+.303*r()),up,tone,r,j%2?1:-1)
 }
}

// Reserve the strongest notes for a small fraction of the blue bricks.
// On these pieces one lip is missing and the joint beneath it is visible.
export function chippedBrick(g,left,right,y,Y,z,colour,roll,seed){
 const r=random(seed),s=roll?-1:1,w=right-left
 const tone=blend(colour,pick(r,clay),.202+.413*r())
 const h=Y-y
 const p=(t,u,d=0)=>[lerp(left,right,t),roll?Y-h*u:y+h*u,z+d]
 const a=p(.024,.019),b=p(.986,.027),c=p(.999,.972),d=p(.019,.984)
 const e=p(.214+.176*r(),.018),f=p(.433+.166*r(),.132+.128*r(),-.001)
 const k=p(.719+.148*r(),.014)
 g.quad(a,e,f,d,tone,STONE)
 g.quad(f,k,b,c,tint(tone,.982+.036*r()),STONE)
 g.tri(f,c,d,tone,STONE)
 const m=[f[0]+.014,f[1]-.042*s*h,z-.013]
 g.tri(e,f,m,tint(tone,.651),STONE)
 g.tri(f,k,m,tint(tone,1.18),STONE)
 if(w>.183&&r()>.52){
    const x=lerp(left,right,.253+.522*r())
    nick(g,x,y+h*.464,z+.003,.066,.027,s,tone,r)
 }
}
