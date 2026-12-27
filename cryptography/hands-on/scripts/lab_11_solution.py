# CryptoLab ARA 8.0 — Lab 11
# Data latihan lokal / milik sendiri.
from math import lcm
p,q,e=5,11,3
n=p*q
phi=(p-1)*(q-1)
lam=lcm(p-1,q-1)
m=7

d_phi=pow(e,-1,phi)
d_lam=pow(e,-1,lam)
c=pow(m,e,n)
print("d_phi =",d_phi,"d_lambda =",d_lam)
print("decrypted =",pow(c,d_phi,n),pow(c,d_lam,n))
assert pow(c,d_phi,n)==pow(c,d_lam,n)==m
