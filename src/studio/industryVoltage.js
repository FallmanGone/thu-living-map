// The southern service lane in the survey ends on the centre of the
// high bay. The public door belongs to the much shorter cross wing.
import {
 PI,Q,BOTH,k,row,M,L,skin,box,slab,bead,post,socle,bays,ribbon,
 title,foyer,steps,downlight,air,square,flagsLane,kerbstones,gutter
} from './techKit.js'
import {parking,margin} from './techGround.js'
import {facility,vehicleDoor,clerestory,trusses,rainwater,smoke,teal} from './industryKit.js'

const tall=13.694,low=8.739,mid=4.205,width=16.73,depth=29.146
const wall=0xd3c0a4,warm=0xcdb89a,cap=0xc2b8a8,shale=0x69736f,
      ash=0x9d9a8b,reveal=0x9c9787,sash=0x675749,strip=0xe4d5bb,sill=0x8e8370
const high={wall,kind:k.wall,trim:sash,glass:smoke,above:1.586,height:4.368,
     pane:.648,rail:.503,panels:2,lights:4,piers:0,plinth:.718,cap:ash}
const frames={c:warm,glass:teal,metal:sash,kind:k.wall,ww:.528,wh:.469,seam:0,
     depth:.259,horizontal:true,base:0}

function spine(g,x,h){
 // Pilasters carry a small, projecting bearing beneath the eave.
 slab(g,x,.029,.043,.706,h-.176,.416,wall)
 bead(g,x,.005,.068,.893,.804,.528,sill)
 bead(g,x,.784,.096,.873,.161,.522,ash)
 bead(g,x,h-.682,.094,.937,.44,.538,cap)
 M(g,()=>{
    bead(g,x,h-.735,.116,1.016,.093,.597,strip)
    for(const s of BOTH)skin(g,x+s*.301,.933,.259,.071,h-1.603,0xc1af93)
 })
}
function windowBank(g,w,h){
 // Slender cross-rails sit back in the reveals, behind the sill.
 const y=h-high.above-high.height,W=w*high.pane
 bead(g,0,y-.148,.009,W+.297,.181,.537,cap)
 bead(g,0,y+high.height,.024,W+.309,.176,.424,strip)
 M(g,()=>{
    post(g,0,y,-.079,.133,high.height,.193,0x8f8571,k.metal)
    bead(g,0,y+high.height*.5-.053,-.069,W,.124,.181,reveal,k.metal)
    skin(g,0,y+high.height+.174,.034,W+.377,.043,0x9d8c73)
 })
}
function sides(ctx,g,east){
 g.frame(east?12.57:-4.16,6.298,east?-Q:Q,()=>{
    const p=depth/5
    row(5,p,(x,i)=>g.frame(x,0,0,()=>{
       if(east&&i===3){
          // Workers' entrance off the paved side strip.
          const open=2.478,h=3.699
          for(const s of BOTH){
             skin(g,s*(p+open)*.25,0,0,(p-open)*.5,h,wall)
             socle(g,(p-open)*.5,.718,ash,s*(p+open)*.25)
          }
          foyer(ctx,g,0,.154,0,open,h-.145,2,sash,smoke)
          box(g,0,h-.033,.586,open+.616,.231,1.557,cap)
          clerestory(g,p,tall,1,{...high,base:h,plinth:0})
       }else{
          clerestory(g,p,tall,1,high)
          const wide=p*.511
          // A recessed waist panel on the blank lower wall.
          skin(g,0,1.573,.011,wide,4.739,0xc9b699)
          M(g,()=>{
             for(const s of BOTH){
                bead(g,0,1.577+(s+1)*2.317,.036,wide+.131,.136,.177,wall)
                post(g,s*wide*.5,1.573,.027,.146,4.733,.189,0xd6c3a7)
             }
          })
       }
       windowBank(g,p,tall)
    }))
    row(4,p,x=>spine(g,x,tall))
    for(const s of BOTH){
       spine(g,s*(depth*.5-.329),tall)
       rainwater(g,s*p*1.609,tall,.243,0x858c80)
    }
    bead(g,0,tall-.329,.035,depth+.084,.196,.477,cap)
    skin(g,0,tall-.396,.051,depth,.091,0x997e69)
 })
}
function gableEnd(ctx,g){
 g.frame(mid,20.87,0,()=>{
    const d=5.983,s=(width-d)*.5,h=6.254
    for(const u of BOTH)g.frame(u*(width+d)*.25,0,0,()=>{
       clerestory(g,s,tall,1,{...high,pane:.597})
       windowBank(g,s*.946,tall)
       spine(g,u*(s*.5-.323),tall)
       spine(g,-u*(s*.5-.371),tall)
    })
    vehicleDoor(ctx,g,d,h,{cap:cap,hue:0x607773,lintel:1.138,hinged:true,panes:6,over:1.176})
    clerestory(g,d,tall,1,{...high,base:h+.015,plinth:0})
    windowBank(g,d,tall)
    bead(g,0,tall-.309,.019,width+.068,.17,.324,cap)
    // A gable vent and a shallow fold follow the silhouette. Leave the
    // central apron unmarked to align with the mapped access lane.
    skin(g,0,tall+.112,.05,1.535,.632,sash,k.metal)
    for(let i=0;i<5;i++)bead(g,0,tall+.125+i*.122,.092,1.602,.064,.124,ash,k.metal)
    M(g,()=>{
       bead(g,0,h+.792,.029,d+.044,.141,.279,strip)
       for(const s of BOTH)skin(g,s*(d*.5-.184),.517,.176,.206,.424,0xcdb375,k.paint)
    })
 })
 g.frame(mid,-8.278,PI,()=>{
    skin(g,0,low-.032,0,width,tall-low+.04,wall)
    bead(g,0,tall-.379,.013,width+.068,.147,.321,cap)
    for(const u of BOTH){
       skin(g,u*4.221,tall-2.673,.023,1.639,1.032,reveal,k.metal)
       M(g,()=>row(8,.11,v=>bead(g,u*4.221,tall-2.204+v,.062,1.686,.054,.109,ash,k.metal)))
    }
 })
 trusses(g,mid,6.298,depth,width,tall,1.467,shale,{a:Q,wall,side:.412,end:.276,edge:ash,wide:1.521})
}
function portico(ctx,g,d){
 const w=d-1.568,e=4.398,y=.788
 for(const s of BOTH){
    skin(g,s*(w+.785)*.5,.021,0,.789,e,warm)
    slab(g,s*(d-.603)*.5,.519,.183,.493,e-.357,.571,strip)
    L(g,()=>skin(g,s*(d-.603)*.5,1.091,.472,.276,2.84,0xd5c7ac))
 }
 steps(g,0,-.457,d+.947,y,4,.341,2.172,.162,cap)
 foyer(ctx,g,0,y,.044,w,e-y,2,sash,teal,0x87503f)
 box(g,0,e-.078,.816,d+.542,.301,2.244,strip)
 bead(g,0,e+.154,1.898,d+.576,.134,.179,ash,k.metal)
 for(const s of BOTH){
    const x=s*(d*.5-.289)
    slab(g,x,y,1.442,.391,e-y,.396,strip)
    slab(g,x,y,1.442,.529,.424,.536,ash)
    bead(g,x,e-.37,1.445,.482,.131,.496,cap)
    downlight(ctx,g,x*.539,e-.085,1.423,.31,.108)
 }
 skin(g,0,e+.021,0,d,low-e,warm)
 ribbon(g,0,e+.76,.023,2.028,2.237,3,{glass:smoke,casework:sash,division:.685})
 bead(g,0,e+.679,.088,2.226,.129,.259,cap)
 bead(g,0,e+2.937,.051,2.267,.151,.284,strip)
 // A small wayfinding plate uses the short name in the university
 // open-laboratory notices. Its precise mounting position is inferred.
 bead(g,0,e+.019,1.88,2.238,.614,.23,0x785545,k.wood)
 title(g,'高压馆',0,e+.287,2.014,1.461,.418,0xeadab8)
}
function crosswing(ctx,g){
 const w=25.14,d=12.59
 g.frame(0,-20.869,PI,()=>{
    const p=w/5
    row(5,p,(x,i)=>g.frame(x,0,0,()=>{
       if(i===3)portico(ctx,g,p)
       else{
          bays(g,p,.013,low-.013,2,1,frames)
          socle(g,p,.686,sill)
          for(const y of [1.057,5.424])bead(g,0,y-.031,.087,p*.601,.183,.251,strip)
       }
    }))
    for(const x of [-1.51,.39,2.417])rainwater(g,x*p,low,.204,ash)
    bead(g,0,low-.413,.039,w,.151,.316,strip)
    M(g,()=>bead(g,0,low-.289,.071,w,.116,.443,ash))
    air(ctx,g,-9.276,4.193,.079)
 })
 g.frame(-8.365,-8.28,0,()=>{
    bays(g,8.411,0,low,2,2,{...frames,base:.612})
    rainwater(g,-3.892,low)
 })
 for(const s of BOTH)g.frame(s*12.57,-14.575,-s*Q,()=>{
    bays(g,d,.038,low-.038,2,3,frames)
    socle(g,d,.714,sill)
    bead(g,0,low-.326,.027,d+.019,.153,.236,strip)
    M(g,()=>skin(g,0,low-.421,.057,d,.073,0x967658))
    if(s>0)air(ctx,g,4.166,4.197,.124)
 })
 trusses(g,0,-14.575,w,d,low,1.284,0x768079,{wall:warm,edge:ash,wide:1.531,side:.379,end:.293})
}
function aprons(ctx){
 const g=facility(ctx,656,'yard'),t=ctx.garden
 square(ctx,g,.298,-24.169,26.150,6.893,.134,0xb4a697,0,2.571)
 flagsLane(ctx,g,-5.034,-24.251,7.009,6.864,0,.161,0xc5b7a2)
 flagsLane(ctx,g,-16.966,-24.081,3.216,11.897,Q,.143,0xb2a796)
 gutter(g,-5.112,-26.046,7,0,.183)
 margin(ctx,g,6.412,-24.478,11.534,3.601,PI,1.072,2,{fence:true})
 t.grove(g,8.252,-24.696,'ginkgo',8.116,1,.231)
 t.pot(g,-9.147,-21.913,.192,.157)
 t.bowl(g,-8.534,-22.96,'coral',.931,.152)
 t.bowl(g,-1.557,-22.991,'coral',.982,.161)
 t.seat(g,2.765,-21.965,PI,.146)
 parking(ctx,g,-10.738,-26.236,5,PI,{miss:.135,rails:false})
 square(ctx,g,13.657,-7.015,2.257,42.752,.135,0xb6aa9d)
 square(ctx,g,17.004,-11.631,5.252,30.513,.126,0xa9a194,0,3.228)
 square(ctx,g,14.048,-.146,3.289,7.441,.151,0xbdb1a3,0,1.929)
 kerbstones(g,[19.476,-26.662],[19.476,1.876],.179,.211,cap)
 margin(ctx,g,20.977,-12.076,15.872,2.373,Q,1.014,0,{rocks:false})
 t.grove(g,21.121,-9.993,'scholar',8.116,1,.245)
 t.pole(g,19.065,-19.891,.157,.922)
 parking(ctx,g,18.083,-6.496,8,Q,{miss:.149,space:.613})
 // The existing road ends just shy of the centre of the roller doors.
 // Finish the short gap with a concrete pad below the channel grating.
 square(ctx,g,4.183,20.936,16.813,.358,.124,0xad9f8f)
 square(ctx,g,4.208,22.144,6.132,2.714,.107,0xad9f8f,0,2.829)
 square(ctx,g,-1.142,22.914,6.323,4.293,.119,0xb4a490,0,2.451)
 square(ctx,g,-5.366,6.266,2.479,29.692,.121,0xafa598)
 gutter(g,4.181,21.037,7,0,.157)
 margin(ctx,g,-.544,28.873,5.776,6.943,0,1.18,6)
 t.grove(g,-2.527,27.614,'plane',7.659,0,.231)
 margin(ctx,g,13.956,28.497,10.166,3.852,PI,.964,2)
 t.driftShrubs(g,-8.682,6.992,22.987,Q,1.308,.038,2)
 t.fence(g,-6.989,13.056,14.821,Q,1.058,.132,'privet')
 t.trail(g,-7.618,10.113,15.429,Q,.046,'violet',.966)
 t.trail(g,20.194,13.459,15.76,Q,.029,'daisy',.991)
 g.emit()
}
export function voltage(ctx){
 const g=facility(ctx,656)
 sides(ctx,g,true)
 sides(ctx,g,false)
 gableEnd(ctx,g)
 crosswing(ctx,g)
 g.emit()
 aprons(ctx)
}
