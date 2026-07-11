"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartContext";

const OCCASIONS = [
  "Cumpleaños",
  "Aniversario",
  "San Valentín",
  "Día de la Madre",
  "Graduación",
  "Solo porque sí 💕",
];

export default function ComprarPage() {
  const { items, updateQty, removeItem, clearCart, total, count } = useCart();
  const [form, setForm] = useState({
    customerName: "",
    email: "",
    phone: "",
    address: "",
    occasion: "Cumpleaños",
    note: "",
  });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [orderId, setOrderId] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const shipping = total > 500 || total === 0 ? 0 : 99;
  const grandTotal = total + shipping;

  const submit = async (e) => {
    e.preventDefault();
    if (items.length === 0) return;
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items,
          total: grandTotal,
          itemCount: count,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al procesar el pedido");
      setOrderId(data.order.id);
      setStatus("success");
      clearCart();
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <div className="animate-floaty text-6xl">🎉</div>
        <h1 className="mt-4 font-script text-4xl text-rosafuerte">
          ¡Gracias por tu compra!
        </h1>
        <p className="mt-3 text-azuloscuro/70">
          Tu pedido <span className="font-bold">#{orderId}</span> fue recibido.
          Pronto nos pondremos en contacto para coordinar la entrega de tu
          arreglo mágico. 🐱✨
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-full bg-rosafuerte px-6 py-3 font-bold text-white hover:bg-rosamedio"
        >
          Volver a la tienda
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6">
        <Link href="/" className="text-sm text-rosafuerte hover:underline">
          ← Seguir comprando
        </Link>
        <h1 className="mt-2 font-script text-4xl text-rosafuerte">Tu Compra</h1>
        <p className="text-sm text-azuloscuro/70">
          Revisa tu carrito y completa tus datos para finalizar el pedido.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl bg-white p-12 text-center shadow ring-1 ring-rosasuave">
          <p className="text-5xl">🛒</p>
          <p className="mt-3 text-lg font-bold text-azuloscuro">
            Tu carrito está vacío
          </p>
          <p className="text-sm text-azuloscuro/60">
            Agrega algunos productos mágicos para continuar.
          </p>
          <Link
            href="/#catalogo"
            className="mt-6 inline-block rounded-full bg-rosafuerte px-6 py-3 font-bold text-white hover:bg-rosamedio"
          >
            Ir al catálogo
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          {/* Carrito */}
          <div className="space-y-3">
            {items.map((i) => (
              <div
                key={i.id}
                className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-rosasuave/60"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={i.image}
                  alt={i.name}
                  className="h-20 w-20 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-azuloscuro">{i.name}</h3>
                  <p className="text-xs text-azuloscuro/60">Q{i.price} c/u</p>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      onClick={() => updateQty(i.id, i.qty - 1)}
                      className="grid h-7 w-7 place-items-center rounded-full bg-rosaclaro text-azuloscuro hover:bg-rosamedio"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm font-bold">
                      {i.qty}
                    </span>
                    <button
                      onClick={() => updateQty(i.id, i.qty + 1)}
                      className="grid h-7 w-7 place-items-center rounded-full bg-rosaclaro text-azuloscuro hover:bg-rosamedio"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-extrabold text-rosafuerte">
                    Q{i.price * i.qty}
                  </p>
                  <button
                    onClick={() => removeItem(i.id)}
                    className="mt-2 text-xs text-azuloscuro/50 hover:text-rosafuerte"
                  >
                    Quitar
                  </button>
                </div>
              </div>
            ))}
            <button
              onClick={clearCart}
              className="text-xs text-azuloscuro/50 hover:text-rosafuerte"
            >
              Vaciar carrito
            </button>
          </div>

          {/* Formulario + resumen */}
          <form
            onSubmit={submit}
            className="h-fit space-y-4 rounded-2xl bg-white p-5 shadow-md ring-1 ring-rosasuave/60"
          >
            <h2 className="text-lg font-bold text-azuloscuro">Datos de envío</h2>

            <Field label="Nombre completo" name="customerName" value={form.customerName} onChange={handleChange} required />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
              <Field label="Teléfono" name="phone" value={form.phone} onChange={handleChange} required />
            </div>
            <Field label="Dirección de entrega" name="address" value={form.address} onChange={handleChange} required />

            <div>
              <label className="mb-1 block text-xs font-semibold text-azuloscuro/70">
                Ocasión
              </label>
              <select
                name="occasion"
                value={form.occasion}
                onChange={handleChange}
                className="w-full rounded-xl border border-rosasuave bg-rosaclaro/20 px-3 py-2 text-sm outline-none focus:border-rosafuerte"
              >
                {OCCASIONS.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-azuloscuro/70">
                Nota / dedicatoria (opcional)
              </label>
              <textarea
                name="note"
                value={form.note}
                onChange={handleChange}
                rows={2}
                className="w-full rounded-xl border border-rosasuave bg-rosaclaro/20 px-3 py-2 text-sm outline-none focus:border-rosafuerte"
                placeholder="Ej: ¡Feliz cumpleaños, princesa!"
              />
            </div>

            <div className="space-y-1 border-t border-rosasuave pt-3 text-sm">
              <Row label="Subtotal" value={`Q${total}`} />
              <div className="flex justify-between pt-2 text-lg font-extrabold text-rosafuerte">
                <span>Total</span>
                <span>Q{total}</span>
              </div>
            </div>

            {status === "error" && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full rounded-full bg-rosafuerte py-3 font-bold text-white shadow hover:bg-rosamedio disabled:opacity-60"
            >
              {status === "loading" ? "Procesando..." : `Finalizar compra • $${grandTotal}`}
            </button>
          </form>
        </div>
      )}
    </main>
  );
}

function Field({ label, ...props }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-semibold text-azuloscuro/70">
        {label}
      </label>
      <input
        {...props}
        className="w-full rounded-xl border border-rosasuave bg-rosaclaro/20 px-3 py-2 text-sm outline-none focus:border-rosafuerte"
      />
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between text-azuloscuro/70">
      <span>{label}</span>
      <span className="font-semibold text-azuloscuro">{value}</span>
    </div>
  );
}
