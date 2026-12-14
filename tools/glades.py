"""Find places to set stone groups and flower drifts. Inputs are in metres.
The contours are the map's. Sizes and arrangements are artistic choices.
Run from turf.py, sharing the clearance rasters rather than loading twice.
"""
import math
import numpy as np
from collections import Counter

def nursery(out,conv,valid,wall,kerb,shade,bank):
    W=valid.shape[0]
    rd=np.random.default_rng(68291516)
    n=1060000
    x,z=rd.uniform(-1080,1080,(2,n))
    a,b=conv(np.stack([x,z],axis=-1)).clip(0,W-1).T[::-1]
    allowed=valid[a,b]>0
    v,e,c,k=[mat[a,b]*.1 for mat in (wall,kerb,shade,bank)]
    f=np.minimum(v,e)
    # Open middle of the green, sports turf, wall courts and ceremonial spaces.
    allowed&=(f>.788)&(k>.445)
    for x0,z0,x1,z1 in [
       (-376,-81,-225,-33),(-174,-36,-103,95),(-202,-123,-96,-37),
       (-146,263,-115,281),(-290,-110,-273,-83),
       (-541,61,-534,69),(-432,-32,-403,-18),
       (315,-95,357,37),(-140,-128,-131,-109)
    ]:
        allowed &= ~((x>x0)&(x<x1)&(z>z0)&(z<z1))
    # Prefer a few broad groupings to handfuls of evenly spaced gravel.
    garden=((x< -235)&(x> -671)&(z>-270)&(z<309))|((x>480)&(z< -423))
    stream=(k<6.8)
    islands=(x>-650)&(x< -407)&(z>13)&(z<249)
    woodland=(c<.9)
    edge=(f<3.27)
    h1=np.sin(x*.237+z*.121)+np.sin(x*.102-z*.186)+np.cos(z*.593+x*.481)*.337
    h2=.648*np.sin(x*.5-z*.51)+np.cos(z*.194+x*.198)*.534+.66*np.cos(x*.157+z*.254)
    bias=(1.0+2.673*garden+4.894*stream+1.153*woodland+.536*edge)*(1.+.912*np.tanh(1.27*h1))
    chance=np.sqrt(np.maximum(0.,f-1.16)).clip(0,1)
    ok=allowed&(rd.random(n)<.00376*bias*chance)
    ok&=(~islands)|(k>3.8)
    # Give the banks a larger, receding rhythm of stone and groundcover.
    scale=(.735+rd.random(n)**1.77*1.781)*(.812+.43*garden+.58*stream+.235*(~edge))
    scale=np.minimum(np.minimum((f-.29)/1.64,(k+.164)/1.25),scale)
    ok&=scale>.487
    # The largest stones determine where a smaller heel can still fit.
    dist=8.0; bucket={}; picks=[]
    def collides(x,z,r):
        a=math.floor(x/dist);b=math.floor(z/dist)
        for j in range(b-2,b+3):
            for i in range(a-2,a+3):
                for X,Z,R in bucket.get((i,j),()):
                    if (X-x)**2+(Z-z)**2 < (R+r)**2:return True
        bucket.setdefault((a,b),[]).append((x,z,r))
        return False
    for i in np.where(ok)[0][np.argsort(-scale[ok])]:
        q=scale[i]
        if collides(x[i],z[i],q*1.57+.73):continue
        az=rd.random()*math.tau
        t=int(rd.integers(6))
        if stream[i]:
            dx=int(bank[a[i],b[i]+2])-int(bank[a[i],b[i]-2])
            dz=int(bank[a[i]+2,b[i]])-int(bank[a[i]-2,b[i]])
            if abs(dx)+abs(dz)>0:az=math.atan2(dz,dx)-math.pi*.5+rd.random()*.536-.268
            t=rd.choice([0,1,3,4])
        picks.append([x[i],z[i],az,q,t])
    # On the university streets the beds are tidier. On a grassy bank
    # and in diffuse light the violet, blue and white flowers can take over.
    hedges=(.034+.036*garden+.061*(c<1.74)+.047*stream)*(.851+.767*np.tanh(h2*1.57))
    hedges*=np.where(edge,1.71,.21)*np.where(v<3.6,1.312,.897)
    ok=allowed&(rd.random(n)<hedges)&(k>1.24)&(f>1.041)&(h2>-.211)
    count=len(picks)
    cols=[6,6,6,7,7,8,9,10,10,11]
    for i in np.where(ok)[0]:
        q=min(.77+rd.random()*.756,(f[i]-.184)/1.173,(k[i]-.181)/1.318)
        if q<.553 or collides(x[i],z[i],q*.894):continue
        dye=int(math.floor(x[i]*.101+z[i]*.052)*19+math.floor(z[i]*.096)*67+rd.random()*2.66)
        picks.append([x[i],z[i],rd.random()*math.tau,q,cols[dye%len(cols)]])
    # 10cm precision. Spin and scale are packed independently of species.
    raw=np.zeros(len(picks),dtype=[('x','<i2'),('z','<i2'),('turn','u1'),('mag','u1'),('t','u1')])
    for i,(x,z,a,q,t) in enumerate(picks):
        raw[i]=(round(x*10),round(z*10),round(a/math.tau*256)%256,min(255,round(46*q)),t)
    print('Stone groups',count,'herb drifts',len(picks)-count,Counter(raw['t'].tolist()))
    (out/'glades.bin').write_bytes(raw.tobytes())

