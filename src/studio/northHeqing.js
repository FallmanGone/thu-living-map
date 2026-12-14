// Heqingyuan, seen through the opening in the south row. A glazed pair,
// two brown railings, then a thin wall of apricot is the repeating unit.
import {PI,Q,duo,round,min,max,abs,level,from,row,rowOf,lip,skin,top,slab,bead,post,box,wall,
   tin,wood,stone,shade,tint,brass,steel,lead,ivory,pewter,boundary,clean,drop,sheet,coping,
   furnish,pad,kerb,stair,panel,ironRail,thicket,ribbon,verge,pot} from './northKit.js'
import {windowAt,vent,louver,door,glint,condenser} from './northJoinery.js'

const numbers=[552,545,553,546,547,556,544,557,555,548,550,549,554,551]
const sunny=[[2,5],[7],[3],[4],[3,2],[2,2],[4],[4],[4],[3,2],[6],[6],[5],[1,2,2]]
const back=[[5,2],[7],[3],[4],[3,2],[2,2],[4],[4],[4],[3,2],[6],[6],[5],[4,1]]
const first=3.377,rise=2.936,step=j=>j===0?.197:first+(j-1)*rise
const wallColors=[0xd9a373,0xe1aa77,0xe0a574,0xd99e6d,0xd89c6a,0xd8a478,0xd8a072,
  0xe1a873,0xd69d6c,0xd2a276,0xd69464,0xd19a73,0xdca879,0xdc9f69]
const foundation=0x896c5b,cream=0xddd2bf,linen=0xe6e0d2
const details=n=>{
 const floors=n>10?10:7,y=step(floors),high=n>10?3.813:n<3?2.482:3.462
 return {floors,y,high,parapet:y+.503,lift:y+high+.272}
}
export const heqingHeights=Object.fromEntries(numbers.map((id,j)=>[id,+details(j+1).lift.toFixed(3)]))

function machine(g,w,h,c){
 slab(g,0,0,0,w,h,3.416,c,wall)
 slab(g,0,h,0,w+.321,.176,3.659,0xc6bbab,stone)
 top(g,0,h+.193,0,w-.082,3.266,0xa09c8e,tin)
 for(const s of duo)g.frame(0,s*1.708,s>0?0:PI,()=>{
    skin(g,0,h-.913,.021,w*.628,.443,0x484949,shade)
    lip(g,0,h-.978,.129,w*.733,.107,.166,cream)
    level(g,105,()=>{
       for(const a of duo)skin(g,a*w*.29,h-.896,.043,.093,.417,linen,tin)
       row(3,.105,t=>lip(g,0,h-.72+t,.117,w*.61,.034,.128,lead,tin))
    })
 })
 level(g,146,()=>{
    for(const s of duo)slab(g,s*w*.5,h+.191,0,.135,.081,3.417,0xd5cdbe,tin)
    g.frame(w*.5,0,-Q,()=>{
       skin(g,.173,.021,.017,1.148,1.982,steel,tin)
       for(const a of duo)skin(g,.173+a*.516,.057,.041,.056,1.919,lead,tin)
       lip(g,.173,1.976,.228,1.314,.112,.26,cream)
       skin(g,.475,.867,.081,.168,.057,brass,tin)
    })
 })
}
function stack(ctx,g,n,X,w,{y,high}){
 const broad=n===7||n===10
 const d=[0,9.36,11.419,8.252,12.286,9.187,7.415,10.769,9.281,11.515,13.2,9.871,12.343,11.412,11.412][n]
 // A pale panel at the foot of each stair is visible from the river.
 // It is conspicuously lighter on the interior houses. The shafts cast
 // paired shadows to the north on the orthophoto.
 const C=n>10?0xb7b4a4:n<=2?0xa7a594:n===7||n===9?0xc4bda9:0xd5cbb4
 top(g,X,y+.029,-(d+1.011),w*.472,3.167,C,stone)
 const type=(n>10?'high':n<3?'low':'medium')+(broad?' wide':'')
 ctx.repeat('lift '+type,G=>machine(G,broad?3.49:2.845,high,broad?0xcdbba3:0xddd2bf),g,X,y,-d)
 for(const s of duo){
    const u=X+min(w*.258,4.18)*s
    vent(ctx,g,u,y,-d+.832,1.123)
    // The twin exhausts on the inner court stop short of the short return.
    if(n<7||n>10)vent(ctx,g,X+s*1.313,y,-4.257,.804)
    level(g,146,()=>{
       top(g,u,y+.027,-d+.757,1.752,1.627,0x68635e,tin)
       top(g,X+s*.883,y+.026,-d+2.332,1.743,.498,0xb3a995,stone)
       if(w>14.24&&s===-1){
         g.cyl(u-.34,y,-3.416,.139,.096,.553,0x787677,7,tin)
         g.cyl(u-.34,y+.475,-3.416,.193,.192,.118,0xbbae9b,7,stone)
       }
    })
 }
}
function archBoard(g,w,z,d,at,rise,flat,col){
 const count=w>6?18:10
 const arch=x=>at+rise*(1-(2*x/w)**2)
 for(let i=0;i<count;i++){
    const l=w*(i/count-.5),r=l+w/count,y=arch(l),Y=arch(r)
    const h=flat?at+rise+.443:y+.81,H=flat?h:Y+.81
    for(const k of [z,z-d]){
       g.quad([l,y,k],[r,Y,k],[r,H,k],[l,h,k],col,stone)
       level(g,146,()=>{
          const a=k===z?.047:-.047
          g.quad([l,y,k+a],[r,Y,k+a],[r,Y+.123,k+a],[l,y+.123,k+a],ivory,stone)
       })
    }
    g.quad([l,h,z],[r,H,z],[r,H,z-d],[l,h,z-d],tint(col,1.086),stone)
    g.quad([l,y,z],[r,Y,z],[r,Y,z-d],[l,y,z-d],0xb3a184,stone)
    level(g,105,()=>{
       g.quad([l,h-.114,z+.038],[r,H-.114,z+.038],[r,H,z+.038],[l,h,z+.038],linen,stone)
    })
 }
}
function entrance(g){
 door(null,g,0,0,.381,2.062,2.318,0x6d5342)
 archBoard(g,3.172,2.051,2.136,2.691,.381,false,0xe3d9c2)
 for(const s of duo){
    const x=s*1.537
    skin(g,x,2.697,1.019,0.124,.818,cream,stone)
    g.frame(x,1.008,-s*Q,()=>skin(g,0,2.685,0,2.056,.822,cream,stone))
    post(g,s*1.389,.371,.303,.231,2.417,.624,0xb4a48f,stone)
    lip(g,x*.91,2.51,.938,.307,.169,.943,cream)
 }
 slab(g,0,.037,1.06,3.248,.344,2.253,0xb19f88,stone)
 stair(g,0,.111,2.182,2.966,.27,.645,2,0xc5b398)
 level(g,146,()=>{
    for(const s of duo){
       slab(g,s*1.58,.292,1.154,.132,.253,2.167,0xb8a288,stone)
       g.beam([s*1.449,1.223,.673],[s*1.449,1.223,2.069],.041,steel,6,tin)
       g.beam([s*1.449,1.223,2.069],[s*1.449,.934,2.827],.041,steel,6,tin)
       for(const z of [.691,1.973,2.716])post(g,s*1.449,z<2?.37:.152,z,.071,.846,.071,steel,tin)
    }
    panel(g,1.157,1.323,.678,.425,.863,.146,0x49625e,tin)
    skin(g,1.157,1.567,.694,.296,.451,cream,tin)
    row(3,.124,v=>skin(g,1.161,1.548+v,.714,.187,.041,pewter,tin))
    top(g,0,.393,1.173,1.822,.837,0x785748,wood)
    row(3,.19,v=>top(g,0,.399,1.173+v,1.648,.057,0x916d47,wood))
 })
}
function portico(ctx,g,n,unit){
 ctx.repeat('unit arch',G=>{
    level(G,184,()=>entrance(G))
    level(G,-184,()=>{
       skin(G,0,.136,.113,2.198,2.643,0x5f5040,wood)
       lip(G,0,2.743,2.134,3.155,.86,2.159,cream,stone)
       top(G,0,.372,1.149,3.128,2.286,0xb09573,stone)
    })
 },g,0,0,0)
 glint(ctx,g,0,2.659,.474,.462)
 level(g,146,()=>{
    g.sign(n+'号楼',0,3.661,2.057,.973,.292,0x785439)
    g.sign(unit+'单元',0,3.315,2.057,.917,.275,0x70523e)
 })
}
function sunnyBay(ctx,g,x,k,w,n,o){
 const {y,floors}=o,low=step(floors-1)
 const narrow=w<14.84,bore=narrow?3.105:3.718
 const width=2*bore+.148,D=1.359
 // Set the top floor back to make a narrow terrace, distinct from the lift.
 bead(g,x,.054,D*.5,width,low-.093,D,0xd4cbbb,wall)
 skin(g,x,.041,D+.013,width,.39,foundation,stone)
 lip(g,x,low-.144,D+.199,width+.205,.194,D+.226,cream)
 top(g,x,low+.055,D*.5,width-.086,D-.042,0xb8afa0,stone)
 bead(g,x,low+.036,.199,width-.049,y-low-.037,.441,0xe1d8c4,wall)
 lip(g,x,y-.014,.481,width+.108,.221,.572,linen)
 if(n>2){
    const base=y+.131
    for(const t of duo)g.frame(x+t*width/2,-1.074,t*Q,()=>{
      lip(g,0,base-.095,.091,2.965,.238,.151,cream,stone)
    })
    lip(g,x,y+.065,.339,width+.091,.24,.419,linen)
    top(g,x,y+.031,-1.202,width-.157,2.684,n>10?0xb3b096:0xb6b09e,stone)
 }
 for(const s of duo){
    g.frame(x+s*width*.5,D*.5,-s*Q,()=>{
       for(let j=0;j<floors-1;j++)windowAt(ctx,g,'ventilator',0,step(j)+.813,0,.18)
    })
    const X=x+s*w*(w>17?.343:.358)
    const edge=x+s*(width*.5+.073)
    level(g,184,()=>skin(g,edge,.423,.127,.104,low-.421,cream,tin))
    for(let j=0;j<floors;j++){
       const topmost=j===floors-1,at=step(j)
       windowAt(ctx,g,narrow?'narrow':'sun',x+s*bore/2,at+(topmost?.217:.383),topmost?.416:D,.483)
       if(topmost)continue
       windowAt(ctx,g,'wing',X,at+.856,.009,.61)
       louver(ctx,g,X,at+.122,.022,j)
    }
    drop(g,x+s*(w*.5-.374),.108,low+.237,0xcabfa7)
 }
 skin(g,x,.399,D+.133,.196,low-.443,linen,tin)
 level(g,267,()=>{
    for(let j=0;j<floors-1;j++)lip(g,x,step(j)+.201,D+.124,width+.16,.136,.173,linen)
 })
 level(g,146,()=>{
    for(const s of duo)skin(g,x+s*(width/2-.067),.436,D+.14,.132,low-.478,cream,stone)
    ironRail(g,x,D+.009,width,0,low+.06,.527,0x696055)
 })
 stack(ctx,g,n,x,w,o)
}
function kitchen(ctx,g,x,k,w,n,o,idx){
 const {floors,y}=o
 const b=2.786,D=1.111,X=3.071
 for(const s of duo){
    bead(g,x+s*X,.093,D*.5,b,y-.119,D,0xd8cdb9,wall)
    skin(g,x+s*X,.066,D+.026,b,.425,foundation,stone)
    lip(g,x+s*X,y-.133,D+.112,b+.223,.273,D+.16,linen)
    const end=x+s*(X+.5*b)
    for(let j=0;j<floors;j++){
       const at=step(j),outside=x+s*(w*.5-1.474)
       windowAt(ctx,g,'kitchen',x+s*X,at+.604,D,.461)
       windowAt(ctx,g,'wash',outside,at+.914,0,.48)
       if(g.rand()<.361)condenser(ctx,g,outside+.22*s,at+.203,.258,.843)
       level(g,184,()=>lip(g,x+s*X,at+.25,D+.109,b+.056,.117,.174,linen))
    }
    g.frame(end,D*.5,-s*Q,()=>{
       for(let j=0;j<floors;j++)skin(g,0,step(j)+.636,.024,.848,1.955,0x5d7172,shade)
       level(g,146,()=>{
          for(let j=0;j<floors;j++)skin(g,0,step(j)+1.981,.041,.89,.068,linen,tin)
       })
    })
    drop(g,x+s*(w*.5-.295),.105,y-.065,0xcfc3ac)
 }
 skin(g,x,first+.074,.024,3.291,y-first-.068,0xcba989,wall)
 for(let j=1;j<floors;j++)windowAt(ctx,g,'stair',x,step(j)+.684,.035,.289)
 g.frame(x,0,0,()=>portico(ctx,g,n,idx+k+1))
}
function gable(ctx,g,w,n,o,side){
 const {floors,y}=o,X=-w*.243*side
 for(let j=0;j<floors;j++)windowAt(ctx,g,'end',X,step(j)+1.039,0,.222)
 if(w>12.9&&n%3!==2)for(let j=1;j<floors-1;j++)windowAt(ctx,g,'wash',w*.041*side,step(j)+.945,0,.281)
 const mark=w*.284*side
 level(g,184,()=>{
   panel(g,mark,6.545,.124,2.192,1.043,.135,0xf2e6d4,tin)
   skin(g,mark-.363,6.596,.138,1.389,.928,0x465968,tin)
   g.sign('清华大学',mark-.371,7.258,.146,1.206,.343,ivory)
   g.sign('荷清苑',mark-.374,6.846,.146,1.221,.362,ivory)
   g.sign(String(n),mark+.692,7.069,.144,.559,.684,0xab4431)
 })
 if([4,7,9,10,12,13].includes(n)&&side<0)ctx.ivy.cover(g,min(w*.419,6.41),.431,7.632,
    [[mark,6.4,2.85,1.4]],{x:-.038*w,grade:.883,amount:(x,y)=>.972-y*.069,depth:.148})
}
function apartment(ctx,g,b){
 const n=numbers.indexOf(b.i)+1,o=details(n),{floors,y}=o
 const raw=b.rings[0]
 const r=n===8?[raw[0],raw[1],raw[2],raw[6]]:clean(raw,n===1?.296:n===6?.172:.087)
 const col=wallColors[n-1],cap=step(floors-1)
 sheet(g,[r],y,n>10?0x918b7d:0x938f83)
 let a=0,v=0,unit=0
 boundary(g,r,(w,j,c,s)=>{
    const south=c>.82&&w>12.74,north=c<-.82&&w>12.74
    skin(g,0,.007,0,w,first-.007,foundation,wall)
    skin(g,0,first,0,w,cap-first,col,wall)
    skin(g,0,cap,0,w,y-cap+.127,cream,wall)
    lip(g,0,first-.215,.131,w+.182,.223,.179,0xdacbb6)
    coping(g,w,y-.134,linen,.378,.105,.637)
    lip(g,0,y-.268,.229,w+.196,.151,.263,0xdacfb9)
    level(g,184,()=>{
       for(let i=1;i<=4;i++)skin(g,0,i*.638,.036,w,.039,0x685246,stone)
       for(let i=2;i<floors;i++)skin(g,0,step(i)-.094,.021,w,.147,tint(col,1.068),wall)
       lip(g,0,.016,.087,w,.317,.104,0x746458)
    })
    if(south){
       const count=sunny[n-1][a++]||max(1,round(w/15.72))
       rowOf(count,w,(x,k,t)=>sunnyBay(ctx,g,x,k,t,n,o))
       hedgeBase(ctx,g,w,n)
    }else if(north){
       const count=back[n-1][v++]||max(1,round(w/15.72))
       rowOf(count,w,(x,k,t)=>kitchen(ctx,g,x,k,t,n,o,unit))
       behind(ctx,g,w,count,n)
       unit+=count
    }else if(w>9.565&&abs(s)>.83){
       gable(ctx,g,w,n,o,s>0?1:-1)
       pad(ctx,g,0,.421,w+.416,.863,0xa69682,.117,8)
    }
 })
 if(n===8)wing(ctx,g,raw)
}
function wing(ctx,g,r){
 const ring=[r[3],r[4],r[5],r[6]],y=4.156
 sheet(g,[ring],y,0x898579)
 boundary(g,ring,(w,j)=>{
    if(j===3)return
    skin(g,0,.0,0,w,y,0xd3ba9b,wall)
    lip(g,0,3.657,.31,w+.317,.233,.453,ivory)
    coping(g,w,y-.183,cream,.302,.063,.389)
    skin(g,0,.015,.029,w,.641,foundation,stone)
    const n=w>35?11:4
    rowOf(n,w,(x,k)=>{
       if(k===3&&j===0){
          door(ctx,g,x,0,.261,2.687,2.693,steel,true)
          box(g,x,3.089,.749,3.963,.229,1.928,linen,stone)
          glint(ctx,g,x,2.976,.587)
          pad(ctx,g,x,.869,3.88,1.961,0xbfb49f,.258)
          stair(g,x,.112,1.82,3.571,.149,.362,1)
          pad(ctx,g,x,2.863,3.622,1.488,0xbba68d,.113)
       }else windowAt(ctx,g,'study',x,1.021,0,.364)
    })
    pad(ctx,g,0,1.136,w+.274,2.35,0xbca98f,.107)
 })
 vent(ctx,g,-21.7,y,20.75,1.546)
 vent(ctx,g,-20.31,y,-7.14,1.214)
}
function hedgeBase(ctx,g,w,n){
 pad(ctx,g,0,.891,w+.572,1.831,0x9e9181,.108,8)
 const r=g.rand,s=n%3===0?-1:1
 thicket(ctx,g,[[-w*.478,2.384,.761],[-w*.376,2.621,1.367],[-w*.15,2.123,.817],[w*.051,2.471,1.168]],n,1.105)
 thicket(ctx,g,[[w*.096,2.36,1.167],[w*.31,2.472,.831],[w*.484,2.336,1.259]],n+2,1.103)
 ribbon(ctx,g,[[-w*.422,3.246,1.041],[-w*.318,3.513,1.158],[-w*.183,3.102,.891]],n+1,.603)
 if(w>27)verge(ctx,g,s*w*.287,3.427,s*.251,.816+.224*r(),n,true)
 kerb(g,0,1.818,w+.292,0,.055,.137,0xa89985)
}
function behind(ctx,g,w,count,n){
 const L=w+.322,y=.114
 pad(ctx,g,0,2.406,L,4.879,0xb0a18e,y)
 // Stagger the bicycle pockets. Set the rose beds back between stair doors.
 rowOf(count,w,(x,j,p)=>{
    const s=(j+n)%2===0?1:-1
    const t=x+s*p*.297,other=x-s*p*.287
    pad(ctx,g,other,1.676,p*.317,1.171,0x795339,.197,5)
    thicket(ctx,g,[[other-p*.123,1.627,.826],[other+p*.135,1.706,.777]],n+j,.859,.19)
    ctx.line(g,['rose','hosta','rose'],.582,[[other-p*.139,2.12,.934],[other+p*.141,2.134,.813]],.171,.189)
    kerb(g,other,2.273,p*.321,0,y,.149,0xc1b594)
    if((n+j)%4===1){
       furnish(ctx,g,'bench',t,1.93,0,y,0,true)
       if(p>14.21&&ctx.passable(g,t-s*1.829,1.931,.357))pot(ctx,g,t-s*1.829,1.931,y,.925,'lilac')
    }else furnish(ctx,g,'park',t,2.422,0,y,p>15?5:4,true)
    if((n+j)%4===2)furnish(ctx,g,'bin',x-s*2.163,2.293,0,y,0,true)
    if((n+j)%3===1)furnish(ctx,g,'lamp',x+s*(p*.5-.52),2.131,0,y,.922,true)
 })
}
export function heqing(ctx,ids=numbers){
 for(const id of ids)ctx.draw(id,apartment)
}
export {archBoard}
