"use client";

import Image from "next/image";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { useEffect, useState } from "react";

const photos = [
  "/school-img03.jpeg",
  "/school-img02.jpeg",
  "/school-img01.jpeg",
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
      {photos.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          sizes="100vw"
          priority={i === 0}
          className={slide === i ? "opacity-100" : "opacity-0"}
        />
      ))}
      <div className="frame cover">
        <p className="kicker">Gaddopur, Jaunpur</p>
        <h1>
          Inspiring Minds.
          <br />
          <em>Building Futures.</em>
        </h1>
        <p>
          Shri Krishna Inter College offers Hindi and English medium education
          from LKG through Class 12.
        </p>
        <div className="actions">
          <a className="cta gold" href="#admissions">
            Admissions <ArrowRight size={18} />
          </a>
          <a className="cta outline-btn" href="#about">
            About our school
          </a>
        </div>
        <div className="slides">
          <span>0{slide + 1} / 03</span>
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
