"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement */}
      <div className="bg-[#141414] text-[#faf7f1]">
        <p className="mx-auto max-w-7xl px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.22em] sm:text-[11px]">
          Complimentary shipping across India on orders over ₹5,000 &nbsp;·&nbsp; Festive Edit — up to 20% off
        </p>
      </div>

      <div
        className={`border-b border-[#e5ddd0] transition-all duration-500 ${
          scrolled ? "bg-[#faf7f1]/95 shadow-[0_8px_30px_rgba(20,20,20,0.06)] backdrop-blur-md" : "bg-[#faf7f1]"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          {/* Left nav */}
          <nav className="hidden flex-1 items-center gap-8 lg:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`link-underline text-[12px] font-medium uppercase tracking-[0.18em] transition-colors ${
                  pathname === l.href ? "active text-[#141414]" : "text-[#8a7d6b] hover:text-[#141414]"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e5ddd0] lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          {/* Logo */}
          <Link href="/" className="flex flex-col items-center leading-none">
            <span className="font-display text-[30px] font-semibold tracking-[0.32em] text-[#141414] sm:text-[34px]">
              VELORA
            </span>
            <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.34em] text-[#8a7d6b]">
              Style That Speaks
            </span>
          </Link>

          {/* Right actions */}
          <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3">
            <button
              onClick={() => setSearchOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e5ddd0] transition hover:border-[#141414] hover:bg-[#141414] hover:text-white"
              aria-label="Search"
            >
              <Search size={17} />
            </button>
            <button
              onClick={() => setOpen(true)}
              className="relative flex h-10 items-center gap-2 rounded-full border border-[#141414] bg-[#141414] px-4 text-white transition hover:bg-[#2a2a2a]"
              aria-label="Open bag"
            >
              <ShoppingBag size={16} />
              <span className="hidden text-[11px] font-semibold uppercase tracking-[0.16em] sm:inline">Bag</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#faf7f1] px-1 text-[11px] font-bold text-[#141414]">
                {count}
              </span>
            </button>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="border-t border-[#e5ddd0] bg-white">
            <form onSubmit={submitSearch} className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
              <Search size={18} className="shrink-0 text-[#8a7d6b]" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dresses, coats, bags…"
                className="w-full bg-transparent text-sm outline-none placeholder:text-[#8a7d6b]"
              />
              <button type="submit" className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.18em] underline underline-offset-4">
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile nav */}
        {mobileOpen && (
          <nav className="border-t border-[#e5ddd0] bg-[#faf7f1] lg:hidden">
            <div className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`border-b border-[#e5ddd0] py-3 text-[13px] font-medium uppercase tracking-[0.18em] last:border-0 ${
                    pathname === l.href ? "text-[#141414]" : "text-[#8a7d6b]"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              <Link href="/cart" className="py-3 text-[13px] font-medium uppercase tracking-[0.18em] text-[#8a7d6b]">
                Shopping Bag ({count})
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
