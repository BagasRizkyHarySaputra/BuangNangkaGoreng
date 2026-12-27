# CryptoLab ARA 8.0 — Lab 49
# Data latihan lokal / milik sendiri.
import hmac
key=b"toy-key-for-ara-practice"
data=b"ARA"

tag=hmac.digest(key,data,"sha256")
valid=hmac.compare_digest(tag,hmac.digest(key,data,"sha256"))
changed=hmac.compare_digest(tag,hmac.digest(key,b"ARA!", "sha256"))
print("original valid =",valid)
print("changed valid =",changed)
assert valid and not changed
