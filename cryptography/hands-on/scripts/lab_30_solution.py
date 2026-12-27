# CryptoLab ARA 8.0 — Lab 30
# Data latihan lokal / milik sendiri.
from math import gcd
p,q1,q2=7,11,13
n1=p*q1
n2=p*q2

print("moduli =",n1,n2)
print("factor shared?",n1%p==0 and n2%p==0)
print("gcd matches known factor?",gcd(n1,n2)==p)
assert gcd(n1,n2)==p
