"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/products";
import Reveal from "@/components/Reveal";

const FREE_SHIPPING_THRESHOLD = 5000;
const SHIPPING_FEE = 299;

export default function CartPage() {
  const { items, subtotal, count, updateQuantity, removeItem, clear } = useCart();
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");

  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal === 0 ? 0 : subtotal - discount >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal - discount + shipping;
  const progress = Math.min(100, ((subtotal - discount) / FREE_SHIPPING_THRESHOLD) * 100);

  const applyPromo = () => {
    setPromoError("");
    if (promo.trim().toUpperCase() === "VELORA10") {
      setPromoApplied(true);
    } else {
      setPromoApplied(false);
      setPromoError("Invalid code. Try VELORA10 for 10% off (demo).");
    }
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <Reveal>
          <ShoppingBag size={40} className="mx-auto text-[#d9cbb8]" />
          <h1 className="font-display mt-6 text-5xl font-medium">Your bag is empty</h1>
          <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-[#5c554b]">
            Every great wardrobe starts with a single piece. Explore the catalogue and find yours.
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#141414] px-8 py-4 text-[12px] font-bold uppercase tracking-[0.18em] text-white"
          >
            Shop Now <ArrowRight size={15} />
          </Link>
        </Reveal>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <Reveal>
        <Link href="/shop" className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8a7d6b] hover:text-black">
          <ArrowLeft size={14} /> Continue Shopping
        </Link>
        <h1 className="font-display mt-4 text-5xl font-medium">Shopping Bag</h1>
        <p className="mt-2 text-sm text-[#8a7d6b]">{count} {count === 1 ? "item" : "items"} · Demonstration checkout — no real payment is collected.</p>
      </Reveal>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        {/* Items */}
        <div className="lg:col-span-7">
          <div className="divide-y divide-[#e5ddd0] rounded-[6px] border border-[#e5ddd0] bg-white">
            {items.map((item) => (
              <div key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-4 p-5 sm:gap-5">
                <Link href={`/product/${item.productId}`} className="shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.name} className="h-28 w-24 rounded-[4px] object-cover sm:h-32 sm:w-28" />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link href={`/product/${item.productId}`} className="font-display text-xl font-semibold leading-tight hover:underline hover:underline-offset-4">
                        {item.name}
                      </Link>
                      <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#8a7d6b]">
                        {item.category} · Size {item.size} · {item.color}
                      </p>
                    </div>
                    <p className="shrink-0 font-semibold">{formatINR(item.price * item.quantity)}</p>
                  </div>
                  <p className="mt-1 text-xs text-[#8a7d6b]">{formatINR(item.price)} each</p>
                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="flex items-center rounded-full border border-[#e5ddd0]">
                      <button
                        onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                        className="flex h-9 w-9 items-center justify-center"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                        className="flex h-9 w-9 items-center justify-center"
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.productId, item.size, item.color)}
                      className="flex items-center gap-1.5 text-xs font-medium text-[#8a7d6b] underline underline-offset-4 hover:text-[#141414]"
                    >
                      <Trash2 size={13} /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button onClick={clear} className="mt-4 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a7d6b] underline underline-offset-4 hover:text-black">
            Clear bag
          </button>
        </div>

        {/* Summary */}
        <div className="lg:col-span-5">
          <div className="rounded-[6px] border border-[#e5ddd0] bg-white p-6 sm:p-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em]">Order Summary</p>

            {/* Free shipping progress */}
            <div className="mt-5 rounded-[6px] bg-[#f3ede2] p-4">
              <p className="text-xs leading-relaxed">
                {shipping === 0 ? (
                  <span className="font-semibold">You have unlocked complimentary shipping.</span>
                ) : (
                  <>
                    Add <span className="font-semibold">{formatINR(FREE_SHIPPING_THRESHOLD - (subtotal - discount))}</span> more for free shipping.
                  </>
                )}
              </p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#e5ddd0]">
                <div className="h-full rounded-full bg-[#141414] transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
            </div>

            {/* Promo */}
            <div className="mt-5">
              <label className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8a7d6b]">
                <Tag size={13} /> Promo Code
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  value={promo}
                  onChange={(e) => setPromo(e.target.value)}
                  placeholder="VELORA10"
                  className="w-full rounded-full border border-[#e5ddd0] px-4 py-3 text-sm uppercase outline-none focus:border-[#141414]"
                />
                <button onClick={applyPromo} className="shrink-0 rounded-full border border-[#141414] px-5 text-[11px] font-bold uppercase tracking-[0.16em] transition hover:bg-[#141414] hover:text-white">
                  Apply
                </button>
              </div>
              {promoApplied && <p className="mt-2 text-xs font-medium text-green-700">VELORA10 applied — 10% off your order.</p>}
              {promoError && <p className="mt-2 text-xs text-red-600">{promoError}</p>}
            </div>

            <dl className="mt-6 space-y-3 border-t border-[#e5ddd0] pt-5 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#5c554b]">Subtotal</dt>
                <dd className="font-semibold">{formatINR(subtotal)}</dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-700">
                  <dt>Discount (VELORA10)</dt>
                  <dd className="font-semibold">−{formatINR(discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-[#5c554b]">Shipping</dt>
                <dd className="font-semibold">{shipping === 0 ? "Free" : formatINR(shipping)}</dd>
              </div>
              <div className="flex justify-between border-t border-[#e5ddd0] pt-4">
                <dt className="text-[12px] font-bold uppercase tracking-[0.18em]">Total</dt>
                <dd className="font-display text-3xl font-semibold">{formatINR(total)}</dd>
              </div>
            </dl>

            <Link
              href="/checkout"
              className="mt-6 flex items-center justify-center gap-2 rounded-full bg-[#141414] py-4 text-[12px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#2a2a2a]"
            >
              Proceed to Checkout <ArrowRight size={15} />
            </Link>
            <p className="mt-4 text-center text-[11px] leading-relaxed text-[#8a7d6b]">
              Demonstration checkout only. No card details are collected and no payment is processed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
