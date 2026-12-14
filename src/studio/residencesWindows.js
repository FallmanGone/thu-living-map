// The broad light over a casement, a low cast sill, a few roller blinds
// and the ribs on the balcony apron are based on the campus housing albums.
import {PI,Q,duo,row,level,slab,skin,top,bead,post,segment,lip,tint,brick,zinc,lit,wood,glass,
        stone,roof,render,green,flower,iron,ash,putty,ink,choose,vary,round,min,max,cos,sin} from './residencesKit.js'

const sky=[0x394f64,0x386a75,0x3e5561,0x96b6bb,0x8b9381,0x354465,0x8eacb7,0x303e49]
const reed=[0xb4896f,0xd6c9a9,0xa4bda5,0xe2c49e,0xd7d2c3,0x739b93,0xb6847d]
const metal=[0xe3dbca,0xf1e8d5,0xe7e0d6,0xcfcabb,0xe0d3c0,0xb5a589,0xaba795]
const cloth=[0x9a4141,0xe4cab2,0x7898aa,0xf4dfbb,0x617e84,0xda9072,0xbbaac8]

// Unlit rooms keep a blend of sky and partly closed blinds. All panes of a
// lit room share one random swatch so the renderer chooses the same light.
export function pane(g,x,y,z,w,h,c,prob=.37){
 const r=g.rand
 const on=r()<prob,dye=c||vary(r,choose(r,sky),.135)
 skin(g,x,y,z,w,h,dye,on?lit:glass)
 const cut=r()
 if(cut<.493){
    const side=r()<.5?1:-1,q=w*(.122+.366*r())
    const tone=choose(r,reed)
    level(g,146,()=>{
      const cloth=cut<.179
      skin(g,x+side*(w-q)*.5,y,z+.008,q,h,tone,cloth?wood:glass)
      if(cut<.23)skin(g,x-side*(w*.5-q*.225),y,z+.008,q*.45,h,tint(tone,.927),cloth?wood:glass)
      if(cloth&&q>.44)for(const t of [.147,.383,.851]){
         skin(g,x+side*(w*.5-q*t),y,z+.011,.061,h,tint(tone,.824),wood)
      }
    })
 }else if(cut>.847){
    const depth=h*(.16+.43*r())
    level(g,146,()=>skin(g,x,y+h-depth,z+.008,w,depth,choose(r,reed),cut>.946?wood:glass))
 }
}

// Jamb returns go inside the wall. The chalk line between frame and dark
// recess stays at all scales, the moving leaves and putty fillets do not.
export function casement(g,x,y,z,w,h,{frame,steps=2,prob=.38,base,stair=false,side=false,box=false}={}){
 const r=g.rand
 const dye=frame||choose(r,metal)
 const p=z-.143,m=side?.072:.087
 const face=tint(dye,.87)
 skin(g,x,y,p,w,h,face,zinc)
 pane(g,x,y+m,p+.022,w-2*m,h-2*m,base,prob)
 const left=x-w*.5,right=x+w*.5
 const above=stair?.742:r()<.35?.696:.787
 level(g,267,()=>{
    // The sill doubles as the visible bottom return.
    top(g,x,y,z-.061,w,.174,putty,stone)
    for(const s of duo){
       const X=x+s*w*.5
       g.quad([X,y,z],[X,y,p],[X,y+h,p],[X,y+h,z],0x9f8871,stone)
    }
    top(g,x,y+h,z-.063,w,.166,0x846f5d,stone)
 })
 // From very far away the opening nearly covers the projected recess.
 // Cap it separately to avoid a gap at grazing camera angles.
 level(g,-267,()=>skin(g,x,y,p-.007,w+.31,h+.29,ink,glass))
 level(g,184,()=>{
    for(let i=1;i<steps;i++){
       const dx=i===1&&steps===2&&(side||stair)?.43:i/steps
       skin(g,left+w*dx,y+.023,p+.063,.069,h-.055,dye,zinc)
    }
    if(h>1.24)skin(g,x,y+h*above,p+.061,w-.051,.061,dye,zinc)
    lip(g,x,y-.105,z+.12,w+.224,.115,.142,tint(dye,.917),stone)
 })
 if(stair)return
 level(g,105,()=>{
    if(!side||r()<.54)lip(g,x,y+h-.011,z+.076,w+.217,.126,.094,0xd5bfa4,stone)
    const s=r()<.5?1:-1
    if(r()<(box?.21:.112)){
       // A partly open narrow sash. Only one hinge line meets the frame.
       const w0=(w-2*m)/steps,h0=h*above-.056
       const pivot=s===1?right-m:left+m
       g.frame(pivot,p+.035,s*.392,()=>{
          const mid=-s*w0*.5
          skin(g,mid,y+m,0,w0,h0,0x485d5d,glass)
          for(const q of [0,1])skin(g,-s*w0*q,y+m,.025,.066,h0,dye,zinc)
          for(const q of [0,1])lip(g,mid,y+m+q*(h0-.065),.033,w0,.066,.066,dye,zinc)
       })
    }
 })
}
function grille(g){
 const w=1.86,h=1.72
 const tint=0x716d62
 level(g,84,()=>{
    for(const s of duo)post(g,w*s*.5,0,.159,.044,h,.323,tint,zinc)
    row(11,.163,x=>skin(g,x,.025,.332,.028,h-.03,0x918d7e,zinc))
    for(const y of [.031,.462,1.222,1.667])lip(g,0,y,.343,w,.039,.045,tint,zinc)
    for(const s of duo)segment(g,s*.81,.089,.326,0,.474,.327,.018,tint)
 })
}
function fan(g,old=false){
 // A small vertical grille distinguishes older units on L brackets from
 // the later off-white fan covers. Both keep a dark centre at street scale.
 const body=old?0xc6ba9e:0xe2d8bc
 level(g,184,()=>{
    bead(g,0,.063,.238,.831,.584,.444,body,zinc)
    if(old){
       skin(g,-.086,.143,.474,.543,.424,0x625f51,zinc)
       level(g,105,()=>row(7,.072,x=>skin(g,x-.081,.142,.487,.028,.426,0xacab96,zinc)))
    }else{
       const p=i=>[-.105+.232*cos(i*PI*.25),.353+.232*sin(i*PI*.25),.474]
       for(let i=1;i<7;i+=2)g.quad(p(0),p(i),p(i+1),p(i+2),0x6f6b61,zinc)
    }
 })
 level(g,84,()=>{
    skin(g,.261,.394,.472,.137,.069,old?0x9b5643:0x8f6b52,zinc)
    if(!old)for(let i=0;i<6;i++){
       const l=Math.sqrt(.233**2-((i-2.5)*.074)**2)
       skin(g,-.105,.338+(i-2.5)*.074,.482,2*l,.018,0xb9ac97,zinc)
    }
    for(const s of duo)bead(g,s*.284,.015,.252,.063,.052,.524,0x605646,zinc)
 })
 level(g,65,()=>{
    for(const s of duo)segment(g,s*.284,-.193,.013,s*.284,.024,.386,.019,0x66594f)
    segment(g,.411,.173,.191,.529,.241,.06,.025,0xd1b99d)
    segment(g,.529,.241,.06,.528,.815,.014,.025,0xd1b99d)
 })
}
function radiator(g){fan(g,true)}
function canopy(g,shade){
 const dye=shade===0?0x3c7764:shade===1?0x42688c:0xab5040
 const alt=shade===0?0xb8ca87:shade===1?0x97a6ac:0xe5b585
 const z=.828,d=2.22
 level(g,146,()=>{
    g.quad([-d/2,-.372,z],[d/2,-.372,z],[d/2,.062,-.024],[-d/2,.062,-.024],dye,wood)
    skin(g,0,-.531,z,d,.162,dye,wood)
    row(6,d/6,x=>{
       const L=x,R=x+d/12
       g.quad([L,-.36,z],[R,-.36,z],[R,.074,-.024],[L,.074,-.024],alt,wood)
       skin(g,x+d/24,-.531,z+.012,d/12,.176,alt,wood)
    })
    for(const s of duo)g.tri([s*d/2,-.372,z],[s*d/2,.062,0],[s*d/2,-.372,0],dye,wood)
 })
 level(g,84,()=>{
    row(12,d/12,(x,i)=>g.tri([x-d/24,-.529,z],[x,-.593,z+.012],[x+d/24,-.529,z],i%2?alt:dye,wood))
    for(const s of duo)segment(g,s*.974,-.832,.01,s*1.03,-.39,.791,.022,iron)
    segment(g,-1.124,.068,.013,1.124,.068,.013,.058,ash)
 })
}

// Floor-by-floor traces deliberately break the aligned mass of air coolers.
export function fit(ctx,g,x,y,z,w,h,storey,opt={}){
 const r=g.rand,side=opt.side,prob=opt.fans??.54
 if(storey<2&&w>1.34&&r()<(storey===0?.77:.28))
    ctx.parts.repeat('bars',grille,g,x,y-.019,z,0,min(w/1.82,h/1.644))
 const inset=w*.5-.333,where=r()<.5?-inset:inset
 if((storey>0||y>.94)&&r()<prob){
    const old=where>0&&round(17*x+11*y)%3===0
    ctx.parts.repeat(old?'louvres':'cooler',old?radiator:fan,g,x+where,y-.801,z,0,.86+.24*r())
    if(w>1.65&&storey>1&&r()<(opt.double??.16))
        ctx.parts.repeat('cooler',fan,g,x-where,y-.781,z,0,.935)
 }
 if(storey>0&&r()<(side?.28:.126)){
    const number=choose(r,[0,0,1,1,2,2])
    ctx.parts.repeat('awning'+number,G=>canopy(G,number),g,x,y+h+.108,z,0,(w+.305)/2.22)
 }
}

function arm(g){
 level(g,105,()=>{
    for(const s of duo)segment(g,s*.924,-.079,.017,s*.924,.039,.723,.025,0x817665)
    segment(g,-1.074,.038,.721,1.074,.038,.721,.032,0xa6a190)
 })
}
function laundry(g,number){
 const hue=number===1?0xb65640:number===2?0x61949a:0x4f7191
 level(g,105,()=>{
    for(let i=0;i<3;i++){
       const x=(i-1)*.622,d=i===1?.621:.52,h=[.822,.621,.945][(number+i)%3]
       const c=i===1?hue:cloth[(number+i)%cloth.length]
       // Shared edge positions keep the cloth folded into one continuous
       // towel. A pale selvedge, pegs and a short return face the viewer.
       const p=(j,t,e=0)=>[x+d*(j/4-.5)+.037*sin(i+j)*t,
          .047-h*t-.031*sin(i+2*j)*t,.731+(.051*cos(i+j*2)+.083)*t+e]
       for(let j=0;j<4;j++){
          g.quad(p(j,0),p(j+1,0),p(j+1,1),p(j,1),tint(c,.94+.105*sin(j*1.38+i)),wood)
          if(i===number)g.quad(p(j,.827,.012),p(j+1,.827,.012),p(j+1,.91,.012),p(j,.91,.012),0xe7d5ad,wood)
       }
       for(const s of duo)skin(g,x+s*d*.393,-.027,.748,.037,.11,putty,wood)
    }
 })
}
function dry(ctx,g,x,y,z,c){
   ctx.parts.repeat('drying-pole',arm,g,x,y,z)
   ctx.parts.repeat('clothes'+c,G=>laundry(G,c),g,x,y,z)
}

// Three joined planters, also used under the distinctive windows of the
// white professors' houses. At this scale it is the scalloped leaf line
// above the dark soil which makes them read as flowers instead of a shelf.
function windowGarden(g,warm){
 const colour=warm?0xd76858:0xa48bbc
 level(g,105,()=>{
    for(let k=-1;k<=1;k++){
       const x=k*.365
       g.cyl(x,0,.16,.108,.157,.246,0xb96747,6,stone)
       g.cyl(x,.227,.16,.169,.166,.064,0xd68b56,6,stone)
       for(let n=0;n<7;n++){
          const a=n*2.4+k,l=.13+.047*cos(n*k),h=.49+.137*sin(4*n+k)
          const u=cos(a),v=sin(a),q=(dx,y,s)=>[x+u*dx-v*s,y,.16+v*dx+u*s]
          g.tri(q(.019,.218,0),q(l,h,-.104),q(l,h,.104),n%2?0x719444:0x4f7950,green)
          if(n%3===1){
             const c=k?colour:0xffcc70
             for(let i=0;i<4;i++){
                const p=t=>q(l+.085*cos(t*Q),h+.015,.085*sin(t*Q))
                g.tri(q(l,h+.073,0),p(i),p(i+1),c,flower)
             }
          }
       }
    }
 })
}
export function planter(ctx,g,x,y,z,s=.90){
 const warm=g.rand()>.36
 ctx.parts.repeat('sill'+Number(warm),G=>windowGarden(G,warm),g,x,y,z,0,s)
}

function flutes(g){
 level(g,84,()=>{
    row(7,.128,X=>{
       const L=X-.037,R=X+.037
       g.quad([L,0,0],[X,.078,.056],[X,.582,.056],[L,.669,0],0xd1c2ae,stone)
       g.quad([R,0,0],[X,.078,.056],[X,.582,.056],[R,.669,0],0xf2e4c7,stone)
    })
 })
}
function openBalcony(ctx,g,x,y,z,W,H,D,C,r){
 const tone=choose(r,[0x575751,0x466363,0x644e44])
 skin(g,x,y,z-D+.035,W,H,0x534a43,render)
 casement(g,x,y+.104,z-D+.22,W*.609,H-.419,{frame:0xae967d,steps:2,prob:.59})
 row(3,W*.324,X=>top(g,X,y+.013,z-.387,W*.321,.758,0x947e70,stone),x)
 level(g,146,()=>{
    row(max(6,round(W/.238)),W/max(6,round(W/.238)),X=>skin(g,X,y+.208,z+.033,.037,.809,tone,zinc),x)
    lip(g,x,y+.372,z+.037,W,.062,.034,tone,zinc)
 })
 bead(g,x,y+.976,z+.042,W,.089,.15,tone,zinc)
 skin(g,x,y+.053,z+.013,W,.17,C,stone)
 planter(ctx,g,x+(r()-.5)*(W-1.45),y+.136,z-.388,1.3)
}

// A balcony occupies the edge of the surveyed footprint. Its end lights and
// side walls close the entire return, including the dark underside at level 2.
export function gallery(ctx,g,b,x,w,depth,style={}){
 const {step,base,floors}=b
 const r=g.rand,apron=style.apron||b.apron
 const start=style.start??1
 const H=step*floors+base,t=base+step*start,pair=style.pair??w>4.89
 const n=pair?2:1,dx=w/n
 const wall=style.wall||apron,side=style.side||wall
 const clearReturn=style.returns!==false,plain=!!style.plain
 const end=w*.5,lipZ=depth+.148
 g.frame(x,0,0,()=>{
    if(start>0)top(g,0,t-.087,depth*.49,w,depth+.061,0xa39282,stone)
    // Dark interior behind open loggias, not a duplicate lit window.
    if(start>0)skin(g,0,t-.114,-.008,w,H-t+.113,0x887567,brick)
    if(plain){
       for(const s of duo)g.frame(s*(end-.021),.5*depth,-s*Q,()=>{
          skin(g,0,t,0,depth,H-t,side,stone)
       })
    }
    for(let i=start;i<floors;i++){
       const y=base+i*step,hand=style.low?.722:.902
       const sill=y+hand,bar=hand-.124,h=step-hand-.148
       const c=vary(r,apron,.064)
       const glazing=choose(r,metal)
       const blind=r()<.085
       for(const s of duo){
          if(!plain)g.frame(s*end,depth*.5,-s*Q,()=>{
             if(clearReturn){
                skin(g,0,y-.026,0,depth,hand+.048,c,stone)
                skin(g,0,sill,0,depth,h+.149,glazing,zinc)
                pane(g,0,sill+.059,.014,depth-.169,h-.073,null,.114)
                level(g,146,()=>{
                   skin(g,0,sill+.061,.036,.064,h-.062,glazing,zinc)
                   skin(g,0,sill+h*.762,.039,depth,.061,glazing,zinc)
                })
             }else skin(g,0,y,0,depth,step,side,stone)
          })
       }
       row(n,dx,(X,j)=>{
          const open=style.open?style.open(i,j):!plain&&!style.closed&&r()<.103
          const tone=choose(r,metal)
          if(open){
             openBalcony(ctx,g,X,y,depth,dx,step,depth,c,r)
             for(const s of duo)post(g,X+s*(dx*.5-.066),y,depth-.082,.133,step,.175,wall,stone)
             if(r()>.58)dry(ctx,g,X,y+.962,depth,1)
             return
          }
          skin(g,X,y-.031,depth,dx,hand+.076,c,stone)
          skin(g,X,sill-.025,depth,dx,h+.192,tone,zinc)
          const colour=blind?choose(r,reed):vary(r,choose(r,sky),.183)
          pane(g,X,sill+.061,depth+.019,dx-.134,h-.059,colour,blind?.09:.39)
          const panels=dx>3.79?4:3
          // Some of the sliding lights have been pushed to one side.
          // Recess and warm jamb line keep the opening readable at dusk.
          if(!blind&&r()<.232){
             const p=dx/panels,l=p*.739,s=r()<.5?1:-1
             const centre=X+s*(dx*.5-p*.491)
             level(g,146,()=>{
                skin(g,centre,sill+.061,depth+.039,l,h*.735,0x2f3134,zinc)
                skin(g,centre+s*l*.463,sill+.067,depth+.084,.074,h*.718,tone,zinc)
                skin(g,centre-s*l*.537,sill+.067,depth+.079,.078,h*.718,tone,zinc)
                skin(g,centre-.38*s*l,sill+.12,depth+.064,.103,h*.63,0x655950,wood)
             })
          }
          // On the far side of the court a single upright and the band of
          // white paint above the glass survive horizontal compression.
          level(g,267,()=>{
             const p=X+sin(b.i*2.84+i*1.902+j*.615)*.142*dx
             skin(g,p,sill+.087,depth+.031,.157,h-.052,glazing,zinc)
             skin(g,X,sill+h-.081,depth+.039,dx-.142,.141,tint(c,1.065),stone)
          })
          level(g,184,()=>{
             for(let m=1;m<panels;m++)
                skin(g,X+dx*(m/panels-.5),sill+.013,depth+.053,.079,h+.032,tone,zinc)
             if(!plain||i%3)lip(g,X,sill+h*.781,depth+.056,dx,.066,.039,tone,zinc)
             const s=j===0?-1:1
             if(!plain)ctx.parts.repeat('fluting',flutes,g,X+s*(dx*.5-.671),y+.132,depth+.014,0,min(.94,dx/2.13))
             if(r()>.39)skin(g,X,y+.149,depth+.011,.034,bar-.06,tint(apron,.711),stone)
          })
          if(r()<.184){
             const colour=choose(r,[0,1,2])
             dry(ctx,g,X,sill-.062,depth,colour)
          }else if(r()<.283){
             level(g,105,()=>{
                const px=X+dx*(r()-.5)*.464
                bead(g,px,sill-.113,depth+.147,1.32,.122,.404,tint(c,.95),stone)
                planter(ctx,g,px,sill+.012,depth+.013,.984)
             })
          }else if(r()<(plain?.164:.033)){
             ctx.parts.repeat('cooler',fan,g,X+dx*.251,y+.073,depth,0,.911)
          }
       })
       level(g,267,()=>{
          lip(g,0,y-.073,lipZ-.062,w+.115,.13,.147,tint(c,.968),stone)
          if(i+1<floors)lip(g,0,sill-.044,depth+.103,w+.077,.087,.125,tint(c,1.077),stone)
       })
       level(g,105,()=>{
          for(const s of duo)g.frame(s*(end+.011),depth*.5,-s*Q,()=>{
             lip(g,0,y-.074,.034,depth+.128,.133,.064,c,stone)
             if(clearReturn)lip(g,0,sill-.053,.033,depth+.141,.099,.058,c,stone)
          })
       })
    }
    slab(g,0,H-.137,depth*.5,w+.259,.231,depth+.389,tint(apron,1.015),stone)
    top(g,0,H+.103,depth*.5,w+.045,depth+.239,style.cover||b.cover,roof)
    if(start)lip(g,0,t-.174,depth+.036,w+.083,.11,.148,tint(apron,.812),stone)
 })
}
