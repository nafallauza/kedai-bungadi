# Desain ulang landing + halaman pelanggan — arah "Balkon"

Tanggal: 15 Des 2026 · Status: disetujui user (15 Des 2026, setelah mockup revisi 2)

## Maksud
Website Wedang Uwuh Bu Ngadi masih terasa seperti template AI. Tujuannya: orang yang membuka landing jadi ingin **datang ke kedai**, lalu di kedai memesan lewat QR meja dengan alur yang nyaman. Pemandangan balkon kayu menghadap perbukitan Patuk dan Merapi adalah hal yang paling menjual, jadi itu yang paling depan.

## Sasaran
- Landing (`/`) dirombak total: satu fitur satu layar di desktop, scroll halus, ciri khas visual yang mudah diingat.
- Halaman pelanggan (`/pesan`, `/meja/:kode`, `/menu`, `/keranjang`, `/pembayaran`, `/pesanan`, `/pesanan/:id`) ikut gaya baru.
- Tombol utama landing: **Rute ke kedai** (Google Maps). Tombol kedua: **Lihat menu**.

## Bukan sasaran
- Tidak mengubah alur atau logika pesanan, data, API, sesi, keranjang, asisten Tanya Menu, atau PWA.
- Area staf (kasir/admin) tidak disentuh (sudah dirombak, lihat `DESIGN.md`).
- Tidak ada fitur jual rempah online di landing (Tokopedia tetap di footer saja).

## Yang membuatnya gagal walau jalan
- Hero teks-kiri foto-kanan, kartu membulat bertumpuk, blob/gradien, label kapital bernomor.
- Ulasan/testimoni karangan. Kita hanya punya angka 4,9 dari 181 ulasan Google Maps, jadi tampilkan angka itu + tautan ke Maps, tanpa kutipan palsu.
- Foto AI atau stok. Pakai foto asli yang sudah ada.

## Batasan
- Foto kedai asli cuma tiga: `suasana-kedai.webp` (balkon, 1440×960), `wedang-uwuh-asli.webp`, `jamu-patuk.webp`, plus 14 foto menu 640×640. Hero penuh layar di monitor >1440 px akan sedikit diperbesar; minta foto resolusi tinggi ke pemilik (Pak Alfian) nanti.
- Stack tetap: Vite + React + Tailwind v4 + React Router + Lucide. Halaman pelanggan tetap berbingkai HP (480 px) di laptop.
- Palet kopi/terakota/emas di `design-tokens.json` dipertahankan supaya nyambung dengan area staf.

## Pendekatan yang dipertimbangkan
1. **Balkon** (dipilih): pemandangan dulu. Hero ala sampul majalah: nama kedai raksasa, foto balkon penuh di bawahnya, kartu pos menempel di sambungan. Paling sesuai tujuan "datang ke kedai".
2. **Racikan**: minuman dan rempahnya dulu, gaya lembar label rempah. Lebih unik, tapi pemandangan baru muncul di bawah. Ditolak karena alasan orang datang adalah tempatnya.
3. Menambal desain lama per section: paling murah, tapi kesan template tetap ada. Ditolak.

## Ciri khas: kartu pos dari Patuk
Kartu pos bertepi prangko (tepi bergerigi lewat CSS mask), cap pos bulat "PATUK · GUNUNGKIDUL", dan tulisan tangan singkat. Muncul di:
- Hero: kartu pos menempel di sambungan judul dan foto. Diklik/diketuk → membalik ke belakang: jam buka hari ini + tombol rute.
- Rombongan: kartu pos berisi ajakan reservasi WhatsApp.
- Pelanggan: setelah pesanan terkirim (`/pesanan/:id`), ringkasan tampil sebagai kartu pos "Pesananmu dari Meja 3"; halaman scan QR juga memakai bentuk kartu pos.

## Tipografi & warna
- Judul: **Gambarino** (Fontshare, serif hangat berkarakter) menggantikan Cormorant Garamond. Isi: Plus Jakarta Sans. Tulisan tangan kartu pos memakai Gambarino miring, bukan font ketiga.
- 60% krem kertas `#f7f3ee`/`#fffdf9`, 30% kopi gelap `#221b15`/`#15110d`, 10% terakota `#7f3b25`. Emas `#e8c98a` hanya untuk detail di latar gelap.

## Gerak
- **Lenis** + `lenis/snap` untuk scroll halus dan berhenti per layar (desktop ≥1024 px). Berbasis `~/ui-library/scroll/lenis-gsap-scroll.ts`.
- **GSAP + ScrollTrigger + SplitText**: judul muncul per kata, strip menu bergeser horizontal, foto hero sedikit parallax. Satu momen per section.
- Hover kartu & tombol pakai transisi CSS (tidak menambah library Motion).
- Semua mati saat `prefers-reduced-motion`.

## Layout landing (company profile; desktop, tiap section satu layar 1366×768)
Revisi setelah mockup 1: user menilai fokus "tinggal scan QR" aneh untuk company profile. QR scan tidak lagi jadi section landing; cukup disebut di daftar fasilitas paling banyak satu baris (atau tidak sama sekali).

| # | Section | Pola | Isi |
|---|---|---|---|
| 1 | Hero | Sampul majalah full-bleed (21st Cover Bleed #48069 + Die Cut Postcard #48816) | "Wedang Uwuh / Bu Ngadi" raksasa, status "Buka setiap hari · 10.00–20.00" (titik hijau/abu sesuai jam WIB), kalimat singkat, tombol Rute ke kedai + Lihat menu. Foto balkon penuh di bawah, kartu pos di sambungan bisa dibalik (catatan tulisan tangan + alamat + cap pos) |
| 2 | Tentang | Split: foto penuh tinggi kiri, cerita kanan + strip 3 angka (4,9 · 70–100 · 7 hari) | Cerita kedai tanpa tahun/asal-usul karangan (data pemilik belum ada) |
| 3 | Menu | Tab kategori + grid 4 foto | Data dari `initialMenu`, tombol "Lihat semua 14 menu" ke `/menu` |
| 4 | Suasana | Galeri asimetris (1 besar + panel judul gelap + 2 kecil) | 3 foto asli; slot foto pemilik disembunyikan di produksi kalau kosong |
| 5 | Fasilitas | Daftar besar berbaris, foto kecil per baris, tautan aksi kanan | Balkon Merapi (rute), Rombongan & acara (WA), Masakan rumahan (menu), Rempah dibawa pulang (Tokopedia) |
| 6 | Rombongan | Pita gelap + kartu pos reservasi WhatsApp | 70–100 orang lantai 2; contoh susunan Tanya Menu boleh tetap sebagai nota |
| 7 | Kunjungi | Bento | Rating 4,9 (tautan Maps), ±35 mnt dari Kota Yogyakarta, jam buka, WhatsApp, peta + tombol rute |
| 8 | Footer | Wordmark raksasa | Instagram, WhatsApp, Tokopedia, masuk staf |

HP/tablet (<1024 px): tinggi ikut isi, tanpa snap; tab menu geser jari; tombol "Rute" menempel di bawah setelah hero lewat.

Jam buka: setiap hari 10.00–20.00 (Selasa TIDAK libur; `site.hours` sudah diperbarui).

## Halaman pelanggan
- **Menu**: kategori jadi tab garis bawah (bukan ikon dalam lingkaran), baris menu foto lebih besar tanpa kartu, "Paling laris" tetap di atas, bilah keranjang menempel di bawah dengan total. Pita "mode lihat menu" diringkas.
- **Keranjang & pembayaran**: tampilan nota (garis putus-putus sebelum total, angka tabular), satu tombol utama per layar.
- **Status pesanan**: kartu pos + garis langkah status sederhana; detail QRIS tetap.
- **Scan / meja**: kartu pos "Scan QR di mejamu" + pilihan meja manual tetap ada.
- Komponen bersama (`Sheet`, `Stepper`, badge) disesuaikan sudut dan bayangannya, perilakunya tetap.

## SEO
Judul + deskripsi unik per halaman, Open Graph (gambar 1200×630 dari foto balkon), JSON-LD `CafeOrCoffeeShop`/`LocalBusiness` (alamat, jam, telepon, tautan Maps), `sitemap.xml`, `robots.txt`, satu `<h1>` per halaman.

## Diputuskan bersama user
- Tujuan landing: datang ke kedai.
- Arah: Balkon, hero sampul majalah + kartu pos sebagai ciri khas.
- Sistem/alur pesanan tidak berubah.

## Keputusan Claude (boleh dikoreksi)
- Font Gambarino + Plus Jakarta Sans; Cormorant dilepas.
- Library baru: `lenis` dan `gsap` saja.
- Tanpa kutipan ulasan; hanya angka rating + tautan Maps.
- Status buka/tutup dihitung di browser dari `site.hours` (WIB).

## Diserahkan ke pembangun
Detail jarak, ukuran huruf persis, dan isi kalimat (dirapikan dengan skill humanizer).
