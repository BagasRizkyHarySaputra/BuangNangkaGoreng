# CryptoLab ARA 8.0 — Lab 39
# Data latihan lokal / milik sendiri.
import base64
encoded="IFJEC==="

raw=base64.b32decode(encoded)
print(raw.decode())
print(base64.b32encode(raw).decode())
assert raw==b"ARA"
