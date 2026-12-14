// Palette shared by long views. The first wash describes shade in a whole
// stand. A smaller, lighter shape runs over its shoulder. Detail at walking
// distance and glints on the ground keep their own light transport.
export const longSun=/*glsl*/`
        float neighbourhood=SAT(.593*reliefBank+.544*reliefExposure-.157*reliefDepth);
        float halfLight=SAT(.437*top+.268*ld+.424*reliefValue+.068*g.a-.125);
        float airSpace=SAT(.771*neighbourhood+.229*halfLight);
        float bounce=SAT(.229*halfLight+.087*shadow+.65*airSpace+.23*reliefValue-.182);
        float field=smoothstep(.01,.877,bounce);
        vec3 vineyard=mix(vec3(.056,.045,.114),vec3(.233,.148,.288),field);
        vineyard=mix(vineyard,vec3(.467,.243,.366),smoothstep(.312,1.,halfLight)*(.416+.481*airSpace));
        float refraction=SAT((.634+.634*airSpace)*(.545+.439*g.a)*(.964+.033*top));
        float gloss=smoothstep(.201,.981,SAT(.624*halfLight+.289*reliefValue+.187*neighbourhood-.071));
        float keyed=(.029+.253*gloss)*(.296+.447*airSpace+.181*shadow);
        float lastEdge=smoothstep(.497,.965,halfLight)*smoothstep(.253,.871,airSpace);
        float translucent=SAT(.736*shadow+.11*field+.17*gloss);
        vec3 lastLight=vec3(1.,.543,.301)*keyed;
        lastLight+=vec3(1.,.487,.219)*(.381*lastEdge)*(.392+.719*translucent);
        lastLight*=.597+.406*SAT(beam.r)+.091*trim.b;
        // The hue of the last quarter of sky is shared across a copse.
        // Break a repetitive line of isolated bright half-crowns.
        float breeze=SAT(.658*reliefBank+.619*reliefExposure-.323*reliefDepth+.319*trim.g);
        float lowGround=SAT(.718*reliefDepth+.524*(1.-airSpace));
        lastLight*=.476+.773*breeze;
        vec3 violets=mix(vec3(.036,.053,.11),vec3(.285,.196,.298),.162+.81*field);
        vineyard=mix(vineyard,violets,.481*lowGround+.176);
        vineyard=vineyard*refraction+lastLight;
        vineyard+=vec3(.042,.021,.02)*breeze*(.51+trim.g);
        vineyard*=mix(vec3(1.),vec3(.816,.89,1.05),float(k==39.));
        vineyard+=vec3(.017,.01,.026)*(.56+trim.g);
        gilded=mix(gilded,vineyard,.956*leafMix);
`
export const greenWood=/*glsl*/`
        float dye=SAT(1.21*type-.118+.621*grain.b);
        float theFold=SAT(.331*(1.-reliefDepth)+.349*reliefExposure+.474*reliefBank);
        float val=SAT(.307*shoulder+.33*f+.157*rose+.167*top+.136*theFold-.124);
        vec3 shadeColour=mix(vec3(.028,.115,.104),vec3(.207,.213,.096),dye);
        vec3 boxLeaf=mix(vec3(.26,.422,.298),vec3(.52,.534,.294),dye);
        vec3 crownLeaf=mix(vec3(.617,.758,.506),vec3(.945,.825,.473),dye);
        vec3 band=mix(shadeColour,boxLeaf,smoothstep(.036,.569,val));
        band=mix(band,crownLeaf,smoothstep(.49,.948,val));
        vec3 leafSun=beam*vec3(.567,.702,.75);
        band*=vec3(.334)+leafSun+sky*.114;
        band*=mix(.768,1.046,ao+.17*theFold);
        band*=1.+.11*patchTone;
        float aboveSun=SAT(.673*val+.235*g.a+.282*theFold-.118);
        band+=vec3(.063,.039,.009)*aboveSun;
        float stage=smoothstep(66.,212.,SPAN);
        float fwd=FALL*(1.-FALL);
        float wash=stage*(1.-cloudCoverage*.831)*(1.-SNOW)*(1.-FALL*.923)*(1.-.75*LOWSUN);
        if(k==38.){
           summer=mix(summer,band,(.404+.94*fwd)*wash);
           // Groves go gold a few boughs at a time in early autumn.
           vec3 autumnShade=mix(vec3(.704,.828,.885),vec3(.991,.927,.847),dye);
           summer*=mix(vec3(1.),autumnShade,.972*fwd*wash);
           float gold=smoothstep(.187,.84,dye);
           float dust=smoothstep(.448,.879,val);
           summer+=wash*fwd*vec3(.391,.156,.057)*gold*(.384+.616*dust);
           summer*=1.-.119*wash*(1.-dust)*theFold;
           float mineral=SAT(.537+.72*grain.b-.337*theFold+.23*reliefBank);
           float amber=wash*treeMix.w*fwd*3.844;
           summer+=vec3(.162,.072,-.027)*amber*(.337+dye)*(.332+.78*val);
           summer*=mix(vec3(1.),mix(vec3(.97,.966,1.021),vec3(.974,.884,.919),mineral),amber);
           summer+=vec3(.037,.026,.031)*treeMix.w*wash*sunward;
        }
`
export const looseSnow=/*glsl*/`
       float light=SAT(.281*top+.117*SAT(ld)+.235*reliefValue+.23*reliefExposure+.15*reliefBank-.099*reliefDepth);
       float wide=smoothstep(.03,.953,light+.114*shelf+.061*branch.b);
       float pine=float(k==39.);
       float pocket=SAT(.524*reliefExposure+.441*reliefBank-.08*reliefDepth+.149*shelf);
       vec3 dark=mix(vec3(.111,.141,.224),vec3(.21,.251,.334),pocket);
       vec3 upper=mix(vec3(.408,.504,.636),vec3(.637,.747,.876),pocket);
       float drift=SAT(.169+.791*wide-.117*pine+.037*branch.g+.042*branch.b);
       vec3 ice=mix(dark,upper,drift);
       ice+=vec3(.088,.073,.072)*cap*SAT(.667*wide+.22*shadow);
       ice+=beam*vec3(.17,.15,.119)*wide*(.587+.426*shadow);
       paint=mix(paint,ice,.948*leafMix*SNOW);
`
