import { NextResponse } from "next/server";
import { db } from "@/db";
import { contactMessages } from "@/db/schema";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }
    if (String(message).trim().length < 10) {
      return NextResponse.json({ error: "Message too short" }, { status: 400 });
    }

    await db.insert(contactMessages).values({
      name: String(name).slice(0, 255),
      email: String(email).slice(0, 255),
      subject: subject ? String(subject).slice(0, 255) : null,
      message: String(message),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact error:", err);
    return NextResponse.json({ error: "Could not save message" }, { status: 500 });
  }
}
