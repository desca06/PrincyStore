"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { CATEGORIES } from "@/data/products";
import { useCart } from "@/components/CartContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { count } = useCart();
  const router = useRouter();
  const pathname = usePathname();

  const submitSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/?buscar=${encodeURIComponent(q)}#catalogo` : `/#catalogo`);
    setOpen(false);
  };

  const goCategory = (slug) => {
    router.push(`/?categoria=${slug}#catalogo`);
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-azuloscuro/95 backdrop-blur shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            src="/img/LOGO.png"
            alt="Princy Store"
            width={80}
            height={80}
            className="rounded-full ring-2 ring-rosamedio"
            priority
          />
          <span className="hidden sm:block">
            <span className="block font-script text-xl leading-none text-rosaclaro">
              Princy
            </span>
            <span className="block text-[0.65rem] tracking-[0.35em] text-rosamedio">
              STORE
            </span>
          </span>
        </Link>

        {/* Buscador (desktop) */}
        <form
          onSubmit={submitSearch}
          className="ml-2 hidden flex-1 items-center md:flex"
        >
          <div className="flex w-full max-w-xl items-center rounded-full bg-white px-4 py-2 shadow-inner">
            <span className="text-rosafuerte">🔍</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busca peluches, tazas, piñatas..."
              className="w-full bg-transparent px-3 text-sm text-azuloscuro outline-none placeholder:text-rosamedio"
            />
            <button
              type="submit"
              className="rounded-full bg-rosafuerte px-4 py-1 text-xs font-semibold text-white hover:bg-rosamedio"
            >
              Buscar
            </button>
          </div>
        </form>

        <div className="ml-auto flex items-center gap-2">
          {/* Carrito */}
          <Link
            href="/comprar"
            className="relative flex items-center gap-1 rounded-full bg-rosafuerte px-4 py-2 text-sm font-semibold text-white hover:bg-rosamedio"
          >
            🛒 <span className="hidden sm:inline">Comprar</span>
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-white text-xs font-bold text-rosafuerte">
                {count}
              </span>
            )}
          </Link>
          
          {/* Toggle categorías (móvil) */}
          <button
            onClick={() => setOpen((o) => !o)}
            className="rounded-full bg-rosamedio px-3 py-2 text-sm font-semibold text-azuloscuro md:hidden"
            aria-label="Menú"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Barra de categorías (desktop) */}
      <nav className="hidden border-t border-white/10 bg-azuloscuro md:block">
        <ul className="mx-auto flex max-w-7xl flex-wrap items-center gap-1 px-4 py-2">
          {CATEGORIES.map((c) => (
            <li key={c.slug}>
              <button
                onClick={() => goCategory(c.slug)}
                className="rounded-full px-3 py-1.5 text-sm font-medium text-rosaclaro transition hover:bg-rosafuerte hover:text-white"
              >
                <span className="mr-1">{c.emoji}</span>
                {c.name}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Menú móvil */}
      {open && (
        <div className="border-t border-white/10 bg-azuloscuro px-4 py-4 md:hidden">
          <form onSubmit={submitSearch} className="mb-3 flex items-center rounded-full bg-white px-3 py-2">
            <span className="text-rosafuerte">🔍</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar productos..."
              className="w-full bg-transparent px-2 text-sm outline-none placeholder:text-rosamedio"
            />
          </form>
          <div className="grid grid-cols-2 gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.slug}
                onClick={() => goCategory(c.slug)}
                className="rounded-xl bg-white/10 px-3 py-2 text-left text-sm font-medium text-rosaclaro hover:bg-rosafuerte hover:text-white"
              >
                <span className="mr-1">{c.emoji}</span>
                {c.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
