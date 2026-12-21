"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Glory } from "next/font/google";

const glory = Glory({
  subsets: ["latin"],
  variable: "--font-glory",
});

const images = [
  "/school-img01.jpeg",
  "/school-img02.jpeg",
  "/school-img03.jpeg",
];

const HeroSection = ({
  studentCount,
  teacherCount,
}: {
  studentCount: number;
  teacherCount: number;
}) => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-150 overflow-hidden text-white">
      {/* Background Images */}
      {images.map((image, index) => (
        <div
          key={image}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            currentImage === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={image}
            alt="Shri Krishna Inter College"
            fill
            sizes="100vw"
            priority
            className="object-cover object-center"
          />
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Content */}
      <div
        className={`${glory.variable} relative z-10 mx-auto flex min-h-150 max-w-7xl items-center px-4 py-16 md:px-8`}
      >
        <div>
          <h1 className="mb-5 font-(--font-glory) text-4xl leading-[1.1] tracking-[-0.5px] sm:text-5xl md:text-6xl">
            <span className="block">Inspiring Minds.</span>

            <span className="block text-yellow-300">
              Building Futures.
            </span>
          </h1>

          <p className="max-w-xl text-sm leading-7 text-white/90 md:text-base">
            A nurturing environment where curiosity, creativity, and
            character come together.
          </p>
        </div>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => setCurrentImage(index)}
            aria-label={`Show school image ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-500 ${
              currentImage === index
                ? "w-8 bg-yellow-300"
                : "w-2 bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;