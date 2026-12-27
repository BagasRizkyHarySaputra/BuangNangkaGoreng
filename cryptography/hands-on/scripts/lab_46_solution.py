# CryptoLab ARA 8.0 — Lab 46
# Data latihan lokal / milik sendiri.
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import secrets
key=AESGCM.generate_key(bit_length=128)
nonce=secrets.token_bytes(12)
data=b"ARA practice"
aad=b"local lab"
aes=AESGCM(key)

ct=aes.encrypt(nonce,data,aad)
restored=aes.decrypt(nonce,ct,aad)
print("ciphertext+tag bytes =",len(ct))
print("roundtrip =",restored==data)
assert restored==data
