import { trooperLogomarkForSize } from '@/lib/trooperLogomark';

/** A product's mark on a tile. Products without a supplied logo get their first letter. */
export default function CompareMark({
  name,
  logo,
  size = 56,
}: {
  name: string;
  logo?: { src: string; mono?: boolean };
  size?: number;
}) {
  const ours = name === 'Trooper';
  // Trooper's mark is a full tile. The others are bare marks, so they get room around them.
  const inner = ours ? size : Math.round(size * 0.54);
  const src = ours ? trooperLogomarkForSize(size) : logo?.src;
  return (
    <span
      aria-hidden
      className="inline-flex shrink-0 items-center justify-center overflow-hidden bg-white shadow-xs ring-1 ring-black/[0.08]"
      style={{ width: size, height: size, borderRadius: size * 0.28 }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" width={inner} height={inner} className={`object-contain ${logo?.mono ? 'theme-invert' : ''}`} style={{ width: inner, height: inner }} />
      ) : (
        <span className="font-display font-semibold text-ink" style={{ fontSize: size * 0.4 }}>
          {name[0]}
        </span>
      )}
    </span>
  );
}
