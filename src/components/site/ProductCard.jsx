import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { accentClasses } from "@/data/products";

export default function ProductCard({ product, reversed = false }) {
  const accent = accentClasses[product.accent] ?? accentClasses.amethyst;

  const media = (
    <div className="relative overflow-hidden rounded-[1.9rem] bg-secondary">
      <div className="aspect-[4/3] w-full overflow-hidden md:aspect-[4/5]">
        <Image
          src={product.image}
          alt={`${product.name} — abstract artwork`}
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
          fittingType="fill"
        />
      </div>
      <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/75 px-3 py-1.5 backdrop-blur-md">
        <span className={`h-1.5 w-1.5 rounded-full ${accent.bg}`} />
        <span className="text-[0.66rem] uppercase tracking-[0.2em] text-foreground/70">
          {product.index}
        </span>
      </div>
    </div>
  );

  const copy = (
    <div className="px-2 py-4 md:px-8 md:py-10">
      <p className={`text-[0.66rem] uppercase tracking-[0.24em] ${accent.text}`}>
        Digital experience
      </p>
      <h3 className="mt-4 font-display text-[1.9rem] font-light leading-[1.05] text-foreground sm:text-[2.4rem]">
        {product.name}
      </h3>
      <p className="mt-3 max-w-sm font-display text-[1.02rem] italic leading-relaxed text-muted-foreground">
        {product.tagline}
      </p>
      <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-muted-foreground text-pretty">
        {product.summary}
      </p>

      <ul className="mt-6 flex flex-wrap gap-2">
        {product.features.slice(0, 2).map((feature) => (
          <li
            key={feature}
            className={`rounded-full px-3 py-1.5 text-[0.72rem] text-foreground/70 ring-1 ${accent.soft} ${accent.ring}`}
          >
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex items-center gap-3">
        <span className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-[0.82rem] font-medium text-background transition-colors duration-300 group-hover:bg-[hsl(263_69%_42%)]">
          View the experience
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </span>
        <span className="text-[0.72rem] uppercase tracking-[0.16em] text-muted-foreground/80">
          by link
        </span>
      </div>
    </div>
  );

  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      className="glass-panel group block rounded-[2.25rem] p-2.5 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_50px_90px_-60px_hsl(222_47%_11%/0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(263_69%_42%)] focus-visible:ring-offset-4"
    >
      <div className="grid gap-4 md:grid-cols-2 md:items-center md:gap-6">
        {reversed ? (
          <>
            <div className="md:order-2">{media}</div>
            <div className="md:order-1">{copy}</div>
          </>
        ) : (
          <>
            {media}
            {copy}
          </>
        )}
      </div>
    </Link>
  );
}
