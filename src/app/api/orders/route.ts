import { db } from "@/db";
import { orders } from "@/db/schema";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      customerName,
      email,
      phone,
      address,
      occasion,
      note,
      items,
      total,
      itemCount,
    } = body ?? {};

    if (
      !customerName ||
      !email ||
      !phone ||
      !address ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return Response.json(
        { error: "Faltan datos requeridos o el carrito está vacío." },
        { status: 400 }
      );
    }

    const [order] = await db
      .insert(orders)
      .values({
        customerName: String(customerName),
        email: String(email),
        phone: String(phone),
        address: String(address),
        occasion: occasion ? String(occasion) : null,
        note: note ? String(note) : null,
        items,
        total: String(total ?? 0),
        itemCount: Number(itemCount ?? items.length),
      })
      .returning();

    return Response.json({ ok: true, order }, { status: 201 });
  } catch (err) {
    console.error("Error creando pedido:", err);
    return Response.json(
      { error: "No se pudo procesar el pedido." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const list = await db
      .select()
      .from(orders)
      .orderBy(desc(orders.createdAt))
      .limit(50);
    return Response.json({ orders: list });
  } catch {
    return Response.json({ error: "Error al listar pedidos" }, { status: 500 });
  }
}
