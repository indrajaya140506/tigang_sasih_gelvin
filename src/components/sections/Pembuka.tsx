"use client";

import { useEffect, useRef, useState } from "react";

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
      className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-[#241812] px-5 py-16 text-center sm:py-20"
    >
      {/* Container Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center rounded-[28px] bg-transparent px-6 py-8 text-center text-white sm:px-8 sm:py-9">
        {/* Aksara Bali */}
        <div
          className={`mb-2 transition-all duration-[1500ms] ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0"
          }`}
        >
          <img
            src="/images/aksara.png"
            alt="Aksara Bali Om Swastyastu"
            className="h-auto w-[135px] object-contain sm:w-[150px] md:w-[165px]"
          />
        </div>

        {/* Om Swastyastu */}
        <h2
          className={`mb-4 text-[1.9rem] font-normal tracking-wide text-white transition-all duration-[1500ms] delay-300 ease-out sm:text-[2.1rem] md:text-[2.3rem] ${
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
          className={`mx-auto max-w-sm text-[0.78rem] font-normal leading-[1.9] tracking-[0.04em] text-white ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          } transition-all duration-[1500ms] delay-700 ease-out`}
        >
          Atas Asung Kertha Wara Nugraha Ida Sang Hyang Widhi Wasa/Tuhan Yang
          Maha Esa kami bermaksud mengundang Bapak/Ibu/Saudara/i pada upacara
          tigang sasih putra kami.
        </p>

        {/* Tigang Sasih */}
        <h3
          className={`mt-8 text-[2rem] font-normal tracking-wide text-white transition-all duration-[1500ms] delay-1000 ease-out sm:text-[2.2rem] md:text-[2.4rem] ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
          style={{
            fontFamily: "var(--font-cormorant), Georgia, serif",
          }}
        >
          Tigang Sasih
        </h3>
      </div>
    </section>
  );
}
