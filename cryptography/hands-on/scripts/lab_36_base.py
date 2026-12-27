# CryptoLab ARA 8.0 — Lab 36
# Data latihan lokal / milik sendiri.
from cryptography.hazmat.primitives.asymmetric import rsa,padding
from cryptography.hazmat.primitives import hashes
from cryptography.exceptions import InvalidSignature
key=rsa.generate_private_key(public_exponent=65537,key_size=2048)
message=b"ARA practice"
pss=padding.PSS(mgf=padding.MGF1(hashes.SHA256()),salt_length=padding.PSS.MAX_LENGTH)

# TODO: Tandatangani pesan buatan sendiri dan verifikasi menggunakan public key.
