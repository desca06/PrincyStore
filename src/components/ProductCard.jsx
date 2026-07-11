"use client";

import { useState } from "react";
import { useCart } from "@/components/CartContext";

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-rosasuave/50 transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-square overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {product.popular && (
          <span className="absolute left-2 top-2 rounded-full bg-rosafuerte px-2 py-0.5 text-[0.65rem] font-bold text-white shadow">
            ⭐ Popular
          </span>
        )}
        <span className="absolute right-2 top-2 rounded-full bg-azuloscuro/85 px-2 py-0.5 text-[0.65rem] font-medium text-rosaclaro">
          {product.disney}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-3">
        <h3 className="text-sm font-bold text-azuloscuro">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-xs text-azuloscuro/60">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-lg font-extrabold text-rosafuerte">
            Q{product.price}
          </span>
          <button
            onClick={handleAdd}
            className={`rounded-full px-3 py-1.5 text-xs font-bold text-white transition ${
              added ? "bg-emerald-500" : "bg-rosafuerte hover:bg-rosamedio"
            }`}
          >
            {added ? "✓ Agregado" : "🛒 Agregar"}
          </button>
        </div>
      </div>
    </div>
  );
}
