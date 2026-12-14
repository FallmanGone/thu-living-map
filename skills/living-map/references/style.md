# Art direction as numbers

These numbers are starting points taken from the Tsinghua build, which passed review. "Span" means the vertical extent, in metres, of the orthographic view plane, our zoom unit. At a 30° pitch the ground depth on screen is about twice the span. `S(a,b,x)` is smoothstep: clamp `(x−a)/(b−a)` to 0–1, then `t²(3−2t)`. Change one causal group of numbers at a time, and re-shoot the same cameras.

## Contents
- Camera
- Look: the one-sentence spec
- Zoom-dependent atmosphere
- Depth of field that scatters
- Trees and vegetation
- Buildings and ground
- Light and colour across the day
- Seasons
- Weather transitions
- Quiet nights
- Particles
- Starter JSON

## Camera
- **Pitch:** fixed at about 0.524 rad (30°). The same pitch at every zoom.
- **Headings:** eight, π/4 apart, with the default at −0.412 rad. Rotate the set so that none is within about 15° of the street grid.
- **Span limits:**
  - nearest about 44 m, so one landmark fills the screen;
  - farthest `min(845, 1420 / aspect)` m, about two-thirds of the area, never the whole thing.
- **Pan limit:** the convex hull of the boundary plus gates and outer anchors, shared by all eight headings. A separate rectangle per heading makes gates slide away when you turn.
- **Zoom about the pointer.** Intersect the pointer ray with the ground, change the span, then pan so that the point stays under the pointer.

## Look: the one-sentence spec
"A finely crafted miniature diorama, lit with care."
- Forms are slightly chunky, with softened edges and a little handmade irregularity in materials and props. Modern buildings stay crisp.
- Roofs fill most of an oblique frame, so they get the most care: individual tiles and slates, ridge caps, colour variation, dark gaps.
- Wall feet grow into grass and flowers. Steps, door frames and window sills carry small props.
- Shadows are coloured and saturated, never grey. Light is warm, shadows are cool, and creases and gaps get clear dark accents.

## Zoom-dependent atmosphere

Close in, it should feel tiny; far out, it should feel like real altitude. All of these are continuous in span.

| Effect | Near | Far | Our ramp |
|---|---|---|---|
| Tilt-shift strength | strong | weak | `1 − .666·S(68,347,span) − .205·S(349,794,span)` |
| Aerial haze | almost none | clear depth haze tinted to the sky | flight weight `S(72,663,span)` |
| Dust motes in sunbeams | visible, itself out of focus | gone | fade out over span 62–186 m |
| Petals, leaves, snowflakes | big and soft | gone | fade over span 107–146 m |
| Cloud shadows, birds, thin cloud wisps | — | occasionally, at the far end | — |

**Haze and air quality.** Live air quality modulates the haze: `S(27,176,US AQI)`. Visibility adds `clamp((14500 − visibility_m) / 16500, 0, .56)`. Add morning mist and after-rain humidity. Keep smog light: distant contrast drops, but the road skeleton stays readable and the picture never looks dirty. One density approximation that worked, where depth is 0–1 normalised:

```text
density = (.015 + .093·flight)·(.215 + .812·depth)
        + (.089·dawn + .103·afterRain)·(.141 + .834·depth)
        + aerosol·(.009 + .096·flight + .063·depth)
density *= 1 − .59·snow
```

Labels are never blurred or hazed.

## Depth of field that scatters

The defect to avoid: blur from each pixel's own depth makes foreground trees blur *inside* while their silhouettes stay sharp, like paper cut-outs. A real lens spreads an out-of-focus foreground *over* the sharp pixels behind it, and a sharp object does not cut a hard edge into the blurred background behind it.

The method (signed circles of confusion):
1. **Focus offset per pixel.** `f = .827·d/span + .173·(uv.y − .5)`: depth plus the vertical tilt-shift term. Radius `r = min(.0257, (.040 + .0121·close)·max(0,|f|−.2)^1.378) × strength`, relative to the frame height. Foreground radii are negative and enlarged by about 1.127; background radii are positive and shrunk by about 0.831.
2. **Dilate the near field.** On a buffer about 1/8 size, take 16 golden-angle taps and record the largest foreground radius that could reach each pixel. This is a *search radius*, not an alpha.
3. **Gather.** Each pixel samples a disc of max(own radius, dilated radius). Recompute each neighbour's signed radius from its depth, and accumulate foreground only from neighbours whose disc covers this pixel. Composite by foreground coverage. Background is gathered separately, so sharp foreground rejects background bleed.
4. **Sample counts.** 10–18 taps while moving, 24–52 when still. Use a fixed 2×2 phase per pixel and offsets `sqrt((i+.317)/N)`, so nothing flickers from frame to frame.
5. **Bokeh at night.** Small bright lamps, window lights and water glints get extra weight, so they become soft round discs.
6. **Scale.** Radii are relative to frame height, so a 4K export looks like the screen. Focus follows the smoothed screen centre; never refocus on whatever the mouse last hit.

Test: put a foreground tree over bright water and pan slowly. Its edge should fade outward, and in-focus eaves must not pick up background colour. The power-saving tier must not have hard edges either.

## Trees and vegetation
- **Crowns are clumps of leaf clusters, not single blobs or confetti.** Build an inner shell per branch clump that holds shadow, and an outer layer of leaf cards for the silhouette.
  - Blend the inner shell's normals from the whole-crown normal towards the clump normal, by about 0.15.
  - Outer leaves use `normalize(.708·crown + .316·clump)`, so the backlit side reads as one mass while the edges still show leaves.
- **Species.** Give each species a reference height and crown radius, and scale the whole tree to the target height so its proportions survive. Ours were:
  - pagoda tree 10 m / 4.2 m;
  - plane 15 / 5.9;
  - ginkgo 12 / 3.5;
  - poplar 14 / 2.9;
  - willow 10 / 4.4.
- **Spacing from canopy data.**
  - Sort by `h·(0.68 + 0.53·rand)`, descending.
  - Keep crown centres at least 2.6 m apart and at least 0.674× the sum of the radii.
  - Allow 0.521× when the new tree is below 58 % of the height of the one it overlaps, so an understory appears.
- **Woods are grouped by neighbourhood.**
  - Count tall neighbours, low neighbours and openness within `5 + .65·(r1+r2)`.
  - Derive height, width, hue and occlusion factors from that: height factor 0.59–1.84, width 0.61–1.47.
  - Open sight corridors in front of main facades and along paths through woods.
- **Near and far tree representations.** Swap whole trees by a fixed hash of the root position, between span 65 and 97 m on the high tier and 38–65 m on normal. Far trees are impostors with colour, normal, depth and occlusion, rendered from the same prototypes.
- **Grass.**
  - It grows in tufts, about 1.3 candidates per m².
  - Grass may only grow at least 0.28 m from walls, paths and water (0.37 m from water).
  - There is a dense band about 0.8 m from path edges.
  - Trimmed lawn has 11 roots per tuft with 6–12 blades each. Root colour is ×0.74–0.88 and tip colour ×1.02–1.20.

## Buildings and ground
- **One coordinate frame per building:** origin, angle, +Z out of the door. Steps, canopies and door platforms are built inside the door's frame, so they always meet the path.
- **Masonry by the metre.**
  - Brick 0.523 × 0.219 m, tile 0.421 × 0.386 m, paving 0.918 × 0.604 m, every other row offset by half.
  - Hashed colour jitter of ±6.5 % on bricks.
  - Fade the relief out with screen-space derivatives (`fwidth`) between 0.32 and 1.08, so far walls don't shimmer.
- **Paving.** Stones have softened top edges, inset 0.028–0.042 m. Paving sits about 0.15 m high and kerbs 0.19 m, so side light catches the bevels.
- **Ground contact.** Bake distance-to-wall, hard surface, canopy and water into contact and occlusion maps (we used about 0.6 m per pixel). If a white wall gets a black line at its foot, you are multiplying the same occlusion twice.
- **Water.**
  - Keep the real shoreline as the anchor.
  - Add rocks at 0.2–0.56 of the main stone's size, plus lotus or reeds.
  - Reflections come from a mirror camera, not from flipping on-screen pixels. A lamp just outside the frame must still reflect.

## Light and colour across the day
- **Sun position** from the real solar formulas (day of year, equation of time, declination, longitude and the place's UTC offset). Sanity check: a 10 m pole at 30° sun elevation casts a shadow of about 17.3 m.
- **Light ramps by sun elevation h:**
  - daylight `S(−7, 5, h)`;
  - direct strength `(1 − S(.22,.96,clouds)) · S(−.8, 4, h)`;
  - between −1.25° and −6°, hand over to an artistic night fill light.
- **Palette keyed by sun elevation** (shadow / sky / key light / far fog):

| Sun h | Shadow | Sky | Key | Far fog |
|---|---|---|---|---|
| −18° | #021841 | #244EBD | #67A9FF | #1443AD |
| −1° | #3A2253 | #9974B4 | #FF9254 | #E187A1 |
| 6° | #3D2B52 | #9D82BC | #FFAD65 | #F2A1AE |
| 47° | #2E3844 | #7994BA | #FFE4AE | #C3DAE4 |

- **Low sun.** Lay deep violet, red and apricot out along the depth, and damp the fire colours as cloud cover rises. If white eaves turn pink at noon, the low-sun window is too wide.

## Seasons
- Each phenomenon is a product of two ramps over day of year `n`: `S(a,b,n)·(1−S(c,d,n))`. Ours, for Beijing:
  - leaf-out 71, 121 | 293, 339;
  - autumn colour 243, 305 | 325, 363;
  - spring blossom 69, 90 | 104, 132;
  - lotus leaves 103, 163 | 251, 311.
- For another city, find the local bud-burst, full-leaf, colour-change and bare dates. In the southern hemisphere, shift the origin of `n`.
- Seasons overlap. Autumn is a whole palette: orange-red masses and leaf litter. Snow is warm light on cold snow.

## Weather transitions

Each parameter has its own track: appear delay, grow time, fade delay, fade time (seconds). Ours:

| Param | appear delay | grow | fade delay | fade |
|---|---|---|---|---|
| clouds | 0 | 1.83 | .31 | 2.48 |
| rain | .38 | 1.86 | 0 | 1.51 |
| wetness | .68 | 2.97 | .78 | 4.68 |
| puddles | 1.32 | 3.47 | .42 | 3.61 |
| snowfall | .39 | 2.09 | 0 | 1.67 |
| snow cover | .83 | 5.08 | .21 | 5.52 |

- Clouds close in before the first drop. A reversal mid-transition continues from the current value.
- Wet stone gets darker. Puddles mirror only in low spots, using two layers of world-space noise. A courtyard must never look like a lake from above, so keep separate thresholds for lakes and paving.
- If manual summer still shows snow, cut the live snow input when the user picks a warm season. Test the sequence "snow → spring → summer → live", with the network reply arriving late.

## Quiet nights

The first versions were lit up everywhere. A real campus at night is dark and still.
- **Lights by building use and schedule:**
  - teaching buildings mostly dark after about 22:00, a few rooms only;
  - offices and administration dark after work;
  - the library lit until closing;
  - dorms lit in the evening and fading out between about 23:00 and 01:30.
  - Weekends and holidays are darker: teaching ×0.42 on holidays.
- **Windows are individual and small**, not a glowing facade texture. Decide each room's on/off state from a stable hash of wall segment, bay and floor, compared smoothly against the schedule. Never re-roll per frame.
  - Colour: soft warm white, between (.954,.678,.421) and (.959,.858,.693), with rare cooler ones. Brightness ×0.72–1.0.
  - Never saturated yellow.
- **Window light on the ground:** cast along the window normal, only from low windows (under about 5.4 m). All four corners of a light pool use the *same* window address.
- **Street lamps light only a small circle at their feet.** The surroundings sink into deep blue with sparse lamps.
- **Check:** library, administration and a dorm at 20:00, 23:00 and 02:00.

## Particles

Counts are base values before frame and span weighting.
- Dust: 1106 + 6802 × light weight. Visible in backlit gaps between trees and inside lamp light at night, never as white specks over dark areas.
- After rain, mist replaces dust.
- Leaves and petals: 189 × season weight. Autumn has ginkgo leaves, winter has big soft near snowflakes.
- Fireflies on summer nights at the pond edge: about 164, local only.
- Rain: about 10 000 at full strength, softened in the foreground, occluded under eaves and trees.
- Accumulate wind displacement with a capped time step (≤ 0.5 s), so changing the wind speed does not teleport particles.
- Floaters only: no accumulation on the ground.

## Starter JSON

```json
{
  "camera": {"headingRad": -0.412, "stepRad": 0.785398, "tiltRad": 0.524, "nearestM": 43.6, "farWidthM": 1420, "farHeightM": 845},
  "comparison": {"size": [1600, 1000], "grey": [320, 200], "spansM": [52, 108, 235]},
  "treeSwitchM": {"fine": [65, 97], "ordinaryStill": [38, 65], "ordinaryMotion": [20, 35]},
  "lens": {"nearFalloffM": [53, 217], "maxDiscBeforeScale": 0.0257, "nearFactor": 1.127, "farFactor": 0.831, "motionTaps": [10, 18], "stillTaps": [24, 52]},
  "air": {"flightM": [72, 663], "usAqi": [27, 176], "dustM": [62, 186]},
  "adaptive": {"samples": 36, "minimum": 26, "cadence": 42, "slowP60ms": 20.5, "slowP80ms": 26, "shrink": [0.914, 0.853], "grow": 1.066}
}
```
