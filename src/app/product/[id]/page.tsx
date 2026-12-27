import { notFound } from "next/navigation";
import { getProduct, products } from "@/lib/products";
import ProductDetail from "@/components/ProductDetail";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  const fill = related.length < 4 ? [...related, ...products.filter((p) => p.id !== product.id && !related.includes(p))].slice(0, 4) : related;

  return (
    <div>
      <ProductDetail product={product} />
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="font-display text-3xl font-medium sm:text-4xl">You may also like</h2>
        </Reveal>
        <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {fill.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
