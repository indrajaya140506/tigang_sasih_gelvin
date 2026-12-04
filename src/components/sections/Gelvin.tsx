"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function Gelvin() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="gelvin"
      className="relative flex min-h-[750px] w-full items-end justify-center overflow-hidden bg-black sm:min-h-[850px] md:min-h-[900px]"
    >
      {/* Background Foto */}
      <img
        src="/images/galvin.jpeg"
        alt="Putu Gelvin Albern Danisvara"
        className={`absolute inset-0 h-full w-full object-cover object-[center_40%] transition-opacity duration-[1500ms] ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Gradasi Gelap di Bawah Foto */}
      <div className="absolute inset-x-0 bottom-0 z-[1] h-[45%] bg-gradient-to-t from-black/85 via-black/45 to-transparent" />

      {/* Konten Rata Kanan */}
      <div
        className={`relative z-10 w-full px-6 pb-24 text-right sm:px-10 sm:pb-28 md:pb-32 transition-all duration-[1500ms] ease-out ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
        }`}
      >
        {/* Nama Gelvin */}
        <h2
          className="ml-auto mt-2 w-full whitespace-nowrap text-right text-[clamp(24px,5.5vw,74px)] font-semibold leading-tight text-white"
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
            textShadow:
              "0 0 16px rgba(255,255,255,0.4), 0 0 28px rgba(255,255,255,0.15)",
          }}
        >
          Putu Galvin Albern Danisvara
        </h2>

        {/* Keterangan Orang Tua */}
        <div className="ml-auto mt-0 max-w-md space-y-0.5">
          <p
            className="text-xs font-light leading-relaxed tracking-[0.15em] text-white/85 sm:text-sm"
            style={{ fontFamily: "var(--font-poppins-custom)" }}
          >
            Putra dari pasangan
          </p>

          <p
            className="text-xs font-light leading-relaxed tracking-[0.15em] text-white/85 sm:text-sm"
            style={{ fontFamily: "var(--font-poppins-custom)" }}
          >
            Bripda Kadek Arya Agus Rudita &
          </p>

          <p
            className="text-xs font-light leading-relaxed tracking-[0.15em] text-white/85 sm:text-sm"
            style={{ fontFamily: "var(--font-poppins-custom)" }}
          >
            Ni Luh Vera Astuti
          </p>
        </div>
      </div>
    </section>
  );
}
