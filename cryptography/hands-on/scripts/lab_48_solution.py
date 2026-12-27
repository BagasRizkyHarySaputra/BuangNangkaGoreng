# CryptoLab ARA 8.0 — Lab 48
# Data latihan lokal / milik sendiri.
import hashlib
data=b"local exercise"

for alg,size in [(hashlib.sha256,32),(hashlib.sha512,64)]:
    d=alg(data).digest()
    print(alg().name,len(d),len(d.hex()))
    assert len(d)==size
