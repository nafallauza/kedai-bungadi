import { Link } from 'react-router-dom';
import { btnPrimary, btnSecondary, Logo } from '../components/ui';
import { PostcardFace, Postmark } from '../components/Postcard';

export default function NotFoundPage() {
  return (
    <main className="tamu-ui flex min-h-dvh flex-col items-center justify-center bg-kopi-50 px-5 text-center">
      <Logo />
      <PostcardFace className="mt-8 w-full max-w-[380px] rotate-[-1.5deg]" innerClassName="relative px-6 pt-7 pb-6">
        <Postmark lines={['KEMBALI', '★', 'KE PENGIRIM']} className="absolute top-4 right-4 size-[62px] text-[7px]" />
        <h1 className="pr-16 text-left font-display text-[34px] leading-[1.05] text-kopi-950">Halaman tidak ditemukan</h1>
        <p className="mt-3 border-t border-dashed border-kopi-300 pt-3 text-left text-sm leading-relaxed text-kopi-600">
          Alamatnya mungkin sudah berubah. Kembali ke beranda atau langsung lihat menu kedai.
        </p>
      </PostcardFace>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className={btnPrimary}>
          Ke beranda
        </Link>
        <Link to="/menu" className={btnSecondary}>
          Lihat menu
        </Link>
      </div>
    </main>
  );
}
