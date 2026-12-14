# Review loop

Judge three things separately: **recognisability**, **picture quality** and **interaction or performance**. A door facing the wrong way goes back for rework however beautiful the frame is. Never add signs or labels just to raise blind-test hit rates.

## 1. A fixed test sheet

- Pick 6–8 spots covering the district types: the landmark, the main axis, a dorm entrance, the waterfront, housing lanes, the sports field, a teaching court and a dense roofscape.
- Shoot every spot at three spans (we used 52, 108 and 235 m) and one fixed heading and pitch, at 1600 × 1000 and DPR 1, labels off, on a fixed date and time (17 June, 15:30, clear).
- Record each camera in the URL hash, e.g. `#v=x,z,y,heading,tilt,span&w=sun&d=6.17&t=930`. Every round re-shoots the same sheet. Read the actual camera back from the app after it settles, because clamping can move it.
- A second sheet fixes three landmarks at five moments: a summer afternoon, a late-June evening, an August night, rain, and a winter morning in snow. To isolate one variable, change only that one: the same camera and minute, clear against rain.
- For every image, save the version, viewport, DPR, actual camera, time, weather, GPU adapter and quality tier. Never retouch.

## 2. Grey proofs first

```sh
python scripts/proof_sheet.py shots/*.png --out review/round-N --cols 3 --seed N
```

Shuffle whole rows, hide version and place, scale to 320 × 200 and remove colour. Look at the far column first, then the other two, then colour at full size. At thumbnail size in grey, you see only structure:
- Does the main building read?
- Can you follow a path?
- Do trees form masses or noise?

## 3. Scoring

Score each axis 0–4:
- 0 = wrong or missing;
- 1 = clearly rough;
- 2 = usable but weaker than the reference at the same span;
- 3 = could sit beside it;
- 4 = you can name specific advantages.

| Axis | Weight |
|---|---|
| Map readability | 25 |
| Canopy and scale | 20 |
| Light, colour and space | 20 |
| Junction craft (wall feet, kerbs, shorelines) | 15 |
| Sense of place and variation | 10 |
| Overall finish | 10 |

**Pass**, per span and per time of day:
- two reviewers average ≥ 3.0;
- every axis averages ≥ 2.5;
- both would put it side by side with the reference.

When the reviewers disagree by two steps, bring in a third and take the median. When both point at the same weak spot, go back to that camera.

**Frame-diff check for popping.** For nearly identical neighbouring frames, take the mean absolute RGB difference.
- If more than 3 % of pixels differ by over 8 levels, or more than 0.5 % by over 27, replay the transition nine frames either side.
- Lock wind, particles and exposure, then re-check.
- This finds jumps. It is not an art score.

## 4. Critic prompts (verbatim structure)

Run each critic as a separate sub-agent. It sees only the listed files, does not read the change log, and does not edit anything.

**Identification and grey proofs**
> Look only at review/blind/1.jpg and 2.jpg. Do not open other files or sources. For each, write the place and building you think it is, with two visible pieces of evidence. If you are not sure, say so. Once your answers are locked, look at 3.png in the same folder. Cover the left two columns, and from the right-most column pick the two sloppiest rows. Say what fails to read: the main subject, the paths or the trees. Then look at the near and middle columns and note whether you change your verdict. For every issue, give severity, row, position in the frame and evidence. Finally, pick one image you would keep as a wallpaper. Do not guess the author's intent.

**Light and weather**
> Look only at A1–A5 and B1–B5. Do not look anything up or edit files. Pair them by number. First guess the time and weather of each pair. Then judge whether the two places look like the work of the same art director. Hunt for problems and rank them by severity. For each, give the image number, position, visible evidence, impact, and the next camera or condition that could disprove your judgement. Mark any dynamic issue that a single frame cannot show as "to verify". End with the pair you would keep as a wallpaper and the pair you would rework first.

**Follow-up from new angles**
> Also look at a.jpg/b.jpg and c.jpg/d.jpg. Each pair is the same moment from two headings 45° apart. Keeping your earlier judgement, which issues remain and which are overturned? Answer in 200 words, about these four images only.

**Building check (needs reference photos)**
> Check the roof ridges, entrance, main and secondary masses, the road in front and the neighbours against the attached real photos from different years. Cite a specific photo and a visible position for each item. Sort the issues into "definite contradiction", "angle-dependent" and "insufficient evidence", ordered by severity. Give the smallest fix, and the opposite camera that must be shot after fixing.

**Art consistency**
> Rank the images by how much you would want each as a wallpaper at first glance. Then say which ones look like the same art director made them. For each point, name the scale, edge or light-and-dark organisation you see. Liking an architectural style is not finish. Lock your choices before scoring with the six-axis rubric.

**Interaction**
> Starting from the link, find the library, turn around, find your way from the far view, then go to the front of the teaching building. Do it once each with a mouse, a trackpad and the arrow keys. Record the first step where you got lost or input was stolen, with what you expected, what happened, and how to reproduce it. You may not declare interaction passed from screenshots alone.

**Performance**
> Judge only from the attached raw frame-time series and device records. Keep apart cold start, warm-up, steady pan, continuous turning, full view, idle and hidden tab. List resolution, P95, the longest stall and the worst route. Point out differences caused by frame caps, sampling method or hardware state. Without power measurements, mark energy use as unverified.

## 5. What a round produces
- The grey sheet and colour originals, plus the camera key.
- Each critic's ranked issues.
- A short decision in the diary: which two or three issues get fixed this round, why, and which camera will prove each fix.
- Then fix and re-shoot the *same* sheet. Fix the cause first, for example by opening one sight line at a crossing. Don't change a whole wood until that sight line has been tried.
