# CryptoLab ARA 8.0 — Lab 05
# Data latihan lokal / milik sendiri.
a, e, n = 3, 13, 17

r1 = a % n
r4 = (a**4) % n
r8 = (a**8) % n
r = (r1*r4*r8) % n
print("3^1,3^4,3^8 mod 17:", r1,r4,r8)
print("result =", r)
assert r == pow(a,e,n)
