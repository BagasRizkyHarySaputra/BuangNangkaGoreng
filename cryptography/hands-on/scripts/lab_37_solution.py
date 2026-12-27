# CryptoLab ARA 8.0 — Lab 37
# Data latihan lokal / milik sendiri.
import base64
encoded="QVJB"

raw=base64.b64decode(encoded,validate=True)
print(raw.decode("utf-8"))
assert base64.b64encode(raw).decode()==encoded
