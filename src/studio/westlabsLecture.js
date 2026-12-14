// The old School of Economics and Management lecture room at the
// northwest corner of Wennan. The older photographs show a dark metal
// glazed entrance, a tiled vestibule and one very large window opening.
import {buildings,k,wall,workshop,slab,skin,bead,top,level,row,rect,sides,Q,PI,vary,sidesOf,
        porchLight,nameplate,lamp,stairs,rainpipe,flags} from './westlabsKit.js'
import {sash,cupboard,apron,coping,margin,pieces} from './westlabsBricks.js'
import {condenser,rollRoof,chimney} from './westlabsIron.js'
import {register,entrance} from './stacksScreen.js'
import {creeper} from './stacksIvy.js'
import {tub} from './westlabsReading.js'

export const lectureSite=buildings[611]
const brick=0xa65b45,rose=0xb16a53,shade=0x834733,fawn=0xd9be99,
      chalk=0xe8d9bf,iron=0x4a403c,height=6.163,attic=6.594

function glassEntry(ctx,g){
 const y=.48,h=2.677,W=3.118,d=.863
 entrance(ctx,g,W,y,-d,4,h,.316)
 g.threshold(0,.566,W,1.914,0,y+h)
 for(const s of sides){
    const u=(W*.5+.212)*s
    slab(g,u,.137,-.248,.437,3.262,1.291,rose,k.brick)
    slab(g,u,.073,-.146,.519,.434,1.226,0x967057,k.granite)
    level(g,146,()=>{
       skin(g,u,y,.402,.426,2.821,0xb86c56,k.brick)
       bead(g,u,y+h-.089,.291,.494,.208,.359,0xaa5b48,k.brick)
       bead(g,u,y+h+.074,.273,.563,.099,.422,0x8b4e3c,k.brick)
    })
    slanted(ctx,g,s*2.811)
 }
 const w=4.421
 g.box(0,3.323,.284,w,.197,2.313,0xaa967f,0,k.stone)
 slab(g,0,3.501,.649,w+.111,.296,1.733,fawn)
 slab(g,0,3.762,.657,w+.189,.103,1.838,chalk)
 top(g,0,3.876,.653,w+.039,1.698,0x928b79,k.slate)
 level(g,146,()=>{
    row(4,.931,u=>{
       g.cyl(u,3.267,1.209,.091,.093,.067,iron,6,k.metal)
       g.cyl(u,3.264,1.209,.077,.077,.011,0xffdf99,6,k.lamp)
    })
    row(4,1.125,u=>skin(g,u,3.529,1.528,1.089,.251,vary(g,fawn),k.stone))
 })
 slab(g,0,.052,.174,4.396,.406,2.036,0xa8765c,k.stone)
 flags(g,-2.207,2.198,-.866,1.193,.467,0xb46748,.304,.304)
 stairs(g,0,.123,1.185,4.497,2,.176,.346,0xc3ae90)
 nameplate(g,-2.545,1.579,.079,'文南楼报告厅',1.017,.414,0x433d3c,0xe4c690)
 for(const s of sides)tub(ctx,g,s*1.932,.483,.7,.923,s>0?'apricot':'rose')
 return {outline:rect(0,y,W,h+.033),depth:d,far:0x40535a,lit:true}
}
function slanted(ctx,g,x){
 const stem=0x57463a
 slab(g,x,1.811,.087,.132,.472,.174,stem,k.metal)
 level(g,146,()=>{
    g.beam([x,2.174,.144],[x,2.271,.371],.034,stem,5,k.metal)
    g.cyl(x,2.091,.342,.157,.108,.111,stem,7,k.metal)
    g.cyl(x,2.031,.342,.112,.143,.071,0xffe8aa,7,k.lamp)
 })
 lamp(ctx,g,x,2.029,.48,.224)
}
function hallWindow(g,x,w,y,h,drawn=false){
 const sill=0xe1cfb0,pane=drawn?0x53718b:0x475f6f
 const opening=sash(g,x,y,w,h,{shade:iron,cols:4,rows:2,light:drawn?.168:.468,depth:.254,
      sill,frame:0,bars:0,blind:0,far:pane})
 level(g,184,()=>{
    const a=w*.5
    for(const s of sides){
       bead(g,x+s*(a+.103),y-.074,-.037,.217,h+.127,.287,0xad5e47,k.brick)
       const p=x+s*(a-.249)
       const curtain=drawn?.424:.263,tone=drawn?0x496986:0x698599
       skin(g,p,y+.062,-.223,curtain,h-.083,tone,k.wall)
       level(g,105,()=>{
          row(4,curtain/4,u=>skin(g,u,y+.059,-.219,curtain*.132,h-.092,vary(g,0x4c6281,.142),k.wall),p)
          bead(g,x+s*(a-.043),y-.023,-.137,.066,h,.169,iron,k.metal)
       })
    }
    slab(g,x,y+h,-.042,w+.581,.157,.46,fawn)
    bead(g,x,y+h+.151,-.012,w+.692,.077,.507,0xbc9f81)
    bead(g,x,y+h*.596,-.149,w,.073,.096,iron,k.metal)
 })
 return opening
}

function side(ctx,g,w,i){
 const holes=[],bays=[]
 const pillar=(x,tall=true)=>{
    const h=tall?height-.541:3.639
    slab(g,x,.492,.021,.421,h,.371,rose,k.brick)
    slab(g,x,.077,.011,.496,.614,.413,0x954d3b,k.brick)
    level(g,146,()=>{
       bead(g,x,h+.309,.076,.526,.169,.447,fawn)
       bead(g,x,.674,.046,.492,.101,.421,0x8c4838,k.brick)
       skin(g,x,.87,.217,.327,h-.676,0xb96850,k.brick)
    })
 }
 const pipe=x=>rainpipe(g,x,.148,.263,height-.386,0,0x795c4d)
 if(i===0){
    // The wall behind the speaker has three high ventilation grilles.
    const xs=[-3.933,0,3.936]
    for(const x of xs){
       register(g,x,3.726,.017,2.234,1.043,6)
       margin(g,x,3.726,2.234,1.044,rose,.143,.13)
    }
    for(const x of [-1.987,1.984])pillar(x)
    pipe(-5.279)
    for(const x of [-4.732,-3.071])condenser(ctx,g,x,.416,0,0,.959)
    slab(g,3.674,1.128,.172,.711,.876,.283,0x8e8d7d,k.metal)
    register(g,3.68,1.287,.319,.521,.468,4)
 }else if(i===1){
    for(const [x,d] of [[-4.671,3.047],[-1.369,2.794],[1.777,2.791]])holes.push(hallWindow(g,x,d,1.197,3.274,x< -2))
    pipe(-6.641)
    for(const x of [-2.982,.229,3.566])pillar(x)
    slab(g,5.598,.022,.394,2.907,3.359,1.026,shade,k.brick)
    slab(g,5.598,3.379,.403,3.123,.257,1.149,fawn)
    level(g,146,()=>{
       row(4,.669,x=>top(g,x,3.652,.438,.639,1.064,vary(g,0x797970),k.slate),5.596)
       g.frame(4.142,.489,Q,()=>{skin(g,0,1.217,.009,.812,1.311,0x43575f,k.dim);bead(g,0,1.211,.014,.051,1.317,.052,iron,k.metal)})
    })
 }else if(i===2){
    const x=-.478
    g.frame(x,0,0,()=>{
       const enter=glassEntry(ctx,g)
       holes.push({...enter,outline:enter.outline.map(([u,v])=>[u+x,v])})
       holes.push({...sash(g,0,4.177,3.812,1.161,{cols:6,rows:2,shade:iron,depth:.203,light:.36}),outline:rect(x,4.177,3.812,1.161)})
    })
    bays.push([x,4.033])
    for(const u of [-4.586,3.747]){
       holes.push(sash(g,u,1.568,1.172,3.506,{shade:iron,cols:2,rows:3,depth:.283,light:.326,frame:fawn,sill:chalk}))
    }
    pillar(-3.811);pillar(2.793)
    pipe(5.334)
 }else{
    const x=-4.821
    holes.push(cupboard(g,x,.302,2.197,2.554,0x675849))
    bays.push([x,2.447])
    margin(g,x,.291,2.204,2.592,rose,.187,.123)
    slab(g,x,.068,.381,2.724,.237,.806,0xac9d89)
    g.box(x,3.122,.417,2.922,.173,1.228,0xcab39a)
    top(g,x,3.304,.419,2.943,1.261,0xe1ccb3,k.stone)
    porchLight(ctx,g,x+1.398,2.264,.126,.836,.246)
    nameplate(g,-3.184,1.452,.251,'报告厅',.736,.348,0x574137,0xe9cb94)
    g.threshold(x,.578,2.197,1.214)
    register(g,x,4.017,.021,1.987,.938,6)
    for(const [x,w] of [[-1.657,2.371],[1.641,2.993],[4.919,2.648]])holes.push(hallWindow(g,x,w,1.323,3.276,x>3))
    for(const u of [-3.184,-.209,3.36])pillar(u)
    pipe(6.589)
 }
 wall(g,w,height,.119,holes,brick)
 pieces(g,w,bays,d=>apron(g,d,.659,0x9d806c))
 for(const s of sides)pillar(s*(w*.5-.212))
 slab(g,0,5.557,-.049,w+.142,.152,.359,0x984b3a,k.brick)
 slab(g,0,5.694,-.059,w+.427,.215,.532,0xceb695)
 bead(g,0,5.898,.031,w+.617,.149,.689,chalk)
 slab(g,0,6.034,-.126,w+.032,attic-6.033,.316,brick,k.brick)
 coping(g,w,attic,0xd8c9b0,.563,.129)
 level(g,146,()=>skin(g,0,5.49,.033,w-.079,.081,0x864330,k.brick))
}
function lights(g){
 // A shallow rooflight. The support frame rests on its own raised curb.
 const x=-.823,z=-.21,w=4.929,d=5.14,y=height+.038
 slab(g,x,y,z,w+.354,.264,d+.348,0xada48f)
 slab(g,x,y+.252,z,w+.201,.128,d+.203,iron,k.metal)
 g.frame(x,z,0,()=>{
    const p=(u,v)=>[u,y+.861-Math.abs(u)*.193,v]
    for(const s of sides){
       const X=w*.5*s,l=d*.5*s
       g.quad(p(0,-l),p(0,l),p(X,l),p(X,-l),s>0?0x7c8d82:0x6a7c7b,k.dim)
       g.tri(p(-X,l),p(X,l),p(0,l),0x7d7869,k.metal)
       slab(g,X,y+.299,0,.116,.159,d+.119,0x988e7d,k.metal)
       level(g,184,()=>{
          row(6,d/5,v=>g.beam(p(0,v),p(X,v),.043,0x897f70,5,k.metal))
          row(2,w/6,u=>{
             const r=u+s*w*.273
             g.beam(p(r,-l),p(r,l),.027,0xbcb4a2,4,k.metal)
          })
       })
    }
    bead(g,0,y+.826,0,.154,.106,d+.132,0xbcb5a4,k.metal)
 })
}
function ivy(ctx){
 const {runner,frame,emit}=creeper(ctx,'Report hall creeper',lectureSite,1884191)
 frame(0,5.97,0,()=>{
    runner([[-3.178,.031,.213],[-3.089,2.511,.432],[-2.971,4.571,.791],[-4.753,5.221,.676],[-6.934,5.378,.478]],.933,.166,.275)
    runner([[-3.131,3.611,.473],[-2.469,4.983,.587],[-1.117,4.847,.297],[.053,5.299,.057]],.917,.184,.293)
    runner([[-6.337,.489,.133],[-6.286,2.171,.431],[-6.324,4.626,.531],[-5.93,5.124,.141]],1.024,.161,.289)
 })
 frame(-7.094,0,Q,()=>{
    runner([[1.98,.018,.034],[2.177,2.173,.61],[1.812,4.627,.779],[2.62,5.012,.786],[4.863,5.077,.414],[5.894,4.404,.261]],1.006,.17,.299)
    runner([[1.899,3.043,.277],[.422,3.327,.491],[-.081,3.18,.573],[-1.016,2.536,.166]],.861,.181,.205)
 })
 frame(0,-5.967,PI,()=>{
    runner([[3.281,.022,.211],[3.481,2.737,.567],[3.226,4.672,.618],[4.341,5.239,.483],[5.447,4.951,.039]],.943,.176,.257)
    runner([[3.372,4.467,.332],[2.787,4.972,.571],[.369,5.114,.066]],.843,.196,.284)
 })
 emit()
}
export function lecture(ctx){
 const g=workshop(ctx,'Wennan lecture room',lectureSite)
 sidesOf(g,lectureSite.rings[0],(w,i)=>side(ctx,g,w,i))
 slab(g,0,height-.157,0,14.067,.167,11.789,0xa39985,k.slate)
 rollRoof(g,-6.852,6.858,-5.655,5.664,height+.014,0x9f9684,.981)
 lights(g)
 for(const x of [-5.792,-4.638])chimney(ctx,g,x,height+.061,-4.581,.473)
 g.emit()
 ivy(ctx)
}
