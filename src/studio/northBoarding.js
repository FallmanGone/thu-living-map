// On opposite sides of the gymnasium. The two blocks have unrelated roof
// plans. Only the strip adjoining the canteen has the dark collector rows.
import {Q,duo,round,abs,level,row,rowOf,pick,drop,skin,slab,bead,panel,post,top,lip,brick,tin,
   stone,wall,wood,pane,shade,steel,light,stair,pad,pot,boundary,coping,sheet} from './northKit.js'
import {vent,condenser,glint,door} from './northJoinery.js'
import {glassWall,condenserPack} from './northMarket.js'
import {red,mulberry,plum,lightStone,mortar,ash,metal,roof,classWindow,basement,parapet,lift,
   corrugated,machines,campusDoor} from './northTeaching.js'
const west=17.628,east=16.087
const sandstone=0xc4b5a2,powder=0xe1dccc,slate=0x596469
export const boardingHeights={625:19.119,591:17.846}

function basinWindow(g){
 // The end wall seen in the school's wet summer photo. Alternate squares
 // tilt out. Their pale frames cast a little row of short shadows.
 const width=5.327
 skin(g,0,0,.043,width,.916,0x82766c,stone)
 rowOf(8,width-.114,(x,j,p)=>{
    const open=j%4===2||j%4===1,z=open?.276:.066
    g.quad([x-p/2,.041,z],[x+p/2,.041,z],[x+p/2,.878,.059],[x-p/2,.878,.059],
       open?0x778da3:j===0?0x586474:0x394253,j%4===3?pane:shade)
    level(g,146,()=>{
       const c=open?powder:0xc4bfb6
       lip(g,x,.054,z+.024,p,.081,.072,c,tin)
       for(const s of duo){
          const u=x+s*(p/2-.025)
          g.quad([u-.031,.054,z+.018],[u+.031,.054,z+.018],[u+.031,.91,.088],[u-.031,.91,.088],c,tin)
       }
    })
 })
 lip(g,0,-.047,.146,width+.135,.107,.162,powder,tin)
 lip(g,0,.819,.135,width+.148,.103,.175,powder,tin)
 lip(g,0,.964,.189,width+.241,.115,.241,sandstone)
}
function coldBox(g){
 const c=0x4b535d
 slab(g,0,.012,.0,1.393,2.127,1.383,c,tin)
 slab(g,0,2.103,.0,1.446,.143,1.506,0x77797b,tin)
 skin(g,0,.969,.703,1.175,1.091,0x242b30,shade)
 g.tri([-.58,2.065,.725],[0,.989,.725],[.581,2.065,.725],0x9f9f9d,tin)
 skin(g,.342,.743,.724,.142,.157,0xe9be5c,tin)
 level(g,105,()=>{
    row(7,.131,x=>skin(g,x,.232,.729,.033,.544,0x676569,tin))
    for(const s of duo){
       skin(g,s*.616,.051,.741,.056,2.006,0x747676,tin)
       post(g,s*.492,.043,-.491,.187,.823,.142,slate,tin)
    }
    row(5,.078,u=>top(g,0,2.257,u,.874,.058,0x3e464d,tin))
 })
}
function grate(g,w){
 for(const s of duo)post(g,s*w*.5,.015,0,.089,2.394,.087,slate,tin)
 for(const h of [.221,1.978,2.261])lip(g,0,h,.024,w,.077,.087,slate,tin)
 level(g,146,()=>rowOf(round(w/.161),w,x=>bead(g,x,.086,.041,.031,2.15,.041,slate,tin)))
}
function serviceEnd(ctx,g,w){
 for(let i=1;i<6;i++)ctx.repeat('eight lights',basinWindow,g,-.96,1.227+i*2.877,.014)
 for(const y of [.996,2.078])lip(g,0,y,.093,w,.212,.164,lightStone)
 pad(ctx,g,-1.221,1.616,8.92,3.32,0x908576,.135)
 slab(g,-1.228,.132,1.451,8.061,.194,2.691,0x7a7067,stone)
 row(5,1.553,x=>ctx.repeat('boarding chiller',coldBox,g,x,.323,1.449),-1.228)
 for(const s of duo)g.frame(-1.228+4.115*s,1.621,-Q*s,()=>grate(g,3.054))
 row(4,2.054,x=>g.frame(x,3.152,0,()=>grate(g,2.052)),-1.228)
 for(const x of [-7.819,6.876])drop(g,x,.129,west-.387,mortar)
 ctx.clear(g,-1.257,1.557,8.642,3.238,true,true,true)
}
function dormSash(g){
 // Four tall casements, with a dark glazed lower sill in the central pair.
 const h=1.82
 lip(g,0,-.116,.196,2.074,.131,.243,powder)
 lip(g,0,h-.018,.111,2.126,.113,.17,sandstone)
 for(const s of duo)skin(g,s*.98,0,.07,.068,h,powder,tin)
 level(g,146,()=>{
    for(const u of [-.496,.496,0])skin(g,u,0,.082,.049,h,powder,tin)
    skin(g,0,1.293,.081,1.976,.066,powder,tin)
    skin(g,0,.441,.081,.987,.061,powder,tin)
    for(const s of duo)skin(g,s*.818,.099,.046,.261,1.177,0x757f85,wood)
 })
}
function sleepingWindow(ctx,g,x,y,z){
 skin(g,x,y,z+.026,1.994,1.835,pick(g.rand,[0x516071,0x757d81,0x354756,0x53707c]),g.rand()<.318?pane:shade)
 ctx.repeat('boarding sash',dormSash,g,x,y,z,0,1,184)
}
function apron(g,w,y){
 lip(g,0,y+.017,.764,w+.047,.194,.791,lightStone)
 lip(g,0,y+.693,.782,w+.017,.126,.183,powder)
 skin(g,0,y+.212,.74,w,.482,0xbeb6ad,stone)
 skin(g,0,y-.058,.613,w,.096,0x715747,stone)
 level(g,146,()=>{
    rowOf(round(w/1.751),w,x=>skin(g,x,y+.214,.762,.042,.481,ash,stone))
    for(const s of duo)bead(g,s*w/2,y+.043,.751,.134,.766,.817,mortar,stone)
    lip(g,0,y+.891,.767,w,.064,.099,slate,tin)
    rowOf(round(w/1.251),w,x=>skin(g,x,y+.77,.767,.048,.171,slate,tin))
 })
}
function longSash(g){
 // In the international school's open-day view a pale frame runs all
 // the way across the wall. Four lower panes and narrow toplights.
 const w=3.967
 lip(g,0,-.096,.12,w,.115,.158,powder,tin)
 lip(g,0,1.797,.153,w,.144,.162,0xe0d9cb,tin)
 skin(g,0,1.429,.108,w,.086,powder,tin)
 row(5,.971,x=>skin(g,x,.021,.1,.089,1.883,powder,tin))
 level(g,146,()=>{
    row(4,.956,x=>skin(g,x,1.483,.064,.039,.36,powder,tin))
    skin(g,0,.249,.071,w,.058,metal,tin)
    for(const s of duo)skin(g,s*1.727,.139,.068,.367,1.246,0xa6a5a2,wood)
 })
}
function ribbons(ctx,g,w){
 const t=(w-1.212)/16
 row(9,2*t,(x,j)=>{
    bead(g,x,.616,.228,.257,west-.744,.328,powder,stone)
    if(j%3===1)drop(g,x+.186,.319,west-.198,powder)
 })
 for(let i=0;i<6;i++){
    const h=.263+i*2.877
    lip(g,0,h+.829,.174,w-.973,.178,.24,powder)
    row(16,t,(x,j)=>{
       const y=h+.933
       skin(g,x,y,.026,t,1.848,pick(g.rand,[0x4e6070,0x6c747d,0x5f7581,0x7e868b]),g.rand()<.285?pane:shade)
       ctx.repeat('west ribbon light',longSash,g,x,y,.016,0,t/3.967,184)
       if(i>0&&j%2===0){
          const u=x+t*.5
          lip(g,u,h+.037,.717,2.072,.136,.811,0xccbea9)
          for(const s of duo)if(g.rand()>.079)condenser(ctx,g,u+s*.506,h+.171,.313,.868)
       }
    })
 }
}
function westFace(ctx,g,w){

 const t=(w-2.732)/19
 for(let i=0;i<6;i++){
    const y=.307+2.877*i
    row(19,t,(x,j)=>{
       if(i===0&&abs(j-9)<2)return
       if(j===3||j===15){
          skin(g,x,y-.162,.025,t-.992,2.876,0x934739,brick)
          classWindow(ctx,g,x,y+.296,.061,'slit',.291,false)
       }else{
          sleepingWindow(ctx,g,x,y+.786,.017)
       }
    })
    if(i>0){
       for(const [j,k]of [[1,3],[9,11],[17,3]])g.frame(t*(j-9),0,0,()=>apron(g,t*k-.153,y-.026))
    }
 }
 for(const j of [2.5,3.5,14.5,15.5]){
    const u=t*(j-9)
    panel(g,u,.119,.492,.493,west-.399,.535,red,brick)
    drop(g,u-.046,.573,west-.314,mortar)
 }
 campusDoor(ctx,g,0,.011,8.397,2.512,slate)
 lip(g,0,2.927,2.073,9.607,.142,2.112,powder)
 for(const s of duo){
    pot(ctx,g,s*3.671,1.292,.405,.895,'fern')
    post(g,s*4.167,.421,1.663,.311,2.566,.334,sandstone,stone)
 }
}
function westBlock(ctx,g,b){
 sheet(g,b.rings,west,0x8e897e)
 boundary(g,b.rings[0],(w,j,c,s)=>{
    basement(g,w,west,0xa24b3d)
    parapet(g,w,west,powder)
    if(w>24)(c<0?westFace:ribbons)(ctx,g,w)
    else if(s<0)serviceEnd(ctx,g,w)
    else {
       for(const y of [1.018,2.106])lip(g,0,y,.126,w,.163,.173,sandstone)
       for(let i=1;i<6;i++)for(const x of [-4.63,-2.784,3.169,5.018])classWindow(ctx,g,x,.627+i*2.877,.029,'slit',.21,false)
       door(ctx,g,0,.043,.284,2.394,2.127,slate,true)
       lip(g,0,2.671,1.589,3.798,.239,1.782,0x9b9283)
       pad(ctx,g,0,.99,3.853,2.121,0xaa9678,.129)
       stair(g,0,.137,.619,3.145,.161,.55,2,0x978374)
       glint(ctx,g,0,2.468,1.089,.366)
    }
 })
 // Two long raised blocks and two lower square caps define the roof.
 lift(g,-26.458,-4.541,8.274,5.72,west,1.439,0x826c5d,0x8f8675)
 lift(g,7.116,-4.925,27.552,4.922,west,1.479,0x756355,0x8b8678)
 lift(g,-17.303,-1.958,6.746,6.162,west,.758,0x8e857a,0xb8ad95)
 lift(g,3.928,3.074,7.484,4.538,west,.952,0x908273,0xbdb198)
 for(const x of [-28.115,-11.516,22.787,28.416])vent(ctx,g,x,west,5.792,.761)
 condenserPack(g,-28.874,west,2.778,2.199,2.024,.838)
 for(const s of duo)level(g,146,()=>row(5,3.031,x=>top(g,x+15.132,west+.043,1.641+s*.347,2.957,.493,0xa49a8a,stone)))
}
function array(g){
 // One inclined bank with inclined tubes, two return pipes and several
 // feet. At map scale only the dark plane and silver cap are needed.
 const x=5.584,H=1.259,h=.339,z=.996
 g.quad([-x,h,z],[x,h,z],[x,H,-z],[-x,H,-z],0x475860,tin)
 lip(g,0,H-.071,-z,2*x,.129,.264,0xb7b9af,tin)
 skin(g,0,h-.117,z,2*x,.134,0x949b94,tin)
 level(g,184,()=>{
    rowOf(6,x*2,u=>{
       for(const s of duo)post(g,u,.008,z*s,.068,(s>0?h:H)-.03,.065,metal,tin)
       g.beam([u,h+.017,z],[u,H+.027,-z],.048,metal,4,tin)
    })
 })
 level(g,105,()=>{
    rowOf(39,x*2,u=>g.quad([u-.072,h+.011,z],[u+.072,h+.011,z],[u+.072,H+.011,-z],[u-.072,H+.011,-z],0x5d7072,tin))
    slab(g,0,.063,.919,11.245,.054,.127,slate,tin)
    row(4,3.579,u=>g.beam([u,h-.052,z],[u,.15,-z],.046,powder,4,tin))
 })
}
function roofPlant(ctx,g){
 for(let j=0;j<4;j++)for(let i=0;i<4;i++){
    if(j<2&&i===3)continue
    ctx.repeat('collector',array,g,-21.284+12.074*j,east+.011,6.739-3.218*i)
 }
 for(const x of [-22.754,-14.126,-5.182,4.623,14.131]){
    lift(g,x,-7.417,7.828,2.712,east,1.113,0x706a5d,0x82908c)
    corrugated(g,x,-7.217,7.418,2.352,east+1.227,0x526160,0,.416)
 }
 lift(g,-12.886,-3.593,3.759,3.584,east,1.712,0x796554,0xbab3a2)
 for(const x of [-23.619,-18.238])condenserPack(g,x,east,-3.463,3.428,2.127,1.144)
 for(const z of [-1.034,2.283])vent(ctx,g,24.776,east,z,1.354,Q)
 for(const x of [-25.59,-12.987,.076,13.128])level(g,146,()=>slab(g,x,east+.078,.0,.103,.113,16.799,metal,tin))
}
function eastLong(ctx,g,w,north){
 const k=north?15:16,t=(w-1.126)/k
 row(k,t,(x,j)=>{
    const passage=north&&abs(j-7)<1.74
    if(!passage){
       if(north)classWindow(ctx,g,x,1.026,.02,'white',.62,false)
       else glassWall(ctx,g,x,.932,0,t-.543,2.356,3,0x909089)
    }
    for(let i=1;i<5;i++){
       const y=.463+3.112*i
       sleepingWindow(ctx,g,x,y+.741,.032)
       if(north&&j%4===0)machines(ctx,g,x,y+.186,.047,.811,.728)
    }
    if((j%4===2)&&!passage)drop(g,x-t/2,.17,east-.348,mortar)
 })
 if(!north){
    for(let i=1;i<5;i++)for(const [x,n]of [[-5.956,4],[-.969,4],[4.664,5]])g.frame(x*t,0,0,()=>apron(g,t*n-.234,.407+3.111*i))
    for(const u of [-3.5,1.29])panel(g,u*t,.081,.174,1.044,east-.457,.253,mulberry,brick)
 }else{
    campusDoor(ctx,g,0,.023,7.746,2.921)
    for(let i=2;i<5;i++)lip(g,0,3.17*i+.318,.22,w,.159,.241,lightStone)
    for(const x of [-12.589,13.731])panel(g,x,.122,.311,.491,east-.514,.422,plum,brick)
 }
 lip(g,0,3.472,.254,w+.216,.234,.292,powder)
 lip(g,0,east-.923,.172,w+.144,.153,.202,mortar)
}
function eastBlock(ctx,g,b){
 sheet(g,b.rings,east,0x958e7c)
 boundary(g,b.rings[0],(w,j,c,s)=>{
    if(j===2){
       skin(g,0,13.714,0,w,east-13.714,0xa45941,brick)
       coping(g,w,east-.012,mortar)
       return
    }
    basement(g,w,east,0xa35a42)
    parapet(g,w,east,lightStone)
    if(w>38)eastLong(ctx,g,w,c<0)
    else if(j===0){
       for(let i=0;i<5;i++){
          const y=i*3.112+.883
          for(const x of [-4.572,3.634])classWindow(ctx,g,x,y,.014,'slit',.461,false)
          if(i)classWindow(ctx,g,-.096,y+.438,.026,'toilet',.254,false)
       }
       lip(g,0,3.437,.174,w+.144,.193,.202,lightStone)
       lip(g,0,east-.882,.138,w+.139,.157,.162,mortar)
       door(ctx,g,0,.067,.146,2.623,2.331,steel,true)
       lip(g,0,2.724,1.433,3.598,.212,1.574,lightStone)
       glint(ctx,g,0,2.576,1,.316)
    }else if(j===4){
       for(let i=0;i<4;i++)classWindow(ctx,g,0,i*3.11+1.859,.018,'toilet',.264,false)
    }
 })
 roofPlant(ctx,g)
}
export function boarding(ctx){
 ctx.draw(625,westBlock)
 ctx.draw(591,eastBlock)
}
