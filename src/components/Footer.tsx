"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
  );
}
function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
  );
}
function XIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
  );
}
function YoutubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      if (!res.ok) throw new Error("Failed");
      setDone(true);
      setEmail("");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-[#141414] text-[#faf7f1]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <p className="font-display text-3xl font-semibold tracking-[0.3em]">VELORA</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.34em] text-[#d9cbb8]">Style That Speaks</p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#d9cbb8]">
              Premium minimalist clothing for men and women. Designed in small batches, cut for everyday
              elegance and made to be worn on repeat.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { icon: InstagramIcon, label: "Instagram", href: "https://instagram.com" },
                { icon: FacebookIcon, label: "Facebook", href: "https://facebook.com" },
                { icon: XIcon, label: "X", href: "https://x.com" },
                { icon: YoutubeIcon, label: "YouTube", href: "https://youtube.com" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition hover:border-white hover:bg-white hover:text-black"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d9cbb8]">Shop</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link href="/shop?category=Women" className="text-white/80 transition hover:text-white">Women</Link></li>
              <li><Link href="/shop?category=Men" className="text-white/80 transition hover:text-white">Men</Link></li>
              <li><Link href="/shop?category=Accessories" className="text-white/80 transition hover:text-white">Accessories</Link></li>
              <li><Link href="/shop" className="text-white/80 transition hover:text-white">All Products</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d9cbb8]">House</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link href="/about" className="text-white/80 transition hover:text-white">Our Story</Link></li>
              <li><Link href="/contact" className="text-white/80 transition hover:text-white">Contact</Link></li>
              <li><Link href="/cart" className="text-white/80 transition hover:text-white">Shopping Bag</Link></li>
              <li><Link href="/shop" className="text-white/80 transition hover:text-white">New Arrivals</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d9cbb8]">The VELORA Letter</p>
            <p className="mt-5 text-sm leading-relaxed text-white/80">
              New collections, private previews and styling notes — once a month, never more.
            </p>
            {done ? (
              <p className="mt-5 flex items-center gap-2 rounded-full border border-white/20 px-4 py-3 text-sm">
                <Check size={16} /> You are on the list. Welcome to VELORA.
              </p>
            ) : (
              <form onSubmit={subscribe} className="mt-5">
                <div className="flex overflow-hidden rounded-full border border-white/25 bg-white/5 focus-within:border-white">
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full bg-transparent px-5 py-3.5 text-sm outline-none placeholder:text-white/50"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center gap-2 bg-[#faf7f1] px-5 text-[11px] font-bold uppercase tracking-[0.16em] text-black transition hover:bg-[#d9cbb8] disabled:opacity-60"
                  >
                    {loading ? "Joining…" : "Join"} <ArrowRight size={14} />
                  </button>
                </div>
                {error && <p className="mt-2 text-xs text-red-300">{error}</p>}
              </form>
            )}
            <p className="mt-4 text-xs leading-relaxed text-white/50">
              hello@velora.in · +91 98200 12345 · Kala Ghoda, Mumbai
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-white/15 pt-6">
          <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-white/60">© {new Date().getFullYear()} VELORA. All rights reserved.</p>
            <p className="max-w-xl text-[11px] leading-relaxed text-white/50">
              VELORA is a fictional brand created as a portfolio demonstration for a professional web
              development agency. No real orders are processed and no payments are collected.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
