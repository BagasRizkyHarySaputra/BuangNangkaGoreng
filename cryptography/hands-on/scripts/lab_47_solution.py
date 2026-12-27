# CryptoLab ARA 8.0 — Lab 47
# Data latihan lokal / milik sendiri.
import hashlib
data=b"ARA"

digest=hashlib.sha256(data).hexdigest()
print(digest)
print("hex length =",len(digest))
assert len(digest)==64
