// 1956 west / 1957 east. Work in the measured frames of the two sites.
// s is positive where the courtyard is west of the long block.
import {bench,buildings,lamp,k,c,Q,PI,TAU,row,duo,level,turn,skin,slab,bead,top,post,block,orb,
        hypot,sin,cos,atan2,vary,blend,tint,local} from './forumKit.js'
import {trough,slots,settee} from './forumFurniture.js'
import {crown,antenna,motorhouse,stacks,hvac,trunkline} from './forumTiers.js'
import {ivory,lime,rose,ledge,hallY,lid,h,pitch,deck,eastTint,westTint,outline,bayMap,stair,
        doorPane,sideDoor,plaque,bikeRow} from './forumSchool.js'
const glaze=0x68818a,bronze=0x504641

// The lift halls have a distinctive double-sided corner. Each side is a
// *single* shaft of three tall panes, set back behind four stone piers.
function trafficFace(ctx,g,side,entry,text,quiet){
 const stride=4.223,width=13.759,base=.737,transom=3.857,head=17.465
 const tone=side?ivory:lime
 skin(g,0,.066,.084,width,head,0xbca489,k.wall)
 row(3,stride,(X,j)=>{
    const upright=transom-base
    const hue=quiet?0x52636b:j===1?0x6d8791:0x5c717a
    const aperture=2.66
    const span=(head-transom)/3
    skin(g,X,base-.041,.116,aperture+.249,head-base+.12,0x413a37,k.metal)
    for(let i=0;i<3;i++){
       const yl=transom+i*span
       const dye=vary(g,blend(hue,glaze,i*.172),.052)
       const top=yl+span-.019
       skin(g,X,yl,.147,aperture,span-.041,dye,i===0&&quiet?k.shade:k.glass)
       bead(g,X,yl+.026,.173,aperture+.061,.116,.232,c.bone,k.metal)
       level(g,192,()=>{
          // A very pale frame at every landing and a second horizontal
          // at the short opening casements. Both turn the corner.
          bead(g,X,yl+.991,.157,aperture,.081,.264,c.bone,k.metal)
          skin(g,X,yl+.115,.168,aperture-.112,.846,blend(hue,c.steel,.311),k.shade)
          for(const s of duo){
             post(g,X+s*.456,yl+.154,.231,.061,span-.129,.096,c.bone,k.metal)
             post(g,X+s*(aperture*.5-.041),yl+.064,.236,.067,span-.023,.124,c.bone,k.metal)
          }
          level(g,113,()=>{
             bead(g,X,top-.092,.194,aperture,.07,.076,c.iron,k.metal)
             row(5,.439,V=>post(g,V,yl+.182,.272,.021,.694,.044,c.zinc,k.metal),X)
          })
       })
    }
    if(!quiet){
       doorPane(g,X,base,.17,2.474,transom-.045,j===1?0x39494a:0x485558)
       skin(g,X,transom-.329,.275,2.255,.234,c.graphite,k.metal)
       level(g,172,()=>{
          row(2,1.241,X0=>bead(g,X+X0,transom-.241,.383,.761,.091,.121,0xffd095,k.glow))
          if(j===1)bead(g,X,base+.451,.249,.093,2.101,.152,0xc7a677,k.metal)
       })
       lamp(ctx,g,X,3.49,.637,.617,j===1?.175:.045)
    }else{
       skin(g,X,base+.176,.147,aperture,upright-.179,hue,k.shade)
       row(3,.86,x=>bead(g,x,base+.176,.231,.071,upright,.121,c.bone,k.metal),X)
    }
    // Fluted reveals. The sides are opaque in a grazing view down the
    // southern walk, which gives this corner its very deep vertical shade.
    for(const s of duo){
       const x=X+s*(aperture*.5+.163)
       post(g,x,.229,.339,.343,head-.184,.646,vary(g,tone,.041),k.wall)
       level(g,154,()=>{
          post(g,x-s*.172,.763,.459,.069,head-.801,.283,tint(tone,.827),k.wall)
          post(g,x+s*.101,.753,.657,.114,head-.767,.064,tint(tone,1.035),k.wall)
          post(g,x+s*.016,3.835,.568,.082,head-3.82,.264,tone,k.stone)
       })
    }
 })
 row(4,stride,(X,j)=>{
    post(g,X,.086,.421,.978,17.689,.926,tone,k.wall)
    slab(g,X,.084,.436,1.047,.729,.951,0xae9a84,k.stone)
    level(g,155,()=>{
       for(const s of duo){
          post(g,X+s*.411,.827,.876,.127,16.814,.059,tint(tone,1.063),k.wall)
       }
       row(6,2.518,y=>skin(g,X,y,.888,.73,.022,0xaf9d89,k.stone),9.043)
    })
    if(j===0||j===3){
       const flag=j===0?-1:1
       if(!quiet)level(g,112,()=>{
          g.frame(X,.906,0,()=>{
             bead(g,0,2.963,.098,.234,.331,.311,0x615243,k.metal)
             for(const t of duo){
                g.beam([0,3.011,.144],[.173*t,3.238,.371],.036,c.graphite,5,k.metal)
                orb(g,.18*t,3.359,.373,.154,0xffdda9,k.lamp,6)
             }
          })
       })
       if(entry&&flag<0)plaque(g,text,X,2.222,.924,.817)
    }
 })
 if(!quiet){
    stair(g,0,.171,13.407,.737,4,.384,.995,.128)
    level(g,161,()=>{
       for(const t of duo){
         const x=t*6.204
         slab(g,x,.011,1.622,.684,.463,2.25,0xbaa78e,k.stone)
         block(g,x,.463,1.617,.725,.172,2.364,c.bone,.031)
       }
    })
 }
 bead(g,0,17.457,.402,13.842,.756,1.415,ivory,k.wall)
 bead(g,0,18.192,.475,14.069,.176,1.498,c.bone,k.stone)
 bead(g,0,18.286,.426,14.26,.133,1.608,0xad957b,k.wall)
 level(g,192,()=>{
   bead(g,0,18.422,.431,14.176,.077,1.584,0x9f8b76,k.metal)
   bead(g,0,17.501,.607,13.825,.125,1.261,c.biscuit,k.wall)
 })
}

function corner(ctx,g,s,X,Z,west,tone){
 const xx=X-6.506,zz=Z-6.503
 // The pavilions are almost square. Six slit casements sit over the
 // three glazed landings. The northern return is a little more closed.
 for(const flip of duo){
   if(flip>0)g.frame(s*xx,Z,0,()=>trafficFace(ctx,g,false,true,west?'西主楼':'东主楼',false))
   else g.frame(s*X,zz,-s*Q,()=>trafficFace(ctx,g,true,false,'',false))
 }
 const W=13.194,H=22.181,cy=18.411
 g.frame(s*xx,zz,0,()=>{
   slab(g,0,18.365,0,14.286,.377,14.257,tint(tone,.952),k.wall)
   slab(g,0,18.731,0,13.989,.169,13.982,c.biscuit,k.stone)
   slab(g,0,18.876,0,13.831,.108,13.827,ledge,k.stone)
   post(g,0,18.973,0,W,H-18.97,W,ivory,k.wall)
   for(let j=0;j<4;j++){
      const north=j===2,inside=(j===1&&s>0)||(j===3&&s<0)
      const n=north?4:inside?5:6
      const col=inside?tone:ivory
      g.frame(0,0,j*Q,()=>{
        const L=W-.574,step=L/n
        bayMap(ctx,g,0,W*.5,0,L,n,{y:18.978,H:H-18.976,f:1,tone:col,ww:n===6?.517:.472,
           wh:.787,style:'normal',active:0,screen:0,open:north?.32:.086,side:false,trim:0x696457})
        row(n+1,step,(X,i)=>{
           const edge=i===0||i===n
           post(g,X,18.969,W*.5+.092,edge?.336:.471,H-18.96,.293,col,k.wall)
           level(g,197,()=>{
              for(const s of duo)post(g,X+s*.176,18.983,W*.5+.231,.082,H-18.961,.062,c.biscuit,k.stone)
           })
        })
        bead(g,0,19.068,W*.5+.109,W+.092,.14,.279,tint(tone,.837),k.stone)
        bead(g,0,21.858,W*.5+.137,W+.198,.148,.396,c.biscuit,k.wall)
      })
   }
   crown(g,0,H,0,W,W,{e:.297,h:.536,dye:lime,rim:.244,skin:west?0x777672:0x979286})
   if(!west){
      // Thin aerial and three legs visible from the eastern lawn.
      const y=H+.543
      turn(g,.31,y,-.631,[[0,.249],[.27,.248],[.54,.133],[1.254,.085],[5.995,.032]],7,c.graphite,k.metal)
      level(g,175,()=>{
        for(let i=0;i<3;i++){
           const t=i*TAU/3+.41
           g.beam([.31+1.412*sin(t),y,-.631+1.391*cos(t)],[.31,y+2.268,-.631],.037,c.steel,4,k.metal)
        }
      })
   }else{
      level(g,208,()=>{
         block(g,-2.834,H+.57,1.244,2.345,.351,1.664,c.grout,.056,k.metal)
         top(g,-2.834,H+.931,1.244,2.072,1.379,0x648085,k.shade)
         stacks(ctx,g,-4.097,H+.571,-4.363,2,.917)
      })
   }
 })
 // Flare at the inside junction of the two giant orders.
 post(g,s*(X+.547),.08,Z+.553,.852,17.467,.884,ivory,k.wall)
 slab(g,s*(X+.611),.09,Z+.612,1.106,.656,1.082,c.ochre,k.stone)
 slab(g,s*(X+.598),17.408,Z+.598,1.183,1.091,1.129,c.bone,k.wall)
}

function rib(g,X,z,a,H){
 g.frame(X,z,a,()=>{
   post(g,0,.14,.079,2.808,H-.28,.256,ivory,k.wall)
   for(const t of duo){
      post(g,t*1.273,hallY,.213,.188,H-hallY-.247,.143,c.bone,k.wall)
      level(g,184,()=>{
        for(let i=0;i<2;i++){
           const x=t*(1.21-.082*i)
           skin(g,x,1.747,.31,.053,H-3.054,tint(c.clay,.72),k.stone)
        }
      })
   }
   bead(g,0,.121,.19,2.868,.585,.279,c.clay,k.wall)
 })
}

function front(ctx,g,b,s,work){
 const west=s>0,X=28.561,Z=west?59.061:59.51,tone=west?westTint:eastTint
 const C=west?-21.706:-22.218,D=west?10.255:12.643
 // Behind the gallery the laboratory lights are partly hidden. Start the
 // heavy sill only where it can be seen on the outside of the overpass.
 const F=(x1,x2,n,settings)=>bayMap(ctx,g,s*(x1+x2)*.5,Z,0,x2-x1,n,{tone,active:.296,...settings})
 const y=hallY+2*pitch
 F(C-D*.5,C+D*.5,3,{y,H:pitch*2,f:2,active:.247,shallow:true})
 const L=C+D*.5
 // Three south doors, an individual air-conditioner below almost every
 // second window, and the delicate shadows of cable runs on the stone.
 const title=west?'西主楼':'东主楼'
 if(west){
    F(L,-10.623,2,{active:.62})
    sideDoor(ctx,g,-4.792,Z,0,11.651,3,title,{tone})
    F(1.053,11.873,3,{active:.431,end:true})
 }else{
    F(L,-7.888,2,{active:.514,screen:.459})
    F(-7.862,3.411,3,{active:.387})
    sideDoor(ctx,g,-7.584,Z,0,8.326,2,title,{tone,wide:true})
 }
 rib(g,s*13.164,Z,0,17.863)
 const B=west?1.656:1.984,W=west?8.553:8.018
 const outer=(z0,z1,n,settings)=>bayMap(ctx,g,s*X,(z0+z1)*.5,-s*Q,z1-z0,n,{tone,active:.211,screen:.193,...settings})
 outer(west?-43.627:-44.667,B-W*.5,10,{active:.177,end:true})
 outer(B-W*.5,B+W*.5,2,{y,H:pitch*2,f:2,active:.129})
 outer(B+W*.5,16.633,3,{active:.293})
 if(west){
    outer(16.641,32.973,4,{active:.117})
    outer(32.982,43.311,3,{active:.161,seam:true})
 }else{
    outer(16.644,26.768,3,{active:.122})
    outer(26.77,43.674,4,{active:.157,seam:true})
 }
 rib(g,s*X,Z-14.417,-s*Q,17.863)
 corner(ctx,g,s,X,Z,west,tone)
 // Shallow paved setback and staggered rows of parked bicycles. Four
 // discontinuities leave the circulation along the portico legible.
 const HW=west?44.54:43.983
 const Dp=west?10.69:11.792,S=west?7.973:7.872
 // Clip only the background seed scatter. The planted boxes and the
 // clipped wall shrubs below remain in their measured local frame.
 ctx.clearPaving??=[]
 ctx.clearPaving.push((x,z,r=.18)=>{
    if(x<b.x-42||x>b.x+42||z<b.z-2||z>b.z+76)return false
    const [u,v]=local(x,z,b),across=u*s,pad=r*.58
    return across>X-HW-pad&&across<X+S+pad&&v<Z+Dp+pad&&
      (v>Z-pad||across>X-pad&&v>Z-56.436-pad)
 })
 slab(g,s*(X-HW*.5),.012,Z+Dp*.5,HW,.111,Dp+.095,0xbab09f,k.walk)
 slab(g,s*(X+S*.5),.012,Z+(Dp-56.436)*.5,S+.031,.112,Dp+56.436,0xbdb09d,k.walk)
 for(const d of [3.113,Dp-2.873])top(g,s*(X-HW*.5),.135,Z+d,HW-.133,.113,c.grout,k.walk)
 const edge=Z+Dp-.167
 slab(g,s*(X+(S-HW)*.5),.027,edge,S+HW,.109,.257,0x85786b,k.stone)
 level(g,142,()=>{
    row(43,(HW+S)/43,x=>top(g,x,.148,edge,(HW+S)/43-.036,.222,vary(g,0xb7a892,.071),k.stone),s*(X+(S-HW)*.5))
    for(const u of [13.073,27.527])top(g,s*u,.134,Z+5.617,.155,4.632,c.grout,k.walk)
    top(g,s*(X+4.314),.141,Z-3.56,.123,21.544,c.grout,k.walk)
    top(g,s*(X+5.649),.141,Z+5.242,3.327,.126,c.grout,k.walk)
 })
 for(const [x,z,flag] of west?[[-13.307,5.51,1],[-8.739,6.941,1],[-1.403,6.867,1],[4.363,7.138,0]]:
    [[12.941,6.941,1],[8.719,6.477,0],[2.823,6.329,1],[-2.227,7.763,1]]){
    bikeRow(ctx,g,x,Z+z,Q,flag?9:6,.641,.144,.194,.393)
 }
 const spot=west?6.451:7.363
 slots(ctx,g,s*19.256,Z+spot,0,11,.65,.133)
 bikeRow(ctx,g,s*19.256,Z+spot,0,11,.65,.143,.073,.275)
 slots(ctx,g,s*(X+6.123),Z-16.442,Q,10,.625,.137)
 bikeRow(ctx,g,s*(X+6.123),Z-16.442,Q,10,.625,.146,.151,.291)
 bikeRow(ctx,g,s*(X+6.092),Z-28.858,Q,8,.676,.133,.218,.497)
 // At the corner the pedestrian diagonal and the two side doors must
 // pass between planted troughs and bicycle racks without a pinch point.
 const hue=west?'rose':'lilac'
 trough(ctx,g,work,s*13.583,Z+3.545,0,.127,.796,hue)
 trough(ctx,g,work,s*29.854,Z+3.281,0,.127,.939,hue)
 trough(ctx,g,work,s*(X+2.093),Z-14.454,Q,.127,.911,hue)
 trough(ctx,g,work,s*(X+6.489),Z+2.872,Q,.127,.934,west?'white':'rose')
 trough(ctx,g,work,s*(X+6.391),Z-9.171,Q,.127,1.071,hue)
 settee(ctx,g,s*(X+6.621),Z-5.177,s*Q,.131)
 for(let i=0;i<3;i++)work.plant('cast',s*(28.518+i*.667),Z+3.948,.834+.231*i,.134,g.rand()*TAU,b)
 lamp(ctx,g,s*(X+2.221),1.662,Z+3.038,.552,.198)
 // Irrigation throats and square planted recesses against the podium.
 const seed=g.rand
 for(const u of [5.693,11.971]){
    const x=s*u
    slab(g,x,.01,Z+.504,2.487,.157,.983,0xb0a189,k.stone)
    for(let j=0;j<3;j++)work.plant(j===1?'spiraea':'box',x+(j-1)*.841,Z+.493,.761+.376*seed(),.131,seed()*TAU,b)
    for(let j=0;j<5;j++)work.plant(j%2===0?'white':'meadow',x+(j-2)*.431,Z+1.045,1.061+.387*seed(),.129,seed()*TAU,b)
 }
 for(const z of [16.614,24.38,32.872,40.276]){
    const x=s*(X+.681)
    for(let j=0;j<5;j++)work.plant(j%2?'privet':'box',x,z+(j-2)*1.004,1.023+.426*seed(),.122,seed()*TAU,b)
    for(let j=0;j<7;j++)work.plant(j%2?'meadow':'lilac',x+s*.896,z+(j-3)*.644,.764+.376*seed(),.123,seed()*TAU,b)
 }
}

function outer(ctx,g,b,s){
 const west=s>0,x=west?10.008:9.77,far=-s*28.56,hi=west?-44.32:-44.635,
   north=west?-59.07:-59.517,lo=west?42.497:44.343,south=west?59.065:59.51
 const tone=west?westTint:eastTint
 const f=(a,b,n,o={})=>bayMap(ctx,g,s*(a+b)*.5,north,PI,b-a,n,{tone,...o})
 const A=west?-27.421:-28.31,N=west?10.624:11.383
 f(A,-7.926,5,{active:.371,screen:.221,shallow:true})
 f(-7.901,N,5,{active:.142,shallow:true})
 bayMap(ctx,g,s*(x+A)*.5,hi,0,x-A,10,{tone,active:.438,open:.109,screen:.328})
 bayMap(ctx,g,s*A,(north+hi)*.5,s*Q,hi-north,4,{tone,active:.166,end:true})
 const xn=west?26.073:24.073,zn=west?-53.721:-55.287
 bayMap(ctx,g,s*(xn+N)*.5,zn,PI,xn-N,4,{f:4,tone,style:'normal',ww:.533,active:.188,seam:true})
 bayMap(ctx,g,s*xn,(zn+hi)*.5,-s*Q,hi-zn,2,{tone,ww:.444,active:.066})
 bayMap(ctx,g,s*N,.5*(north+zn),-s*Q,zn-north,1,{tone,ww:.423,active:.073})
 // Inner walls of the garden. The smaller west lecture theatre closes
 // only fourteen metres of wall; the east lecture room takes twenty-six.
 const z0=west?-2.326:-9.53,z1=west?11.81:16.291
 bayMap(ctx,g,s*x,(hi+z0)*.5,s*Q,z0-hi,west?11:9,{tone,active:.58,open:.158,screen:.387,end:true})
 bayMap(ctx,g,s*x,(z0+z1)*.5,s*Q,z1-z0,west?4:7,{tone,y:hallY+2*pitch,H:2*pitch,f:2,active:.279})
 const start=z1+6.632
 bayMap(ctx,g,s*x,z1+3.296,s*Q,6.608,2,{tone,active:.358,ww:.647})
 sideDoor(ctx,g,s*x,start+3.747,s*Q,7.426,2,'',{tone,awning:true})
 bayMap(ctx,g,s*x,(start+7.494+lo)*.5,s*Q,lo-start-7.494,west?4:3,{tone,active:.457,screen:.28})
 bayMap(ctx,g,s*(x-28.56)*.5,lo,PI,x+28.56,10,{tone,active:.427,open:.105,screen:.329})
 bayMap(ctx,g,far,(lo+south)*.5,s*Q,south-lo,4,{tone,active:.183,screen:.162,end:true})
 for(const z of [north+1.736,lo+1.311,south-1.913]){
    const x0=z<0?A:-28.56
    g.cyl(s*(x0-.117),.061,z,.086,.094,17.697,c.quartz,6,k.metal)
 }
}


export function collector(g){
 // Three groups of cells separated by pale aluminium rails. The north
 // edge stands on a pair of short supports and the south edge drains low.
 const width=3.26,u=width/2,A=-1.107,B=1.154
 const P=(x,z,h=0)=>[x,.529-.322*z+h,z]
 for(const s of duo){
   const X=s*(u-.253)
   g.box(X,0,-.748,.179,.833,.167,0x77716b,0,k.metal)
   g.beam([X,.107,.88],[X,.783,-.737],.057,0x85827c,5,k.metal)
   slab(g,X,0,-.759,.461,.114,.379,c.quartz,k.stone)
 }
 const fill=(x,X,z,Z,r,color,type)=>g.quad(P(x,Z,r),P(X,Z,r),P(X,z,r),P(x,z,r),color,type)
 fill(-u,u,A,B,.013,0xc1c4be,k.metal)
 fill(-u+.084,u-.084,A+.051,B-.056,.032,0x516f7b,k.shade)
 g.quad(P(-u,B,.02),P(u,B,.02),P(u,B,-.098),P(-u,B,-.098),c.iron,k.metal)
 g.quad(P(-u,A,0),P(u,A,0),P(u,A,-.1),P(-u,A,-.1),c.steel,k.metal)
 level(g,186,()=>{
    for(const s of duo)g.quad(P(u*s,A,.0),P(u*s,B,.0),P(u*s,B,-.117),P(u*s,A,-.117),c.zinc,k.metal)
    row(3,.799,X=>fill(X-.028,X+.03,A+.037,B-.022,.047,c.zinc,k.metal))
    fill(-u+.058,u-.059,-.033,.021,.044,0x939591,k.metal)
 })
 level(g,97,()=>{
    row(7,.397,X=>fill(X-.011,X+.011,A+.038,B-.021,.052,0x97a8a3,k.metal))
    row(6,.314,Z=>fill(-u+.069,u-.056,Z-.008,Z+.012,.066,0x7d9494,k.metal))
 })
}

function wingRoof(ctx,g,s){
 const west=s>0,H=deck+.006
 if(west){
   for(let j=0;j<4;j++){
      row(7,3.353,x=>ctx.modules.repeat('photovoltaic',collector,g,x,H,45.317+j*3.372),-14.482)
   }
   trunkline(g,[[-1.127,44.419],[-1.143,56.182],[4.743,56.182],[4.756,53.136]],H,.353)
   hvac(ctx,g,2.241,H,48.631,3,1.559,Q)
   motorhouse(ctx,g,19.177,H,37.745,8.537,2.412,7.281,0,0xbaa38b)
   hvac(ctx,g,24.573,H,19.229,3,1.711,Q)
   motorhouse(ctx,g,18.138,H,-42.815,8.968,1.879,6.269,0,0x9c907e)
   stacks(ctx,g,-9.31,H,-54.623,4,1.127)
   stacks(ctx,g,14.276,H,-4.826,2,.976)
   trunkline(g,[[11.577,34.512],[15.019,25.361],[14.99,14.464],[20.654,14.299],[20.654,-11.571]],H,.382)
   antenna(ctx,g,22.641,H,-26.787,-.136,.68)
   level(g,258,()=>{
      for(const x of [-24.635,-13.22,3.512]){
         block(g,x,H,-49.086,2.544,.306,1.648,ledge,.047,k.stone)
         top(g,x,H+.318,-49.112,2.329,1.482,c.zinc,k.metal)
      }
   })
 }else{
   motorhouse(ctx,g,-19.331,H,37.512,9.439,2.181,6.443,-Q,0x91837a)
   motorhouse(ctx,g,-18.921,H,-40.741,7.72,1.794,5.67,0,c.ochre)
   hvac(ctx,g,16.891,H,-53.317,2,1.591,0)
   hvac(ctx,g,-13.89,H,7.68,4,1.541,Q)
   stacks(ctx,g,-21.306,H,26.592,3,.977,Q)
   stacks(ctx,g,11.914,H,-53.479,2,1)
   trunkline(g,[[-14.015,37.446],[-12.849,30.354],[-12.837,6.451],[-12.986,-12.637],[-17.88,-14.369],[-17.883,-40.612]],H,.318)
   for(const [x,z,a,d] of [[-7.379,49.732,-.2,.913],[8.224,54.219,.37,.632]]){
     antenna(ctx,g,x,H,z,a,d)
   }
   // A small landing over the lecture theatre and its short access lane.
   level(g,225,()=>{
      for(const [x,z,n] of [[-21.833,-31.853,3],[-21.784,18.6,2],[18.437,48.753,3]]){
         row(n,2.337,X=>{
            block(g,X,H,z,2.129,.203,1.623,c.quartz,.066,k.stone)
            top(g,X,H+.216,z,1.981,1.486,0x887f74,k.roof)
         },x)
      }
   })
 }
}

function westLecture(ctx,g){
 const X=-1.809,Z=4.721,W=23.823,D=14.098,H=8.367
 // A single deep stepped room hidden behind the long western wing.
 // The high rectangular lights meet blind stage walls at the west end.
 const ring=[[-13.73,11.769],[10.213,11.769],[10.213,-2.329],[-13.73,-2.329]]
 outline(g,ring,H,0xcebaa4,0x8c8985,c.bone,.976)
 for(const s of duo){
   const z=Z+s*D/2,a=s>0?0:PI
   bayMap(ctx,g,-1.211,z,a,18.647,5,{y:2.249,H:5.267,f:1,tone:0xdac5a9,wh:.743,ww:.611,style:'grid',active:0,screen:0,open:0})
   g.frame(X,z,a,()=>{
      for(const q of duo){
         const x=q*10.634
         post(g,x,.081,.071,1.293,H-.217,.213,lime,k.wall)
         level(g,166,()=>bead(g,x,.073,.082,1.467,.924,.414,0xb6a089,k.stone))
      }
      row(4,3.761,x=>post(g,x,.972,.063,.337,H-1.021,.264,c.bone,k.wall),s*.619)
      bead(g,0,2.466,.091,19.956,.189,.369,c.clay,k.wall)
   })
 }
 g.frame(-13.759,Z,Q,()=>{
    bayMap(ctx,g,0,0,0,11.463,3,{tone:ivory,y:4.427,H:3.487,f:1,ww:.477,wh:.552,active:.301})
    for(const s of duo){
       post(g,4.194*s,.761,.113,1.177,7.311,.347,c.sand,k.wall)
       level(g,102,()=>bead(g,4.194*s,1.073,.176,1.273,.249,.361,c.clay,k.wall))
    }
    doorPane(g,0,.726,.263,2.537,3.461)
    block(g,0,3.495,.698,4.768,.391,1.558,lime,.053,k.wall)
    stair(g,0,.099,4.89,.738,4,.34,.733)
    lamp(ctx,g,0,3.266,.741,.735)
 })
 const y=H+.701
 level(g,181,()=>{
    for(const s of duo){
       slab(g,-1.236,y,4.77+3.921*s,13.872,.248,1.614,c.quartz,k.metal)
       row(6,2.254,x=>{
          top(g,x,y+.257,4.769+3.921*s,2.107,1.44,0x697c7e,k.shade)
       },-1.236)
    }
 })
 stacks(ctx,g,5.623,y,3.674,3,1.03,Q)
 hvac(ctx,g,-10.515,y,5.978,2,1.578,Q,.857)
}

function eastLecture(ctx){
 const b=buildings[666],g=bench(ctx,b,'lecture',115)
 const ring=b.rings[0],H=9.157,base=1.848
 // The eastern auditorium is larger. Eight surveyed chords describe the
 // outside of a fan. Split broad facets into paired angled lights.
 outline(g,ring,H,0xceb59c,0x8c8b84,ivory,base)
 for(let i=1;i<ring.length-1;i++){
   const [x,z]=ring[i-1],[u,v]=ring[i],L=hypot(u-x,v-z),a=atan2(v-z,u-x)+PI
   const shallow=!i||i===1
   g.frame((x+u)*.5,(z+v)*.5,a,()=>{
      const gates=i===4
      const n=shallow?3:gates?2:2
      const y=gates?4.677:base+.492
      bayMap(ctx,g,0,.041,0,L-.789,n,{y,H:H-y-.532,f:1,tone:ivory,ww:.581,wh:.673,active:0,open:0,screen:0})
      if(gates){
         doorPane(g,0,.593,.236,2.399,3.625)
         block(g,0,3.612,.636,4.125,.429,1.424,ivory,.071,k.wall)
         stair(g,0,.086,4.332,.624,3,.365,.639)
         lamp(ctx,g,0,3.427,.846,.736)
      }else{
         bead(g,0,base+.446,.169,L-.041,.189,.378,c.bone,k.wall)
         level(g,113,()=>{
            row(n,(L-.789)/n,X=>{
               skin(g,X,1.144,.171,1.179,.407,0x6a6259,k.metal)
               row(4,.081,y=>bead(g,X,y,.182,1.185,.042,.083,c.quartz,k.metal),1.331)
            })
         })
      }
      for(const s of duo)post(g,s*(L/2-.2),.181,.186,.431,H-.465,.387,lime,k.wall)
   })
   if(i===6){
      // Keep the last facet, broad and almost straight, continuous with
      // the cut in the eastern wing's inner court.
      const [x2,z2]=ring[7],d=hypot(v-z2,u-x2)
      bayMap(ctx,g,(x2+u)*.5,(z2+v)*.5,atan2(z2-v,x2-u)+PI,d-.761,3,{y:base+1.012,H:5.646,f:1,tone:ivory,ww:.663,wh:.773,active:0,open:0})
   }
 }
 const Y=H+.694
 motorhouse(ctx,g,-5.591,Y,-6.361,6.194,1.754,5.034,0,0xada394)
 hvac(ctx,g,-6.469,Y,4.739,3,1.741,Q,.85)
 stacks(ctx,g,1.983,Y,-1.019,2,.942,Q,.839)
 level(g,173,()=>{
   for(const x of [4.672,6.211]){
      slab(g,x,Y,1.211,1.398,.202,6.918,0xa29a8c,k.metal)
      for(const s of duo)top(g,x,Y+.221,1.211+s*1.693,1.148,3.114,0x777977,k.shade)
   }
 })
 g.emit()
}

export function wings(ctx,stock){
 for(const id of [57,651]){
    const b=buildings[id],s=id===57?1:-1,west=s>0,g=bench(ctx,b,west?'wingW':'wingE',147)
    const ring=west?[
       [-28.562,59.061],[-28.562,42.497],[10.008,42.497],[10.008,-44.32],
       [-27.421,-44.32],[-27.421,-59.07],[10.624,-59.07],[10.624,-53.721],
       [26.073,-53.721],[26.073,-43.77],[28.561,-43.77],[28.561,59.061]
    ]:[
       [28.562,59.51],[28.562,44.343],[-9.77,44.343],[-9.77,-44.635],
       [28.31,-44.635],[28.31,-59.517],[-11.383,-59.517],[-11.383,-55.287],
       [-24.073,-55.287],[-24.073,-44.85],[-28.561,-44.85],[-28.561,59.51]
    ]
    outline(g,ring,lid,west?westTint:eastTint,west?0x938b81:0x989084)
    front(ctx,g,b,s,stock)
    outer(ctx,g,b,s)
    wingRoof(ctx,g,s)
    if(west)westLecture(ctx,g)
    g.emit()
 }
 eastLecture(ctx)
}
