# Pitfalls: symptom → tempting wrong fix → fast check

## Planning and direction
| Symptom | Wrong fix | What worked |
|---|---|---|
| Every building looks like the same generic block | A better renderer or image model | Research each building's features first (workflow §2). Data has outlines, not appearance |
| An image model "renders" footprints into nice pictures, but the place is unrecognisable and a dome appears from nowhere | More prompt detail | Don't use an image model as the painter of the map. Use it at most for textures or sketches. Geometry and features come from research |
| An AI art critic praises everything, or invents issues | Trust it, or swap the model | Critics see only anonymised images, have one narrow angle each, must cite visible evidence, and must lock their answers before learning more. A human still decides taste |
| The builder spends hours perfecting one landmark while nothing else works | Bigger time budget | Say explicitly "complete, not refined; everything at a passing level by morning" |
| A style change gets patched onto the old look | Keep tweaking | Lock the style in writing, allow rebuilding the look layer, keep data, logic and tests |
| Requirements arrive mid-run and get lost | Resend the whole spec | Send only the delta. Ask it to pause at a clean point, note it in the diary, then resume |

## Data and geometry
| Symptom | Wrong fix | What worked |
|---|---|---|
| The map is mirrored or rotated | Flip the camera | Check that +0.001° longitude moves east by `cos(lat) × 111 m` and +0.001° latitude moves north by 110.5 m. Check three known landmarks |
| Overlay with a Chinese web map is about 500 m off | Shift by eye | Those maps use GCJ-02 or BD-09. Stay in WGS-84 |
| Extra roof over a courtyard, or doubled walls | Delete by hand | A whole-building outline overlaps its `building:part` pieces. Subtract the parts (workflow §6) |
| The boundary or a lake is missing pieces | Draw it | The bbox did not contain all the relation's member ways. Enlarge it (`build_kit.py` warns about this) |
| A new building's forecourt became a lawn | Add flowers and rocks to hide it | Compare with ortho imagery and entrance photos. First draw hard paving, parking, steps, plaza and canopy footprints, then take the remaining soft ground |
| Platforms float, paths cut through tree pits, doors open into flower beds | Patch per building | Build steps in the door's local frame, then trace a line from the steps to the road on a top-down view |
| A stream is missing from the data | Invent its course | Anchor both ends to bridges and ponds with known coordinates. Write it back into the planting mask |

## Picture
| Symptom | Wrong fix | What worked |
|---|---|---|
| Tree crowns look like scattered paper scraps | Double the leaves | First show only the inner shell and the main normal, and check whether the highlight spans the clump. Then add the outer clusters |
| The far view is a field of bubbles | Make all trees bigger | Look at the wood's black-and-white silhouette. Group trees into wood interior, wood edge, solitary and sight gaps, and let neighbour density decide the relations |
| Beautiful by day, flat far away | Retune all light to a golden-sunset reference | Compare the sample and the target at the same time and span, shrunk, and look at edges, corridors and masses before touching lights |
| Foreground blur has hard paper-cut edges | Blur more | The blur must scatter (style.md, "Depth of field") |
| Water looks like stretched window lights | Pull the lamp's screen position downward | Use a mirror camera. A lamp just outside the frame must still reflect |
| After turning, the area in front of a door is all orange | Raise all warm windows | Cast along the window normal. All four corners use the same window address. Shoot the library, admin and a dorm at 20:00, 23:00 and 02:00 |
| The night is lit up everywhere | Lower global exposure | Schedule lights by building use. Use small, sparse, soft warm-white windows. Lamps light only their feet |
| Summer still has snow | Change only the season colours | Cut the live snow input when a warm season is chosen explicitly. Simulate late network replies and quick reversals |
| White eaves turn pink | Desaturate everything | The low-sun colour window is too wide |
| Detail pops when zooming | Hide it with blur | Swap whole trees by a fixed hash. Never switch roads, trees, shadows and resolution in the same frame |

## Performance and shipping
| Symptom | Wrong fix | What worked |
|---|---|---|
| Fast motion, then a jump when you release | Report average FPS only | Separate still redraws, camera switches and late high-detail arrivals. Keep the frames around the release |
| "Smooth" on a gaming laptop, a slideshow on an integrated GPU | Lower everything | Use adaptive internal resolution from frame-time percentiles, plus quality tiers. Measure both GPUs on fixed routes |
| The offline page works but the public site is blank | Re-upload everything | Check the entry file, Content-Encoding, Range support, hashed paths and WebGL errors |
| Phones crash or take minutes | Make a mobile 3D version first | Detect phones and in-app browsers *before* loading anything big, and show a copy-link page |
| The fan never stops when used as a wallpaper | Cap at 30 FPS | Idle mode with redraws every ~0.5 s, no scheduling in hidden tabs, motion only when needed |
| The first visit takes minutes on the real domain | Blame the server | Mark navigation start, entry, shared data ready, districts ready, shaders ready and first interactive frame. Measure each stage before splitting anything |
