// The white house at the lane bend. Narrow cream reveals have their
// own rough stone bases. The dark terrace has a long service strip at west.
import {buildings,k,level,row,wall,workshop,sides,sidesOf,slab,skin,top,bead,Q,rainpipe,
        porchLight,nameplate} from './westlabsKit.js'
import {sash,cupboard,apron,pieces,margin,lintelledEntry,splayedSteps,coping} from './westlabsBricks.js'
import {chimney,condenser,rollRoof,feed,blower} from './westlabsIron.js'
import {register} from './stacksScreen.js'
import {tub} from './westlabsReading.js'
import {creeper} from './stacksIvy.js'

export const officeSite=buildings[542],shedSite=buildings[587]
const white=0xeee6cf,shade=0xd4c8b5,grey=0xa69c8d,cold=0x586560,roof=7.233,cap=7.793
function officeDoor(ctx,g){
 const W=2.774,y=.542
 const cut=lintelledEntry(ctx,g,W,2.615,'',{n:4,stone:0xe6dbc3,depth:.379,wood:0x54483c,
         power:.332,cap:.269,roof:1.911,y,pier:.171,lamps:false})
 splayedSteps(g,4.116,y,1.829,2,0xb6af9f)
 for(const s of sides){
    const x=s*1.742
    slab(g,x,.535,1.506,.245,2.947,.283,0xebe1cf)
    slab(g,x,.528,1.512,.357,.463,.398,0xb3a993)
    slab(g,x,.979,1.512,.386,.102,.429,0xdbd0ba)
    slab(g,x,3.195,1.514,.319,.217,.327,0xd3c6ac)
    slab(g,x,3.357,.777,.395,.196,1.984,0xcdc3a9)
    porchLight(ctx,g,x,2.729,1.616,.721,.204)
 }
 slab(g,0,3.42,.899,4.304,.219,2.083,shade)
 slab(g,0,3.622,.897,4.432,.121,2.236,white)
 slab(g,0,3.741,.899,4.475,.056,2.293,0xada698)
 top(g,0,3.805,.937,4.313,2.121,0x938d80,k.slate)
 nameplate(g,0,3.266,2.086,'资产管理处',2.81,.524,0x455754,0xffeab7)
 nameplate(g,2.232,1.743,.082,'清华大学',.784,.402,0xb09160,0x493f34)
 tub(ctx,g,-1.779,.551,.682,.828,'apricot')
 tub(ctx,g,1.77,.551,.716,.842,'rose')
 return cut
}
function awning(g,w,h,amount){
 const d=.391+amount*.514,dy=.313+.482*amount
 const paint=0x57726a,trim=0xd6c6a6
 const prism=(x,t)=>[x,h-t*dy,.053+t*d]
 level(g,184,()=>{
    g.quad(prism(-w*.5,1),prism(w*.5,1),prism(w*.5,0),prism(-w*.5,0),paint,k.wall)
    bead(g,0,h-.052,.117,w+.119,.098,.169,0x61574c,k.metal)
    skin(g,0,h-dy-.128,d+.054,w,.13,0x50685d,k.wall)
 })
 level(g,84,()=>{
    row(5,w/5,x=>{
       const p=(u,t)=>[u,h-t*dy+.008,.059+t*d]
       g.quad(p(x-.042,1),p(x+.042,1),p(x+.042,0),p(x-.042,0),trim,k.wall)
       skin(g,x,h-dy-.127,d+.061,.081,.127,trim,k.wall)
    })
    for(const s of sides)g.beam([w*.473*s,h-.816,.026],[w*.473*s,h-dy,d+.06],.019,cold,4,k.metal)
 })
}
function outer(ctx,g,w,i){
 const holes=[],spaces=[]
 function win(x,d=1.683,opts={}){
    const {shade=cold,columns=3,sun=false}=opts
    for(let j=0;j<2;j++){
       const y=1.262+3.367*j,h=j===0?1.895:1.977
       holes.push(sash(g,x,y,d,h,{shade,cols:columns,rows:3,light:j?.415:.237,
          depth:.221,sill:0xc8bea7,blind:.467,stool:.104}))
       level(g,184,()=>{
          slab(g,x,y+h+.036,-.029,d+.401,.098,.413,0xdcd6c5)
          for(const s of sides)bead(g,x+s*(d*.5+.056),y-.049,.013,.112,h+.121,.095,0xe7dcc8)
       })
       if(j&&sun)g.frame(x,0,0,()=>awning(g,d+.183,y+h+.093,g.rand()))
    }
 }
 function pipe(x){rainpipe(g,x,.136,.326,roof-.372,0,0x8b887d)}
 if(i===0){
    row(3,3.023,x=>win(x,1.906,{sun:x<.1}))
    pipe(-4.644)
    condenser(ctx,g,1.522,.451)
    condenser(ctx,g,1.522,4.371)
 }else if(i===1){
    for(const y of [2.541,5.146])holes.push(sash(g,.327,y,1.382,1.269,{shade:cold,cols:2,rows:2,light:.347}))
 }else if(i===2){
    const x=-4.837
    g.frame(x,0,0,()=>{
       const cut=officeDoor(ctx,g)
       holes.push({...cut,outline:cut.outline.map(([u,v])=>[u+x,v])})
       const up=sash(g,0,4.617,2.436,2.014,{cols:4,rows:3,shade:cold,light:.68,sill:0xd3cbb9})
       holes.push({...up,outline:up.outline.map(([u,v])=>[u+x,v])})
    })
    spaces.push([x,3.172])
    row(3,3.106,u=>win(u,1.835,{sun:u>1.091}),2.462)
    pipe(6.881)
    condenser(ctx,g,4.018,.446)
 }else if(i===3){
    row(4,3.014,(u,j)=>win(u,1.883,{sun:j<2}))
    pipe(-6.284);pipe(6.221)
    condenser(ctx,g,0,3.196)
    condenser(ctx,g,-3.031,.401)
 }else if(i===4){
    const x=7.722
    for(const y of [-10.828,-7.847,-4.84,-1.771,1.314,4.584,10.861])win(y,1.774)
    holes.push(cupboard(g,x,.303,1.926,2.614,0x657067))
    holes.push(sash(g,x,4.634,1.671,1.926,{cols:3,rows:2,shade:cold}))
    slab(g,x,.073,.336,2.321,.226,.694,grey)
    spaces.push([x,2.112])
    porchLight(ctx,g,x+1.191,2.01,.063,.778,.201)
    g.threshold(x,.612,1.93,1.267)
    for(const u of [-9.312,2.905,9.271])pipe(u)
    for(const u of [-6.345,-.207,6.178])condenser(ctx,g,u,.239)
 }else{
    row(5,3.091,x=>win(x,1.724,{sun:x>1.7}))
    pipe(-7.953);pipe(7.933)
    for(const u of [-4.651,4.634])condenser(ctx,g,u,.249)
    for(const u of [-1.557,4.637])condenser(ctx,g,u,4.697)
    nameplate(g,1.497,1.827,.041,'资产管理处',1.126,.427,0x3f4d51)
 }
 wall(g,w,roof+.011,.165,holes,white,k.wall)
 pieces(g,w,spaces,span=>apron(g,span,.75,grey,1.487))
 slab(g,0,3.853,-.056,w+.056,.18,.343,0xe0d5c1)
 bead(g,0,4.024,.02,w+.132,.094,.358,0xf5efdc)
 bead(g,0,6.897,-.014,w+.232,.151,.432,0xcdc2ad)
 slab(g,0,7.032,-.014,w+.368,.184,.529,0xeee7d8)
 slab(g,0,7.172,-.117,w+.047,cap-7.171,.286,shade)
 coping(g,w,cap,white)
 level(g,146,()=>{
    for(const s of sides)bead(g,s*(w*.5-.196),.786,-.038,.284,6.145,.213,0xe4dac8)
    skin(g,0,.913,.026,w-.071,.039,0xc4bda8,k.stone)
 })
}
function officeRoof(ctx,g){
 const ring=officeSite.rings[0]
 g.slab([ring],roof-.164,.169,0x847a6d,k.slate)
 rollRoof(g,-12.534,12.486,-8.493,4.61,roof+.023,0x8d8a7c,.982)
 rollRoof(g,-12.481,-2.83,4.586,8.461,roof+.021,0x938c82,.938)
 const x=-8.429,z=-1.327,W=4.346,D=7.212
 slab(g,x,roof+.021,z,W,1.327,D,0xd3c6af)
 slab(g,x,roof+1.341,z,W+.207,.19,D+.211,white)
 rollRoof(g,x-.492*W,x+.492*W,z-.483*D,z+.477*D,roof+1.538,0x828073)
 register(g,x,roof+.41,z+D*.5+.019,3.282,.618,5)
 for(const u of [-.519,2.511])blower(ctx,g,u,roof+.069,-6.588,0,.951)
 feed(g,[[-6.419,-2.121],[-3.62,-2.121],[-3.62,-6.658],[2.416,-6.658]],roof+.332,.399,.344)
 for(const [u,v,s] of [[-10.823,6.731,.643],[-5.541,6.499,.418],[11.259,-6.863,.561],[10.728,2.721,.646]])chimney(ctx,g,u,roof+.058,v,s)
}
function officeIvy(ctx){
 const ivy=creeper(ctx,'Virginia creeper at the lane bend',officeSite,56821)
 ivy.frame(-7.664,8.812,0,()=>{
    ivy.runner([[-1.223,.514,.231],[-1.361,2.518,.517],[-1.513,3.703,.531],[-1.513,5.625,.339],[-1.581,6.632,.019]],.837,.194,.211)
    ivy.runner([[-1.382,2.972,.319],[-2.487,3.658,.281],[-4.169,3.751,.068]],.791,.166,.223)
 })
 ivy.frame(12.811,-1.941,-Q,()=>{
    ivy.runner([[3.139,.272,.191],[2.947,2.712,.491],[3.088,3.715,.451],[2.615,5.972,.194],[1.408,6.592,.031]],.869,.158,.156)
    ivy.runner([[3.087,3.633,.322],[4.562,3.991,.201],[5.834,4.261,.047]],.881,.178,.166)
 })
 ivy.emit()
}
export function office(ctx){
 const g=workshop(ctx,'White house',officeSite)
 sidesOf(g,[...officeSite.rings[0]].reverse(),(w,j)=>outer(ctx,g,w,j))
 officeRoof(ctx,g)
 g.emit()
 officeIvy(ctx)
}

// The nearly square roof north of the white house is conspicuously
// lighter. A pocket of shadow at the east edge suggests a shallow canopy.
export function records(ctx){
 const g=workshop(ctx,'Pale roof north of the office',shedSite),H=6.412,ring=shedSite.rings[0]
 const mortar=0xc8b9a0,iron=0x555e58
 sidesOf(g,[ring[3],ring[2],ring[1],ring[0]],(w,i)=>{
    const holes=[],voids=[]
    const unit=(x,d=1.869)=>{
       for(const y of [1.017,4.027])holes.push(sash(g,x,y,d,1.786,{shade:iron,cols:3,rows:2,sill:0xd8c6a9,depth:.188,blind:.296}))
    }
    const single=x=>{
       holes.push(cupboard(g,x,.291,2.159,2.308,0x4e635f))
       margin(g,x,.283,2.148,2.346,0xc2ae91,.127)
       voids.push([x,2.327])
       holes.push(sash(g,x,4.117,2.078,1.721,{shade:iron,cols:3,rows:2}))
       slab(g,x,.043,.356,2.789,.254,.817,grey)
       g.threshold(x,.602,2.161,1.238)
       porchLight(ctx,g,x+1.336,2.093,.163,.683,.202)
    }
    if(i===0){
       row(5,2.923,x=>unit(x))
       for(const x of [-4.396,4.396])condenser(ctx,g,x,.381,0,0,.822)
    }else if(i===1){
       for(const u of [-7.447,-4.454,4.34,7.421])unit(u,1.718)
       single(-1.649);single(1.681)
       g.box(0,2.781,1.091,8.173,.176,2.427,0x806c56,0,k.wood)
       slab(g,0,2.949,1.097,8.246,.096,2.487,0xc9b999)
       for(const x of [-3.837,0,3.831])slab(g,x,.108,2.026,.12,2.687,.118,0x645540,k.metal)
       level(g,146,()=>{
          row(13,.604,x=>slab(g,x,3.051,.981,.039,.042,2.291,0xe4d7bd,k.metal))
       })
    }else if(i===2){
       row(4,3.64,x=>unit(x,2.077))
       for(const x of [-3.678,3.678])condenser(ctx,g,x,3.863)
    }else{
       single(0)
       for(const x of [-7.211,-4.142,4.102,7.254])unit(x,1.731)
       slab(g,0,2.733,.661,2.966,.13,1.531,0xb8ad99)
       for(const x of [-5.618,5.643])condenser(ctx,g,x,1.474,0,0,.827)
    }
    if(i===1||i===3)for(const x of [-8.754,8.673])rainpipe(g,x,.108,.42,H-.338,0,0x7f7764)
    wall(g,w,H,.136,holes,mortar,k.wall)
    pieces(g,w,voids,s=>apron(g,s,.591,0xa8937e))
    slab(g,0,3.115,.006,w+.181,.191,.323,0xcbb191,k.brick)
    bead(g,0,3.282,.081,w+.274,.061,.358,0xe4d2b7)
    slab(g,0,6.142,-.02,w+.268,.192,.472,0xd3c09d)
    bead(g,0,6.331,.011,w+.187,.369,.412,0xbbac97)
    coping(g,w,6.669,0xe1d9c7,.577,.122)
 })
 g.slab([ring],H-.137,.231,0xb1aa94,k.slate)
 rollRoof(g,-7.815,7.812,-8.983,9.044,H+.104,0xc0b6a3,.873)
 chimney(ctx,g,-3.711,H+.144,.832,.433)
 const y=H+.127
 slab(g,4.742,y,-7.091,3.165,.231,1.536,0xb4a594)
 slab(g,4.742,y+.221,-7.091,3.324,.077,1.667,0x938875,k.metal)
 level(g,105,()=>row(7,.422,x=>bead(g,x,y+.308,-7.103,.033,.043,1.606,0xb2a294,k.metal),4.742))
 g.emit()
}
