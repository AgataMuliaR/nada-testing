/**
 * Pembungkus tata letak. Dulu memunculkan isi saat di-scroll; sekarang isi selalu tampil
 * (pedoman desain: kartu dan baris tidak fade-in saat scroll; gerak hanya pada hero
 * saat halaman dimuat dan pada hover). Props `stagger` diterima demi kompatibilitas.
 */
export function Reveal({
  children,
  as: Tag = "div",
  stagger: _stagger = false,
  className,
  ...rest
}: {
  children: React.ReactNode;
  as?: "div" | "section" | "ul" | "header";
  stagger?: boolean;
  className?: string;
} & React.HTMLAttributes<HTMLElement>) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const T = Tag as any;
  return (
    <T className={className} {...rest}>
      {children}
    </T>
  );
}
