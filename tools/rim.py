"""Art direct the few hectares between the surveyed boundary and the cut.
They contain mapped buildings, the two western carriageways, real walks
and water. Restrict the added planting to the gaps between these.
"""
import math
import numpy as np
import cv2

def field(out):
    # Inverse of contour.py. Signed distance to the inner and outer edge
    src=(out/'edge.bin').read_bytes()
    body=bytearray()
    i=0
    while i<len(src):
        if src[i]!=128:
            body.append(src[i]);i+=1
        else:
            n=src[i+2]+256*src[i+3]
            body.extend(bytes([src[i+1]])*n);i+=4
    both=np.cumsum(np.frombuffer(body,'u1').reshape(2,-1),axis=-1,dtype='uint8').reshape(2,768,768)
    q=both[1].astype('float32')-128.
    return q*.25+np.sign(q)*np.maximum(0.,np.abs(q)-64)*1.75

def border(out,ok,conv,wall,kerb,bank,shade):
    W=ok.shape[0]
    distance=field(out)
    D=cv2.resize(distance[84:684,84:684],(W,W),interpolation=cv2.INTER_LINEAR)
    rd=np.random.default_rng(12138)
    n=1300000
    x=rd.uniform(-1090,1070,n)
    z=rd.uniform(-1194,1194,n)
    row,col=conv(np.stack([x,z],axis=1)).T[::-1]
    v=wall[row,col]*.1
    w=kerb[row,col]*.1
    water=bank[row,col]*.1
    c=shade[row,col]*.1
    edge=-D[row,col]
    pockets=np.sin(x*.091+z*.077)+np.cos(x*.143-z*.091)*.869+np.sin(z*.167+x*.245)*.364
    cant=np.sin(x*.244-z*.072)+np.cos(x*.036+z*.188)
    trend=((pockets+.218*cant-.12)*.416+.471).clip(.042,1.0)
    outside=(ok[row,col]==0)&(edge>6.)
    # Leave room for the return carriageway, for the front gates and
    # for players behind either net. Foliage in those plots is surveyed.
    outside&=~((x< -744)&(z>340)&(z<663))
    outside&=~((abs(x+161)<46)&(z>784)&(z<971))
    seed=rd.random(n)
    accept=outside&(edge>6.)&(water>1.)&(v>2.8)&(c>=2.6)&(w>1.18)
    flow=np.where(w<5.2,.171,.109)*trend
    accept&=(seed<flow)
    kind=np.where(cant>.84,2,np.where(cant<-.811,3,np.where(pockets>.63,1,0)))
    voice=rd.random(n)
    kind=np.where(voice<.13,5,np.where(voice<.197,6,np.where(voice<.34,7,np.where(voice<.41,1,kind))))
    h=((6.74+rd.random(n)**1.31*8.717)*(.719+.472*trend))
    h=np.where(kind==7,h*.522,h)
    r=np.array([.422,.391,.289,.21,.444,.327,.231,.486])[kind]*h
    accept&=(v>r*.988+.512)
    keep=[]
    local={}
    for i in np.where(accept)[0][np.argsort(-h[accept])]:
        a,b=math.floor(x[i]/10),math.floor(z[i]/10)
        if any((x[i]-X)**2+(z[i]-Z)**2<max(3.,(R+r[i])*.746)**2
                for m in range(a-1,a+2) for k in range(b-1,b+2)
                for X,Z,R in local.get((m,k),())):continue
        local.setdefault((a,b),[]).append((x[i],z[i],r[i]))
        keep.append(i)
    group=(kind[keep]*4+rd.integers(2,size=len(keep))*np.isin(kind[keep],[0,1,5])).astype('u1')
    data=np.zeros(len(keep),dtype=[('x','<i2'),('z','<i2'),('h','u1'),('a','u1'),('g','u1')])
    data['x']=np.rint(20*x[keep]);data['z']=np.rint(20*z[keep])
    data['h']=np.rint(10*h[keep]);data['a']=rd.integers(256,size=len(keep));data['g']=group
    (out/'fringe.bin').write_bytes(data.tobytes())
    print('Edge tree clumps',len(keep))
    # Fill around the few outlying buildings, fewer tussocks in open spaces.
    ok[(D < -3.8)&((wall<187)|(kerb<148)|(bank<71)|(D< -18.))]=255

