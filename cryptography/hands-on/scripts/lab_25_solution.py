# CryptoLab ARA 8.0 — Lab 25
# Data latihan lokal / milik sendiri.
p1,q1=5,11
p2,q2=7,13
e=7

n1=p1*q1
n2=p2*q2
print("key 1:",(n1,e))
print("key 2:",(n2,e))
assert n1!=n2
