# CryptoLab ARA 8.0 — Lab 35
# Data latihan lokal / milik sendiri.
from cryptography.hazmat.primitives.asymmetric import rsa,padding
from cryptography.hazmat.primitives import hashes
key=rsa.generate_private_key(public_exponent=65537,key_size=2048)
public=key.public_key()
message=b"ARA practice"
oaep=padding.OAEP(mgf=padding.MGF1(hashes.SHA256()),algorithm=hashes.SHA256(),label=None)

# TODO: Buat key sendiri dan buktikan pesan sama bisa terenkripsi menjadi ciphertext berbeda dengan OAEP.
