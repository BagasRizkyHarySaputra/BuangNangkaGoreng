# CryptoLab ARA 8.0 — Lab 10
# Data latihan lokal / milik sendiri.
p, q, e = 5, 11, 3
n=p*q
phi=(p-1)*(q-1)

d=pow(e,-1,phi)
print("d =",d)
print("e*d mod phi =",e*d%phi)
assert d == 27 and e*d%phi == 1
