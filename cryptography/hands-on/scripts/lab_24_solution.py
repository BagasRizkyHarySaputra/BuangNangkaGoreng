# CryptoLab ARA 8.0 — Lab 24
# Data latihan lokal / milik sendiri.
n,e,m=3233,17,65

c1=pow(m,e,n)
c2=pow(m,e,n)
print("ciphertexts identical =",c1==c2)
assert c1==c2
