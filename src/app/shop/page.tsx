"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { products, type Category } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";

type SortKey = "featured" | "price-asc" | "price-desc" | "popular" | "rating";

const categories: ("All" | Category)[] = ["All", "Women", "Men", "Accessories"];

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "popular", label: "Most Popular" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

function ShopInner() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");
  const initialQuery = searchParams.get("q") ?? "";

  const [category, setCategory] = useState<"All" | Category>(
    initialCategory === "Women" || initialCategory === "Men" || initialCategory === "Accessories"
      ? initialCategory
      : "All"
  );
  const [query, setQuery] = useState(initialQuery);
  const [sort, setSort] = useState<SortKey>("featured");
  const [maxPrice, setMaxPrice] = useState(25000);

  const filtered = useMemo(() => {
    let list = [...products];
    if (category !== "All") list = list.filter((p) => p.category === category);
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.collection.toLowerCase().includes(q) ||
          p.fabric.toLowerCase().includes(q)
      );
    }
    list = list.filter((p) => p.price <= maxPrice);
    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "popular":
        list.sort((a, b) => b.popularity - a.popularity);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }
    return list;
  }, [category, query, sort, maxPrice]);

  const clearAll = () => {
    setCategory("All");
    setQuery("");
    setSort("featured");
    setMaxPrice(25000);
  };

  const hasFilters = category !== "All" || query.trim() !== "" || maxPrice < 25000 || sort !== "featured";

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header */}
      <Reveal>
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#8a7d6b]">The Catalogue</p>
        <h1 className="font-display mt-3 text-5xl font-medium sm:text-6xl">Shop VELORA</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#5c554b]">
          Twenty considered pieces across women, men and accessories. Filter by category, search by name
          or fabric, and sort by price or popularity to find your next everyday essential.
        </p>
      </Reveal>

      {/* Controls */}
      <div className="mt-10 rounded-[6px] border border-[#e5ddd0] bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          {/* Search */}
          <label className="flex flex-1 items-center gap-3 rounded-full border border-[#e5ddd0] px-4 py-3 transition focus-within:border-[#141414]">
            <Search size={17} className="shrink-0 text-[#8a7d6b]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dresses, coats, bags, silk…"
              className="w-full bg-transparent text-sm outline-none placeholder:text-[#8a7d6b]"
            />
            {query && (
              <button onClick={() => setQuery("")} aria-label="Clear search" className="shrink-0 text-[#8a7d6b] hover:text-black">
                <X size={15} />
              </button>
            )}
          </label>

          {/* Sort */}
          <label className="relative flex items-center gap-2 rounded-full border border-[#e5ddd0] px-4 py-3">
            <SlidersHorizontal size={15} className="shrink-0 text-[#8a7d6b]" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="w-full cursor-pointer bg-transparent pr-7 text-sm font-medium outline-none lg:w-auto"
              aria-label="Sort products"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
            <ChevronDown size={15} className="pointer-events-none absolute right-4 text-[#8a7d6b]" />
          </label>
        </div>

        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Categories */}
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] transition ${
                  category === c
                    ? "bg-[#141414] text-white"
                    : "border border-[#e5ddd0] text-[#5c554b] hover:border-[#141414] hover:text-[#141414]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Price */}
          <div className="flex items-center gap-3">
            <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8a7d6b]">
              Up to ₹{maxPrice.toLocaleString("en-IN")}
            </span>
            <input
              type="range"
              min={2500}
              max={25000}
              step={500}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-40 accent-[#141414] sm:w-52"
              aria-label="Maximum price"
            />
          </div>
        </div>
      </div>

      {/* Meta */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#5c554b]">
          Showing <span className="font-semibold text-[#141414]">{filtered.length}</span> of {products.length} pieces
          {category !== "All" && <> in <span className="font-semibold text-[#141414]">{category}</span></>}
          {query.trim() && <> matching “<span className="font-semibold text-[#141414]">{query.trim()}</span>”</>}
        </p>
        {hasFilters && (
          <button onClick={clearAll} className="text-[11px] font-bold uppercase tracking-[0.16em] underline underline-offset-4">
            Clear all filters
          </button>
        )}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-[6px] border border-dashed border-[#d9cbb8] bg-white px-6 py-20 text-center">
          <p className="font-display text-3xl font-semibold">Nothing matched your search</p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#8a7d6b]">
            Try a different keyword, widen your price range, or browse the full catalogue.
          </p>
          <button
            onClick={clearAll}
            className="mt-6 rounded-full bg-[#141414] px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white"
          >
            View Everything
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-20 text-sm text-[#8a7d6b]">Loading catalogue…</div>}>
      <ShopInner />
    </Suspense>
  );
}
