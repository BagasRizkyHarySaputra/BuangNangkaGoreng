# CryptoLab ARA 8.0 — Lab 31
# Data latihan lokal / milik sendiri.
p,q=11,13
n=p*q
a=(p+q)//2
b=(q-p)//2

print("a,b =",a,b)
print("a^2-b^2 =",a*a-b*b)
assert (a-b,a+b)==(p,q)
assert a*a-b*b==n
