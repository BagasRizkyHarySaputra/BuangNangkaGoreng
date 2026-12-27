# CryptoLab ARA 8.0 — Lab 38
# Data latihan lokal / milik sendiri.
value="414243"

raw=bytes.fromhex(value)
binary=" ".join(f"{b:08b}" for b in raw)
print(raw.decode())
print(binary)
assert raw.hex()==value
