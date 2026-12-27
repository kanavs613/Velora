import { NextResponse } from "next/server";
import { db } from "@/db";
import { orders } from "@/db/schema";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { customerName, customerEmail, customerPhone, address, city, pincode, subtotal, shipping, total, items } = body;

    if (!customerName || !customerEmail || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    const [order] = await db
      .insert(orders)
      .values({
        customerName: String(customerName).slice(0, 255),
        customerEmail: String(customerEmail).slice(0, 255),
        customerPhone: customerPhone ? String(customerPhone).slice(0, 50) : null,
        address: address ? String(address) : null,
        city: city ? String(city).slice(0, 120) : null,
        pincode: pincode ? String(pincode).slice(0, 20) : null,
        subtotal: Number(subtotal) || 0,
        shipping: Number(shipping) || 0,
        total: Number(total) || 0,
        status: "demo_placed",
        items,
      })
      .returning({ id: orders.id });

    return NextResponse.json({ ok: true, orderId: order.id, demo: true });
  } catch (err) {
    console.error("Order error:", err);
    return NextResponse.json({ error: "Could not place demo order" }, { status: 500 });
  }
}
