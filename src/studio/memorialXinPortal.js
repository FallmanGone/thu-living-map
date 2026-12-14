// The entrance of 新斋. The dark inset steps around a glazed doorway
// and a canted canopy. Above the third floor are seven little vents.
import {
 BOTH,row,tint,middle,close,box,B,F,face,rect,reveal,plinth,bead,trim,
 elevation,pane,flights,plumbing,lamp,line,steel,IRON,STONE,GLASS,DARK
} from './memorialBrick.js'
import {top,y1,y2,y3,hallSash,course,hem,lintels} from './memorialHalls.js'

const chalk=0xd1b69b,honey=0xe0cbb2,peach=0xc67d59,cap=0xcabbab,stone=0xb4a999,
      apricot=0xd49269,shadow=0x867a69,brickRed=0xb36a49,iron=0x483b32
function fret(g,x,y,w,n){
 const slots=[]
 row(n,.483,t=>{
    const X=x+t,Y=y-.339
    const hole=[[-.162,-.053],[-.109,-.115],[.102,-.115],[.156,-.053],[.156,.057],[.098,.112],[-.111,.112],[-.162,.057]]
    slots.push(hole.map(([p,q])=>[X+p,Y+q]))
 })
 face(g,rect(x,y-.593,w,.559),slots,.351,chalk,STONE)
 for(const hole of slots){
    reveal(g,hole,.352,.422,shadow,STONE)
    face(g,hole,[],-.046,0x3f3832,DARK)
 }
 box(g,x,y-.072,-.236,w+.053,.139,1.294,honey)
 box(g,x,y-.63,-.606,w,.625,.424,0xab9176)
}
function crown(g){
 // Uprights in alternating planes flank three recesses of orange brick.
 // Only the recessed panels have openings. The four vertical shoulders
 // project far enough to cast a stepped shadow.
 const y=10.146
 B(g,0,y,-.238,9.191,.452,1.588,chalk,.026)
 for(const s of BOTH){
    B(g,s*1.798,y,-.301,1.696,2.537,1.922,honey,.039)
    B(g,s*1.797,12.591,-.274,1.741,.144,2.013,0xe7d0b3,.021)
    B(g,s*3.985,y,-.377,.973,2.122,1.817,chalk,.033)
    B(g,s*3.985,12.226,-.329,.995,.126,1.939,honey,.019)
    B(g,s*2.399,10.253,-.492,.633,1.947,1.982,0xd8b899,.024)
    B(g,s*2.402,12.116,-.417,.686,.171,1.932,honey,.019)
    middle(g,()=>{
       F(g,1.796*s,12.222,.674,1.599,.022,0xb09470,STONE)
       F(g,3.972*s,11.966,.566,.857,.018,0xac8d6b,STONE)
       trim(g,1.799*s,10.407,.678,1.454,1.723,.028,0xd5b997,.047)
    })
 }
 for(const [x,w,y2,n] of [[0,1.892,12.493,3],[-3.082,.955,12.024,2],[3.082,.955,12.024,2]]){
    box(g,x,y+.381,-.256,w+.062,y2-y-.929,1.204,apricot,1)
    fret(g,x,y2,w+.039,n)
    middle(g,()=>{
       row(n+1,w/(n+1),u=>F(g,x+u,10.719,.359,.019,y2-11.365,tint(peach,1.013),1))
       bead(g,x,y2-.614,.408,w+.018,.047,.082,brickRed)
    })
 }
}
function entablature(g){
 const outline=(u,v,s)=>[[-u,-.107],[-u,v-s],[-u+s,v],[u-s,v],[u,v-s],[u,-.107]]
 g.slab([outline(1.924,1.845,.536)],3.652,.145,stone,STONE)
 g.slab([outline(1.984,1.926,.584)],3.754,.114,shadow,STONE)
 g.slab([outline(1.993,1.943,.582)],3.833,.872,cap,STONE)
 g.slab([outline(2.031,1.986,.603)],4.648,.159,0xd8c6ae,STONE)
 g.slab([outline(1.925,1.865,.537)],4.792,.051,0x95877b,STONE)
 for(const s of BOTH){
    const mark=s>0?'新':'齋'
    g.sign(mark,s*.463+.021,4.189,1.971,.56,.59,0x877765)
    g.sign(mark,s*.463,4.218,1.994,.546,.579,0x3e3431)
    middle(g,()=>{
       F(g,s*1.311,3.861,1.956,.017,.753,0xa99585,STONE)
       g.flat(s*.687,4.855,1.037,.027,1.451,0x796b5e,0,STONE)
    })
 }
}
function porch(ctx,g){
 const h=.644
 const door=rect(0,.141,2.272,3.602)
 reveal(g,door,0,.861,honey,STONE)
 pane(g,0,h,-.736,2.211,3.011,{wood:iron,high:.736,t:.09,bars:1,dim:.284,glass:0x48616c})
 trim(g,0,h-.032,-.672,2.252,3.149,.13,iron,.087,IRON)
 // Two dark stiles, two pull rods. Behind these the doors are glass.
 for(const s of BOTH){
    middle(g,()=>{
       g.cyl(s*.092,h+.913,-.556,.026,.028,.741,0xc2a673,6,IRON)
       for(const y of [h+.933,h+1.611])g.beam([s*.092,y,-.59],[s*.092,y,-.707],.027,0xc19d73,5,IRON)
    })
    B(g,s*1.799,.112,.131,1.327,4.453,.586,cap,.04)
    B(g,s*1.795,.067,.142,1.402,1.332,.649,stone,.024)
    B(g,s*1.793,1.315,.164,1.422,.141,.656,0xcdbaa4,.023)
    B(g,s*1.199,.403,.138,.381,3.212,.749,0xd6c5aa,.021)
    B(g,s*1.054,.538,.144,.168,2.993,.477,shadow,.016)
    B(g,s*1.787,4.464,.136,1.384,.142,.649,0xe3d3bd,.018)
    middle(g,()=>{
       trim(g,s*1.846,.463,.48,.446,.759,.05,0xa89884,.067)
       trim(g,s*1.846,.484,.496,.357,.617,.04,0xd5c3ad,.029)
       F(g,s*1.91,3.439,.441,1.046,.017,shadow,STONE)
       box(g,s*2.627,3.263,.193,.193,.359,.182,iron,IRON)
       B(g,s*2.627,3.324,.276,.169,.276,.114,0xe5cfab,.02,GLASS)
    })
 }
 B(g,0,3.394,.107,2.772,.214,.863,0xdbc4a2,.021)
 B(g,0,3.563,.156,3.416,.138,.843,stone,.018)
 entablature(g)
 lamp(ctx,g,0,3.222,.664,.608)
 g.threshold(0,.382,2.294,1.564,0,3.403)
 B(g,0,.107,.519,4.194,h-.106,2.955,cap,.031)
 g.flat(0,h+.009,.064,2.159,1.034,0x923e36,0,STONE)
 for(let i=0;i<3;i++){
    const X=4.714+i*.654,Y=h-(1+i)*.162,Z=2.193+i*.362
    B(g,0,.144,Z,X-.063,Y-.133,.447,stone,.021)
    B(g,0,Y,Z,X,.16,.439,0xd2bfa9,.022)
    close(g,()=>row(i+2,X/(i+3),x=>g.flat(x,Y+.165,Z,.021,.368,0x9e8d7d,0,STONE)))
 }
}
export function xinPortal(ctx,g){
 const w=9.138,windows=[]
 for(const y of [y2,y3])windows.push([0,y,1.623,1.908])
 for(const s of BOTH)for(const y of [y1,y2,y3])windows.push([s*3.162,y,1.111,1.908,y===y1?{grille:true}:undefined])
 elevation(g,w,.074,top-.1,peach,windows,[rect(0,.141,2.272,3.602)],hallSash)
 lintels(g,windows,0xa35d43,true)
 for(const s of BOTH){
    g.frame(s*3.362,0,0,()=>{
       plinth(g,2.418,.681,stone)
       course(g,2.423,1.104,0xc3a386)
    })
    // Shallow brick risers end precisely at the top-floor sill band.
    bead(g,2.547*s,1.425,.099,.238,8.804,.226,0xba704f,1)
    F(g,2.657*s,1.445,.114,.041,8.763,0xb76845,1)
    // The centre stands out by half a brick.
    box(g,4.529*s,.149,-.114,.117,10.182,.284,peach,1)
 }
 porch(ctx,g)
 crown(g)
}
