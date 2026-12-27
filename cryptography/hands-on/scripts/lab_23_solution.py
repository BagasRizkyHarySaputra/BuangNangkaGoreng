# CryptoLab ARA 8.0 — Lab 23
# Data latihan lokal / milik sendiri.
p,q,e=61,53,17
raw=b"A"
m=int.from_bytes(raw,"big")

n=p*q
phi=(p-1)*(q-1)
d=pow(e,-1,phi)
assert m<n
c=pow(m,e,n)
raw2=pow(c,d,n).to_bytes(len(raw),"big")
print("n =",n,"d =",d,"c =",c)
print("restored =",raw2.decode())
assert raw2==raw
