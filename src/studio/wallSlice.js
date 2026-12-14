// A fixed wallpaper can resize between displays. Budget for the wider of
// the launch monitor and 5:2. main reloads if a new framing outgrows this.
import index from './wallDistricts.json'
import beds from './wallBeds.bin'
import sward from './wallSward.bin'

export function wallSlice(p){
 const v=p.wallView
 p.wallAspect=v.aspect??Math.max(2.5,p.width/p.height)
 p.wallSpan=v.scale
 p.wallMinSpan=v.from??Math.min(340,v.scale)
 // Painter.visibility has a radial guard for oblique views and low sun.
 // Use its worst case, including the 1.088x overscan in movingCrop.
 const radius=.655*v.scale*Math.hypot(p.wallAspect,1/Math.sin(v.tilt))+142
 const keep=(x,z,pad=0)=>(x-v.x)**2+(z-v.z)**2<=(radius+pad)**2
 const {areas,tile,headings}=index
 // The survey already encloses the complete bounds of every area. A
 // streamed frame can be replaced as soon as its guard is exhausted.
 // Keep the broader tree/ground margin for shadow casters and the full
 // conservative mask for fixed wallpapers on external displays.
 const extra=v.aspect==null?62:-46
 const includes=name=>!areas[name]?.length||areas[name].some(cell=>
    keep(((cell%128)-63.5)*tile,((cell>>7)-63.5)*tile,tile*.71+extra))
 // The seed masks are made against all campus exclusions, including
 // streets whose mesh builder is absent here. See tools/wall-survey.mjs.
 return p.wallSlice={keep,includes,beds,sward,headings,min:p.wallMinSpan}
}

// Group boundaries can overlap the retained districts. Release complete
// batches only if visibility() cannot activate them even at ultra-wide.
// No geometry or textures are disposed here: some are shared by siblings.
// Same non-motion LOD switches as Painter.visibility for the entire
// supported framing interval. A low power switch may still change the tree
// atlas and the geometry used by every shader. Keep both sides as needed.
function usedAtScale({mesh,detail:l,type,closeLimit},min,max){
 const a=mesh.userData
 if(a.nearTree)return min<97
 if(type==='canopy')return true
 if(a.shrub)return a.shrub===1?min<96:min<263&&max>65
 if(Math.abs(l)===84&&mesh.isInstancedMesh&&(type==='sprout'||type==='bough'))return l>0?min<99:max>71
 if(closeLimit&&min>=closeLimit)return false
 if(type==='sprout'&&l<0&&min>345)return false
 return !l||(l==='fine'?min<160:l==='near'?min<84:l<0?max>=-l:min<(l===true?360:l))
}
export function trimWall(p,afterBlocks=false){
 const {keep}=p.wallSlice
 const kept=[]
 for(const part of p.parts){
   const {center:c,radius:r}=part.bound
   const pad=r+Math.max(0,1.763*(c.y-(p.wallView.y||0))-127)
   if(keep(c.x,c.z,pad)&&(!afterBlocks||usedAtScale(part,p.wallMinSpan,p.wallSpan*1.088)))kept.push(part)
   else p.scene.remove(part.mesh)
 }
 p.parts=kept;p.firstPending=0
}
