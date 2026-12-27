# CryptoLab ARA 8.0 — Lab 20
# Data latihan lokal / milik sendiri.
m=0x415241
length=3

raw=m.to_bytes(length,"big")
print(raw.hex())
print(raw.decode("utf-8"))
assert raw==b"ARA"
