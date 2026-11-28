import { createFileRoute, Link } from "@tanstack/react-router";
import { products } from "@/data/products";
import PageIntro from "@/components/site/PageIntro";
import ProductCard from "@/components/site/ProductCard";
import PortalCta from "@/components/site/PortalCta";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "The Collection — AquiraCraft" },
      {
        name: "description",
        content:
          "Every AquiraCraft experience, in one place. Personalised, interactive digital gifts shared by a single link.",
      },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <>
      <PageIntro
        eyebrow="The collection"
        title="Every experience we've made, in one place."
        text="A small, deliberate catalogue. Each piece is built for one person at a time — which is why there are only two, and why both feel like they were made for someone specific."
      >
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border/70 pt-6">
          <span className="text-[0.72rem] uppercase tracking-[0.18em] text-muted-foreground">
            {products.length} experiences
          </span>
          <span className="text-[0.72rem] uppercase tracking-[0.18em] text-muted-foreground">
            Digital only
          </span>
          <span className="text-[0.72rem] uppercase tracking-[0.18em] text-muted-foreground">
            Personalised by you
          </span>
        </div>
      </PageIntro>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="space-y-10">
            {products.map((product, index) => (
              <div
                key={product.slug}
                className={index % 2 === 1 ? "md:pl-12 lg:pl-24" : "md:pr-12 lg:pr-24"}
              >
                <ProductCard product={product} reversed={index % 2 === 1} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="flex flex-col gap-6 rounded-[2rem] border border-dashed border-border bg-white/40 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <p className="eyebrow">In the atelier</p>
              <h2 className="mt-3 max-w-md font-display text-[1.6rem] font-light leading-snug text-foreground">
                New experiences are quietly added as they're finished.
              </h2>
              <p className="mt-3 max-w-md text-[0.92rem] leading-relaxed text-muted-foreground">
                The catalogue is built to grow. When a new piece is ready, it appears here — same
                format, same care.
              </p>
            </div>
            <Link
              to="/about"
              className="inline-flex h-11 flex-none items-center gap-2 rounded-full border border-foreground/15 px-5 text-[0.85rem] font-medium text-foreground transition-colors hover:border-foreground/40"
            >
              About the atelier
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      <PortalCta
        eyebrow="Not sure which one"
        title="Both are made the same way."
        text="You personalise it, we compose it, they open it. Pick whichever sounds more like the person you have in mind."
        primaryLabel="See both experiences"
        primaryTo="/products"
        secondaryLabel="How we craft"
        secondaryTo="/about"
      />
    </>
  );
}
