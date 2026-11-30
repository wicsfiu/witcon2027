import { useState } from "react";

import slide1 from "../assets/slide3.jpg";
import slide2 from "../assets/slide2.jpg";
import slide3 from "../assets/slide1.jpg";

const slides = [slide1, slide2, slide3];

function Arrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {dir === "left" ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 6l6 6-6 6" />}
    </svg>
  );
}

const arrowBtn =
  "grid place-items-center w-11 h-11 rounded-full bg-cream text-pink shadow-md " +
  "hover:bg-pink hover:text-cream hover:scale-105 active:scale-95 transition " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-deep-green";

export default function Carousel() {
  const [index, setIndex] = useState(0);
  const go = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Photo frame */}
      <div className="relative aspect-[4/3] rounded-3xl bg-cream p-2.5 shadow-xl -rotate-1">
        <div className="relative w-full h-full overflow-hidden rounded-2xl">
          {slides.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`WiTCON photo ${i + 1} of ${slides.length}`}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                i === index ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-5 flex items-center justify-center gap-5">
        <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={arrowBtn}>
          <Arrow dir="left" />
        </button>

        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to photo ${i + 1}`}
              aria-current={i === index}
              className={`h-2.5 rounded-full transition-all ${
                i === index ? "w-7 bg-pink" : "w-2.5 bg-cream/80 hover:bg-cream"
              }`}
            />
          ))}
        </div>

        <button type="button" onClick={() => go(1)} aria-label="Next photo" className={arrowBtn}>
          <Arrow dir="right" />
        </button>
      </div>
    </div>
  );
}