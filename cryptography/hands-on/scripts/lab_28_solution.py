# CryptoLab ARA 8.0 — Lab 28
# Data latihan lokal / milik sendiri.
p,q=17,23
n=p*q

phi=(p-1)*(q-1)
expanded=n-p-q+1
print("phi =",phi,"expanded =",expanded)
assert phi==expanded
