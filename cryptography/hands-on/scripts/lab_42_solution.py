# CryptoLab ARA 8.0 — Lab 42
# Data latihan lokal / milik sendiri.
plain=b"ARA"
mask=bytes([0x21,0x31,0x41])

cipher=bytes(a^b for a,b in zip(plain,mask))
restored=bytes(a^b for a,b in zip(cipher,mask))
print("cipher hex =",cipher.hex())
print("decoded =",restored.decode())
assert restored==plain
