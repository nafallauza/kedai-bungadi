import { Link } from 'react-router-dom';
import { MapPin, RotateCcw } from 'lucide-react';
import { site } from '../../data/site';
import { openStatus } from '../../utils/openStatus';
import { Postcard, Postmark } from '../Postcard';
import { btnPrimary, btnSecondary, cx } from '../ui';

export const wrap = 'mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12';

export default function Hero({ heroRef }) {
  const status = openStatus();

  return (
    <section
      ref={heroRef}
      className="screen-frame relative flex flex-col lg:h-[calc(100svh-72px)] lg:min-h-[640px]"
    >
      <div className={cx(wrap, 'flex flex-col gap-6 pt-6 lg:flex-row lg:items-start lg:justify-between lg:gap-10 lg:pt-5')}>
        <h1 className="font-display text-[clamp(52px,10vw,150px)] leading-[0.86] lg:shrink-0 tracking-[-0.03em] text-kopi-950">
          Wedang Uwuh
          <span className="block pl-[1.05em]">Bu Ngadi</span>
        </h1>

        <div className="max-w-[340px] lg:pt-7">
          <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-kopi-900">
            <span className={cx('size-2 rounded-full', status.open ? 'bg-daun' : 'bg-kopi-400')} aria-hidden="true" />
            {status.label}
          </p>
          <p className="mt-3 text-[15px] leading-[1.65] text-kopi-700">
            Kedai wedang rempah dan masakan rumahan di perbukitan Patuk, dengan balkon kayu yang menghadap Merapi.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a href={site.mapsUrl} target="_blank" rel="noreferrer" className={cx(btnPrimary, 'rounded-[6px]')}>
              <MapPin strokeWidth={1.75} className="size-4" aria-hidden="true" />
              Rute ke kedai
            </a>
            <Link to="/menu" className={cx(btnSecondary, 'rounded-[6px] bg-transparent')}>
              Lihat menu
            </Link>
          </div>
        </div>
      </div>

      <div className="relative mt-8 min-h-[340px] flex-1 lg:mt-7 lg:min-h-0">
        <img
          src={site.photos.hero}
          alt="Balkon kayu lantai dua dengan lampu anyaman, menghadap perbukitan Patuk dan Gunung Merapi"
          width={1440}
          height={960}
          fetchPriority="high"
          data-parallax
          className="absolute inset-0 size-full object-cover object-[50%_57%]"
        />

        <Postcard
          label="Kartu pos dari kedai. Tekan untuk membalik dan melihat jam buka serta alamat."
          className="absolute right-4 bottom-5 h-[168px] w-[240px] rotate-[4deg] sm:right-8 lg:bottom-auto lg:-top-10 lg:right-[7%] lg:h-[214px] lg:w-[306px]"
          front={
            <span className="relative block size-full overflow-hidden">
              <img
                src={site.photos.jamuPatuk}
                alt="Tiga gelas jamu di pagar balkon kayu menghadap lembah Patuk"
                width={798}
                height={1024}
                className="size-full object-cover object-[50%_70%]"
              />
              <span className="absolute bottom-3 left-4 font-display text-[24px] leading-none text-white [text-shadow:0_2px_12px_rgb(0_0_0/0.55)] lg:text-[30px]">
                Salam dari Patuk
              </span>
              <span className="absolute top-2.5 right-2.5 grid size-8 place-items-center rounded-full bg-black/35 text-white">
                <RotateCcw strokeWidth={1.75} className="size-4" aria-hidden="true" />
              </span>
            </span>
          }
          back={
            <span className="relative grid size-full grid-cols-[1.15fr_1fr] gap-3 px-4 py-4 text-kopi-900 lg:px-5 lg:py-5">
              <span className="border-r border-kopi-200 pr-3 font-display text-[16px] leading-[1.25] lg:text-[19px]">
                Mampir sore, ya. Mataharinya turun pas di depan balkon.
              </span>
              <span className="flex flex-col justify-end gap-1.5 pt-14 text-[11px] leading-snug text-kopi-700 lg:pt-16 lg:text-[12px]">
                <span className="border-b border-kopi-200 pb-1">Setiap hari 10.00–20.00</span>
                <span className="border-b border-kopi-200 pb-1">Jl. Patuk–Tawang KM 4</span>
                <span className="border-b border-kopi-200 pb-1">Gunungkidul</span>
              </span>
              <Postmark lines={['PATUK', '★', 'GUNUNGKIDUL']} className="absolute top-2.5 right-2.5 size-[50px] text-[7px] lg:size-[64px] lg:text-[8px]" />
            </span>
          }
        />
      </div>
    </section>
  );
}
