# DESIGN — Area staf (Kasir & Admin)

Area pelanggan & landing mengikuti `frontend/design-tokens.json`. Dokumen ini khusus layar staf.

## Arah (revisi 2026-12-17: "meja kerja")
Alat kerja yang tenang dan rapi, acuan pola dari "Dashboard Shell" (21st #43212): permukaan bertingkat, kontrol cekung, tipografi kecil rapat, angka tabular. User menolak versi "nota & rel tiket" karena terlalu banyak garis dan tidak rapi.

## Sistem (komponen di `components/ui.jsx`)
- Token `.staff-ui`: `--staff-canvas #f3f1ed`, `--staff-line #e7e2da`, `--staff-track #ebe7e0`.
- `panel`: putih, sudut 12px, garis tipis, bayangan 4%. `PageHeader`: judul 24px semibold + subjudul 13px + aksi kanan.
- `Segmented`: semua tab/filter (tampilan antrean, dapur, jenis pesanan, kategori menu dengan ikon, periode ringkasan) dalam satu lintasan cekung, item aktif terangkat putih.
- `Switch`: ketersediaan menu (kasir & admin), hijau daun = tersedia.
- Aksi utama espresso `kopi-950`; aksi kedua berlatar lintasan tanpa garis; ikon hapus merah hanya saat hover.

## Pemisahan peran
- **Kasir** (`/kasir`): bar atas gelap: Pesanan (lajur kanban per status, tiket putih), Catat pesanan (kartu menu seragam + bar Panas/Es/Tambah), Stok menu (kartu foto + switch, filter kategori).
- **Admin/pemilik** (`/admin/*`): sidebar espresso. Tiga akun terpisah (kasir, dapur, pemilik): tiap akun hanya bisa membuka layarnya sendiri, tanpa tautan antar layar.
  - Ringkasan (acuan Square Dashboard): baris "perlu dicek" yang menaut ke halamannya, lalu satu panel dengan pendapatan lunas sebagai angka utama + pembanding periode sebelumnya + grafik, jam ramai, menu terlaris.
  - Transaksi: laporan per hari WIB, saring metode, unduh CSV.
  - Menu: tabel + porsi terjual 30 hari + switch, saringan Habis.
  - Meja & QR (acuan daftar meja Menu Tiger): daftar meja ringkas di kiri, kartu QR meja terpilih di kanan. WiFi satu ikon untuk semua meja.

## Font & warna
- Plus Jakarta Sans (UI, angka tabular). Tanpa font kedua di area staf.
- Netral kanvas/putih 60%, struktur kopi-900/950 30%, aksen terakota-700 & hijau daun 10%.

## Yang dihindari
Garis putus-putus/garis pemisah berlebihan, pill bergaris tepi, kolom berisi satu item di tengah ruang kosong, glassmorphism dari referensi kanban.

---

# Landing & area pelanggan: "Cakrawala" (revisi 2026-12-17, menggantikan "Balkon")

## Kenapa dirombak
User menolak "Balkon" karena latar krem + judul serif. Permintaan: sesuai kafenya, tidak terlalu ramai, tidak terlalu polos.

## Arah
Warm craft modern yang diambil dari kedai sendiri. Hitam arang + emas pucat dari logo (cangkir garis emas di latar hitam), kayu gelap & hijau bukit dari foto, merah secang dari wedang. Frame gelap dan terang bergantian supaya foto kayu dan bukit terlihat menyala. Tanpa krem, tanpa serif.

## Signature: foto asli dalam frame arang
Foto kedai (kayu, bukit, wedang) selalu tampil besar di frame arang atau bersebelahan dengan blok putih, angka & harga berwarna emas pucat seperti cangkir di logo. Garis cakrawala Merapi (versi awal) dihapus 2026-12-17 karena user tidak suka; kartu pos juga sudah dihapus.

## Font & warna (scope `.tamu-ui`)
- Judul: Cabinet Grotesk 700/800 (Fontshare), huruf kecil biasa (sentence case), tracking -0.02em. Isi & angka: Plus Jakarta Sans.
- Arang `#16120f` (gelap & teks), putih `#ffffff` + abu netral `#f3f3f1` (dasar, bukan krem), teks redup `#5f554c`, emas pucat `#d8c7a1` (hanya ornamen/angka di latar gelap), merah secang `#8e1f24` (satu-satunya aksen solid: tombol utama, harga), hijau bukit `#3f6b3a` (status buka).
- Rasio: netral 60 / arang 30 / secang 10. Sudut 6–10px; foto 8px.

## Layout landing (1 frame per section di ≥1024px, Lenis snap; HP tinggi ikut isi)
1. Hero, foto penuh: foto balkon menghadap Merapi memenuhi frame, judul besar putih kiri bawah, status buka + 2 tombol; angka singkat (4,9 Google, 35 menit, 70–100 orang) di kanan bawah.
2. Cerita, terang, split pernyataan: kalimat besar tentang rempah + paragraf, foto karaf wedang tegak di kanan.
3. Menu, gelap, daftar + pratinjau: tab kategori, baris menu (nama, keterangan, harga); foto besar di sisi berganti mengikuti baris yang disorot (pola "Menu Hover Effects" 21st #2212 + `services-list-hover` ui-library). HP: baris dengan foto kecil.
4. Suasana, terang, galeri melebar: 5 panel foto tegak yang melebar saat hover/fokus (pola `expanding-gallery-projects` ui-library, paling disukai user). HP: strip geser horizontal.
5. Senja, foto penuh: foto Merapi mendekat (GSAP scrub scale 1.22→1), jam matahari terbenam hari ini di Patuk dalam angka raksasa (dihitung `utils/sunset.js`), saran datang lebih awal + tombol rute. Rombongan & Tokopedia dihapus 2026-12-17 atas permintaan user (tempat kecil, jangan jualan).
6. Kunjungi, abu netral, bento: peta besar, jam buka + status, alamat + rute, rating Google. Footer arang ringkas (tanpa wordmark raksasa).

## Referensi (dilihat 2026-12-17)
- Blue Bottle Coffee: foto penuh yang tenang, satu ajakan per layar, ruang lega.
- HeHa Sky View (Patuk): contoh yang dihindari, carousel dan ikon terlalu ramai.
- Awwwards Food & Drink: terlalu ramai untuk kedai ini; diambil hanya keberanian foto besar.
- 21st: Menu Hover Effects (#2212), Hover Expand Gallery (#27010) sebagai pola, tidak dipasang mentah.

## Alur pesan pelanggan
Latar putih/abu netral, kartu ringkasan arang, tombol utama merah secang. Keranjang & bayar tetap seperti struk yang rapi (tanpa garis tebal ganda). Status pesanan: kepala arang, langkah status berupa titik bertingkat. Logika pesanan tidak diubah.

## Gerak
Lenis + snap. Hero: foto mengecil pelan 1.06→1 dan judul naik per kata saat dimuat (satu momen). Judul section naik per kata (`revealWords`). Panel galeri melebar (CSS). Semua mati saat `prefers-reduced-motion`.
