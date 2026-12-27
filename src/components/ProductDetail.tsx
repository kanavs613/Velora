"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Minus, Plus, ShieldCheck, ShoppingBag, Star, Truck } from "lucide-react";
import { formatINR, type Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";

export default function ProductDetail({ product }: { product: Product }) {
  const { addItem, setOpen } = useCart();
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0].name);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(product.image);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, size, color, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    addItem(product, size, color, quantity);
    setOpen(true);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Link href="/shop" className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#8a7d6b] transition hover:text-black">
        <ArrowLeft size={14} /> Back to Shop
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Gallery */}
        <div>
          <div className="overflow-hidden rounded-[6px] bg-[#e8dfd3]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={activeImage} src={activeImage} alt={product.name} className="img-editorial aspect-[3/4] w-full object-cover" />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {product.gallery.map((g) => (
              <button
                key={g}
                onClick={() => setActiveImage(g)}
                className={`overflow-hidden rounded-[4px] border-2 transition ${activeImage === g ? "border-[#141414]" : "border-transparent opacity-70 hover:opacity-100"}`}
                aria-label="View image"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g} alt="" className="aspect-[3/4] w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#f3ede2] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em]">{product.category}</span>
            <span className="rounded-full bg-[#f3ede2] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em]">{product.collection}</span>
            {product.isNew && <span className="rounded-full bg-[#141414] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">New</span>}
            {product.isBestSeller && <span className="rounded-full bg-[#141414] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">Best Seller</span>}
          </div>

          <h1 className="font-display mt-4 text-4xl font-medium leading-tight sm:text-5xl">{product.name}</h1>

          <p className="mt-3 flex items-center gap-2 text-sm text-[#5c554b]">
            <span className="flex items-center gap-1">
              <Star size={14} className="fill-[#141414] text-[#141414]" /> {product.rating}
            </span>
            <span>·</span>
            <span>{product.reviews} reviews</span>
            <span>·</span>
            <span>{product.fabric}</span>
          </p>

          <div className="mt-5 flex items-baseline gap-3">
            <p className="font-display text-4xl font-semibold">{formatINR(product.price)}</p>
            {product.compareAtPrice && (
              <>
                <p className="text-lg text-[#8a7d6b] line-through">{formatINR(product.compareAtPrice)}</p>
                <span className="rounded-full bg-[#b07d5b] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
                  Save {formatINR(product.compareAtPrice - product.price)}
                </span>
              </>
            )}
          </div>
          <p className="mt-1 text-xs text-[#8a7d6b]">Inclusive of all taxes. Fictional pricing for demonstration.</p>

          <p className="mt-6 text-[15px] leading-relaxed text-[#5c554b]">{product.description}</p>

          {/* Colour */}
          <div className="mt-8">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em]">
              Colour — <span className="font-medium normal-case tracking-normal text-[#8a7d6b]">{color}</span>
            </p>
            <div className="mt-3 flex gap-3">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setColor(c.name)}
                  aria-label={`Select colour ${c.name}`}
                  className={`flex h-11 w-11 items-center justify-center rounded-full border-2 transition ${
                    color === c.name ? "border-[#141414]" : "border-[#e5ddd0] hover:border-[#8a7d6b]"
                  }`}
                >
                  <span className="h-7 w-7 rounded-full border border-black/10" style={{ background: c.hex }} />
                </button>
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="mt-7">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em]">Size</p>
              <p className="text-xs text-[#8a7d6b]">True to size · Model wears M</p>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`min-w-12 rounded-full px-4 py-3 text-sm font-semibold transition ${
                    size === s ? "bg-[#141414] text-white" : "border border-[#e5ddd0] hover:border-[#141414]"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity + CTA */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center justify-between rounded-full border border-[#e5ddd0] px-2 sm:w-36">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="flex h-12 w-10 items-center justify-center"
                aria-label="Decrease quantity"
              >
                <Minus size={15} />
              </button>
              <span className="text-base font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => Math.min(9, q + 1))}
                className="flex h-12 w-10 items-center justify-center"
                aria-label="Increase quantity"
              >
                <Plus size={15} />
              </button>
            </div>
            <button
              onClick={handleAdd}
              className={`flex flex-1 items-center justify-center gap-2 rounded-full py-4 text-[12px] font-bold uppercase tracking-[0.18em] transition ${
                added ? "bg-[#2f5d3a] text-white" : "bg-[#141414] text-white hover:bg-[#2a2a2a]"
              }`}
            >
              {added ? <Check size={16} /> : <ShoppingBag size={16} />}
              {added ? "Added to Bag" : "Add to Cart"}
            </button>
          </div>
          <button
            onClick={handleBuyNow}
            className="mt-3 w-full rounded-full border border-[#141414] py-4 text-[12px] font-bold uppercase tracking-[0.18em] transition hover:bg-[#141414] hover:text-white"
          >
            Buy Now — View Bag
          </button>

          {/* Perks */}
          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-[#e5ddd0] pt-6">
            {[
              { icon: Truck, label: "Free shipping over ₹5,000" },
              { icon: ShieldCheck, label: "14-day easy returns" },
              { icon: Check, label: "Hand-checked quality" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-2 text-center">
                <Icon size={18} />
                <p className="text-[11px] leading-snug text-[#5c554b]">{label}</p>
              </div>
            ))}
          </div>

          {/* Details */}
          <div className="mt-8 rounded-[6px] border border-[#e5ddd0] bg-white p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em]">Details &amp; Care</p>
            <ul className="mt-3 space-y-2">
              {product.details.map((d) => (
                <li key={d} className="flex items-start gap-2 text-sm text-[#5c554b]">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#141414]" /> {d}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
