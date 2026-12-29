# Compares the results of check-8086.mjs with the Unicorn processor. Flags that Intel leaves undefined are not compared.
import json,collections
from unicorn import *
from unicorn.x86_const import *
R=[UC_X86_REG_AX,UC_X86_REG_CX,UC_X86_REG_DX,UC_X86_REG_BX,UC_X86_REG_SP,UC_X86_REG_BP,UC_X86_REG_SI,UC_X86_REG_DI];S=[UC_X86_REG_ES,UC_X86_REG_CS,UC_X86_REG_SS,UC_X86_REG_DS]
M=open('mem.bin','rb').read();W=[];I=[]
def mk():
    u=Uc(UC_ARCH_X86,UC_MODE_16);u.mem_map(0,1<<21);u.mem_write(0,M)
    u.hook_add(UC_HOOK_MEM_WRITE,lambda u,t,a,n,v,d:W.extend(a+i for i in range(n)))
    u.hook_add(UC_HOOK_INTR,lambda u,n,d:(I.append(n),u.emu_stop()));return u
u=mk()
CF,PF,AF,ZF,SF,DF,OF=1,4,16,64,128,1024,2048;ALLF=CF|PF|AF|ZF|SF|DF|OF
bad=collections.Counter();ex={};n=fail=0;ferr=collections.Counter()
for line in open('c.txt'):
    j=json.loads(line);dz=j[5]==0;b,r,s,ip,f=j[:5]
    if not dz:r2,s2,ip2,f2,w=j[5:]
    at=(s[1]<<4)+ip;u.mem_write(at,bytes(b))
    for q,v in zip(R,r):u.reg_write(q,v)
    for q,v in zip(S,s):u.reg_write(q,v)
    u.reg_write(UC_X86_REG_EFLAGS,f);W.clear();I.clear();i=0
    while b[i] in(0x26,0x2e,0x36,0x3e,0xf2,0xf3):i+=1
    op=b[i];m=b[i+1];g=m>>3&7;cnt=(r[1]&255) if op&2 else 1
    try:
        k=0
        rep=any(x in(0xf2,0xf3) for x in b[:i])
        u.reg_write(UC_X86_REG_IP,ip);u.emu_start(at,at+i+1 if rep else (0 if op in(0xf6,0xf7,0xd4) else 0xffffffff),count=0 if rep else 1)
        took=I==[0] or op in(0xf6,0xf7) and u.reg_read(S[1])==0 and u.reg_read(R[4])==(r[4]-6&0xffff)
        if took:
            [u.mem_write(a,M[a:a+1]) for a in W]
        if took and not dz: bad[(hex(op),g,'only the other: divide error')]+=1;ex[(hex(op),g,'only the other: divide error')]=(b,r,r2);u=mk();continue
        if took:u.mem_write(at,M[at:at+len(b)]);agree=globals().get('agree',0)+1;u=mk();continue
        if False:agree=globals().get('agree',0)+1;u.mem_write(at,M[at:at+len(b)]);continue
    except UcError as e:
        if dz and op in(0xf6,0xf7,0xd4) and 'EXCEPTION' in str(e): agree=globals().get('agree',0)+1;u.mem_write(at,M[at:at+len(b)]);continue
        ferr[(hex(op),str(e))]+=1;fail+=1;u.mem_write(at,M[at:at+len(b)]);[u.mem_write(a,M[a:a+1]) for a in W];continue
    if dz: bad[(hex(op),g,'we divide error only')]+=1;ex[(hex(op),g,'we divide error only')]=(b,r);u.mem_write(at,M[at:at+len(b)]);[u.mem_write(a,M[a:a+1]) for a in W];continue
    mask=ALLF
    if op&0xfc==0xd0:
        if cnt!=1: mask&=~OF
        if cnt==0: mask=ALLF
        elif g>3: mask&=~AF
    if op in(0xf6,0xf7) and g in(4,5): mask&=~(PF|AF|ZF|SF)
    if op in(0xf6,0xf7) and g in(6,7): mask&=DF
    if op in(8,9,10,11,12,13,0x20,0x21,0x22,0x23,0x24,0x25,0x30,0x31,0x32,0x33,0x34,0x35,0x84,0x85,0xa8,0xa9) or op in(0x80,0x81,0x82,0x83) and g in(1,4,6) or op in(0xf6,0xf7) and g==0: mask&=~AF
    if op in(0x27,0x2f): mask&=~OF
    if op in(0x37,0x3f): mask&=CF|AF|DF
    if op in(0xd4,0xd5): mask&=~(CF|AF|OF)
    n+=1
    a=[u.reg_read(q) for q in R];c=[u.reg_read(q) for q in S];pip=u.reg_read(UC_X86_REG_IP);fl=u.reg_read(UC_X86_REG_EFLAGS);why=[]
    if a!=r2:why.append('reg')
    if c!=s2:why.append('seg')
    if pip!=ip2 and not(rep and a[1]==0 and pip==ip):why.append('ip')
    if (fl^f2)&mask:why.append('fl%x'%((fl^f2)&mask))
    mm=dict(map(tuple,w))
    if set(W)!=set(mm):why.append('waddr')
    elif any(u.mem_read(x,1)[0]!=v for x,v in mm.items()):
        if not(op==0x9c or op==0xcf):why.append('wval')
    if why:
        key=(hex(op),g if op in(0x80,0x81,0x82,0x83,0xd0,0xd1,0xd2,0xd3,0xf6,0xf7,0xfe,0xff) else '',','.join(why));bad[key]+=1;ex.setdefault(key,(b,r,s,ip,hex(f),r2,a,s2,c,ip2,pip,hex(f2),hex(fl)))
    u.mem_write(at,M[at:at+len(b)])
    for x in set(W)|set(mm):u.mem_write(x,M[x:x+1])
print(agree,'divide errors in both');print(n,'compared',fail,'not run by unicorn',sum(bad.values()),'differ');print(ferr.most_common(6))
for k,v in bad.most_common(8):print(k,v,ex.get(k))
