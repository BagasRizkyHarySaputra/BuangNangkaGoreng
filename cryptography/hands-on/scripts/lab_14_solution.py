# CryptoLab ARA 8.0 — Lab 14
# Data latihan lokal / milik sendiri.
from math import gcd
p,q,e,m=7,11,7,2

n=p*q
phi=(p-1)*(q-1)
assert gcd(e,phi)==1
d=pow(e,-1,phi)
c=pow(m,e,n)
m2=pow(c,d,n)
print(n,phi,d,c,m2)
assert m2==m
