export default function MapSection() {
  return (
    <section
      id="ubicacion"
      className="mx-auto max-w-7xl px-4 py-16"
    >
      <h2 className="text-center text-4xl font-bold text-rosafuerte">
        📍 Nuestra Ubicación
      </h2>

      <p className="mt-3 text-center text-gray-600">
        Ven a visitarnos. Será un gusto ayudarte a encontrar el regalo perfecto.
      </p>

      <div className="mt-8 overflow-hidden rounded-3xl shadow-2xl">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3860.732816383653!2d-90.5470995!3d14.6142905!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8589a13aaff9d94d%3A0x1ad4ad56de2b9cf7!2sPrincy%20Store!5e0!3m2!1ses-419!2sgt!4v1783734637132!5m2!1ses-419!2sgt"
          width="100%"
          height="450"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>

      <div className="mt-8 text-center">
        <a
          href="https://maps.google.com/?q=Princy+Store"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-xl bg-rosafuerte px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-rosamedio"
        >
          📍 Abrir en Google Maps
        </a>
      </div>
    </section>
  );
}