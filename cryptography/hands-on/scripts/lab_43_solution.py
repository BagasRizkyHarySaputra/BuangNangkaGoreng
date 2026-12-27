# CryptoLab ARA 8.0 — Lab 43
# Data latihan lokal / milik sendiri.
candidates=[8,16,20,24,32]
block_size=16

valid=[x for x in candidates if x in (16,24,32)]
print("valid bytes =",valid)
print("block bits =",block_size*8)
assert valid==[16,24,32]
