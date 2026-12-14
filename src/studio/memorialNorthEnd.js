// The return into the shaded court carries a slender blue-glass bay.
// Three brick blades divide the glazed centre into four unequal strips.
// At the other end of the long block the bridge hides most of this motif.
import {
 PI,Q,BOTH,row,tint,pick,vary,far,middle,close,box,B,F,bead,port,rect,
 face,reveal,trim,flecks,lamp,plinth,plenum,plumbing,nameplate,brick,IRON,STONE,DARK,GLASS
} from './memorialBrick.js'
import {brickRed,copper,lightRed,deepRed,pale,stone,ash,smoke,iron,
        faceY,crown,deck,foundation} from './memorialNorthBays.js'

const azure=[0x5c7884,0x7392a0,0x577585,0x76909c,0x7294a6]
function rib(g,x,w=.479,base=.564,top=16.148){
 box(g,x,base,.078,w,top-base,.476,copper,brick)
 box(g,x,top-.566,.086,w+.038,.686,.536,stone)
 middle(g,()=>{
    bead(g,x,top-.274,.384,w+.089,.391,.281,pale)
    F(g,x-.042,base+.151,.322,.023,top-base-.969,deepRed,brick)
 })
}
function blue(g,x,w,n=1){
 row(n,w/n,(u,j)=>{
    for(let t=0;t<4;t++){
       const y=.389+t*3.881
       const C=vary(g,pick(g.rand,azure),.058),kind=g.rand()<.647?GLASS:DARK
       F(g,x+u,y,-.091,w/n+.017,3.917,C,kind)
       F(g,x+u,y+2.901,-.066,w/n+.016,.953,tint(C,.82),DARK)
       bead(g,x+u,y+2.869,-.012,w/n,.068,.114,iron,IRON)
       if(j)bead(g,x+u-w*.5/n,y,-.021,.063,3.904,.118,iron,IRON)
    }
 })
 for(let t=0;t<=4;t++){
    const Y=.409+t*3.881
    bead(g,x,Y,.034,w,.077,.176,iron,IRON)
    if(t<4)middle(g,()=>F(g,x,Y+1.226,-.017,w,.061,iron,IRON))
 }
 for(const s of BOTH)bead(g,x+s*w*.496,.397,.043,.078,15.966,.174,iron,IRON)
}
function channel(g,x,w,y=.753,dark=false){
 F(g,x,.629,-.127,w,faceY-.67,0x595c59,IRON)
 for(let j=0;j<4;j++){
    const Y=y+j*3.898
    F(g,x,Y,-.082,w,2.64,dark?0x374043:0x546773,DARK)
    bead(g,x,Y+2.543,.039,w,1.102,.189,j%2?smoke:0x787467,IRON)
    middle(g,()=>{
       if(dark)row(13,.186,t=>F(g,x,Y+1.181+t,-.047,w,.053,0x4d4c48,IRON))
       else bead(g,x,Y+1.138,.026,w,.076,.129,iron,IRON)
    })
 }
 for(const s of BOTH)box(g,x+s*(w*.5-.041),.561,.007,.087,15.778,.237,iron,IRON)
 box(g,x,.063,.009,w,.643,.194,stone)
 bead(g,x,faceY-.181,.051,w,.247,.223,pale)
}
function lobby(ctx,g,x,w){
 F(g,x,.219,.081,w,2.967,0x474e4e,DARK)
 row(4,w/4,(u,j)=>{
    trim(g,x+u,.208,.127,w/4-.019,2.684,.145,iron,.069,IRON)
    F(g,x+u,.246,.211,w/4-.125,.186,0x685c4f,IRON)
    if(j===1||j===2)B(g,x+u*.291,1.044,.271,.053,.81,.064,0xb0906a,.017,IRON)
 })
 box(g,x,2.976,.353,w+.441,.183,1.191,smoke,IRON)
 B(g,x,.043,.317,w+.535,.212,.813,stone,.024)
 for(const s of BOTH){
    box(g,x+s*w*.32,2.916,.681,.411,.06,.159,0xffeab6,6)
    lamp(ctx,g,x+s*w*.32,2.746,.667,.339,1)
 }
 g.threshold(x,.661,w,1.573,0,2.946)
}
export function courtTurn(ctx,g,A,D){
 port(g,A,D,w=>{
    const span=7.816
    blue(g,-2.948,2.134,2)
    blue(g,-.742,1.271)
    blue(g,.742,1.271)
    blue(g,2.948,2.134,2)
    for(const u of [-1.649,0,1.649])rib(g,u,.486,.547,15.896)
    for(const s of BOTH){
       const x=s*4.203,r=5.15
       box(g,x,.048,-.124,.507,faceY-.051,.563,copper,brick)
       channel(g,s*4.769,.659,.676,true)
       box(g,s*(r+w*.5)*.5,.031,-.122,w*.5-r+.127,faceY-.04,.586,brickRed,brick)
       box(g,s*(r+w*.5)*.5,.032,-.077,w*.5-r+.177,.709,.724,stone)
       box(g,s*(r+w*.5)*.5,faceY-.181,-.076,w*.5-r+.201,.248,.671,pale)
       F(g,s*2.92,.057,-.019,2.392,.576,smoke,IRON)
    }
    bead(g,0,15.917,.099,8.833,.487,.415,0x5c7078,DARK)
    box(g,0,16.368,.03,8.862,.109,.519,iron,IRON)
    lobby(ctx,g,0,3.119)
    // Low bench-like edge beneath the glass, visible in the completion shot.
    for(const s of BOTH){
       B(g,s*3.266,.125,.449,2.716,.363,.783,0xa28c71,.038)
       box(g,s*3.266,.454,.501,2.802,.108,.892,smoke)
    }
 })
}
export function endFace(g,A,D,opts={}){
 const {bridge=false,blocked=false,cells=3}=opts
 port(g,A,D,w=>{
    // A narrow central order, a compact shaft of glass to either side
    // and an unbroken brick return. No fictitious public door on the
    // bridge end.
    const body=bridge?7.286:7.214,offset=bridge?.563:0
    const p=body/cells
    row(cells,p,(u,j)=>{
       const x=u+offset
       F(g,x,.416,-.211,p+.013,15.858,0x804b38,brick)
       for(let i=0;i<4;i++){
          const Y=.716+i*3.811
          const W=p-.439
          const height=i===0?2.376:2.276
          const glass=rect(x,Y,W,height)
          const kind=bridge&&i!==3?DARK:g.rand()>.431?GLASS:DARK
          reveal(g,glass,0,.224,deepRed,brick)
          F(g,x,Y,-.172,W,height,blocked?0x3f4645:pick(g.rand,azure),kind)
          bead(g,x,Y+height,.064,p-.021,3.819-height,.451,copper,brick)
          bead(g,x,Y+1.119,-.042,W,.074,.192,iron,IRON)
          far(g,()=>bead(g,x,Y+height-.076,-.071,W,.079,.129,iron,IRON))
          if(blocked)middle(g,()=>row(9,.215,t=>F(g,x,Y+1.196+t,-.089,W-.029,.053,smoke,IRON)))
       }
    })
    row(cells+1,p,u=>rib(g,u+offset,.464,.603,15.239))
    for(const s of BOTH){
       const W=w*.5-body*.5-s*offset-.248
       if(W<.1)continue
       const x=offset+s*(body*.5+.219),k=W>2.146?.913:0
       if(k)channel(g,x+s*k*.5,k,.743,bridge)
       const x2=x+s*(W+k)*.5
       box(g,x2,.018,-.137,W-k+.147,faceY-.021,.487,brickRed,brick)
       box(g,x2,faceY-.182,-.105,W-k+.171,.248,.553,pale)
       if(W>2.861)flecks(g,x2,.682,.112,W-k,15.361,brickRed,[],.053)
    }
    plinth(g,w,.71,stone,.078)
    box(g,offset,15.472,-.05,body+.442,1.086,.486,brickRed,brick)
    box(g,offset,16.492,-.037,body+.48,.171,.581,pale)
 })
}
export function rear(g,A,D,n=3,blank=false){
 port(g,A,D,w=>{
    if(blank){
       F(g,0,.053,0,w,faceY-.053,copper,brick)
       row(n,(w-1.388)/n,x=>plenum(g,x,11.994,.09,1.993,1.362,5))
       row(n+1,(w-1.412)/n,x=>rib(g,x,.466,.682,15.886))
    }else{
       const holes=[],p=(w-1.175)/n
       row(n,p,(x,j)=>{
          for(const s of BOTH)for(let t=0;t<4;t++){
             const u=x+s*p*.147,y=1.217+t*3.738,W=Math.min(p*.253,1.331),h=2.114
             const glass=rect(u,y,W,h)
             holes.push(glass)
             reveal(g,glass,0,.222,deepRed,brick)
             F(g,u,y,-.209,W,h,0x65767c,g.rand()>.392?GLASS:DARK)
             bead(g,u,y+1.147,-.119,W,.089,.143,iron,IRON)
             middle(g,()=>trim(g,u,y,-.141,W,h,.115,iron,.065,IRON))
          }
       })
       face(g,rect(0,.064,w,faceY-.064),holes,0,copper,brick)
       row(n+1,p,u=>rib(g,u,.663,.607,16.035))
       row(n,p,x=>bead(g,x,15.116,.04,.137,1.237,.161,lightRed,brick))
    }
    plinth(g,w,foundation,stone)
    box(g,0,faceY-.139,-.159,w+.081,.198,.51,pale)
    plumbing(g,w*.5-.282,.081,.259,faceY-.318,ash)
 })
}
