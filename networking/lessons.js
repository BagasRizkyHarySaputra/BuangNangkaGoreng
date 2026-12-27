const groups = [
 {name:'Mulai dari nol', ids:['setup','cli','osi','subnet','vlsm']},
 {name:'Switching & Routing', ids:['lan','static','rip','ospf','eigrp','vlan','trunk','roas','l3switch','stp','etherchannel']},
 {name:'Network Services', ids:['dhcp','relay','dns','nat','ipv6','serial']},
 {name:'Network Security', ids:['acl','ssh','portsecurity','security']},
 {name:'Simulasi & Troubleshooting', ids:['troubleshoot','capstone']}
];
const lessons = [];
const L = (id,title,desc,level,minutes,concept,topology,ips,steps,blocks,verify,expected,fixes,notes=[]) => lessons.push({id,title,desc,level,minutes,concept,topology,ips,steps,blocks,verify,expected,fixes,notes});
const B = (label,code,description='')=>({label,code:code.trim(),description});
L('setup','Packet Tracer dari nol','Buka workspace, pilih perangkat, sambungkan kabel, dan uji koneksi.','Dasar','8 menit',
[['Apa itu Packet Tracer?','Simulator jaringan Cisco. Kamu dapat mencoba konfigurasi di jaringan virtual tanpa perangkat fisik.'],['Perangkat yang dipakai','PC-PT, Server-PT, Switch 2960, Router 2911 (GigabitEthernet0/0, 0/1, 0/2), atau router lain yang tersedia. Nama port dapat berbeda.']],
'PC0 ── Fa0/1 [SW1 2960] Fa0/2 ── PC1',
[['PC0','FastEthernet0','192.168.1.10','/24','—'],['PC1','FastEthernet0','192.168.1.11','/24','—']],
['Buka Packet Tracer → pilih Logical workspace. Letakkan dua PC dan satu switch 2960 dari panel perangkat bawah.','Klik Connections (ikon petir) → Automatically Choose Connection Type, atau Copper Straight-Through untuk PC ke switch. Hubungkan PC0 ke Fa0/1 dan PC1 ke Fa0/2.','Klik tiap PC → Desktop → IP Configuration → Static; isi IPv4 dan subnet mask sesuai tabel. Gateway boleh dikosongkan pada lab satu LAN ini.','Tunggu port hijau. PC0 → Desktop → Command Prompt; ketik ping ke PC1.','Klik Simulation, pilih filter ARP dan ICMP, jalankan ping atau gunakan Add Simple PDU untuk melihat paket lewat switch. Kembali ke Realtime.','File → Save As untuk menyimpan proyek .pkt.'],
[B('PC0 · Command Prompt',`ipconfig
ping 192.168.1.11`,'Command PC, bukan Cisco IOS.')],
['PC1: ping 192.168.1.10','SW1: show mac address-table (dari mode privileged EXEC)'],
'Ping antar-PC berhasil. Ping pertama bisa timeout saat ARP mencari MAC tujuan.',
['Merah: pastikan port benar, perangkat menyala, kabel terhubung.','Oranye pada switch: tunggu STP selesai.','Ping gagal: IP harus beda tetapi network dan mask sama.'],
['Untuk router, buka tab CLI. Jika muncul Continue with configuration dialog? pilih no, lalu Enter. Jangan menyalin prompt Router# ke CLI.']);
L('cli','Mode CLI & konfigurasi dasar','Pahami prompt IOS, hostname, password console dan penyimpanan.','Dasar','10 menit',
[['Mode user EXEC','Router> untuk perintah terbatas. Ketik enable menuju Router#.'],['Privileged EXEC','Router# untuk verifikasi, menyimpan, dan masuk konfigurasi.'],['Global config','Router(config)# untuk mengubah konfigurasi. Mode config-if, config-router dan config-line mengatur komponen tertentu.']],
'PC / console ── [R1]',
[],['Klik router → tab CLI. Tekan Enter jika diminta.','Masuk privileged mode dengan enable, lalu configure terminal.','Salin blok dasar berikut (tanpa prompt). Ketik password lab yang kamu tentukan sendiri jika diperlukan.','Simpan dan periksa konfigurasi. Ketika muncul Destination filename [startup-config]?, tekan Enter.'],
[B('R1 · konfigurasi dasar',`enable
configure terminal
hostname R1
no ip domain-lookup
enable secret LabEnable-2026!
line console 0
 password LabConsole-2026!
 login
 logging synchronous
 exit
end
copy running-config startup-config`,'Password contoh hanya untuk simulasi. Ganti pada praktik nyata.') ,B('Navigasi IOS',`enable
configure terminal
interface gigabitEthernet0/0
 exit
end
show ip interface brief
show running-config`)],
['show running-config','show startup-config','show ip interface brief'],
'Prompt berubah R1; konfigurasi running-config disalin ke startup-config.',
['% Invalid input detected: periksa mode prompt, nama interface dan sintaks.','Jika salah mode: exit mundur satu tingkat, end langsung kembali ke #.','Tekan Tab untuk melengkapi command dan ? untuk bantuan sesuai mode.'],
['Singkatan umum: en, conf t, int g0/0, sh ip int br, wr (jika didukung). Gunakan bentuk penuh ketika belajar.','do show ip interface brief dapat dipakai dari mode konfigurasi jika IOS mendukung.']);
L('osi','OSI, TCP/IP & perangkat','Kenali layer, protokol, MAC, IP, ARP, dan gateway.','Dasar','8 menit',
[['Layer 7–5','Application: HTTP/DNS/SMTP; Presentation: format/enkripsi; Session: pengelolaan sesi.'],['Layer 4','TCP/UDP; port, segmen/datagram. TCP andal dan berorientasi koneksi; UDP tanpa jaminan pengiriman bawaan.'],['Layer 3','IP dan routing; paket. Router memilih jalur berdasarkan IP tujuan.'],['Layer 2','Ethernet, MAC, frame, VLAN. Switch belajar source MAC.'],['Layer 1','Bit, kabel, sinyal, konektor.'],['ARP & gateway','ARP memetakan IPv4 ke MAC di LAN. Untuk network lain, host mengirim frame ke MAC default gateway.']],
'PC A ── [Switch L2] ── [Router L3] ── Network lain',
[],['Buat lab LAN dasar. Jalankan ping, lihat mode Simulation filter ARP dan ICMP.','Perhatikan ARP request broadcast lalu reply, disusul ICMP echo request dan reply.','Lacak IP sumber/tujuan dan MAC sumber/tujuan; MAC berubah per lintasan routed, IP umumnya tetap (kecuali NAT).'],
[B('PC / router · pemeriksaan',`arp -a
ping 192.168.1.11`,'Pada PC Command Prompt. Pada router: show arp.'),B('Switch · tabel MAC',`enable
show mac address-table`)],
['L2: show mac address-table','L3: show ip route','L1: show interfaces'],
'Kamu bisa menjelaskan perangkat, alamat, dan data unit tiap layer.',
['Switch bukan router: VLAN berbeda butuh perangkat L3.','Ping tidak membuktikan HTTP/DNS berjalan.','Tidak semua protokol cocok persis hanya satu layer.']);
L('subnet','IPv4 & subnetting','Hitung network, broadcast, host range, mask, wildcard secara cepat.','Wajib','15 menit',
[['Rumus','Host bits = 32−prefix; alamat = 2^hostbits; host biasa = alamat−2 (untuk /0–/30). /31 point-to-point dan /32 host route punya aturan khusus.'],['Block size','Pada oktet mask yang tidak 255 atau 0, block = 256−nilai mask. Cari kelipatan block terbesar ≤ oktet IP.'],['Contoh','192.168.10.77/26 → mask 255.255.255.192, block 64; network .64, broadcast .127, usable .65–.126, wildcard 0.0.0.63.']],
'',[],['Tentukan prefix dari soal. Contoh /27 berarti 5 host bits.','2^5 = 32 alamat, 30 host normal. Mask 255.255.255.224; block 32.','Untuk 192.168.1.70/27: kelipatan 32 di bawah 70 adalah 64, sehingga network 192.168.1.64.','Broadcast adalah .95; host .65 sampai .94; wildcard .31.','Gunakan kalkulator subnet di Tools untuk mengecek latihanmu.'],
[B('Tabel cepat /24–/32',`Prefix  Mask akhir   Block   Host biasa
/24     0            256     254
/25     128          128     126
/26     192          64      62
/27     224          32      30
/28     240          16      14
/29     248          8       6
/30     252          4       2
/31     254          2       P2P: 2
/32     255          1       Host route`,'Tabel berlaku pada oktet terakhir untuk prefix tersebut.')],
['Coba 10.0.0.18/28 → network 10.0.0.16, broadcast 10.0.0.31.','Coba 172.16.5.200/23 → network 172.16.4.0, broadcast 172.16.5.255.'],
'Jangan gunakan network atau broadcast sebagai alamat host pada subnet biasa.',
['Wildcard = 255−mask pada setiap oktet, bukan mask subnet.','Jika /23 atau /20, hitung block di oktet ketiga, bukan terakhir.','Cek IP gateway termasuk subnet yang sama.']);
L('vlsm','VLSM & CIDR','Bagi satu blok menjadi subnet sesuai kebutuhan host, tanpa overlap.','Wajib','12 menit',
[['VLSM','Alokasi dari kebutuhan terbesar ke terkecil; pilih prefix terkecil yang masih cukup host.'],['CIDR','Prefix menentukan jumlah bit network; agregasi hanya jika blok sejajar, berurutan, dan ukuran sesuai.']],
'', [['LAN A (60 host)','Network','192.168.50.0','/26','192.168.50.1'],['LAN B (28 host)','Network','192.168.50.64','/27','192.168.50.65'],['LAN C (12 host)','Network','192.168.50.96','/28','192.168.50.97'],['Transit (2 host)','Network','192.168.50.112','/30','—']],
['Mulai dari 192.168.50.0/24. Urutkan host 60, 28, 12, 2.','60+2 ≤ 64 → /26 (.0–.63). Host .1–.62.','28+2 ≤ 32 → /27 (.64–.95). Host .65–.94.','12+2 ≤ 16 → /28 (.96–.111). Host .97–.110.','2+2 = 4 → /30 (.112–.115). Host .113–.114.','Pastikan tidak ada overlap dan gateway ikut menghabiskan satu alamat usable.'],
[B('Mask & wildcard VLSM',`LAN A: 255.255.255.192 | 0.0.0.63
LAN B: 255.255.255.224 | 0.0.0.31
LAN C: 255.255.255.240 | 0.0.0.15
Transit: 255.255.255.252 | 0.0.0.3`)],
['192.168.1.0/25 + 192.168.1.128/25 → 192.168.1.0/24.','Gunakan kalkulator subnet untuk memeriksa tiap blok.'],
'Alokasi 4 subnet valid; sisa .116–.255 masih dapat dibagi sesuai alignment.',
['Jangan mengalokasikan /26 yang mulai dari .32; harus sesuai boundary 64.','Jangan hanya memakai jumlah PC jika gateway dan server juga perlu alamat.']);
L('lan','IP router, switch & PC','Konfigurasi satu LAN lengkap, management IP switch, default gateway.','Wajib','10 menit',
[['Router interface','Interface L3 memiliki IP gateway dan harus no shutdown.'],['Switch L2','IP SVI VLAN 1 untuk manajemen, bukan routing antar host.']],
'PC-A ── Fa0/1 [SW1] Gi0/1 ── G0/0 [R1]',
[['R1','G0/0','192.168.10.1','/24','—'],['SW1','VLAN 1','192.168.10.2','/24','192.168.10.1'],['PC-A','Fa0','192.168.10.10','/24','192.168.10.1']],
['Sambungkan PC ke switch dan switch ke R1; gunakan kabel otomatis.','Konfigurasi IP pada R1 terlebih dahulu; pastikan nama port cocok.','Atur management IP SW1 (VLAN 1 digunakan untuk lab awal).','PC-A → Desktop → IP Configuration → Static; isi IP, mask, gateway.'],
[B('R1 · gateway',`enable
conf t
hostname R1
interface g0/0
 ip address 192.168.10.1 255.255.255.0
 no shutdown
end
copy running-config startup-config`),B('SW1 · management',`enable
conf t
hostname SW1
interface vlan 1
 ip address 192.168.10.2 255.255.255.0
 no shutdown
exit
ip default-gateway 192.168.10.1
end
copy running-config startup-config`),B('PC-A · test',`ipconfig
ping 192.168.10.1
ping 192.168.10.2`)],
['R1: show ip interface brief','SW1: show ip interface brief','PC: ping gateway'],
'R1 G0/0 up/up; PC bisa ping router dan switch.',
['SVI down: minimal satu port aktif harus menjadi anggota VLAN tersebut.','Administratively down: masuk interface lalu no shutdown.','Gateway tidak diperlukan untuk ping LAN sendiri tetapi diperlukan menuju subnet lain.']);
L('static','Static routing & default route','Dua LAN berbeda terhubung melalui dua router.','Wajib','15 menit',
[['Static route','ip route NETWORK MASK NEXT-HOP; network tujuan harus network address, bukan IP host. Next hop adalah IP router tetangga yang dapat dijangkau.'],['Return path','Rute pulang wajib ada; ping request sampai bukan berarti reply bisa kembali.'],['Default route','0.0.0.0 0.0.0.0 dipakai jika tidak ada rute yang lebih spesifik.']],
'PC-A ─ SW1 ─ G0/0 R1 G0/1 ── G0/1 R2 G0/0 ─ SW2 ─ PC-B',
[['R1','G0/0','192.168.10.1','/24','—'],['R1','G0/1','10.0.0.1','/30','—'],['R2','G0/1','10.0.0.2','/30','—'],['R2','G0/0','192.168.20.1','/24','—'],['PC-A','Fa0','192.168.10.10','/24','192.168.10.1'],['PC-B','Fa0','192.168.20.10','/24','192.168.20.1']],
['Bangun topologi dua router 2911, dua switch 2960, dua PC.','Isi IP PC sesuai tabel. LAN /24, transit /30 (mask 255.255.255.252).','Paste konfigurasi masing-masing router. Pastikan semua link up.','Ping tetangga 10.0.0.2 dari R1, lalu PC-A ke PC-B.'],
[B('R1 · LAN + transit + route',`enable
conf t
hostname R1
interface g0/0
 ip address 192.168.10.1 255.255.255.0
 no shutdown
exit
interface g0/1
 ip address 10.0.0.1 255.255.255.252
 no shutdown
exit
ip route 192.168.20.0 255.255.255.0 10.0.0.2
end
copy running-config startup-config`),B('R2 · LAN + transit + route',`enable
conf t
hostname R2
interface g0/0
 ip address 192.168.20.1 255.255.255.0
 no shutdown
exit
interface g0/1
 ip address 10.0.0.2 255.255.255.252
 no shutdown
exit
ip route 192.168.10.0 255.255.255.0 10.0.0.1
end
copy running-config startup-config`),B('Alternatif R1 · default route',`enable
conf t
no ip route 192.168.20.0 255.255.255.0 10.0.0.2
ip route 0.0.0.0 0.0.0.0 10.0.0.2
end`,'Alternatif jika R2 adalah satu-satunya jalur keluar; bukan wajib ditambahkan. R2 tetap butuh rute balik.')],
['show ip route','show ip interface brief','PC-A: ping 192.168.20.10','PC-A: tracert 192.168.20.10'],
'Rute S menuju LAN remote terlihat; ping kedua arah berhasil.',
['Network tujuan salah: gunakan 192.168.20.0, bukan .10.','Next-hop harus IP antarmuka tetangga.','Cek rute balik, IP dan mask di kedua PC.']);
L('rip','RIPv2','Routing dinamis dengan metrik hop count.','Menengah','10 menit',
[['RIPv2','Distance-vector, hop count maksimal 15; 16 dianggap unreachable. RIPv2 mendukung VLSM.'],['Network statement RIP','Cisco IOS RIP menggunakan major network; 10.0.0.0 untuk jaringan transit 10/8. no auto-summary menghindari summary classful.']],
'LAN10 ─ R1 G0/1 ── 10.0.0.0/30 ── G0/1 R2 ─ LAN20',
[],['Gunakan topologi dan IP lab Static Routing. Jika sebelumnya membuat default route, hapus juga default static itu (no ip route 0.0.0.0 0.0.0.0 10.0.0.2).','Hapus static route dan aktifkan RIPv2 di kedua router.','Tunggu pertukaran routing; passive-interface ke LAN menghindari pengiriman update ke PC.'],
[B('R1 · RIP',`enable
conf t
no ip route 192.168.20.0 255.255.255.0 10.0.0.2
router rip
 version 2
 no auto-summary
 network 10.0.0.0
 network 192.168.10.0
 passive-interface g0/0
end
copy running-config startup-config`),B('R2 · RIP',`enable
conf t
no ip route 192.168.10.0 255.255.255.0 10.0.0.1
router rip
 version 2
 no auto-summary
 network 10.0.0.0
 network 192.168.20.0
 passive-interface g0/0
end
copy running-config startup-config`)],
['show ip protocols','show ip route rip','show ip route','ping 192.168.20.10 (dari PC-A)'],
'R menunjukkan rute RIP; administrative distance default 120.',
['Jika static route masih ada, rute static dengan AD 1 lebih dipilih untuk prefix sama.','Pastikan RIP aktif di kedua interface transit dan passive tidak dipasang pada transit.']);
L('ospf','OSPF single-area','Bangun adjacency dan pertukaran route di area 0.','Wajib','12 menit',
[['OSPF','Link-state routing; metrik cost, AD default 110. Router bertukar informasi link dan membangun shortest path.'],['Network statement','Memilih interface lokal berdasarkan network + wildcard, lalu menempatkannya ke area. Process ID lokal; tidak harus sama antar-router.']],
'LAN10 ─ R1 G0/1 ── 10.0.0.0/30 ── G0/1 R2 ─ LAN20',
[],['Gunakan topologi Static Routing (dua router). Hapus static/default route dan routing protocol lain dari eksperimen sebelumnya.','Wildcard /24 = 0.0.0.255, /30 = 0.0.0.3.','Set router-id berbeda, aktifkan OSPF area 0 pada LAN dan transit. Passive-interface di LAN tetap mengiklankan jaringan LAN.'],
[B('R1 · OSPF',`enable
conf t
no router rip
no ip route 192.168.20.0 255.255.255.0 10.0.0.2
router ospf 1
 router-id 1.1.1.1
 network 192.168.10.0 0.0.0.255 area 0
 network 10.0.0.0 0.0.0.3 area 0
 passive-interface g0/0
end
copy running-config startup-config`),B('R2 · OSPF',`enable
conf t
no router rip
no ip route 192.168.10.0 255.255.255.0 10.0.0.1
router ospf 1
 router-id 2.2.2.2
 network 192.168.20.0 0.0.0.255 area 0
 network 10.0.0.0 0.0.0.3 area 0
 passive-interface g0/0
end
copy running-config startup-config`)],
['show ip ospf neighbor','show ip route ospf','show ip protocols','PC-A: ping 192.168.20.10'],
'Neighbor FULL dan rute O muncul untuk LAN remote.',
['Tidak ada neighbor: cek IP/mask transit, area sama, router-id unik, passive-interface dan timer.','Satu sisi belum menjalankan OSPF atau wildcard tidak mencakup IP interface.','Static route dengan prefix sama akan lebih dipilih apabila masih ada.']);
L('eigrp','EIGRP IPv4','Routing dinamis Cisco berbasis DUAL.','Tambahan','10 menit',
[['EIGRP','Advanced distance-vector; default metrik memakai bandwidth dan delay, AD internal 90. AS number antar-router harus sama untuk classic EIGRP.']],
'LAN10 ─ R1 ── 10.0.0.0/30 ── R2 ─ LAN20',[],
['Gunakan topologi dua router Static Routing yang interface-nya sudah dikonfigurasi.','Hapus static/default route serta protokol RIP/OSPF sebelumnya.','Jalankan classic EIGRP AS 100 pada dua router; LAN dibuat passive.'],
[B('R1 · EIGRP',`enable
conf t
no router ospf 1
no router rip
no ip route 192.168.20.0 255.255.255.0 10.0.0.2
router eigrp 100
 network 10.0.0.0 0.0.0.3
 network 192.168.10.0 0.0.0.255
 no auto-summary
 passive-interface g0/0
end
copy running-config startup-config`),B('R2 · EIGRP',`enable
conf t
no router ospf 1
no router rip
no ip route 192.168.10.0 255.255.255.0 10.0.0.1
router eigrp 100
 network 10.0.0.0 0.0.0.3
 network 192.168.20.0 0.0.0.255
 no auto-summary
 passive-interface g0/0
end
copy running-config startup-config`)],
['show ip eigrp neighbors','show ip route eigrp','show ip protocols'],
'D route menuju LAN lawan dan neighbor aktif.',
['Pastikan AS number sama, subnet transit sama, interface tidak passive.','Model IOS tertentu tidak mendukung semua fitur; gunakan router yang mendukung EIGRP.']);
L('vlan','VLAN & access port','Pisahkan broadcast domain pada satu switch.','Wajib','12 menit',
[['VLAN','Segmentasi logis L2. Access port mengirim dan menerima frame biasa untuk satu VLAN.'],['Inter-VLAN','Untuk komunikasi VLAN berbeda, diperlukan router atau multilayer switch.']],
'PC-A Fa0/1 ─┐                    ┌─ Fa0/3 PC-C\n             ├── [SW1 2960] ────┤\nPC-B Fa0/2 ─┘                    └─ Fa0/4 PC-D',
[['PC-A','SW1 Fa0/1 · VLAN10','192.168.10.10','/24','—'],['PC-B','SW1 Fa0/2 · VLAN10','192.168.10.11','/24','—'],['PC-C','SW1 Fa0/3 · VLAN20','192.168.20.10','/24','—'],['PC-D','SW1 Fa0/4 · VLAN20','192.168.20.11','/24','—']],
['Pasang empat PC ke SW1 sesuai tabel. Atur IP PC.','Buat VLAN 10 dan 20. Assign port access sesuai kelompok.','Uji ping dalam VLAN lalu lintas antar-VLAN.'],
[B('SW1 · VLAN + access ports',`enable
conf t
hostname SW1
vlan 10
 name SISWA
exit
vlan 20
 name GURU
exit
interface range fa0/1 - 2
 switchport mode access
 switchport access vlan 10
exit
interface range fa0/3 - 4
 switchport mode access
 switchport access vlan 20
exit
end
copy running-config startup-config`)],
['show vlan brief','show interfaces fa0/1 switchport','PC-A: ping 192.168.10.11 (berhasil)','PC-A: ping 192.168.20.10 (gagal tanpa routing)'],
'VLAN10 dan 20 terpisah sesuai port; ping dalam VLAN berhasil.',
['Port tidak muncul di VLAN yang benar: cek interface range dan access vlan.','VLAN berbeda gagal ping adalah hasil yang benar tanpa L3.']);
L('trunk','Trunk antar-switch','Bawa beberapa VLAN melalui satu link 802.1Q.','Wajib','12 menit',
[['Trunk','Link membawa frame beberapa VLAN (bertanda 802.1Q, native VLAN biasanya untagged).'],['Allowed list','Harus mengizinkan VLAN yang diperlukan pada kedua sisi.']],
'PC-A VLAN10 ─ Fa0/1 SW1 Gi0/1 ═══ Gi0/1 SW2 Fa0/1 ─ PC-B VLAN10\nPC-C VLAN20 ─ Fa0/2       trunk           Fa0/2 ─ PC-D VLAN20',
[['PC-A','SW1 Fa0/1','192.168.10.10','/24','—'],['PC-B','SW2 Fa0/1','192.168.10.11','/24','—'],['PC-C','SW1 Fa0/2','192.168.20.10','/24','—'],['PC-D','SW2 Fa0/2','192.168.20.11','/24','—']],
['Hubungkan dua switch melalui Gi0/1. Letakkan satu PC VLAN10 dan satu VLAN20 pada setiap switch.','Buat VLAN 10, 20 dan access port pada kedua switch.','Konfigurasi trunk pada Gi0/1 di kedua sisi.'],
[B('SW1 dan SW2 · paste terpisah di masing-masing',`enable
conf t
vlan 10
 name SISWA
exit
vlan 20
 name GURU
exit
interface fa0/1
 switchport mode access
 switchport access vlan 10
exit
interface fa0/2
 switchport mode access
 switchport access vlan 20
exit
interface gi0/1
 switchport mode trunk
 switchport trunk allowed vlan 10,20
exit
end
copy running-config startup-config`)],
['show interfaces trunk','show vlan brief','PC-A: ping 192.168.10.11','PC-C: ping 192.168.20.11'],
'Link trunk aktif, anggota VLAN yang sama antar-switch dapat berkomunikasi.',
['2960 memakai 802.1Q tetap; switchport trunk encapsulation dot1q biasanya tidak tersedia.','Cek allowed list dan native VLAN konsisten.','Trunk port tidak ditampilkan sebagai access member di show vlan brief.']);
L('roas','Inter-VLAN: Router-on-a-Stick','Router 1 port fisik, 2 subinterface sebagai gateway VLAN.','Wajib','15 menit',
[['802.1Q subinterface','Setiap subinterface menyandang VLAN tag dan IP gateway. Interface fisik tanpa IP, tetapi aktif.']],
'PC-A VLAN10 ─ Fa0/1 [SW1] Gi0/1 ═══ G0/0 [R1]\nPC-B VLAN20 ─ Fa0/2           trunk       G0/0.10 & .20',
[['R1','G0/0.10','192.168.10.1','/24','—'],['R1','G0/0.20','192.168.20.1','/24','—'],['PC-A','SW1 Fa0/1','192.168.10.10','/24','192.168.10.1'],['PC-B','SW1 Fa0/2','192.168.20.10','/24','192.168.20.1']],
['Buat topologi baru, 1 router 2911, 1 switch 2960, 2 PC.','Atur switch: dua access VLAN, satu trunk ke router.','Aktifkan port fisik router dan buat subinterface sesuai VLAN.','Isi gateway PC sesuai VLAN masing-masing.'],
[B('SW1 · access + trunk',`enable
conf t
hostname SW1
vlan 10
 name SISWA
exit
vlan 20
 name GURU
exit
interface fa0/1
 switchport mode access
 switchport access vlan 10
exit
interface fa0/2
 switchport mode access
 switchport access vlan 20
exit
interface gi0/1
 switchport mode trunk
 switchport trunk allowed vlan 10,20
end
copy running-config startup-config`),B('R1 · gateway per VLAN',`enable
conf t
hostname R1
interface g0/0
 no ip address
 no shutdown
exit
interface g0/0.10
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.0
exit
interface g0/0.20
 encapsulation dot1Q 20
 ip address 192.168.20.1 255.255.255.0
exit
end
copy running-config startup-config`)],
['SW1: show interfaces trunk','R1: show ip interface brief','R1: show ip route','PC-A: ping 192.168.20.10'],
'R1 memiliki connected route ke dua VLAN; ping antar-VLAN berhasil.',
['Dot1Q ID harus sama dengan VLAN pada switch.','Jika port fisik G0/0 down, subinterface ikut down.','Default gateway harus gateway dari VLAN PC, bukan VLAN lain.']);
L('l3switch','Inter-VLAN: multilayer switch','Routing menggunakan SVI di Catalyst 3560/3650.','Menengah','10 menit',
[['SVI','interface vlan ID adalah interface virtual L3. ip routing mengaktifkan forwarding antar subnet pada switch L3.']],
'PC-A VLAN10 ─ Fa0/1 [MLS 3560] Fa0/2 ─ PC-B VLAN20',
[['MLS','VLAN10','192.168.10.1','/24','—'],['MLS','VLAN20','192.168.20.1','/24','—'],['PC-A','Fa0/1','192.168.10.10','/24','192.168.10.1'],['PC-B','Fa0/2','192.168.20.10','/24','192.168.20.1']],
['Gunakan multilayer switch 3560 (bukan 2960). Cabling dan IP PC sesuai tabel.','Buat VLAN/access port dan SVI. Aktifkan ip routing.'],
[B('MLS · konfigurasi',`enable
conf t
hostname MLS
ip routing
vlan 10
 name SISWA
exit
vlan 20
 name GURU
exit
interface fa0/1
 switchport mode access
 switchport access vlan 10
exit
interface fa0/2
 switchport mode access
 switchport access vlan 20
exit
interface vlan 10
 ip address 192.168.10.1 255.255.255.0
 no shutdown
exit
interface vlan 20
 ip address 192.168.20.1 255.255.255.0
 no shutdown
end
copy running-config startup-config`)],
['show ip interface brief','show ip route','show vlan brief','PC-A: ping 192.168.20.10'],
'Kedua SVI up/up dan kedua network directly connected.',
['SVI butuh port aktif di VLAN tersebut.','2960 umumnya tidak mendukung ip routing seperti 3560.']);
L('stp','STP & Rapid PVST+','Cegah loop switching dan pilih root bridge.','Menengah','10 menit',
[['STP','Memblokir jalur L2 redundan agar tidak terjadi loop/broadcast storm. Bridge ID terendah menjadi root; nilai priority rendah lebih disukai.'],['PortFast / BPDU Guard','Untuk access port menuju end device, bukan link antar-switch. BPDU Guard melindungi port edge dari BPDU tak terduga.']],
'          SW1 (root)\n         ╱          ╲\n       SW2 ───────── SW3',
[],['Buat tiga switch 2960 dengan link segitiga. Gunakan Fa0/23–24 atau Gi0/1–2 sesuai perangkat.','Untuk lab ini gunakan VLAN 1 dan mode Rapid PVST+ pada semua switch jika didukung.','Pilih SW1 sebagai root untuk VLAN 1; SW2 secondary.','Tunggu konvergensi, periksa port forwarding dan alternate/blocking.'],
[B('Semua switch · mode',`enable
conf t
spanning-tree mode rapid-pvst
end`),B('SW1 · root',`enable
conf t
spanning-tree vlan 1 root primary
end
copy running-config startup-config`),B('SW2 · secondary',`enable
conf t
spanning-tree vlan 1 root secondary
end
copy running-config startup-config`),B('Port end device saja · opsional',`enable
conf t
interface fa0/1
 switchport mode access
 spanning-tree portfast
 spanning-tree bpduguard enable
end`,'Gunakan hanya jika Fa0/1 terhubung PC, bukan switch.')],
['show spanning-tree vlan 1','show spanning-tree summary'],
'SW1 root, satu jalur redundan non-forwarding; putus salah satu link dan amati reconvergence.',
['Jangan menonaktifkan STP untuk mengatasi port oranye.','PortFast tidak boleh digunakan pada link switch-to-switch biasa.','Jika rapid-pvst tidak tersedia, gunakan PVST default.']);
L('etherchannel','EtherChannel LACP','Gabungkan dua link menjadi satu port-channel logis.','Menengah','12 menit',
[['LACP','Standar agregasi link; active memulai negosiasi, passive merespons. Active-active bekerja.'],['Syarat','Semua member harus kompatibel: speed/duplex, access/trunk, allowed VLAN, native VLAN.']],
'SW1 Gi0/1 ═════════ Gi0/1 SW2\n    Gi0/2 ═════════ Gi0/2\n        Port-channel 1',
[],['Buat topologi dua switch 2960, pasang dua kabel Gi0/1 ke Gi0/1 dan Gi0/2 ke Gi0/2.','Buat VLAN 10 dan 20 pada kedua switch.','Paste konfigurasi yang sama ke kedua switch.','Jika port pernah dikonfigurasi berbeda, samakan konfigurasinya sebelum bundling.'],
[B('SW1 dan SW2 · LACP trunk',`enable
conf t
vlan 10
exit
vlan 20
exit
interface range gi0/1 - 2
 switchport mode trunk
 switchport trunk allowed vlan 10,20
 channel-group 1 mode active
exit
interface port-channel 1
 switchport mode trunk
 switchport trunk allowed vlan 10,20
end
copy running-config startup-config`)],
['show etherchannel summary','show interfaces trunk','show spanning-tree'],
'Po1 berstatus SU (Layer 2, in use) dan member P (bundled), tergantung output IOS.',
['Mode passive pada kedua ujung tidak membentuk channel.','Cek konfigurasi trunk kedua sisi dan jenis port; jangan campur port tak kompatibel.']);
L('dhcp','DHCP server di router','Otomatis berikan IP, mask, gateway, DNS kepada klien.','Wajib','12 menit',
[['DHCP','DORA: Discover, Offer, Request, Acknowledge; server menyewakan alamat.'],['Excluded address','Alokasi statis untuk router/server harus dikeluarkan dari pool. DHCP pool network harus sesuai jaringan klien.']],
'PC-A ── [SW1] ── G0/0 [R1 · DHCP]',
[['R1','G0/0','192.168.10.1','/24','—'],['PC-A','Fa0','DHCP (.21–.254)','/24','192.168.10.1']],
['Gunakan topologi satu LAN. Konfigurasi R1 dengan IP gateway.','Reserve .1–.20; buat pool LAN10. DNS contoh 8.8.8.8 tidak berarti internet tersedia di simulator.','PC → Desktop → IP Configuration → DHCP.'],
[B('R1 · interface + DHCP',`enable
conf t
hostname R1
interface g0/0
 ip address 192.168.10.1 255.255.255.0
 no shutdown
exit
service dhcp
ip dhcp excluded-address 192.168.10.1 192.168.10.20
ip dhcp pool LAN10
 network 192.168.10.0 255.255.255.0
 default-router 192.168.10.1
 dns-server 8.8.8.8
exit
end
copy running-config startup-config`)],
['show ip dhcp binding','show ip dhcp pool','PC: ipconfig /all','PC: ping 192.168.10.1'],
'PC mendapat alamat dari pool, gateway 192.168.10.1.',
['PC masih 169.254.x.x/0.0.0.0: cek link dan DHCP mode.','Jika DHCP di jaringan lain, perlu relay.','Jangan eksklusi seluruh rentang atau mencampur pool subnet.']);
L('relay','DHCP relay (ip helper-address)','DHCP terpusat untuk LAN yang berbeda subnet.','Menengah','15 menit',
[['DHCP relay','DHCP broadcast normal tidak melewati router. ip helper-address di interface yang menerima broadcast klien meneruskan DHCP ke server.']],
'PC-A ─ SW1 ─ G0/0 R1 G0/1 ═══ G0/1 R2 (DHCP server)',
[['R1','G0/0','192.168.10.1','/24','—'],['R1','G0/1','10.0.0.1','/30','—'],['R2','G0/1','10.0.0.2','/30','—'],['PC-A','Fa0','DHCP','/24','192.168.10.1']],
['Buat topologi atau pakai dua router dari lab Static, dengan LAN10 pada R1. Jangan aktifkan DHCP lokal R1 untuk LAN10.','R1 menangkap DHCP broadcast dari klien di G0/0; R2 membalas lewat rute ke LAN10.','Ubah PC menjadi DHCP.'],
[B('R1 · gateway, transit, relay',`enable
conf t
interface g0/0
 ip address 192.168.10.1 255.255.255.0
 ip helper-address 10.0.0.2
 no shutdown
exit
interface g0/1
 ip address 10.0.0.1 255.255.255.252
 no shutdown
exit
end`),B('R2 · DHCP + route balik',`enable
conf t
interface g0/1
 ip address 10.0.0.2 255.255.255.252
 no shutdown
exit
ip route 192.168.10.0 255.255.255.0 10.0.0.1
service dhcp
ip dhcp excluded-address 192.168.10.1 192.168.10.20
ip dhcp pool REMOTE10
 network 192.168.10.0 255.255.255.0
 default-router 192.168.10.1
exit
end
copy running-config startup-config`)],
['R2: show ip dhcp binding','R1: show running-config','PC: ipconfig /all'],
'Alamat DHCP berasal dari R2 walaupun client ada di LAN R1.',
['Helper ada di sisi klien, bukan transit.','Pastikan server DHCP punya route balik ke network klien.']);
L('dns','DNS, HTTP & server Packet Tracer','Konfigurasi layanan Server-PT melalui GUI, lalu uji dari PC.','Wajib','10 menit',
[['DNS','Nama host → IP melalui record A. DNS server harus bisa diakses klien.'],['HTTP','Web server biasanya port TCP 80; HTTPS port TCP 443 jika layanan tersedia.']],
'PC-A ── SW1 ── Server-PT',
[['Server','Fa0','192.168.10.5','/24','—'],['PC-A','Fa0','192.168.10.10','/24','—']],
['Sambungkan PC dan Server-PT ke satu switch. Server → Desktop → IP Configuration: isi 192.168.10.5/24.','Server → Services → DNS → On. Tambahkan record A: lab.example, address 192.168.10.5 → Add.','Server → Services → HTTP → On. Bisa edit index.html untuk halaman uji.','PC → Desktop → IP Configuration: isi 192.168.10.10/24 dan DNS server 192.168.10.5. Gateway kosong untuk satu LAN.','PC → Desktop → Web Browser → http://lab.example.'],
[B('PC-A · pengujian',`ipconfig /all
ping 192.168.10.5
ping lab.example
nslookup lab.example`,'nslookup bila tersedia di versi Packet Tracer.')],
['Web browser: http://192.168.10.5','Web browser: http://lab.example'],
'Nama lab.example resolve ke 192.168.10.5 dan halaman HTTP tampil.',
['IP bisa di-ping tapi nama gagal: cek DNS On, record dan konfigurasi DNS PC.','Nama resolve tapi website gagal: periksa Services > HTTP.','Jika berbeda subnet, set gateway dan routing.']);
L('nat','NAT overload / PAT','Terjemahkan banyak IP privat menjadi IP WAN router.','Wajib','15 menit',
[['NAT','Mengubah alamat IP. PAT menggunakan port/identifier sehingga banyak sesi memakai satu IP luar.'],['Inside/outside','Tandai interface LAN dan WAN, definisikan sumber yang diterjemahkan. ACL pada NAT ini memilih trafik, bukan firewall.']],
'PC-A ─ SW1 ─ G0/0 EDGE G0/1 ═══ G0/0 ISP G0/1 ─ Server-PT',
[['EDGE','G0/0','192.168.10.1','/24','—'],['EDGE','G0/1','203.0.113.2','/30','—'],['ISP','G0/0','203.0.113.1','/30','—'],['ISP','G0/1','198.51.100.1','/24','—'],['Server','Fa0','198.51.100.10','/24','198.51.100.1'],['PC-A','Fa0','192.168.10.10','/24','192.168.10.1']],
['Buat jaringan WAN simulasi; IP dokumentasi bukan internet sungguhan.','Konfigurasi gateway dan WAN EDGE, default route ke ISP.','Atur ISP dan Server-PT, nyalakan HTTP jika ingin tes web.','Dari PC-A ping atau akses server; cek NAT translations segera setelah menghasilkan trafik.'],
[B('EDGE · PAT',`enable
conf t
hostname EDGE
interface g0/0
 ip address 192.168.10.1 255.255.255.0
 ip nat inside
 no shutdown
exit
interface g0/1
 ip address 203.0.113.2 255.255.255.252
 ip nat outside
 no shutdown
exit
access-list 1 permit 192.168.10.0 0.0.0.255
ip nat inside source list 1 interface g0/1 overload
ip route 0.0.0.0 0.0.0.0 203.0.113.1
end
copy running-config startup-config`),B('ISP · jaringan WAN simulasi',`enable
conf t
hostname ISP
interface g0/0
 ip address 203.0.113.1 255.255.255.252
 no shutdown
exit
interface g0/1
 ip address 198.51.100.1 255.255.255.0
 no shutdown
end
copy running-config startup-config`)],
['PC-A: ping 198.51.100.10','EDGE: show ip nat translations','EDGE: show ip nat statistics','EDGE: show ip route'],
'Inside local 192.168.10.10 diterjemahkan ke inside global 203.0.113.2.',
['Pastikan inside/outside tidak terbalik.','Cek default route, mask, ACL NAT cocok dengan subnet sumber, serta gateway server.','NAT entries dinamis bisa hilang setelah idle.']);
L('ipv6','IPv6 & routing dasar','Alamat /64, gateway, static route IPv6.','Tambahan','12 menit',
[['IPv6','128-bit, heksadesimal. :: hanya sekali untuk singkatan deretan nol. Tidak ada broadcast IPv6; Neighbor Discovery menggantikan ARP.'],['Global routing','ipv6 unicast-routing dibutuhkan untuk forwarding IPv6 di router.']],
'PC-A ─ SW1 ─ R1 G0/1 ═══ G0/1 R2 ─ SW2 ─ PC-B',
[['R1','G0/0','2001:db8:10::1','/64','—'],['R1','G0/1','2001:db8:12::1','/64','—'],['R2','G0/1','2001:db8:12::2','/64','—'],['R2','G0/0','2001:db8:20::1','/64','—'],['PC-A','Fa0','2001:db8:10::10','/64','2001:db8:10::1'],['PC-B','Fa0','2001:db8:20::10','/64','2001:db8:20::1']],
['Bangun topologi dua router seperti static IPv4, tapi isi IPv6 static di PC.','Aktifkan IPv6 unicast routing pada router dan berikan IPv6 per interface.','Tambahkan route IPv6 ke jaringan remote.'],
[B('R1 · static IPv6',`enable
conf t
ipv6 unicast-routing
interface g0/0
 ipv6 address 2001:db8:10::1/64
 no shutdown
exit
interface g0/1
 ipv6 address 2001:db8:12::1/64
 no shutdown
exit
ipv6 route 2001:db8:20::/64 2001:db8:12::2
end
copy running-config startup-config`),B('R2 · static IPv6',`enable
conf t
ipv6 unicast-routing
interface g0/0
 ipv6 address 2001:db8:20::1/64
 no shutdown
exit
interface g0/1
 ipv6 address 2001:db8:12::2/64
 no shutdown
exit
ipv6 route 2001:db8:10::/64 2001:db8:12::1
end
copy running-config startup-config`)],
['show ipv6 interface brief','show ipv6 route','PC-A: ping 2001:db8:20::10'],
'PC-A bisa mengakses PC-B melalui IPv6.',
['PC harus memiliki prefix /64 dan gateway satu link.','Jika menggunakan link-local sebagai next hop, sertakan outgoing interface.']);
L('serial','WAN serial & DCE/DTE','Hubungkan dua router melalui serial, atur clock dan IP.','Tambahan','10 menit',
[['DCE','Sisi lab yang menyediakan clock; gunakan clock rate pada DCE saja.'],['Modul','Router mungkin perlu modul serial (misalnya HWIC-2T pada 2911); power off sebelum memasang modul.']],
'R1 Serial0/0/0 (DCE) ═════════ R2 Serial0/0/0 (DTE)',
[['R1','S0/0/0','10.0.0.1','/30','—'],['R2','S0/0/0','10.0.0.2','/30','—']],
['Pada Physical view, matikan router, pasang HWIC-2T jika perlu, nyalakan.','Hubungkan serial DCE ke R1 dan DTE ke R2. Periksa sisi DCE dengan show controllers serial 0/0/0.','Sesuaikan nomor serial dari show ip interface brief. Atur IP dan clock pada DCE.'],
[B('R1 · sisi DCE',`enable
conf t
interface s0/0/0
 ip address 10.0.0.1 255.255.255.252
 clock rate 64000
 no shutdown
end`),B('R2 · sisi DTE',`enable
conf t
interface s0/0/0
 ip address 10.0.0.2 255.255.255.252
 no shutdown
end`)],
['show controllers serial 0/0/0','show interfaces serial 0/0/0','R1: ping 10.0.0.2'],
'Serial up/up dan IP transit dapat di-ping.',
['Jika clock rate ditolak, kemungkinan interface DTE.','Pastikan encapsulation sama di kedua sisi (HDLC default atau PPP).']);
L('acl','ACL standard & extended','Terapkan aturan jaringan defensif pada router lab.','Wajib','12 menit',
[['Standard ACL','Menyaring IP sumber saja. Umumnya diletakkan dekat tujuan.'],['Extended ACL','Menyaring sumber, tujuan, protokol dan port. Umumnya dekat sumber.'],['Urutan','Top-down, first match, implicit deny di akhir. in/out relatif terhadap interface router.']],
'VLAN10 ── SW1 ── [R1 ROAS] ── VLAN20 (jalur logis)',
[],['Gunakan lab Router-on-a-Stick yang sudah lolos ping.','Kebijakan contoh: VLAN10 tidak boleh menghubungi VLAN20, trafik VLAN10 ke tujuan lain diizinkan.','Buat extended ACL inbound di subinterface VLAN10. Uji ping dan hit counter.'],
[B('R1 · extended ACL',`enable
conf t
ip access-list extended BLOCK_V10_TO_V20
 deny ip 192.168.10.0 0.0.0.255 192.168.20.0 0.0.0.255
 permit ip any any
exit
interface g0/0.10
 ip access-group BLOCK_V10_TO_V20 in
exit
end
copy running-config startup-config`),B('R1 · standard ACL alternatif',`enable
conf t
access-list 10 deny 192.168.10.0 0.0.0.255
access-list 10 permit any
interface g0/0.20
 ip access-group 10 out
end`,'Contoh alternatif; gunakan salah satu kebijakan. Standard ACL memblokir berdasarkan sumber saja.'),B('R1 · lepaskan ACL extended dari lab',`enable
conf t
interface g0/0.10
 no ip access-group BLOCK_V10_TO_V20 in
exit
no ip access-list extended BLOCK_V10_TO_V20
end`)],
['show access-lists','show ip interface g0/0.10','PC-A: ping 192.168.20.10 (gagal sesuai kebijakan)','PC-A: ping 192.168.10.1 (berhasil)'],
'Trafik VLAN10 → VLAN20 ditolak; rule permit lainnya tetap tersedia. ACL stateless dapat juga memblokir balasan VLAN10 terhadap permintaan VLAN20.',
['Lupa permit ip any any memblokir seluruh trafik sisanya.','Salah arah in/out: pikirkan tempat paket masuk router.','ACL ini bukan firewall stateful; aturan return traffic perlu dirancang sesuai kebijakan.']);
L('ssh','SSH manajemen perangkat','Kelola router atau switch melalui koneksi SSH dengan kredensial lokal.','Wajib','10 menit',
[['SSH','Akses CLI terenkripsi, berbeda dari Telnet plaintext. Memerlukan hostname, domain name, RSA key, user, dan VTY.']],
'PC-A ── SW1 ── R1 (192.168.10.1)',
[],['Gunakan lab LAN dasar dengan IP gateway yang sudah bisa di-ping.','Atur hostname/domain, user lokal, key RSA, dan line VTY. Jika prompt RSA meminta modulus, masukkan nilai yang didukung.','Pada PC Command Prompt login melalui SSH milik lab sendiri.'],
[B('R1 · SSH v2',`enable
conf t
hostname R1
ip domain-name lab.example
username admin privilege 15 secret LabOnly-2026!
crypto key generate rsa
`,'Jika ada prompt modulus, masukkan 2048 jika IOS simulasi mendukung; banyak lab PT menggunakan 1024. Lanjutkan blok di bawah setelah selesai. Gunakan password contoh hanya di simulasi.'),B('R1 · VTY',`ip ssh version 2
line vty 0 4
 login local
 transport input ssh
exit
end
copy running-config startup-config`),B('PC-A · login ke R1 milik lab',`ssh -l admin 192.168.10.1`)],
['show ip ssh','show running-config','PC: ping 192.168.10.1 lalu ssh'],
'Login berhasil menggunakan user contoh di jaringan simulasi; Telnet tidak diizinkan pada VTY yang dikonfigurasi.',
['Domain name atau hostname belum ada → key RSA gagal.','Cek VTY login local dan transport input ssh; pastikan IP dapat dijangkau.','Untuk switch L2, siapkan SVI management dan ip default-gateway.']);
L('portsecurity','Port Security switch','Batasi jumlah MAC pada access port dan kelola pelanggaran.','Menengah','10 menit',
[['Port security','Membatasi MAC address yang diperbolehkan pada port tertentu. Sticky mempelajari MAC secara otomatis.'],['Violation','protect menjatuhkan frame; restrict menjatuhkan dan mencatat counter; shutdown membuat port error-disabled.']],
'PC-A ── Fa0/1 [SW1]',
[],['Gunakan switch 2960 dan PC. Fa0/1 harus access port.','Aktifkan port security, maksimum satu MAC, sticky, mode restrict.','Kirim ping ke perangkat satu LAN untuk memicu pembelajaran MAC.'],
[B('SW1 · secure access port',`enable
conf t
interface fa0/1
 switchport mode access
 switchport port-security
 switchport port-security maximum 1
 switchport port-security mac-address sticky
 switchport port-security violation restrict
exit
end
copy running-config startup-config`)],
['show port-security interface fa0/1','show port-security address','show mac address-table'],
'Secure MAC dipelajari setelah trafik; violation counter normalnya 0.',
['Port mode dynamic auto tidak bisa digunakan untuk konfigurasi access port security.','Mode shutdown berbeda dari restrict; bila port err-disabled, perbaiki penyebab sebelum shutdown / no shutdown.','Sticky MAC yang disimpan perlu diperbarui bila perangkat sah diganti.']);
L('security','Firewall, IDS & IPS','Teori jaringan dari modul ARA, kaitkan dengan segmentasi dan kontrol akses.','Dasar','8 menit',
[['Firewall','Mengatur trafik berdasarkan kebijakan. Packet filter memeriksa header; stateful firewall melacak koneksi; NGFW dapat punya inspeksi aplikasi.'],['IDS','Mendeteksi dan memberi alert. Umumnya tidak inline memblokir. NIDS mengamati trafik jaringan; HIDS mengamati host.'],['IPS','Mendeteksi sekaligus menerapkan pencegahan ketika inline, misalnya menghentikan trafik sesuai kebijakan.'],['Segmentasi dan hardening','VLAN membatasi broadcast, ACL mengontrol forwarding, SSH menjaga manajemen, port security membatasi MAC di access port.']],
'LAN ── [Firewall/IPS] ── WAN\n           │\n       IDS monitor (konsep)',
[],['Pahami perbedaan kontrol preventive dan detective.','Gunakan lab ACL untuk packet filtering dasar. Gunakan Port Security dan SSH untuk hardening perangkat.','Packet Tracer tidak mensimulasikan semua fitur firewall/IDS/IPS modern; pelajari fungsi konseptualnya.'],
[],['Latihan: perangkat yang memberi alarm tanpa memblokir? IDS.','Latihan: perangkat inline yang otomatis memblokir trafik berbahaya? IPS.','Latihan: VLAN saja cukup sebagai firewall? Tidak.'],
'Dapat membedakan firewall, IDS, IPS, VLAN dan ACL.',
['Jangan menyamakan IDS dengan IPS; deployment bisa bervariasi.','ACL biasa tidak melacak state sesi seperti firewall stateful.']);
L('troubleshoot','Troubleshooting & show commands','Debug dari fisik hingga aplikasi, dengan urutan cek yang sederhana.','Wajib','12 menit',
[['Urutan diagnostik','Mulai dari kabel → IP/mask → gateway → VLAN/trunk → routing → layanan/ACL.'],['Status interface','administratively down = shutdown administratif; down/down = fokus fisik; up/down = link/L2/protokol.']],
'',[],['Cek indikator kabel dan nama interface. Jalankan show ip interface brief.','Dari PC, ipconfig /all; ping IP sendiri (stack lokal), gateway, lalu remote.','Cek table MAC dan VLAN pada switch; bila lintas switch cek trunk.','Di router cek show ip route untuk network tujuan dan route pulang.','Jika IP bisa di-ping tapi layanan tidak, cek DNS/HTTP/DHCP dan ACL.','Simpan konfigurasi setelah sudah berhasil; gunakan Simulation untuk mengamati jalur paket.'],
[B('Router · perintah verifikasi',`enable
show ip interface brief
show interfaces
show running-config
show ip route
show ip protocols
show arp
show cdp neighbors
show access-lists`),B('Switch · perintah verifikasi',`enable
show vlan brief
show interfaces trunk
show mac address-table
show spanning-tree
show etherchannel summary
show port-security`),B('PC · perintah verifikasi',`ipconfig /all
ping 192.168.10.1
arp -a
tracert 192.168.20.10`),B('Router · aktifkan interface yang benar',`enable
conf t
interface g0/0
 no shutdown
end
show ip interface brief`)],
['L1 link up','L2 VLAN dan MAC benar','L3 gateway dan routing benar','L7 layanan berjalan'],
'Dapat mengisolasi masalah dari titik gagal pertama (bukan paste ulang semua config).',
['Gateway ping gagal: cek LAN lokal dahulu.','Gateway sukses tapi remote gagal: cek routing, ACL dan route balik.','Remote IP sukses tapi domain gagal: cek DNS.','Perubahan tidak tersimpan setelah reboot: copy running-config startup-config.']);
L('capstone','Lab akhir: sekolah dua gedung','Gabungkan VLAN, router-on-a-stick, OSPF, DHCP, dan server.','Simulasi','25 menit',
[['Target','Dua VLAN di gedung A, satu LAN/server di gedung B. PC A menerima DHCP, routing antargedung via OSPF, layanan DNS dan HTTP terpusat.']],
'PC-SISWA ─ Fa0/1 SW1 Gi0/1 ══ G0/0 R1 G0/1 ══ G0/1 R2 G0/0 ─ SW2 ─ SERVER\nPC-GURU  ─ Fa0/2        trunk             10.0.12.0/30',
[['R1','G0/0.10','192.168.10.1','/24','—'],['R1','G0/0.20','192.168.20.1','/24','—'],['R1','G0/1','10.0.12.1','/30','—'],['R2','G0/1','10.0.12.2','/30','—'],['R2','G0/0','192.168.30.1','/24','—'],['SERVER','Fa0','192.168.30.5','/24','192.168.30.1'],['PC-SISWA','SW1 Fa0/1','DHCP VLAN10','/24','192.168.10.1'],['PC-GURU','SW1 Fa0/2','DHCP VLAN20','/24','192.168.20.1']],
['Buat proyek .pkt baru, 2 router 2911, 2 switch 2960, 2 PC, 1 Server-PT. Hubungkan sesuai topologi.','Konfigurasi SW1; SW2 default VLAN1 cukup untuk server.','Paste konfigurasi R1 dan R2. Atur Server-PT static dengan gateway, aktifkan DNS record sekolah.example → 192.168.30.5 dan HTTP.','Atur kedua PC menjadi DHCP dan cek IP.','Uji ping gateway, lintas VLAN, server, nama DNS, dan HTTP. Setelah itu simpan .pkt.'],
[B('SW1 · VLAN dan trunk',`enable
conf t
hostname SW1
vlan 10
 name SISWA
exit
vlan 20
 name GURU
exit
interface fa0/1
 switchport mode access
 switchport access vlan 10
exit
interface fa0/2
 switchport mode access
 switchport access vlan 20
exit
interface gi0/1
 switchport mode trunk
 switchport trunk allowed vlan 10,20
end
copy running-config startup-config`),B('R1 · ROAS, transit, DHCP, OSPF',`enable
conf t
hostname R1
interface g0/0
 no ip address
 no shutdown
exit
interface g0/0.10
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.0
exit
interface g0/0.20
 encapsulation dot1Q 20
 ip address 192.168.20.1 255.255.255.0
exit
interface g0/1
 ip address 10.0.12.1 255.255.255.252
 no shutdown
exit
ip dhcp excluded-address 192.168.10.1 192.168.10.20
ip dhcp excluded-address 192.168.20.1 192.168.20.20
ip dhcp pool SISWA
 network 192.168.10.0 255.255.255.0
 default-router 192.168.10.1
 dns-server 192.168.30.5
exit
ip dhcp pool GURU
 network 192.168.20.0 255.255.255.0
 default-router 192.168.20.1
 dns-server 192.168.30.5
exit
router ospf 1
 router-id 1.1.1.1
 network 192.168.10.0 0.0.0.255 area 0
 network 192.168.20.0 0.0.0.255 area 0
 network 10.0.12.0 0.0.0.3 area 0
 passive-interface g0/0.10
 passive-interface g0/0.20
end
copy running-config startup-config`),B('R2 · OSPF + server LAN',`enable
conf t
hostname R2
interface g0/0
 ip address 192.168.30.1 255.255.255.0
 no shutdown
exit
interface g0/1
 ip address 10.0.12.2 255.255.255.252
 no shutdown
exit
router ospf 1
 router-id 2.2.2.2
 network 192.168.30.0 0.0.0.255 area 0
 network 10.0.12.0 0.0.0.3 area 0
 passive-interface g0/0
end
copy running-config startup-config`),B('Server-PT · GUI checklist',`Desktop > IP Configuration
IP: 192.168.30.5
Mask: 255.255.255.0
Gateway: 192.168.30.1
DNS: 192.168.30.5

Services > DNS > On
A record: sekolah.example = 192.168.30.5
Services > HTTP > On`,'Ini panduan GUI, bukan command Cisco IOS.')],
['R1: show ip dhcp binding','R1/R2: show ip ospf neighbor','R1/R2: show ip route','SW1: show interfaces trunk','PC: ping 192.168.30.5','PC web browser: http://sekolah.example'],
'Kedua PC mendapat IP dari VLAN masing-masing dan dapat membuka website server melalui routing OSPF.',
['DHCP gagal: cek trunk/subinterface dan pool.','OSPF tidak FULL: cek transit 10.0.12.1/30 dan .2/30 serta area 0.','DNS gagal: cek DHCP dns-server dan layanan DNS server.','Jangan menambahkan ACL sebelum konektivitas dasar lulus.']);
