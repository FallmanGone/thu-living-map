// The two long ranges, two perpendicular wings and infill are five
// independent footprints. See the dated plan and cross-checks in dorms.md.
import {craft,buildings,level,line,lamp,tint,skin,slab,top,bead,row,duo,Q,PI,sin,round,brick,tin,wood,
  shade,stone,wall,slate,roof,flax,limestone,putty,sand,graphite,lead,steel,ivory,glass,pick,lip,panel,
  grille,belt,housing,drop,lattice,concrete,floor} from './dormsKit.js'
import {enclosed} from './dormsBays.js'
import {vestibule,cooler,towel} from './dormsJoinery.js'
const tile=0x535f63,edge=0x494f51
const longHouse=0xe18052,warmHouse=0xc87957,shortHouse=0xb57258
const rise=3.225,base=.538
const loose=[0xd48c62,0x984937,0xcf7655,0xae593d,0xe18d65,0xb9664a]
const shadeGlass=[0x2f484d,0x324959,0x3c4548,0x493e3d,0x445a63]

// The brick heads are placed one brick out from the plastered reveals.
// A few top-hung casements are propped open at different angles.
function opening(g,pale){
 const c=pale?0xd2b898:0xb45e46,cap=pale?0x9d886f:0xbd6a48
 const w=1.972,h=1.851
 level(g,184,()=>{
   lip(g,0,-.116,.247,w+.253,.125,.266,pale?0xab937e:0xd1b996)
   for(const s of duo)skin(g,s*(w*.5+.035),0,.039,.079,h,tint(c,1.15),pale?stone:brick)
   skin(g,0,h-.013,.048,w+.213,.207,cap,pale?stone:brick)
 })
 level(g,84,()=>{
   for(const s of duo)panel(g,s*.779,-.219,.153,.161,.106,.171,0xad8e76)
   if(!pale)row(11,.195,(x,j)=>lip(g,x,h-.013,.078,.18,.229,.084,loose[(j+1)%6],wall))
   skin(g,0,-.091,.251,w+.205,.026,tint(ivory,.927),stone)
 })
}
const heads=[g=>opening(g,false),g=>opening(g,true)]
function tilt(g){
 level(g,84,()=>{
   g.quad([-.33,.037,.023],[.33,.037,.023],[.33,.754,.337],[-.33,.754,.337],0x6f8180,shade)
   for(const s of duo)g.beam([s*.334,.037,.023],[s*.334,.763,.34],.029,0x756354,4,wood)
   g.beam([-.265,.581,.025],[-.264,.582,.27],.019,steel,4,tin)
   lip(g,0,.735,.368,.735,.066,.066,0xc1ac8c,wood)
 })
}
function planter(g){
 level(g,105,()=>{
   bead(g,0,.015,.241,1.081,.248,.311,0x944d37,brick)
   slab(g,0,.244,.245,1.143,.066,.348,0xc47d57,stone)
   top(g,0,.319,.245,1.014,.289,0x48392c,stone)
   for(const s of duo)slab(g,s*.379,-.123,.185,.063,.154,.418,graphite,tin)
 })
}
function awning(g,n){
 const c=n===0?0x6b836f:n===1?0x8e5849:0x617678
 level(g,146,()=>{
   g.quad([-1.176,-.29,.715],[1.176,-.29,.715],[1.176,.064,-.023],[-1.176,.064,-.023],c,tin)
   skin(g,0,-.422,.719,2.355,.141,tint(c,.819),tin)
   for(const s of duo){
      g.tri([s*1.174,-.289,.712],[s*1.174,.062,-.02],[s*1.174,-.294,-.02],c,tin)
      g.beam([s*.89,-.564,.026],[s*.89,-.278,.654],.026,0x67584c,4,tin)
   }
 })
 level(g,65,()=>row(7,.33,x=>{
    g.quad([x-.019,-.28,.715],[x+.019,-.28,.715],[x+.019,.073,-.023],[x-.019,.073,-.023],tint(c,1.227),tin)
 }))
}
const hoods=[0,1,2].map(n=>g=>awning(g,n))
function casements(ctx,g,x,y,front,pale){
 const r=g.rand
 ctx.modules.repeat('lintel'+Number(pale),heads[+pale],g,x,y,.009)
 if(front&&r()<.205)ctx.modules.repeat('tiplight',tilt,g,x+.632*(r()>.5?1:-1),y+.567,.017)
 const p=r()
 if(front&&p<.125){
   const n=floor(r()*3)
   ctx.modules.repeat('rain-hood'+n,hoods[n],g,x,y+2.029,.009)
 }
 if(front&&p>.866){
   const X=x+r()*.572-.286
   ctx.modules.repeat('window-planter',planter,g,X,y,.009)
   const blooms=pick(r,['rose','apricot','white','lilac'])
   for(const s of duo)ctx.garden.plant(g,blooms,X+.216*s,.247,.459+r()*.224,y+.27)
 }else if(p<.278&&y>2.35){
   cooler(ctx,g,x+(r()-.5)*1.022,y-.891,.009,.941)
 }else if(front&&p>.693&&y>2.3){
   level(g,146,()=>{
      lip(g,x,y+.397,.47,2.11,.061,.061,0x7a6c5a,tin)
      for(const s of duo)lip(g,x+s*.979,y+.407,.49,.068,.047,.499,0x7a6c5a,tin)
   })
   towel(ctx,g,x+(r()-.5)*1.261,y+.473,.538)
 }
}
function patternedWall(ctx,g,w,F,columns,col,front=true,pale=false){
 const pitch=w/columns,h=F*rise
 g.facade(0,base,0,w,h,F,columns,col,0,{...lattice,kind:pale?wall:brick,
   style:pale?'normal':'grid',glass:pick(g.rand,shadeGlass),trim:pale?0x7d604c:0x9b725b,
   ww:1.97/pitch,wh:1.85/rise})
 row(columns,pitch,x=>{
   for(let j=0;j<F;j++){
      const y=base+j*rise+(rise-1.85)*.5
      casements(ctx,g,x,y,front,pale)
      if(j===0&&g.rand()<.381)level(g,105,()=>{
        lip(g,x,y+.044,.33,2.007,.061,.079,0x65726a,tin)
        for(let k=0;k<7;k++)skin(g,x+(k-3)*.294,y+.046,.332,.039,.709,0x667571,tin)
        lip(g,x,y+.724,.339,2.037,.054,.066,0x55645b,tin)
      })
   }
 })
}
function stairwell(ctx,g,x,z,w,F,col,name,num){
 const h=base+F*rise,front=.651
 g.frame(x,z,0,()=>{
    panel(g,0,.065,front,w,h-.076,front+.11,col,brick)
    lip(g,0,h-.148,front+.247,w+.232,.13,.91,0xe8cdab)
    for(const s of duo){
       panel(g,s*(w*.5-.129),.357,front+.119,.236,h-.521,.273,0xb35c40,brick)
       level(g,105,()=>{
          panel(g,s*(w*.5-.129),.173,front+.19,.328,.478,.335,putty)
          panel(g,s*(w*.5-.129),h-.391,front+.188,.35,.212,.352,sand)
       })
    }
    vestibule(ctx,g,0,front+.013,name,num%2?1:-1,num)
    const W=2.036
    for(let j=1;j<F;j++){
       const y=base+j*rise+.076
       g.facade(0,y,front+.028,W,2.785,1,2,0x9e634d,0,{...concrete,style:'grid',
         trim:0x7a6650,glass:0x2d4649,ww:.872,wh:.86})
       level(g,184,()=>{
          for(const s of duo)panel(g,s*(W*.5+.052),y,front+.165,.116,2.786,.161,flax)
          lip(g,0,y-.042,front+.229,W+.354,.139,.267,limestone)
          lip(g,0,y+2.675,front+.209,W+.319,.14,.248,limestone)
          skin(g,0,y+1.106,front+.05,W,.114,0x9b805e,tin)
       })
    }
    if(F>2)level(g,146,()=>{
       for(const s of duo)for(let j=0;j<4;j++)panel(g,s*(w*.5-.119),3.626+j*1.582,front+.151,.206,.115,.167,0xc28763,brick)
    })
 })
}
function oldRoof(g,w,y,d,z,h,col){
 const X=w*.5+.493,D=d*.5+.754
 const mid=y+h,rim=y-.189
 slab(g,0,y-.312,z,w+.854,.226,d+1.287,0x4b413a,wood)
 for(const s of duo){
   const v=z+s*D
   g.quad([-X,y,v],[X,y,v],[X,mid,z],[-X,mid,z],col,slate)
   g.frame(0,v,s<0?PI:0,()=>{
     lip(g,0,rim,.013,X*2,.192,.163,tint(col,.776),tin)
     lip(g,0,y-.327,-.117,X*2-.132,.114,.561,0xc3a989)
     level(g,184,()=>{
       const n=round(D/.477)
       for(let j=1;j<n;j++){
          const t=j/n
          lip(g,0,y+h*t-.041,-D*t+.011,X*2,.052,.156,tint(col,.704),tin)
       }
       lip(g,0,y-.21,.111,X*2,.114,.221,0x696964,tin)
       row(round(w/1.123),1.098,x=>bead(g,x,y-.468,-.329,.146,.151,.467,0x715847,wood))
     })
   })
   g.frame(s*X,z,-s*Q,()=>{
      g.tri([-D,y,-.466],[D,y,-.466],[0,mid,-.466],0xac6950,brick)
      for(const t of duo){
         line(g,0,mid-.067,t*D,y-.078,0,.164,.918,0xc8b596,stone)
         line(g,0,mid+.014,t*D,y+.027,0,.096,.359,edge,tin)
      }
      if(h>1.35){
        grille(g,0,y+.177,-.421,1.451,.716,0x675a50,6)
        lip(g,0,y+.067,-.306,1.656,.118,.219,limestone)
      }
   })
 }
 g.beam([-X-.136,mid+.025,z],[X+.136,mid+.025,z],.205,edge,8,tin)
 level(g,105,()=>{
    const N=round(w/1.416)
    row(N,(w+.816)/N,u=>g.beam([u,mid+.031,z],[u+.081,mid+.031,z],.222,0x8c8878,7,tin))
 })
}

function eaves(g,w,d,y,z){
 belt(g,0,.026,z,w,d,.473,.103,0x82776b)
 belt(g,0,.498,z,w,d,.124,.162,0xb3a291)
 belt(g,0,y-.379,z,w,d,.224,.104,0xd2b692)
 level(g,184,()=>{
    belt(g,0,y-.49,z,w,d,.093,.086,0x804935,brick)
    belt(g,0,y-.209,z,w,d,.086,.263,0xe7cba7)
    belt(g,0,.215,z,w,d,.073,.147,0xa49788)
 })
}
function ends(ctx,g,w,d,F,z,col,pale=false){
 const y=base+F*rise
 for(const s of duo)g.frame(s*w*.5,z,-s*Q,()=>{
    skin(g,0,.524,0,d,y-.522,col,pale?wall:brick)
    if(d<8.961){
       g.facade(-.341,base,.023,2.267,y-base,F,1,col,0,{...lattice,ww:.422,wh:.482})
    }else{
       for(const t of duo)g.facade(t*d*.233,base,.023,2.106,y-base,F,1,col,0,
         {...lattice,kind:pale?wall:brick,ww:.574,wh:.499})
       if(!pale)level(g,105,()=>{
          for(const t of duo)for(let j=0;j<F;j++)lip(g,t*d*.233,base+.662+j*rise,.269,1.504,.148,.311,sand)
       })
    }
    for(const t of duo)level(g,184,()=>{
       const x=t*(d*.5-.371)
       panel(g,x,.638,.083,.383,y-.97,.109,tint(col,.874),brick)
       panel(g,x,.625,.164,.412,.237,.214,limestone)
    })
 })
}

// Low service strip running along the northern face of 15 and 16. Keep
// light wells, ventilators and old plumbing below the main ridge.
function rearRanges(ctx,g,w,z,d,F,col,units){
 const y=base+rise*F,H=y-1.06
 g.frame(0,z,PI,()=>{
   skin(g,0,.392,0,w,y-.389,tint(col,.931),brick)
   const width=(w-1.78)/units
   row(units,width,(x,i)=>{
     const W=width-(i===0||i===units-1?.816:.433)
     const D=d-(i%3===1?.412:.116)
     g.frame(x,D,0,()=>{
        const count=round(W/3.054)
        g.facade(0,.455,0,W,H-.737,F,count,tint(col,.971),0,
           {...lattice,glass:0x374346,trim:0x956e53,ww:.443,wh:.417})
        top(g,0,H,-D*.5,W,D,0x8e8a7b,roof)
        for(const s of duo){
           g.frame(s*W/2,-D*.5,-s*Q,()=>skin(g,0,.049,0,D,H-.048,col,brick))
           slab(g,s*(W*.5-.086),H,-D*.5,.177,.306,D,0xb69e83,stone)
        }
        lip(g,0,.027,.045,W,.432,.114,0x8c7a68)
        lip(g,0,H-.302,.126,W+.203,.506,.279,0xb8a087)
        slab(g,0,H+.196,0,W+.137,.077,.272,0xc4b7a2,stone)
        drop(g,W*.5-.376,.164,H)
        if(i%2===0){
          panel(g,0,.084,.164,1.744,2.394,.251,0x645143,wood)
          skin(g,0,1.109,.172,1.385,.966,glass,shade)
          panel(g,0,2.474,1.2,2.417,.174,1.338,0x73817a,tin)
          slab(g,0,.036,.49,1.947,.19,1.033,putty)
          lamp(ctx,g,0,2.416,.641,.518)
        }
        const N=round(W/4.541)
        row(N,W/N,(v,j)=>{
          if(i%2===0&&j===1)return
          const U=v+(g.rand()-.5)*.951,T=-.987-g.rand()*(D-1.613)
          housing(g,U,H,T,.924+.521*g.rand(),.82,.388+g.rand()*.644,0xb5a08a)
          if(g.rand()>.653)level(g,146,()=>g.cyl(U+.502,H,T-.431,.111,.101,1.492,lead,7,tin))
        })
        level(g,146,()=>{
           for(let j=0;j<F;j++)lip(g,0,.443+(H-.737)*(j+.28)/F,.104,W,.113,.135,0xbb9b7e)
           g.cyl(0,.732,.215,.107,.105,H-.755,0xb6b09b,7,tin)
        })
     })
   })
 })
}
// A winter photograph shows the plain step of the parapet of No. 18.
// The low drying rack within that parapet, and the faded striped bedding,
// are imagined details for fine days. The lines remain when it rains.
function blankets(g){
 level(g,146,()=>{
    for(const [x,z,w,h,c,edge] of [
       [-2.164,.73,1.984,1.132,0x97adbb,0xe2dcbb],
       [.145,.73,1.682,.991,0xeadab9,0x9e7167],
       [1.798,-.47,1.228,.861,0xb4736b,0xeab88b],
       [2.179,.11,.772,.678,0xd8c2a2,0x829f99]
    ]){
       const fold=(i,s,t)=>[x+w*(i/9-.5)*(1+.04*t),
          .031-h*t*(s>0?1:.762)+t*.066*sin(i*1.198+x),
          z+s*(.035+.042*t)+t*(.109+.071*sin(i*2.94+x))]
       for(let i=0;i<9;i++){
          const shade=tint(c,.927+.103*sin(i*2.847+x))
          g.quad(fold(i,-1,0),fold(i+1,-1,0),fold(i+1,1,0),fold(i,1,0),tint(c,1.042),wall)
          for(const s of duo){
             const strip=(p,q,col)=>g.quad(fold(i,s,p),fold(i+1,s,p),fold(i+1,s,q),fold(i,s,q),col,wall)
             if(s<0)strip(0,1,shade)
             else{
                strip(0,.813,shade)
                strip(.813,.874,edge)
                strip(.874,1,shade)
             }
          }
       }
       for(const s of duo)bead(g,x+s*w*.411,.003,z,.042,.078,.167,0x76513b,wood)
    }
 })
}
const sunny=u=>u.weather.value.x<.047&&u.weather.value.y<.16&&u.weather.value.w<.67&&u.time.value.x<.041
function rooftopAccess(ctx,g,w,z,h){
 top(g,0,h,z,w,11.367,0xb59c80,roof)
 for(const s of duo){
   slab(g,0,h,z+s*5.597,w,.342,.185,0xba9b77,brick)
   slab(g,0,h+.342,z+s*5.584,w+.12,.104,.271,0xe2cfb5,stone)
   slab(g,s*(w*.5-.127),h,z,.218,.428,11.34,0xc4a987,stone)
 }
 housing(g,-8.084,h,z-2.015,4.018,3.051,1.571,0xcda17e,0x776f62)
 ctx.modules.repeat('linen-rack',blankets,g,4.61,h+1.366,z,0,1,sunny)
 for(const [x,u,w0,d,H] of [[-4.33,-2.88,1.4,.9,.62],[2.84,-3.3,.76,.76,.51],[10.18,-1.19,1.06,.74,.66],[11.31,3.367,1.49,.73,.49]]){
    housing(g,x,h,z+u,w0,d,H,0xb6a18b)
 }
 level(g,146,()=>{
   const c=0x635a4b
   for(const s of duo){
      g.cyl(4.61+s*3.516,h,z+.128,.061,.058,1.405,c,6,tin)
      g.beam([4.61+s*3.516,h+1.387,z-.591],[4.61+s*3.516,h+1.387,z+.847],.047,c,4,tin)
   }
   for(const t of [-.47,.11,.73])g.beam([1.111,h+1.366,z+t],[8.111,h+1.366,z+t],.019,c,4,tin)
 })
}
const ranges=[
 // footprint, storeys, entrances, number of rooms either side, face, main wall finish
 [515,3,4,2,0,warmHouse],[516,3,3,3,0,longHouse],[584,3,3,2,0,0xd78a5d],
 [583,2,2,2,-Q,0xb46c52],[521,3,2,2,Q,shortHouse]
]
export function homes(ctx){
 for(const [id,F,units,n,a,col] of ranges){
   const b=buildings[id],g=craft(ctx,b,'home-'+id),big=id===515||id===516,pale=id===584
   const w=a?b.d:b.w,d=a?b.w:b.d,y=base+rise*F
   const front=big?d*.5-1.004:d*.5
   const D=big?13.381:d,z=front-D*.5
   const pitch=w/units,left=(pitch-3.813)*.5
   g.frame(0,0,a,()=>{
      // The bays on each side of the stairs come to equal widths within
      // a section. The two houses have different section lengths.
      row(units,pitch,(x,j)=>{
        g.frame(x,front,0,()=>{
           const label=j===(id===516?0:floor(units/2))?b.name:''
           if(pale||big&&j!==1){
              const W=pale?[4.419,6.837,4.712][j]:big&&id===516?6.962:5.229
              enclosed(ctx,g,pitch,j,id,W,col,label)
           }else{
              for(const s of duo)g.frame(s*(pitch-left)*.5,0,0,()=>patternedWall(ctx,g,left,F,n,col,true,pale))
              stairwell(ctx,g,0,0,3.823,F,tint(col,.96),label,j+1)
           }
           drop(g,-pitch*.5+.212,.321,y-.212)
           if(j===units-1)drop(g,pitch*.5-.165,.302,y-.186)
           for(const s of duo){
             const X=s*(pitch*.5-.247)
             panel(g,X,.584,.095,.376,y-.841,.143,tint(col,.874),brick)
             panel(g,X,.623,.159,.453,.31,.187,0xb08d6f,stone)
           }
        })
      })
      if(big)rearRanges(ctx,g,w,front-D,d*.5+front-D,F,col,units)
      else g.frame(0,front-D,PI,()=>patternedWall(ctx,g,w,F,round(w/3.701),col,false,pale))
      ends(ctx,g,w,D,F,z,col,pale)
      eaves(g,w,D,y,z)
      if(!big)ctx.garden.clear(g,0,z,w+.292,D+.293,false)
      if(pale)rooftopAccess(ctx,g,w,z,y)
      else oldRoof(g,w,y,D,z,big?2.977:D*.206,id===516?0x62757d:id===515?tile:0x626a69)
      if(big){
        // Narrow chimney clusters occur at the back of each roof. The one
        // break in the occupied strip is kept open at the stair.
        row(units,pitch,(x,i)=>{
           const X=x-pitch*.245,Z=z-4.069
           slab(g,X,y+.39,Z,.983,1.775,.83,tint(col,.878),brick)
           slab(g,X,y+2.159,Z,1.178,.092,1.036,limestone,stone)
           top(g,X,y+2.253,Z,.763,.601,0x403e3a,shade)
           level(g,146,()=>{
             for(const s of duo)slab(g,X+s*.399,y+2.232,Z,.133,.223,.832,putty,stone)
             slab(g,X,y+2.439,Z,1.151,.114,1.103,0x696159,tin)
           })
        })
      }
   })
   g.emit()
 }
}
