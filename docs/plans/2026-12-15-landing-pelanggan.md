# Landing Company Profile + Halaman Pelanggan "Balkon" Implementation Plan

> Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rombak landing jadi company profile arah "Balkon" (kartu pos dari Patuk) dan selaraskan halaman pelanggan, tanpa mengubah alur pesanan.

**Architecture:** Landing ditulis ulang di `LandingPage.jsx` dengan section kecil di `src/components/landing/`. Scroll halus + snap lewat `src/lib/scroll.js` (port `~/ui-library/scroll/lenis-gsap-scroll.ts`). Halaman pelanggan hanya diubah markup/kelasnya; hook, API, dan sesi tidak disentuh.

**Tech Stack:** Vite 8, React 19, Tailwind v4, React Router 7, lucide-react, + `lenis@1.3.30`, `gsap@3.15.1`. Font Gambarino (Fontshare) + Plus Jakarta Sans.

**Spec:** `docs/specs/2026-12-15-landing-pelanggan-design.md`

## Global Constraints
- Jam buka: setiap hari 10.00–20.00 WIB (`site.hours` sudah satu baris `Senin – Minggu`).
- Tidak ada section "cara pesan/scan QR" di landing.
- Tanpa kutipan ulasan; hanya `site.rating` (4,9 · 181) + tautan `site.mapsUrl`.
- Sudut kartu/foto 4–6px; tidak ada `rounded-[16px+]` baru di landing/pelanggan.
- Palet tetap token `kopi-*`, `terakota-*`, `kertas`, `emas`; aksen solid terakota-700.
- Font judul `Gambarino` (Fontshare), isi Plus Jakarta Sans; Cormorant Garamond dihapus. Area staf tetap Jakarta (`.staff-ui` sudah meng-override `--font-display`).
- Lenis/GSAP mati saat `prefers-reduced-motion`; snap hanya ≥1024×700.
- Desktop 1366×768: tiap `section.screen-frame` ≈ tinggi layar dikurangi header (72px).
- Target sentuh ≥44px, satu `<h1>` per halaman, tanpa scroll samping di 375/768/1366.

## Review Focus
- Jam di luar 10.00–20.00 WIB (mis. 21.30, 09.59, tepat 20.00) → status "Tutup · buka 10.00", bukan "Buka". Test di Task 2.
- Zona waktu pengunjung bukan WIB (mis. browser di UTC) → status tetap dihitung dengan WIB. Test di Task 2.
- Kartu pos dibalik dengan keyboard (Enter/Spasi) dan pembaca layar → tombol dengan `aria-pressed`, kedua sisi terbaca. Cek di Task 3.
- Gambar gagal dimuat (offline PWA) → `Photo`/`MenuThumb` fallback tetap tampil, layout tidak runtuh. Cek di Task 9.
- Kembali dari `/menu` ke `/` (SPA) → Lenis lama di-destroy, tidak dobel scroll. Cleanup `initScroll()` dipanggil di unmount (Task 1/4).

---

### Task 1: Dependensi, font, scroll helper

**Files:**
- Modify: `frontend/package.json` (npm i lenis gsap)
- Modify: `frontend/index.html:13-17` (ganti link Cormorant → Fontshare Gambarino `https://api.fontshare.com/v2/css?f[]=gambarino@400&display=swap`, Google Fonts tinggal Plus Jakarta Sans)
- Modify: `frontend/vite.config.js:39` (runtimeCaching `api.fontshare.com` StaleWhileRevalidate, `cdn.fontshare.com` CacheFirst)
- Modify: `frontend/src/index.css` (`--font-display: "Gambarino", Georgia, serif`; utility `stamp-edge` = mask tepi prangko)
- Create: `frontend/src/lib/scroll.js`

**Interfaces:**
- Produces: `initScroll(): () => void` (Lenis + snap ke `.screen-frame`, offset header 72), `revealWords(elements: HTMLElement[]): () => void`.

- [ ] Port helper TS ke JS, `HEADER_HEIGHT = 72`.
- [ ] `npx vite build` sukses.

### Task 2: Status buka/tutup (logika + test)

**Files:**
- Create: `frontend/src/utils/openStatus.js`, `frontend/src/utils/openStatus.test.js`

**Interfaces:**
- Produces: `openStatus(date: Date, open = 10, close = 20): { open: boolean, label: string }` — jam dihitung WIB (UTC+7) dari `date.getTime()`.

- [ ] Test: `openStatus(new Date('2026-12-15T08:00:00Z'))` (15.00 WIB) → `{ open: true, label: 'Buka sekarang · tutup 20.00' }`; `T13:00:00Z` (20.00 WIB) → `{ open: false, label: 'Tutup · buka lagi 10.00' }`; `T02:59:00Z` (09.59 WIB) → open false; `T03:00:00Z` (10.00) → open true.
- [ ] `node --test src/utils/openStatus.test.js` FAIL → implement → PASS.

### Task 3: Kartu pos

**Files:**
- Create: `frontend/src/components/Postcard.jsx`

**Interfaces:**
- Produces: `<Postcard front={ReactNode} back={ReactNode} className label />` (bisa dibalik, `<button aria-pressed>`), `<PostcardFace className>{children}</PostcardFace>` (satu sisi statis bertepi prangko), `<Postmark lines={string[]} />` (cap bulat terakota).

- [ ] Klik/Enter membalik (`rotateY(180deg)`, 0.7s), reduced-motion: ganti tanpa animasi.
- [ ] Cek di browser: Tab → Enter membalik.

### Task 4: Landing company profile

**Files:**
- Modify: `frontend/src/pages/LandingPage.jsx` (tulis ulang)
- Create: `frontend/src/components/landing/` → `Hero.jsx`, `About.jsx`, `MenuShowcase.jsx`, `Atmosphere.jsx`, `Facilities.jsx`, `Group.jsx`, `Visit.jsx`, `SiteFooter.jsx`

**Interfaces:**
- Consumes: `initScroll`, `revealWords` (T1), `openStatus` (T2), `Postcard*` (T3), `site`, `whatsappUrl`, `initialMenu`, `categories`.

- [ ] Section sesuai tabel spec (8 baris), tiap section `className="screen-frame"` + `id` (`tentang`, `menu`, `suasana`, `fasilitas`, `rombongan`, `kunjungi`).
- [ ] Header: logo, nav ke 5 id, tombol "Reservasi" (WA). HP: tombol "Rute" menempel di bawah setelah hero lewat (IntersectionObserver).
- [ ] Teks dirapikan dengan skill humanizer.
- [ ] Cek 1366×768: `[...document.querySelectorAll('section')].map(s=>s.offsetHeight)` ≈ 696; 375: `scrollWidth === 375`.

### Task 5: SEO

**Files:**
- Modify: `frontend/index.html` (description, OG/Twitter, JSON-LD `CafeOrCoffeeShop`: nama, alamat, geo -7.8376636/110.5105525, `openingHours: "Mo-Su 10:00-20:00"`, telepon, `hasMap`)
- Create: `frontend/public/og-balkon.jpg` (1200×630 dari `suasana-kedai.webp`), `frontend/public/robots.txt`, `frontend/public/sitemap.xml` (`/`, `/menu`)

- [ ] Build sukses, file ada di `dist/`.

### Task 6: Menu pelanggan

**Files:**
- Modify: `frontend/src/pages/customer/MenuPage.jsx` (header, pita mode lihat, paling laris, filter kategori → tab garis bawah, baris menu foto 92px tanpa kartu, bilah keranjang gelap)

- [ ] Logika (`useSession`, `useMenu`, asisten, detail sheet) tidak berubah; cek tambah item + buka detail di 375.

### Task 7: Keranjang & pembayaran bergaya nota

**Files:**
- Modify: `frontend/src/pages/customer/CartPage.jsx`, `frontend/src/pages/customer/PaymentPage.jsx`

- [ ] Garis putus-putus sebelum total, angka tabular, sudut 6px, satu tombol utama. Cek alur keranjang → bayar → kirim di 375.

### Task 8: Status pesanan & scan bergaya kartu pos

**Files:**
- Modify: `frontend/src/pages/customer/OrderPages.jsx`, `frontend/src/pages/customer/TablePages.jsx`, `frontend/src/pages/NotFoundPage.jsx`

- [ ] Ringkasan pesanan di `PostcardFace` + `Postmark` (`MEJA n`, `PATUK`); langkah status jadi garis titik. Scan page: kartu pos "Scan QR di mejamu". Logika QRIS & pemilihan meja tetap.

### Task 9: Komponen bersama + audit

**Files:**
- Modify: `frontend/src/components/ui.jsx` (`card`, `btn`, `input`, `MenuThumb`, `Sheet`, `EmptyState`: sudut 6–8px, EmptyState tanpa ikon dalam kotak bulat), `frontend/src/components/layouts.jsx` (`CustomerLayout` bingkai HP sudut 12px)

- [ ] Cek 375/768/1366 semua halaman pelanggan + landing; halaman staf tidak rusak.
- [ ] Update `DESIGN.md` (bagian landing & pelanggan) dan 1 baris `~/.claude/design-log.md`.
