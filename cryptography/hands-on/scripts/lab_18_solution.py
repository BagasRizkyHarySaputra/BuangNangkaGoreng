# CryptoLab ARA 8.0 — Lab 18
# Data latihan lokal / milik sendiri.
n,e,d,m=55,3,27,7
sig=pow(m,d,n)
changed_m=8

verified=pow(sig,e,n)
print("original valid =",verified==m)
print("changed valid =",verified==changed_m)
assert verified==m and verified!=changed_m
