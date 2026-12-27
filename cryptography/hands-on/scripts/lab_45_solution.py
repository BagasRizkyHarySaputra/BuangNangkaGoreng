# CryptoLab ARA 8.0 — Lab 45
# Data latihan lokal / milik sendiri.
data=b"A"*16
block=16

k=block-len(data)%block
padded=data+bytes([k])*k
print("padding =",k,"total =",len(padded))
assert k==16 and len(padded)==32
