"use client";

import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pause,
  Play,
} from "lucide-react";
import { useEffect, useState } from "react";

const extraPhotos: string[] = JSON.parse(process.env.NEXT_PUBLIC_SCHOOL_PHOTOS ?? "[]");
const photos = [
  { src: "/school-img03.jpeg", label: "School courtyard" },
  { src: "/school-img02.jpeg", label: "Campus entrance" },
  { src: "/school-img01.jpeg", label: "School gathering" },
  ...extraPhotos.map((src, i) => ({ src, label: "Campus photo " + (i + 4) })),
];

export default function HeroSection() {
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(
      () => setSlide((i) => (i + 1) % photos.length),
      8000,
    );
    return () => clearInterval(timer);
  }, [playing]);

  function move(step: number) {
    setPlaying(false);
    setSlide((i) => (i + step + photos.length) % photos.length);
  }

  return (
    <section className="campus" aria-label="School campus">
      <div className="campus-photos">
        {photos.map(({ src, label }, i) => (
          <Image
            key={src}
            src={src}
            alt={label}
            aria-hidden={slide !== i}
            fill
            sizes="100vw"
            priority={i === 0}
            className={slide === i ? "opacity-100" : "opacity-0"}
          />
        ))}
      </div>
      <div className="frame cover">
        <p className="campus-location">
          <MapPin size={16} aria-hidden="true" /> Gaddopur, Jaunpur · Est. 2004
        </p>
        <h1>
          Shri Krishna
          <span>Inter College</span>
        </h1>
        <p className="campus-intro">
          LKG to Class 12 · Hindi &amp; English Medium · UP Board
        </p>
        <div className="actions">
          <a className="cta gold" href="#contact">
            Admission enquiry <ArrowRight size={17} />
          </a>
          <a className="cta outline-btn" href="#about">About us</a>
        </div>
        <div className="slides" role="group" aria-label="Campus gallery">
          <div className="previews">
            {photos.map(({ src, label }, i) => (
              <button key={src} aria-label={`Show ${label}`} aria-pressed={slide === i}
                onClick={() => move(i - slide)}>
                <Image src={src} alt="" fill sizes="64px" />
              </button>
            ))}
          </div>
          <span className="photo-count" aria-live={playing ? "off" : "polite"}>
            {slide + 1} / {photos.length}
          </span>
          <button aria-label="Previous photo" onClick={() => move(-1)}>
            <ChevronLeft />
          </button>
          <button
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <button aria-label="Next photo" onClick={() => move(1)}>
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}
