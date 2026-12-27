# CryptoLab ARA 8.0 — Lab 19
# Data latihan lokal / milik sendiri.
message=b"ARA"

m=int.from_bytes(message,"big")
print("hex =",message.hex())
print("integer =",m)
assert m==0x415241
