import { Suspense } from "react";
import Carousel from "@/components/Carousel";
import Dashboard from "@/components/Dashboard";
import MapSection from "@/components/MapSection";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <main>
      {/* Carrusel de fotos justo debajo del navbar */}
      <Carousel />

      {/* Franja de beneficios */}
      <section className="mx-auto max-w-7xl px-4 pt-6">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { icon: "🏪", t: "Recogida en tienda", s: "Tú producto listo" },
            { icon: "🎁", t: "Arreglos únicos", s: "Hechos con amor" },
            { icon: "💳", t: "Pago seguro", s: "Fácil y confiable" },
            { icon: "✨", t: "Magia Disney", s: "Diseños especiales" },
          ].map((b) => (
            <div
              key={b.t}
              className="rounded-2xl bg-white p-4 text-center shadow-sm ring-1 ring-rosasuave/60"
            >
              <div className="text-2xl">{b.icon}</div>
              <p className="mt-1 text-sm font-bold text-azuloscuro">{b.t}</p>
              <p className="text-xs text-azuloscuro/60">{b.s}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dashboard con buscador y catálogo */}
      <Suspense fallback={<div className="p-10 text-center text-rosafuerte">Cargando catálogo...</div>}>
        <Dashboard />
      </Suspense>
      <MapSection/>
    </main>
  );
}
