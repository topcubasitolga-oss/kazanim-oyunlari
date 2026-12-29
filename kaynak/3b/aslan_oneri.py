from yogur import *
T_,TK,KR,KH,PM,YL,YK='f8b852','e8922e','fff6e2','3a2016','f08a74','b4571a','7a3a10'
POZ={'selam':dict(el=[(-.92,-.34,1.02),(1.16,-.30,2.45)],dir=[(-.92,.02,1.38),(1.10,-.02,1.60)],ay=[(-.34,0,0),(.34,0,0)],z=0,b=.09),
 'yuru':dict(el=[(-.86,-.72,1.30),(.98,.42,1.10)],dir=[(-.92,-.12,1.34),(1.0,.22,1.42)],ay=[(-.30,.42,.16),(.30,-.44,.05)],z=.03,b=-.04),
 'zipla':dict(el=[(-1.16,-.25,2.42),(1.16,-.25,2.42)],dir=[(-1.12,0,1.62),(1.12,0,1.62)],ay=[(-.42,.12,.40),(.42,-.22,.46)],z=.50,b=.05)}
def aslan(p,TEL=1.0,AG=.55):
    def yele(P):
        """0-1: yele bölgesi (yüzün arkası, başın çevresi ve çene altı); kulaklar dışarıda kalır"""
        x=np.abs(P[...,0]);y,z=P[...,1],P[...,2];Q=np.stack([x,y,z],-1)
        m=yumusak(.10,.30,y)*yumusak(.0,.10,ell(Q,(.68,.10,1.50),(.36,.22,.40),(0,.38,0)))
        return np.maximum(m,(1-yumusak(-.04,.06,ell(Q,(0,-.06,.0),(.70,.50,.36))))*(1-yumusak(.10,.20,z)))
    b=p['b'];z0=p['z'];Rb=don((0,b,0));KB=A(0,0,1.93+z0)
    # --- kafa (yerel eksende yoğrulur, sonra eğilir)
    GZ=[(s*.375,-.60,.86) for s in(-1,1)];GR=(.265,.25,.315)
    def gozuz(P):return np.minimum(ell(P,GZ[0],GR),ell(P,GZ[1],GR))
    AGZ=((0,-1.0,.425),(.255,.22,.07+.17*AG))
    def agiz(P):return np.maximum(ell(P,*AGZ),P[...,2]-.385-2.1*P[...,0]**2)
    def kafa(P):
        P=P.copy();P[...,0]=np.sqrt(P[...,0]**2+1e-5) # iki yan eş
        d=ell(P,(0,.06,.87),(.90,.80,.76));d=bir(d,ell(P,(.50,-.16,.56),(.47,.50,.38)),.30);d=bir(d,ell(P,(0,-.62,.50),(.36,.36,.26)),.20)
        d=bir(d,rc(P,(0,-.60,1.0),(0,-.90,.68),.17,.105),.18);d=bir(d,ell(P,(.35,-.60,1.24),(.24,.14,.08),(0,.22,0)),.18)
        k=ell(P,(.68,.10,1.50),(.31,.15,.33),(0,.38,0));k=oy(k,ell(P,(.67,-.07,1.50),(.20,.13,.21),(0,.38,0)),.07);d=bir(d,k,.12)
        g=ell(P,GZ[1],GR);d=oy(d,g-.012,.05) # göz çukuru
        kp=np.maximum(np.abs(g-.016)-.020,(1.125-.9*(P[...,0]-.36)**2-P[...,2]))   # üst göz kapağı
        d=bir(d,kp,.05);ka=np.maximum(np.abs(g-.016)-.020,P[...,2]-.585+.0*P[...,0]);d=bir(d,ka,.05)
        d=bir(d,ell(P,(.145,-.90,.505),(.185,.165,.150)),.07);d=bir(d,ell(P,(0,-.84,.235),(.18,.14,.10)),.09)
        d=bir(d,ell(P,(0,.46,.84),(1.16,.40,1.10)),.22);d=bir(d,ell(P,(0,-.06,.0),(.66,.46,.32)),.16)
        return oy(d,agiz(P),.025)
    o,v,N,t=orgu(kafa,(-1.45,-1.3,-.50),(1.45,1.20,2.15),'kafa')
    rng=np.random.default_rng(5)
    def noktalar(v,m,ara):
        c=[];
        for q in v[rng.permutation(len(v))[:6000]]:
            if m(q) and all(np.linalg.norm(q-k)>ara for k in c):c.append(q)
        return np.array(c)
    def benekle(P,C,c,R):
        """kırık halka (rozet) benek"""
        return C   # aslanda benek yok
        from scipy.spatial import cKDTree
        d,i=cKDTree(c).query(P);d=(d+gurultu(P,9,3)*.018).astype(np.float32);rr=R*(.85+.35*((i*37%11)/11));ic=1-yumusak(rr*.42,rr*.60,d);hal=yumusak(rr*.50,rr*.62,d)*(1-yumusak(rr*.95,rr*1.08,d));kir=yumusak(-.32,-.12,gurultu(P,6,8)+.12)
        C=kar(C,lin(TK)*.85,ic*.9);return kar(C,lin(KH),hal*kir)
    KN=noktalar(v,lambda q:(q[2]>1.12 or (abs(q[0])>.62 and q[2]>.45) or q[1]>.1) and q[2]<1.62 and not(abs(q[0])>.40 and q[2]>1.33 and q[1]<.4) and not(q[1]<-.38 and (q[2]<1.36 or abs(q[0])<.24)),.29)
    def kafarenk(P):
        x=np.abs(P[...,0]);y,z=P[...,1],P[...,2];Q=np.stack([x,y,z],-1);C=np.broadcast_to(lin(T_),P.shape).copy();C=kar(C,lin(TK),yumusak(.9,1.6,z)*.45);C=benekle(P,C,KN,.115)
        C=kar(C,lin(KR),1-yumusak(-.03,.05,ell(Q,(.0,-.90,.42),(.44,.42,.27))));C=kar(C,lin(KR),1-yumusak(-.03,.06,ell(Q,(.60,-.42,.34),(.36,.42,.20))));ks=zincir(Q,egri([(.20,-.80,1.27),(.34,-.76,1.355),(.52,-.62,1.30)],6),np.array([.020]*6+[.030]*5+[.012]*2));C=kar(C,lin(KR),(1-yumusak(-.02,.05,ell(Q,(.36,-.74,1.225),(.15,.20,.045),(0,.1,0))))*.8);C=kar(C,lin(KH),1-yumusak(.012,.03,ks))
        k=ell(Q,(.67,-.11,1.51),(.225,.17,.235),(0,.38,0));C=kar(C,lin(PM),(1-yumusak(-.02,.03,k)));C=kar(C,lin(YK),yumusak(.02,.10,y-.10)*yumusak(1.40,1.52,z)*yumusak(.4,.5,x)*.6)
        C=kar(C,lin(KH),(1-yumusak(.026,.046,ell(Q,GZ[1],GR)))*(.35+.65*yumusak(.80,1.0,z)));C=kar(C,lin(KH),(1-yumusak(.008,.03,rc(Q,(.20,-.80,.70),(.17,-.86,.60),.012)))*.9)
        C=kar(C,lin('f59a80'),(1-yumusak(-.07,.10,ell(Q,(.60,-.62,.56),(.13,.2,.09))))*.38);C=kar(C,lin(KH),1-yumusak(.0,.022,np.abs(x)+yumusak(-.9,-.8,y)-0+np.where((z<.60)&(z>.40),0,1)-.004))
        ym=yele(P);C=kar(C,lin(YL),ym);C=kar(C,lin(YK),ym*(.25+.45*yumusak(.35,.95,y))*yumusak(-.6,.9,gurultu(P,3,4)))
        return kar(C,lin('7a1f22'),1-yumusak(.0,.018,agiz(P)))
    KM=bpy.data.objects.new('kok',None);bpy.context.scene.collection.objects.link(KM);KM.location=KB;KM.rotation_euler=(0,b,0)
    boya(o,kafarenk(v));o.data.materials.append(mat(.75,sss=.12));o.parent=KM
    def kafaboy(P):
        x=np.abs(P[...,0]);y,z=P[...,1],P[...,2];Q=np.stack([x,y,z],-1);L=np.full(len(P),.085);L+=.085*yumusak(.55,.95,x)*(1-yumusak(.75,1.05,z));L*=1-.62*(1-yumusak(-.05,.25,ell(Q,(0,-.88,.50),(.36,.30,.28))));L*=1-.45*(yumusak(-.4,-.7,y)*yumusak(.7,.9,z)) if 0 else 1
        L=np.where((y<-.35)&(z>.6),L*.72,L);L*=yumusak(.03,.10,ell(Q,GZ[1],GR));L*=yumusak(.0,.03,agiz(P));L*=yumusak(.0,.04,ell(P,(0,-.985,.665),(.135,.10,.095)));L=np.where(z>1.45,L*.85,L);return L+.30*yele(P)
    def kafaak(P):
        F=P-A(0,-1.15,.72);F[:,2]-=.25*(P[:,2]<.6);ym=yele(P)[:,None];R=P-A(0,-.35,.85);R[:,1]=np.maximum(R[:,1],.25);return F*(1-ym)+R*ym
    M=tuymat();tuy(v,N,t,int(230000*TEL),kafaboy,kafaak,kafarenk,M,.0066).parent=KM
    gm=gozmat('f5b52a','b8560e',(.10,-1,.05));bm=mat(.2,'ffffff',isik=1.0)
    for s,g in zip((-1,1),GZ):
        kure(g,GR,gozmat('ffc23a','c2600f',(-s*.10-.16,-1,.02)),par=KM)
        # ışık noktaları
        for (dx,dz,q) in((-.095,.115,.058),(.055,-.085,.026)):
            yy=math.sqrt(max(0,1-(dx/GR[0])**2-(dz/GR[2])**2))*GR[1];kure((g[0]+dx-.02,g[1]-yy-.002,g[2]+dz),(q,.012,q*1.1),bm,par=KM)
    # burun
    bo,bv,bN,bt=orgu(lambda P:bir(bir(ell(P,(0,-.985,.69),(.135,.085,.062)),ell(P,(0,-1.0,.63),(.06,.07,.055)),.08),ell(P,(0,-.93,.70),(.10,.10,.06)),.05),(-.25,-1.2,.45),(.25,-.7,.85),'burun',.012);bo.data.materials.append(mat(.28,'4a2430',sss=.1,cila=.6,kabart=(60,.12)));bo.parent=KM
    kure((0,-.93,.315),(.135,.10,.034+.04*AG),mat(.35,'ef6f74',sss=.3,cila=.3),(.25,0,0),KM)
    import random;rr=random.Random(3);bi=mat(.5,'fffaf0')
    for s in(-1,1):
        for i in range(3):
            c=bpy.data.curves.new('b','CURVE');c.dimensions='3D';c.bevel_depth=1;c.bevel_resolution=2;q=c.splines.new('NURBS');n=[(s*.24,-1.0,.54-i*.045),(s*.52,-1.10,.58-i*.10),(s*.86,-1.0,.54-i*.17)];q.points.add(2);q.order_u=3;q.use_endpoint_u=True
            for w,k,r in zip(q.points,n,(.0085,.006,.0015)):w.co=(*k,1);w.radius=r
            w=bpy.data.objects.new('b',c);bpy.context.scene.collection.objects.link(w);c.materials.append(bi);w.parent=KM
    # --- gövde
    ky=egri([(0,.40,.62),(-.25,.80,.42),(-.70,.90,.38),(-1.10,.78,.58),(-1.36,.62,.94),(-1.42,.52,1.30)],10);kr=np.linspace(.095,.080,len(ky))
    UZ=[]
    for i,s in((0,-1),(1,1)):
        e,d=A(*p['el'][i]),A(*p['dir'][i]);yn=(e-d)/np.linalg.norm(e-d);UZ.append((s,e,d,yn))
    def govde(P):
        g=ell(P,(0,.02,1.05),(.60,.54,.56));g=bir(g,ell(P,(0,.0,1.58),(.47,.42,.46)),.34)
        for s,e,d,yn in UZ:
            n=egri([(s*.36,0,1.70),d,e],8);k=zincir(P,n,np.linspace(.20,.155,len(n)));h=e+yn*.12;yan=np.cross(yn,A(0,-1,0));yan/=np.linalg.norm(yan)+1e-6;k=bir(k,rc(P,h-yn*.04,h+yn*.05,.20,.19),.12)
            for j in(-1,0,1):k=bir(k,rc(P,h+yn*.09+yan*j*.125,h+yn*(.235-.03*abs(j))+yan*j*.165,.088,.080),.022)
            bas=yan if (yan[0]*-s)>0 else -yan;k=bir(k,rc(P,h-yn*.02+bas*.13,h+yn*.09+bas*.265,.085,.075),.04);g=bir(g,k,.13)
        for i,s in((0,-1),(1,1)):
            f=A(*p['ay'][i]);k=rc(P,(s*.27,0,.80),f+A(0,.02,.24),.27,.20);k=bir(k,ell(P,f+A(0,-.13,.165),(.235,.33,.17)),.12)
            for j in(-1,0,1):k=bir(k,ell(P,f+A(j*.135,-.41+.03*abs(j),.125),(.088,.11,.10)),.03)
            g=bir(g,k,.14)
        g=bir(g,zincir(P,ky,kr),.10);return np.maximum(g,-P[...,2]+.005)
    o,v2,N2,t2=orgu(govde,(-1.65,-1.35,-.05),(1.65,1.35,3.0),'govde');KN2=noktalar(v2,lambda q:q[2]>.48 and q[2]<1.8 and not(q[1]<-.18 and abs(q[0])<.46),.27)
    KN2=np.array([k for k in KN2 if min(np.linalg.norm(k-A(*c)) for c in ky[12:])>.2 and all(np.linalg.norm(k-u[1])>.24 for u in UZ)])
    ku=np.array(ky)
    pad=[]
    for s,e,d,yn in UZ:
        if yn[2]>.6:
            h=e+yn*.12;yan=np.cross(yn,A(0,-1,0));yan/=np.linalg.norm(yan);pad.append((h+A(0,-.19,0)-yn*.0,(.11,.08,.085)))
            for j in(-1,0,1):pad.append((h+yn*(.235-.03*abs(j))+yan*j*.165+A(0,-.08,0),(.045,.06,.05)))
    def govrenk(P):
        x,y,z=P[...,0],P[...,1],P[...,2];C=np.broadcast_to(lin(T_),P.shape).copy();C=kar(C,lin(TK),yumusak(.0,.5,y)*.35);C=benekle(P,C,KN2,.105);C=kar(C,lin(KR),1-yumusak(-.02,.07,ell(P,(0,-.42,1.12),(.37,.40,.58))))
        for s,e,d,yn in UZ:C=kar(C,lin(KR),yumusak(-.02,.05,(P-e)@yn)*(np.linalg.norm(P-e,axis=-1)<.55))
        
        for f in p['ay']:C=kar(C,lin(KR),(1-yumusak(.17,.24,z-f[2]))*(np.linalg.norm(P-A(*f)-A(0,-.1,.1),axis=-1)<.50))
        for q,r in pad:C=kar(C,lin(PM),1-yumusak(.0,.015,ell(P,q,r)))
        from scipy.spatial import cKDTree
        dd,i=cKDTree(ku).query(P);kk=(dd<.19)&(i>14);u=i/len(ku);C[kk&(u>.84)]=lin(YK);return C
    boya(o,govrenk(v2));o.data.materials.append(mat(.75,sss=.12));o.location=(0,0,z0)
    def govboy(P):
        x,y,z=P[...,0],P[...,1],P[...,2];L=np.full(len(P),.085);L+=.035*(1-yumusak(-.05,.1,ell(P,(0,-.45,1.35),(.3,.3,.45))))
        for s,e,d,yn in UZ:L*=1-.62*yumusak(-.05,.08,(P-e)@yn)*(np.linalg.norm(P-e,axis=-1)<.55)
        
        for q,r in pad:L*=yumusak(.0,.03,ell(P,q,r))
        L*=.45+.55*yumusak(.2,.42,z);L*=yumusak(.0,.05,z)
        for f in p['ay']:L=np.where(np.linalg.norm(P-A(*f)-A(0,-.13,.12),axis=-1)<.40,np.minimum(L,.045),L);from scipy.spatial import cKDTree
        dd,i=cKDTree(ku).query(P);return np.where((dd<.19)&(i>14),np.where(i/len(ku)>.84,.30,.06),L)
    def govak(P):
        F=np.tile(A(0,0,-1),(len(P),1))
        for s,e,d,yn in UZ:
            m=(np.linalg.norm(P-d,axis=-1)<.42)|(np.linalg.norm(P-e,axis=-1)<.42);F[m&(np.abs(P[:,0])>.5)]=yn
        from scipy.spatial import cKDTree
        dd,i=cKDTree(ku).query(P);tg=np.gradient(ku,axis=0);m=(dd<.19)&(i>14);F[m]=tg[i[m]];return F
    tuy(v2,N2,t2,int(170000*TEL),govboy,govak,govrenk,M,.0062,2).location=(0,0,z0)
if __name__=='__main__':
    import time;t=time.time();px=int(sys.argv[1]);sm=int(sys.argv[2]);aci=float(sys.argv[3]);ortam();aslan(POZ[sys.argv[5] if len(sys.argv)>5 else 'selam'],TEL=float(sys.argv[6]) if len(sys.argv)>6 else 1.0,AG=1.0 if 'zipla' in sys.argv else .55);print('kur',time.time()-t);cek(sys.argv[4],aci,px,sm=sm);print('bitti',time.time()-t)
