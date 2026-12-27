const groups = [
  {id:"math",title:"Matematika dasar",desc:"Fondasi yang wajib dipahami sebelum RSA.",icon:"∑"},
  {id:"encoding",title:"Encoding & representasi",desc:"Dari bytes ke hex, Base64, integer dan sebaliknya.",icon:"01"},
  {id:"rsa",title:"RSA",desc:"Key generation, enkripsi, dekripsi dan hubungan aljabar.",icon:"RSA"},
  {id:"analysis",title:"RSA cryptanalysis",desc:"Kenali pola kelemahan dan alasan matematisnya.",icon:"⌕"},
  {id:"classical",title:"Cipher klasik & XOR",desc:"Latihan substitusi, transposisi dan operasi bit.",icon:"⊕"},
  {id:"symmetric",title:"AES & DES",desc:"Block cipher, mode operasi, padding dan keutuhan data.",icon:"▦"},
  {id:"hash",title:"Hash, MAC & random",desc:"Hashing, autentikasi dan sumber keacakan.",icon:"#"},
  {id:"practice",title:"Bank latihan",desc:"Soal lokal, output referensi dan pembahasan.",icon:"✓"}
];
const lesson=(id,group,title,level,summary,concept,formulas=[],tips=[],codes=[],exercise="",answer="") => ({id,group,title,level,summary,concept,formulas,tips,codes,exercise,answer});
const code=(name,body)=>({name,body});
const lessons=[
lesson("modulo","math","Modulo & congruence","Dasar","Memahami sisa bagi dan notasi mod.","Modulo adalah sisa pembagian. Dua bilangan kongruen modulo n jika selisihnya merupakan kelipatan n. Di Python, % memberikan sisa nonnegatif jika modulus positif. Perhatikan bahwa pembagian biasa berbeda dengan modulo.",["a = q·n + r","a mod n = r","a ≡ b (mod n)"],["5 mod 3 = 2 karena 5 = 1×3 + 2.","Jika a mod n = 0 maka n membagi a.","Kurangi nilai besar melalui modulo secara bertahap."],[code("modulo.py",`a, n = 29, 7
q, r = divmod(a, n)
print(q, r)          # 4 1
print(a % n)         # 1
print((-5) % 7)      # 2`)],"Berapa 37 mod 6?","1, karena 37 = 6×6 + 1."),
lesson("power","math","pow() & modular exponentiation","Dasar","Pangkat besar tanpa menyimpan semua digit hasil.","pow(a,b) sama dengan a**b. Dengan argumen ketiga, Python menghitung a pangkat b modulo n secara efisien. Ini menekan ukuran angka intermediate. Enkripsi RSA menggunakan operasi ini.",["pow(a,b,n) = aᵇ mod n","(ab) mod n = ((a mod n)(b mod n)) mod n"],["Jangan gunakan ^ untuk pangkat di Python; ^ adalah XOR.","pow(2,3,5) = 3.","Perpangkatan modular bukan sekadar perkalian e dengan pesan."],[code("power.py",`print(pow(2, 3))      # 8
print(pow(2, 3, 5))   # 3
print((2 ** 3) % 5)    # 3
print(pow(7, 20, 11)) # 1`)],"Hitung pow(3, 3, 7).","27 mod 7 = 6."),
lesson("gcd","math","GCD — algoritma Euclid","Dasar","FPB membantu mengecek dua bilangan relatif prima.","GCD (greatest common divisor) adalah faktor persekutuan terbesar. Algoritma Euclid menggunakan sisa bagi berulang sampai sisanya nol. Dalam RSA, public exponent harus relatif prima dengan fungsi totient yang dipakai.",["gcd(a,b) = gcd(b,a mod b)","gcd(e,φ)=1"],["gcd(48,18): 48 mod 18=12, 18 mod 12=6, 12 mod 6=0; hasil 6.","Relatif prima tidak berarti kedua bilangan harus prima."],[code("gcd.py",`from math import gcd
print(gcd(48, 18))  # 6

def euclid(a, b):
    while b:
        a, b = b, a % b
    return abs(a)

assert euclid(48, 18) == 6`)],"gcd(35, 22) berapa?","1; keduanya relatif prima."),
lesson("inverse","math","Modular inverse","Dasar","Cara memahami e⁻¹ mod φ dan syarat keberadaannya.","Inverse modular a modulo n adalah bilangan x sehingga a×x menyisakan 1 ketika dibagi n. Ini bukan 1/a biasa. Inverse hanya ada jika gcd(a,n)=1. Extended Euclid dapat mencari koefisien Bézout untuk menghitungnya.",["a·x ≡ 1 (mod n)","d = e⁻¹ mod φ(n)"],["Contoh: a=3, n=40 → x=27, karena 3×27=81=2×40+1.","Untuk Python 3.8+, pow(a,-1,n) dapat menghitung inverse.","Jika tidak ada inverse, Python mengangkat ValueError."],[code("inverse.py",`a, n = 3, 40
x = pow(a, -1, n)
print(x)  # 27
assert (a * x) % n == 1`)],"Cari inverse 5 modulo 12.","5, karena 25 mod 12 = 1."),
lesson("prime","math","Bilangan prima & faktorisasi","Dasar","Bedakan prima, faktor dan bilangan komposit.","Bilangan prima memiliki tepat dua pembagi positif: 1 dan dirinya. Modulus RSA adalah hasil perkalian prima yang dipilih dengan parameter aman. Mengalikan bilangan besar mudah, sedangkan memfaktorkan modulus yang dibentuk dengan benar tetap sulit.",["n = p·q","p dan q prima, berbeda"],["77 = 7×11; ini contoh ukuran kecil, sama sekali bukan kunci aman.","Bilangan 1 bukan prima.","RSA nyata memerlukan generator bilangan prima kriptografis, bukan random biasa."],[code("prime_toy.py",`from math import isqrt

# Contoh pemeriksaan prima untuk bilangan kecil saja.
def is_prime_small(x):
    return x >= 2 and all(x % i for i in range(2, isqrt(x) + 1))

print(is_prime_small(7), is_prime_small(12))`)],"Apakah 21 prima?","Tidak, 21 = 3×7."),
lesson("totient","math","Euler totient & λ","Dasar","Menghitung jumlah bilangan relatif prima.","φ(n) menghitung bilangan antara 1 dan n yang relatif prima terhadap n. Jika n adalah produk dua prima berbeda, φ(n)=(p−1)(q−1). RSA juga dapat menggunakan fungsi Carmichael λ(n)=lcm(p−1,q−1) untuk hubungan kunci.",["φ(pq) = (p−1)(q−1)","λ(pq) = lcm(p−1,q−1)","ed ≡ 1 (mod λ(n))"],["Untuk p=5,q=11: φ=40 dan λ=20.","φ dan λ adalah informasi sensitif pada kunci RSA nyata.","Rumus (p−1)(q−1) ini mensyaratkan p dan q prima berbeda."],[code("totient.py",`from math import lcm
p, q = 5, 11
phi = (p - 1) * (q - 1)
lam = lcm(p - 1, q - 1)
print(phi, lam)  # 40 20`)],"Untuk p=7,q=11, hitung φ.","60."),
lesson("crt","math","Chinese Remainder Theorem","Menengah","Menyatukan beberapa kongruensi.","CRT menyatakan bahwa untuk modulus yang saling relatif prima terdapat satu kelas solusi modulo hasil perkalian modulus. Ini konsep yang digunakan di banyak konstruksi kriptografi dan implementasi RSA.",["x ≡ a (mod M)","x ≡ b (mod N)","gcd(M,N)=1"],["Contoh: x mod 3 = 2 dan x mod 5 = 3, maka x=8 mod 15.","Verifikasi sisa dari satu hasil terhadap kedua modulus.","Jika modulus tidak saling prima, ada syarat kompatibilitas tambahan."],[code("crt_toy.py",`# Enumerasi ruang kecil untuk memahami kongruensi.
for x in range(15):
    if x % 3 == 2 and x % 5 == 3:
        print(x)  # 8`)],"Cari x di 0–14 dengan x mod 3=1 dan x mod 5=4.","4."),
lesson("integer-root","math","Akar integer & kuadrat sempurna","Menengah","Bedakan akar eksak dari pembulatan float.","Akar integer adalah akar yang dibulatkan ke bawah. Jangan mengandalkan floating point untuk bilangan kriptografi yang besar: presisinya terbatas. Untuk kuadrat, math.isqrt menyediakan hasil eksak sebagai integer.",["r = ⌊√n⌋","n kuadrat sempurna jika r²=n"],["isqrt(80)=8; isqrt(81)=9.","Pastikan akar eksak dengan verifikasi perpangkatan."],[code("root.py",`from math import isqrt
for n in (80, 81):
    r = isqrt(n)
    print(n, r, r*r == n)`)],"Apakah 121 kuadrat sempurna?","Ya, 11²=121."),
lesson("bytes","encoding","Text, bytes & integer","Dasar","Pesan RSA adalah bilangan, bukan string.","Teks perlu diubah menjadi bytes dengan encoding seperti UTF-8, kemudian menjadi integer nonnegatif. Urutan byte (endianness) menentukan cara membaca bilangan. Big-endian adalah pilihan umum untuk contoh RSA. Perhatikan panjang byte atau leading zero yang dapat hilang saat konversi integer.",["b'ABC' = 41 42 43 (hex)","int.from_bytes(b,'big')","m < n pada RSA textbook"],["Unicode UTF-8 dapat memakai lebih dari satu byte per karakter.","Gunakan panjang byte awal jika perlu mempertahankan leading zero.","bytes_to_long dan long_to_bytes tersedia di PyCryptodome."],[code("bytes.py",`b = "ARA".encode("utf-8")
m = int.from_bytes(b, "big")
length = len(b)
print(m)
print(m.to_bytes(length, "big").decode("utf-8"))
print(b.hex())`)],"Hex dari karakter A?","41 hex = 65 decimal."),
lesson("hex","encoding","Hex, binary & octal","Dasar","Mengenali basis angka saat membaca output.","Hex memakai digit 0–9 dan A–F. Satu byte direpresentasikan oleh dua digit hex, atau delapan bit. Binary dan octal juga merupakan representasi angka, bukan enkripsi.",["1 byte = 8 bit","0xff = 255 = 11111111₂"],["Hex bytes harus memiliki jumlah digit genap.","Awalan 0x menandai integer basis 16.","Gunakan format 08b untuk mencetak satu byte binary."],[code("bases.py",`n = 255
print(hex(n), bin(n), oct(n))
print(int("ff", 16))
print(bytes.fromhex("4142"))  # b'AB'
print(format(65, "08b"))     # 01000001`)],"Konversi 0x2a ke decimal.","42."),
lesson("base64","encoding","Base64 & Base64url","Dasar","Encoding populer yang tidak memberi kerahasiaan.","Base64 mengemas 3 byte menjadi 4 karakter dari alfabet standar. Karakter = dapat muncul sebagai padding encoding. Base64url mengganti + dan / dengan - dan _, cocok untuk URL. Encoding dapat dibalik tanpa key.",["3 bytes → 4 karakter","A–Z a–z 0–9 + /"],["Panjang sering kelipatan empat karena padding.","Jangan menyebut Base64 enkripsi.","Tanda = tidak selalu ada, misalnya padding memang tidak dibutuhkan."],[code("base64_demo.py",`import base64
raw = b"ARA"
encoded = base64.b64encode(raw)
print(encoded)  # b'QVJB'
assert base64.b64decode(encoded) == raw
print(base64.urlsafe_b64encode(raw))`)],"Decode QVJB menghasilkan apa?","ARA."),
lesson("url","encoding","URL encoding & ASCII","Dasar","Membaca %xx dan kode karakter.","Percent encoding merepresentasikan byte sebagai %HH. ASCII adalah karakter dasar dalam rentang 0–127; UTF-8 dapat mewakili lebih banyak karakter. URL encoding berguna untuk transport, bukan keamanan.",["%20 = spasi","ord('A') = 65"],["+ dapat berarti spasi pada form encoding, berbeda dari percent encoding murni.","Untuk URL biasa gunakan quote/unquote; form gunakan quote_plus/unquote_plus."],[code("url.py",`from urllib.parse import quote, unquote
s = "ARA & Crypto"
print(quote(s))
print(unquote("ARA%20Crypto"))
print(ord("A"), chr(65))`)],"Decode A%2BB.","A+B."),
lesson("rsa-overview","rsa","Textbook RSA — p, q, n, e, d","Dasar","Pahami setiap variabel dan urutan pembuatan kunci.","RSA adalah kriptografi kunci publik. n dan e membentuk public key; private exponent d digunakan bersama n untuk operasi privat. Pada contoh ARA, ciphertext dibuat dengan pow(flag,e,n). Textbook RSA berguna untuk matematika tetapi tidak aman untuk aplikasi nyata tanpa skema padding yang sesuai.",["n=pq","φ=(p−1)(q−1)","d=e⁻¹ mod φ","c=mᵉ mod n","m=cᵈ mod n"],["n dan e biasanya publik, jadi bukan otomatis kebocoran.","Nilai m harus berada di rentang 0 sampai n−1.","RSA nyata gunakan RSA-OAEP untuk enkripsi dan RSA-PSS untuk tanda tangan."],[code("rsa_base_toy.py",`# Latihan dengan kunci milik sendiri, angka kecil.
p, q = 5, 11
e, m = 3, 7
n = p * q
phi = (p - 1) * (q - 1)
d = pow(e, -1, phi)
c = pow(m, e, n)
print("n =", n, "phi =", phi, "d =", d, "c =", c)
print("m =", pow(c, d, n))
assert pow(c, d, n) == m`)],"Apa yang publik dan rahasia?","Publik: n,e. Rahasia: p,q,φ,d."),
lesson("rsa-d","rsa","Mencari d dari parameter kunci sendiri","Dasar","Modular inverse, bukan brute force.","Jika kamu membuat kunci dengan p dan q, kamu dapat menghitung phi langsung dan mencari d. Tidak perlu mencoba semua kemungkinan d. Pada key generation nyata, fungsi λ juga bisa dipakai. Nilai d harus memenuhi hubungan inverse dan cocok dengan e.",["φ = (p−1)(q−1)","ed mod φ = 1","d = pow(e,-1,φ)"],["Contoh p=5,q=11,e=3 menghasilkan d=27 karena 81 mod 40=1.","Jika gcd(e,φ) bukan 1, pilih public exponent yang valid.","Penghitungan ini adalah latihan pembuatan kunci, bukan metode universal membongkar kunci lain."],[code("key_math_toy.py",`from math import gcd
p, q, e = 7, 11, 7
phi = (p-1)*(q-1)
assert gcd(e, phi) == 1
d = pow(e, -1, phi)
print(d)  # 43
assert e*d % phi == 1`)],"Jika φ=40 dan e=3, hitung d.","27."),
lesson("rsa-decrypt","rsa","Enkripsi, dekripsi & cek hasil","Dasar","Menggunakan kunci latihan yang sudah diketahui.","Enkripsi melakukan perpangkatan modular dengan public exponent. Dekripsi melakukan perpangkatan modular menggunakan private exponent yang valid. Dalam contoh ini, ciphertext, plaintext dan kunci disiapkan sendiri agar perhitungan dapat diperiksa.",["c = pow(m,e,n)","m = pow(c,d,n)"],["Untuk n=55,e=3,d=27,m=7, c=13.","Setelah dekripsi, cek hasil terhadap plaintext latihan.","Jika data asli bytes, lakukan konversi kembali dengan panjang yang sesuai."],[code("roundtrip.py",`n, e, d = 55, 3, 27
m = 7
c = pow(m, e, n)
restored = pow(c, d, n)
print(c, restored)  # 13 7
assert restored == m`)],"n=15,e=d=3,m=2; hitung c.","8."),
lesson("rsa-padding","rsa","RSA padding: Textbook vs OAEP","Menengah","Kenapa pow() saja bukan enkripsi yang aman.","Textbook RSA bersifat deterministik: pesan identik dengan public key identik menghasilkan ciphertext identik. OAEP menambahkan encoding acak yang sesuai untuk enkripsi RSA. PSS adalah skema padding untuk tanda tangan, bukan pengganti OAEP.",[],["Jangan membuat padding RSA sendiri.","Ukuran pesan OAEP dibatasi ukuran modulus dan pilihan hash.","Enkripsi nyata biasanya menggunakan RSA untuk melindungi kunci simetris, bukan file besar langsung."],[code("rsa_oaep_local.py",`# pip install pycryptodome
# Contoh kunci baru milik sendiri; jangan gunakan textbook RSA.
from Crypto.PublicKey import RSA
from Crypto.Cipher import PKCS1_OAEP
from Crypto.Hash import SHA256
key = RSA.generate(2048)
encryptor = PKCS1_OAEP.new(key.public_key(), hashAlgo=SHA256)
decryptor = PKCS1_OAEP.new(key, hashAlgo=SHA256)
ct = encryptor.encrypt(b"ARA practice")
assert decryptor.decrypt(ct) == b"ARA practice"`)],"OAEP atau PSS untuk enkripsi?","OAEP."),
lesson("rsa-workshop","analysis","Catatan workshop: dp dan p²q","Dasar","Kebocoran aljabar yang tampak pada screenshot workshop.","Source code yang terlihat sebelumnya membentuk n=pq, dp=d·p dan p2q=p²·q. Ini contoh mengapa membagikan relasi aritmetika tentang rahasia dapat meruntuhkan perlindungan kunci. Belum diketahui nilai mana yang benar-benar dicetak pada challenge workshop, karena rekaman utuh belum dapat dibaca.",["n=pq","dp=d·p (bukan d mod (p−1))","p2q=p²q"],["Perhatikan  p²q = p·n. Hubungan antar variabel lebih penting dari nama variabel.","Dalam latihan kecil n=55,p=5,q=11,d=27: p2q=275, dp=135. Ini menunjukkan informasi tersebut berkaitan langsung dengan rahasia.","Pada implementasi nyata jangan pernah log faktor, d, atau ekspresi yang dapat mengungkapkannya."],[code("workshop_model_toy.py",`# Model angka kecil yang dibuat sendiri; bukan file workshop.
p, q, d = 5, 11, 27
n = p * q
dp = d * p
p2q = p*p*q
print(n, dp, p2q)  # 55 135 275
assert p2q == p*n
assert dp == d*p`)],"Mengapa dp pada workshop bukan CRT-dp?","Definisinya d×p, sedangkan CRT-dp standar adalah d modulo (p−1)."),
lesson("prime-leak","analysis","Prime leakage & phi leakage","Dasar","Kenali parameter privat yang semestinya tidak dipublikasikan.","Jika faktor prima diketahui, struktur private key tidak lagi tersembunyi. Euler totient juga merupakan informasi sensitif karena berhubungan langsung dengan inverse exponent. Kebocoran bisa berasal dari debug output, file konfigurasi, atau desain challenge.",["φ=(p−1)(q−1)","n=pq"],["Identifikasi apakah informasi itu publik biasa atau turunan rahasia.","Tidak semua leakage langsung berupa p atau q; relasi juga dapat mengungkap struktur.","Mitigasi: minimalkan output, pisahkan key material, rotasi kunci jika bocor."],[],"Apakah e=65537 merupakan prime leakage?","Tidak. Public exponent memang publik."),
lesson("common-prime","analysis","Common prime & penggunaan random","Menengah","Risiko modulus yang berbagi faktor.","Dua modulus RSA seharusnya dibangun dari prima independen dengan sumber entropi yang baik. Jika terjadi pengulangan faktor, modulus memiliki pembagi persekutuan yang semestinya tidak ada. Ini menandai permasalahan key generation.",["gcd(a,b) > 1 → ada faktor bersama"],["Bedakan common prime (berbagi faktor) dari common modulus (n sama).","Gunakan generator kunci yang dapat dipercaya dan random kriptografis.","Dalam audit, kemunculan faktor bersama menuntut investigasi dan penggantian kunci."],[],"Apakah common prime berarti public exponent harus sama?","Tidak."),
lesson("fermat","analysis","Fermat factorization — ide matematis","Menengah","Hubungan selisih kuadrat dan jarak faktor.","Bilangan ganjil yang merupakan perkalian dua faktor ganjil dapat ditulis sebagai selisih dua kuadrat. Jika faktor RSA terlalu dekat, hubungan ini memiliki sifat yang kurang menguntungkan bagi keamanan. Untuk memahami konsep, gunakan angka kecil dan periksa identitas aljabar.",["a²−b²=(a−b)(a+b)"],["Contoh 8²−1²=63=7×9; contoh aljabar, bukan semiprime RSA aman.","Dua prima dengan bit-length sama belum tentu dekat secara numerik.","Kunci kriptografi harus mengikuti standar pemilihan prima."],[],"Apa hasil 10²−3²?","91=(10−3)(10+3)=7×13."),
lesson("small-e","analysis","Small public exponent & textbook RSA","Menengah","Kapan exponent kecil menjadi perhatian.","Public exponent kecil tidak otomatis berbahaya jika RSA menggunakan skema enkripsi modern yang benar. Textbook RSA pada pesan tertentu memiliki struktur algebraic yang berisiko. Jangan langsung menyimpulkan setiap e=3 adalah challenge yang sama.",["c=mᵉ mod n"],["Periksa jenis padding dan sifat pesan.","Jika hasil perpangkatan tidak melewati modulus, operasi mod tidak mengubah nilai.","Gunakan padding standar untuk menghindari determinisme dan struktur pesan yang merugikan."],[],"Apakah e kecil selalu berarti RSA tidak aman?","Tidak. Kondisi lain, terutama skema padding, menentukan risiko."),
lesson("broadcast","analysis","Håstad broadcast & common modulus","Menengah","Bedakan beberapa n dari satu n yang dipakai ulang.","Serangan broadcast klasik berkaitan dengan pengiriman pesan identik tanpa randomisasi ke beberapa modulus dengan exponent kecil. Common modulus berbeda: modulus yang sama dipakai dalam konteks beberapa exponent. Keduanya memanfaatkan struktur deterministik pada kondisi tertentu, bukan sekadar nama variabel.",[],["Broadcast: beberapa modulus, pesan sama, syarat matematis tertentu.","Common modulus: satu n, beberapa public exponent.","Mitigasi: OAEP, key generation independen, dan hindari reuse modulus."],[],"Apakah broadcast attack memakai n identik?","Tidak dalam bentuk klasik; menggunakan beberapa modulus."),
lesson("wiener","analysis","Private exponent kecil — Wiener's Attack","Lanjutan","Peran continued fraction pada keamanan RSA.","Wiener's Attack adalah hasil analisis matematis tentang RSA dengan private exponent yang terlalu kecil dan syarat ukuran faktor tertentu. Continued fractions mengaproksimasi rasio bilangan; ini konsep number theory, bukan brute force terhadap semua d.",[],["Public exponent kecil berbeda dengan private exponent kecil.","Jangan memperkecil d demi optimasi tanpa analisis dan standar.","Pelajari pecahan kontinyu, pembulatan dan aproksimasi rasional secara terpisah."],[],"Wiener's Attack berkaitan dengan ukuran e atau d?","Terutama d."),
lesson("crt-leak","analysis","CRT exponents & partial leakage","Lanjutan","CRT-RSA menggunakan beberapa komponen private.","RSA dengan CRT bisa mempercepat operasi privat dengan menggunakan eksponen yang direduksi modulo p−1 dan q−1. Komponen tersebut sensitif. Ini berbeda dari variabel dp=d×p pada screenshot workshop.",["dP=d mod (p−1)","dQ=d mod (q−1)"],["Jangan memberikan dP, dQ, atau koefisien CRT ke pihak lain.","Perhatikan definisi variabel, bukan hanya nama dp.","Gunakan implementasi RSA yang sudah matang."],[],"Untuk d=27,p=5, berapa dP standar?","27 mod 4 = 3."),
lesson("coppersmith","analysis","Coppersmith & informasi parsial","Lanjutan","Small roots dan batas matematika pada informasi parsial.","Coppersmith merujuk pada metode aljabar dan lattice untuk mencari akar kecil polinomial modular pada kondisi tertentu. Dalam konteks RSA, informasi parsial tentang pesan atau faktor bisa mengubah tingkat keamanan. Tidak setiap kebocoran bit otomatis membuat metode ini berhasil.",[],["Konsep prasyarat: polinomial, akar modular, lattice dan batas ukuran.","SageMath sering dipakai untuk matematika eksak; jangan anggap sebagai solusi otomatis.","Perlindungan: jangan bocorkan bit kunci dan gunakan skema modern."],[],"Apakah setiap kebocoran satu bit otomatis dapat diselesaikan?","Tidak. Ada batas dan syarat yang spesifik."),
lesson("caesar","classical","Caesar cipher & ROT13","Dasar","Substitusi dengan pergeseran alfabet.","Caesar menggeser setiap huruf sebanyak k posisi. Dekripsi memakai pergeseran negatif. ROT13 adalah Caesar dengan shift 13. Ini cipher sejarah untuk belajar, tidak memberi keamanan modern.",["E(x)=(x+k) mod 26","D(x)=(x−k) mod 26"],["A=0, B=1, ..., Z=25.","ROT13 dua kali mengembalikan teks awal.","Pertahankan spasi dan tanda baca jika format mengharuskan."],[code("caesar_toy.py",`def shift(s, k):
    out = []
    for ch in s:
        if "A" <= ch <= "Z":
            out.append(chr(65+(ord(ch)-65+k)%26))
        else:
            out.append(ch)
    return "".join(out)
ct = shift("ARA", 3)
print(ct, shift(ct, -3))  # DUD ARA`)],"Pergeseran A sebesar 3 menghasilkan?","D."),
lesson("vigenere","classical","Vigenère cipher","Dasar","Pergeseran alfabet dengan kunci berulang.","Vigenère menggunakan beberapa shift yang ditentukan oleh huruf kunci. Kunci berulang menyebabkan pola, sehingga tidak layak sebagai enkripsi modern.",["Eᵢ=(Pᵢ+Kᵢ) mod 26","Dᵢ=(Cᵢ−Kᵢ) mod 26"],["Contoh ARA memakai key ABC: A+0=A, R+1=S, A+2=C.","Untuk latihan, samakan panjang kunci berulang dengan jumlah huruf.","Jangan bingung dengan XOR byte."],[code("vigenere_toy.py",`def apply(s, key, sign):
    return "".join(chr(65 + (ord(ch)-65 + sign *
        (ord(key[i % len(key)])-65)) % 26)
        for i, ch in enumerate(s))
text, key = "ARA", "ABC"
ct = apply(text, key, 1)
print(ct, apply(ct, key, -1))  # ASC ARA`)],"Jika plaintext A dan key C, ciphertext?","C."),
lesson("xor","classical","XOR & sifat involusi","Dasar","Operasi bit yang sering digunakan pada challenge.","XOR menghasilkan 1 jika dua bit berbeda. XOR dengan nilai yang sama dua kali mengembalikan data semula. Penggunaan ulang keystream pada enkripsi stream adalah masalah keamanan, sehingga gunakan nonce unik jika diwajibkan skema enkripsi.",["a⊕a=0","a⊕0=a","(a⊕k)⊕k=a"],["Python: ^ adalah XOR.","Untuk bytes, lakukan XOR per pasangan byte.","Latihan ini menggunakan key yang diketahui dan data buatan sendiri."],[code("xor_toy.py",`message = b"ARA"
mask = bytes([0x21, 0x31, 0x41])
ct = bytes(a ^ b for a, b in zip(message, mask))
print(ct.hex())
assert bytes(a ^ b for a, b in zip(ct, mask)) == message`)],"1010 XOR 1100?","0110."),
lesson("transposition","classical","Transposition & substitusi","Dasar","Bedakan penggantian karakter dari perubahan posisi.","Substitution mengubah nilai karakter, transposition menata ulang posisinya. Reverse sederhana merupakan contoh permutasi posisi. Cipher klasik tidak memberikan jaminan keamanan modern.",[],["Jejak frekuensi karakter tidak berubah pada transposisi murni.","Tentukan apakah karakter atau posisi yang berubah pada contoh.","Untuk menyusun ulang string sendiri, gunakan slicing."],[code("transposition_demo.py",`s = "ARA CRYPTO"
ct = s[::-1]
print(ct)
assert ct[::-1] == s`)],"Reverse termasuk transposisi atau substitusi?","Transposisi."),
lesson("aes","symmetric","AES — block & key size","Dasar","Jangan tertukar ukuran blok dengan panjang key.","AES memakai block size tetap 128 bit (16 byte), dengan key 128, 192, atau 256 bit. Mode operasi menentukan cara beberapa blok diproses dan bagaimana autentikasi dilakukan. AES adalah block cipher, bukan mode enkripsi.",["Block AES = 16 byte","Key AES = 16 / 24 / 32 byte"],["AES-192 berarti key 192 bit, blok tetap 128 bit.","Round: AES-128 10, AES-192 12, AES-256 14.","Jangan menggunakan ECB untuk data sensitif."],[],"AES-256 memakai block berapa byte?","16 byte."),
lesson("modes","symmetric","ECB, CBC, CTR & GCM","Dasar","Perbedaan pola, IV/nonce, padding dan autentikasi.","ECB mengenkripsi setiap blok secara independen sehingga pola blok identik dapat terlihat. CBC mengaitkan blok dengan blok sebelumnya dan membutuhkan IV; CTR membuat stream dengan counter; GCM memberi enkripsi terautentikasi. IV/nonce tidak harus rahasia, tetapi aturan keacakan/keunikan tiap mode wajib dipatuhi.",[],["ECB: tidak ada IV, blok identik menghasilkan ciphertext identik untuk key yang sama.","CBC: IV 16 byte pada AES, perlu padding untuk panjang nonkelipatan blok, autentikasi terpisah.","CTR: nonce/counter unik per key, biasanya tanpa padding.","GCM: nonce unik per key dan tag harus diverifikasi."],[],"Mode mana yang sekaligus mengautentikasi data?","GCM."),
lesson("padding","symmetric","PKCS#7 padding","Dasar","Hitung tambahan byte sampai kelipatan ukuran blok.","PKCS#7 menambahkan k byte bernilai k. Jika data telah merupakan kelipatan ukuran blok, tambahkan satu blok padding penuh. Padding tidak menggantikan autentikasi.",["k = B − (L mod B)","ciphertext length CBC = L+k (tanpa IV)"],["Untuk L=29,B=16: k=3 dan panjang akhir=32.","Untuk L=32,B=16: k=16 dan panjang akhir=48.","Jangan membuat mekanisme validasi padding yang membocorkan perbedaan error."],[code("padding_toy.py",`# pip install pycryptodome
from Crypto.Util.Padding import pad, unpad
data = b"A" * 29
padded = pad(data, 16)
print(len(padded), padded[-3:].hex()) # 32 030303
assert unpad(padded, 16) == data`)],"L=16, B=16; berapa byte padding?","16."),
lesson("gcm","symmetric","AES-GCM — contoh enkripsi lokal","Menengah","Contoh source code yang benar dengan key, nonce dan tag.","GCM menggabungkan confidentiality dan integrity. Simpan nonce, ciphertext dan tag untuk dekripsi; jangan menyimpan key bersama ciphertext. Verifikasi tag sebelum menggunakan plaintext.",[],["Gunakan random cryptographic key, nonce 12 byte lazim untuk GCM.","Jangan reuse nonce dengan key yang sama.","Tag verification wajib."],[code("aes_gcm_local.py",`# pip install pycryptodome
from Crypto.Cipher import AES
from Crypto.Random import get_random_bytes

key = get_random_bytes(16)
nonce = get_random_bytes(12)
cipher = AES.new(key, AES.MODE_GCM, nonce=nonce)
ct, tag = cipher.encrypt_and_digest(b"ARA practice")
dec = AES.new(key, AES.MODE_GCM, nonce=nonce)
print(dec.decrypt_and_verify(ct, tag))`)],"Apakah tag boleh diabaikan?","Tidak, tag diperlukan untuk memverifikasi integritas."),
lesson("des","symmetric","DES, 3DES & Meet-in-the-Middle","Dasar","Konsep algoritma lama dan kelemahan ukurannya.","DES mempunyai block 64 bit dan key efektif 56 bit (8 bit lainnya parity). 3DES mengaplikasikan DES beberapa kali, tetapi merupakan algoritma lama. Meet-in-the-Middle memanfaatkan pertemuan dua arah komputasi pada konstruksi tertentu; berbeda dari Man-in-the-Middle di jaringan.",["DES block = 8 byte","DES key efektif = 56 bit"],["DES tidak layak untuk keamanan modern.","Double DES tidak memberikan keamanan efektif dua kali lipat seperti dugaan sederhana.","Untuk penggunaan baru pilih algoritma modern seperti AES-GCM."],[],"MITM pada Double DES singkatan apa?","Meet-in-the-Middle."),
lesson("hash","hash","Hash: SHA-256, SHA-1, MD5","Dasar","Fingerprint data, bukan enkripsi yang dapat dibalik.","Hash menerima input berbagai ukuran dan menghasilkan digest panjang tetap. Sifat penting: preimage resistance, second-preimage resistance dan collision resistance. MD5 dan SHA-1 tidak layak untuk jaminan collision resistance modern.",["SHA-256=256 bit=32 byte=64 hex chars","MD5=128 bit"],["Digest tidak mempunyai key dekripsi.","Digest berbeda dari Base64.","Untuk penyimpanan password gunakan password KDF dengan salt dan cost, bukan hash cepat polos."],[code("hash.py",`import hashlib
data = b"ARA"
digest = hashlib.sha256(data).hexdigest()
print(digest, len(digest))  # 64 hex chars
assert digest == hashlib.sha256(data).hexdigest()`)],"Berapa panjang SHA-256 dalam hex?","64 karakter."),
lesson("hmac","hash","HMAC & autentikasi","Menengah","Menambahkan key pada autentikasi pesan.","HMAC menggabungkan fungsi hash dan secret key untuk memverifikasi keaslian/integritas pesan. HMAC tidak menyembunyikan isi pesan. Gunakan compare_digest saat membandingkan tag.",[],["Key bersifat rahasia, digest/tag dapat dikirim.","MAC bukan digital signature: pihak yang berbagi key bisa membuat tag.","HMAC-SHA256 adalah contoh MAC berbasis hash."],[code("hmac_demo.py",`import hmac, secrets
key = secrets.token_bytes(32)
message = b"ARA"
tag = hmac.digest(key, message, "sha256")
assert hmac.compare_digest(
    tag, hmac.digest(key, message, "sha256"))`)],"Apakah HMAC menyediakan confidentiality?","Tidak."),
lesson("random","hash","Random, nonce, salt & IV","Dasar","Perbedaan nilai yang harus unik, acak, atau rahasia.","Random kriptografis berasal dari CSPRNG, bukan PRNG umum untuk simulasi. Nonce berarti number used once; salt membuat proses derivasi password lebih unik; IV adalah nilai awal mode blok cipher. Key tetap rahasia; nonce/IV/salt biasanya tidak.",[],["Python secrets atau Crypto.Random sesuai untuk nilai acak keamanan.","Syarat IV/nonce bergantung mode operasi.","Jangan hard-code key produksi, jangan ulangi nonce GCM/CTR untuk key sama."],[code("random.py",`import secrets
key = secrets.token_bytes(32)
nonce = secrets.token_bytes(12)
salt = secrets.token_bytes(16)
print(len(key), len(nonce), len(salt))`)],"Untuk GCM, apakah nonce harus disembunyikan?","Tidak, nonce harus unik untuk key tersebut."),
lesson("password","hash","Password KDF & salt","Menengah","Password hashing berbeda dari hash data biasa.","Password KDF membuat percobaan password menjadi relatif mahal serta menggunakan salt unik. Gunakan algoritma yang disarankan dan parameter cost yang sesuai pada sistem nyata, seperti Argon2id atau scrypt. Contoh berikut adalah demonstrasi lokal standard library dengan password dummy.",[],["Salt bukan secret key.","Jangan log password.","Jangan menyimpan password mentah."],[code("scrypt_demo.py",`import hashlib, secrets
password = b"password-latihan-bukan-asli"
salt = secrets.token_bytes(16)
dk = hashlib.scrypt(password, salt=salt,
                    n=2**14, r=8, p=1, dklen=32)
print(len(dk))  # 32`)],"Apa tujuan salt?","Membuat hasil derivasi berbeda untuk password sama pada salt berbeda."),
lesson("lab-rsa","practice","Lab A — RSA round-trip","Dasar","Selesaikan RSA dari p,q,e,m yang disediakan.","Soal latihan: p=7, q=11, e=7, m=2. Hitung n, φ, d, ciphertext, lalu plaintext setelah dekripsi. Semua angka sengaja dibuat kecil agar bisa dihitung sendiri.",["n=77","φ=60","ed mod φ=1"],["Coba hitung dulu tanpa menjalankan kode.","Untuk d, cari inverse 7 modulo 60.","Jawaban akhir harus mengembalikan m=2."],[code("lab_a_solution.py",`p, q, e, m = 7, 11, 7, 2
n = p*q
phi = (p-1)*(q-1)
d = pow(e, -1, phi)
c = pow(m, e, n)
print(n, phi, d, c, pow(c, d, n))
# 77 60 43 51 2`)],"Hitung d dan c sebelum membuka jawaban.","d=43, c=51."),
lesson("lab-encoding","practice","Lab B — bytes & representasi","Dasar","Membaca pesan buatan dari hex dan Base64.","Soal: pesan lokal memiliki representasi hex 415241. Konversikan ke bytes, string, integer dan Base64, lalu verifikasi round-trip.",[],["Pisahkan setiap dua digit hex sebagai satu byte.","Gunakan int.from_bytes dengan endian big.","Simpan jumlah byte jika ingin konversi balik."],[code("lab_b_solution.py",`import base64
raw = bytes.fromhex("415241")
print(raw.decode(), int.from_bytes(raw, "big"))
print(base64.b64encode(raw).decode())
assert base64.b64decode("QVJB") == raw`)],"Apa string dan Base64-nya?","ARA dan QVJB."),
lesson("lab-padding","practice","Lab C — panjang padding","Dasar","Latihan hitungan AES CBC tanpa perlu key.","Plaintext dummy 29 byte dienkripsi dengan CBC dan padding PKCS#7. Tentukan jumlah padding dan panjang ciphertext mentah tanpa IV.",["B=16","padding=B−(29 mod B)"],["Ingat ciphertext tidak menghitung IV atau tag jika soal meminta panjang mentah.","Untuk kelipatan blok penuh, padding tetap ditambahkan."],[code("lab_c_solution.py",`for length in (15, 16, 29, 32):
    k = 16-length%16
    print(length, k, length+k)`)],"Untuk 29 byte?","Padding 3 byte, plaintext terpadding/ciphertext CBC 32 byte."),
lesson("lab-xor","practice","Lab D — XOR dengan key diketahui","Dasar","Praktik operasi bit tanpa jaringan atau file eksternal.","Gunakan satu byte plaintext 0x41, key latihan 0x20. Hitung ciphertext dan kembalikan plaintext dengan XOR.",["0x41 ⊕ 0x20 = 0x61"],["XOR berbeda dari penjumlahan biasa.","Key latihan sudah diketahui."],[code("lab_d_solution.py",`m, k = 0x41, 0x20
c = m ^ k
print(hex(c), chr(c))  # 0x61 a
assert c ^ k == m`)],"Berapa nilai setelah XOR ulang dengan key yang sama?","0x41, karakter A."),
lesson("lab-reading","practice","Lab E — baca source code","Menengah","Petakan input, output, operasi dan variabel.","Mulai dari baris pembacaan pesan, lalu tandai konversi bytes, pemilihan kunci, dan operasi kriptografi. Pisahkan output publik yang normal dari output yang semestinya rahasia. Ini latihan review source code, tidak membutuhkan koneksi eksternal.",[],["Cari pow(m,e,n), AES.new, hashlib, b64encode, dan operator ^.","Tulis parameter yang diketahui dan yang belum diketahui.","Periksa apakah kode memakai padding, nonce, dan autentikasi.","Catat asumsi; jangan menyimpulkan jenis attack dari nama variabel saja."],[code("review_example.py",`# Contoh aman lokal untuk membaca alur, bukan challenge asli.
import base64, hashlib
m = b"ARA"
encoded = base64.b64encode(m)
digest = hashlib.sha256(m).digest()
print(encoded.decode(), digest.hex())
# Pertanyaan: operasi mana yang reversible?`)],"Operasi mana yang reversible pada contoh?","Base64. Hash tidak dirancang untuk dibalik.")
];
const quickTable=[
["n, e, c","RSA biasa","n dan e memang publik; belum cukup untuk menyimpulkan kelemahan."],
["p, q, φ, d muncul dalam output","Key material leakage","Informasi sensitif; telaah hubungan key generation dan lindungi rahasia."],
["dp atau dq","Bergantung definisi","Bedakan CRT-reduced exponent dari ekspresi nonstandar seperti d×p."],
["Beberapa n dengan struktur terkait","Common prime / reuse","Periksa desain pemilihan faktor dan keunikan kunci."],
["e kecil, tanpa padding","Textbook RSA","Perhatikan determinisme, ukuran pesan dan konteks penggunaan."],
["d sangat kecil","Small private exponent","Wiener adalah konsep terkait; jangan samakan dengan e kecil."],
["Sebagian bit rahasia","Partial leakage","Batas ukuran dan prasyarat matematika penting."],
["^ pada bytes","XOR","Operasi bit, bukan pangkat."],
["b64 / hex / URL","Encoding","Bukan enkripsi; tidak ada key."],
["AES.MODE_ECB","ECB","Blok identik memberikan pola identik."],
["AES.MODE_GCM","AEAD","Nonce unik, tag perlu verifikasi."],
["hashlib / digest","Hash","Fingerprint satu arah; bukan ciphertext."],
["random vs secrets","Randomness","PRNG biasa bukan pilihan untuk key keamanan."]
];
const quiz=[
["Modulo: 29 mod 7 = ?",["0","1","4","7"],1,"29 = 4×7 + 1."],
["pow(2,3,5) = ?",["8","1","3","5"],2,"2³=8, lalu 8 mod 5=3."],
["gcd(48,18) = ?",["2","3","6","12"],2,"Algoritma Euclid memberi 6."],
["Inverse 3 modulo 40?",["13","17","27","37"],2,"3×27 mod 40 = 1."],
["p=5, q=11. n dan φ?",["55,40","55,55","40,55","16,40"],0,"n=55; φ=4×10=40."],
["Public key RSA terdiri dari?",["p,q","d,n","n,e","φ,e"],2,"n dan e memang publik."],
["Variabel dp=d*p sama dengan CRT-dP?",["Ya","Tidak"],1,"CRT-dP adalah d mod (p−1)."],
["Base64 adalah…",["Hash","Encoding","AEAD","Signature"],1,"Encoding dapat dibalik tanpa kunci."],
["AES-192 memakai ukuran block?",["192 bit","128 bit","64 bit","256 bit"],1,"AES selalu memiliki 128-bit block."],
["Padding 29 byte (blok 16) ?",["1","2","3","16"],2,"32−29 = 3."],
["Mode autentikasi & enkripsi?",["ECB","CBC","CTR","GCM"],3,"GCM memberi AEAD."],
["Fungsi hash SHA-256 menghasilkan…",["16 byte","32 byte","64 byte","256 byte"],1,"256 bit = 32 byte."],
["XOR 1010 ^ 1100 = ?",["0110","1111","0010","1000"],0,"Bit berbeda menghasilkan 1."],
["Nonce GCM untuk key sama boleh diulang?",["Boleh","Tidak"],1,"Keunikan nonce penting bagi keamanan."],
["Modular inverse hanya ada jika…",["a genap","a > n","gcd(a,n)=1","n=0"],2,"Syarat inverse adalah relatif prima."],
["Kunci DES efektif?",["64 bit","128 bit","56 bit","8 bit"],2,"56 bit efektif, parity pada 8 bit lainnya."]
];
