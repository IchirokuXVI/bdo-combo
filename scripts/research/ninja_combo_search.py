"""Succession Ninja combo search (research code, proof of concept).

Times combos and searches for the best single pass after a chosen opener,
using the skill times and link rules of specs/ninja-succession-timings.md
under decision 0003. Damage per use: docs/research/ninja-succession/skills.md
Table 2. All frame counts are best frames at 60 fps; counted time = best x M.

Usage:
  python ninja_combo_search.py            # the combos in the strings spec + a search per opener
  python ninja_combo_search.py --weak     # also allow pairs seen only once in footage
  python ninja_combo_search.py --margin 1.05
  python ninja_combo_search.py --seq "BH1 M FB SS HA EM ..."   # time one sequence
  python ninja_combo_search.py --min 9 --max 12   # highest DPS of a combo lasting 9 to 12 s

Skill codes: BH1 Beheading first hit, BH Beheading (full), M Malice, EM Evasive
Malice, HA Heart Aiming, BM Black Moonlight, BS Blade Spin, CT Cut Throat,
FB Fatal Blow, SF Shuriken Flight, MD Moon Dive, DC Decapitation, FC Fox Claw,
GC Ghost Claw, RR Red Rain, SM Smokescreen, ST Shadow Stomp, SS Shadow Slash,
DF Dark Frenzy (full, with the explosion; times thin, S13 only).
"""
import argparse
M=1.04
DMG={'BH1':38034.36,'M':25658.10,'EM':25658.10,'HA':43803.24,'BM':77930.19,'BS':73899.80,'CT':35384.70,'FB':20481.76,
'SF':75990.46,'MD':52171.47,'DC':75185.50,'FC':43769.70,'GC':70221.58,'BH':76068.72,'RR':83380.44,'SM':11890.143,
'ST':19723.1476,'SS':7475.0218,'DF':87505.86}
CD={'BH1':10,'BH':10,'M':4,'EM':7,'HA':10,'BM':10,'BS':10,'CT':7,'FB':6,'SF':7,'MD':12,'DC':12,'FC':6,'GC':12,'RR':8,'SM':10,'ST':6,'SS':3,'DF':7}
CDKEY={'BH1':'BH'}
# generic exit time and overrides by follower; None follower = end of combo
GEN={'BH1':None,'M':18,'EM':30,'HA':None,'BM':37,'BS':33,'CT':17,'FB':11,'SF':42,'MD':None,'DC':None,'FC':29,'GC':48,'BH':52,'RR':71,'SM':15,'ST':21,'SS':11,'DF':129}
OVR={('BH1','M'):14,('BH1','EM'):14,('M','EM'):3,('M','ST'):13,('EM','ST'):23,('EM','SS'):24,('HA','EM'):11,('HA','M'):17,
('BM','SF'):35,('BS','SF'):34,('CT','SM'):16,('CT','DC'):20,('FB','FC'):22,('DC','MD'):57,('MD','SM'):38,('MD','CT'):38,
('FC','BM'):30,('FC','BH'):30,('SS','HA'):8,
('RR','DF'):69,('DF','FC'):122}
END={'EM':24,'MD':59,'DC':95}  # end-of-combo times where GEN is None or differs (MD/DC: reference only)
# entry rules: allowed predecessors (None = any)
ENTRY={'HA':{'SS'},'BH':{'FC','SM'},'BM':{'FC','BH','SS','SM'},'ST':{'M','EM','SF','CT','SM','FB'},
'FC':{'BS','BM','BH','RR','SS','ST','SM','SF','FB'},'BH1':set()}

# Pairs (first-second) timed at 60 fps in S06, S12, S13 or S14.
STRONG="""BH1-M M-FB FB-SS SS-HA HA-EM EM-BS BS-FC FC-BM BM-GC GC-SF SF-M M-ST ST-CT CT-DC DC-MD MD-SM SM-FB FB-RR RR-M M-EM
FB-EM RR-FC FC-FB FB-M SS-FB RR-EM FC-BH BH-BM EM-ST BM-BS BS-SF SF-RR SS-M M-RR RR-SF CT-SM SF-FC
EM-SS ST-RR CT-BS BM-SF BH-GC BH-M GC-M
RR-DF DF-FC DF-CT"""
# Pairs seen in footage but not timed cleanly (S15 freestyle take, S06 fight at 30 samples/s, S16).
WEAK="""BM-FC FB-CT CT-ST ST-BS BS-SS SS-SM SM-M M-SF FB-FC FC-M M-BS SM-SS SS-RR RR-FB
BM-BH BH-BS CT-SS SS-ST ST-SF HA-M CT-M CT-SF CT-GC SS-BM GC-RR BS-CT"""
def pairset(s): return {tuple(p.split('-')) for p in s.split()}
# Smokescreen may continue into any skill (user, 2026-12-15).
PAIRS=pairset(STRONG)|{('SM',x) for x in DMG}
def t(a,b):
    if b is None: return END.get(a,GEN[a])
    if (a,b) in OVR: return OVR[(a,b)]
    return GEN[a]
def ok(a,b):
    if (a,b) not in PAIRS: return False
    if b in ENTRY and a not in ENTRY[b]: return False
    return t(a,b) is not None
def evaluate(seq,verbose=False):
    T=0;last={};tot=0;rows=[]
    for i,s in enumerate(seq):
        k=CDKEY.get(s,s)
        if k in last and (T-last[k])*M/60 < CD[s]-1e-9: return None if not verbose else ('CD',s,i,(T-last[k])*M/60)
        last[k]=T
        nxt=seq[i+1] if i+1<len(seq) else None
        if nxt is not None and not ok(s,nxt): return None if not verbose else ('LINK',s,nxt)
        f=t(s,nxt)
        if f is None: return None if not verbose else ('END',s)
        rows.append((s,T,f,DMG[s]));T+=f;tot+=DMG[s]
    return tot,T,rows
def show(name,seq):
    r=evaluate(seq,True)
    if len(r)!=3 or not isinstance(r[2],list): print(name,'INVALID',r);return
    tot,T,rows=r
    print(f"{name}: n={len(seq)} best_frames={T} counted={T*M:.1f} time_s={T*M/60:.3f} dmg={tot:.2f} dps={tot/(T*M/60):.0f}  (3%: {tot/(T*1.03/60):.0f}, 5%: {tot/(T*1.05/60):.0f})")
    print('  '+' '.join(f"{s}{f}" for s,_,f,_ in rows))
def search(opener,window_s,beam=40000,min_s=None):
    # min_s set: return the best DPS among combos lasting at least min_s
    # (up to window_s) instead of the most damage inside window_s.
    # state: (seq) expand with beam; score = dmg + optimistic*(remaining)
    W=window_s*60/M
    skills=[s for s in DMG if s!='BH1']
    # initial state: all but last opener skill are committed with times
    def init(seq):
        T=0;last={};tot=0
        for i,s in enumerate(seq[:-1]):
            last[CDKEY.get(s,s)]=T;T+=t(s,seq[i+1]);tot+=DMG[s]
        s=seq[-1];last[CDKEY.get(s,s)]=T;tot+=DMG[s]
        return (tuple(seq),T,tot,last)  # T = start of last skill
    states=[init(opener)];best=(0,None)
    while states:
        new=[]
        for seq,T,tot,last in states:
            a=seq[-1]
            te=t(a,None)
            if te is not None and T+te<=W:
                if min_s is None:
                    if tot>best[0]: best=(tot,seq,T+te)
                elif (T+te)*M/60>=min_s and tot/(T+te)>best[0]: best=(tot/(T+te),seq,T+te)
            for b in skills:
                if not ok(a,b): continue
                T2=T+t(a,b);k=CDKEY.get(b,b)
                if k in last and (T2-last[k])*M/60<CD[b]: continue
                if T2>=W: continue
                l2=dict(last);l2[k]=T2
                new.append((seq+(b,),T2,tot+DMG[b],l2))
        new.sort(key=lambda x:-(x[2]+(W-x[1])*1500))
        # dedupe by (last skill, frozenset of used, T)
        seen=set();states=[]
        for x in new:
            key=(x[0][-1],x[1],tuple(sorted(x[3].items())))
            if key in seen: continue
            seen.add(key);states.append(x)
            if len(states)>=beam: break
    return best

if __name__=='__main__':
    ap=argparse.ArgumentParser()
    ap.add_argument('--weak',action='store_true');ap.add_argument('--margin',type=float,default=1.04)
    ap.add_argument('--seq');ap.add_argument('--beam',type=int,default=60000)
    ap.add_argument('--min',type=float,help='best DPS of a combo lasting at least this many seconds')
    ap.add_argument('--max',type=float,default=12,help='longest combo tried with --min (s)')
    a=ap.parse_args()
    M=a.margin
    if a.weak: PAIRS|=pairset(WEAK)
    if a.seq:
        show('sequence',a.seq.split())
    elif a.min:
        ops=[('OP1',['BH1','M']),('OP2',['SS','FB','RR']),('OP3',['FB','SS','M','EM'])]
        ops+=[(f'start {x}',[x]) for x in DMG if x!='BH1']
        res=[]
        for name,op in ops:
            r=search(op,a.max,beam=a.beam,min_s=a.min)
            if r[1]: res.append((r[0],name,r[1]))
        for _,name,seq in sorted(res,reverse=True):
            show(f'best over {a.min} s, {name}',list(seq))
    else:
        show('C1',"BH1 M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR M EM".split())
        PAIRS.add(('FC','M'))  # C1b uses this one weak pair
        show('C1b',"BH1 M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR FC M EM".split())
        if not a.weak: PAIRS.discard(('FC','M'))
        show('C2',"SS FB RR SF FC BH BM GC M ST CT DC MD SM FB SS HA EM BS SF".split())
        show('C3',"FB SS M EM BS FC BH BM GC SF M ST CT DC MD SM FB SS HA EM".split())
        for name,op in [('OP1',['BH1','M']),('OP2',['SS','FB','RR']),('OP3',['FB','SS','M','EM'])]:
            for w in (9,10,10.5):
                tot,seq,T=search(op,w,beam=a.beam)
                show(f'search {name}, window {w} s',list(seq))
