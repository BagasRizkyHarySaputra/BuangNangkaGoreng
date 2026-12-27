# CryptoLab ARA 8.0 — Lab 15
# Data latihan lokal / milik sendiri.
n=55
messages=[-1,0,54,55,56]

for m in messages:
    print(m, 0<=m<n)
assert [m for m in messages if 0<=m<n]==[0,54]
