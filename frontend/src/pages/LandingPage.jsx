import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, MessageCircle } from 'lucide-react';
import gsap from 'gsap';
import { site } from '../data/site';
import { initScroll, revealWords } from '../lib/scroll';
import { Logo, cx } from '../components/ui';
import Hero, { wrap } from '../components/landing/Hero';
import { About, Atmosphere, Facilities, MenuShowcase, waGroup } from '../components/landing/sections';
import { Group, SiteFooter, Visit } from '../components/landing/visit';

const nav = [
  { href: '#tentang', label: 'Tentang' },
  { href: '#menu', label: 'Menu' },
  { href: '#suasana', label: 'Suasana' },
  { href: '#fasilitas', label: 'Fasilitas' },
  { href: '#kunjungi', label: 'Kunjungi' },
];

export default function LandingPage() {
  const heroRef = useRef(null);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const stopScroll = initScroll();
    const stopReveal = revealWords([...document.querySelectorAll('[data-reveal]')]);
    // Satu momen di hero: foto balkon bergeser pelan saat halaman discroll
    const parallax = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? null
      : gsap.to('[data-parallax]', {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true },
        });
    const io = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), { threshold: 0.15 });
    io.observe(heroRef.current);
    return () => {
      io.disconnect();
      parallax?.scrollTrigger?.kill();
      parallax?.kill();
      stopReveal();
      stopScroll();
    };
  }, []);

  return (
    <div className="tamu-ui min-h-dvh text-kopi-900">
      <header className="sticky top-0 z-40 border-b border-kopi-950/10 bg-kopi-50/92 backdrop-blur-md">
        <div className={cx(wrap, 'flex h-[72px] items-center justify-between gap-4')}>
          <Link to="/" aria-label="Beranda Wedang Uwuh Bu Ngadi" className="min-w-0">
            <Logo />
          </Link>
          <nav aria-label="Navigasi beranda" className="hidden items-center gap-7 lg:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="py-3 text-[14px] font-medium text-kopi-700 hover:text-kopi-950">
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href={waGroup}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-2 rounded-[6px] border border-kopi-950/20 px-4 text-[14px] font-semibold text-kopi-950 hover:bg-kopi-950 hover:text-white"
          >
            <MessageCircle strokeWidth={1.75} className="size-4" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">Reservasi</span>
          </a>
        </div>
      </header>

      <main>
        <Hero heroRef={heroRef} />
        <About />
        <MenuShowcase />
        <Atmosphere />
        <Facilities />
        <Group />
        <Visit />
      </main>
      <SiteFooter />

      {/* HP/tablet: rute selalu terjangkau setelah hero lewat */}
      <div
        className={cx(
          'fixed inset-x-3 bottom-3 z-40 flex gap-2 transition-all duration-300 lg:hidden',
          pastHero ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
        )}
      >
        <a
          href={site.mapsUrl}
          target="_blank"
          rel="noreferrer"
          tabIndex={pastHero ? 0 : -1}
          className="flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-[8px] bg-terakota-700 text-[15px] font-semibold text-white shadow-lift"
        >
          <MapPin strokeWidth={1.75} className="size-4" aria-hidden="true" />
          Rute ke kedai
        </a>
        <Link
          to="/menu"
          tabIndex={pastHero ? 0 : -1}
          className="flex min-h-[52px] items-center rounded-[8px] bg-kopi-950 px-5 text-[15px] font-semibold text-white shadow-lift"
        >
          Menu
        </Link>
      </div>
    </div>
  );
}
