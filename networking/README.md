# Netlab — ARA 8.0 Networking Handbook

Website statis latihan Cisco Packet Tracer dalam bahasa Indonesia. Terdiri dari 28 materi, 54 blok konfigurasi / command, topologi, tabel IP, langkah praktik dan verifikasi, pencarian, serta kalkulator subnet IPv4.

## Jalankan lokal
Buka `dist/index.html` langsung di browser. Semua CSS, JS dan materi tersedia lokal. Tidak perlu npm, server, backend, API key, atau akun. Progres belajar disimpan di browser bila localStorage tersedia.

## Deploy di GitHub Pages
Untuk versi ZIP portabel, extract; file HTML, CSS, JS ada di root. Buat repo baru di GitHub, upload seluruh isi folder yang diekstrak (bukan ZIP). Di Settings > Pages pilih Deploy from a branch, branch main, folder /(root), lalu Save.
Jika memakai checkout Sites, salin isi `dist/` ke root repo GitHub terpisah; jangan upload konfigurasi internal `.openai/` pada repo GitHub.
Buka URL GitHub Pages yang dilaporkan GitHub setelah deployment.

## Belajar
Mulai dari Packet Tracer dari nol, CLI, subnetting, LAN, static route, VLAN/trunk, Router-on-a-Stick, DHCP, routing OSPF, ACL, dan lab akhir. Gunakan proyek .pkt baru untuk setiap lab kecuali tutorial menyatakan bahwa lab sebelumnya dipakai kembali.

## Batasan
Teori mengacu pada Modul OlimpIT ARA 8.0 PDF, bab jaringan (halaman cetak 100–113). Lab adalah latihan tambahan orisinal, bukan kisi-kisi resmi. Konfigurasi memakai sintaks IOS umum. Belum diuji langsung pada Cisco Packet Tracer; hasil dalam handbook adalah hasil yang diharapkan. Sesuaikan model, interface, VLAN, network, subnet dan next-hop dengan topologi. Gunakan password contoh hanya di lab sendiri, dan patuhi ketentuan lomba tentang referensi.

Pada ZIP ini, buka `index.html` langsung. Folder `configs/` menyediakan blok teks terpisah dan ringkasan konfigurasi tiap lab. `COMMANDS.txt` menggabungkan seluruh materi untuk pencarian cepat. Jangan paste gabungan itu secara keseluruhan; gunakan bagian yang cocok dengan perangkat.
