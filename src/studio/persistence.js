// For a fixed bearing, orthographic projections differ by a 2D shift and
// an isotropic scale. These coordinates align even a roof over a courtyard,
// independently of its depth. Never retain motion history across a turn,
// a time jump, a quality change, a resize, a still frame or a photo.
export function history(engine,u,plate,hdr){
 const secondary=plate(1,false,hdr),economy=plate()
 engine.track?.(secondary,economy)
 const previous=u.lastColour,shift=u.lastArea.value
 let saved
 return (motion,photo,w,h)=>{
   previous.value=u.dabs.value
   shift.w=0
   if(!motion){saved=null;return photo}
   const focus=u.focus.value,right=u.rightV.value,up=u.upV.value
   const {x:width,y:height}=u.viewSpan.value
   const time=u.seconds.value,fine=engine.fine
   const out=photo===saved?.out?(fine?secondary:economy):photo
   if(saved&&saved.fine===fine&&saved.right.equals(right)&&saved.up.equals(up)
     &&Math.abs(saved.width*height-width*saved.height)<.0001&&time>=saved.time&&time-saved.time<.151){
      const m=height/saved.height
      const offset=focus.clone().sub(saved.focus)
      const dx=offset.dot(right)/saved.width,dy=offset.dot(up)/saved.height
      const change=Math.max(Math.abs(dx),Math.abs(dy),Math.abs(m-1))
      if(change<.31&&(change>1e-8||w!==saved.w||h!==saved.h)){
         // The first frame with a re-centred shadow map often changes
         // every leaf edge at once. Hold that difference for a few frames,
         // then let go. Keep the lens, sky particles and marks out of it.
         const refresh=engine.stats.cast||w!==saved.w||h!==saved.h
         const steady=refresh?.83:Math.abs(m-1)>.0002?.49:.31
         const keep=Math.max(steady,saved.keep*.839)*(1.-.48*Math.min(1,change*4.5))
         shift.set(.5+dx,.5+dy,m,keep*(1.-Math.max(0,time-saved.time-.065)*6))
         previous.value=saved.out.texture
      }
   }
   saved={time,keep:shift.w,fine,width,height,focus:focus.clone(),right:right.clone(),up:up.clone(),out,w,h}
   return out
 }
}

export const continuous=/*glsl*/`
uniform sampler2D lastColour;
uniform vec4 lastArea;
vec3 retainLight(vec3 current,vec2 uv){
   if(lastArea.w<=0.)return current;
   vec2 at=(uv-.5)*lastArea.z+lastArea.xy;
   float edge=.5-max(abs(at.x-.5),abs(at.y-.5));
   if(edge<=0.)return current;
   vec3 old=textureLod(lastColour,at,0.).rgb;
   vec3 delta=old-current;
   // Preserve chroma and the present silhouettes. Reject disocclusions,
   // flashing lights and moving reflections. Filter only the light energy.
   float energy=dot(delta,vec3(.247,.649,.104));
   float range=max(abs(delta.r-delta.g),abs(delta.b-delta.g));
   float conf=1.-smoothstep(.076,.246,range);
   conf*=1.-smoothstep(.144,.335,abs(energy));
   return current+lastArea.w*conf*smoothstep(.001,.009,edge)*mix(delta,vec3(energy),.245);
}
`

