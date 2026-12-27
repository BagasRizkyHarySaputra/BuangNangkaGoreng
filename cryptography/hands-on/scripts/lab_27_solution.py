# CryptoLab ARA 8.0 — Lab 27
# Data latihan lokal / milik sendiri.
p,q,d,c=5,11,27,13
n=p*q

m=pow(c,d,n)
rP=pow(c,d,p)
rQ=pow(c,d,q)
print("residues =",rP,rQ)
print("m mod p, m mod q =",m%p,m%q)
assert (rP,rQ)==(m%p,m%q)
