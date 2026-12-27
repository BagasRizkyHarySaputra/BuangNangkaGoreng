# CryptoLab ARA 8.0 — Lab 17
# Data latihan lokal / milik sendiri.
n,e,d,m=55,3,27,7

sig=pow(m,d,n)
verified=pow(sig,e,n)
print("signature =",sig)
print("verified =",verified)
assert verified==m
