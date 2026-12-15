# DESIGN — Area staf (Kasir & Admin)

Area pelanggan & landing mengikuti `frontend/design-tokens.json`. Dokumen ini khusus layar staf.

## Arah
Warm craft operasional: palet kopi/terakota kedai yang sama, tapi diperlakukan seperti alat kerja warung, bukan dashboard SaaS.

## Signature: "nota & rel tiket"
- Pesanan = nota dapur: sudut 6px, garis sobek putus-putus sebelum total, kode nota tabular di atas, nama meja besar.
- Kolom status = rel tiket: garis tebal gelap di atas tiap kolom, tanpa latar kolom berwarna.
- Panel bungkus kasir = nota kosong yang terisi saat menu diketuk.

## Pemisahan peran
- **Kasir** (`/kasir`): tanpa sidebar. Bar atas gelap: Pesanan (antrean QR + bungkus) dan Catat pesanan (POS bungkus).
- **Admin/pemilik** (`/admin/*`): sidebar espresso gelap: Ringkasan, Menu, Meja & QR. Kasir yang membuka `/admin` dialihkan ke `/kasir`. Admin tetap bisa membuka layar kasir.

## Font & warna
- Plus Jakarta Sans (UI, angka tabular). Tanpa font kedua di area staf.
- Netral kopi-50/putih 60%, struktur kopi-900/950 30%, aksen terakota-700 10%. Emas hanya penanda aktif di latar gelap.

## Yang dihindari
Kartu putih rounded-16 bertumpuk, deretan pill toggle, kalimat penjelas di bawah tiap judul, badge "AI" berkilau.

---

# Landing & area pelanggan: "Balkon"

## Arah
Warm craft/organik versi kabut pegunungan. Company profile biasa (bukan fokus "tinggal scan"): tujuan utama orang datang ke kedai. Jam buka setiap hari 10.00–20.00 WIB.

## Signature: kartu pos dari Patuk
Kartu bertepi prangko (`stamp-edge`, mask radial) + cap pos bulat (`Postmark`). Muncul di hero (kartu bisa dibalik: foto ↔ jam & alamat), kartu pesan WA rombongan, ringkasan status pesanan (`MEJA n · PATUK`), contoh kartu QR di `/pesan`, dan halaman 404. Komponen: `src/components/Postcard.jsx`.

## Font & warna (scope `.tamu-ui`)
- Judul Gambarino 400 (Fontshare, `font-synthesis:none`), isi Plus Jakarta Sans.
- Dasar kabut `#e9ebe4`, kertas `#fbf8f1`, teks kopi-950, aksen solid secang `#8e1f24` (terakota-700), daun `#3f6b3a` untuk status buka.
- Sudut 4–8px; tanpa kartu membulat besar.

## Layout landing (1 frame per section di ≥1024px, Lenis snap)
Hero tipografi raksasa + foto balkon full-bleed + kartu pos · About split foto/teks + 3 fakta · Menu tab garis bawah + grid 4 · Suasana galeri asimetris · Fasilitas daftar baris besar · Rombongan band gelap + kartu pesan WA · Kunjungi bento (rating, jarak, peta, jam) · Footer wordmark raksasa.

## Alur pesan pelanggan
Keranjang & bayar bergaya nota: garis tebal atas-bawah, pemisah putus-putus, total tabular, langkah 1/2 berupa garis atas. Status pesanan: kartu pos + jejak status garis titik. Logika pesanan tidak diubah (kecuali guard redirect setelah kirim).

## Gerak
Lenis + snap, GSAP SplitText per kata di judul `[data-reveal]`, parallax foto hero, flip kartu pos. Semua mati saat `prefers-reduced-motion`.
