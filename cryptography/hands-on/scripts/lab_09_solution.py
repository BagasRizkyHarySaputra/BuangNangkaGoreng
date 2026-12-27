# CryptoLab ARA 8.0 — Lab 09
# Data latihan lokal / milik sendiri.
from math import gcd
p,q=11,17
phi=(p-1)*(q-1)
candidates=[3,5,7,10,17]

valid=[e for e in candidates if 1<e<phi and gcd(e,phi)==1]
print("valid =",valid)
assert valid == [3,7,17]
