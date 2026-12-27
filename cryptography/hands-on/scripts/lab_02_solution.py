# CryptoLab ARA 8.0 — Lab 02
# Data latihan lokal / milik sendiri.
a, e, n = 7, 13, 11

c = pow(a, e, n)
print(c)
assert c == (a**e) % n
