# CryptoLab ARA 8.0 — Lab 21
# Data latihan lokal / milik sendiri.
raw=b"\x01\x02"

big=int.from_bytes(raw,"big")
little=int.from_bytes(raw,"little")
print(big,little)
assert (big,little)==(258,513)
