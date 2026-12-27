# CryptoLab ARA 8.0 — Lab 08
# Data latihan lokal / milik sendiri.
from math import lcm
p, q = 11, 17

phi = (p-1)*(q-1)
lam = lcm(p-1,q-1)
print("phi =",phi,"lambda =",lam)
assert lam == 80 and phi % lam == 0
