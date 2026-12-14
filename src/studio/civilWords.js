// Between the long humanities building and the fan of the reading room.
// Three terraces, quiet quadrangles and slender poles pierced with bamboo.
import {
 shop,level,M,L,N,k,PI,Q,TAU,BOTH,max,min,round,ceil,sin,cos,abs,row,arc,ring,port,along,
 box,block,post,slab,bead,skin,top,area,rails,turn,lamp,tint,vary,steel,chrome,blue,
 alum,ink,slate,night,ash,grey,grout,limestone,sand,zinc,ivory,putty
} from './civilKit.js'
import {paved,paving,gutter,strip,plot,avenue,kerbstones,kerb,walkway,warm,signpost} from './civilGarden.js'
import {stool} from './civilPlaza.js'
const char=0x38383c,agave=0x4f564c,amber=0xffe5aa,brick=0xb07655,cream=0xd4bd9d,sienna=0xb28060,
 peach=0xc19472,flag=0xb6a18e,sedge=0x7d904e,brim=0xaa9a8b
const south=.03343
// Five slender brass lines make a different little cut in each face of
// the post. The stem doubles as a slim strip light at night.
function bamboo(g){
 const h=3.586,d=.261,w=.583
 level(g,-184,()=>slab(g,0,.01,0,.482,h,d,char,k.metal))
 M(g,()=>{
   box(g,0,.007,0,w,.156,.54,slate,k.stone)
   box(g,0,.151,0,w-.074,h-.132,d,char,k.metal)
   bead(g,0,h-.032,0,w-.053,.086,d+.027,steel,k.metal)
   for(const q of BOTH)g.frame(0,0,q>0?0:PI,()=>{
     skin(g,0,.931,.138,.401,2.491,0x463d35,k.metal)
     row(3,.113,(x,i)=>{
       const base=1.087+i*.098,topY=h-.248-i*.105
       skin(g,x,base,.153,.019,topY-base,i===2?cream:amber,k.glow)
       L(g,()=>row(5,.392,(v,j)=>{
         const y=2.147+v+.071*i,s=(i+j)%2===0?1:-1
         skin(g,x,y,.165,.039,.021,cream,k.metal)
         const tip=[x+.092*s,y+.218,.158]
         g.tri([x,y+.046,.158],[x+.057*s,y+.168,.158],tip,amber,k.glow)
         g.tri([x+.057*s,y+.168,.158],[x+.035*s,y+.122,.158],tip,cream,k.metal)
       }))
     })
   })
   for(const a of BOTH)post(g,a*(w*.5-.047),.218,0,.047,h-.254,d+.031,0x524d49,k.metal)
 })
}
const lantern=(ctx,g,x,z,a=0,y=.14,s=.976)=>{
 ctx.stock.put('bamboo',bamboo,g,x,y,z,a,s)
 lamp(ctx,g,x,y+2.214*s,z,.32*s,0)
}
function turf(g,loop,y=.179,border=true,color=kerb,d=.153){
 g.slab([loop],.014,y-.023,tint(color,.825),k.stone)
 const save=g.layer
 g.layer='ground'
 g.cap([loop],y,sedge,12)
 g.layer=save
 if(border)ring(g,loop,len=>{
   slab(g,0,.019,0,len+.063,y+.016,d,color)
   M(g,()=>row(max(1,round(len/1.491)),len/max(1,round(len/1.491)),u=>
      top(g,u,y+.04,0,len/max(1,round(len/1.491))-.026,d+.019,vary(g,color,.081),k.stone)))
 })
}
function cover(g,x,z,y=.159,s=1){
 M(g,()=>{
   g.cyl(x,y-.017,z,.433*s,.423*s,.031,0x9c8a76,13,k.stone)
   g.cyl(x,y-.011,z,.344*s,.336*s,.036,0x65594c,14,k.metal)
   L(g,()=>{
     row(7,.074*s,u=>bead(g,x+u,y+.021,z,.025*s,.02,.382*s,tint(sand,.673),k.metal))
     for(const q of BOTH)bead(g,x,y+.023,z+q*.196*s,.481*s,.014,.028*s,0x89735e,k.metal)
   })
 })
}
function west(ctx,g,t){
 // Two narrow strips of lawn leave a clear cross-axis through the lobby.
 const corner=[164.577,-87.744]
 paving(g,[[146.444,-52.684],[171.763,-53.162],[170.335,-59.444],corner,[162.714,-92.446],
  [149.433,-101.752],[143.159,-106.322]],.134,sienna)
 paving(g,[[148.773,-72.265],[150.771,-64.829],[169.12,-68.911],[166.407,-79.417]],.149,peach)
 port(g,[151.427,-68.356],[166.556,-72.135],w=>{
   strip(g,0,0,w,6.797,.173,0xc79875,0,true)
   for(const a of BOTH)bead(g,0,.168,a*3.427,w,.029,.13,cream)
 })
 for(const [x,z,b,w,a,spots] of [
    [157.973,-61.896,11.649,4.744,1.446,[.0]],
    [154.142,-86.879,12.49,4.323,1.444,[-4.032,3.914]],
    [147.852,-60.91,14.713,2.376,1.507,[-4.628,3.826]],
    [145.699,-87.699,17.821,2.765,1.507,[-5.684,4.162]]
 ]){
   g.frame(x,z,a,()=>{
     turf(g,area(0,0,b,w),.217,true,brim,.154)
     for(const n of spots)lantern(ctx,g,n,.057,.038,.243)
     t.trail(g,-b*.194,-w*.369,b*.359,-.049,.224,'oats',.951)
     t.hedge(g,'sedge',b*.317,w*.354,.878,.433,.225)
   })
 }
 // Cast steps and a low stone kneewall where the level changes.
 port(g,[158.022,-53.358],[179.882,-54.183],w=>{
   const base=.543
   slab(g,0,.034,-.472,w,base,.817,0xb5a18e)
   bead(g,0,base+.03,-.484,w+.118,.144,.912,cream)
   M(g,()=>{
      const n=round(w/1.168)
      row(n,w/n,x=>{
        top(g,x,base+.184,-.491,w/n-.019,.903,vary(g,0xd5c2aa,.047),k.stone)
        skin(g,x-.5*w/n,.029,-.051,.017,base,0x897868,k.stone)
      })
   })
   turf(g,area(.125,-1.889,w-.106,2.173),.376,true,cream)
   lantern(ctx,g,3.171,-1.369,0,.409)
   t.hedge(g,'yew',8.423,-1.638,1.273,.426,.356)
   t.flowering(g,-6.253,-1.912,5.483,1.145,.409,1,.542,3)
 })
 // Amber light spills from the revolving door onto these two timber seats.
 gutter(g,164.072,-68.845,5,1.341,.17)
 cover(g,155.09,-74.968,.171,.923)
 t.bowl(g,164.126,-82.517,'salvia',1.163,.164)
 t.bowl(g,164.566,-81.021,'blush',.783,.164)
 t.pot(g,164.588,-62.918,-.697,.144)
 t.seat(g,160.662,-61.694,-1.695,.157)
 t.seat(g,160.249,-65.089,-1.724,.151)
 t.drift(g,161.563,-63.349,.153,-.262,.846,2)
 t.stops(g,154.579,-66.899,3,-.251,1.41,.187)
 // Narrow hedge and tall overstory toward Xuetang Road.
 for(const [x,z,h,kind,i] of [[140.328,-54.967,14.727,'scholar',1],[139.97,-63.943,16.592,'plane',0],
  [139.847,-70.119,8.221,'apple',1],[138.817,-80.731,17.429,'scholar',2],
  [138.429,-92.146,13.923,'plane',1],[137.775,-99.339,9.845,'ginkgo',2],
  [137.085,-110.312,18.112,'scholar',0],[136.516,-124.798,15.253,'plane',1],
  [136.231,-132.671,10.228,'cedar',2],[135.583,-141.922,16.379,'plane',1],
  [134.813,-152.726,12.916,'ginkgo',2],[134.129,-162.991,16.792,'scholar',0],
  [133.221,-174.911,15.481,'plane',0],[132.698,-180.587,9.649,'apple',1],[131.954,-190.11,14.592,'scholar',2]
 ])t.grove(g,x,z,kind,h,i)
 for(const [x,z,w] of [[141.661,-69.18,29.541],[139.811,-96.882,16.416],[137.633,-122.717,21.214],
    [135.783,-153.311,28.867],[133.352,-182.486,18.119]]){
    t.fence(g,x,z,w,1.505,1.026,.029,'box')
    t.trail(g,x-.653,z+.811,w*.72,1.515,.046,'marigold',.96)
 }
}
function southGarden(ctx,g,t){
 // The black railing recedes under the broad projecting balcony.
 port(g,[188.409,-61.249],[257.452,-63.558],w=>{
   strip(g,-.2,2.782,w-.336,5.899,.129,peach)
   strip(g,-3.561,5.785,w+7.317,2.23,.147,sienna)
   rails(g,-34.341,.259,-.822,22.812,.259,-.822,35,char,1.014,.046,1)
   M(g,()=>row(219,.257,x=>post(g,-5.753+x,.253,-.822,.034,.978,.034,ink,k.metal)))
   for(const [x,b] of [[-21.563,22.724],[5.986,25.884],[20.353,2.001]]){
      turf(g,area(x,1.391,b,3.548),.289,true,peach,.214)
      for(let j=0;j<round(b/5.109);j++){
         const u=x-.5*b+2.381+j*5.372
         const h=6.289+g.rand()*1.845
         t.grove(g,u,1.263,j===2?'ginkgo':'apple',h,j%3,.32)
         M(g,()=>{
           // Light timber tripods of recently transplanted trees.
           for(let n=0;n<3;n++){
              const a=n*TAU/3+.129
              g.beam([u+.934*cos(a),.317,1.263+.904*sin(a)],
                [u+.067*cos(a),1.933,1.263+.11*sin(a)],.044,0x91633c,5,k.wood)
           }
         })
      }
      if(b>5){
        t.driftShrubs(g,x-b*.214,2.083,b*.47,0,.792,.317)
        t.trail(g,x+b*.181,2.541,b*.473,0,.317,'daisy',1.513)
      }
   }
   for(const x of [-32.909,-22.178,-10.614,-.19,10.515,21.278]){
      lantern(ctx,g,x,3.574,.023,.148,.876)
   }
   for(const x of [-29.52,-26.428,-5.312,16.207])t.seat(g,x,3.773,0,.149)
   t.pot(g,-24.077,3.684,.123,.141)
   cover(g,-16.661,5.014,.153)
   strip(g,29.179,3.967,8.437,4.203,.155,peach,0,true)
   t.stops(g,29.478,6.437,4,.009,1.789,.187)
   t.bowl(g,24.742,2.894,'coral',1.338,.173)
   t.bowl(g,33.416,2.834,'rose',1.286,.171)
 })
 turf(g,[[178.496,-55.854],[188.387,-56.119],[188.297,-60.413],[178.181,-59.196]],.247,true,cream)
 t.driftShrubs(g,184.215,-57.916,6.891,-.079,1.379,.278,1)
 t.trail(g,183.246,-56.532,8.628,-.028,.271,'daisy',1.454)
 t.grove(g,185.219,-58.02,'scholar',7.231,1,.278)
 // East alley under the second entrance, sheltered by a pair of cedars.
 avenue(g,[259.544,-55.215],[258.363,-98.341],5.886,.128,flag)
 t.park(g,259.953,-73.683,14,Q-.031,.146,{spacing:.611})
 t.park(g,259.321,-90.282,9,Q-.031,.147)
 t.pot(g,258.973,-85.631,-1.49,.147)
 t.grove(g,262.077,-65.823,'cedar',11.318,0)
 t.grove(g,261.176,-95.641,'ginkgo',9.727,1)
 t.driftShrubs(g,262.101,-64.722,10.984,1.534,1.147)
 t.driftShrubs(g,261.34,-91.671,12.626,1.51,.873,.13)
}
function drumWalk(ctx,g,t){
 // A thin green collar remains below the overhanging cylinder. Its stairs
 // widen at the sliding doors and leave room for the yellow flower band.
 const cx=191.855,cz=-146.078,from=-.464,to=3.499
 const fan=(r,l,a,b,n)=>[...arc(cx,cz,r,a,b,n),...arc(cx,cz,l,b,a,n)]
 turf(g,fan(26.314,22.728,from,to,52),.333,false)
 for(const [a,b] of [[-.357,-.136],[.67,.873],[1.275,1.528],[2.169,2.407],[2.91,3.166]]){
   for(let i=0;i<3;i++){
      const y=.573-.134*i,r=22.882+i*.388
      g.slab([fan(r+.423,r-.012,a,b,5)],.125,y-.126,0xb3a591,k.stone)
   }
   paving(g,fan(27.895,24.086,a,b,6),.352,flag)
 }
 const path=[ [159.6,-156.19],[160.14,-145.96],[167.33,-131.41],[174.27,-122.85],
    [183.75,-118.39],[195.05,-118.11],[204.86,-121.57],[211.91,-126.56],
    [217.42,-134.57],[219.79,-143.56],[219.59,-154.02]]
 const garden=path.map(([x,z])=>along([x,z],[cx,cz],.067))
 ring(g,garden,(w,i)=>{
   const l=i===4?6.132:w*.806
   kerbstones(g,[-w*.5,0],[w*.5,0],.36,.157,0xb2a18d)
   if(i===0||i===7||i===2||i===5){
      t.trail(g,0,-.632,l,.021,.238,'marigold',1.512)
      row(max(2,round(l/.758)),.738,(u,j)=>{
         const v=-.736+(.452*g.rand()-.326)
         t.hedge(g,j%8===0?'daisy':'marigold',u,v,1.252+g.rand()*.533,g.rand()*TAU,.29)
      })
   }
 },false)
 // A small cluster of taller bushes sits alongside the shaded arch.
 t.driftShrubs(g,216.718,-143.124,7.276,1.769,1.754,.347,2)
 t.driftShrubs(g,213.157,-134.928,6.237,1.984,1.321,.349,1)
 t.hedge(g,'box',217.283,-145.572,2.247,.245,.279)
 t.hedge(g,'yew',216.686,-145.416,2.439,1.812,.298)
 t.hedge(g,'spiraea',217.35,-139.273,1.461,.885,.319)
 t.flowering(g,211.277,-131.952,4.346,1.013,.338,1,.719,2)
 t.trail(g,206.629,-126.107,6.432,-.548,.342,'marigold',2.172)
 t.trail(g,175.629,-126.973,4.659,.683,.316,'daisy',1.577)
 t.grove(g,163.239,-149.887,'ginkgo',7.636,1,.336)
 t.driftShrubs(g,163.103,-150.226,6.827,1.985,1.291,.24)
 // The west entrance has a hard forecourt. In the library photographs
 // three narrow, grass-edged ledges survive beside it, not a continuous lawn.
 const ledges=[
   [[146.628,-110.771],[149.694,-106.682],[188.862,-107.51],[193.966,-110.205],[193.647,-113.185],
    [182.542,-113.137],[161.089,-113.683],[159.425,-142.765],[145.234,-142.192]],
   [[151.241,-111.443],[152.448,-110.268],[193.219,-111.191],[193.667,-115.367],
    [181.24,-115.675],[160.568,-116.248],[158.2,-142.71],[149.072,-142.061]],
   [[153.348,-114.02],[193.139,-114.743],[193.329,-116.966],[183.151,-117.164],
    [172.875,-121.591],[165.995,-130.61],[160.276,-142.62],[151.682,-142.338]]
 ]
 ledges.forEach((p,i)=>{
   const y=.238+.193*i
   paving(g,p,y,[0xb0a08f,0xc2ae9b,0xb9aa97][i])
   ring(g,p,w=>{
     const count=max(1,round(w/1.263))
     slab(g,0,.017,0,w+.039,y-.033,.192,0xa08b7b,k.stone)
     M(g,()=>row(count,w/count,x=>top(g,x,y+.015,0,w/count-.021,.211,vary(g,0xd9c6b1,.073),k.stone)))
   })
 })
 // Broad fan between the cylinder and its three retaining courses.
 paving(g,[[154.8,-152.6],[167.2,-152.9],[168.4,-135.4],[177.1,-126.4],[184.9,-122.7],
     [193.6,-121.6],[194.6,-111.4],[156.9,-112.0],[150.3,-143.6]],.212,flag)
 avenue(g,[139.91,-147.03],[164.61,-147.55],6.92,.237,0xbca997,true)
 gutter(g,158.258,-147.349,10,Q-.018,.265)
 for(const [x,z,w,d,y] of [[158.26,-118.5,3.41,4.36,.635],[154.59,-124.36,3.17,4.88,.639],
   [146.64,-123.0,2.28,13.35,.253],[148.2,-135.9,2.5,10.43,.267],[170.4,-107.94,18.26,1.24,.278],
   [164.04,-121.62,7.97,1.92,.637],[156.2,-114.76,6.14,1.08,.658]]){
    turf(g,area(x,z,w,d),y+.061,true,0xc7b59d,.138)
 }
 for(const [x,z] of [[151.91,-142.9],[151.43,-110.72],[188.6,-108.2]])lantern(ctx,g,x,z,-.028,.346,.868)
 // Lay stone all the way to the bike rack instead of leaving a cut
 // of exposed green substrate where two skew edges almost met.
 paving(g,[[144.3,-151.7],[159.82,-154.47],[160.38,-111.12],[194.32,-111.77],
    [196.05,-102.21],[154.05,-103.46],[144.69,-108.2]],.104,0xafa08f)
 avenue(g,[141.1,-171.69],[146.68,-99.85],4.25,.119,0xad9e90)
 avenue(g,[137.59,-111.92],[153.15,-112.46],3.824,.128,0xb8aa98)
 paving(g,fan(27.97,24.07,from,to,69),.219,0xb3a392)
 t.grove(g,157.487,-118.688,'apple',7.562,2,.63)
 t.grove(g,154.551,-124.175,'ginkgo',7.376,1,.632)
 t.grove(g,146.312,-121.234,'scholar',11.366,1,.253)
 t.driftShrubs(g,144.263,-123.846,17.797,1.478,1.719,.059)
 t.driftShrubs(g,148.006,-136.271,12.61,1.446,1.858,.289,2)
 t.trail(g,156.369,-114.608,5.516,0,.634,'daisy',1.431)
 t.trail(g,170.429,-107.89,15.31,0,.272,'marigold',1.257)
 t.driftShrubs(g,163.772,-121.792,7.679,.458,1.18,.634)
 // Paving fans out below the lowest terrace and narrows to the northeast.
 paving(g,[[150.361,-105.934],[193.78,-106.945],[195.573,-98.737],[161.826,-92.682]],.127,flag)
 t.park(g,161.713,-104.351,18,-.018,.141,{spacing:.641,turn:1.368})
 t.park(g,179.096,-104.83,25,-.02,.142,{turn:1.461})
 t.park(g,188.859,-101.068,9,PI-.018,.142,{spacing:.67})
 t.pot(g,154.091,-104.634,-.064,.143)
 t.seat(g,169.21,-105.819,-.083,.149)
 lantern(ctx,g,171.253,-105.79,0,.154,.893)
 strip(g,174.538,-95.657,23.409,2.373,.133,flag,-.16)
 // Flat ventilation lantern near the patio, finely grooved sides.
 g.frame(172.566,-119.581,-.324,()=>{
   slab(g,0,.521,0,2.441,1.979,1.797,0xc5b49f,k.stone)
   slab(g,0,2.481,0,2.522,.127,1.889,0xd6c4aa,k.stone)
   for(const a of BOTH)g.frame(0,0,a>0?0:PI,()=>{
      skin(g,0,.867,.908,2.122,1.452,0x5a5147,k.dark)
      M(g,()=>row(11,.122,y=>bead(g,0,1.599+y,.936,2.127,.046,.092,0x8c8178,k.metal)))
   })
 })
}
function orchard(ctx,g,t){
 // Front porch on the shaded side of the four high notches.
 paving(g,[[215.652,-157.737],[263.235,-159.31],[265.712,-151.407],[217.543,-149.92]],.141,0xb0a190)
 strip(g,239.153,-154.543,43.159,2.713,.159,0xb7aa99,-.033,true)
 cover(g,232.219,-152.116,.149,.809)
 cover(g,243.444,-152.623,.149,.836)
 t.pot(g,262.573,-153.369,-.747,.155)
 t.park(g,259.935,-151.689,10,-.041,.153,{spacing:.616,turn:1.283,rails:false,mark:false})
 // Red brick seat-height beds and two fruit trees. The light stone caps
 // are shorter than the masonry, leaving the joints just visible.
 for(const [x,z,w,d,h,name,i] of [
    [230.593,-144.299,9.352,5.986,8.879,'apple',2],
    [242.617,-144.947,7.628,5.473,9.784,'ginkgo',0],
    [255.692,-145.328,4.689,5.939,6.767,'apple',1]]){
   g.frame(x,z,-.036,()=>{
      const loop=area(0,0,w,d)
      slab(g,0,.021,0,w,.506,d,0x72543e,k.stone)
      ring(g,loop,b=>{
        slab(g,0,.073,0,b+.129,.522,.361,brick,k.brick)
        bead(g,0,.603,0,b+.271,.117,.444,0xcbad94,k.stone)
        M(g,()=>{
           const n=round(b/.831)
           row(n,b/n,u=>top(g,u,.728,0,b/n-.02,.441,vary(g,0xd0b299,.088)))
        })
      })
      t.grove(g,-.661,.13,name,h,i,.551)
      t.driftShrubs(g,0,-.73,w-.785,-.038,1.657,.559,i)
      t.flowering(g,.107,.784,w-.803,1.441,.561,i,.746,2)
      t.hedge(g,'hosta',-.421,-d*.363,2.403,.771,.566)
      t.stone(g,.753,.399,1.106,-.339,.532,0)
   })
 }
 t.driftShrubs(g,259.546,-134.048,11.638,1.543,1.959,.048)
 t.grove(g,262.59,-141.691,'plane',11.761,2)
 t.grove(g,260.286,-129.951,'cedar',9.223,0)
 t.grove(g,258.355,-133.978,'cedar',8.147,2)
 t.fence(g,265.262,-139.328,21.621,1.514,.91,.082,'box')
 t.trail(g,257.743,-135.11,11.086,1.569,.074,'daisy',1.987)
 // Low garden hedge outlining the two grass quadrangles.
 for(const [x,z,w,d] of [[230.669,-130.776,10.493,13.966],[243.219,-132.828,6.417,11.344]]){
    g.frame(x,z,-.039,()=>{
       for(const a of BOTH)t.fence(g,0,a*d*.5,w,0,.861,.019,'box')
       t.trail(g,w*.5-.328,0,d-.983,Q,.037,'daisy',1.521)
       t.driftShrubs(g,-w*.317,-d*.258,w*.641,.34,1.081,.046,1)
    })
 }
 t.grove(g,228.84,-134.739,'ginkgo',7.728,1)
 t.grove(g,244.749,-130.133,'apple',6.828,2)
 t.pole(g,236.039,-127.528,.069,.851,.338)
 t.seat(g,236.009,-132.925,Q,.123)
 t.seat(g,235.754,-136.348,Q,.124)
 t.drift(g,235.482,-135.187,.119,.723,.948,1)
 // Joint court. The air photo shows rectangular beds divided by
 // stone walks under the high bar. The south half is mostly hidden
 // by the humanities building and we infer the smaller planted islands.
 const joint=[[189.47,-122.41],[209.3,-139.76],[213.4,-157.03],[263.9,-158.68],
    [267.9,-99.42],[161.3,-92.12],[180.94,-104.8],[193.19,-106.39]]
 paving(g,joint,.078,0xb4a694)
 for(const [x,z,w,d] of [[230.669,-130.776,10.493,13.966],[243.219,-132.828,6.417,11.344],
    [261.176,-135.33,7.84,19.292],[217.927,-130.84,4.75,7.02],
    [224.323,-118.2,8.886,3.823],[235.127,-116.54,4.028,9.816],[256.2,-117.07,11.62,3.321],
    [205.023,-104.95,12.941,6.638],[200.33,-112.329,3.186,10.763],[232.14,-104.87,9.46,6.153],
    [245.552,-103.967,10.24,3.94],[262.273,-104.192,8.,3.616],[243.04,-113.31,2.644,2.76]
 ])g.frame(x,z,-.041,()=>turf(g,area(0,0,w,d),.116,true,0xbfa993,.174))
 // A darker margin and intermittent joints keep the generous pavement
 // visually quiet, separate from the red brick entrance across the lane.
 for(const [x,z,X,Z,w] of [[219.87,-139.08,255.645,-140.328,2.154],
   [237.26,-150.382,238.568,-122.68,2.465],[247.917,-150.17,249.181,-122.712,2.249],
   [216.84,-150.705,263.49,-152.443,2.781],[193.523,-110.718,265.86,-113.715,3.055],
   [218.634,-123.532,219.979,-99.242,4.8],[247.25,-122.21,248.56,-106.32,2.66]
 ]){
    avenue(g,[x,z],[X,Z],w,.102,0xc3b4a2)
    port(g,[x,z],[X,Z],len=>{for(const side of BOTH)top(g,0,.109,side*(w*.5-.12),len,.167,0x998777,k.stone)})
 }
 for(const [x,z] of [[218.819,-111.731],[237.653,-140.019],[237.846,-122.714]]){
   strip(g,x,z,3.11,2.99,.134,0xcbbca4,-.043,true)
   cover(g,x+.29,z+.24,.153,.91)
 }
 lantern(ctx,g,215.71,-109.39,-.1,.111,.867)
 lantern(ctx,g,223.14,-111.885,-.1,.139,.927)
 for(const [x,z,h,knd,i] of [
    [202.615,-103.541,10.619,'scholar',1],[207.845,-106.866,7.581,'apple',0],
    [234.893,-102.458,10.777,'plane',2],[232.369,-107.619,7.874,'ginkgo',0],
    [234.345,-118.416,9.444,'cedar',2],[224.015,-118.757,8.906,'scholar',0],
    [217.954,-129.283,7.693,'apple',1],[242.973,-104.194,9.727,'cedar',1],
    [257.243,-118.016,6.132,'ginkgo',2],[261.822,-104.218,8.456,'plane',1],
    [265.42,-104.353,5.527,'apple',2],[242.918,-113.318,5.014,'apple',0]
 ])t.grove(g,x,z,knd,h,i)
 for(const [x,z,d,a,s,j] of [
    [200.259,-109.104,13.357,1.426,1.302,1],[207.132,-103.636,9.924,.126,1.976,2],
    [230.198,-102.97,10.277,-.062,1.76,2],[235.042,-114.59,13.221,1.53,1.74,0],
    [224.004,-118.706,7.869,.113,1.371,1],[218.248,-130.427,6.091,-1.328,1.57,0],
    [246.936,-104.116,11.883,.039,1.871,1],[263.688,-104.091,6.139,.119,1.837,0],
    [255.331,-118.092,9.613,-.09,1.279,2]
 ]){
    t.driftShrubs(g,x,z,d,a,s,.032,j)
    if(j!==1)t.trail(g,x+.316,z+1.057,d*.814,a+.017,.045,'marigold',1.657)
 }
 for(const [x,z] of [[200.485,-117.6],[208.541,-120.684],[218.663,-121.663],[249.734,-104.573]]){
   t.stone(g,x,z,2.097,.224,.036,1)
   t.stone(g,x+1.097,z-.481,1.221,.936,.017,2)
   t.hedge(g,'hosta',x+.89,z+.366,1.881,.331,.054)
   t.hedge(g,'fern',x-.691,z+.031,1.615,.332,.024)
 }
 t.trail(g,208.457,-120.184,14.615,-.557,.029,'marigold',2.303)
 t.flowering(g,214.052,-101.124,8.182,1.574,.048,2,.74,1)
 t.flowering(g,231.328,-121.867,6.599,1.727,.044,0,1.014,2)
 for(const [x,z,a] of [[241.61,-111.578,-Q],[252.279,-117.326,0],[233.932,-107.041,Q],[208.428,-100.427,PI]]){
   strip(g,x,z,3.661,2.311,.124,flag,a,true)
   t.seat(g,x,z,a,.15)
 }
 strip(g,257.768,-123.194,19.735,3.688,.121,flag,-.046)
 t.park(g,258.791,-123.054,18,-.047,.138,{spacing:.578})
 t.pole(g,266.962,-118.238,.114,.929,.379)
 signpost(g,241.834,-101.923,PI-.057,['新土木馆','凯风楼','蒙民伟人文楼'],.862,.117)
}
function libraryLane(ctx,g,t){
 // Small side entrance near the coffee bar and a grove behind the stacks.
 paving(g,[[141.714,-173.643],[157.182,-175.691],[161.14,-176.369],[162.54,-150.265],
            [144.674,-150.244]],.126,flag)
 strip(g,153.967,-170.407,8.039,10.369,.154,0xbbab96,-.031,true)
 for(const [x,z,n] of [[154.363,-166.742,2],[153.836,-170.481,4],[155.176,-173.695,3]]){
    ctx.stock.put('cafe-table',G=>stool(G,true),g,x,.178,z)
    for(let j=0;j<n;j++){
       const a=.377+TAU*j/n
       ctx.stock.put('cafe-stool',G=>stool(G,false),g,x+cos(a),.179,z+sin(a),a)
    }
 }
 t.bowl(g,150.822,-175.344,'blush',1.133,.174)
 t.bowl(g,151.143,-166.293,'rose',1.266,.169)
 t.park(g,146.148,-157.392,16,-Q+.061,.14,{turn:1.274,spacing:.68})
 t.park(g,152.885,-154.697,10,-.058,.137)
 t.pole(g,150.441,-163.981,.142,.864,.367)
 t.pot(g,156.929,-162.581,.167,.148)
 t.grove(g,149.957,-169.946,'scholar',10.663,0,.164)
 t.grove(g,141.846,-162.387,'ginkgo',8.834,2)
 t.grove(g,142.918,-153.79,'apple',7.343,1)
 t.grove(g,147.251,-146.718,'plane',12.659,2)
 t.driftShrubs(g,141.536,-165.483,18.127,1.49,1.839,.133,1)
 t.driftShrubs(g,147.879,-147.671,15.986,-.067,1.821,.043,2)
 t.trail(g,147.934,-146.043,13.284,-.026,.033,'daisy',1.739)
 t.hedge(g,'yew',152.592,-163.457,1.458,.183,.161)
 t.stone(g,153.916,-163.128,1.563,.711,.139,2)
 t.flowering(g,150.837,-162.729,4.921,1.127,.15,1,.646,3)
 // Quiet grove behind the stacks. One cross path leads to the service
 // door. Low herbs occupy the spaces the upper canopy leaves open.
 avenue(g,[155.266,-179.174],[265.141,-184.376],3.467,.127,0xb3a58e)
 avenue(g,[202.962,-198.257],[211.475,-179.627],3.611,.131,flag)
 avenue(g,[245.196,-201.712],[246.119,-183.194],1.87,.118,walkway)
 strip(g,212.297,-180.277,11.834,3.329,.157,flag,-.039,true)
 for(const [x,z,h,kind,i] of [
   [142.661,-187.389,15.284,'plane',0],[149.946,-191.753,9.664,'cedar',1],
   [144.853,-182.921,9.847,'apple',0],[154.621,-186.212,13.54,'scholar',2],
   [164.579,-184.427,10.391,'ginkgo',0],[165.182,-192.586,15.856,'plane',1],
   [171.071,-190.279,10.747,'scholar',0],[181.146,-186.487,14.009,'cedar',0],
   [185.757,-190.326,10.143,'cedar',2],[182.135,-194.118,8.532,'apple',0],
   [195.867,-192.841,15.418,'plane',1],[198.221,-185.386,8.781,'apple',2],
   [207.196,-196.029,10.893,'ginkgo',0],[216.146,-192.112,14.735,'plane',0],
   [219.672,-187.319,8.937,'apple',2],[229.494,-191.375,13.708,'scholar',1],
   [234.891,-196.793,10.883,'plane',1],[236.76,-191.806,9.237,'ginkgo',2],
   [250.629,-196.33,14.387,'plane',0],[255.723,-191.972,10.284,'cedar',0],
   [263.148,-197.483,15.721,'plane',1],[263.314,-188.288,11.873,'ginkgo',1]
 ])t.grove(g,x,z,kind,h,i)
 for(const [x,z,w,a,s,j] of [
    [142.706,-189.883,13.387,1.234,2.134,0],[154.249,-187.133,16.102,-.019,2.316,1],
    [167.745,-194.294,21.176,-.033,1.937,2],[169.556,-183.486,14.192,-.077,1.469,0],
    [186.376,-188.812,18.711,-.167,2.538,2],[197.105,-193.754,9.247,.376,1.976,1],
    [216.347,-193.405,16.342,.343,2.257,0],[232.387,-190.526,12.181,-.261,2.491,1],
    [237.369,-198.396,13.744,-.071,1.417,2],[258.964,-194.834,13.617,.169,2.237,0],
    [264.391,-167.967,14.494,1.541,1.114,1]]){
    t.driftShrubs(g,x,z,w,a,s,.035,j)
    if(j===1)t.trail(g,x,z+1.213,w*.74,a+.011,.06,'violet',1.467)
 }
 for(const [x,z] of [[157.37,-182.991],[189.488,-184.093],[240.687,-186.417],[252.264,-187.15]]){
    strip(g,x,z,3.342,2.346,.123,flag,-.04,true)
    t.seat(g,x,z,-.041,.152)
    t.drift(g,x+.724,z+.478,.162,.52,.96,0)
 }
 t.pole(g,165.843,-181.929,.11,.943,.429)
 t.pole(g,198.364,-183.565,.107,.856,.418)
 t.pole(g,219.639,-185.192,.112,.868,.382)
 t.pole(g,259.126,-187.417,.116,.916,.397)
}
export function humanitiesGarden(ctx,t){
 const site=(x,z)=>x>133.299+.0634*(z+109)&&x<266.8+.021*(z+118)&&
     z< -50.31-.026*(x-145)&&z> -197.351-.047*(x-148)
 ctx.skipTree.push(site)
 ctx.skipGrass.push(site)
 ctx.skipBike.push(site)
 ctx.skipLamp.push((x,z)=>site(x,z)&&x<168&&z> -114)
 for(const yard of [west,southGarden,drumWalk,orchard,libraryLane]){
    const g=shop(ctx)
    yard(ctx,g,t)
    g.emit()
 }
}



