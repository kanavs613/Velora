import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-28 text-center sm:px-6">
      <p className="font-display text-7xl font-semibold text-[#d9cbb8]">404</p>
      <h1 className="font-display mt-4 text-4xl font-medium">This page has left the boutique</h1>
      <p className="mt-3 text-sm text-[#8a7d6b]">The page you are looking for does not exist — but beautiful things do.</p>
      <Link href="/shop" className="mt-7 inline-block rounded-full bg-[#141414] px-8 py-4 text-[12px] font-bold uppercase tracking-[0.18em] text-white">
        Shop the Collection
      </Link>
    </div>
  );
}
