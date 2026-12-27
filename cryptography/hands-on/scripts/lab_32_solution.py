# CryptoLab ARA 8.0 — Lab 32
# Data latihan lokal / milik sendiri.
m,e,n=2,3,55

raised=m**e
c=pow(m,e,n)
print("raised =",raised,"ciphertext =",c)
print("mod changes result?",raised!=c)
assert raised==c
