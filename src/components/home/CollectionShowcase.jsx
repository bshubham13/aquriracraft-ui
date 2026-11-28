import { Link } from "@tanstack/react-router";
import { products } from "@/data/products";
import ProductCard from "@/components/site/ProductCard";

export default function CollectionShowcase() {
  return (
    <section id="collection" className="relative scroll-mt-28 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">The collection</p>
            <h2 className="mt-4 max-w-xl font-display text-[clamp(2rem,4.2vw,3.1rem)] font-light leading-[1.06] text-foreground text-balance">
              Two experiences. Each one made for a single person.
            </h2>
          </div>
          <div className="max-w-xs">
            <p className="text-[0.92rem] leading-relaxed text-muted-foreground">
              Every AquiraCraft piece is built around one recipient — their name, their history,
              the things only you would think to include.
            </p>
            <Link
              to="/products"
              className="mt-4 inline-flex items-center gap-2 text-[0.82rem] font-medium text-[hsl(263_69%_42%)] transition-colors hover:text-[hsl(263_69%_36%)]"
            >
              All experiences
              <span>→</span>
            </Link>
          </div>
        </div>

        <div className="mt-14 space-y-10 sm:mt-16">
          {products.map((product, index) => (
            <div key={product.slug} className={index % 2 === 1 ? "md:pl-12 lg:pl-24" : "md:pr-12 lg:pr-24"}>
              <ProductCard product={product} reversed={index % 2 === 1} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
