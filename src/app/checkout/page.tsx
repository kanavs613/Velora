"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, Loader2, Lock } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/products";
import Reveal from "@/components/Reveal";

const FREE_SHIPPING_THRESHOLD = 5000;
const SHIPPING_FEE = 299;

interface FormState {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
}

const initialForm: FormState = { name: "", email: "", phone: "", address: "", city: "", pincode: "" };

export default function CheckoutPage() {
  const { items, subtotal, count, clear } = useCart();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [orderId, setOrderId] = useState<number | null>(null);

  const shipping = subtotal === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const validate = () => {
    const er: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) er.name = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) er.email = "Please enter a valid email address.";
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ""))) er.phone = "Enter a valid 10-digit Indian mobile number.";
    if (form.address.trim().length < 8) er.address = "Please enter your full delivery address.";
    if (form.city.trim().length < 2) er.city = "Please enter your city.";
    if (!/^\d{6}$/.test(form.pincode.trim())) er.pincode = "Enter a valid 6-digit PIN code.";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const placeOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.name.trim(),
          customerEmail: form.email.trim(),
          customerPhone: form.phone.trim(),
          address: form.address.trim(),
          city: form.city.trim(),
          pincode: form.pincode.trim(),
          subtotal,
          shipping,
          total,
          items,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Order failed");
      setOrderId(data.orderId);
      setStatus("done");
      clear();
    } catch {
      setStatus("idle");
      setErrors({ email: "Could not place demo order. Please try again." });
    }
  };

  const inputCls = (hasError?: string) =>
    `w-full rounded-[6px] border bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[#a89a86] ${
      hasError ? "border-red-400" : "border-[#e5ddd0] focus:border-[#141414]"
    }`;

  const fieldError = (msg?: string) => (msg ? <p className="mt-1.5 text-xs text-red-600">{msg}</p> : null);

  const summary = useMemo(
    () => (
      <div className="rounded-[6px] border border-[#e5ddd0] bg-white p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em]">Order Summary · {count} items</p>
        <div className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
          {items.map((item) => (
            <div key={`${item.productId}-${item.size}-${item.color}`} className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt="" className="h-14 w-12 rounded-[4px] object-cover" />
              <div className="flex-1">
                <p className="text-sm font-medium leading-tight">{item.name}</p>
                <p className="text-xs text-[#8a7d6b]">{item.size} · {item.color} · Qty {item.quantity}</p>
              </div>
              <p className="text-sm font-semibold">{formatINR(item.price * item.quantity)}</p>
            </div>
          ))}
        </div>
        <dl className="mt-5 space-y-2 border-t border-[#e5ddd0] pt-4 text-sm">
          <div className="flex justify-between"><dt className="text-[#5c554b]">Subtotal</dt><dd className="font-semibold">{formatINR(subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-[#5c554b]">Shipping</dt><dd className="font-semibold">{shipping === 0 ? "Free" : formatINR(shipping)}</dd></div>
          <div className="flex justify-between border-t border-[#e5ddd0] pt-3"><dt className="text-[12px] font-bold uppercase tracking-[0.18em]">Total</dt><dd className="font-display text-2xl font-semibold">{formatINR(total)}</dd></div>
        </dl>
      </div>
    ),
    [items, count, subtotal, shipping, total]
  );

  if (status === "done") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <Reveal>
          <CheckCircle2 size={56} className="mx-auto text-green-700" />
          <h1 className="font-display mt-6 text-5xl font-medium">Order placed — thank you.</h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[#5c554b]">
            This is a <span className="font-semibold text-[#141414]">demonstration order</span>. No payment was
            collected and nothing will be shipped. Your demo order ID is{" "}
            <span className="font-semibold text-[#141414]">VL-{orderId ?? "—"}</span>.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/shop" className="rounded-full bg-[#141414] px-8 py-4 text-[12px] font-bold uppercase tracking-[0.18em] text-white">
              Continue Shopping
            </Link>
            <Link href="/" className="rounded-full border border-[#141414] px-8 py-4 text-[12px] font-bold uppercase tracking-[0.18em]">
              Back Home
            </Link>
          </div>
        </Reveal>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-4xl font-medium">Your bag is empty</h1>
        <p className="mt-3 text-sm text-[#8a7d6b]">Add something beautiful before checking out.</p>
        <Link href="/shop" className="mt-6 inline-block rounded-full bg-[#141414] px-8 py-4 text-[12px] font-bold uppercase tracking-[0.18em] text-white">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <Reveal>
        <Link href="/cart" className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8a7d6b] hover:text-black">
          <ArrowLeft size={14} /> Back to Bag
        </Link>
        <h1 className="font-display mt-4 text-5xl font-medium">Checkout</h1>
        <p className="mt-2 flex items-center gap-2 text-sm text-[#8a7d6b]">
          <Lock size={14} /> Demonstration checkout — we never ask for card or payment details.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <form onSubmit={placeOrder} noValidate className="lg:col-span-7">
          <div className="rounded-[6px] border border-[#e5ddd0] bg-[#faf7f1] p-6 sm:p-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em]">Delivery Details</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c554b]">Full Name *</label>
                <input value={form.name} onChange={set("name")} placeholder="Aarav Sharma" className={inputCls(errors.name)} />
                {fieldError(errors.name)}
              </div>
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c554b]">Email *</label>
                <input type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" className={inputCls(errors.email)} />
                {fieldError(errors.email)}
              </div>
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c554b]">Phone *</label>
                <input value={form.phone} onChange={set("phone")} placeholder="98200 12345" className={inputCls(errors.phone)} />
                {fieldError(errors.phone)}
              </div>
              <div className="sm:col-span-2">
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c554b]">Delivery Address *</label>
                <textarea value={form.address} onChange={set("address")} rows={3} placeholder="Flat, street, landmark…" className={inputCls(errors.address)} />
                {fieldError(errors.address)}
              </div>
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c554b]">City *</label>
                <input value={form.city} onChange={set("city")} placeholder="Mumbai" className={inputCls(errors.city)} />
                {fieldError(errors.city)}
              </div>
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c554b]">PIN Code *</label>
                <input value={form.pincode} onChange={set("pincode")} placeholder="400001" inputMode="numeric" className={inputCls(errors.pincode)} />
                {fieldError(errors.pincode)}
              </div>
            </div>

            <div className="mt-7 rounded-[6px] bg-[#f3ede2] p-5">
              <p className="text-sm font-semibold">Payment — Demonstration Only</p>
              <p className="mt-1 text-sm leading-relaxed text-[#5c554b]">
                VELORA is a fictional portfolio store. This checkout records a demo order in our database
                but collects <span className="font-semibold text-[#141414]">no payment information</span> and
                processes <span className="font-semibold text-[#141414]">no real transaction</span>.
              </p>
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#141414] py-4 text-[12px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#2a2a2a] disabled:opacity-60"
            >
              {status === "loading" ? <Loader2 size={16} className="animate-spin" /> : <Lock size={15} />}
              {status === "loading" ? "Placing Demo Order…" : `Place Demo Order · ${formatINR(total)}`}
            </button>
          </div>
        </form>

        <div className="lg:col-span-5">{summary}</div>
      </div>
    </div>
  );
}
