# CryptoLab ARA 8.0 — Lab 04
# Data latihan lokal / milik sendiri.
from math import gcd
e, phi = 7, 60

assert gcd(e, phi) == 1
d = pow(e, -1, phi)
print("inverse =", d)
print("check =", e*d%phi)
assert e*d%phi == 1
