import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Star, Users } from 'lucide-react';
import { site, whatsappUrl } from '../../data/site';
import { openStatus } from '../../utils/openStatus';
import { PostcardFace, Postmark } from '../Postcard';
import { InstagramIcon, btnPrimary, cx } from '../ui';
import { wrap } from './Hero';
import { groupMessage, waGroup } from './sections';

const frame = 'screen-frame flex flex-col justify-center py-16 lg:min-h-[calc(100svh-72px)] lg:py-12';

export function Group() {
  return (
    <section id="rombongan" className={cx(frame, 'bg-kopi-950 text-kertas-tua')}>
      <div className={cx(wrap, 'grid items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-16')}>
        <div>
          <h2 data-reveal className="font-display text-[clamp(38px,4.6vw,64px)] leading-[1.02] tracking-[-0.02em] text-white">
            Datang rombongan? Lantai dua muat 70 sampai 100 orang.
          </h2>
          <p className="mt-5 max-w-[50ch] text-[16px] leading-[1.7] text-kopi-200">
            Cocok untuk arisan, reuni, komunitas sepeda, atau bus wisata ke Nglanggeran. Kabari dulu lewat WhatsApp supaya
            meja dan dapur siap waktu kalian sampai.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={waGroup}
              target="_blank"
              rel="noreferrer"
              className={cx(btnPrimary, 'rounded-[6px] bg-terakota-600 hover:bg-terakota-500')}
            >
              <MessageCircle strokeWidth={1.75} className="size-4" aria-hidden="true" />
              Pesan tempat lewat WhatsApp
            </a>
            <Link
              to="/menu?bantuan=1"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-[6px] border border-white/25 px-5 text-[14px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Users strokeWidth={1.75} className="size-4 text-emas" aria-hidden="true" />
              Hitung menu rombongan
            </Link>
          </div>
        </div>

        {/* Kartu pos = pesan WhatsApp yang akan terkirim */}
        <PostcardFace className="mx-auto w-full max-w-[460px] rotate-[-2deg]" innerClassName="relative p-7 sm:p-9 text-kopi-900">
          <Postmark lines={['LANTAI 2', '★', 'PATUK']} className="absolute top-6 right-6 size-[76px] text-[9px]" />
          <p className="text-[13px] font-semibold text-kopi-600">Kepada: Bu Ngadi</p>
          <p className="mt-1 text-[13px] text-kopi-600">WhatsApp {site.whatsappDisplay}</p>
          <p className="mt-8 max-w-[30ch] font-display text-[24px] leading-[1.3] text-kopi-950 sm:text-[27px]">{groupMessage}</p>
          <p className="mt-6 border-t border-dashed border-kopi-300 pt-4 text-[13px] text-kopi-600">
            Pesan ini sudah terisi saat tombol WhatsApp ditekan. Ubah jumlah orang dan harinya sebelum mengirim.
          </p>
        </PostcardFace>
      </div>
    </section>
  );
}

export function Visit() {
  const status = openStatus();
  const tile = 'rounded-[6px] border border-kopi-200 bg-kertas p-6 lg:p-7';
  return (
    <section id="kunjungi" className={frame}>
      <div className={cx(wrap, 'grid gap-3 lg:h-[min(620px,calc(100svh-168px))] lg:grid-cols-[1fr_1fr_1.35fr] lg:grid-rows-[1fr_1fr]')}>
        <a
          href={site.mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col justify-between gap-8 rounded-[6px] bg-kopi-950 p-6 text-kertas-tua transition-colors hover:bg-kopi-900 lg:p-7"
        >
          <span className="inline-flex items-center gap-1.5 text-[13px] text-kopi-200">
            <Star strokeWidth={1.75} className="size-4 fill-emas text-emas" aria-hidden="true" />
            Google Maps
          </span>
          <span>
            <span className="block font-display text-[clamp(72px,8vw,112px)] leading-[0.9] text-white">{site.rating.score}</span>
            <span className="mt-2 block text-[14px] text-kopi-200 underline underline-offset-4">
              Baca {site.rating.count} ulasan pengunjung
            </span>
          </span>
        </a>

        <div className={cx(tile, 'flex flex-col justify-between gap-8')}>
          <span className="text-[13px] text-kopi-600">Dari pusat Kota Yogyakarta</span>
          <span>
            <span className="block font-display text-[clamp(72px,8vw,112px)] leading-[0.9] text-kopi-950">
              35<span className="text-[0.32em]"> menit</span>
            </span>
            <span className="mt-2 block text-[14px] text-kopi-600">naik ke arah Patuk, lalu jalur Patuk–Tawang</span>
          </span>
        </div>

        <div className="relative min-h-[420px] overflow-hidden rounded-[6px] bg-kopi-100 lg:row-span-2 lg:min-h-0">
          <iframe
            title="Peta lokasi Wedang Uwuh Bu Ngadi di Patuk, Gunungkidul"
            src={site.mapsEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0"
          />
          <div className="absolute inset-x-3 bottom-3 rounded-[6px] bg-kertas p-5 shadow-lift">
            <h2 className="font-display text-[28px] leading-tight text-kopi-950">Kunjungi kedai</h2>
            <p className="mt-1 text-[13px] leading-relaxed text-kopi-600">{site.address}</p>
            <a href={site.mapsUrl} target="_blank" rel="noreferrer" className={cx(btnPrimary, 'mt-4 w-full rounded-[6px]')}>
              <MapPin strokeWidth={1.75} className="size-4" aria-hidden="true" />
              Buka rute di Google Maps
            </a>
          </div>
        </div>

        <div className={cx(tile, 'lg:col-span-2')}>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-display text-[30px] leading-none text-kopi-950">Jam buka</h3>
            <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-kopi-900">
              <span className={cx('size-2 rounded-full', status.open ? 'bg-daun' : 'bg-kopi-400')} aria-hidden="true" />
              {status.label}
            </span>
          </div>
          <dl className="mt-4 divide-y divide-kopi-200 border-t border-kopi-200 text-[15px]">
            {site.hours.map((h) => (
              <div key={h.day} className="flex justify-between py-3">
                <dt className="text-kopi-700">{h.day}</dt>
                <dd className="font-semibold tabular-nums text-kopi-950">{h.time}</dd>
              </div>
            ))}
            <div className="flex justify-between py-3">
              <dt className="text-kopi-700">WhatsApp</dt>
              <dd>
                <a
                  href={whatsappUrl('Halo Bu Ngadi, saya mau tanya soal kedai.')}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold tabular-nums text-terakota-700 underline-offset-4 hover:underline"
                >
                  {site.whatsappDisplay}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const links = [
    { label: 'Instagram', text: `@${site.instagram}`, href: site.instagramUrl, icon: true },
    { label: 'WhatsApp', text: site.whatsappDisplay, href: whatsappUrl('Halo Bu Ngadi, saya mau tanya soal kedai.') },
    { label: 'Tokopedia', text: 'wedanguwuhbungadi', href: site.tokopediaUrl },
  ];
  return (
    <footer className="overflow-hidden bg-kopi-950 pt-14 text-kopi-200">
      <div className={cx(wrap, 'flex flex-col justify-between gap-8 md:flex-row')}>
        <p className="max-w-[40ch] text-[14px] leading-relaxed">{site.address}</p>
        <ul className="flex flex-wrap gap-x-10 gap-y-4 text-[14px]">
          {links.map((l) => (
            <li key={l.label}>
              <span className="block text-[12px] text-kopi-300">{l.label}</span>
              <a
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-white hover:text-emas"
              >
                {l.icon && <InstagramIcon className="size-4" />}
                {l.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p
        aria-hidden="true"
        className="mt-10 select-none text-center font-display text-[clamp(64px,17vw,260px)] leading-[0.78] tracking-[-0.04em] text-white/[0.92]"
      >
        Bu Ngadi
      </p>
      <div className={cx(wrap, 'flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-4 text-[12px]')}>
        <p>© 2026 Wedang Uwuh Bu Ngadi, Patuk, Gunungkidul</p>
        <div className="flex gap-5">
          <Link to="/masuk" className="inline-flex min-h-[44px] items-center hover:text-white">
            Masuk staf
          </Link>
          <Link to="/demo" className="inline-flex min-h-[44px] items-center hover:text-white">
            Ruang uji
          </Link>
        </div>
      </div>
    </footer>
  );
}
