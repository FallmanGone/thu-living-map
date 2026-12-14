// The 2016 addition is constructed in two layers. The dark mullions are
// tied to the floor slabs. A second frame of terracotta fins passes in
// front, occasionally ignoring both the slab and the curtain wall grid.
import {k,sides,ceil,round,min,vary,tint,row,level,library,slab,bead,skin,pick,pane,lamp,top} from './stacksKit.js'

export const northSite={...library,i:581}
export const fired=0xc98262,earth=0xb8785b,salt=0xe1d8c8,alloy=0x988f86,umber=0x454446,frame=0x383d42
export const bridgeY=1.542,screenY=14.844,lip=16.065
const mirrors=[0x506b7e,0x4a6973,0x485f6b,0x547386,0x456171,0x4a667a,0x6a818b]
export function glass(g,l,r,b,t,z,n,opts={}){
 const {m=1,shade=frame,light=5,shadeBand=true,detail=true,eave=true}=opts
 const pitch=(r-l)/n,rise=(t-b)/m,mid=(l+r)*.5
 const profile=tint(shade,1.298),shine=tint(shade,1.716)
 for(let j=0;j<m;j++){
    const y=b+j*rise
    let family=(j+round(g.rand()*n))%n,glow=.5*g.rand()+.39
    row(n,pitch,(x,i)=>{
       const col=tint(pick(g.rand,mirrors),.936+.158*j/m+.084*g.rand())
       const on=light!==0&&(((i+family)%light===0||((i+family+1)%light===0&&glow>.755)))
       pane(g,x,y,z,pitch+.004,rise+.006,on,col)
       level(g,105,()=>{
          if(!detail)return
          if((i+family)%6===2&&rise>2.14&&pitch>.854){
             const h=rise*(.198+.361*g.rand())
             const blind=on?0xcb995a:0x776f64
             skin(g,x,y+rise-h,z+.008,pitch-.061,h,blind,k.dim)
             bead(g,x,y+rise-h,z+.026,pitch-.096,.051,.041,tint(blind,1.119),k.metal)
             for(let p=1;p<5;p++)skin(g,x,y+rise-h+h*p/5,z+.014,pitch-.13,.017,tint(blind,1.198),k.metal)
          }else if((i+j)%4===1){
             skin(g,x-pitch*.388,y+.221,z+.017,.049,rise-.436,tint(col,1.286),k.dim)
          }
       })
    },mid)
    if(shadeBand&&rise>3.224){
       const h=min(.516,rise*.117)
       skin(g,mid,y+rise-h,z+.021,r-l,h,0x4d5050,k.metal)
       level(g,184,()=>skin(g,mid,y+rise-h-.041,z+.033,r-l,.065,0x76746a,k.metal))
    }
 }
 level(g,267,()=>{
    row(n+1,pitch,x=>bead(g,x,b,z+.075,.091,t-b,.168,shade,k.metal),mid)
    for(let j=0;j<=m;j++){
       const h=b+rise*j
       bead(g,mid,h-.07,z+.08,r-l+.086,.122,.184,shade,k.metal)
       if(j===m)continue
       if(eave&&rise>2.567)skin(g,mid,h+rise*.738,z+.081,r-l,.076,profile,k.metal)
       if(rise>4.044)skin(g,mid,h+rise*.313,z+.072,r-l,.057,profile,k.metal)
    }
 })
 level(g,84,()=>{
    row(n+1,pitch,x=>skin(g,x+.028,b,z+.167,.018,t-b,shine,k.metal),mid)
    for(let j=0;j<m;j++){
       const h=b+rise*j
       if(eave&&rise>2.567)skin(g,mid,h+rise*.738+.054,z+.085,r-l,.019,shine,k.metal)
    }
 })
}

// Independent brick posts, with a sliver of their sunset-facing arris and
// soldier courses on the heads. The extra colour is restrained on purpose.
export function fins(g,posts,b,t,opts={}){
 const {z=0,d=.546,width=.481,rim=true}=opts
 for(const spec of posts){
    const [x,w=width,y=b,h=t]=Array.isArray(spec)?spec:[spec]
    const tone=vary(g,fired,.028)
    g.box(x,y,z-d/2,w,h-y,d,tone,0,k.brick)
    level(g,105,()=>{
       if(rim)skin(g,x-w*.5+.014,y+.047,z+.006,.026,h-y-.092,tint(tone,1.194),k.brick)
       skin(g,x+w*.5-.019,y+.066,z+.007,.034,h-y-.146,tint(tone,.826),k.brick)
       if(y<.546)bead(g,x,y-.044,z-d*.5,w+.021,.167,d+.061,0xb39f8c)
    })
 }
}
export function belt(g,l,r,y,h=.419,z=0,d=.526,dye=fired){
 g.box((l+r)*.5,y,z-d*.5,r-l,h,d,dye,0,k.brick)
 level(g,146,()=>{
    skin(g,(l+r)*.5,y+h-.058,z+.011,r-l,.056,tint(dye,1.136),k.brick)
    if(h>.329)skin(g,(l+r)*.5,y+.006,z+.012,r-l,.087,tint(dye,.943),k.brick)
 })
}
export function parapet(g,l,r,b=screenY,t=lip,z=.236,d=.784,col=salt){
 const w=r-l,m=(l+r)*.5
 slab(g,m,b,z-d*.5,w,t-b,d,0xc9bdb1,k.metal)
 bead(g,m,b-.052,z-d*.5-.044,w+.029,.077,d+.036,0x8d7f74,k.metal)
 level(g,-184,()=>skin(g,m,b+.032,z+.009,w,t-b-.04,col,k.metal))
 level(g,184,()=>{
    const n=ceil(w/1.366)
    row(n,w/n,x=>{
       const v=vary(g,col,.042)
       skin(g,x,b+.012,z+.021,w/n-.013,t-b-.029,v,k.metal)
       top(g,x,t+.008,z-d*.5,w/n-.016,d-.019,v,k.metal)
    },m)
 })
 level(g,105,()=>{
    bead(g,m,t-.063,z+.029,w+.066,.082,.116,tint(col,1.037),k.metal)
    bead(g,m,b+.003,z+.012,w,.047,.038,tint(col,.761),k.metal)
 })
}
export function tiled(g,x,z,w,d,y){
 slab(g,x,y-.181,z,w,.186,d,0xbbac99,k.slate)
 level(g,146,()=>{
    const columns=ceil(w/1.213),rows=ceil(d/1.182)
    row(columns,w/columns,t=>top(g,t,y+.017,z,w/columns-.029,d,vary(g,0xc9baaa,.04),k.slate),x)
    row(rows,d/rows,s=>top(g,x,y+.022,s,w,.029,0xa49789,k.slate),z)
 })
}
export function register(g,x,y,z,w,h,n){
 plane(g,x,y,z,w,h)
 function plane(g,x,y,z,w,h){
   skin(g,x,y,z,w,h,0x42413f,k.metal)
   level(g,146,()=>{
     for(const s of sides){
        bead(g,x+w*.5*s,y,z+.067,.093,h,.144,0x544e48,k.metal)
        bead(g,x,y+h*.5*(s+1),z+.074,w,.084,.155,0x625649,k.metal)
     }
     row(n,h/n,Y=>bead(g,x,Y,z+.043,w,.055,.067,0x625f58,k.metal),y+h*.5)
   })
 }
}
export function entrance(ctx,g,w,y,z,n=6,h=2.947,lit=.456){
 const pitch=w/n
 slab(g,0,y-.076,z+.183,w+.212,.122,.917,0xb5a797)
 glass(g,-w/2,w/2,y,h+y,z,n,{light:3,shadeBand:false,eave:false,detail:false})
 level(g,184,()=>{
    row(n,pitch,x=>{
       for(const s of sides){
          bead(g,x+s*pitch*.279,y+.821,z+.159,.043,1.042,.074,0xc8ad81,k.metal)
          skin(g,x,y+1.214,z+.073,pitch-.077,.127,0x6e345e,0)
       }
       skin(g,x,y+.053,z+.134,pitch-.071,.159,frame,k.metal)
    })
    g.box(0,y+h,z+.029,w+.219,.222,.397,umber,0,k.metal)
    skin(g,0,y+h-.054,z+.237,w,.051,0xf3d79e,k.lamp)
 })
 if(lit)lamp(ctx,g,0,y+h-.183,z+.797,lit)
}
