# CryptoLab ARA 8.0 — Lab 33
# Data latihan lokal / milik sendiri.
from fractions import Fraction
x=Fraction(43,19)

# 43/19 = [2;3,1,4]; evaluasi dari belakang.
cf=Fraction(2)+1/(Fraction(3)+1/(Fraction(1)+1/Fraction(4)))
print("continued fraction =",cf)
print("matches =",cf==x)
assert cf==x
