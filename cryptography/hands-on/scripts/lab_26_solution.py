# CryptoLab ARA 8.0 — Lab 26
# Data latihan lokal / milik sendiri.
p,q,d=5,11,27

dP=d%(p-1)
dQ=d%(q-1)
print("dP =",dP,"dQ =",dQ)
assert dP==3 and dQ==7
