import {
   B,F,box,bead,post,turn,orb,row,level,wall,rect,face,reveal,line,tint,plumbing,vary,pick,slope,
   lattice,trim,GLASS,DARK,WOOD,IRON,STONE,brick,Q,PI,BOTH,max,min,round,abs,plum,rawStone,verge,
   tree,thicket,edgeFlowers,beacon,litter,kerb,pad,apron,seat,stand,pot
} from './southernKit.js'
import {skirts,board,entrance,wallLamp,tag,landing} from './southernBrick.js'
import {stretch,air} from './southernLane.js'

const paper=0xd0c9b3,tile=0x73706b,beam=0x67443a,windowRed=0x8c382d,woodRed=0x9a3529,
      pine=0x446059,letter=0xe3b253,slate=0x928375

// The paired slopes turn into a shallow convex crown. No heavy ridge runs
// down these courtyards. The edge of the curve is visible on the hard gables.
export function barrel(g,w,d,H,rise,roof=tile,door=false,rich=true){
   const X=w/2+.089,Z=d/2+(door?.31:.547),Y=H+(door?.094:.158),
         P=door?.297:.559,coat=door?0x93816d:0xb7aa96,over=door?.063:.138
   const lineOfRoof=[[Z,Y],[P,Y+rise*.879],[P*.428,Y+rise*.983],[0,Y+rise]]
   for(const s of BOTH){
      g.frame(0,0,s<0?PI:0,()=>{
         for(let j=1;j<lineOfRoof.length;j++){
            const [a,b]=lineOfRoof[j-1],[u,v]=lineOfRoof[j]
            slope(g,[-X,b,a],[X,b,a],[X,v,u],[-X,v,u],roof,{warm:false,rolls:j===1&&rich,nose:j===1})
         }
         board(g,0,Y-over-.048,Z,w+.133,over+.048,door?0x68443c:beam)
         level(g,146,()=>{
            const n=max(3,round(w/.473))
            row(n,w/n,u=>{
               const x=pick(g.rand,[0x667266,0x797969,0x7d6e56])
               F(g,u,Y-over-.156,Z-.071,.102,.138,x,WOOD)
            })
            box(g,0,H-.107,d/2+.216,w,.109,.556,tint(beam,.917),WOOD)
         })
      })
      g.frame(s*w/2,0,-s*Q,()=>{
         for(let j=1;j<lineOfRoof.length;j++){
            const [u,v]=lineOfRoof[j-1],[t,y]=lineOfRoof[j]
            const last=j===3
            if(last)g.tri([-u,v,0],[u,v,0],[0,y,0],0x9c8c7b,brick)
            else g.quad([-u,v,0],[u,v,0],[t,y,0],[-t,y,0],0x9c8c7b,brick)
            for(const e of BOTH){
               line(g,e*u,v-over*.493,e*t,y-over*.493,.107,over,.149,coat,STONE)
               level(g,105,()=>line(g,e*u,v-over*1.19,e*t,y-over*1.19,.043,.054,.071,0x786358,WOOD))
            }
         }
         F(g,0,H-.025,0,Z*2,Y-H+.027,0x9b8c79,brick)
      })
   }
}

function paintedWindow(g,green){
   const wood=green?pine:0x81392f
   level(g,184,()=>{
      for(const s of BOTH){
         const X=s*.47
         for(const d of BOTH){
            F(g,X+d*.422,.0,.0,.067,1.667,wood,WOOD)
            F(g,X,.799+.745*d,.011,.883,.068,wood,WOOD)
            F(g,X+d*.163,.039,.006,.038,1.558,wood,WOOD)
         }
         F(g,X,.667,.027,.878,.061,wood,WOOD)
         if(green)level(g,84,()=>{
            for(const e of BOTH){
               for(const d of BOTH){
                  F(g,X+e*.251,.053,.012,.033,1.52,wood,WOOD)
                  F(g,X,.855+.496*d,.018,.826,.038,wood,WOOD)
                  F(g,X+.316*e,.666+.433*d,.026,.278,.045,wood,WOOD)
               }
            }
         })
      }
      bead(g,0,-.088,.116,2.14,.12,.16,windowRed,WOOD)
      for(const s of BOTH)bead(g,s*.972,-.06,.094,.121,1.772,.151,windowRed,WOOD)
      bead(g,0,1.623,.115,2.16,.156,.171,windowRed,WOOD)
   })
}

function hall(ctx,g,x,z,w,d,H,bays,style=0,angle=0,entry=true){
   const side=(style===2||style===3),door=style===1||style===2,
         c=vary(g,style===1?0x968a78:style===2?0x8f877c:0x988979,.052),
         roof=vary(g,style===1?0x827160:tile,.064),dz=d/2,W=w/bays
   g.frame(x,z,angle,()=>{
      g.frame(0,dz,0,()=>{
         const center=entry?Math.floor((bays-1)/2):-1,holes=[],windows=[]
         row(bays,W,(u,i)=>{
            if(i===center)holes.push(rect(u,.571,1.408,2.512))
            else{
               const width=min(1.912,W-.412),h=1.646
               windows.push([u,1.412,width,h,i])
               holes.push(rect(u,1.412,width,h))
            }
         })
         face(g,rect(0,0,w,H),holes,0,c,brick)
         for(const [u,v,L,h,i] of windows){
            reveal(g,rect(u,v,L,h),0,.123,tint(c,.827),brick)
            F(g,u,v,-.116,L,h,vary(g,0x515f5b,.11),i%3===0?DARK:GLASS)
            if(L>1.864){
               ctx.repeat(style===1?'jade lattice':'red lattice',q=>paintedWindow(q,style===1),g,u,v,-.03)
            }else level(g,184,()=>{
               row(3,L/4,k=>F(g,u+k,v,-.052,.046,h,style===1?pine:windowRed,WOOD))
               bead(g,u,v-.066,.061,L+.128,.085,.192,windowRed,WOOD)
               F(g,u,v+.953,-.026,L,.068,windowRed,WOOD)
            })
            if(style===1&&angle===0)level(g,84,()=>{
               // A row of little amber ornaments along the sill inside no. 16.
               row(5,.349,a=>{
                  g.cyl(u+a,v+.044,.096,.078,.106,.114,0xd29850,7,WOOD)
                  g.cyl(u+a,v+.149,.096,.09,.04,.066,0xe8b36c,7,WOOD)
               })
            })
         }
         if(entry){
            const U=(center-(bays-1)*.5)*W
            entrance(g,U,.571,1.408,2.512,style===1?plum:windowRed,.414,2,true)
            landing(g,U,.111,1.869,.597,3,.116)
            if(door||!side)wallLamp(ctx,g,U+.987,2.76,.031,.272)
         }
         level(g,267,()=>{
            for(const s of BOTH)bead(g,s*(w/2-.121),.124,.114,.226,H-.127,.166,tint(c,1.124),brick)
            row(bays-1,W,u=>bead(g,u,.408,.084,.113,H-.411,.114,windowRed,WOOD))
            bead(g,0,H-.361,.115,w,.18,.171,beam,WOOD)
            F(g,0,.095,.019,w,.303,tint(rawStone,.871),STONE)
         })
      })
      g.frame(0,-dz,PI,()=>{
         F(g,0,0,0,w,H,c,brick)
         skirts(g,w,.514,rawStone,door)
         level(g,184,()=>{
            for(let i=0;i<3;i++)bead(g,0,H-.347+i*.114,.048+i*.073,w,.112,.097+i*.07,vary(g,c,.051),brick)
            row(max(1,bays-1),W,u=>{
               F(g,u,H-1.249,.022,.881,.535,0x544c46,DARK)
               F(g,u,H-1.253,.038,.07,.546,woodRed,WOOD)
               bead(g,u,H-1.348,.092,1.098,.088,.103,0xb2a58f,STONE)
            })
         })
      })
      for(const s of BOTH)g.frame(s*w/2,0,-s*Q,()=>{
         F(g,0,0,0,d,H,c,brick)
         skirts(g,d,.502,rawStone,false)
         level(g,105,()=>{
            for(const side of BOTH){
               const x=side*(d/2-.128)
               bead(g,x,.33,.071,.311,H-.312,.092,tint(c,.942),brick)
               for(let i=0;i<3;i++)bead(g,x,H-.361+i*.139,.109,.354+.091*i,.136,.123,tint(c,1.141),brick)
            }
         })
      })
      barrel(g,w,d,H,min(2.042,d*.274),roof,false,door)
      ctx.clear(g,0,0,w+.124,d+.527,true)
      if(door&&bays>=4)plumbing(g,-w*.5+.412,.104,d*.5+.191,H-.134)
   })
}

function crossing(ctx,g,x,z,angle,num,open=false){
   g.frame(x,z,angle,()=>{
      const w=1.965,start=.837,H=3.91,W=w+1.402
      for(const s of BOTH){
         box(g,s*(w*.5+.324),.022,0,.673,H,.843,0x988675,brick)
         B(g,s*(w*.5+.317),.012,.015,.731,.904,.886,0x9f8f7b,.03)
         box(g,s*(w*.5+.019),start,.066,.146,2.759,.298,woodRed,WOOD)
      }
      box(g,0,3.364,0,2.265,.549,.72,woodRed,WOOD)
      level(g,184,()=>{
         for(const s of BOTH){
            bead(g,0,H-.159+s*.074,.606,W+.115,.121,.346,s<0?0x99674f:0xaf9f82,brick)
            box(g,s*.546,3.338,.482,.128,.143,.211,beam,WOOD)
         }
      })
      if(!open){
         for(const s of BOTH){
            const w2=(w-.157)*.5
            box(g,s*w2*.5,start,-.012,w2-.006,2.573,.167,s<0?0xae3929:0xa63527,WOOD)
            level(g,105,()=>{
               for(const z of [1.014,1.677])post(g,s*.121,z+.143,.098,.069,.109,.081,0xf7c167,IRON)
               trim(g,s*w2*.5,start+.122,.081,w2-.142,2.293,.039,0x972d25,.064,WOOD)
               for(const k of [.213,.554,.931])orb(g,s*.272,start+2.41*k,.144,.042,0xc78f4e,IRON,6)
            })
         }
      }else{
         for(const s of BOTH)g.frame(s*.932,.014,s*1.483,()=>{
            box(g,-s*.418,start,.0,.847,2.541,.167,0x8d3026,WOOD)
            level(g,146,()=>trim(g,-s*.419,start+.192,.092,.698,2.186,.037,0x77251d,.064,WOOD))
         })
      }
      B(g,0,start-.134,.104,2.218,.141,.816,0xbdaa92,.049)
      barrel(g,W+.21,1.246,H,.392,tile,true,true)
      landing(g,0,.527,2.06,start,5,.114,.234)
      tag(g,1.397,2.728,.462,'照澜院',.602,.299,0xc49336)
      tag(g,1.397,2.411,.462,num+'号',.602,.308,0xc49336)
      wallLamp(ctx,g,-1.383,2.976,.427,.36)
      g.threshold(0,.913,2.127,1.861,0,3.472)
      if(open){
         B(g,-4.117,2.248,.252,3.787,.867,.182,0xba7845,.038,WOOD)
         level(g,184,()=>{
            g.sign('清 华 大 学',-4.117,2.874,.355,2.298,.353,0x4c3024)
            g.sign('纪 念 品 服 务 部',-4.117,2.469,.356,3.124,.373,0x47281d)
         })
         g.frame(0,0,Q,()=>{
            for(let j=0;j<4;j++)box(g,-1.724+j*.39,.095+.166*j,0,.418,.187,1.763,rawStone,STONE)
         })
      }
      pad(ctx,g,0,2.992,2.793,2.346,0xb9a78f,.129)
      for(const s of BOTH){
         B(g,s*3.123,.006,1.373,3.244,.499,2.145,0x978676,.034,brick)
         box(g,s*3.127,.446,1.418,3.381,.119,2.192,0xc5b398)
         g.flat(s*3.128,.582,1.396,3.091,1.882,0x795c42,0,WOOD)
         thicket(ctx,g,[[s*1.946,1.29,.672],[s*3.479,1.367,.959],[s*4.392,1.534,.711]],num%4,.769,.584)
         edgeFlowers(ctx,g,[[s*1.751,2.015,.649],[s*4.41,2.031,.826]],num%5,.417,.573)
      }
   })
}

function screen(ctx,g,x,z,L,H=3.193,a=0,c=0x988673){
    if(L<.061)return
    g.frame(x,z,a,()=>{
       box(g,0,.011,0,L,H,.327,c,brick)
       box(g,0,H-.083,0,L+.057,.123,.441,tint(c,1.193),STONE)
       level(g,184,()=>{
          for(const s of BOTH){
             g.frame(0,s*.167,s<0?PI:0,()=>skirts(g,L,.553,0xb18c6c,s>0))
             F(g,0,H-.27,s*.194,L,.115,tint(c,.812),brick)
          }
       })
       ctx.clear(g,0,0,L,.491,true)
    })
}

function western(ctx,g){
   // The two southernmost yards have gates along the street. No. 16
   // opens onto the west lane and no. 15 looks out to the south.
   ctx.thin(g,-.396,.312,41.581,78.391)
   pad(ctx,g,-1.309,-6.205,31.144,56.126,0xb8a489,.113)
   pad(ctx,g,.331,24.813,32.963,20.607,0xb8a995,.113)
   hall(ctx,g,-1.347,-30.467,31.219,7.398,3.918,11,0)
   hall(ctx,g,-8.976,-18.191,15.765,7.431,3.71,5,4)
   hall(ctx,g,6.779,-18.364,15.159,7.637,3.972,5,0)
   hall(ctx,g,-8.939,-3.376,15.961,10.778,4.212,5,1)
   hall(ctx,g,6.731,-3.311,15.146,10.867,3.92,5,0)
   hall(ctx,g,-8.663,18.171,16.571,7.78,3.963,5,2)
   hall(ctx,g,8.283,18.632,17.192,7.593,3.87,5,0)

   // Aspect ratios of the six measured courtyard voids govern the adjoining
   // wings. A full rectangle here would erase several real shafts of light.
   for(const [x,z,w,d,a] of [
      [-14.471,-24.565,4.524,4.886,-Q],[-1.39,-24.404,4.426,5.715,Q],
      [11.313,-24.571,4.451,5.874,Q],[-15.324,-11.454,5.427,3.073,-Q],
      [-1.897,-11.49,5.389,8.814,Q],[11.267,-11.493,5.401,5.707,Q],
      [11.642,8.409,11.559,5.142,Q],[3.432,28.513,11.931,6.595,-Q],[14.238,27.664,10.593,5.377,Q]
   ])hall(ctx,g,x,z,w,d,3.198,w>9?3:1,3,a,false)
   hall(ctx,g,-14.511,5.487,6.738,4.724,3.392,3,1,-Q,false)
   hall(ctx,g,-4.412,9.941,7.792,4.431,3.296,3,1,Q,false)
   hall(ctx,g,-14.38,27.887,11.473,5.041,3.286,3,3,-Q,false)
   screen(ctx,g,-1.196,7.834,12.143,2.469,Q)
   screen(ctx,g,-1.207,-25.273,2.483,2.21,Q)
   screen(ctx,g,-16.682,13.25,1.787,3.132,Q)
   screen(ctx,g,-16.693,9.058,1.434,3.164,Q)
   screen(ctx,g,-10.594,34.059,12.328)
   screen(ctx,g,-.335,34.059,1.633)
   screen(ctx,g,2.718,34.061,5.171)
   screen(ctx,g,13.685,34.024,6.542)
   crossing(ctx,g,-16.703,10.987,Q,16,true)
   crossing(ctx,g,-2.813,34.078,0,15)
   crossing(ctx,g,8.188,34.066,0,14)
   // An internal flagstone walk to the small courtyard shop, visible
   // between the two red gate leaves from the west.
   apron(ctx,g,-9.247,7.629,5.15,8.278,false,.144)
   tree(ctx,g,-10.033,7.58,5.546,'scholar')
   seat(ctx,g,-8.271,13.035,PI,.143)
   for(const x of [-10.317,-8.996,-7.664])pot(ctx,g,x,3.209,.128,.683,'salvia')
   for(const [x,z] of [[5.924,7.963],[-8.882,29.732]]){
      tree(ctx,g,x,z,4.219+g.rand()*1.176,'apple')
      ctx.put(g,'lilac',x+1.265,z+.623,1.118,.115)
   }
   for(const [x,z] of [[-8.886,-24.513],[5.775,-24.634],[-11.499,-12.589],[5.364,-11.523]]){
      ctx.put(g,'lilac',x,z,1.327,.148)
      ctx.put(g,'hosta',x+.781,z+.284,1.192,.147)
      pot(ctx,g,x-1.076,z+.628,.127,.873,'rose')
   }
   stand(ctx,g,4.834,9.182,-.927,2,.136,.128,false)
   ctx.put(g,'rose',4.217,12.038,1.012,.122)
   ctx.put(g,'hosta',6.874,12.13,1.086,.122)
   seat(ctx,g,7.003,12.955,PI,.143)
   seat(ctx,g,-3.798,29.112,Q,.127)
   air(ctx,g,-7.332,2.867,34.23)
   air(ctx,g,.911,2.931,34.235,.922)
   tag(g,-6.339,2.487,34.261,'照澜院',1.042,.378,0xb89142)
   // The lane and the kerb are not parallel to the roof ridges.
   stretch(ctx,g,-22.174,-36.474,-22.421,39.423,3.914,.107,0xb8a78c,2)
   stretch(ctx,g,-24.872,10.96,-17.387,10.96,4.31,.116,0xc7b395)
   stretch(ctx,g,-22.177,39.354,18.171,39.728,3.293,.111,0xbcb098,2)
   stretch(ctx,g,-26.283,-35.851,17.947,-35.992,2.951,.12)
   for(const x of [-2.794,8.212])stretch(ctx,g,x,36.888,x,40.334,2.821,.133)
   stand(ctx,g,-23.697,15.459,Q,5,.111,.114,false)
   stand(ctx,g,-24.027,-9.764,Q,4,.173,.114,false)
   stand(ctx,g,13.748,39.877,.041,7,.112,.121)
   beacon(ctx,g,-20.217,-23.886,.071,.932)
   beacon(ctx,g,3.068,37.846,.081,.926)
   for(const [x,z,h,t] of [[-24.709,-30.546,13.889,'plane'],[-19.61,-21.648,9.188,'apple'],[-19.237,-4.314,12.879,'scholar'],
      [-24.859,.879,10.678,'plane'],[-19.783,19.717,9.385,'ginkgo'],[-24.628,27.561,13.675,'scholar'],
      [-18.684,31.042,7.427,'apple'],[-12.612,37.627,10.711,'plane'],[13.515,37.531,8.64,'scholar'],
      [17.336,-28.679,8.621,'plane'],[17.217,4.642,8.762,'apple']]){
      tree(ctx,g,x,z,h,t)
      if(x>-23)verge(ctx,g,x,z+.451,.052,.712+g.rand()*.294,round(abs(z))%6,false)
   }
   for(const z of [-34.749,-22.013,-8.814,14.685,26.733]){
      thicket(ctx,g,[[-19.097,z,.787],[-18.822,z+3.905,1.377],[-19.213,z+8.337,.982]],z>0?1:3)
      edgeFlowers(ctx,g,[[-19.867,z,1.083],[-19.721,z+4.596,.931]],z<0?4:1,.584)
   }
   thicket(ctx,g,[[-16.383,35.348,.649],[-12.042,35.589,1.433],[-9.783,35.49,1.038]],2)
   ctx.thin(g,-44.323,10.904,51.157,22.838)
   thicket(ctx,g,[[-33.381,-4.853,.716],[-34.397,3.613,1.419],[-33.943,8.261,.968]],3,1.28)
   verge(ctx,g,-35.787,14.392,-.713,1.166,1,true)
}

function south(ctx,g,b){
   // The eleven and twelve yards share an eave. The left ear room of
   // the east residence follows the earlier wall line of its neighbour.
   ctx.thin(g,1.418,1.1,47.816,26.117)
   pad(ctx,g,-.136,2.497,39.804,21.385,0xb7a78d,.117)
   hall(ctx,g,-10.171,-4.343,18.764,7.356,3.842,5,0)
   hall(ctx,g,7.013,-4.368,15.437,7.33,4.077,5,2)
   hall(ctx,g,17.15,-4.439,4.716,7.137,3.577,1,3,0,false)
   hall(ctx,g,-3.516,4.327,9.607,5.813,3.479,3,3,-Q,false)
   hall(ctx,g,7.064,4.102,9.514,5.681,3.557,3,2,-Q,false)
   screen(ctx,g,-19.591,5.364,11.851,2.681,Q)
   screen(ctx,g,19.536,5.149,12.177,2.881,-Q)
   screen(ctx,g,-16.327,11.244,6.874,3.12)
   screen(ctx,g,-4.446,11.244,10.467,3.14)
   screen(ctx,g,6.552,11.244,9.534,3.151)
   screen(ctx,g,17.421,11.244,4.673,3.128)
   crossing(ctx,g,-11.318,11.24,0,13)
   crossing(ctx,g,1.298,11.24,0,12)
   crossing(ctx,g,13.212,11.24,0,11)
   tag(g,16.897,2.287,11.492,'照澜院 11 号',1.825,.481,0x92623a)
   air(ctx,g,-6.892,2.752,11.413,.841)
   g.frame(-4.325,11.41,0,()=>ctx.ivy.cover(g,4.663,.518,3.288,[],{depth:.118,amount:.837,grade:.789}))
   line(g,13.121,3.376,13.677,3.367,11.88,.061,.054,0xc8925d,IRON)
   seat(ctx,g,-1.617,8.457,PI,.13)
   for(const x of [11.193,11.919,12.649])pot(ctx,g,x,1.574,.127,.954,'blush')
   for(const [x,z] of [[-15.066,5.417],[3.202,6.451],[17.371,3.734]]){
      tree(ctx,g,x,z,6.044+g.rand()*1.968,'apple')
      verge(ctx,g,x-.394,z+.813,.032,.828,2,false)
   }
   stretch(ctx,g,-22.276,16.221,29.176,16.721,3.131,.116,0xc2b59e,2)
   stand(ctx,g,-15.414,15.91,.059,4,.191)
   stand(ctx,g,6.971,16.1,-.024,5,.071)
   seat(ctx,g,23.145,15.771,-.015)
   ctx.put(g,'lilac',20.747,10.726,1.467)
   verge(ctx,g,24.916,13.133,.136,1.31,0)
   tree(ctx,g,26.754,9.142,10.818,'plane')
   tree(ctx,g,23.424,-5.332,12.872,'ginkgo')
   tree(ctx,g,-17.454,14.332,9.422,'scholar')
   tree(ctx,g,5.347,14.114,7.918,'scholar')
   thicket(ctx,g,[[20.784,-8.519,1.433],[21.566,-.416,.817],[21.313,5.889,1.476]],2,1.237)
   edgeFlowers(ctx,g,[[20.107,3.449,.988],[20.334,8.531,1.087]],1,.533)
   edgeFlowers(ctx,g,[[21.167,14.049,1.236],[24.314,14.068,.957]],3,.426)
   stretch(ctx,g,-19.476,-10.372,26.582,-10.611,2.346,.113,0xbba993)
   stretch(ctx,g,26.378,-10.686,28.626,16.587,2.614,.105)
   stand(ctx,g,12.146,-10.572,-.061,6,.123,.12,false)
   litter(ctx,g,29.644,13.258,-.248)
}
export function courtyards(ctx){
   ctx.draw(731,western)
   ctx.draw(320,south)
}
export const courtyardHeights={731:6.43,320:6.26}
