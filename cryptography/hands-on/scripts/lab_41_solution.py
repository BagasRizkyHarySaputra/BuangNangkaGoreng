# CryptoLab ARA 8.0 — Lab 41
# Data latihan lokal / milik sendiri.
plain,key="ARA","ABC"
def apply(text,sign):
    return "".join(chr(65+(ord(c)-65+sign*(ord(key[i%len(key)])-65))%26) for i,c in enumerate(text))
cipher=apply(plain,1)

print("cipher =",cipher)
restored=apply(cipher,-1)
print("decoded =",restored)
assert restored==plain
