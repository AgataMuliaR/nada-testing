/**
 * Aset brand NĀDĀ (nada-brand/2. Logo & 3. Brand Elements), disimpan di public/brand
 * sebagai PNG transparan lalu dipakai sebagai CSS mask: warnanya mengikuti `color`
 * (currentColor), jadi satu file bisa tampil dalam keenam warna brand.
 */

type MaskProps = { className?: string; title?: string; style?: React.CSSProperties };

function Mask({ src, ratio, className = "", title, style }: MaskProps & { src: string; ratio: string }) {
  return (
    <span
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`brand-mask ${className}`}
      style={{ maskImage: `url(${src})`, WebkitMaskImage: `url(${src})`, aspectRatio: ratio, ...style }}
    />
  );
}

/** Logogram: empat huruf Nun yang mekar menjadi bunga. */
export function Logogram(p: MaskProps) {
  return <Mask src="/brand/logogram.png" ratio="480 / 458" {...p} />;
}

/** Logotype NĀDĀ, opsional dengan tagline "A Call to Modesty and Faith". */
export function Logotype({ tagline = false, ...p }: MaskProps & { tagline?: boolean }) {
  return tagline ? (
    <Mask src="/brand/logotype-tagline.png" ratio="1000 / 389" {...p} />
  ) : (
    <Mask src="/brand/logotype.png" ratio="900 / 225" {...p} />
  );
}

/** Logo sekunder: huruf Nun kaligrafi. */
export function NunMark(p: MaskProps) {
  return <Mask src="/brand/nun.png" ratio="480 / 640" {...p} />;
}

const SHAPES = {
  petal: "1 / 1",        // bunga empat kelopak, garis
  star: "1 / 1",         // bunga empat kelopak, isi
  rings4: "1 / 1",       // empat lingkaran, garis
  bloom: "1 / 1",        // empat lingkaran berpotongan, isi
  clover: "1 / 1",       // bunga empat lingkaran, isi
  quatrefoil: "1 / 1",   // bunga empat lingkaran, garis
  arch: "400 / 466",     // tumpukan lengkung
  ripple: "400 / 292",   // lingkaran berlapis
  spark: "1 / 1",        // bintang delapan, isi
  "spark-line": "1 / 1", // bintang delapan, garis
} as const;

export type ShapeName = keyof typeof SHAPES;

/** Elemen visual brand (dekoratif). */
export function Shape({ name, ...p }: MaskProps & { name: ShapeName }) {
  return <Mask src={`/brand/el-${name}.png`} ratio={SHAPES[name]} {...p} />;
}
