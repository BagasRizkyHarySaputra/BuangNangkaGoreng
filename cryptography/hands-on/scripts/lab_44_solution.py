# CryptoLab ARA 8.0 — Lab 44
# Data latihan lokal / milik sendiri.
data=b"A"*29
block=16

k=block-len(data)%block
padded=data+bytes([k])*k
print("padding =",k,"suffix =",padded[-k:].hex())
print("length =",len(padded))
assert len(padded)==32 and padded[-3:]==b"\x03"*3
