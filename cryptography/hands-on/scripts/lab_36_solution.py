# CryptoLab ARA 8.0 — Lab 36
# Data latihan lokal / milik sendiri.
from cryptography.hazmat.primitives.asymmetric import rsa,padding
from cryptography.hazmat.primitives import hashes
from cryptography.exceptions import InvalidSignature
key=rsa.generate_private_key(public_exponent=65537,key_size=2048)
message=b"ARA practice"
pss=padding.PSS(mgf=padding.MGF1(hashes.SHA256()),salt_length=padding.PSS.MAX_LENGTH)

sig=key.sign(message,pss,hashes.SHA256())
key.public_key().verify(sig,message,pss,hashes.SHA256())
print("original signature valid")
try:
    key.public_key().verify(sig,b"changed",pss,hashes.SHA256())
except InvalidSignature:
    print("changed message rejected")
else:
    raise AssertionError("modified message accepted")
