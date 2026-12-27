import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles, Truck, ShieldCheck, RefreshCcw } from "lucide-react";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";

const heroMain =
  "https://images.pexels.com/photos/5582498/pexels-photo-5582498.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1400&w=1000";
const heroSmall =
  "https://images.pexels.com/photos/30430093/pexels-photo-30430093.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=520";
const womenImg =
  "https://images.pexels.com/photos/6592254/pexels-photo-6592254.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800";
const menImg =
  "https://images.pexels.com/photos/4651394/pexels-photo-4651394.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800";
const accImg =
  "https://images.pexels.com/photos/9595294/pexels-photo-9595294.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800";
const promoImg =
  "https://images.pexels.com/photos/8581033/pexels-photo-8581033.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600";
const editorialImg =
  "https://images.pexels.com/photos/7679444/pexels-photo-7679444.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1100&w=1400";
const editorialSmall =
  "https://images.pexels.com/photos/5706277/pexels-photo-5706277.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=700&w=520";

export default function HomePage() {
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);
  const bestSellers = [...products].filter((p) => p.isBestSeller).sort((a, b) => b.popularity - a.popularity).slice(0, 4);
  // Fallback if fewer than 4
  const best = bestSellers.length >= 4 ? bestSellers : [...products].sort((a, b) => b.popularity - a.popularity).slice(0, 4);
  const fresh = newArrivals.length >= 4 ? newArrivals : [...products].sort((a, b) => b.popularity - a.popularity).slice(4, 8);

  return (
    <div>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:pb-24 lg:pt-16">
          {/* Copy */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <Reveal>
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.28em] text-[#8a7d6b]">
                <Sparkles size={14} /> The Autumn–Winter Edit · Now Live
              </p>
            </Reveal>
            <Reveal delay={1}>
              <h1 className="font-display mt-5 text-[52px] font-medium leading-[0.95] tracking-tight text-[#141414] sm:text-[72px] lg:text-[84px]">
                Discover Your
                <br />
                <span className="italic font-normal">Everyday Style.</span>
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-[#5c554b] sm:text-base">
                VELORA creates quiet, considered clothing for women and men — cut from honest fabrics,
                finished by hand, and designed to be worn on repeat. No noise. Just style that speaks.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/shop"
                  className="group flex items-center gap-2 rounded-full bg-[#141414] px-8 py-4 text-[12px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#2a2a2a]"
                >
                  Shop Now
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/about"
                  className="rounded-full border border-[#141414] px-8 py-4 text-[12px] font-bold uppercase tracking-[0.18em] text-[#141414] transition hover:bg-[#141414] hover:text-white"
                >
                  Our Story
                </Link>
              </div>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-10 flex items-center gap-8 border-t border-[#e5ddd0] pt-6">
                <div>
                  <p className="font-display text-2xl font-semibold">20+</p>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#8a7d6b]">Curated Pieces</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold">4.8 / 5</p>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#8a7d6b]">Client Rating</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold">100%</p>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#8a7d6b]">Small-Batch Made</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Imagery */}
          <div className="relative lg:col-span-6">
            <Reveal>
              <div className="relative overflow-hidden rounded-[6px] bg-[#e8dfd3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={heroMain}
                  alt="VELORA editorial — two women in high fashion"
                  className="img-editorial animate-kenburns aspect-[4/5] w-full object-cover sm:aspect-[5/5]"
                />
                <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] backdrop-blur">
                  AW ’26 · The Quiet Edit
                </div>
              </div>
            </Reveal>
            <div className="absolute -bottom-8 -left-4 hidden w-44 overflow-hidden rounded-[6px] border-4 border-[#faf7f1] shadow-2xl sm:block lg:-left-10 lg:w-52">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={heroSmall} alt="VELORA menswear editorial" className="img-editorial aspect-[3/4] w-full object-cover" />
            </div>
            <div className="absolute -right-2 top-6 hidden rounded-[6px] bg-[#141414] px-5 py-4 text-white shadow-xl sm:block lg:-right-4">
              <p className="font-display text-xl font-semibold leading-none">Up to 20% Off</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#d9cbb8]">Festive Edit · Ends Soon</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ──────────────────────────────────────── */}
      <div className="overflow-hidden border-y border-[#e5ddd0] bg-[#f3ede2] py-3.5">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
          {[0, 1].map((n) => (
            <div key={n} className="flex items-center gap-8">
              {["VELORA", "Style That Speaks", "New Arrivals Weekly", "Small-Batch Made", "Free Shipping Over ₹5,000", "Easy 14-Day Returns"].map((t) => (
                <span key={`${n}-${t}`} className="flex items-center gap-8 text-[11px] font-bold uppercase tracking-[0.28em] text-[#141414]">
                  {t} <span className="text-[#b07d5b]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── FEATURED COLLECTIONS ─────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#8a7d6b]">Curated For You</p>
              <h2 className="font-display mt-3 text-4xl font-medium sm:text-5xl">Featured Collections</h2>
            </div>
            <Link href="/shop" className="link-underline flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.18em]">
              View All <ArrowUpRight size={14} />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { title: "Women", desc: "Dresses, tailoring & knitwear", img: womenImg, href: "/shop?category=Women", count: "7 Pieces" },
            { title: "Men", desc: "Suits, coats & shirting", img: menImg, href: "/shop?category=Men", count: "7 Pieces" },
            { title: "Accessories", desc: "Bags, eyewear & finishing touches", img: accImg, href: "/shop?category=Accessories", count: "6 Pieces" },
          ].map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) as 0 | 1 | 2}>
              <Link href={c.href} className="group relative block overflow-hidden rounded-[6px] bg-[#e8dfd3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.img}
                  alt={`${c.title} collection`}
                  className="img-editorial aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#d9cbb8]">{c.count}</p>
                  <div className="mt-1 flex items-end justify-between">
                    <div>
                      <h3 className="font-display text-3xl font-semibold">{c.title}</h3>
                      <p className="mt-1 text-sm text-white/80">{c.desc}</p>
                    </div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-black transition group-hover:bg-[#141414] group-hover:text-white">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── NEW ARRIVALS ─────────────────────────────────── */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#8a7d6b]">Just Landed</p>
                <h2 className="font-display mt-3 text-4xl font-medium sm:text-5xl">New Arrivals</h2>
              </div>
              <Link href="/shop" className="link-underline flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.18em]">
                Shop New <ArrowUpRight size={14} />
              </Link>
            </div>
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {fresh.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PROMO BANNER ─────────────────────────────────── */}
      <section className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={promoImg} alt="VELORA boutique clothing rail" className="img-editorial h-[420px] w-full object-cover sm:h-[520px]" />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#d9cbb8]">Limited Time</p>
              <h2 className="font-display mt-4 max-w-2xl text-5xl font-medium leading-[1.02] text-white sm:text-6xl">
                The Festive Edit — <span className="italic">up to 20% off</span> selected pieces.
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/80">
                Silk dresses, wool coats and leather goods at their most considered prices. When the edit sells out, it is gone.
              </p>
              <Link
                href="/shop"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-[12px] font-bold uppercase tracking-[0.18em] text-black transition hover:bg-[#d9cbb8]"
              >
                Shop the Edit <ArrowRight size={15} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── BEST SELLERS ─────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#8a7d6b]">Most Loved</p>
              <h2 className="font-display mt-3 text-4xl font-medium sm:text-5xl">Best Sellers</h2>
            </div>
            <Link href="/shop" className="link-underline flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.18em]">
              Shop Best Sellers <ArrowUpRight size={14} />
            </Link>
          </div>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {best.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* ── EDITORIAL / PHILOSOPHY ───────────────────────── */}
      <section className="bg-[#f3ede2]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
          <Reveal>
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={editorialImg} alt="VELORA boutique interior" className="img-editorial aspect-[4/3] w-full rounded-[6px] object-cover" />
              <div className="absolute -bottom-8 -right-2 hidden w-48 overflow-hidden rounded-[6px] border-4 border-[#f3ede2] shadow-2xl sm:block lg:-right-8">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={editorialSmall} alt="VELORA knitwear rail" className="img-editorial aspect-[3/4] w-full object-cover" />
              </div>
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#8a7d6b]">Our Philosophy</p>
              <h2 className="font-display mt-3 text-4xl font-medium leading-tight sm:text-5xl">
                Fewer, better things — <span className="italic">worn more often.</span>
              </h2>
            </Reveal>
            <Reveal delay={1}>
              <p className="mt-5 text-[15px] leading-relaxed text-[#5c554b]">
                We believe the most sustainable wardrobe is the one you already love. Every VELORA piece is
                designed to pair with what you own, to be repaired rather than replaced, and to soften
                beautifully with time.
              </p>
            </Reveal>
            <Reveal delay={2}>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  { icon: Truck, title: "Free Shipping", desc: "Across India over ₹5,000" },
                  { icon: RefreshCcw, title: "14-Day Returns", desc: "No questions asked" },
                  { icon: ShieldCheck, title: "Quality Promise", desc: "Hand-checked, twice" },
                ].map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="rounded-[6px] border border-[#e5ddd0] bg-white p-5">
                    <Icon size={20} className="text-[#141414]" />
                    <p className="mt-3 text-sm font-semibold">{title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#8a7d6b]">{desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={3}>
              <Link href="/about" className="mt-8 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.18em] underline underline-offset-8">
                Read Our Story <ArrowRight size={14} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── PRESS / LOVE NOTES ───────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-center text-[11px] font-bold uppercase tracking-[0.28em] text-[#8a7d6b]">Worn &amp; Loved</p>
          <h2 className="font-display mt-3 text-center text-4xl font-medium sm:text-5xl">Notes from our clients</h2>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              quote: "The Camel Trench is the best thing I own. Three winters in, it still looks brand new — and I get asked about it constantly.",
              name: "Ananya S.",
              place: "Mumbai",
            },
            {
              quote: "Finally, a suit that fits like it was made for me without the made-to-measure price. The Milano two-piece is flawless.",
              name: "Rohan M.",
              place: "Bengaluru",
            },
            {
              quote: "I bought the Milano Tote two years ago and it has only gotten better. VELORA understands quiet luxury.",
              name: "Priya K.",
              place: "Delhi",
            },
          ].map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) as 0 | 1 | 2}>
              <figure className="flex h-full flex-col rounded-[6px] border border-[#e5ddd0] bg-white p-7">
                <p className="font-display text-4xl leading-none text-[#d9cbb8]">“</p>
                <blockquote className="mt-2 flex-1 text-[15px] leading-relaxed text-[#2a2a2a]">{t.quote}</blockquote>
                <figcaption className="mt-5 border-t border-[#e5ddd0] pt-4 text-sm">
                  <span className="font-semibold">{t.name}</span>
                  <span className="text-[#8a7d6b]"> · {t.place}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
