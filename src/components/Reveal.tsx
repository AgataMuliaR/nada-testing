"use client";

import { useEffect, useRef } from "react";

/**
 * Pembungkus tampilan saja: memunculkan isi dengan lembut saat masuk layar.
 * Tanpa JS (atau dengan prefers-reduced-motion) isi langsung terlihat — lihat globals.css.
 * `stagger` menganimasikan anak langsung satu per satu (dipakai untuk grid).
 */
export function Reveal({
  children,
  as: Tag = "div",
  stagger = false,
  className,
  ...rest
}: {
  children: React.ReactNode;
  as?: "div" | "section" | "ul" | "header";
  stagger?: boolean;
  className?: string;
} & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      el.setAttribute("data-shown", "");
      io?.disconnect();
      window.removeEventListener("scroll", check);
    };
    // Cadangan selain IntersectionObserver: tampilkan bila sudah di/atas layar
    // (mis. setelah lompat ke anchor atau scroll sangat cepat).
    const check = () => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) show();
    };
    const io =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && show(), {
            rootMargin: "0px 0px -8% 0px",
            threshold: 0.08,
          });
    io?.observe(el);
    window.addEventListener("scroll", check, { passive: true });
    check();
    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", check);
    };
  }, []);

  const attrs = stagger ? { "data-reveal-stagger": "" } : { "data-reveal": "" };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const T = Tag as any;
  return (
    <T ref={ref} className={className} {...attrs} {...rest}>
      {children}
    </T>
  );
}
