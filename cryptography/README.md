# CryptoLab — ARA 8.0

Website statis, tanpa backend. Bahasa Indonesia.

## Jalankan lokal
Ekstrak ZIP, lalu buka index.html. Untuk hash melalui Web Crypto, jalankan
`python -m http.server 8000` di folder tersebut, lalu buka
http://localhost:8000.

## GitHub Pages
Buat repository, upload index.html, style.css, content.js dan app.js ke root.
Di Settings > Pages, pilih Deploy from a branch, branch main dan folder /(root).
Tunggu publikasi GitHub Pages.

Materi tambahan adalah latihan umum, bukan bocoran soal final. Rekaman workshop
utuh belum bisa diperiksa. Contoh kode memakai data dan key latihan lokal.

## Hands-on 50 soal
Buka `hands-on/index.html` untuk bank soal. Ada 36 latihan RSA/matematika terkait dan 14 latihan encoding, cipher klasik, AES, serta hash. Base source code dan solver untuk setiap latihan tersedia di `hands-on/scripts/`; gunakan Python 3.9+ (sebagian latihan memerlukan `cryptography`). Semua 50 solver telah diuji dengan data lokal; konsep cryptanalysis lanjutan memakai angka toy/identitas matematika tanpa target eksternal.
