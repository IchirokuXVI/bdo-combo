"""Succession Ninja combo search (research code, proof of concept).

Times combos and searches for the best single pass after a chosen opener,
using the skill times and link rules of specs/ninja-succession-timings.md
under decision 0003. Damage per use: docs/research/ninja-succession/skills.md
Table 2. All frame counts are best frames at 60 fps; counted time = best x M.

Combos, strings and openers are read from
docs/research/ninja-succession/combos.json (scripts/research/research_data.py);
openers are the strings whose id starts with OP.

Usage:
  python ninja_combo_search.py            # combo C1 from the file + a search per opener
  python ninja_combo_search.py --weak     # also allow pairs seen only once in footage
  python ninja_combo_search.py --margin 1.05
  python ninja_combo_search.py --seq "BH1 M FB SS HA EM ..."   # time one sequence
  python ninja_combo_search.py --min 9 --max 12   # highest DPS of a combo lasting 9 to 12 s
  python ninja_combo_search.py --min 9 --max 12 --buffs 1.5   # same, every buff up within 1.5 s
  python ninja_combo_search.py --table C1       # a combo's step table, markdown (strings spec)
  python ninja_combo_search.py --table C1 --frames DC=45   # same, one skill's time replaced
  python ninja_combo_search.py --strings        # the Openers and Strings tables, markdown
  python ninja_combo_search.py --min 9 --max 12 --have AS,AP   # buffs already on at the start (10 s left)
  python ninja_combo_search.py --table C1 --have DP=4          # the DP debuff on, 4 s left

Buff damage bonus (user, 2026-12-16; specs/dps-method.md): while an effect is
up, every skill that starts gets more damage: attack speed +15% (Shadow Slash,
Ghost Claw), DP debuff (Beheading, Decapitation, Red Rain), melee AP +20
(Fatal Blow, Moon Dive), each by its value in BONUS below, added together.
The values are the user's estimates, to be replaced by in-game measurements;
BONUS is the only place they are written (build_combo_builder.py copies them
into the combo builder). --nobonus leaves the bonus out (every value 0). An effect
lasts 10 s from the start of the skill that applies it and helps the skills
after that one. Times do not change. --have AS,AP,DP sets effects already up
at the start of the combo (CODE=s: s seconds left, default 10).

Skill codes: BH1 Beheading first hit, BH Beheading (full), M Malice, EM Evasive
Malice, HA Heart Aiming, BM Black Moonlight, BS Blade Spin, CT Cut Throat,
FB Fatal Blow, SF Shuriken Flight, MD Moon Dive, DC Decapitation, FC Fox Claw,
GC Ghost Claw, RR Red Rain, SM Smokescreen, ST Shadow Stomp, SS Shadow Slash,
DF Dark Frenzy (full, with the explosion; times thin, S13 only).

Since 2026-12-16 a skill played in full (at a wait, or the last skill of a
combo) takes its measured whole-skill time (WHOLE), not its cancel time.
--margin 1.016 gives the times at about +40% listed attack speed (see
specs/ninja-succession-timings.md, "Whole-skill times").
"""
import argparse
import research_data as D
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
# Whole-skill times: the skill played to its end, nothing cutting it short, at
# level 5 + Shadow Slash (+35% listed attack speed, the baseline of dps-method.md).
# Second-fastest try (decision 0003); docs/research/ninja-succession/
# practice-ninja-step-2026-12-16.md (S24) and practice-attack-speed-2026-12-16.md (S23).
# DF is the Dark Frenzy part of Red Rain into Dark Frenzy (209.8 - 69). BM is
# interpolated between no buff (60.4) and +45% (55.4). Used where the skill plays
# in full: at a wait (decision 0003, point 6) and at the end of a combo. A skill
# not listed plays in full in its GEN time, as before.
WHOLE={'RR':79.6,'DF':140.8,'FC':53.6,'BH':78.8,'BS':35.2,'BM':57.4,'DC':69.7,'MD':56.9}
def full(a):
    """Frames of a skill played in full (None: no usable time)."""
    return WHOLE.get(a,GEN[a])
# entry rules: allowed predecessors (None = any)
ENTRY={'HA':{'SS'},'BH':{'FC','SM'},'BM':{'FC','BH','SS','SM'},'ST':{'M','EM','SF','CT','SM','FB'},
'FC':{'BS','BM','BH','RR','SS','ST','SM','SF','FB','DF'},'BH1':set()}

# Pairs (first-second) timed at 60 fps in S06, S12, S13 or S14.
STRONG="""BH1-M M-FB FB-SS SS-HA HA-EM EM-BS BS-FC FC-BM BM-GC GC-SF SF-M M-ST ST-CT CT-DC DC-MD MD-SM SM-FB FB-RR RR-M M-EM
FB-EM RR-FC FC-FB FB-M SS-FB RR-EM FC-BH BH-BM EM-ST BM-BS BS-SF SF-RR SS-M M-RR RR-SF CT-SM SF-FC
EM-SS ST-RR CT-BS BM-SF BH-GC BH-M GC-M
RR-DF DF-FC DF-CT"""
# Pairs seen in footage but not timed cleanly (S15 freestyle take, S06 fight at 30 samples/s, S16).
WEAK="""BM-FC FB-CT CT-ST ST-BS BS-SS SS-SM SM-M M-SF FB-FC FC-M M-BS SM-SS SS-RR RR-FB
BM-BH BH-BS CT-SS SS-ST ST-SF HA-M CT-M CT-SF CT-GC SS-BM GC-RR BS-CT"""
# Usual input of each skill, as the strings spec prints it (skills.md Table 1, BDO Codex
# tooltips, 2026-12-14). Skill data, like DMG and CD above.
INPUT={'BH1':'Shift + E','BH':'Shift + E','M':'Q','EM':'A/D + Q','HA':'LMB + RMB','BM':'Shift + C','BS':'quick slot',
'CT':'F','FB':'W + LMB + RMB','SF':'S + Q, then LMB or RMB','MD':'Shift + X','DC':'Shift + Z','FC':'Shift + RMB',
'GC':'quick slot','RR':'S + RMB','SM':'Space','ST':'S + E','SS':'A/D + LMB','DF':'S + C'}
def pairset(s): return {tuple(p.split('-')) for p in s.split()}
# Smokescreen may continue into any skill (user, 2026-12-15).
PAIRS=pairset(STRONG)|{('SM',x) for x in DMG}
BUFF_S=10  # every effect lasts 10 s
def nobonus():
    """Leave the buff damage bonus out: every value 0. The buffs are still checked."""
    for e in BONUS: BONUS[e]=0
def mult(T,ap):
    """Damage factor of a skill starting at T (best frames): ap = {effect: start of its last application}."""
    return 1+sum(BONUS[e] for e,t0 in ap.items() if (T-t0)*M/60<BUFF_S-1e-9)
def applies(s,T,ap):
    """ap after skill s starts at T."""
    for e,src in BUFFS.items():
        if s in src: ap[e]=T
    return ap
def ap0():
    """Effects already up at the start (--have), as a start time before 0."""
    return {BUFF_KEY[k]:(left-BUFF_S)*60/M for k,left in START.items() if left>0}
def t(a,b):
    if b is None: return WHOLE.get(a,END.get(a,GEN[a]))
    if (a,b) in OVR: return OVR[(a,b)]
    return GEN[a]
def ok(a,b):
    if (a,b) not in PAIRS: return False
    if b in ENTRY and a not in ENTRY[b]: return False
    return t(a,b) is not None
def evaluate(seq,verbose=False):
    T=0;last={};tot=0;rows=[];ap=ap0()
    for i,s in enumerate(seq):
        k=CDKEY.get(s,s)
        if k in last and (T-last[k])*M/60 < CD[s]-1e-9: return None if not verbose else ('CD',s,i,(T-last[k])*M/60)
        last[k]=T
        nxt=seq[i+1] if i+1<len(seq) else None
        if nxt is not None and not ok(s,nxt): return None if not verbose else ('LINK',s,nxt)
        f=t(s,nxt)
        if f is None: return None if not verbose else ('END',s)
        d=DMG[s]*mult(T,ap);applies(s,T,ap)
        rows.append((s,T,f,d));T+=f;tot+=d
    return tot,T,rows
def show(name,seq):
    r=evaluate(seq,True)
    if len(r)!=3 or not isinstance(r[2],list): print(name,'INVALID',r);return
    tot,T,rows=r
    print(f"{name}: n={len(seq)} best_frames={T} counted={T*M:.1f} time_s={T*M/60:.3f} dmg={tot:.2f} dps={tot/(T*M/60):.0f}  (3%: {tot/(T*1.03/60):.0f}, 5%: {tot/(T*1.05/60):.0f})")
    print('  '+' '.join(f"{s}{f}" for s,_,f,_ in rows))
def openers():
    return [(c['id'],D.seq(c['id'])) for c in D.combos('string') if c['id'].startswith('OP')]
def name(c,short=False):
    k=D.skills()[c];return k.get('short',k['name']) if short else k['name']
def fmt(x,nd=2): return f'{x:.{nd}f}'
def string_rows(c):
    """Frames of a string's steps: the last one for the string's 'exit' follower."""
    q=D.seq(c['id']);ex=c.get('exit','any')
    fr=[t(a,b) for a,b in zip(q,q[1:])]+[t(q[-1],ex) if ex in DMG else GEN[q[-1]]]
    return q,fr
def strings_tables():
    """Markdown tables of the openers and strings, as in specs/ninja-succession-strings.md."""
    def cds(q):
        seen=[]
        for x in q:
            k=CDKEY.get(x,x)
            if k not in seen: seen.append(k)
        return ', '.join(f'{name(k,True)} {CD[k]}' for k in seen)
    def cols(c):
        q,fr=string_rows(c);T=sum(fr)*M/60
        ap=ap0();dmg=0;Tf=0
        for x,f in zip(q,fr): dmg+=DMG[x]*mult(Tf,ap);applies(x,Tf,ap);Tf+=f
        return q,' + '.join(map(str,fr)),fmt(T,3),fmt(dmg),f'{dmg/T:.0f}'
    out=['| id | skills | inputs | frames (best) | time_s | damage_pct | dps_pct_s | what it is for | seen in |',
         '|---|---|---|---|---|---|---|---|---|']
    for c in D.combos('string'):
        if not c['id'].startswith('OP'): continue
        q,fr,T,dmg,dps=cols(c)
        out.append(f"| {c['id']} | {', '.join(name(x) for x in q)} | {' ; '.join(INPUT[x] for x in q)} | {fr} | {T} | {dmg} | {dps} | {c.get('note','')} | {c['source']} |")
    out+=['','| id | skills | inputs | frames (best) | exit to | time_s | damage_pct | dps_pct_s | cooldowns started (s) |',
          '|---|---|---|---|---|---|---|---|---|']
    for c in D.combos('string'):
        if c['id'].startswith('OP'): continue
        q,fr,T,dmg,dps=cols(c);ex=c.get('exit','any')
        out.append(f"| {c['id']} | {', '.join(name(x) for x in q)} | {' ; '.join(INPUT[x] for x in q)} | {fr} | {name(ex,True) if ex in DMG else ex} | {T} | {dmg} | {dps} | {cds(q)} |")
    return '\n'.join(out)
def step_table(seq,frames=None):
    """Markdown step table of one combo, as the C1 table in the strings spec.
    frames: {code: best frames} replacing that skill's time wherever it is used."""
    r=evaluate(seq)
    if not r: raise SystemExit('combo is not valid under the link rules: '+str(evaluate(seq,True)))
    tot,T,rows=r
    if frames:
        Tn=0;rows2=[]
        for s,_,f,d in rows:
            f=frames.get(s,f);rows2.append((s,Tn,f,d));Tn+=f
        T,rows=Tn,rows2
    out=['| # | skill | input | start_s | best_frames | counted_frames | buff_bonus | damage_pct | skill_dps_pct_s | share |',
         '|---|---|---|---|---|---|---|---|---|---|']
    for i,(s,st,f,d) in enumerate(rows,1):
        out.append(f'| {i} | {name(s)} | {INPUT[s]} | {fmt(st*M/60,3)} | {f} | {fmt(f*M,1)} | +{round((d/DMG[s]-1)*100)}% | {fmt(d)} | {d/(f*M/60):.0f} | {fmt(d/tot*100)}% |')
    out.append(f'| | **Total** | | | {T} | {fmt(T*M,1)} | | {fmt(tot)} | **{tot/(T*M/60):.0f}** | 100.00% |')
    out+=['','| quantity | value |','|---|---|',f'| Time | {fmt(T*M/60,3)} s |',
          f'| Combo DPS at the {round((M-1)*100)}% margin | {tot/(T*M/60):.0f} `%/s` |',
          f'| At 5% and at 3% | {tot/(T*1.05/60):.0f} to {tot/(T*1.03/60):.0f} `%/s` |']
    reuse=[];last={}
    for i,(s,st,f,d) in enumerate(rows,1):
        k=CDKEY.get(s,s)
        if k in last: reuse.append((s,i,(st-last[k])*M/60))
        last[k]=st
    if reuse:
        out+=['','Cooldown checks, every reuse:','','| skill | step | time since last use (s) | cooldown (s) | result |','|---|---|---|---|---|']
        for s,i,g in reuse: out.append(f'| {name(s)} | {i} | {fmt(g,3)} | {CD[s]} | {"ok" if g>=CD[s]-1e-9 else "ON COOLDOWN"} |')
    return '\n'.join(out)
def search(opener,window_s,beam=40000,min_s=None,accept=None):
    # min_s set: return the best DPS among combos lasting at least min_s
    # (up to window_s) instead of the most damage inside window_s.
    # state: (seq) expand with beam; score = dmg + optimistic*(remaining)
    W=window_s*60/M
    skills=[s for s in DMG if s!='BH1']
    # initial state: all but last opener skill are committed with times
    def init(seq):
        T=0;last={};tot=0;ap=ap0()
        for i,s in enumerate(seq[:-1]):
            last[CDKEY.get(s,s)]=T;tot+=DMG[s]*mult(T,ap);applies(s,T,ap);T+=t(s,seq[i+1])
        s=seq[-1];last[CDKEY.get(s,s)]=T;tot+=DMG[s]*mult(T,ap);applies(s,T,ap)
        return (tuple(seq),T,tot,last,ap)  # T = start of last skill
    states=[init(opener)];best=(0,None)
    while states:
        new=[]
        for seq,T,tot,last,ap in states:
            a=seq[-1]
            te=t(a,None)
            if te is not None and T+te<=W and (accept is None or accept(seq)):
                if min_s is None:
                    if tot>best[0]: best=(tot,seq,T+te)
                elif (T+te)*M/60>=min_s and tot/(T+te)>best[0]: best=(tot/(T+te),seq,T+te)
            for b in skills:
                if not ok(a,b): continue
                T2=T+t(a,b);k=CDKEY.get(b,b)
                if k in last and (T2-last[k])*M/60<CD[b]: continue
                if T2>=W: continue
                l2=dict(last);l2[k]=T2
                new.append((seq+(b,),T2,tot+DMG[b]*mult(T2,ap),l2,applies(b,T2,dict(ap))))
        new.sort(key=lambda x:-(x[2]+(W-x[1])*1500))
        # dedupe by (last skill, frozenset of used, T)
        seen=set();states=[]
        for x in new:
            key=(x[0][-1],x[1],tuple(sorted(x[3].items())),tuple(sorted(x[4].items())))
            if key in seen: continue
            seen.add(key);states.append(x)
            if len(states)>=beam: break
    return best

# Buffs a combo must keep up (user, 2026-12-15; skills.md Table 1), as in ninja_loop_search.
BUFFS={'attack speed +15%':{'SS','GC'},'melee AP +20':{'FB','MD'},'DP debuff':{'BH','BH1','DC','RR'}}
# Damage bonus while each is up, and the codes --have takes. Values: the user's
# estimates (2026-12-16), unverified; to be measured in game, then changed here only.
BONUS={'attack speed +15%':0.07,'melee AP +20':0.04,'DP debuff':0.05}
BUFF_KEY={'AS':'attack speed +15%','AP':'melee AP +20','DP':'DP debuff'}
START={}  # code -> seconds left at the start of the combo (--have)
def buffs_ok(seq,first=1.5,cap=9.5):
    """Every buff applied within `first` s of the start and renewed at least every
    `cap` s until the combo ends (counted time, starts of skills)."""
    r=evaluate(list(seq))
    if not r: return False
    _,T,rows=r;end=T*M/60
    pre={BUFF_KEY[k]:left-BUFF_S for k,left in START.items() if left>0}
    for e,src in BUFFS.items():
        ts=([pre[e]] if e in pre else [])+[st*M/60 for s,st,_,_ in rows if s in src]
        if not ts or ts[0]>first: return False
        if max([b-a for a,b in zip(ts,ts[1:])]+[end-ts[-1]])>cap: return False
    return True

if __name__=='__main__':
    ap=argparse.ArgumentParser()
    ap.add_argument('--weak',action='store_true');ap.add_argument('--margin',type=float,default=1.04)
    ap.add_argument('--seq');ap.add_argument('--beam',type=int,default=60000)
    ap.add_argument('--min',type=float,help='best DPS of a combo lasting at least this many seconds')
    ap.add_argument('--max',type=float,default=12,help='longest combo tried with --min (s)')
    ap.add_argument('--table',metavar='ID',help='print the step table of a combo in combos.json')
    ap.add_argument('--frames',action='append',default=[],metavar='CODE=N',help='with --table: best frames of a skill, replacing its time')
    ap.add_argument('--strings',action='store_true',help='print the Openers and Strings tables')
    ap.add_argument('--buffs',type=float,metavar='S',help='with --min: every buff applied within S s and renewed every 9.5 s')
    ap.add_argument('--have',default='',metavar='AS,AP,DP',help='effects already up at the start; CODE=s for s seconds left (default 10)')
    ap.add_argument('--nobonus',action='store_true',help='leave the buff damage bonus out (timings and buff checks unchanged)')
    a=ap.parse_args()
    M=a.margin
    if a.nobonus: nobonus()
    for x in filter(None,a.have.split(',')):
        k,_,v=x.partition('=');START[k.strip().upper()]=float(v or BUFF_S)
    if a.weak: PAIRS|=pairset(WEAK)
    if a.strings:
        print(strings_tables())
    elif a.table:
        print(step_table(D.seq(a.table,waits=False),{k:int(v) for k,v in (x.split('=') for x in a.frames)}))
    elif a.seq:
        show('sequence',a.seq.split())
    elif a.min:
        ops=openers()
        ops+=[(f'start {x}',[x]) for x in DMG if x!='BH1']
        res=[]
        for name,op in ops:
            r=search(op,a.max,beam=a.beam,min_s=a.min,accept=(lambda q:buffs_ok(q,a.buffs)) if a.buffs else None)
            if r[1]: res.append((r[0],name,r[1]))
        for _,name,seq in sorted(res,reverse=True):
            show(f'best over {a.min} s, {name}',list(seq))
    else:
        show('C1',D.seq('C1'))
        for oname,op in openers():
            for w in (9,10,10.5):
                tot,seq,T=search(op,w,beam=a.beam)
                show(f'search {oname}, window {w} s',list(seq))
