# CryptoLab ARA 8.0 — Lab 40
# Data latihan lokal / milik sendiri.
plain="ARA"
shift=3
cipher="".join(chr(65+(ord(c)-65+shift)%26) for c in plain)
print("cipher =",cipher)

# TODO: Gunakan shift 3 yang disediakan untuk mengembalikan teks ciphertext toy.
