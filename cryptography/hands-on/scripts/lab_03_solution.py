# CryptoLab ARA 8.0 — Lab 03
# Data latihan lokal / milik sendiri.
from math import gcd
a, b = 252, 105

g = gcd(a,b)
print("gcd =", g)
assert a%g == b%g == 0
assert g == 21
