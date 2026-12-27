import Link from "next/link";
import { ArrowRight, Gem, Leaf, HandHeart, Ruler } from "lucide-react";
import Reveal from "@/components/Reveal";

const storyImg =
  "https://images.pexels.com/photos/7679444/pexels-photo-7679444.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1100&w=1400";
const atelierImg =
  "https://images.pexels.com/photos/9594685/pexels-photo-9594685.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200";
const detailImg =
  "https://images.pexels.com/photos/5706277/pexels-photo-5706277.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200";

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#8a7d6b]">The House of VELORA</p>
              <h1 className="font-display mt-4 text-5xl font-medium leading-[1.02] sm:text-6xl">
                Style that speaks — <span className="italic">quietly, confidently.</span>
              </h1>
            </Reveal>
            <Reveal delay={1}>
              <p className="mt-6 text-[15px] leading-relaxed text-[#5c554b]">
                VELORA began in a two-room atelier in Kala Ghoda, Mumbai, with a single belief: the most
                powerful wardrobe is a small one — every piece considered, every fabric honest, every
                silhouette made to be worn on repeat.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-[#5c554b]">
                Today we design for women and men who dress with intention. No logos shouting for attention.
                No seasons of waste. Just proportion, texture and restraint — the language of true luxury.
              </p>
            </Reveal>
            <Reveal delay={2}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/shop" className="flex items-center gap-2 rounded-full bg-[#141414] px-8 py-4 text-[12px] font-bold uppercase tracking-[0.18em] text-white">
                  Shop the Collection <ArrowRight size={15} />
                </Link>
                <Link href="/contact" className="rounded-full border border-[#141414] px-8 py-4 text-[12px] font-bold uppercase tracking-[0.18em]">
                  Get in Touch
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={1}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={storyImg} alt="Inside the VELORA boutique" className="img-editorial aspect-[4/3] w-full rounded-[6px] object-cover" />
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#141414] text-white">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#d9cbb8]">What We Stand For</p>
            <h2 className="font-display mt-3 text-4xl font-medium sm:text-5xl">Brand Values</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Gem,
                title: "Quiet Luxury",
                desc: "We let cut, cloth and proportion do the talking. No visible logos, no noise — only quality you can feel.",
              },
              {
                icon: Leaf,
                title: "Honest Fabrics",
                desc: "Natural fibres, traceable mills and small-batch production. We would rather make less, better.",
              },
              {
                icon: HandHeart,
                title: "Made to Last",
                desc: "Every garment is hand-checked twice and designed to be repaired, not replaced. Wear it for a decade.",
              },
              {
                icon: Ruler,
                title: "Considered Fit",
                desc: "Patterns are graded on real bodies, not sample sizes. If it does not drape beautifully, it does not ship.",
              },
            ].map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={(i % 4) as 0 | 1 | 2 | 3}>
                <div className="h-full rounded-[6px] border border-white/15 bg-white/5 p-7">
                  <Icon size={22} className="text-[#d9cbb8]" />
                  <h3 className="font-display mt-4 text-2xl font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={atelierImg} alt="Choosing knitwear at the atelier" className="img-editorial aspect-[3/4] w-full rounded-[6px] object-cover" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={detailImg} alt="Knitwear detail on the rail" className="img-editorial mt-10 aspect-[3/4] w-full rounded-[6px] object-cover" />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#8a7d6b]">Fashion Philosophy</p>
              <h2 className="font-display mt-3 text-4xl font-medium leading-tight sm:text-5xl">
                Dress for the life you live — <span className="italic">not the feed you scroll.</span>
              </h2>
            </Reveal>
            <Reveal delay={1}>
              <div className="mt-6 space-y-5 text-[15px] leading-relaxed text-[#5c554b]">
                <p>
                  Trends expire in a week; proportion does not. We design silhouettes that flatter across
                  seasons — a trench that works in March and November, a suit that moves from boardroom to
                  dinner without missing a beat.
                </p>
                <p>
                  Our palette is drawn from the city itself: stone, sand, charcoal, ink. Colours that pair
                  with everything you already own, so every VELORA piece earns its place in your wardrobe
                  from day one.
                </p>
                <p>
                  And because style should be personal, we keep our collections intentionally small. When a
                  piece sells out, we do not restock it endlessly — we move on to the next considered thing.
                </p>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <blockquote className="mt-8 border-l-2 border-[#141414] pl-5">
                <p className="font-display text-2xl font-medium italic leading-snug">
                  “Elegance is the only beauty that never fades — so we design for the woman and man who
                  intend to wear it for years.”
                </p>
                <cite className="mt-3 block text-xs font-semibold uppercase tracking-[0.18em] not-italic text-[#8a7d6b]">
                  — The VELORA Atelier
                </cite>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-[#f3ede2]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-4xl font-medium sm:text-5xl">The journey so far</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {[
              { year: "2019", title: "The Atelier Opens", desc: "VELORA opens its first two-room studio in Kala Ghoda with twelve hand-finished pieces." },
              { year: "2021", title: "First Collection", desc: "Our debut womenswear edit sells out in six weeks — and we never restocked a single piece." },
              { year: "2023", title: "Menswear Launches", desc: "Tailoring for men joins the house, cut from the same Italian cloths and the same philosophy." },
              { year: "2026", title: "The Quiet Edit", desc: "Twenty pieces, one palette, zero logos. This is VELORA today — and the way we intend to stay." },
            ].map((m, i) => (
              <Reveal key={m.year} delay={(i % 4) as 0 | 1 | 2 | 3}>
                <div className="h-full rounded-[6px] bg-white p-7">
                  <p className="font-display text-4xl font-semibold text-[#b07d5b]">{m.year}</p>
                  <h3 className="mt-3 text-base font-semibold">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5c554b]">{m.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
