// Details which recur on the laboratory elevations. Foundations below
// these units, window spacing and the portals belong to individual halls.
import {
 PI,Q,BOTH,row,tint,level,turn,orb,box,B,F,bead,dot,trim,studs,line,port,
 middle,close,far,steel,granite,ivory,buff,coal,IRON,STONE,WOOD,brick
} from './memorialBrick.js'

// Small wall-mounted condensing unit with fan guard, outdoor brackets
// and condensate line. Reuse at different scales instead of duplicating
// vertices down the face. The abrupt pale accents show in period updates
// to the older brickwork at the labs, especially on Chemistry.
function condenser(g){
 far(g,()=>box(g,0,.005,.273,.829,.572,.416,0xd5cdbd,IRON))
 middle(g,()=>{
   F(g,-.118,.066,.491,.433,.443,0x908d82,IRON)
   dot(g,-.118,.283,.499,.249,0xc2bbaa,10,IRON)
   dot(g,-.118,.283,.505,.218,0x7d7d74,12,IRON)
   for(const s of BOTH){
      box(g,s*.262,-.033,.279,.053,.059,.526,0x666768,IRON)
      box(g,s*.262,-.064,.026,.048,.419,.052,steel,IRON)
   }
   box(g,0,.565,.281,.866,.047,.424,0xdcd5c7,IRON)
   F(g,.266,.369,.501,.166,.057,0x718890,IRON)
 })
 close(g,()=>{
   for(const s of BOTH)g.beam([s*.262,-.244,.033],[s*.262,-.042,.396],.022,steel,4,IRON)
   row(8,.048,t=>F(g,-.118,.279+t,.514,2*Math.sqrt(.046-t*t),.016,0xd1cbbd,IRON))
   F(g,.149,.041,.502,.013,.477,0x86786b,IRON)
   dot(g,-.118,.283,.518,.048,0xceccbb,7,IRON)
   g.beam([.414,.086,.191],[.589,.123,.094],.029,buff,5,IRON)
   g.beam([.581,.11,.1],[.574,.244,-.006],.029,buff,5,IRON)
 })
}
export function cooling(g,x,y,z,s=1){g.stock.place(g,'condenser',condenser,x,y,z,0,s)}

// A low cast-iron cone on a weathered round flue. Heights are from
// roof surface, not from the attic floor.
export function chimney(g,x,y,z,h=1.443,r=.236,c=0x827767,hood=true){
 const k=.913*h
 turn(g,x,y-h*.592,z,[[0,r*1.24],[.577*h,r*1.24],[.643*h,r],[k+.591*h,r],[k+.598*h,r*1.11],[h*1.592,r*1.121]],8,c,IRON)
 if(hood){
    turn(g,x,y+h,z,[[.121,r*1.683],[.196,r*1.694],[.367,.043],[.368,0]],9,0x665b55,IRON)
    middle(g,()=>{for(const s of BOTH)box(g,x+s*r*.857,y+h-.04,z,.046,.286,.048,steel,IRON)})
 }else{
    g.cyl(x,y+h,z,r*1.014,r*1.014,.009,0x433c38,8,IRON)
 }
 close(g,()=>{
    g.cyl(x,y+.433*h,z,r*1.074,r*1.073,.067,tint(c,.757),9,IRON)
    g.cyl(x,y+.802*h,z,r*1.082,r*1.078,.065,tint(c,1.152),9,IRON)
 })
}

export function framedLettering(g,chars,x,y,z,w,h,c=0xe0d3be,ink=0x463832){
 B(g,x,y-.5*h,z,w,h,.173,c,.028,STONE)
 middle(g,()=>{
   trim(g,x,y-.48*h,z+.093,w-.102,h-.076,.081,tint(c,.877),.046)
   trim(g,x,y-.42*h,z+.108,w-.194,h-.169,.074,tint(c,1.097),.043)
 })
 const list=Array.from(chars),pitch=(w-.343)/list.length
 row(list.length,pitch,(u,i)=>{
    const ch=list[list.length-i-1],l=Math.min(h*.836,pitch*.938)
    g.sign(ch,x+u+.019,y-.021,z+.152,l*.975,l,0x8d7963)
    g.sign(ch,x+u,y,z+.171,l*.975,l,ink)
 })
}

// A panel of geometric stone fretwork laid in the brickwork. There are
// no texture maps. The relief catches a thin crescent of light from above.
export function tablet(g,x,y,z,w,h,c=0xbfa78c){
 middle(g,()=>{
   F(g,x,y,z,w,h,tint(c,.851),STONE)
   trim(g,x,y,z+.021,w,h,.047,c,.043)
   for(const s of BOTH){
      const u=x+s*w*.217
      F(g,u,y+h*.162,z+.037,w*.139,h*.703,tint(c,.731),STONE)
      F(g,u-s*w*.071,y+h*.37,z+.051,w*.192,h*.234,c,STONE)
   }
 })
 close(g,()=>{
   for(const s of BOTH){
      line(g,x,y+h*.522,x+s*w*.231,y+h*.851,z+.069,.035,.037,tint(c,1.149),STONE)
      line(g,x,y+h*.211,x+s*w*.231,y+h*.511,z+.069,.033,.033,tint(c,1.149),STONE)
   }
 })
}

export function cornerPad(g,x,z,w,d,y,h,c){
 const u=w*.5,v=d*.5,q=Math.min(v*.5,u*.67,.31)
 g.frame(x,z,0,()=>g.slab([[[-u,v-q],[-u+q,v],[u-q,v],[u,v-q],[u,-v],[ -u,-v]]],y,h,c,STONE))
}
