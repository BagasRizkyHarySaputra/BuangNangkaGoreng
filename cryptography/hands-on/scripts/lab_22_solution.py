# CryptoLab ARA 8.0 — Lab 22
# Data latihan lokal / milik sendiri.
raw=b"\x00ARA"
length=len(raw)

m=int.from_bytes(raw,"big")
minimal=m.to_bytes((m.bit_length()+7)//8,"big")
restored=m.to_bytes(length,"big")
print("minimal =",minimal.hex())
print("restored =",restored.hex())
assert minimal!=raw and restored==raw
