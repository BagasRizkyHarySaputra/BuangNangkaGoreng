window.CRYPTO_LABS = [
  {
    "id": "01",
    "title": "Modulo: sisa pembagian",
    "topic": "RSA • Fondasi",
    "level": "Dasar",
    "objective": "Hitung quotient dan sisa 123 modulo 17.",
    "base": "# CryptoLab ARA 8.0 — Lab 01\n# Data latihan lokal / milik sendiri.\na, n = 123, 17\n\n# TODO: Hitung quotient dan sisa 123 modulo 17.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 01\n# Data latihan lokal / milik sendiri.\na, n = 123, 17\n\nq, r = divmod(a, n)\nprint(\"quotient =\", q)\nprint(\"remainder =\", r)\nassert a == q*n+r and 0 <= r < n\n",
    "steps": [
      "Cari kelipatan 17 terbesar yang tidak melampaui 123.",
      "Kurangkan kelipatan itu dari 123. Sisa adalah hasil modulo.",
      "divmod memberi quotient dan remainder sekaligus; cek a=q*n+r."
    ],
    "hint": "17×7=119.",
    "expected": "quotient = 7\nremainder = 4",
    "dependency": null
  },
  {
    "id": "02",
    "title": "Perpangkatan modular",
    "topic": "RSA • Fondasi",
    "level": "Dasar",
    "objective": "Hitung pow(7, 13, 11) dan cocokkan dengan operasi pangkat lalu modulo.",
    "base": "# CryptoLab ARA 8.0 — Lab 02\n# Data latihan lokal / milik sendiri.\na, e, n = 7, 13, 11\n\n# TODO: Hitung pow(7, 13, 11) dan cocokkan dengan operasi pangkat lalu modulo.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 02\n# Data latihan lokal / milik sendiri.\na, e, n = 7, 13, 11\n\nc = pow(a, e, n)\nprint(c)\nassert c == (a**e) % n\n",
    "steps": [
      "Pahami tiga argumen pow(base, exponent, modulus).",
      "Untuk angka kecil, hitung pangkat lalu sisa bagi; gunakan pow tiga argumen untuk komputasi modular.",
      "Bandingkan dua hasil agar tidak tertukar dengan operator XOR (^)."
    ],
    "hint": "pow(7,13,11) bukan 7×13 mod 11.",
    "expected": "2",
    "dependency": null
  },
  {
    "id": "03",
    "title": "Euclid: mencari GCD",
    "topic": "RSA • Fondasi",
    "level": "Dasar",
    "objective": "Temukan FPB dari 252 dan 105.",
    "base": "# CryptoLab ARA 8.0 — Lab 03\n# Data latihan lokal / milik sendiri.\nfrom math import gcd\na, b = 252, 105\n\n# TODO: Temukan FPB dari 252 dan 105.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 03\n# Data latihan lokal / milik sendiri.\nfrom math import gcd\na, b = 252, 105\n\ng = gcd(a,b)\nprint(\"gcd =\", g)\nassert a%g == b%g == 0\nassert g == 21\n",
    "steps": [
      "Bagi 252 dengan 105 dan catat sisanya.",
      "Ulangi dengan pembagi dan sisa hingga sisanya nol.",
      "Pembagi terakhir yang tidak nol merupakan GCD."
    ],
    "hint": "252 mod 105 = 42.",
    "expected": "gcd = 21",
    "dependency": null
  },
  {
    "id": "04",
    "title": "Modular inverse",
    "topic": "RSA • Fondasi",
    "level": "Dasar",
    "objective": "Cari inverse 7 modulo 60 dan buktikan hasilnya.",
    "base": "# CryptoLab ARA 8.0 — Lab 04\n# Data latihan lokal / milik sendiri.\nfrom math import gcd\ne, phi = 7, 60\n\n# TODO: Cari inverse 7 modulo 60 dan buktikan hasilnya.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 04\n# Data latihan lokal / milik sendiri.\nfrom math import gcd\ne, phi = 7, 60\n\nassert gcd(e, phi) == 1\nd = pow(e, -1, phi)\nprint(\"inverse =\", d)\nprint(\"check =\", e*d%phi)\nassert e*d%phi == 1\n",
    "steps": [
      "Pastikan GCD(e,phi)=1; jika tidak, inverse tidak ada.",
      "Gunakan pow(e,-1,phi) pada Python 3.8+.",
      "Verifikasi e*d modulo phi bernilai 1."
    ],
    "hint": "Yang dicari bukan 1/7.",
    "expected": "inverse = 43\ncheck = 1",
    "dependency": null
  },
  {
    "id": "05",
    "title": "Modular exponentiation bertahap",
    "topic": "RSA • Fondasi",
    "level": "Menengah",
    "objective": "Hitung 3 pangkat 13 modulo 17 dengan pemecahan exponent.",
    "base": "# CryptoLab ARA 8.0 — Lab 05\n# Data latihan lokal / milik sendiri.\na, e, n = 3, 13, 17\n\n# TODO: Hitung 3 pangkat 13 modulo 17 dengan pemecahan exponent.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 05\n# Data latihan lokal / milik sendiri.\na, e, n = 3, 13, 17\n\nr1 = a % n\nr4 = (a**4) % n\nr8 = (a**8) % n\nr = (r1*r4*r8) % n\nprint(\"3^1,3^4,3^8 mod 17:\", r1,r4,r8)\nprint(\"result =\", r)\nassert r == pow(a,e,n)\n",
    "steps": [
      "Uraikan 13 menjadi 8+4+1.",
      "Cari sisa pangkat 8, 4, dan 1 secara terpisah.",
      "Kalikan ketiga sisa dan lakukan modulo ulang. Ini ide modular exponentiation."
    ],
    "hint": "a^(x+y)=a^x*a^y.",
    "expected": "3^1,3^4,3^8 mod 17: 3 13 16\nresult = 12",
    "dependency": null
  },
  {
    "id": "06",
    "title": "Modulus RSA: n",
    "topic": "RSA • Key generation",
    "level": "Dasar",
    "objective": "Bentuk modulus RSA dari dua prima latihan.",
    "base": "# CryptoLab ARA 8.0 — Lab 06\n# Data latihan lokal / milik sendiri.\np, q = 17, 23\n\n# TODO: Bentuk modulus RSA dari dua prima latihan.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 06\n# Data latihan lokal / milik sendiri.\np, q = 17, 23\n\nn = p*q\nprint(\"n =\", n)\nassert n == 391\n",
    "steps": [
      "Pastikan p dan q berbeda dan keduanya prima pada data latihan.",
      "Kalikan keduanya untuk memperoleh n.",
      "Ingat n adalah parameter publik; p dan q tidak semestinya dibagikan pada kunci nyata."
    ],
    "hint": "n=p*q.",
    "expected": "n = 391",
    "dependency": null
  },
  {
    "id": "07",
    "title": "Euler Totient: phi",
    "topic": "RSA • Key generation",
    "level": "Dasar",
    "objective": "Hitung phi(n) saat p=17 dan q=23.",
    "base": "# CryptoLab ARA 8.0 — Lab 07\n# Data latihan lokal / milik sendiri.\np, q = 17, 23\nn = p*q\n\n# TODO: Hitung phi(n) saat p=17 dan q=23.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 07\n# Data latihan lokal / milik sendiri.\np, q = 17, 23\nn = p*q\n\nphi = (p-1)*(q-1)\nprint(\"n =\", n)\nprint(\"phi =\", phi)\nassert phi == 352\n",
    "steps": [
      "Karena p dan q adalah prima berbeda, gunakan (p−1)(q−1).",
      "Substitusi p−1=16 dan q−1=22.",
      "phi dipakai untuk menghitung hubungan exponent; bukan parameter publik."
    ],
    "hint": "16×22.",
    "expected": "n = 391\nphi = 352",
    "dependency": null
  },
  {
    "id": "08",
    "title": "Carmichael lambda",
    "topic": "RSA • Key generation",
    "level": "Menengah",
    "objective": "Hitung fungsi lambda untuk modulus p*q.",
    "base": "# CryptoLab ARA 8.0 — Lab 08\n# Data latihan lokal / milik sendiri.\nfrom math import lcm\np, q = 11, 17\n\n# TODO: Hitung fungsi lambda untuk modulus p*q.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 08\n# Data latihan lokal / milik sendiri.\nfrom math import lcm\np, q = 11, 17\n\nphi = (p-1)*(q-1)\nlam = lcm(p-1,q-1)\nprint(\"phi =\",phi,\"lambda =\",lam)\nassert lam == 80 and phi % lam == 0\n",
    "steps": [
      "phi adalah perkalian (p−1)(q−1).",
      "lambda adalah KPK (least common multiple) dari p−1 dan q−1.",
      "Keduanya dapat muncul pada RSA key generation; inverse modulo lambda juga dapat menghasilkan exponent yang valid."
    ],
    "hint": "lcm(10,16)=80.",
    "expected": "phi = 160 lambda = 80",
    "dependency": null
  },
  {
    "id": "09",
    "title": "Memilih public exponent yang valid",
    "topic": "RSA • Key generation",
    "level": "Dasar",
    "objective": "Tentukan kandidat public exponent yang relatif prima terhadap phi.",
    "base": "# CryptoLab ARA 8.0 — Lab 09\n# Data latihan lokal / milik sendiri.\nfrom math import gcd\np,q=11,17\nphi=(p-1)*(q-1)\ncandidates=[3,5,7,10,17]\n\n# TODO: Tentukan kandidat public exponent yang relatif prima terhadap phi.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 09\n# Data latihan lokal / milik sendiri.\nfrom math import gcd\np,q=11,17\nphi=(p-1)*(q-1)\ncandidates=[3,5,7,10,17]\n\nvalid=[e for e in candidates if 1<e<phi and gcd(e,phi)==1]\nprint(\"valid =\",valid)\nassert valid == [3,7,17]\n",
    "steps": [
      "Hitung phi dari dua prima.",
      "Untuk setiap kandidat, cek GCD dengan phi.",
      "Kandidat yang tidak relatif prima tidak punya inverse modular."
    ],
    "hint": "phi=160.",
    "expected": "valid = [3, 7, 17]",
    "dependency": null
  },
  {
    "id": "10",
    "title": "Private exponent: d",
    "topic": "RSA • Key generation",
    "level": "Dasar",
    "objective": "Buat private exponent dari parameter kunci latihan yang diketahui.",
    "base": "# CryptoLab ARA 8.0 — Lab 10\n# Data latihan lokal / milik sendiri.\np, q, e = 5, 11, 3\nn=p*q\nphi=(p-1)*(q-1)\n\n# TODO: Buat private exponent dari parameter kunci latihan yang diketahui.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 10\n# Data latihan lokal / milik sendiri.\np, q, e = 5, 11, 3\nn=p*q\nphi=(p-1)*(q-1)\n\nd=pow(e,-1,phi)\nprint(\"d =\",d)\nprint(\"e*d mod phi =\",e*d%phi)\nassert d == 27 and e*d%phi == 1\n",
    "steps": [
      "Gunakan phi yang didapat dari prima yang disediakan.",
      "Hitung inverse modular dari e, bukan membagi phi dengan e.",
      "Buktikan bahwa e*d=1 mod phi."
    ],
    "hint": "phi=40; nilai inverse memenuhi 3d mod 40=1.",
    "expected": "d = 27\ne*d mod phi = 1",
    "dependency": null
  },
  {
    "id": "11",
    "title": "d dari phi vs lambda",
    "topic": "RSA • Key generation",
    "level": "Menengah",
    "objective": "Bandingkan dua private exponent yang valid pada kunci latihan.",
    "base": "# CryptoLab ARA 8.0 — Lab 11\n# Data latihan lokal / milik sendiri.\nfrom math import lcm\np,q,e=5,11,3\nn=p*q\nphi=(p-1)*(q-1)\nlam=lcm(p-1,q-1)\nm=7\n\n# TODO: Bandingkan dua private exponent yang valid pada kunci latihan.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 11\n# Data latihan lokal / milik sendiri.\nfrom math import lcm\np,q,e=5,11,3\nn=p*q\nphi=(p-1)*(q-1)\nlam=lcm(p-1,q-1)\nm=7\n\nd_phi=pow(e,-1,phi)\nd_lam=pow(e,-1,lam)\nc=pow(m,e,n)\nprint(\"d_phi =\",d_phi,\"d_lambda =\",d_lam)\nprint(\"decrypted =\",pow(c,d_phi,n),pow(c,d_lam,n))\nassert pow(c,d_phi,n)==pow(c,d_lam,n)==m\n",
    "steps": [
      "Hitung phi dan lambda untuk pasangan prima yang sama.",
      "Cari inverse e pada masing-masing modulus.",
      "Uji kedua exponent pada round-trip milik sendiri. d tidak selalu direpresentasikan oleh satu angka saja."
    ],
    "hint": "phi=40, lambda=20.",
    "expected": "d_phi = 27 d_lambda = 7\ndecrypted = 7 7",
    "dependency": null
  },
  {
    "id": "12",
    "title": "Enkripsi RSA textbook",
    "topic": "RSA • Operasi",
    "level": "Dasar",
    "objective": "Enkripsi plaintext angka 7 dengan public key toy.",
    "base": "# CryptoLab ARA 8.0 — Lab 12\n# Data latihan lokal / milik sendiri.\nn,e,m=55,3,7\n\n# TODO: Enkripsi plaintext angka 7 dengan public key toy.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 12\n# Data latihan lokal / milik sendiri.\nn,e,m=55,3,7\n\nc=pow(m,e,n)\nprint(\"ciphertext =\",c)\nassert c==13\n",
    "steps": [
      "Cek plaintext berada pada 0 ≤ m < n.",
      "Pangkatkan m dengan public exponent e dan ambil modulo n.",
      "Ciphertext adalah integer, bukan teks atau Base64."
    ],
    "hint": "m^e=343, cari sisanya modulo 55.",
    "expected": "ciphertext = 13",
    "dependency": null
  },
  {
    "id": "13",
    "title": "Dekripsi RSA dengan key diketahui",
    "topic": "RSA • Operasi",
    "level": "Dasar",
    "objective": "Dekripsi ciphertext latihan dengan private exponent yang disediakan.",
    "base": "# CryptoLab ARA 8.0 — Lab 13\n# Data latihan lokal / milik sendiri.\nn,d,c=55,27,13\n\n# TODO: Dekripsi ciphertext latihan dengan private exponent yang disediakan.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 13\n# Data latihan lokal / milik sendiri.\nn,d,c=55,27,13\n\nm=pow(c,d,n)\nprint(\"plaintext integer =\",m)\nassert m==7\n",
    "steps": [
      "Private exponent sudah disediakan, tidak perlu dipulihkan.",
      "Hitung pow(ciphertext,d,n).",
      "Bandingkan hasil dengan plaintext referensi dari lab enkripsi."
    ],
    "hint": "Peran e dan d berbeda.",
    "expected": "plaintext integer = 7",
    "dependency": null
  },
  {
    "id": "14",
    "title": "RSA round-trip dari p, q, e, m",
    "topic": "RSA • Operasi",
    "level": "Dasar",
    "objective": "Buat kunci toy, enkripsi, dekripsi, dan verifikasi.",
    "base": "# CryptoLab ARA 8.0 — Lab 14\n# Data latihan lokal / milik sendiri.\nfrom math import gcd\np,q,e,m=7,11,7,2\n\n# TODO: Buat kunci toy, enkripsi, dekripsi, dan verifikasi.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 14\n# Data latihan lokal / milik sendiri.\nfrom math import gcd\np,q,e,m=7,11,7,2\n\nn=p*q\nphi=(p-1)*(q-1)\nassert gcd(e,phi)==1\nd=pow(e,-1,phi)\nc=pow(m,e,n)\nm2=pow(c,d,n)\nprint(n,phi,d,c,m2)\nassert m2==m\n",
    "steps": [
      "Hitung n dan phi, lalu pastikan e valid.",
      "Hitung d dengan inverse modular; gunakan e untuk enkripsi.",
      "Dekripsi dengan d. Jika m2 berbeda, periksa lagi parameter."
    ],
    "hint": "Nilai n=77 dan phi=60.",
    "expected": "77 60 43 51 2",
    "dependency": null
  },
  {
    "id": "15",
    "title": "Validasi rentang plaintext",
    "topic": "RSA • Operasi",
    "level": "Dasar",
    "objective": "Tentukan pesan yang valid sebelum operasi RSA textbook.",
    "base": "# CryptoLab ARA 8.0 — Lab 15\n# Data latihan lokal / milik sendiri.\nn=55\nmessages=[-1,0,54,55,56]\n\n# TODO: Tentukan pesan yang valid sebelum operasi RSA textbook.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 15\n# Data latihan lokal / milik sendiri.\nn=55\nmessages=[-1,0,54,55,56]\n\nfor m in messages:\n    print(m, 0<=m<n)\nassert [m for m in messages if 0<=m<n]==[0,54]\n",
    "steps": [
      "RSA textbook merepresentasikan pesan sebagai integer 0 sampai n−1.",
      "Nilai negatif dan nilai ≥n tidak menjadi representasi pesan valid yang unik.",
      "Validasi input sebelum mengenkripsi."
    ],
    "hint": "Batas atas eksklusif, n sendiri tidak valid.",
    "expected": "-1 False\n0 True\n54 True\n55 False\n56 False",
    "dependency": null
  },
  {
    "id": "16",
    "title": "Memeriksa kandidat d pada kunci sendiri",
    "topic": "RSA • Operasi",
    "level": "Dasar",
    "objective": "Uji dua kandidat d apakah memenuhi hubungan modular key generation.",
    "base": "# CryptoLab ARA 8.0 — Lab 16\n# Data latihan lokal / milik sendiri.\ne,phi=3,40\ncandidates=[13,27]\n\n# TODO: Uji dua kandidat d apakah memenuhi hubungan modular key generation.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 16\n# Data latihan lokal / milik sendiri.\ne,phi=3,40\ncandidates=[13,27]\n\nfor candidate in candidates:\n    valid=(e*candidate)%phi==1\n    print(candidate,valid)\nassert (e*27)%phi==1 and (e*13)%phi!=1\n",
    "steps": [
      "Gunakan kondisi ed≡1 (mod phi).",
      "Hitung sisa perkalian untuk setiap kandidat yang sudah diberikan.",
      "Hanya kandidat dengan sisa 1 memenuhi hubungan ini."
    ],
    "hint": "Coba 3×13 dan 3×27.",
    "expected": "13 False\n27 True",
    "dependency": null
  },
  {
    "id": "17",
    "title": "Tanda tangan RSA textbook (toy)",
    "topic": "RSA • Operasi",
    "level": "Menengah",
    "objective": "Simulasikan operasi sign dan verify pada pesan angka latihan.",
    "base": "# CryptoLab ARA 8.0 — Lab 17\n# Data latihan lokal / milik sendiri.\nn,e,d,m=55,3,27,7\n\n# TODO: Simulasikan operasi sign dan verify pada pesan angka latihan.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 17\n# Data latihan lokal / milik sendiri.\nn,e,d,m=55,3,27,7\n\nsig=pow(m,d,n)\nverified=pow(sig,e,n)\nprint(\"signature =\",sig)\nprint(\"verified =\",verified)\nassert verified==m\n",
    "steps": [
      "Ini model matematis RSA, bukan skema signature yang aman.",
      "Operasi private membentuk nilai signature toy; operasi public memverifikasinya.",
      "Untuk penggunaan nyata, gunakan skema tanda tangan RSA-PSS, bukan pow langsung."
    ],
    "hint": "Urutan private lalu public; jangan disamakan dengan enkripsi.",
    "expected": "signature = 28\nverified = 7",
    "dependency": null
  },
  {
    "id": "18",
    "title": "Verifikasi pesan yang berubah",
    "topic": "RSA • Operasi",
    "level": "Menengah",
    "objective": "Uji signature toy yang sama terhadap dua nilai pesan.",
    "base": "# CryptoLab ARA 8.0 — Lab 18\n# Data latihan lokal / milik sendiri.\nn,e,d,m=55,3,27,7\nsig=pow(m,d,n)\nchanged_m=8\n\n# TODO: Uji signature toy yang sama terhadap dua nilai pesan.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 18\n# Data latihan lokal / milik sendiri.\nn,e,d,m=55,3,27,7\nsig=pow(m,d,n)\nchanged_m=8\n\nverified=pow(sig,e,n)\nprint(\"original valid =\",verified==m)\nprint(\"changed valid =\",verified==changed_m)\nassert verified==m and verified!=changed_m\n",
    "steps": [
      "Verifikasi signature yang dibuat dari pesan awal.",
      "Bandingkan nilai yang diperoleh dengan pesan awal dan pesan yang diubah.",
      "Gunakan contoh ini untuk memahami integritas. Signature produksi harus memakai PSS."
    ],
    "hint": "Signature yang sama diverifikasi terhadap pesan lain.",
    "expected": "original valid = True\nchanged valid = False",
    "dependency": null
  },
  {
    "id": "19",
    "title": "bytes_to_long tanpa library",
    "topic": "RSA • Representasi",
    "level": "Dasar",
    "objective": "Ubah bytes b'ARA' menjadi integer big-endian.",
    "base": "# CryptoLab ARA 8.0 — Lab 19\n# Data latihan lokal / milik sendiri.\nmessage=b\"ARA\"\n\n# TODO: Ubah bytes b'ARA' menjadi integer big-endian.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 19\n# Data latihan lokal / milik sendiri.\nmessage=b\"ARA\"\n\nm=int.from_bytes(message,\"big\")\nprint(\"hex =\",message.hex())\nprint(\"integer =\",m)\nassert m==0x415241\n",
    "steps": [
      "Setiap karakter ASCII memiliki satu byte dalam contoh ini.",
      "Gabungkan byte menjadi integer big-endian.",
      "Bandingkan hasil dengan representasi hex."
    ],
    "hint": "Hex A=41, R=52.",
    "expected": "hex = 415241\ninteger = 4280897",
    "dependency": null
  },
  {
    "id": "20",
    "title": "long_to_bytes tanpa library",
    "topic": "RSA • Representasi",
    "level": "Dasar",
    "objective": "Ubah integer latihan 0x415241 kembali menjadi string.",
    "base": "# CryptoLab ARA 8.0 — Lab 20\n# Data latihan lokal / milik sendiri.\nm=0x415241\nlength=3\n\n# TODO: Ubah integer latihan 0x415241 kembali menjadi string.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 20\n# Data latihan lokal / milik sendiri.\nm=0x415241\nlength=3\n\nraw=m.to_bytes(length,\"big\")\nprint(raw.hex())\nprint(raw.decode(\"utf-8\"))\nassert raw==b\"ARA\"\n",
    "steps": [
      "Gunakan panjang byte yang diketahui dari data asal.",
      "to_bytes(length,'big') menghasilkan bytes.",
      "Decode UTF-8 setelah semua byte benar."
    ],
    "hint": "Satu digit hex bukan satu byte; dua digit hex adalah satu byte.",
    "expected": "415241\nARA",
    "dependency": null
  },
  {
    "id": "21",
    "title": "Big-endian vs little-endian",
    "topic": "RSA • Representasi",
    "level": "Dasar",
    "objective": "Bandingkan nilai integer dua byte pada dua urutan endian.",
    "base": "# CryptoLab ARA 8.0 — Lab 21\n# Data latihan lokal / milik sendiri.\nraw=b\"\\x01\\x02\"\n\n# TODO: Bandingkan nilai integer dua byte pada dua urutan endian.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 21\n# Data latihan lokal / milik sendiri.\nraw=b\"\\x01\\x02\"\n\nbig=int.from_bytes(raw,\"big\")\nlittle=int.from_bytes(raw,\"little\")\nprint(big,little)\nassert (big,little)==(258,513)\n",
    "steps": [
      "Big-endian memperlakukan byte pertama sebagai bagian paling signifikan.",
      "Little-endian memberi bobot terbesar pada byte terakhir.",
      "Byte tidak berubah, yang berubah adalah cara membaca nilainya."
    ],
    "hint": "0x0102 tidak sama dengan 0x0201.",
    "expected": "258 513",
    "dependency": null
  },
  {
    "id": "22",
    "title": "Leading zero setelah konversi integer",
    "topic": "RSA • Representasi",
    "level": "Menengah",
    "objective": "Pertahankan byte nol di awal saat round-trip.",
    "base": "# CryptoLab ARA 8.0 — Lab 22\n# Data latihan lokal / milik sendiri.\nraw=b\"\\x00ARA\"\nlength=len(raw)\n\n# TODO: Pertahankan byte nol di awal saat round-trip.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 22\n# Data latihan lokal / milik sendiri.\nraw=b\"\\x00ARA\"\nlength=len(raw)\n\nm=int.from_bytes(raw,\"big\")\nminimal=m.to_bytes((m.bit_length()+7)//8,\"big\")\nrestored=m.to_bytes(length,\"big\")\nprint(\"minimal =\",minimal.hex())\nprint(\"restored =\",restored.hex())\nassert minimal!=raw and restored==raw\n",
    "steps": [
      "Integer tidak menyimpan informasi panjang byte awal.",
      "Konversi dengan panjang minimal membuang leading zero.",
      "Gunakan panjang input asli supaya hasil sama persis."
    ],
    "hint": "0x00415241 sama secara numerik dengan 0x415241.",
    "expected": "minimal = 415241\nrestored = 00415241",
    "dependency": null
  },
  {
    "id": "23",
    "title": "RSA satu karakter ASCII",
    "topic": "RSA • Representasi",
    "level": "Dasar",
    "objective": "Enkripsi dan kembalikan pesan b'A' menggunakan key toy yang dibuat sendiri.",
    "base": "# CryptoLab ARA 8.0 — Lab 23\n# Data latihan lokal / milik sendiri.\np,q,e=61,53,17\nraw=b\"A\"\nm=int.from_bytes(raw,\"big\")\n\n# TODO: Enkripsi dan kembalikan pesan b'A' menggunakan key toy yang dibuat sendiri.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 23\n# Data latihan lokal / milik sendiri.\np,q,e=61,53,17\nraw=b\"A\"\nm=int.from_bytes(raw,\"big\")\n\nn=p*q\nphi=(p-1)*(q-1)\nd=pow(e,-1,phi)\nassert m<n\nc=pow(m,e,n)\nraw2=pow(c,d,n).to_bytes(len(raw),\"big\")\nprint(\"n =\",n,\"d =\",d,\"c =\",c)\nprint(\"restored =\",raw2.decode())\nassert raw2==raw\n",
    "steps": [
      "Ubah teks ke integer sebelum memakai pow.",
      "Bentuk kunci dari prima latihan, lalu hitung ciphertext.",
      "Setelah dekripsi, ubah integer kembali menjadi bytes."
    ],
    "hint": "Pesan b'A' direpresentasikan sebagai 65.",
    "expected": "n = 3233 d = 2753 c = 2790\nrestored = A",
    "dependency": null
  },
  {
    "id": "24",
    "title": "Determinisme textbook RSA",
    "topic": "RSA • Analisis konsep",
    "level": "Menengah",
    "objective": "Enkripsi pesan sama dua kali pada kunci toy dan bandingkan ciphertext.",
    "base": "# CryptoLab ARA 8.0 — Lab 24\n# Data latihan lokal / milik sendiri.\nn,e,m=3233,17,65\n\n# TODO: Enkripsi pesan sama dua kali pada kunci toy dan bandingkan ciphertext.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 24\n# Data latihan lokal / milik sendiri.\nn,e,m=3233,17,65\n\nc1=pow(m,e,n)\nc2=pow(m,e,n)\nprint(\"ciphertexts identical =\",c1==c2)\nassert c1==c2\n",
    "steps": [
      "Gunakan parameter dan pesan yang identik.",
      "Textbook RSA melakukan fungsi matematis deterministik sehingga keluarannya sama.",
      "Ini menjelaskan mengapa enkripsi nyata menggunakan padding acak OAEP."
    ],
    "hint": "Tidak ada random pada fungsi pow.",
    "expected": "ciphertexts identical = True",
    "dependency": null
  },
  {
    "id": "25",
    "title": "Perbedaan n antar key",
    "topic": "RSA • Analisis konsep",
    "level": "Dasar",
    "objective": "Bandingkan dua modulus dari pasangan prima latihan yang berbeda.",
    "base": "# CryptoLab ARA 8.0 — Lab 25\n# Data latihan lokal / milik sendiri.\np1,q1=5,11\np2,q2=7,13\ne=7\n\n# TODO: Bandingkan dua modulus dari pasangan prima latihan yang berbeda.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 25\n# Data latihan lokal / milik sendiri.\np1,q1=5,11\np2,q2=7,13\ne=7\n\nn1=p1*q1\nn2=p2*q2\nprint(\"key 1:\",(n1,e))\nprint(\"key 2:\",(n2,e))\nassert n1!=n2\n",
    "steps": [
      "Public exponent yang sama bisa digunakan pada banyak key yang berbeda.",
      "Modulus ditentukan oleh masing-masing pasangan prima.",
      "e sama bukan bukti bahwa kedua kunci mempunyai faktor atau private key sama."
    ],
    "hint": "Bandingkan 55 dan 91.",
    "expected": "key 1: (55, 7)\nkey 2: (91, 7)",
    "dependency": null
  },
  {
    "id": "26",
    "title": "CRT exponent: dP dan dQ",
    "topic": "RSA • Analisis konsep",
    "level": "Menengah",
    "objective": "Hitung CRT-reduced exponent dari private key toy yang diketahui.",
    "base": "# CryptoLab ARA 8.0 — Lab 26\n# Data latihan lokal / milik sendiri.\np,q,d=5,11,27\n\n# TODO: Hitung CRT-reduced exponent dari private key toy yang diketahui.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 26\n# Data latihan lokal / milik sendiri.\np,q,d=5,11,27\n\ndP=d%(p-1)\ndQ=d%(q-1)\nprint(\"dP =\",dP,\"dQ =\",dQ)\nassert dP==3 and dQ==7\n",
    "steps": [
      "CRT RSA memakai d mod (p−1) dan d mod (q−1).",
      "Hitung dua sisa tersebut dari d yang sudah diketahui.",
      "dP dan dQ adalah komponen private key, sehingga jangan dipublikasikan pada sistem nyata."
    ],
    "hint": "dP bukan d*p.",
    "expected": "dP = 3 dQ = 7",
    "dependency": null
  },
  {
    "id": "27",
    "title": "CRT: konsistensi operasi privat",
    "topic": "RSA • Analisis konsep",
    "level": "Menengah",
    "objective": "Verifikasi bahwa pangkat modular n dan dua modulus kecil memberi residu konsisten.",
    "base": "# CryptoLab ARA 8.0 — Lab 27\n# Data latihan lokal / milik sendiri.\np,q,d,c=5,11,27,13\nn=p*q\n\n# TODO: Verifikasi bahwa pangkat modular n dan dua modulus kecil memberi residu konsisten.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 27\n# Data latihan lokal / milik sendiri.\np,q,d,c=5,11,27,13\nn=p*q\n\nm=pow(c,d,n)\nrP=pow(c,d,p)\nrQ=pow(c,d,q)\nprint(\"residues =\",rP,rQ)\nprint(\"m mod p, m mod q =\",m%p,m%q)\nassert (rP,rQ)==(m%p,m%q)\n",
    "steps": [
      "Hitung operasi d modulo n dengan key latihan yang diberikan.",
      "Hitung residu yang sama modulo p dan modulo q.",
      "Cek konsistensi. Ini fondasi cara kerja optimasi CRT RSA."
    ],
    "hint": "Jika p membagi n, pengurangan modulo n tidak mengubah residu modulo p.",
    "expected": "residues = 2 7\nm mod p, m mod q = 2 7",
    "dependency": null
  },
  {
    "id": "28",
    "title": "Ekspansi rumus phi",
    "topic": "RSA • Analisis konsep",
    "level": "Menengah",
    "objective": "Verifikasi identitas phi = n−p−q+1 pada key toy milik sendiri.",
    "base": "# CryptoLab ARA 8.0 — Lab 28\n# Data latihan lokal / milik sendiri.\np,q=17,23\nn=p*q\n\n# TODO: Verifikasi identitas phi = n−p−q+1 pada key toy milik sendiri.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 28\n# Data latihan lokal / milik sendiri.\np,q=17,23\nn=p*q\n\nphi=(p-1)*(q-1)\nexpanded=n-p-q+1\nprint(\"phi =\",phi,\"expanded =\",expanded)\nassert phi==expanded\n",
    "steps": [
      "Distribusikan (p−1)(q−1) menjadi pq−p−q+1.",
      "Substitusi pq=n.",
      "Relasi antarparameter menunjukkan mengapa phi dan nilai turunannya bersifat sensitif."
    ],
    "hint": "Ingat aljabar distributif.",
    "expected": "phi = 352 expanded = 352",
    "dependency": null
  },
  {
    "id": "29",
    "title": "Pola workshop: dp vs p2q",
    "topic": "RSA • Analisis konsep",
    "level": "Menengah",
    "objective": "Bentuk dp dan p2q dari kunci toy yang diketahui, lalu verifikasi relasi dan bedakan CRT-dP.",
    "base": "# CryptoLab ARA 8.0 — Lab 29\n# Data latihan lokal / milik sendiri.\n# Model kecil berdasarkan notasi workshop, bukan soal workshop asli.\np,q,d=5,11,27\nn=p*q\n\n# TODO: Bentuk dp dan p2q dari kunci toy yang diketahui, lalu verifikasi relasi dan bedakan CRT-dP.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 29\n# Data latihan lokal / milik sendiri.\n# Model kecil berdasarkan notasi workshop, bukan soal workshop asli.\np,q,d=5,11,27\nn=p*q\n\ndp=d*p\np2q=p*p*q\ncrt_dp=d%(p-1)\nprint(\"dp =\",dp,\"p2q =\",p2q,\"CRT dP =\",crt_dp)\nprint(\"identity p2q == p*n:\",p2q==p*n)\nassert dp==135 and p2q==275 and crt_dp==3\n",
    "steps": [
      "Baca definisi variabel: dp=d*p berbeda dari CRT-dP.",
      "Gunakan identitas p²q=p*n untuk memahami keterkaitan dengan faktor rahasia pada data toy.",
      "Jangan log ekspresi sensitif ini pada sistem nyata; kebocoran relasi bisa merusak kerahasiaan."
    ],
    "hint": "Bandingkan dengan d mod (p−1).",
    "expected": "dp = 135 p2q = 275 CRT dP = 3\nidentity p2q == p*n: True",
    "dependency": null
  },
  {
    "id": "30",
    "title": "Common prime: konsep faktor bersama",
    "topic": "RSA • Analisis konsep",
    "level": "Menengah",
    "objective": "Verifikasi faktor bersama dari dua modulus toy yang sengaja dibangun memakai p yang sama.",
    "base": "# CryptoLab ARA 8.0 — Lab 30\n# Data latihan lokal / milik sendiri.\nfrom math import gcd\np,q1,q2=7,11,13\nn1=p*q1\nn2=p*q2\n\n# TODO: Verifikasi faktor bersama dari dua modulus toy yang sengaja dibangun memakai p yang sama.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 30\n# Data latihan lokal / milik sendiri.\nfrom math import gcd\np,q1,q2=7,11,13\nn1=p*q1\nn2=p*q2\n\nprint(\"moduli =\",n1,n2)\nprint(\"factor shared?\",n1%p==0 and n2%p==0)\nprint(\"gcd matches known factor?\",gcd(n1,n2)==p)\nassert gcd(n1,n2)==p\n",
    "steps": [
      "Dua modulus latihan dibangun sendiri dengan faktor p yang diketahui.",
      "Periksa bahwa p membagi kedua modulus dan GCD cocok dengan faktor bersama tersebut.",
      "Pada key nyata, prima perlu independen; gunakan generator key kriptografis yang aman."
    ],
    "hint": "GCD adalah faktor persekutuan terbesar.",
    "expected": "moduli = 77 91\nfactor shared? True\ngcd matches known factor? True",
    "dependency": null
  },
  {
    "id": "31",
    "title": "Selisih kuadrat: konsep Fermat",
    "topic": "RSA • Analisis konsep",
    "level": "Menengah",
    "objective": "Verifikasi identitas selisih kuadrat untuk faktor toy yang diketahui.",
    "base": "# CryptoLab ARA 8.0 — Lab 31\n# Data latihan lokal / milik sendiri.\np,q=11,13\nn=p*q\na=(p+q)//2\nb=(q-p)//2\n\n# TODO: Verifikasi identitas selisih kuadrat untuk faktor toy yang diketahui.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 31\n# Data latihan lokal / milik sendiri.\np,q=11,13\nn=p*q\na=(p+q)//2\nb=(q-p)//2\n\nprint(\"a,b =\",a,b)\nprint(\"a^2-b^2 =\",a*a-b*b)\nassert (a-b,a+b)==(p,q)\nassert a*a-b*b==n\n",
    "steps": [
      "Untuk faktor ganjil yang diketahui, bentuk a=(p+q)/2 dan b=(q−p)/2.",
      "Ekspansi (a−b)(a+b) menjadi a²−b².",
      "Poin konsep: jarak faktor yang terlalu dekat memiliki struktur khusus; ini bukan program faktorisasi umum."
    ],
    "hint": "a=12, b=1.",
    "expected": "a,b = 12 1\na^2-b^2 = 143",
    "dependency": null
  },
  {
    "id": "32",
    "title": "Small exponent tanpa wrap",
    "topic": "RSA • Analisis konsep",
    "level": "Menengah",
    "objective": "Bandingkan pangkat pesan toy yang sudah diketahui dengan modular reduction.",
    "base": "# CryptoLab ARA 8.0 — Lab 32\n# Data latihan lokal / milik sendiri.\nm,e,n=2,3,55\n\n# TODO: Bandingkan pangkat pesan toy yang sudah diketahui dengan modular reduction.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 32\n# Data latihan lokal / milik sendiri.\nm,e,n=2,3,55\n\nraised=m**e\nc=pow(m,e,n)\nprint(\"raised =\",raised,\"ciphertext =\",c)\nprint(\"mod changes result?\",raised!=c)\nassert raised==c\n",
    "steps": [
      "Periksa apakah m^e mencapai atau melampaui n.",
      "Jika belum mencapai n, modulo tidak mengubah nilai.",
      "Ini menjelaskan risiko struktur tertentu pada textbook RSA; e kecil saja tidak otomatis membuat skema OAEP lemah."
    ],
    "hint": "2^3=8, bandingkan dengan 55.",
    "expected": "raised = 8 ciphertext = 8\nmod changes result? False",
    "dependency": null
  },
  {
    "id": "33",
    "title": "Continued fraction sederhana",
    "topic": "RSA • Analisis konsep",
    "level": "Lanjutan",
    "objective": "Verifikasi aproksimasi pecahan kontinyu dari 43/19 menggunakan angka tetap.",
    "base": "# CryptoLab ARA 8.0 — Lab 33\n# Data latihan lokal / milik sendiri.\nfrom fractions import Fraction\nx=Fraction(43,19)\n\n# TODO: Verifikasi aproksimasi pecahan kontinyu dari 43/19 menggunakan angka tetap.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 33\n# Data latihan lokal / milik sendiri.\nfrom fractions import Fraction\nx=Fraction(43,19)\n\n# 43/19 = [2;3,1,4]; evaluasi dari belakang.\ncf=Fraction(2)+1/(Fraction(3)+1/(Fraction(1)+1/Fraction(4)))\nprint(\"continued fraction =\",cf)\nprint(\"matches =\",cf==x)\nassert cf==x\n",
    "steps": [
      "Bagi 43 oleh 19 untuk memperoleh bagian bilangan bulat 2 dan sisa 5.",
      "Lanjutkan Euclid pada pecahan sisa; ekspansi adalah [2;3,1,4].",
      "Pecahan kontinyu merupakan prasyarat matematika untuk memahami analisis private exponent kecil (Wiener), bukan solver pemulihan key."
    ],
    "hint": "Evaluasi dari bagian terakhir dengan Fraction agar eksak.",
    "expected": "continued fraction = 43/19\nmatches = True",
    "dependency": null
  },
  {
    "id": "34",
    "title": "CRT: dua kongruensi kecil",
    "topic": "RSA • Analisis konsep",
    "level": "Menengah",
    "objective": "Verifikasi solusi yang disediakan untuk dua kongruensi mod 3 dan mod 5.",
    "base": "# CryptoLab ARA 8.0 — Lab 34\n# Data latihan lokal / milik sendiri.\nx=8\na,m=2,3\nb,n=3,5\n\n# TODO: Verifikasi solusi yang disediakan untuk dua kongruensi mod 3 dan mod 5.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 34\n# Data latihan lokal / milik sendiri.\nx=8\na,m=2,3\nb,n=3,5\n\nprint(\"x mod 3 =\",x%m)\nprint(\"x mod 5 =\",x%n)\nassert x%m==a and x%n==b\nprint(\"unique class modulo =\",m*n)\n",
    "steps": [
      "Cek residu x pada modulus pertama.",
      "Cek residu x pada modulus kedua.",
      "Karena 3 dan 5 relatif prima, CRT menjamin satu kelas solusi modulo 15. Ini fondasi yang muncul pada beberapa pembahasan RSA broadcast, bukan solver terhadap ciphertext eksternal."
    ],
    "hint": "8 mod 3=2.",
    "expected": "x mod 3 = 2\nx mod 5 = 3\nunique class modulo = 15",
    "dependency": null
  },
  {
    "id": "35",
    "title": "RSA-OAEP: key dan enkripsi lokal",
    "topic": "RSA • Implementasi aman",
    "level": "Lanjutan",
    "objective": "Buat key sendiri dan buktikan pesan sama bisa terenkripsi menjadi ciphertext berbeda dengan OAEP.",
    "base": "# CryptoLab ARA 8.0 — Lab 35\n# Data latihan lokal / milik sendiri.\nfrom cryptography.hazmat.primitives.asymmetric import rsa,padding\nfrom cryptography.hazmat.primitives import hashes\nkey=rsa.generate_private_key(public_exponent=65537,key_size=2048)\npublic=key.public_key()\nmessage=b\"ARA practice\"\noaep=padding.OAEP(mgf=padding.MGF1(hashes.SHA256()),algorithm=hashes.SHA256(),label=None)\n\n# TODO: Buat key sendiri dan buktikan pesan sama bisa terenkripsi menjadi ciphertext berbeda dengan OAEP.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 35\n# Data latihan lokal / milik sendiri.\nfrom cryptography.hazmat.primitives.asymmetric import rsa,padding\nfrom cryptography.hazmat.primitives import hashes\nkey=rsa.generate_private_key(public_exponent=65537,key_size=2048)\npublic=key.public_key()\nmessage=b\"ARA practice\"\noaep=padding.OAEP(mgf=padding.MGF1(hashes.SHA256()),algorithm=hashes.SHA256(),label=None)\n\nc1=public.encrypt(message,oaep)\nc2=public.encrypt(message,oaep)\nrestored=key.decrypt(c1,oaep)\nprint(\"ciphertext differs =\",c1!=c2)\nprint(\"roundtrip =\",restored==message)\nassert c1!=c2 and restored==message\n",
    "steps": [
      "Gunakan library cryptography untuk key dan padding, jangan implementasikan RSA produksi sendiri.",
      "OAEP menambahkan randomisasi sehingga dua enkripsi pesan identik biasanya berbeda.",
      "Uji dekripsi menggunakan private key yang baru dibuat."
    ],
    "hint": "pip install cryptography.",
    "expected": "ciphertext differs = True\nroundtrip = True",
    "dependency": "cryptography"
  },
  {
    "id": "36",
    "title": "RSA-PSS: tanda tangan lokal",
    "topic": "RSA • Implementasi aman",
    "level": "Lanjutan",
    "objective": "Tandatangani pesan buatan sendiri dan verifikasi menggunakan public key.",
    "base": "# CryptoLab ARA 8.0 — Lab 36\n# Data latihan lokal / milik sendiri.\nfrom cryptography.hazmat.primitives.asymmetric import rsa,padding\nfrom cryptography.hazmat.primitives import hashes\nfrom cryptography.exceptions import InvalidSignature\nkey=rsa.generate_private_key(public_exponent=65537,key_size=2048)\nmessage=b\"ARA practice\"\npss=padding.PSS(mgf=padding.MGF1(hashes.SHA256()),salt_length=padding.PSS.MAX_LENGTH)\n\n# TODO: Tandatangani pesan buatan sendiri dan verifikasi menggunakan public key.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 36\n# Data latihan lokal / milik sendiri.\nfrom cryptography.hazmat.primitives.asymmetric import rsa,padding\nfrom cryptography.hazmat.primitives import hashes\nfrom cryptography.exceptions import InvalidSignature\nkey=rsa.generate_private_key(public_exponent=65537,key_size=2048)\nmessage=b\"ARA practice\"\npss=padding.PSS(mgf=padding.MGF1(hashes.SHA256()),salt_length=padding.PSS.MAX_LENGTH)\n\nsig=key.sign(message,pss,hashes.SHA256())\nkey.public_key().verify(sig,message,pss,hashes.SHA256())\nprint(\"original signature valid\")\ntry:\n    key.public_key().verify(sig,b\"changed\",pss,hashes.SHA256())\nexcept InvalidSignature:\n    print(\"changed message rejected\")\nelse:\n    raise AssertionError(\"modified message accepted\")\n",
    "steps": [
      "Buat signature PSS atas pesan menggunakan private key yang dibuat dalam program.",
      "Verifikasi dengan public key dan hash yang sesuai.",
      "Sekarang ubah pesan dalam contoh lokal untuk melihat verifikasi gagal."
    ],
    "hint": "verify mengembalikan None jika sukses dan melempar InvalidSignature jika gagal.",
    "expected": "original signature valid\nchanged message rejected",
    "dependency": "cryptography"
  },
  {
    "id": "37",
    "title": "Base64: decode pesan",
    "topic": "Encoding",
    "level": "Dasar",
    "objective": "Decode QVJB menjadi bytes dan string; encode kembali untuk verifikasi.",
    "base": "# CryptoLab ARA 8.0 — Lab 37\n# Data latihan lokal / milik sendiri.\nimport base64\nencoded=\"QVJB\"\n\n# TODO: Decode QVJB menjadi bytes dan string; encode kembali untuk verifikasi.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 37\n# Data latihan lokal / milik sendiri.\nimport base64\nencoded=\"QVJB\"\n\nraw=base64.b64decode(encoded,validate=True)\nprint(raw.decode(\"utf-8\"))\nassert base64.b64encode(raw).decode()==encoded\n",
    "steps": [
      "Base64 merupakan encoding, bukan enkripsi.",
      "Decode menjadi bytes terlebih dahulu.",
      "Re-encode dan cek hasilnya cocok."
    ],
    "hint": "base64.b64decode().",
    "expected": "ARA",
    "dependency": null
  },
  {
    "id": "38",
    "title": "Hex dan binary",
    "topic": "Encoding",
    "level": "Dasar",
    "objective": "Konversi hex menjadi data asli, lalu tampilkan setiap byte sebagai 8 bit.",
    "base": "# CryptoLab ARA 8.0 — Lab 38\n# Data latihan lokal / milik sendiri.\nvalue=\"414243\"\n\n# TODO: Konversi hex menjadi data asli, lalu tampilkan setiap byte sebagai 8 bit.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 38\n# Data latihan lokal / milik sendiri.\nvalue=\"414243\"\n\nraw=bytes.fromhex(value)\nbinary=\" \".join(f\"{b:08b}\" for b in raw)\nprint(raw.decode())\nprint(binary)\nassert raw.hex()==value\n",
    "steps": [
      "Setiap dua digit hex adalah satu byte; parse dengan bytes.fromhex.",
      "Decode ke teks jika data memang valid UTF-8.",
      "Format masing-masing byte menjadi delapan bit."
    ],
    "hint": "41 hex=65 decimal.",
    "expected": "ABC\n01000001 01000010 01000011",
    "dependency": null
  },
  {
    "id": "39",
    "title": "Base32: decode dan cek padding",
    "topic": "Encoding",
    "level": "Dasar",
    "objective": "Decode Base32 IFJEC=== dan verifikasi hasil encode ulang.",
    "base": "# CryptoLab ARA 8.0 — Lab 39\n# Data latihan lokal / milik sendiri.\nimport base64\nencoded=\"IFJEC===\"\n\n# TODO: Decode Base32 IFJEC=== dan verifikasi hasil encode ulang.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 39\n# Data latihan lokal / milik sendiri.\nimport base64\nencoded=\"IFJEC===\"\n\nraw=base64.b32decode(encoded)\nprint(raw.decode())\nprint(base64.b32encode(raw).decode())\nassert raw==b\"ARA\"\n",
    "steps": [
      "Base32 menggunakan alfabet A–Z dan 2–7; = adalah padding encoding.",
      "Decode ke bytes menggunakan b32decode.",
      "Encode kembali untuk memastikan format cocok."
    ],
    "hint": "Ini bukan Base64.",
    "expected": "ARA\nIFJEC===",
    "dependency": null
  },
  {
    "id": "40",
    "title": "Caesar: shift yang diketahui",
    "topic": "Cipher klasik & XOR",
    "level": "Dasar",
    "objective": "Gunakan shift 3 yang disediakan untuk mengembalikan teks ciphertext toy.",
    "base": "# CryptoLab ARA 8.0 — Lab 40\n# Data latihan lokal / milik sendiri.\nplain=\"ARA\"\nshift=3\ncipher=\"\".join(chr(65+(ord(c)-65+shift)%26) for c in plain)\nprint(\"cipher =\",cipher)\n\n# TODO: Gunakan shift 3 yang disediakan untuk mengembalikan teks ciphertext toy.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 40\n# Data latihan lokal / milik sendiri.\nplain=\"ARA\"\nshift=3\ncipher=\"\".join(chr(65+(ord(c)-65+shift)%26) for c in plain)\nprint(\"cipher =\",cipher)\n\nresult=\"\".join(chr(65+(ord(c)-65-shift)%26) for c in cipher)\nprint(\"decoded =\",result)\nassert result==plain\n",
    "steps": [
      "Peta A=0 sampai Z=25.",
      "Cipher dibangun dengan menambahkan shift 3; balik dengan mengurangi shift yang diketahui.",
      "Modulo 26 menjaga hasil tetap di alfabet."
    ],
    "hint": "DUD digeser −3.",
    "expected": "cipher = DUD\ndecoded = ARA",
    "dependency": null
  },
  {
    "id": "41",
    "title": "Vigenere: known key",
    "topic": "Cipher klasik & XOR",
    "level": "Menengah",
    "objective": "Enkripsi dan dekripsi teks toy dengan kunci ABC yang telah disediakan.",
    "base": "# CryptoLab ARA 8.0 — Lab 41\n# Data latihan lokal / milik sendiri.\nplain,key=\"ARA\",\"ABC\"\ndef apply(text,sign):\n    return \"\".join(chr(65+(ord(c)-65+sign*(ord(key[i%len(key)])-65))%26) for i,c in enumerate(text))\ncipher=apply(plain,1)\n\n# TODO: Enkripsi dan dekripsi teks toy dengan kunci ABC yang telah disediakan.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 41\n# Data latihan lokal / milik sendiri.\nplain,key=\"ARA\",\"ABC\"\ndef apply(text,sign):\n    return \"\".join(chr(65+(ord(c)-65+sign*(ord(key[i%len(key)])-65))%26) for i,c in enumerate(text))\ncipher=apply(plain,1)\n\nprint(\"cipher =\",cipher)\nrestored=apply(cipher,-1)\nprint(\"decoded =\",restored)\nassert restored==plain\n",
    "steps": [
      "Setiap huruf key menentukan shift yang berbeda.",
      "Enkripsi memakai shift positif, dekripsi memakai shift negatif.",
      "Uji round-trip dan perhatikan bagaimana key berulang jika teks lebih panjang."
    ],
    "hint": "Dengan key ABC, shift tiap huruf adalah 0,1,2.",
    "expected": "cipher = ASC\ndecoded = ARA",
    "dependency": null
  },
  {
    "id": "42",
    "title": "XOR dengan mask diketahui",
    "topic": "Cipher klasik & XOR",
    "level": "Dasar",
    "objective": "Lakukan XOR pada pesan dan mask toy, lalu verifikasi sifat involusi.",
    "base": "# CryptoLab ARA 8.0 — Lab 42\n# Data latihan lokal / milik sendiri.\nplain=b\"ARA\"\nmask=bytes([0x21,0x31,0x41])\n\n# TODO: Lakukan XOR pada pesan dan mask toy, lalu verifikasi sifat involusi.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 42\n# Data latihan lokal / milik sendiri.\nplain=b\"ARA\"\nmask=bytes([0x21,0x31,0x41])\n\ncipher=bytes(a^b for a,b in zip(plain,mask))\nrestored=bytes(a^b for a,b in zip(cipher,mask))\nprint(\"cipher hex =\",cipher.hex())\nprint(\"decoded =\",restored.decode())\nassert restored==plain\n",
    "steps": [
      "XOR menghasilkan 1 jika bit berbeda.",
      "Lakukan operasi per pasangan byte dengan mask yang diketahui.",
      "XOR kedua kali dengan mask sama mengembalikan data awal."
    ],
    "hint": "a^k^k=a.",
    "expected": "cipher hex = 606300\ndecoded = ARA",
    "dependency": null
  },
  {
    "id": "43",
    "title": "AES: panjang block vs key",
    "topic": "AES & DES",
    "level": "Dasar",
    "objective": "Klasifikasikan panjang key byte yang valid untuk AES dan block size.",
    "base": "# CryptoLab ARA 8.0 — Lab 43\n# Data latihan lokal / milik sendiri.\ncandidates=[8,16,20,24,32]\nblock_size=16\n\n# TODO: Klasifikasikan panjang key byte yang valid untuk AES dan block size.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 43\n# Data latihan lokal / milik sendiri.\ncandidates=[8,16,20,24,32]\nblock_size=16\n\nvalid=[x for x in candidates if x in (16,24,32)]\nprint(\"valid bytes =\",valid)\nprint(\"block bits =\",block_size*8)\nassert valid==[16,24,32]\n",
    "steps": [
      "Ukuran key AES yang valid adalah 128,192,256 bit.",
      "Konversi bit menjadi byte dengan membagi 8.",
      "Block size AES adalah 128 bit, independen dari panjang key."
    ],
    "hint": "AES-192 memakai key 24 byte, bukan block 24 byte.",
    "expected": "valid bytes = [16, 24, 32]\nblock bits = 128",
    "dependency": null
  },
  {
    "id": "44",
    "title": "PKCS#7: 29 byte",
    "topic": "AES & DES",
    "level": "Dasar",
    "objective": "Hitung padding 29 byte hingga kelipatan block AES.",
    "base": "# CryptoLab ARA 8.0 — Lab 44\n# Data latihan lokal / milik sendiri.\ndata=b\"A\"*29\nblock=16\n\n# TODO: Hitung padding 29 byte hingga kelipatan block AES.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 44\n# Data latihan lokal / milik sendiri.\ndata=b\"A\"*29\nblock=16\n\nk=block-len(data)%block\npadded=data+bytes([k])*k\nprint(\"padding =\",k,\"suffix =\",padded[-k:].hex())\nprint(\"length =\",len(padded))\nassert len(padded)==32 and padded[-3:]==b\"\\x03\"*3\n",
    "steps": [
      "Cari sisa 29 mod 16.",
      "Tambahkan k=16−sisa byte, setiap byte bernilai k.",
      "Panjang terpadding menjadi 32; IV tidak termasuk."
    ],
    "hint": "Byte padding bernilai 0x03.",
    "expected": "padding = 3 suffix = 030303\nlength = 32",
    "dependency": null
  },
  {
    "id": "45",
    "title": "PKCS#7: panjang tepat satu blok",
    "topic": "AES & DES",
    "level": "Dasar",
    "objective": "Hitung padding ketika panjang plaintext tepat 16 byte.",
    "base": "# CryptoLab ARA 8.0 — Lab 45\n# Data latihan lokal / milik sendiri.\ndata=b\"A\"*16\nblock=16\n\n# TODO: Hitung padding ketika panjang plaintext tepat 16 byte.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 45\n# Data latihan lokal / milik sendiri.\ndata=b\"A\"*16\nblock=16\n\nk=block-len(data)%block\npadded=data+bytes([k])*k\nprint(\"padding =\",k,\"total =\",len(padded))\nassert k==16 and len(padded)==32\n",
    "steps": [
      "Ketika panjang data kelipatan 16, sisanya nol.",
      "PKCS#7 tetap menambahkan satu blok penuh.",
      "Setiap padding byte bernilai 0x10, agar akhir data tidak ambigu."
    ],
    "hint": "Jangan memakai padding nol byte.",
    "expected": "padding = 16 total = 32",
    "dependency": null
  },
  {
    "id": "46",
    "title": "AES-GCM round-trip dengan key lokal",
    "topic": "AES & DES",
    "level": "Lanjutan",
    "objective": "Enkripsi dan dekripsi data latihan menggunakan generated key dan nonce unik.",
    "base": "# CryptoLab ARA 8.0 — Lab 46\n# Data latihan lokal / milik sendiri.\nfrom cryptography.hazmat.primitives.ciphers.aead import AESGCM\nimport secrets\nkey=AESGCM.generate_key(bit_length=128)\nnonce=secrets.token_bytes(12)\ndata=b\"ARA practice\"\naad=b\"local lab\"\naes=AESGCM(key)\n\n# TODO: Enkripsi dan dekripsi data latihan menggunakan generated key dan nonce unik.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 46\n# Data latihan lokal / milik sendiri.\nfrom cryptography.hazmat.primitives.ciphers.aead import AESGCM\nimport secrets\nkey=AESGCM.generate_key(bit_length=128)\nnonce=secrets.token_bytes(12)\ndata=b\"ARA practice\"\naad=b\"local lab\"\naes=AESGCM(key)\n\nct=aes.encrypt(nonce,data,aad)\nrestored=aes.decrypt(nonce,ct,aad)\nprint(\"ciphertext+tag bytes =\",len(ct))\nprint(\"roundtrip =\",restored==data)\nassert restored==data\n",
    "steps": [
      "AES-GCM memberi enkripsi terautentikasi; buat key dan nonce dengan CSPRNG.",
      "Gunakan AAD identik saat enkripsi dan dekripsi; nonce unik untuk key tersebut.",
      "Output library mencakup ciphertext dan tag 16 byte. Verifikasi tag dilakukan saat decrypt."
    ],
    "hint": "cryptography.hazmat.primitives.ciphers.aead.AESGCM.",
    "expected": "ciphertext+tag bytes = 28\nroundtrip = True",
    "dependency": "cryptography"
  },
  {
    "id": "47",
    "title": "SHA-256 digest",
    "topic": "Hash & autentikasi",
    "level": "Dasar",
    "objective": "Hitung SHA-256 dari teks ARA dan verifikasi digest.",
    "base": "# CryptoLab ARA 8.0 — Lab 47\n# Data latihan lokal / milik sendiri.\nimport hashlib\ndata=b\"ARA\"\n\n# TODO: Hitung SHA-256 dari teks ARA dan verifikasi digest.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 47\n# Data latihan lokal / milik sendiri.\nimport hashlib\ndata=b\"ARA\"\n\ndigest=hashlib.sha256(data).hexdigest()\nprint(digest)\nprint(\"hex length =\",len(digest))\nassert len(digest)==64\n",
    "steps": [
      "Encode teks ke bytes sebelum hashing.",
      "Gunakan hashlib.sha256 dan hexdigest untuk representasi hex.",
      "SHA-256 adalah 32 byte = 64 digit hex, bukan enkripsi."
    ],
    "hint": "digest() dan hexdigest() berbeda.",
    "expected": "0b6c8e4f6a69da69091aad588dfc70323c2da4b04508015dcb269ea347902128\nhex length = 64",
    "dependency": null
  },
  {
    "id": "48",
    "title": "Ukuran digest & representasi",
    "topic": "Hash & autentikasi",
    "level": "Dasar",
    "objective": "Bandingkan ukuran digest SHA-256 dan SHA-512 dalam bytes dan hex.",
    "base": "# CryptoLab ARA 8.0 — Lab 48\n# Data latihan lokal / milik sendiri.\nimport hashlib\ndata=b\"local exercise\"\n\n# TODO: Bandingkan ukuran digest SHA-256 dan SHA-512 dalam bytes dan hex.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 48\n# Data latihan lokal / milik sendiri.\nimport hashlib\ndata=b\"local exercise\"\n\nfor alg,size in [(hashlib.sha256,32),(hashlib.sha512,64)]:\n    d=alg(data).digest()\n    print(alg().name,len(d),len(d.hex()))\n    assert len(d)==size\n",
    "steps": [
      "Hash digest memiliki ukuran tetap untuk algoritma tertentu.",
      "Dua digit hex mewakili satu byte.",
      "Panjang digest menunjukkan format dan keluarga algoritma, tetapi tidak selalu cukup untuk memastikan algoritma."
    ],
    "hint": "SHA-512 memiliki 512 bit.",
    "expected": "sha256 32 64\nsha512 64 128",
    "dependency": null
  },
  {
    "id": "49",
    "title": "HMAC: verifikasi autentikasi lokal",
    "topic": "Hash & autentikasi",
    "level": "Menengah",
    "objective": "Buat tag HMAC untuk pesan dummy dengan key milik sendiri, lalu verifikasi.",
    "base": "# CryptoLab ARA 8.0 — Lab 49\n# Data latihan lokal / milik sendiri.\nimport hmac\nkey=b\"toy-key-for-ara-practice\"\ndata=b\"ARA\"\n\n# TODO: Buat tag HMAC untuk pesan dummy dengan key milik sendiri, lalu verifikasi.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 49\n# Data latihan lokal / milik sendiri.\nimport hmac\nkey=b\"toy-key-for-ara-practice\"\ndata=b\"ARA\"\n\ntag=hmac.digest(key,data,\"sha256\")\nvalid=hmac.compare_digest(tag,hmac.digest(key,data,\"sha256\"))\nchanged=hmac.compare_digest(tag,hmac.digest(key,b\"ARA!\", \"sha256\"))\nprint(\"original valid =\",valid)\nprint(\"changed valid =\",changed)\nassert valid and not changed\n",
    "steps": [
      "HMAC menggunakan secret key untuk autentikasi data; key contoh hanya untuk lab.",
      "Hitung ulang tag pada pesan yang diterima dan gunakan compare_digest.",
      "Perubahan pesan memberi tag berbeda; HMAC tidak menyembunyikan isi pesan."
    ],
    "hint": "HMAC-SHA256 menghasilkan tag 32 byte.",
    "expected": "original valid = True\nchanged valid = False",
    "dependency": null
  },
  {
    "id": "50",
    "title": "Salt dan scrypt: key derivation",
    "topic": "Hash & autentikasi",
    "level": "Menengah",
    "objective": "Tunjukkan bahwa password dummy identik dengan dua salt berbeda menghasilkan hasil derivasi berbeda.",
    "base": "# CryptoLab ARA 8.0 — Lab 50\n# Data latihan lokal / milik sendiri.\nimport hashlib\npassword=b\"only-local-demo\"\nsalt1=b\"salt-demo-1\"\nsalt2=b\"salt-demo-2\"\n\n# TODO: Tunjukkan bahwa password dummy identik dengan dua salt berbeda menghasilkan hasil derivasi berbeda.\n",
    "solver": "# CryptoLab ARA 8.0 — Lab 50\n# Data latihan lokal / milik sendiri.\nimport hashlib\npassword=b\"only-local-demo\"\nsalt1=b\"salt-demo-1\"\nsalt2=b\"salt-demo-2\"\n\na=hashlib.scrypt(password,salt=salt1,n=2**14,r=8,p=1,dklen=32)\nb=hashlib.scrypt(password,salt=salt2,n=2**14,r=8,p=1,dklen=32)\nprint(\"different derived keys =\",a!=b)\nprint(\"length =\",len(a))\nassert a!=b and len(a)==32\n",
    "steps": [
      "Password KDF dirancang dengan biaya komputasi yang dapat disetel.",
      "Salt berbeda membuat hasil derivasi berbeda walau password sama.",
      "Salt tetap pada contoh hanya untuk reproduksi; sistem nyata memakai salt unik acak dan parameter yang sesuai."
    ],
    "hint": "hashlib.scrypt tidak sama dengan SHA-256 polos.",
    "expected": "different derived keys = True\nlength = 32",
    "dependency": null
  }
];
