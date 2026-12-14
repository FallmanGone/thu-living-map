import * as T from 'three'

// A cell holds a variable number of lights, ordered by the upper bound
// on their energy. Every light touching the cell is present, even when a
// row of small lamps overlaps on one side of a path. A fixed nearest-four
// choice produced a sharp seam at each cell boundary. RGBA32F avoids
// quantising the lanterns' centres when viewed very close up.
export function lampGrid(u,points){
 const W=1216,C=4,S=1024
 const grid=Array(W*W)
 let total=0,peak=0
 for(const [x,y,z,intensity,tone=0] of points){
    if(!intensity)continue
    const size=Math.max(1.28,Math.min(4.26,y*.829))
    const radius=Math.min(14.83,4.4+size*3.24)
    const start=Math.floor((x-radius)/C)+W*.5,top=Math.floor((z-radius)/C)+W*.5
    const bottom=Math.floor((z+radius)/C)+W*.5,end=Math.floor((x+radius)/C)+W*.5
    for(let j=top;j<=bottom;j++)for(let i=start;i<=end;i++){
       if(i<0||i>=W||j<0||j>=W)continue
       const xx=Math.abs((i+.5-W*.5)*C-x),zz=Math.abs((j+.5-W*.5)*C-z)
       const dx=Math.max(0,xx-C*.5),dz=Math.max(0,zz-C*.5)
       if(dx*dx+dz*dz>radius*radius)continue
       const rank=Math.abs(intensity)*size*size/(size*size+xx*xx+zz*zz+y*y*.48)
       const list=grid[j*W+i]??=[]
       list.push({rank,x,y,z,w:intensity*(tone>0?-1:1)})
       peak=Math.max(peak,list.length)
       total++
    }
 }
 const rows=Math.ceil((W*W+total)/S)
 const table=new Float32Array(rows*S*4)
 let dst=W*W
 for(let k=0;k<grid.length;k++){
    const list=grid[k]
    if(!list)continue
    if(list.length>1)list.sort((a,b)=>b.rank-a.rank)
    table[k*4]=dst
    table[k*4+1]=list.length
    for(const el of list){
       table[dst*4]=el.x;table[dst*4+1]=el.y;table[dst*4+2]=el.z;table[dst*4+3]=el.w
       dst++
    }
 }
 const tex=new T.DataTexture(table,S,rows,T.RGBAFormat,T.FloatType)
 tex.userData.lightCount=points.length
 tex.userData.maxCandidates=peak
 tex.needsUpdate=true
 u.uLampGrid.value=tex
}
export const lampList=/*glsl*/`
uniform highp sampler2D uLampGrid;
vec4 atlasLamp(int at){
   return texelFetch(uLampGrid,ivec2(at&1023,at>>10),0);
}
ivec2 nearbyLamps(vec2 pos){
   ivec2 q=ivec2(clamp(floor(pos*.25+608.),vec2(0.),vec2(1215.)));
   return ivec2(atlasLamp(q.y*1216+q.x).xy);
}
float lampEdge(float extent,float d){
   float end=min(14.83,4.4+3.24*extent);
   return 1.-smoothstep(.365*end,end,d);
}
`
export const local=lampList+/* glsl */`
uniform sampler2D uRooms;
uniform vec4 uRoomArea;
vec3 roomLight(vec3 p){
 if(LIGHTS<.011||uRoomArea.w<.5)return vec3(0.);
 vec2 uv=(p.xz-uRoomArea.xy)*uRoomArea.z+.5;
 vec3 beam=texture2D(uRooms,uv).rgb;
 return beam*LIGHTS*(1.-smoothstep(2.45,6.87,p.y));
}
vec3 lampColor(float temp){
 return temp<0.?vec3(.603,.808,1.):vec3(1.,.626,.277);
}
vec3 lampLight(vec3 p,vec3 n,float scatter,float film,out vec3 streak){
 vec3 lit=vec3(.0);
 streak=vec3(0.);
 if(LIGHTS<.012||SCALE>577.)return lit;
 ivec2 cell=nearbyLamps(p.xz);
 vec2 facing=normalize(uEye.xz);
 for(int i=0;i<cell.y;i++){
    vec4 loc=atlasLamp(cell.x+i);
    if(loc.w==0.)continue;
    vec3 d=loc.xyz-p;
    float sq=dot(d,d);
    if(sq>344.)continue;
    vec3 tint=lampColor(loc.w);
    float strength=abs(loc.w);
    float r=length(d);
    vec3 dir=d/max(.001,r);
    float lampHeight=clamp(loc.y*.79,1.67,4.86);
    float angle=SAT(dir.y*.69+.728);
    float rim=max(0.,dot(n,dir));
    float wrap=mix(.099+.901*rim,.376+.624*abs(dot(n,dir)),scatter);
    float fade=lampHeight*lampHeight/(lampHeight*lampHeight+sq);
    float attenuation=fade*angle*wrap*lampEdge(clamp(loc.y*.829,1.28,4.26),r);
    vec3 projected=tint*strength*attenuation;
    // On a wet flat surface only the component along the observer's azimuth
    // is smeared. A still pool has a smaller kernel than coarse wet paving.
    if(film>.005&&d.y>.031){
      float along=-dot(d.xz,facing);
      float lateral=abs(dot(d.xz,vec2(facing.y,-facing.x)));
      float path=along*uEye.y-d.y*length(uEye.xz);
      float spread=.079+.037*r+.047*film;
      float shape=lateral/spread;
      float len=.257+loc.y*.371+.518*film;
      float y=path/len;
      float shine=1./(1.+shape*shape*3.+y*y);
      float glow=1./(1.+shape*shape*.386+y*y*.698);
      float core=pow(max(.0,dot(dir,reflect(-uEye,vec3(0.,1.,0.)))),76.);
      streak+=tint*strength*(.697*shine+.139*glow+.337*core)*film*lampEdge(clamp(loc.y*.829,1.28,4.26),r);
    }
    lit+=projected;
 }
 streak*=LIGHTS;
 return lit*LIGHTS*(.965+.27*RAIN);
}
vec3 lampBounce(vec3 p,vec3 n,float scatter){
 vec3 unused;
 return lampLight(p,n,scatter,0.,unused);
}
`

