"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function Pembuka() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Scroll Reveal Animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    const currentSection = sectionRef.current;

    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-black px-5 py-16 text-center sm:py-20"
    >
      {/* Background Foto dengan Zoom Animation */}
      <Image
        src="/images/pembuka.jpeg"
        alt="Foto pasangan Gelvin"
        fill
        priority
        sizes="100vw"
        className={`object-cover object-center transition-all duration-[2500ms] ease-out ${
          isVisible ? "scale-100 opacity-100" : "scale-110 opacity-0"
        }`}
      />

      {/* Dark Transparent Overlay */}
      <div
        className={`absolute inset-0 bg-black/60 transition-opacity duration-[2000ms] ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Container Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center rounded-[28px] border border-white/20 bg-black/15 px-6 py-8 text-center text-white backdrop-blur-[2px] sm:px-8 sm:py-9">
        {/* Aksara Bali */}
        <div
          className={`mb-2 transition-all duration-[1500ms] ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0"
          }`}
        >
          <Image
            src="/images/aksara.png"
            alt="Aksara Bali Om Swastyastu"
            width={320}
            height={120}
            priority
            className="h-auto w-[125px] object-contain sm:w-[150px] md:w-[170px]"
          />
        </div>

        {/* Om Swastyastu */}
        <h2
          className={`mb-3 text-[1.8rem] font-normal tracking-wide text-white transition-all duration-[1500ms] delay-300 ease-out sm:text-[2.1rem] md:text-[2.4rem] ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
          }}
        >
          Om Swastyastu
        </h2>

        {/* Kata Pengantar */}
        <p
          style={{ fontFamily: "var(--font-poppins-custom)" }}
          className={`mx-auto max-w-sm text-xs font-normal leading-[1.8] tracking-[0.08em] text-white sm:text-sm ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          } transition-all duration-[1500ms] delay-700 ease-out`}
        >
          Atas Asung Kertha Wara Nugraha Ida Sang Hyang Widhi Wasa/Tuhan Yang
          Maha Esa kami bermaksud mengundang Bapak/Ibu/Saudara/i pada upacara
          tigang sasih putra kami.
        </p>
      </div>
    </section>
  );
}
