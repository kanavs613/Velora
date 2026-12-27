"use client";

import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import { formatINR, type Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  const quickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, product.sizes[0], product.colors[0].name, 1);
  };

  return (
    <Link href={`/product/${product.id}`} className="group block">
      <div className="relative overflow-hidden rounded-[4px] bg-[#e8dfd3]">
        <div className="aspect-[3/4] w-full overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="img-editorial h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
        </div>

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="rounded-full bg-[#141414] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
              New
            </span>
          )}
          {product.isBestSeller && (
            <span className="rounded-full bg-[#faf7f1] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#141414]">
              Best Seller
            </span>
          )}
          {product.compareAtPrice && (
            <span className="rounded-full bg-[#b07d5b] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">
              Save {formatINR(product.compareAtPrice - product.price)}
            </span>
          )}
        </div>

        <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#141414] opacity-0 backdrop-blur transition group-hover:opacity-100">
          <ArrowUpRight size={16} />
        </div>

        {/* Quick add */}
        <button
          onClick={quickAdd}
          className="absolute inset-x-3 bottom-3 translate-y-3 rounded-full bg-[#141414]/95 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-white opacity-0 backdrop-blur transition duration-300 hover:bg-[#141414] group-hover:translate-y-0 group-hover:opacity-100"
        >
          Quick Add — {product.sizes[0]} · {product.colors[0].name}
        </button>
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8a7d6b]">
            {product.category} · {product.collection}
          </p>
          <h3 className="font-display mt-1 text-[19px] font-semibold leading-tight text-[#141414] transition group-hover:underline group-hover:underline-offset-4">
            {product.name}
          </h3>
          <p className="mt-1 flex items-center gap-1 text-xs text-[#8a7d6b]">
            <Star size={12} className="fill-[#141414] text-[#141414]" /> {product.rating} ({product.reviews})
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[15px] font-semibold text-[#141414]">{formatINR(product.price)}</p>
          {product.compareAtPrice && (
            <p className="text-xs text-[#8a7d6b] line-through">{formatINR(product.compareAtPrice)}</p>
          )}
        </div>
      </div>
    </Link>
  );
}
