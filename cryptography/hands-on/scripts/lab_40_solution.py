# CryptoLab ARA 8.0 — Lab 40
# Data latihan lokal / milik sendiri.
plain="ARA"
shift=3
cipher="".join(chr(65+(ord(c)-65+shift)%26) for c in plain)
print("cipher =",cipher)

result="".join(chr(65+(ord(c)-65-shift)%26) for c in cipher)
print("decoded =",result)
assert result==plain
