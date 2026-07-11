"use client";

import { useEffect, useState, useCallback } from "react";
import { HERO_SLIDES } from "@/data/products";

export default function Carousel() {
  const [index, setIndex] = useState(0);
  const total = HERO_SLIDES.length;

  const next = useCallback(() => setIndex((i) => (i + 1) % total), [total]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + total) % total), [total]);

  useEffect(() => {
    const id = setInterval(next, 4500);
    return () => clearInterval(id);
  }, [next]);

  const slide = HERO_SLIDES[index];

  return (
    <section className="mx-auto max-w-7xl px-4 pt-6">
      <div className="relative overflow-hidden rounded-3xl shadow-xl ring-4 ring-rosasuave">
        <div className="relative h-[280px] w-full sm:h-[380px] md:h-[440px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={index}
            src={slide.image}
            alt={slide.title}
            className="animate-fade h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-azuloscuro/80 via-azuloscuro/20 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
            <span className="inline-block rounded-full bg-rosafuerte px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              ⭐ Populares
            </span>
            <h2 className="mt-3 max-w-lg text-3xl font-extrabold text-white drop-shadow sm:text-4xl">
              {slide.title}
            </h2>
            <p className="mt-2 max-w-md text-sm text-rosaclaro sm:text-base">
              {slide.subtitle}
            </p>
            <a
              href="#catalogo"
              className="mt-4 inline-block rounded-full bg-white px-5 py-2 text-sm font-bold text-rosafuerte shadow hover:bg-rosaclaro"
            >
              Ver catálogo
            </a>
          </div>
        </div>

        {/* Flechas */}
        <button
          onClick={prev}
          aria-label="Anterior"
          className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-azuloscuro shadow hover:bg-white"
        >
          ‹
        </button>
        <button
          onClick={next}
          aria-label="Siguiente"
          className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-azuloscuro shadow hover:bg-white"
        >
          ›
        </button>

        {/* Puntos */}
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Ir al slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                i === index ? "w-7 bg-rosafuerte" : "w-2.5 bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
