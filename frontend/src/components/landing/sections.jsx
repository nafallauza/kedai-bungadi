import { useState } from 'react';
import { Link } from 'react-router-dom';
import { site, whatsappUrl } from '../../data/site';
import { initialMenu } from '../../data/menu';
import { formatRupiah } from '../../utils/format';
import { btnSecondary, cx } from '../ui';
import { wrap } from './Hero';

const frame = 'screen-frame flex flex-col justify-center py-16 lg:min-h-[calc(100svh-72px)] lg:py-12';
const h2 = 'font-display text-[clamp(38px,4.4vw,60px)] leading-[1.02] tracking-[-0.02em] text-kopi-950';

export function About() {
  const facts = [
    { value: site.rating.score, label: `${site.rating.count} ulasan di Google Maps` },
    { value: '70–100', label: 'orang muat di lantai dua' },
    { value: '10–20', label: 'jam buka, setiap hari' },
  ];
  return (
    <section id="tentang" className="screen-frame grid lg:h-[calc(100svh-72px)] lg:min-h-[620px] lg:grid-cols-[0.95fr_1.05fr]">
      <img
        src={site.photos.wedangAsli}
        alt="Wedang uwuh merah dalam karaf kaca dan gelas kecil di meja kayu kedai"
        width={864}
        height={1024}
        loading="lazy"
        className="h-[360px] w-full object-cover object-[50%_70%] sm:h-[460px] lg:h-full"
      />
      <div className="flex flex-col justify-center px-5 py-14 sm:px-8 lg:px-16 lg:py-12 xl:px-20">
        <h2 data-reveal className={cx(h2, '[text-wrap:pretty]')}>
          Rempah direbus pelan, diminum sambil memandang Merapi
        </h2>
        <p className="mt-5 max-w-[56ch] text-[16px] leading-[1.7] text-kopi-700">
          Wedang Uwuh Bu Ngadi ada di tepi jalan Patuk–Tawang, Gunungkidul. Wedangnya diracik sendiri dari secang,
          jahe bakar, cengkeh, dan kayu manis, lalu disajikan di balkon kayu lantai dua yang menghadap lembah.
        </p>
        <p className="mt-3 max-w-[56ch] text-[16px] leading-[1.7] text-kopi-700">
          Selain wedang ada jamu, kopi, teh, dan masakan rumahan seperti nasi pecel, soto ayam, dan mendoan.
        </p>
        <dl className="mt-8 grid max-w-[560px] grid-cols-3 border-t-2 border-kopi-950">
          {facts.map((f, i) => (
            <div key={f.label} className={cx('pt-4 pr-3', i > 0 && 'border-l border-kopi-200 pl-4')}>
              <dt className="sr-only">{f.label}</dt>
              <dd className="whitespace-nowrap font-display text-[clamp(26px,3.4vw,46px)] leading-none tabular-nums text-kopi-950">{f.value}</dd>
              <dd className="mt-1.5 text-[13px] leading-snug text-kopi-600">{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const menuTabs = [
  { id: 'minuman', label: 'Wedang, kopi & teh', cats: ['wedang', 'kopi', 'teh'] },
  { id: 'jamu', label: 'Jamu', cats: ['jamu'] },
  { id: 'makanan', label: 'Makanan & camilan', cats: ['makanan', 'snack', 'tambahan'] },
];

export function MenuShowcase() {
  const [tab, setTab] = useState(menuTabs[0].id);
  const active = menuTabs.find((t) => t.id === tab);
  const items = initialMenu.filter((m) => active.cats.includes(m.category)).slice(0, 4);

  return (
    <section id="menu" className={cx(frame, 'bg-kertas')}>
      <div className={wrap}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 data-reveal className={h2}>
            Menu kedai
          </h2>
          <Link to="/menu" className={cx(btnSecondary, 'rounded-[6px] bg-transparent')}>
            Lihat semua {initialMenu.length} menu
          </Link>
        </div>

        <div role="tablist" aria-label="Kategori menu" className="mt-7 flex gap-6 overflow-x-auto border-b border-kopi-200">
          {menuTabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cx(
                '-mb-px min-h-[46px] shrink-0 border-b-2 text-[14px] font-semibold transition-colors',
                tab === t.id ? 'border-terakota-700 text-kopi-950' : 'border-transparent text-kopi-600 hover:text-kopi-950',
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <ul role="tabpanel" className="mt-7 grid grid-cols-2 gap-x-4 gap-y-7 lg:grid-cols-4 lg:gap-6">
          {items.map((dish) => (
            <li key={dish.id}>
              <Link to="/menu" className="group block">
                <span className="block overflow-hidden rounded-[4px] bg-kopi-100">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    width={640}
                    height={640}
                    loading="lazy"
                    className="aspect-[4/4.3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] lg:max-h-[min(340px,38svh)]"
                  />
                </span>
                <span className="mt-3 flex items-baseline justify-between gap-2">
                  <span className="text-[15px] font-semibold text-kopi-950">{dish.name}</span>
                  <span className="shrink-0 text-[14px] font-semibold tabular-nums text-terakota-700">
                    {formatRupiah(dish.price)}
                  </span>
                </span>
                <span className="mt-1 line-clamp-2 block text-[13px] leading-relaxed text-kopi-600">{dish.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Atmosphere() {
  const photos = [
    { src: '/images/menu/kopi-tubruk.webp', alt: 'Secangkir kopi tubruk di meja kayu kedai', caption: 'Kopi tubruk di meja kayu' },
    { src: site.photos.jamuPatuk, alt: 'Jamu di pagar balkon menghadap lembah', caption: 'Pagar balkon, menghadap lembah' },
  ];
  return (
    <section id="suasana" className={frame}>
      <div className={cx(wrap, 'grid gap-3 lg:h-[min(640px,calc(100svh-168px))] lg:grid-cols-[1.45fr_1fr_1fr] lg:grid-rows-2')}>
        <figure className="relative h-[380px] overflow-hidden rounded-[4px] lg:row-span-2 lg:h-auto">
          <img
            src={site.photos.hero}
            alt="Meja dan kursi kayu di balkon lantai dua dengan lampu anyaman"
            width={1440}
            height={960}
            loading="lazy"
            className="size-full object-cover object-[22%_50%]"
          />
          <figcaption className="absolute bottom-3 left-4 text-[13px] font-semibold text-white [text-shadow:0_1px_8px_rgb(0_0_0/0.6)]">
            Balkon lantai dua
          </figcaption>
        </figure>

        <div className="flex flex-col justify-end rounded-[4px] bg-kopi-950 p-7 text-kertas-tua lg:col-span-2">
          <h2 data-reveal className="font-display text-[clamp(38px,4.4vw,60px)] leading-none">
            Suasana kedai
          </h2>
          <p className="mt-3 max-w-[48ch] text-[15px] leading-relaxed text-kopi-200">
            Lampu anyaman, meja kayu, dan angin dari lembah. Datang sore hari kalau ingin melihat matahari turun di belakang
            perbukitan.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:col-span-2">
          {photos.map((p) => (
            <figure key={p.src} className="relative h-[200px] overflow-hidden rounded-[4px] lg:h-auto">
              <img src={p.src} alt={p.alt} width={640} height={640} loading="lazy" className="size-full object-cover" />
              <figcaption className="absolute bottom-3 left-3.5 text-[12px] font-semibold text-white [text-shadow:0_1px_8px_rgb(0_0_0/0.6)]">
                {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Facilities() {
  const rows = [
    {
      img: site.photos.hero,
      title: 'Balkon menghadap Merapi',
      desc: 'Lantai dua, paling enak menjelang matahari terbenam.',
      action: 'Lihat rute',
      href: site.mapsUrl,
    },
    {
      img: site.photos.jamuPatuk,
      title: 'Rombongan dan acara',
      desc: 'Muat 70–100 orang. Pesan tempat dulu lewat WhatsApp.',
      action: 'Pesan tempat',
      href: '#rombongan',
    },
    {
      img: '/images/menu/nasi-pecel.webp',
      title: 'Masakan rumahan',
      desc: 'Nasi pecel, soto ayam, nasi telur, dan mendoan hangat.',
      action: 'Lihat menu',
      to: '/menu',
    },
    {
      img: site.photos.wedangAsli,
      title: 'Rempah untuk dibawa pulang',
      desc: 'Wedang uwuh kering untuk diseduh di rumah, juga dijual di Tokopedia.',
      action: 'Buka Tokopedia',
      href: site.tokopediaUrl,
    },
  ];
  const actionCls = 'shrink-0 text-[13px] font-semibold text-terakota-700 underline-offset-4 hover:underline';

  return (
    <section id="fasilitas" className={cx(frame, 'bg-kertas')}>
      <div className={cx(wrap, 'grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16')}>
        <div>
          <h2 data-reveal className={h2}>
            Yang ada di kedai
          </h2>
          <p className="mt-5 max-w-[36ch] text-[16px] leading-[1.7] text-kopi-700">
            Datang berdua, sekeluarga, atau satu bus wisata, semuanya kebagian tempat duduk.
          </p>
        </div>
        <ul className="border-t-2 border-kopi-950">
          {rows.map((r) => (
            <li key={r.title} className="grid grid-cols-[72px_1fr] items-center gap-4 border-b border-kopi-200 py-4 sm:grid-cols-[104px_1fr_auto] sm:gap-6">
              <img src={r.img} alt="" width={208} height={152} loading="lazy" className="h-[56px] w-[72px] rounded-[4px] object-cover sm:h-[76px] sm:w-[104px]" />
              <div>
                <h3 className="font-display text-[22px] leading-tight text-kopi-950 sm:text-[27px]">{r.title}</h3>
                <p className="mt-1 text-[14px] text-kopi-600">{r.desc}</p>
              </div>
              <span className="col-start-2 sm:col-start-auto">
                {r.to ? (
                  <Link to={r.to} className={actionCls}>
                    {r.action}
                  </Link>
                ) : (
                  <a
                    href={r.href}
                    {...(r.href.startsWith('#') ? {} : { target: '_blank', rel: 'noreferrer' })}
                    className={actionCls}
                  >
                    {r.action}
                  </a>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export const groupMessage =
  'Halo Bu Ngadi, kami rombongan sekitar 25 orang ingin datang hari Sabtu sore. Apakah masih ada tempat di lantai dua?';
export const waGroup = whatsappUrl(groupMessage);
