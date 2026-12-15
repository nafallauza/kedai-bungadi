import { useState } from 'react';
import { cx } from './ui';

// Ciri khas area tamu: kartu pos bertepi prangko dari Patuk
// Span (bukan div) supaya sah di dalam <button>. Bayangan di pembungkus: filter pada elemen bermask ikut terpotong mask
export function PostcardFace({ className, innerClassName, children }) {
  return (
    <span className={cx('block drop-shadow-[0_10px_22px_rgb(31_26_21/0.22)]', className)}>
      <span className="stamp-edge block size-full bg-kertas">
        <span className={cx('block size-full', innerClassName)}>{children}</span>
      </span>
    </span>
  );
}

export function Postmark({ lines, className = 'size-[72px] text-[9px]' }) {
  return (
    <span
      aria-hidden="true"
      className={cx(
        'grid shrink-0 rotate-[-14deg] place-items-center rounded-full border-2 border-terakota-700/80 text-center font-bold leading-tight tracking-[0.06em] text-terakota-700/85',
        className,
      )}
    >
      <span>
        {lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </span>
    </span>
  );
}

// Kartu pos yang bisa dibalik (klik, Enter, atau Spasi); kedua sisi tetap terbaca pembaca layar
export function Postcard({ front, back, label, className, innerClassName }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setFlipped((v) => !v)}
      aria-pressed={flipped}
      className={cx('group block text-left [perspective:1200px]', className)}
    >
      <span className="sr-only">{label}</span>
      <span
        className={cx(
          'relative block size-full transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] [transform-style:preserve-3d]',
          flipped && '[transform:rotateY(180deg)]',
        )}
      >
        <PostcardFace className="absolute inset-0 [backface-visibility:hidden]" innerClassName={innerClassName}>{front}</PostcardFace>
        <PostcardFace className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]" innerClassName={innerClassName}>{back}</PostcardFace>
      </span>
    </button>
  );
}
