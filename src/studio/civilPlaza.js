// An outdoor room at the foot of the Third Building. The site falls away
// from two low terraces into the brick floor, then rises to a timber café
// under a shallow dark roof. A hollow red curve catches the light between.
import {
 shop,stock,level,M,L,N,k,PI,Q,TAU,BOTH,max,min,round,sin,cos,abs,row,arc,ring,port,
 box,block,post,slab,bead,skin,top,panel,board,seams,area,roof,parapet,ribbon,
 door,downlight,steps,rails,turn,face,lamp,tint,vary,steel,chrome,blue,
 alum,ink,slate,night,ash,grey,grout,limestone,sand,zinc,ivory,putty
} from './civilKit.js'
import {paved,paving,gutter,strip,plot,kerbstones,kerb,walkway,warm} from './civilGarden.js'
const brick=0xa95743,red=0x9a503f,lip=0xc68562,deck=0xa86c50,ebony=0x514239,wood=0xb67d49
const terrace=2.014,cap=0xb6846c,floor=.148
export const plaza={x:169.377,z:27.619,a:-.0423,i:428}

function herringbone(g,x,z,w,d,y,col){
 slab(g,x,.025,z,w,y-.025,d,tint(col,.873),k.wall)
 M(g,()=>{
   const count=max(1,round(w/.636)),n=max(1,round(d/.361))
   row(count,w/count,u=>top(g,x+u,y+.016,z,w/count-.013,d,vary(g,col,.094),k.wall))
   row(n-1,d/n,v=>top(g,x,y+.024,z+v,w,.022,tint(col,.716),k.stone))
   L(g,()=>{
     row(count,w/count,u=>{
       row(3,w/count*.25,v=>top(g,x+u+v,y+.021,z,.013,d,tint(col,.798),k.stone))
     })
   })
 })
}
function trellis(g,w,base,z=0){
 // Thin V-shaped hollow brick bond, visible through the openings at the
 // top of the brick little walls. The bricks are folded in alternating rows.
 const n=round(w/.853),p=w/n
 slab(g,0,base,z,w,.241,.443,red,k.brick)
 slab(g,0,base+1.054,z,w,.169,.451,brick,k.brick)
 bead(g,0,base+1.214,z,w+.048,.059,.491,lip)
 for(const s of BOTH)post(g,s*(w-.261)*.5,base+.222,z,.267,.838,.429,brick,k.brick)
 level(g,-184,()=>panel(g,0,base+.221,z,w,.853,tint(brick,.789),k.brick))
 M(g,()=>{
   row(n,p,(u,i)=>{
      const low=base+.255,high=base+1.069
      for(const v of BOTH){
         const X=u+v*p*.5
         g.beam([X,low,z],[u,high,z],.071,v<0?brick:lip,4,k.brick)
         g.beam([X,high,z],[u,low,z],.066,v<0?lip:brick,4,k.brick)
      }
      const q=u-p*.5
      top(g,q,base+1.277,z,.024,.488,tint(brick,.859),k.wall)
   })
 })
}
function timberScreen(g,w,h,y,c=wood){
 panel(g,0,y,0,w,h,c,k.wood)
 M(g,()=>{
    const n=round(w/.179)
    row(n,w/n,x=>post(g,x,y,.042,.061,h,.084,vary(g,c,.149),k.wood))
 })
 L(g,()=>bead(g,0,y+.164,.046,w,.081,.126,tint(c,.711),k.wood))
}
function drum(ctx,g){
 // Curved red wall between the two glazed rooms. Both faces are visible
 // from the seats. Frame its high end with two exposed steel corners.
 const r=1.811,h=5.728
 const poly=[...arc(0,0,r,PI,TAU,20),...arc(0,0,r+.297,TAU,PI,20)]
 g.slab([poly],floor,h-floor,brick,k.brick)
 for(const a of BOTH){
   const x=a*(r+.128)
   post(g,x,floor,.121,.381,h,.528,brick,k.brick)
   post(g,x-a*.156,floor,.434,.083,h,.123,0x653931,k.metal)
 }
 const end=[[-2.132,.419],[2.132,.419],[2.132,-1.522],[.48,-2.251],[-1.011,-2.123],[-2.132,-1.232]]
 g.slab([end],h,.631,ash,k.wall)
 roof(g,end,h+.634,0xc8baa5)
 bead(g,0,h,.377,4.459,.089,.351,pale)
 M(g,()=>{
   ring(g,arc(0,0,r-.011,PI,TAU,15),(w,i)=>{
       for(const y of [.344,1.071,2.691,4.012,5.532])skin(g,0,y,.007,w,.029,0x7c4437,k.brick)
   },false)
   for(const a of BOTH)bead(g,2.072*a,h+.549,-.363,.122,.089,1.912,0xb9b5ad,k.metal)
 })
 downlight(ctx,g,0,h,-.719,.316,.183)
}
const pale=0xddd2b8
function copperRoof(g){
 // The roof is set into the raised verge. Angular frames divide the
 // blue-black field. In front is a short yellow sloping eave.
 const w=10.086,length=45.609,x=-8.562,z=.173
 g.frame(x,z,-Q,()=>{
    // Local x runs north, positive z looks east.
    const h=2.972,d=w
    slab(g,0,h-.222,0,length,.263,d,0x6d6c69,k.metal)
    const y=(v)=>h+.353-v*.048
    const surface=(u,v,r=.0)=>[u,y(v)+r,v]
    const c=0x47586a
    row(18,length/18,(u,i)=>{
       const a=u-length/36,b=u+length/36
       row(4,d/4,(v,j)=>{
         const l=v-d/8,r=v+d/8
         const dye=vary(g,c,.111)
         g.quad(surface(a,l),surface(b,l),surface(b,r),surface(a,r),dye,k.dark)
         M(g,()=>{
            g.beam(surface(a,l,.022),surface(a,r,.022),.038,alum,4,k.metal)
            g.beam(surface(a,l,.022),surface(b,l,.022),.035,alum,4,k.metal)
         })
         L(g,()=>row(6,d/28,t=>g.beam(surface(a,v+t,.016),surface(b,v+t,.016),.009,0x707a81,3,k.metal)))
       })
    })
    for(const side of BOTH){
       const v=side*d*.5
       slab(g,0,h-.191,v,length+.038,y(v)-h+.254,.156,0x7f817e,k.metal)
       const u=side*length*.5
       g.quad([u,h-.214,-d*.5],[u,h-.214,d*.5],surface(u,d*.5,.016),surface(u,-d*.5,.021),0x656b6c,k.metal)
    }
    for(const s of BOTH){
       const span=20.682,u=s*12.326
       slab(g,u,h-.416,d*.5+.797,span,.186,1.861,wood,k.wood)
       g.quad([u-span*.5,h-.118,d*.5-.19],[u+span*.5,h-.118,d*.5-.19],
         [u+span*.5,h-.271,d*.5+1.777],[u-span*.5,h-.271,d*.5+1.777],0xd2ad68,k.metal)
       bead(g,u,h-.493,d*.5+1.731,span+.039,.266,.103,0xd2b082,k.metal)
       L(g,()=>row(8,span/8,x=>bead(g,u+x,h-.548,d*.5+.738,.109,.128,1.929,deck,k.wood)))
    }
 })
}
function pavement(ctx,g,t){
 const x=-8.561,w=9.689,d=45.312
 // Short retaining wings at either end.
 slab(g,x,.01,0,w,2.902,d,red,k.brick)
 for(const s of BOTH)g.frame(x,s*d*.5,s<0?PI:0,()=>{
    panel(g,.146,.421,.026,w-.367,1.936,brick,k.brick)
    row(3,1.997,u=>ribbon(g,u,1.064,.062,1.492,.991,1,{jambs:0,division:0,opening:0}))
    bead(g,0,2.42,.073,w,.096,.253,lip,k.brick)
 })
 g.frame(-3.661,0,-Q,()=>{
    for(const s of BOTH)g.frame(s*12.33,0,0,()=>{
        const w=20.584
        panel(g,0,.097,0,w,2.639,night,k.metal)
        for(const a of BOTH)post(g,a*8.995,.113,.178,.136,2.813,.238,ebony,k.wood)
        ribbon(g,0,.237,.107,w-.396,2.301,15,{casework:ebony,glass:0x4b656d,opening:0,division:.811,jambs:0})
        if(s>0)g.frame(4.831,.273,0,()=>timberScreen(g,9.367,2.446,.112))
        else g.frame(-.829,.277,0,()=>timberScreen(g,4.146,2.401,.123))
        door(g,-6.971*s,.159,.21,2.277,2.272,{trim:ink,sash:0})
        for(const u of [-6.982,1.334,6.906])downlight(ctx,g,u,2.517,.977,.228,.113)
        M(g,()=>row(5,w/5,u=>post(g,u,.151,.263,.138,2.559,.186,0x5b4940,k.metal)))
    })
    g.frame(.127,2.236,0,()=>drum(ctx,g))
    // A dark slate easel by the door.
    M(g,()=>{
       slab(g,3.06,.219,1.496,.976,1.359,.151,ebony,k.wood)
       panel(g,3.06,.361,1.581,.872,1.111,0x3d514c,k.wall)
       row(6,.101,v=>skin(g,3.06,.781+v,1.589,.472+g.rand()*.194,.022,0xe6d9c4,k.stone))
       for(const s of BOTH)g.beam([3.06+s*.421,.131,1.139],[3.06+s*.421,1.566,1.491],.047,deck,5,k.wood)
    })
 })
 copperRoof(g)
 herringbone(g,2.806,0,14.177,d,.152,0xac6856)
 for(const v of [-8.671,7.488])gutter(g,2.439,v,16,0,.181)
 for(const s of BOTH){
   // Broad internal stairs descend at either end of the little theatre.
   g.frame(2.352,18.834*s,s>0?PI:0,()=>{
     steps(g,0,-4.121,10.844,terrace,12,.424,4.149,.176,red)
     L(g,()=>{
       for(let j=0;j<12;j++){
          const h=terrace-j*(terrace-.176)/12
          row(29,.365,u=>top(g,u,h+.019,.324+.424*j,.018,.407,tint(brick,.762),k.stone))
       }
     })
     rails(g,4.661,terrace,0,4.661,.243,5.039,4,ebony,.826,.033,1)
     for(const v of BOTH)t.bowl(g,v*4.889,-2.993,'violet',1.042,terrace+.013)
   })
   g.frame(5.565,s*6.927,Q,()=>{
      const w=11.217
      for(let i=0;i<4;i++){
         const u=1.632-i*.997,h=.539+i*.402
         slab(g,0,.141,u,w,h-.137,1.003,brick,k.brick)
         top(g,0,h+.015,u,w,1.014,lip,k.wall)
         M(g,()=>row(4,w/4,x=>top(g,x,h+.028,u,w/4-.097,.672,0xb06b48,k.wood)))
      }
   })
   t.drift(g,1.47,s*7.094,.19,1.552,1.24,0)
   t.drift(g,-2.351,s*3.297,.193,.069,.981,1)
 }
}
export function stool(g,large){
 const h=large?.794:.436,w=large?.558:.276
 M(g,()=>{
   g.cyl(0,0,0,.234,.221,.076,pewter,8,k.metal)
   g.cyl(0,.047,0,.071,.056,h-.044,ink,7,k.metal)
   g.cyl(0,h-.026,0,w,w,.075,large?0xe3d4b5:0xac5e42,14,large?k.stone:k.wood)
 })
 N(g,()=>{
   if(large){
     g.cyl(.141,h+.046,.134,.046,.063,.132,ivory,9,k.stone)
     g.cyl(.141,h+.182,.134,.059,.057,.009,deck,9,k.wood)
     slab(g,-.163,h+.057,-.123,.197,.047,.291,0x467767,k.wall)
   }
 })
}
const pewter=0x645850
function tables(ctx,g,t){
 for(const [x,z,n,a] of [[-.565,4.618,3,.219],[-.496,-4.172,2,.419],[-.272,10.652,4,.859],[1.384,-10.363,2,.947],[.653,1.588,3,.087]]){
   g.frame(x,z,a,()=>{
     ctx.stock.put('cafe-table',g=>stool(g,true),g,0,.183,0)
     for(let i=0;i<n;i++){
       const v=TAU*i/n,r=.928+.174*g.rand()
       ctx.stock.put('cafe-stool',g=>stool(g,false),g,r*cos(v),.179,r*sin(v),v)
     }
   })
 }
 t.bowl(g,3.678,1.143,'salvia',1.258,.187)
 t.bowl(g,3.684,-1.378,'coral',1.254,.184)
 t.bowl(g,-1.646,7.287,'blush',1.333,.181)
}
function parapets(g,t){
 // Brick parapets turn into built-in benches by the porch. The top of
 // the long wall shares the garden's low east terrace.
 slab(g,9.928,.066,0,5.656,terrace-.071,45.843,red,k.brick)
 herringbone(g,9.949,0,5.652,45.587,terrace,0xb0745a)
 for(const s of BOTH){
    slab(g,10.102,.08,s*19.658,4.328,terrace-.019,5.964,brick,k.brick)
    g.frame(9.818,s*22.841,s<0?PI:0,()=>trellis(g,5.894,terrace))
    g.frame(7.469,s*5.792,-Q,()=>{
       plot(g,area(0,0,10.613,1.014),terrace+.121,0x6f6148,lip,.186)
       t.flowering(g,0,0,9.932,1.014,terrace+.127,1,.746,3)
       trellis(g,10.923,terrace+.027,.483)
    })
    g.frame(12.661,s*16.057,-Q,()=>trellis(g,13.502,terrace))
    g.frame(12.599,s*8.569,-Q,()=>rails(g,-.686,terrace,.069,.686,terrace,.069,2,ebony,.963,.039,2))
 }
 // The outer return is a broad stair from the upper rim back down to grade.
 g.frame(12.727,.061,-Q,()=>{
    steps(g,0,.014,15.936,terrace,11,.321,.037,.154,0xbb7a5d)
    for(const s of BOTH){
       rails(g,s*7.342,terrace,.041,s*7.342,.195,3.558,5,ebony,.916,.036,2)
       slab(g,s*15.469,.142,1.469,14.595,.481,3.618,red,k.brick)
       top(g,s*15.469,.643,1.469,14.628,3.654,0x665a3e,k.stone)
       t.flowering(g,s*15.469,1.876,12.853,1.757,.651,1,1.113,s<0?2:7)
       t.fence(g,s*15.581,.533,12.201,0,1.231,.643,'box')
       for(const i of BOTH)t.grove(g,s*15.383+i*3.136,1.567,'apple',i===s?6.167:5.337,i===s?0:2,.621)
       t.drift(g,s*11.647,3.847,.182,.089,1.026,2)
    }
 })
 for(const s of BOTH){
   const Z=s*23.051
   g.frame(3.982,Z,s<0?PI:0,()=>{
      steps(g,0,-.417,8.61,terrace,10,.333,.396,.143,0xb8795e)
      for(const a of BOTH)rails(g,a*4.042,terrace,0,a*4.042,.155,3.328,4,ebony,.896,.036,1)
   })
   g.frame(-1.457,Z,s<0?PI:0,()=>trellis(g,2.27,terrace))
 }
}
export function plazaCourts(ctx,t){
 const g=shop(ctx,plaza)
 pavement(ctx,g,t)
 tables(ctx,g,t)
 parapets(g,t)
 g.emit()
}

