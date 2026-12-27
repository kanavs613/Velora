"use client";

import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatINR } from "@/lib/products";

export default function CartDrawer() {
  const { items, subtotal, count, isOpen, setOpen, updateQuantity, removeItem } = useCart();

  return (
    <div className={`fixed inset-0 z-[80] ${isOpen ? "" : "pointer-events-none"}`} aria-hidden={!isOpen}>
      {/* Overlay */}
      <div
        onClick={() => setOpen(false)}
        className={`absolute inset-0 bg-black/45 backdrop-blur-[2px] transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
      />
      {/* Panel */}
      <aside
        className={`drawer absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#faf7f1] shadow-2xl ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#e5ddd0] px-6 py-5">
          <p className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.2em]">
            <ShoppingBag size={16} /> Your Bag ({count})
          </p>
          <button
            onClick={() => setOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e5ddd0] transition hover:bg-[#141414] hover:text-white"
            aria-label="Close bag"
          >
            <X size={16} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="font-display text-3xl font-semibold">Your bag is empty</p>
            <p className="mt-3 text-sm leading-relaxed text-[#8a7d6b]">
              Beautiful things are waiting. Start with our best sellers.
            </p>
            <Link
              href="/shop"
              onClick={() => setOpen(false)}
              className="mt-6 rounded-full bg-[#141414] px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#2a2a2a]"
            >
              Shop Now
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <div className="space-y-5">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.name} className="h-24 w-20 shrink-0 rounded-[4px] object-cover" />
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-display text-[17px] font-semibold leading-tight">{item.name}</p>
                          <p className="mt-0.5 text-xs text-[#8a7d6b]">
                            {item.size} · {item.color}
                          </p>
                        </div>
                        <p className="shrink-0 text-sm font-semibold">{formatINR(item.price * item.quantity)}</p>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex items-center rounded-full border border-[#e5ddd0]">
                          <button
                            onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                            className="flex h-8 w-8 items-center justify-center"
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} />
                          </button>
                          <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                            className="flex h-8 w-8 items-center justify-center"
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.productId, item.size, item.color)}
                          className="text-xs font-medium text-[#8a7d6b] underline underline-offset-4 transition hover:text-[#141414]"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-[#e5ddd0] px-6 py-5">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-bold uppercase tracking-[0.18em]">Subtotal</span>
                <span className="font-display text-2xl font-semibold">{formatINR(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-[#8a7d6b]">Shipping & taxes calculated at checkout. Demonstration only.</p>
              <Link
                href="/cart"
                onClick={() => setOpen(false)}
                className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#141414] py-4 text-[12px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#2a2a2a]"
              >
                View Bag & Checkout <ArrowRight size={15} />
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
