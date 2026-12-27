# CryptoLab ARA 8.0 — Lab 50
# Data latihan lokal / milik sendiri.
import hashlib
password=b"only-local-demo"
salt1=b"salt-demo-1"
salt2=b"salt-demo-2"

a=hashlib.scrypt(password,salt=salt1,n=2**14,r=8,p=1,dklen=32)
b=hashlib.scrypt(password,salt=salt2,n=2**14,r=8,p=1,dklen=32)
print("different derived keys =",a!=b)
print("length =",len(a))
assert a!=b and len(a)==32
