# CryptoLab ARA 8.0 — Lab 01
# Data latihan lokal / milik sendiri.
a, n = 123, 17

q, r = divmod(a, n)
print("quotient =", q)
print("remainder =", r)
assert a == q*n+r and 0 <= r < n
