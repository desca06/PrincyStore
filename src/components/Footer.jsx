import Link from "next/link";
import { CATEGORIES } from "@/data/products";

export default function Footer() {
  return (
    <footer className="mt-10 bg-azuloscuro text-rosaclaro">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <p className="font-script text-2xl text-rosamedio">Princy Store</p>
          <p className="mt-2 text-sm text-rosaclaro/70">
            Ven a adquirir los mejores regalos para ti o bien para una persona especial en tú vida 😊🩷
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-rosamedio">
            Tienda
          </h4>
          <ul className="space-y-1 text-sm">
            <li>
              <Link href="/" className="text-rosaclaro/70 hover:text-white">
                Inicio
              </Link>
            </li>
            <li>
              <Link href="/comprar" className="text-rosaclaro/70 hover:text-white">
                Carrito y Compra
              </Link>
            </li>
            <li>
              <Link href="/#catalogo" className="text-rosaclaro/70 hover:text-white">
                Catálogo
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-rosamedio">
            Contacto
          </h4>
          <ul className="space-y-1 text-sm text-rosaclaro/70">
            <li>
              <a
                href="https://maps.app.goo.gl/NgVB9oVmSkjDPjJ96"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <span>📍</span>
                <span>12av. 7-78 Zona 11 Col. Roosevelt</span>
              </a>    
            </li>
            <li>📞 1234 5678</li>
            <li>🕒 Lun a Sáb, 07:00 - 17:00</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-rosaclaro/50">
        © {new Date().getFullYear()} Princy Store — Hecho con 💕 para momentos especiales.
      </div>
    </footer>
  );
}
