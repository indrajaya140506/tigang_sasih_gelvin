"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Gallery() {
  const [activeImage, setActiveImage] = useState<number | null>(null);

  // Foto gallery (otomatis membaca folder)
  const images = [
    "/images/putu.jpg",
    "/images/galery/3.jpg",
    "/images/galery/1.jpg",
    "/images/galery/flash.jpeg",
    "/images/galery/5.jpeg",
    "/images/galery/tu.jpg",
    "/images/galery/7.jpg",
    "/images/galery/8.jpeg",
    "/images/galery/9.jpeg",
    "/images/galery/10.jpeg",
  ];

  const closeGallery = () => setActiveImage(null);

  const nextImage = () => {
    setActiveImage((prev) =>
      prev === null ? null : (prev + 1) % images.length,
    );
  };

  const prevImage = () => {
    setActiveImage((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length,
    );
  };

  // Keyboard navigation
  useEffect(() => {
    if (activeImage === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeGallery();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeImage]);

  return (
    <>
      {/* Gallery Section */}
      <section
        id="gallery"
        className="relative w-full overflow-hidden bg-[#241812] px-3 pb-12 pt-14 sm:px-5 sm:pb-16 sm:pt-20"
      >
        {/* Heading */}
        <div className="mb-7 text-center sm:mb-10">
          <p
            style={{ fontFamily: "var(--font-great-vibes-custom)" }}
            className="mt-0 text-4xl font-normal leading-tight text-white sm:text-6xl"
          >
            Photo Gallery
          </p>
        </div>
        {/* Photo Grid + Scroll Animation */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.08,
              },
            },
          }}
          className="mx-auto flex w-full max-w-[600px] flex-col gap-3 sm:gap-4"
        >
          {Array.from({ length: Math.ceil(images.length / 3) }).map(
            (_, groupIndex) => {
              const startIndex = groupIndex * 3;
              const hasPortraitPhotos =
                Boolean(images[startIndex + 1]) ||
                Boolean(images[startIndex + 2]);

              return (
                <div key={groupIndex} className="flex flex-col gap-3 sm:gap-4">
                  {/* Foto Landscape */}
                  {images[startIndex] && (
                    <motion.button
                      onClick={() => setActiveImage(startIndex)}
                      variants={{
                        hidden: { opacity: 0, y: 25 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: {
                            duration: 0.6,
                            ease: "easeOut",
                          },
                        },
                      }}
                      className="group relative aspect-[16/9] w-full overflow-hidden rounded-[7px] border border-white/70 bg-[#493126] focus:outline-none"
                      aria-label={`Buka foto ${startIndex + 1}`}
                    >
                      <img
                        src={images[startIndex]}
                        alt={`Photo Gallery ${startIndex + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />

                      <span className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/30 group-active:bg-black/40" />
                    </motion.button>
                  )}

                  {/* Dua Foto Portrait - tampil hanya jika tersedia */}
                  {hasPortraitPhotos && (
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                      {[startIndex + 1, startIndex + 2].map((index) =>
                        images[index] ? (
                          <motion.button
                            key={index}
                            onClick={() => setActiveImage(index)}
                            variants={{
                              hidden: { opacity: 0, y: 25 },
                              visible: {
                                opacity: 1,
                                y: 0,
                                transition: {
                                  duration: 0.6,
                                  ease: "easeOut",
                                },
                              },
                            }}
                            className="group relative aspect-[3/4] w-full overflow-hidden rounded-[7px] border border-white/70 bg-[#493126] focus:outline-none"
                            aria-label={`Buka foto ${index + 1}`}
                          >
                            <img
                              src={images[index]}
                              alt={`Photo Gallery ${index + 1}`}
                              loading="lazy"
                              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                            />

                            <span className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/30 group-active:bg-black/40" />
                          </motion.button>
                        ) : null,
                      )}
                    </div>
                  )}
                </div>
              );
            },
          )}
        </motion.div>
      </section>

      {/* Fullscreen Photo Viewer */}
      {activeImage !== null && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 px-3"
          onClick={closeGallery}
        >
          {/* Top Navigation */}
          <div className="absolute left-0 top-0 z-10 flex w-full items-center justify-between px-5 py-4 text-white sm:px-8">
            <p className="text-sm font-medium tracking-wide">
              {activeImage + 1} / {images.length}
            </p>

            {/* Close Button */}
            <button
              onClick={closeGallery}
              className="flex h-10 w-10 items-center justify-center text-3xl font-light text-white transition-opacity hover:opacity-60"
              aria-label="Tutup galeri"
            >
              ×
            </button>
          </div>

          {/* Main Image */}
          <div
            className="relative flex h-full max-h-[85vh] w-full max-w-4xl items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              key={activeImage}
              src={images[activeImage]}
              alt={`Photo Gallery ${activeImage + 1}`}
              className="max-h-[85vh] max-w-full object-contain"
            />

            {/* Previous */}
            <button
              onClick={prevImage}
              className="absolute left-0 flex h-12 w-10 items-center justify-center bg-black/30 text-3xl text-white transition-colors hover:bg-black/60 sm:left-3 sm:h-14 sm:w-12"
              aria-label="Foto sebelumnya"
            >
              ‹
            </button>

            {/* Next */}
            <button
              onClick={nextImage}
              className="absolute right-0 flex h-12 w-10 items-center justify-center bg-black/30 text-3xl text-white transition-colors hover:bg-black/60 sm:right-3 sm:h-14 sm:w-12"
              aria-label="Foto selanjutnya"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </>
  );
}
