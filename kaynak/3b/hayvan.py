from yogur import *
T_,TK,KR,KH,PM,YL,YK='f8b852','e8922e','fff6e2','3a2016','f08a74','b4571a','7a3a10'
POZ={'selam':dict(el=[(-.92,-.34,1.02),(1.16,-.30,2.45)],dir=[(-.92,.02,1.38),(1.10,-.02,1.60)],ay=[(-.34,0,0),(.34,0,0)],z=0,b=.09),
 'yuru':dict(el=[(-.86,-.72,1.30),(.98,.42,1.10)],dir=[(-.92,-.12,1.34),(1.0,.22,1.42)],ay=[(-.30,.42,.16),(.30,-.44,.05)],z=.03,b=-.04),
 'zipla':dict(el=[(-1.16,-.25,2.42),(1.16,-.25,2.42)],dir=[(-1.12,0,1.62),(1.12,0,1.62)],ay=[(-.42,.12,.40),(.42,-.22,.46)],z=.50,b=.05)}
POZ['dur']=dict(el=[(-.92,-.34,1.02),(.92,-.34,1.02)],dir=[(-.92,.02,1.38),(.92,.02,1.38)],ay=[(-.34,0,0),(.34,0,0)],z=0,b=.07)
POZ['sevinc']=dict(el=[(-1.16,-.25,2.42),(1.16,-.25,2.42)],dir=[(-1.12,0,1.62),(1.12,0,1.62)],ay=[(-.34,0,0),(.34,0,0)],z=0,b=.04)
T={}
# --- türler: her biri renkler (gövde, gölge, krem, koyu, pembe) ve aslandan farkları
import os
GAGA_AC=float(os.environ.get('GAGA_AC','0'));KIRP=float(os.environ.get('KIRP','0'))   # konuşma kareleri: gaga açıklığı (0-1), göz kapağı (0 açık, 1 kapalı)
def _yk(P,d,taban,uc,r0,r1,kal):
    """yassı, sivri kulak (tilki, tavşan): koni dilimi, önü oyuk"""
    k=np.maximum(rc(P,taban,uc,r0,r1),np.abs(P[...,1]-taban[1])-kal)
    ic=np.maximum(rc(P,(taban[0],taban[1]-kal,taban[2]+r0*.35),(uc[0],uc[1]-kal,uc[2]-r1*1.6),r0*.62,r1*.55),np.abs(P[...,1]-(taban[1]-kal))-kal*.55)
    return bir(d,oy(k,ic,.04),.12)
def gaga(KM,a,b,ra,rb,renk):
    lo=[min(a[i],b[i])-ra-.05 for i in range(3)];hi=[max(a[i],b[i])+ra+.05 for i in range(3)]
    o,v,N,t=orgu(lambda P:rc(P,a,b,ra,rb),lo,hi,'gaga',.012);o.data.materials.append(mat(.35,renk,sss=.15,cila=.5));o.parent=KM
TILKI_K=((.58,.12,1.26),(.88,.08,2.04),.37,.05,.13)
def tilki_kafa(P,d):return _yk(P,d,*TILKI_K)
def tilki_kr(P,C,Q):
    y,z=Q[...,1],Q[...,2]
    C=kar(C,lin(KR),1-yumusak(-.03,.08,ell(Q,(.66,-.28,.42),(.44,.50,.32))))
    ek=rc(Q,TILKI_K[0],TILKI_K[1],TILKI_K[2]+.05,TILKI_K[3]+.05)
    C=kar(C,lin(KR),(ek<.0)*(y<.02)*yumusak(1.40,1.52,z)*.95)
    return kar(C,lin(KH),(ek<.03)*yumusak(1.72,1.90,z))
def tilki_gr(P,C,UZ,p):
    z=P[...,2]
    for s,e,d,yn in UZ:C=kar(C,lin(KH),yumusak(-.34,-.14,(P-e)@yn)*(np.linalg.norm(P-e,axis=-1)<.66))
    for f in p['ay']:C=kar(C,lin(KH),(1-yumusak(.30,.46,z-f[2]))*(np.linalg.norm(P[...,:2]-A(*f)[:2],axis=-1)<.40))
    return C
TAV_K=((.34,.12,1.40),(.49,.19,2.57),.25,.16,.11)
def tavsan_kafa(P,d):return _yk(P,d,*TAV_K)
def tavsan_kr(P,C,Q):
    y,z=Q[...,1],Q[...,2];ek=rc(Q,TAV_K[0],TAV_K[1],TAV_K[2]+.04,TAV_K[3]+.04)
    return kar(C,lin(PM),(ek<.0)*(y<TAV_K[0][1]-.03)*yumusak(1.50,1.62,z)*.95)
def tavsan_parca(KM,AG):
    d=mat(.3,'fffdf6',cila=.4)
    for s in(-1,1):kure((s*.036,-.972,.352),(.034,.020,.048),d,par=KM)
def panda_kr(P,C,Q):
    C=kar(C,lin(KH),1-yumusak(-.03,.05,ell(Q,(.68,.10,1.50),(.37,.24,.40),(0,.38,0))))
    return kar(C,lin(KH),1-yumusak(-.03,.05,ell(Q,(.41,-.60,.80),(.26,.30,.35),(0,-.40,0))))
def panda_gr(P,C,UZ,p):
    x,z=np.abs(P[...,0]),P[...,2]
    C=kar(C,lin(KH),yumusak(.50,.62,x)*yumusak(.80,.95,z));C=kar(C,lin(KH),yumusak(1.60,1.74,z))
    return kar(C,lin(KH),1-yumusak(.50,.66,z))
def fil_kafa(P,d):
    d=bir(d,ell(P,(1.04,.22,.94),(.62,.10,.70),(0,0,.28)),.10)
    n=egri([(0,-.70,.60),(0,-1.14,.52),(0,-1.36,.22),(0,-1.34,-.10),(0,-1.50,-.30)],8)
    return bir(d,zincir(P,n,np.linspace(.25,.115,len(n))),.16)
def fil_kr(P,C,Q):
    y=Q[...,1];ic=ell(Q,(1.06,.20,.94),(.47,.26,.55),(0,0,.28))
    return kar(C,lin(PM),(1-yumusak(-.04,.03,ic))*yumusak(.30,.16,y)*.9)
def baykus_kafa(P,d):return bir(d,rc(P,(.50,.08,1.46),(.76,.02,1.98),.21,.035),.10)
def baykus_kr(P,C,Q):
    z=Q[...,2];C=kar(C,lin(TK),yumusak(1.15,1.6,z)*.55)
    C=kar(C,lin(KR),yumusak(.25,.6,gurultu(Q,11,3))*yumusak(1.25,1.5,z)*.45)
    C=kar(C,lin(KR),1-yumusak(-.05,.06,ell(Q,(.41,-.52,.86),(.50,.42,.50))))
    if KIRP>0:   # kapalı göz: kapağın kenarı boyunca koyu kirpik çizgisi
        kenar=.88+.345*(.84-1.72*KIRP)-.9*(Q[...,0]-.40+.015)**2;gm=1-yumusak(.04,.09,ell(Q,(.40,-.585,.88),(.295,.27,.345)))
        C=kar(C,lin('dcae7a'),gm*yumusak(-.012,.03,Q[...,2]-kenar)*.9)                       # kapak: yüz diskinden koyu, ten rengi
        C=kar(C,lin(KH),(1-yumusak(.014,.040,np.abs(Q[...,2]-kenar-.012)))*gm)                # kirpik çizgisi
    return C
def baykus_parca(KM,AG):
    ac=GAGA_AC
    if ac<=0:return gaga(KM,(0,-.70,.76),(0,-1.02,.48),.16,.035,'f2a23a')
    # konuşan gaga: üst gaga biraz kalkar, alt gaga aşağı açılır, arada koyu ağız içi görünür
    gaga(KM,(0,-.70,.775),(0,-1.035,.50+.04*ac),.16,.035,'f2a23a')
    th=math.radians(41+44*ac);u=.35;aa=(0,-.71,.69);ab=(0,aa[1]-math.cos(th)*u,aa[2]-math.sin(th)*u)
    gaga(KM,aa,ab,.13,.036,'e58f22')
    kure((0,-.86,.555-.045*ac),(.078,.080,.040+.060*ac),mat(.7,'5a1418'),par=KM)
def baykus_gr(P,C,UZ,p):
    m=1-yumusak(-.02,.07,ell(P,(0,-.42,1.12),(.40,.42,.62)))
    return kar(C,lin(T_),m*yumusak(.25,.6,gurultu(P,10,5))*.85)
def penguen_kafa(P,d):return bir(d,rc(P,(0,.0,1.55),(0,.10,1.86),.09,.03),.08)
def penguen_kr(P,C,Q):return kar(C,lin(KR),1-yumusak(-.04,.06,ell(Q,(.33,-.56,.74),(.47,.42,.60))))
def penguen_parca(KM,AG):gaga(KM,(0,-.68,.66),(0,-1.10,.55),.175,.05,'f59a23')
def kurbaga_kafa(P,d):return bir(d,ell(P,(.44,-.24,1.30),(.41,.42,.43)),.18)
def kurbaga_kr(P,C,Q):
    y,z=Q[...,1],Q[...,2]
    C=kar(C,lin(KR),yumusak(.46,.34,z)*yumusak(-.15,-.45,y))
    n=egri([(0,-.98,.41),(.30,-.88,.43),(.60,-.64,.49),(.84,-.38,.57)],6);C=kar(C,lin(KH),1-yumusak(.0,.035,zincir(Q,n,np.full(len(n),.03))))
    return kar(C,lin(KH),1-yumusak(.0,.02,ell(Q,(.10,-.92,.64),(.04,.14,.035))))
# --- Bilge Baykuş (yapay zekâ asistanı): baykuşun gözlüklü, mezuniyet kepli hâli. Kulak tüyleri kepe yer açmak için yana yatık.
def bilge_kafa(P,d):return bir(d,rc(P,(.62,.10,1.28),(1.02,.06,1.62),.20,.035),.10)
def _rx(a):c,s=math.cos(a),math.sin(a);return np.array([[1,0,0],[0,c,-s],[0,s,c]],np.float32)
def _ry(a):c,s=math.cos(a),math.sin(a);return np.array([[c,0,s],[0,1,0],[-s,0,c]],np.float32)
def _rz(a):c,s=math.cos(a),math.sin(a);return np.array([[c,-s,0],[s,c,0],[0,0,1]],np.float32)
def _yk2(a,r):return np.linalg.norm(np.maximum(a,0),axis=-1)+np.minimum(np.max(a,-1),0)-r   # köşesi yuvarlak kutu / silindir kesiti
BILGE=dict(egim=15,yan=-9,don=30,tabla=.60,cerceve='1f2a4d',kep='1f2a4d',puskul='f4b63a')
def bilge_parca(KM,AG):
    baykus_parca(KM,AG);B=BILGE
    koyu=mat(.30,B['cerceve'],cila=.7);th=.33;ct,st=math.cos(th),math.sin(th)
    def ekle(f,lo,hi,ad,m,h=.011):
        o,v,N,t=orgu(f,lo,hi,ad,h);o.data.materials.append(m);o.parent=KM;return o
    # gözlük: iki yuvarlak çerçeve (yüzün eğimine uyarak dışa dönük), köprü, saplar
    for s in(-1,1):
        c=A(s*.40,-.815,.88)
        def cerceve(P,c=c,s=s):
            D=P-c;u=D[...,0]*ct+D[...,1]*s*st;w=-D[...,0]*s*st+D[...,1]*ct;z=D[...,2]
            q=(np.sqrt((u/.345)**2+(z/.385)**2)-1)*.365
            return np.sqrt(q*q+w*w)-.036
        ekle(cerceve,(s*.40-.50,-1.10,.40),(s*.40+.50,-.52,1.36),'cerceve',koyu)
        ekle(lambda P,s=s:rc(P,(s*.72,-.705,.93),(s*.85,-.02,.99),.024,.020),(min(s*.72,s*.85)-.06,-.78,.86),(max(s*.72,s*.85)+.06,.06,1.07),'sap',koyu)
    ekle(lambda P:zincir(P,egri([(-.085,-.925,.93),(0,-.965,.985),(.085,-.925,.93)],8),np.full(17,.030,np.float32)),(-.16,-1.04,.86),(.16,-.86,1.06),'kopru',koyu,.009)
    # kep: başa oturan takke, öne eğik kare tabla, düğme ve püskül; hepsi aynı eksende eğilir
    lac=mat(.82,B['kep'],sss=.03,kabart=(46,.35));sari=mat(.55,B['puskul'],sss=.05,kabart=(60,.3))
    R=_ry(math.radians(B['yan']))@_rx(math.radians(B['egim']))@_rz(math.radians(B['don']));Rt=_ry(math.radians(B['yan']))@_rx(math.radians(B['egim']))
    tc=A(0,.06,1.84);W=lambda q:tc+R@A(*q);ht=B['tabla']
    def takke(P):
        Q=(P-tc)@Rt;r=np.sqrt(Q[...,0]**2+Q[...,1]**2);return _yk2(np.stack([r-(.50-.05),np.abs(Q[...,2]+.26)-(.24-.05)],-1),.05)
    ekle(takke,(-.70,-.62,1.22),(.70,.82,1.98),'takke',lac,.014)
    def tabla(P):
        Q=(P-tc)@R;return _yk2(np.abs(Q)-A(ht-.03,ht-.03,.030-.014),.014)
    ekle(tabla,(-1.0,-.95,1.45),(1.0,1.05,2.25),'tabla',lac,.010)
    o=kure(tuple(W((0,0,.045))),(.07,.07,.03),sari,par=KM);o.rotation_euler=Euler(tuple(map(float,(math.radians(B['egim']),math.radians(B['yan']),0))))
    # püskül: düğmeden sol ön kenara, oradan aşağı
    k=W((-ht,.10,.03));uc=k+A(-.035,-.03,-.25)
    yol=[tuple(W((0,0,.05))),tuple(W((-ht*.55,.05,.055))),tuple(k+A(-.012,0,.012)),tuple(k+A(-.03,-.01,-.12)),tuple(uc)]
    n=6*(len(yol)-1)+1
    lo=[min(q[i] for q in yol)-.12 for i in range(3)];hi=[max(q[i] for q in yol)+.12 for i in range(3)];lo[2]-=.22
    ekle(lambda P:bir(zincir(P,egri(yol,6),np.full(n,.019,np.float32)),bir(rc(P,tuple(uc),tuple(uc+A(-.005,0,-.17)),.036,.058),ell(P,tuple(uc),(.047,.047,.047)),.02),.012),lo,hi,'puskul',sari,.008)
TUR=dict(
 aslan=dict(renk=('f8b852','e8922e','fff6e2','3a2016','f08a74'),yele=('b4571a','7a3a10'),kutu=((-1.45,-1.3,-.50),(1.45,1.20,2.15)),tel_kafa=230000,
   kuyruk=dict(n=[(0,.40,.62),(-.25,.80,.42),(-.70,.90,.38),(-1.10,.78,.58),(-1.36,.62,.94),(-1.42,.52,1.30)],r=[.095,.08],uc=.84,uc_boy=.30,boy=.06)),
 panda=dict(renk=('f6f3ec','dcd7cc','ffffff','2a292d','f2a7a0'),kas=0,biyik=0,iris=('6b3a1a','3a1d0c'),burun_renk='2a292d',kafa_renk=panda_kr,gov_renk=panda_gr,el_renk='2a292d',ayak_renk='2a292d'),
 tilki=dict(renk=('f28a2e','d96c1a','fff6e8','3a2016','f08a74'),kulak=0,kafa_ek=tilki_kafa,kafa_renk=tilki_kr,gov_renk=tilki_gr,el_renk='3a2016',ayak_renk='3a2016',kutu=((-1.25,-1.3,-.15),(1.25,1.05,2.25)),atki=('17a3a6','0e7f86'),
   kuyruk=dict(n=[(0,.40,.62),(-.30,.86,.50),(-.78,.98,.62),(-1.16,.84,1.00),(-1.30,.64,1.50),(-1.14,.52,1.92)],r=[.13,.21,.26,.25,.19,.09],uc=.72,uc_renk='fff6e8',uc_boy=.16,boy=.15)),
 tavsan=dict(renk=('cdb69f','b59d86','fbf3e6','5a4233','f4a3a8'),kulak=0,kafa_ek=tavsan_kafa,kafa_renk=tavsan_kr,kafa_parca=tavsan_parca,burun_renk='e58590',iris=('7a4a22','40220e'),kutu=((-1.25,-1.3,-.15),(1.25,1.05,2.95)),
   kuyruk=dict(n=[(0,.40,.62),(-.10,.62,.60),(-.18,.74,.66),(-.24,.80,.74)],r=[.10,.14,.19,.17],uc=.30,uc_renk='fbf3e6',uc_boy=.15,boy=.12)),
 fil=dict(renk=('9db3d0','8499b8','c5d3e6','3b4658','f2b3bd'),kulak=0,kafa_ek=fil_kafa,kafa_renk=fil_kr,agiz=0,burun=0,biyik=0,agizlik=0,parmak=0,boy=.38,iris=('6b4a2a','32200f'),el_renk='9db3d0',ayak_renk='9db3d0',kutu=((-1.80,-1.75,-.55),(1.80,1.05,2.0)),
   kuyruk=dict(n=[(0,.40,.62),(-.22,.80,.50),(-.52,.90,.48),(-.76,.84,.64),(-.88,.74,.88)],r=[.07,.05],uc=.80,uc_renk='5d6f8c',uc_boy=.13,boy=.03)),
 baykus=dict(renk=('a8703c','8a5628','f6e6c8','5b3418','f0a090'),kulak=0,kafa_ek=baykus_kafa,kafa_renk=baykus_kr,kafa_parca=baykus_parca,gov_renk=baykus_gr,agiz=0,burun=0,biyik=0,kas=0,parmak=0,burunluk=0,agizlik_h=0,el_renk='8a5628',ayak_renk='f2a23a',ayak_tuysuz=1,
   goz=(.40,-.585,.88),gozr=(.295,.27,.345),iris=('ffc23a','d9780f'),kutu=((-1.25,-1.3,-.15),(1.25,1.05,2.15))),
 penguen=dict(renk=('2e3a4c','232c3a','fbfaf5','141a24','f59a80'),kulak=0,kafa_ek=penguen_kafa,kafa_renk=penguen_kr,kafa_parca=penguen_parca,agiz=0,burun=0,biyik=0,kas=0,parmak=0,burunluk=0,agizlik_h=0,boy=.6,el_renk='2e3a4c',ayak_renk='f59a23',ayak_tuysuz=1,
   gobek=((0,-.40,1.10),(.47,.44,.68)),iris=('5a3418','2b1608'),atki=('d93a2b','a52a1e')),
 kurbaga=dict(renk=('6cc24a','4ea43a','f1f5c9','2f6b2a','f2a0a0'),kulak=0,kafa_ek=kurbaga_kafa,kafa_renk=kurbaga_kr,agiz=0,burun=0,biyik=0,kas=0,agizlik=0,burunluk=0,allik=0,boy=.34,benek='duz',
   goz=(.44,-.38,1.34),gozr=(.29,.27,.32),iris=('4a3414','1f1608'),el_renk='6cc24a',ayak_renk='6cc24a',pad_renk='b9e08a'))
TUR['bilge']=dict(TUR['baykus'],kafa_ek=bilge_kafa,kafa_parca=bilge_parca,atki=('e4483a','b5332a'))
def hayvan(tur,p,TEL=1.0,AG=.55):
    global T_,TK,KR,KH,PM,YL,YK,T
    T=TUR[tur];T_,TK,KR,KH,PM=T['renk'];YL,YK=T.get('yele',(T_,TK));gx,gy,gz=T.get('goz',(.375,-.60,.86))
    def yele(P):
        """0-1: yele bölgesi (yüzün arkası, başın çevresi ve çene altı); kulaklar dışarıda kalır"""
        x=np.abs(P[...,0]);y,z=P[...,1],P[...,2];Q=np.stack([x,y,z],-1)
        m=yumusak(.10,.30,y)*yumusak(.0,.10,ell(Q,(.68,.10,1.50),(.36,.22,.40),(0,.38,0)))
        return np.maximum(m,(1-yumusak(-.04,.06,ell(Q,(0,-.06,.0),(.70,.50,.36))))*(1-yumusak(.10,.20,z))) if T.get('yele') else 0*z
    b=p['b'];z0=p['z'];Rb=don((0,b,0));KB=A(0,0,1.93+z0)
    # --- kafa (yerel eksende yoğrulur, sonra eğilir)
    GZ=[(s*gx,gy,gz) for s in(-1,1)];GR=T.get('gozr',(.265,.25,.315))
    def gozuz(P):return np.minimum(ell(P,GZ[0],GR),ell(P,GZ[1],GR))
    AGZ=((0,-1.0,.425),(.255,.22,.07+.17*AG))
    def agiz(P):return np.maximum(ell(P,*AGZ),P[...,2]-.385-2.1*P[...,0]**2)
    def kafa(P):
        P=P.copy();P[...,0]=np.sqrt(P[...,0]**2+1e-5) # iki yan eş
        d=ell(P,(0,.06,.87),(.90,.80,.76));d=bir(d,ell(P,(.50,-.16,.56),(.47,.50,.38)),.30);d=bir(d,ell(P,(0,-.62,.50),(.36,.36,.26)),.20) if T.get('agizlik_h',1) else d
        d=bir(d,rc(P,(0,-.60,1.0),(0,-.90,.68),.17,.105),.18);d=bir(d,ell(P,(.35,-.60,1.24),(.24,.14,.08),(0,.22,0)),.18)
        if T.get('kulak',1):
            k=ell(P,(.68,.10,1.50),(.31,.15,.33),(0,.38,0));k=oy(k,ell(P,(.67,-.07,1.50),(.20,.13,.21),(0,.38,0)),.07);d=bir(d,k,.12)
        if 'kafa_ek' in T:d=T['kafa_ek'](P,d)
        g=ell(P,GZ[1],GR);d=oy(d,g-.012,.05) # göz çukuru
        kp=np.maximum(np.abs(g-.016)-.020,(gz+GR[2]*(.84-1.72*KIRP)-.9*(P[...,0]-gx+.015)**2-P[...,2]))   # üst göz kapağı
        d=bir(d,kp,.05);ka=np.maximum(np.abs(g-.016)-.020,P[...,2]-(gz-GR[2]*.873)+.0*P[...,0]);d=bir(d,ka,.05)
        if T.get('burunluk',1):d=bir(d,ell(P,(.145,-.90,.505),(.185,.165,.150)),.07);d=bir(d,ell(P,(0,-.84,.235),(.18,.14,.10)),.09)
        if T.get('yele'):d=bir(d,ell(P,(0,.46,.84),(1.16,.40,1.10)),.22);d=bir(d,ell(P,(0,-.06,.0),(.66,.46,.32)),.16)
        return oy(d,agiz(P),.025) if T.get('agiz',1) else d
    o,v,N,t=orgu(kafa,*T.get('kutu',((-1.25,-1.3,-.15),(1.25,1.05,2.0))),'kafa')
    rng=np.random.default_rng(5)
    def noktalar(v,m,ara):
        c=[];
        for q in v[rng.permutation(len(v))[:6000]]:
            if m(q) and all(np.linalg.norm(q-k)>ara for k in c):c.append(q)
        return np.array(c)
    def benekle(P,C,c,R):
        """kırık halka (rozet) benek"""
        if not T.get('benek') or not len(c):return C
        from scipy.spatial import cKDTree
        d,i=cKDTree(c).query(P);d=(d+gurultu(P,9,3)*.018).astype(np.float32);rr=R*(.85+.35*((i*37%11)/11));ic=1-yumusak(rr*.42,rr*.60,d);hal=yumusak(rr*.50,rr*.62,d)*(1-yumusak(rr*.95,rr*1.08,d));kir=yumusak(-.32,-.12,gurultu(P,6,8)+.12)
        C=kar(C,lin(TK)*.85,ic*.9);return C if T.get('benek')=='duz' else kar(C,lin(KH),hal*kir)
    KN=noktalar(v,lambda q:(q[2]>1.12 or (abs(q[0])>.62 and q[2]>.45) or q[1]>.1) and q[2]<1.62 and not(abs(q[0])>.40 and q[2]>1.33 and q[1]<.4) and not(q[1]<-.38 and (q[2]<1.36 or abs(q[0])<.24)),.29)
    def kafarenk(P):
        x=np.abs(P[...,0]);y,z=P[...,1],P[...,2];Q=np.stack([x,y,z],-1);C=np.broadcast_to(lin(T_),P.shape).copy();C=kar(C,lin(TK),yumusak(.9,1.6,z)*.45);C=benekle(P,C,KN,.115)
        am=float(T.get('agizlik',1));kf=float(T.get('kas',1));kl=float(T.get('kulak',1));ag=float(T.get('agiz',1));C=kar(C,lin(KR),am*(1-yumusak(-.03,.05,ell(Q,(.0,-.90,.42),(.44,.42,.27)))));C=kar(C,lin(KR),am*(1-yumusak(-.03,.06,ell(Q,(.60,-.42,.34),(.36,.42,.20)))));ks=zincir(Q,egri([(.20,-.80,1.27),(.34,-.76,1.355),(.52,-.62,1.30)],6),np.array([.020]*6+[.030]*5+[.012]*2));C=kar(C,lin(KR),(1-yumusak(-.02,.05,ell(Q,(.36,-.74,1.225),(.15,.20,.045),(0,.1,0))))*.8*kf);C=kar(C,lin(KH),(1-yumusak(.012,.03,ks))*kf)
        k=ell(Q,(.67,-.11,1.51),(.225,.17,.235),(0,.38,0));C=kar(C,lin(PM),(1-yumusak(-.02,.03,k))*kl);C=kar(C,lin(YK),yumusak(.02,.10,y-.10)*yumusak(1.40,1.52,z)*yumusak(.4,.5,x)*.6*kl)
        C=kar(C,lin(KH),(1-yumusak(.026,.046,ell(Q,GZ[1],GR)))*(.35+.65*yumusak(gz-.06,gz+.14,z)));C=kar(C,lin(KH),(1-yumusak(.008,.03,rc(Q,(.20,-.80,.70),(.17,-.86,.60),.012)))*.9*ag)
        C=kar(C,lin('f59a80'),(1-yumusak(-.07,.10,ell(Q,(.60,-.62,.56),(.13,.2,.09))))*.38*float(T.get('allik',1)));C=kar(C,lin(KH),(1-yumusak(.0,.022,np.abs(x)+yumusak(-.9,-.8,y)-0+np.where((z<.60)&(z>.40),0,1)-.004))*ag)
        ym=yele(P);C=kar(C,lin(YL),ym);C=kar(C,lin(YK),ym*(.25+.45*yumusak(.35,.95,y))*yumusak(-.6,.9,gurultu(P,3,4)))
        if 'kafa_renk' in T:C=T['kafa_renk'](P,C,Q)
        return kar(C,lin('7a1f22'),(1-yumusak(.0,.018,agiz(P)))*ag)
    KM=bpy.data.objects.new('kok',None);bpy.context.scene.collection.objects.link(KM);KM.location=KB;KM.rotation_euler=(0,b,0)
    boya(o,kafarenk(v));o.data.materials.append(mat(**T.get('deri',dict(r=.75,sss=.12))));o.parent=KM
    def kafaboy(P):
        x=np.abs(P[...,0]);y,z=P[...,1],P[...,2];Q=np.stack([x,y,z],-1);L=np.full(len(P),.085);L+=.085*yumusak(.55,.95,x)*(1-yumusak(.75,1.05,z));L*=1-.62*(1-yumusak(-.05,.25,ell(Q,(0,-.88,.50),(.36,.30,.28))));L*=1-.45*(yumusak(-.4,-.7,y)*yumusak(.7,.9,z)) if 0 else 1
        L=np.where((y<-.35)&(z>.6),L*.72,L);L*=yumusak(.03,.10,ell(Q,GZ[1],GR));L*=yumusak(.0,.03,agiz(P)) if T.get('agiz',1) else 1;L*=yumusak(.0,.04,ell(P,(0,-.985,.665),(.135,.10,.095))) if T.get('burun',1) else 1;L=np.where(z>1.45,L*.85,L)*T.get('boy',1.0);L=L+.30*yele(P);return T['kafa_boy'](P,L,Q) if 'kafa_boy' in T else L
    def kafaak(P):
        F=P-A(0,-1.15,.72);F[:,2]-=.25*(P[:,2]<.6);ym=yele(P)[:,None];R=P-A(0,-.35,.85);R[:,1]=np.maximum(R[:,1],.25);return F*(1-ym)+R*ym
    M=tuymat();(None if T.get('tuysuz') else setattr(tuy(v,N,t,int(T.get('tel_kafa',150000)*TEL),kafaboy,kafaak,kafarenk,M,.0066),'parent',KM))
    gm=gozmat('f5b52a','b8560e',(.10,-1,.05));bm=mat(.2,'ffffff',isik=1.0)
    for s,g in zip((-1,1),GZ):
        kure(g,GR,gozmat(*T.get('iris',('ffc23a','c2600f')),(-s*.10-.16,-1,.02)),par=KM)
        # ışık noktaları
        for (dx,dz,q) in((-.095,.115,.058),(.055,-.085,.026)):
            yy=math.sqrt(max(0,1-(dx/GR[0])**2-(dz/GR[2])**2))*GR[1];kure((g[0]+dx-.02,g[1]-yy-.002,g[2]+dz),(q,.012,q*1.1),bm,par=KM)
    # burun
    if T.get('burun',1):
        bo,bv,bN,bt=orgu(lambda P:bir(bir(ell(P,(0,-.985,.69),(.135,.085,.062)),ell(P,(0,-1.0,.63),(.06,.07,.055)),.08),ell(P,(0,-.93,.70),(.10,.10,.06)),.05),(-.25,-1.2,.45),(.25,-.7,.85),'burun',.012);bo.data.materials.append(mat(.28,T.get('burun_renk','4a2430'),sss=.1,cila=.6,kabart=(60,.12)));bo.parent=KM
    if T.get('agiz',1):kure((0,-.93,.315),(.135,.10,.034+.04*AG),mat(.35,'ef6f74',sss=.3,cila=.3),(.25,0,0),KM)
    import random;rr=random.Random(3);bi=mat(.5,'fffaf0')
    for s in((-1,1) if T.get('biyik',1) else ()):
        for i in range(3):
            c=bpy.data.curves.new('b','CURVE');c.dimensions='3D';c.bevel_depth=1;c.bevel_resolution=2;q=c.splines.new('NURBS');n=[(s*.24,-1.0,.54-i*.045),(s*.52,-1.10,.58-i*.10),(s*.86,-1.0,.54-i*.17)];q.points.add(2);q.order_u=3;q.use_endpoint_u=True
            for w,k,r in zip(q.points,n,(.0085,.006,.0015)):w.co=(*k,1);w.radius=r
            w=bpy.data.objects.new('b',c);bpy.context.scene.collection.objects.link(w);c.materials.append(bi);w.parent=KM
    if 'kafa_parca' in T:T['kafa_parca'](KM,AG)
    # --- gövde
    KU=T.get('kuyruk') or dict(n=[(0,.30,.72),(0,.33,.72),(0,.36,.72)],r=[.04,.04],yok=1)
    ky=egri(KU['n'],10);kr=np.interp(np.linspace(0,1,len(ky)),np.linspace(0,1,len(KU['r'])),KU['r']).astype(np.float32)
    UZ=[]
    for i,s in((0,-1),(1,1)):
        e,d=A(*p['el'][i]),A(*p['dir'][i]);yn=(e-d)/np.linalg.norm(e-d);UZ.append((s,e,d,yn))
    def govde(P):
        g=ell(P,(0,.02,1.05),(.60,.54,.56));g=bir(g,ell(P,(0,.0,1.58),(.47,.42,.46)),.34)
        for s,e,d,yn in UZ:
            n=egri([(s*.36,0,1.70),d,e],8);k=zincir(P,n,np.linspace(.20,.155,len(n)));h=e+yn*.12;yan=np.cross(yn,A(0,-1,0));yan/=np.linalg.norm(yan)+1e-6;k=bir(k,rc(P,h-yn*.04,h+yn*.05,.20,.19),.12)
            for j in((-1,0,1) if T.get('parmak',1) else ()):k=bir(k,rc(P,h+yn*.09+yan*j*.125,h+yn*(.235-.03*abs(j))+yan*j*.165,.088,.080),.022)
            bas=yan if (yan[0]*-s)>0 else -yan;k=bir(k,rc(P,h-yn*.02+bas*.13,h+yn*.09+bas*.265,.085,.075),.04) if T.get('parmak',1) else k;g=bir(g,k,.13)
        for i,s in((0,-1),(1,1)):
            f=A(*p['ay'][i]);k=rc(P,(s*.27,0,.80),f+A(0,.02,.24),.27,.20);k=bir(k,ell(P,f+A(0,-.13,.165),(.235,.33,.17)),.12)
            for j in(-1,0,1):k=bir(k,ell(P,f+A(j*.135,-.41+.03*abs(j),.125),(.088,.11,.10)),.03)
            g=bir(g,k,.14)
        g=bir(g,zincir(P,ky,kr),.10);g=T['gov_ek'](P,g,UZ,p) if 'gov_ek' in T else g;return np.maximum(g,-P[...,2]+.005)
    o,v2,N2,t2=orgu(govde,(-1.65,-1.35,-.05),(1.65,1.35,3.0),'govde');KN2=noktalar(v2,lambda q:q[2]>.48 and q[2]<1.8 and not(q[1]<-.18 and abs(q[0])<.46),.27)
    KN2=np.array([k for k in KN2 if min(np.linalg.norm(k-A(*c)) for c in ky[12:])>.2 and all(np.linalg.norm(k-u[1])>.24 for u in UZ)])
    ku=np.array(ky)
    pad=[]
    for s,e,d,yn in UZ:
        if yn[2]>.6:
            h=e+yn*.12;yan=np.cross(yn,A(0,-1,0));yan/=np.linalg.norm(yan);pad.append((h+A(0,-.19,0)-yn*.0,(.11,.08,.085)))
            for j in(-1,0,1):pad.append((h+yn*(.235-.03*abs(j))+yan*j*.165+A(0,-.08,0),(.045,.06,.05)))
    if not T.get('parmak',1):pad=[]
    def govrenk(P):
        x,y,z=P[...,0],P[...,1],P[...,2];C=np.broadcast_to(lin(T_),P.shape).copy();C=kar(C,lin(TK),yumusak(.0,.5,y)*.35);C=benekle(P,C,KN2,.105);C=kar(C,lin(KR),1-yumusak(-.02,.07,ell(P,*T.get('gobek',((0,-.42,1.12),(.37,.40,.58))))))
        for s,e,d,yn in UZ:C=kar(C,lin(T.get('el_renk',KR)),yumusak(-.02,.05,(P-e)@yn)*(np.linalg.norm(P-e,axis=-1)<.55))
        
        for f in p['ay']:C=kar(C,lin(T.get('ayak_renk',KR)),(1-yumusak(.17,.24,z-f[2]))*(np.linalg.norm(P-A(*f)-A(0,-.1,.1),axis=-1)<.50))
        for q,r in pad:C=kar(C,lin(T.get('pad_renk',PM)),1-yumusak(.0,.015,ell(P,q,r)))
        from scipy.spatial import cKDTree
        dd,i=cKDTree(ku).query(P);kk=(dd<kr[i]+.08)&(i>14)&(not KU.get('yok'));u=i/len(ku);C[kk&(u>KU.get('uc',.84))]=lin(KU.get('uc_renk',YK));return T['gov_renk'](P,C,UZ,p) if 'gov_renk' in T else C
    boya(o,govrenk(v2));o.data.materials.append(mat(**T.get('deri',dict(r=.75,sss=.12))));o.location=(0,0,z0)
    def govboy(P):
        x,y,z=P[...,0],P[...,1],P[...,2];L=np.full(len(P),.085);L+=.035*(1-yumusak(-.05,.1,ell(P,(0,-.45,1.35),(.3,.3,.45))))
        for s,e,d,yn in UZ:L*=1-.62*yumusak(-.05,.08,(P-e)@yn)*(np.linalg.norm(P-e,axis=-1)<.55)
        
        for q,r in pad:L*=yumusak(.0,.03,ell(P,q,r))
        L*=.45+.55*yumusak(.2,.42,z);L*=yumusak(.0,.05,z)
        for f in p['ay']:L=np.where(np.linalg.norm(P-A(*f)-A(0,-.13,.12),axis=-1)<.40,np.minimum(L,0 if T.get('ayak_tuysuz') else .045),L);from scipy.spatial import cKDTree
        dd,i=cKDTree(ku).query(P);L=L*T.get('boy',1.0);L=np.where((dd<kr[i]+.08)&(i>14)&(not KU.get('yok')),np.where(i/len(ku)>KU.get('uc',.84),KU.get('uc_boy',.30),KU.get('boy',.06)),L);return T['gov_boy'](P,L,UZ,p) if 'gov_boy' in T else L
    def govak(P):
        F=np.tile(A(0,0,-1),(len(P),1))
        for s,e,d,yn in UZ:
            m=(np.linalg.norm(P-d,axis=-1)<.42)|(np.linalg.norm(P-e,axis=-1)<.42);F[m&(np.abs(P[:,0])>.5)]=yn
        from scipy.spatial import cKDTree
        dd,i=cKDTree(ku).query(P);tg=np.gradient(ku,axis=0);m=(dd<kr[i]+.08)&(i>14);F[m]=tg[i[m]];return F
    (None if T.get('tuysuz') else setattr(tuy(v2,N2,t2,int(T.get('tel_govde',170000)*TEL),govboy,govak,govrenk,M,.0062,2),'location',(0,0,z0)))
    if T.get('atki'):
        SF,SFK=T['atki']
        # --- atkı: kıvrımlı, örgülü
        def atki(P):
            a=np.arctan2(P[...,1],P[...,0]);r=np.sqrt(P[...,0]**2+P[...,1]**2*1.08);z=P[...,2]
            k1=np.sqrt((r-.50)**2*1.0+((z-1.90-.05*np.cos(a+1.6)*1)/1.0)**2)-(.140+.013*np.sin(a*9+z*14)+.010*np.sin(a*4+1));k2=np.sqrt((r-.55)**2+((z-1.74-.04*np.sin(a+.5)))**2)-(.125+.013*np.sin(a*8-z*12+2));d=bir(k1,k2,.05)
            d=bir(d,ell(P,(.27,-.56,1.76),(.17,.13,.15)),.05)
            for (x1,y1,z1,w) in((.42,-.70,1.13,.13),(.17,-.72,1.27,.11)):
                for j in(-1,0,1):d=bir(d,zincir(P,egri([(.27+j*.05,-.58,1.70),((.27+x1)/2+j*w*.6,-.72,1.48),(x1+j*w*.85,y1,z1)],6),np.linspace(.07,.078,13)),.05)
            return d
        o,v3,N3,t3=orgu(atki,(-.85,-.95,.95),(.85,.85,2.25),'atki',.016)
        def atrenk(P):
            z=P[...,2];C=np.broadcast_to(lin(SF),P.shape).copy();u=(z<1.42)&(P[...,1]<-.5);
            for q in(1.22,1.36):C=kar(C,lin(KR),(1-yumusak(.022,.032,np.abs(z-q+.12*(P[...,0]-.4))))*u)
            a=np.arctan2(P[...,1],P[...,0]);return C*(.86+.16*np.sin(a*46)[...,None]*np.where(u,0,1)[...,None])
        boya(o,atrenk(v3));o.data.materials.append(mat(.9,sss=.05,kabart=(38,.55)));o.location=(0,0,z0)
        tuy(v3,N3,t3,int(45000*TEL),lambda P:np.full(len(P),.030),lambda P:np.random.default_rng(1).normal(size=P.shape).astype(np.float32),lambda P:atrenk(P)*1.1,M,.0035,4,.9,.6).location=(0,0,z0)
        # püskül
        for (x,z) in [(.42+j*.05,1.10-.0*j) for j in(-3,-2,-1,0,1,2,3)]+[(.17+j*.05,1.24) for j in(-2,-1,0,1,2)]:
            c=bpy.data.curves.new('p','CURVE');c.dimensions='3D';c.bevel_depth=1;c.bevel_resolution=3;q=c.splines.new('POLY');q.points.add(1);q.points[0].co=(x,-.71,z,1);q.points[1].co=(x+(x-.3)*.1,-.73,z-.15,1);q.points[0].radius=.02;q.points[1].radius=.024;c.use_fill_caps=True;w=bpy.data.objects.new('p',c);bpy.context.scene.collection.objects.link(w);c.materials.append(mat(.9,SFK));w.location=(0,0,z0)
if __name__=='__main__':
    import time;t0=time.time();tur=sys.argv[1];px=int(sys.argv[2]);sm=int(sys.argv[3]);aci=float(sys.argv[4]);poz=sys.argv[6] if len(sys.argv)>6 else 'selam';ortam()
    hayvan(tur,POZ[poz],TEL=float(sys.argv[7]) if len(sys.argv)>7 else 1.0,AG=1.0 if poz in('sevinc','zipla') else .55);print('kur',time.time()-t0);cek(sys.argv[5],aci,px,sm=sm,ort=6.2,hz=2.5);print('bitti',time.time()-t0)
