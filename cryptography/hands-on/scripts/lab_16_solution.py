# CryptoLab ARA 8.0 — Lab 16
# Data latihan lokal / milik sendiri.
e,phi=3,40
candidates=[13,27]

for candidate in candidates:
    valid=(e*candidate)%phi==1
    print(candidate,valid)
assert (e*27)%phi==1 and (e*13)%phi!=1
