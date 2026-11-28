import { createFileRoute, Link } from "@tanstack/react-router";
import { accentClasses, getProduct, products } from "@/data/products";
import { Image } from "@/components/ui/image";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => getProduct(params.slug) ?? null,
  head: ({ loaderData }) => {
    const name = loaderData?.name ?? "Experience";
    return {
      meta: [
        { title: `${name} — AquiraCraft` },
        {
          name: "description",
          content: loaderData?.summary ?? "A personalised digital experience by AquiraCraft.",
        },
      ],
    };
  },
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const product = Route.useLoaderData();

  if (!product) {
    return (
      <section className="mx-auto max-w-3xl px-6 pb-24 pt-40 text-center sm:px-8">
        <p className="eyebrow">Not in the collection</p>
        <h1 className="mt-5 font-display text-[clamp(2rem,5vw,3rem)] font-light leading-tight text-foreground">
          This experience isn't here.
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-[0.95rem] leading-relaxed text-muted-foreground">
          It may have been renamed or retired. The current collection is a click away.
        </p>
        <Link
          to="/products"
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-[hsl(263_69%_42%)] px-6 text-[0.85rem] font-medium text-white"
        >
          Back to the collection
        </Link>
      </section>
    );
  }

  const accent = accentClasses[product.accent] ?? accentClasses.amethyst;
  const others = products.filter((item) => item.slug !== product.slug);

  return (
    <>
      <section className="relative overflow-hidden pb-8 pt-32 sm:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-10 h-[26rem] w-[26rem] rounded-full bg-[hsl(263_69%_42%)]/10 blur-[110px]"
        />
        <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-[0.76rem] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>←</span> The collection
          </Link>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div className="relative">
              <div
                aria-hidden="true"
                className={`animate-breathe absolute -inset-6 rounded-[3rem] bg-gradient-to-br ${accent.glow} via-transparent to-transparent blur-3xl`}
              />
              <div className="glass-panel relative rounded-[2.4rem] p-2.5">
                <div className="overflow-hidden rounded-[1.95rem] bg-secondary">
                  <Image
                    src={product.image}
                    alt={`${product.name} — abstract artwork`}
                    className="aspect-[4/5] h-full w-full object-cover"
                    fittingType="fill"
                  />
                </div>
              </div>
              <div className="glass-chip absolute -bottom-5 left-5 rounded-2xl px-4 py-2.5">
                <span className="text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">
                  Experience {product.index}
                </span>
              </div>
            </div>

            <div>
              <p className={`text-[0.68rem] uppercase tracking-[0.24em] ${accent.text}`}>
                Digital experience
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.3rem,5.4vw,3.7rem)] font-light leading-[1.02] text-foreground text-balance">
                {product.name}
              </h1>
              <p className="mt-4 font-display text-[1.15rem] italic leading-relaxed text-muted-foreground">
                {product.tagline}
              </p>
              <p className="mt-6 text-[0.98rem] leading-relaxed text-muted-foreground text-pretty">
                {product.description}
              </p>

              <div className="mt-8">
                {product.experienceUrl ? (
                  <a
                    href={product.experienceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[hsl(263_69%_42%)] px-6 text-[0.9rem] font-medium text-white shadow-[0_18px_40px_-22px_hsl(263_69%_42%)] transition-all duration-300 hover:bg-[hsl(263_69%_36%)]"
                  >
                    Open the experience
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      ↗
                    </span>
                  </a>
                ) : (
                  <div className="inline-flex items-center gap-3 rounded-full border border-border bg-white/60 px-5 py-3">
                    <span className={`h-1.5 w-1.5 rounded-full ${accent.bg}`} />
                    <span className="text-[0.82rem] text-muted-foreground">
                      Shared by private link — the public door is being prepared.
                    </span>
                  </div>
                )}
              </div>

              <ul className="mt-9 grid gap-3 border-t border-border/70 pt-7 sm:grid-cols-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <span className={`mt-1.5 h-1 w-1 flex-none rounded-full ${accent.bg}`} />
                    <span className="text-[0.88rem] leading-relaxed text-foreground/75">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="rounded-[2.5rem] border border-white/70 bg-secondary/60 px-6 py-12 sm:px-12 sm:py-14">
            <p className="eyebrow">How it unfolds</p>
            <h2 className="mt-4 max-w-lg font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-light leading-[1.08] text-foreground text-balance">
              From your words to their moment.
            </h2>
            <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
              {product.moments.map((moment, index) => (
                <div key={moment.title} className="border-t border-foreground/10 pt-6">
                  <span className={`font-display text-[1.5rem] font-light opacity-70 ${accent.text}`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-[1.25rem] text-foreground">{moment.title}</h3>
                  <p className="mt-2.5 text-[0.9rem] leading-relaxed text-muted-foreground text-pretty">
                    {moment.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="pb-8">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <p className="eyebrow">Also in the collection</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {others.map((other) => (
                <Link
                  key={other.slug}
                  to="/products/$slug"
                  params={{ slug: other.slug }}
                  className="group flex items-center gap-5 rounded-[1.75rem] border border-border bg-white/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-[0_30px_60px_-50px_hsl(222_47%_11%/0.6)]"
                >
                  <div className="h-20 w-20 flex-none overflow-hidden rounded-[1.1rem] bg-secondary">
                    <Image
                      src={other.image}
                      alt={other.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      fittingType="fill"
                    />
                  </div>
                  <div>
                    <p className="font-display text-[1.15rem] leading-tight text-foreground">
                      {other.name}
                    </p>
                    <p className="mt-1 text-[0.82rem] leading-snug text-muted-foreground">
                      {other.tagline}
                    </p>
                  </div>
                  <span className="ml-auto text-muted-foreground transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
