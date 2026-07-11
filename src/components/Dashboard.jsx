"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { PRODUCTS, CATEGORIES } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function Dashboard() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("todos");
  const [sort, setSort] = useState("relevancia");

  // Sincronizar con parámetros de la URL (buscador y categorías del navbar)
  useEffect(() => {
    const q = searchParams.get("buscar") || "";
    const cat = searchParams.get("categoria") || "todos";
    setSearch(q);
    setCategory(CATEGORIES.some((c) => c.slug === cat) ? cat : "todos");
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (category !== "todos") list = list.filter((p) => p.category === category);
    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.disney.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (sort === "menor") list.sort((a, b) => a.price - b.price);
    else if (sort === "mayor") list.sort((a, b) => b.price - a.price);
    else if (sort === "populares") list.sort((a, b) => Number(b.popular) - Number(a.popular));
    return list;
  }, [search, category, sort]);

  const activeCat = CATEGORIES.find((c) => c.slug === category);

  return (
    <section id="catalogo" className="mx-auto max-w-7xl px-4 py-10">
      <div className="mb-6 text-center">
        <h2 className="font-script text-3xl text-rosafuerte sm:text-4xl">
          Nuestro Catálogo
        </h2>
        <p className="mt-1 text-sm text-azuloscuro/70">
          Explora peluches, dulces, tazas, piñatas y más — con la magia de Disney ✨
        </p>
      </div>

      {/* Buscador del dashboard */}
      <div className="mb-6 flex flex-col items-stretch gap-3 rounded-2xl bg-white p-4 shadow-md ring-1 ring-rosasuave/60 md:flex-row md:items-center">
        <div className="flex flex-1 items-center rounded-full bg-rosaclaro/40 px-4 py-2">
          <span className="text-rosafuerte">🔍</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar productos por nombre, tema u ocasión..."
            className="w-full bg-transparent px-3 text-sm text-azuloscuro outline-none placeholder:text-azuloscuro/40"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="text-xs text-rosafuerte hover:underline"
            >
              limpiar
            </button>
          )}
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-full border border-rosasuave bg-white px-4 py-2 text-sm text-azuloscuro outline-none"
        >
          <option value="relevancia">Ordenar: Relevancia</option>
          <option value="populares">Más populares</option>
          <option value="menor">Precio: menor a mayor</option>
          <option value="mayor">Precio: mayor a menor</option>
        </select>
      </div>

      {/* Chips de categoría */}
      <div className="no-scrollbar mb-8 flex gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((c) => (
          <button
            key={c.slug}
            onClick={() => {
              setCategory(c.slug);
              router.replace(
                c.slug === "todos" ? "/#catalogo" : `/?categoria=${c.slug}#catalogo`,
                { scroll: false }
              );
            }}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${
              category === c.slug
                ? "bg-rosafuerte text-white shadow"
                : "bg-white text-azuloscuro ring-1 ring-rosasuave hover:bg-rosaclaro/50"
            }`}
          >
            <span className="mr-1">{c.emoji}</span>
            {c.name}
          </button>
        ))}
      </div>

      <p className="mb-4 text-sm text-azuloscuro/60">
        {filtered.length} producto{filtered.length !== 1 ? "s" : ""} en{" "}
        <span className="font-semibold text-rosafuerte">{activeCat?.name}</span>
        {search && (
          <>
            {" "}
            para “<span className="font-semibold">{search}</span>”
          </>
        )}
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white p-10 text-center shadow ring-1 ring-rosasuave">
          <p className="text-4xl">🔍</p>
          <p className="mt-2 font-semibold text-azuloscuro">
            No encontramos productos
          </p>
          <p className="text-sm text-azuloscuro/60">
            Prueba con otra palabra o categoría.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
