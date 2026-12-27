# CryptoLab ARA 8.0 — Lab 29
# Data latihan lokal / milik sendiri.
# Model kecil berdasarkan notasi workshop, bukan soal workshop asli.
p,q,d=5,11,27
n=p*q

dp=d*p
p2q=p*p*q
crt_dp=d%(p-1)
print("dp =",dp,"p2q =",p2q,"CRT dP =",crt_dp)
print("identity p2q == p*n:",p2q==p*n)
assert dp==135 and p2q==275 and crt_dp==3
