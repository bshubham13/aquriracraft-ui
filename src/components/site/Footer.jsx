import { Link } from "@tanstack/react-router";
import { products } from "@/data/products";

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-[hsl(222_47%_9%)] text-white/80">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-40 h-[26rem] w-[26rem] rounded-full bg-[hsl(263_69%_42%)]/30 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-[22rem] w-[22rem] rounded-full bg-[hsl(333_71%_51%)]/20 blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-10 pt-20 sm:px-8">
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl leading-tight text-white">
              Aquira<span className="italic">Craft</span>
            </p>
            <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-white/60">
              A digital gifting atelier. We make experiences that are personalised, shared by a
              link, and kept for years.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Personalised", "Interactive", "Sent by link"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 px-3 py-1 text-[0.7rem] uppercase tracking-[0.18em] text-white/50"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow text-white/40">Collection</p>
            <ul className="mt-5 space-y-3">
              {products.map((product) => (
                <li key={product.slug}>
                  <Link
                    to="/products/$slug"
                    params={{ slug: product.slug }}
                    className="text-[0.95rem] text-white/75 transition-colors hover:text-white"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/products"
                  className="text-[0.95rem] text-white/75 transition-colors hover:text-white"
                >
                  All experiences
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-white/40">Atelier</p>
            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  to="/about"
                  className="text-[0.95rem] text-white/75 transition-colors hover:text-white"
                >
                  Our story
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  hash="craft"
                  className="text-[0.95rem] text-white/75 transition-colors hover:text-white"
                >
                  How we craft
                </Link>
              </li>
              <li>
                <Link
                  to="/"
                  hash="collection"
                  className="text-[0.95rem] text-white/75 transition-colors hover:text-white"
                >
                  Featured work
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-[0.78rem] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} AquiraCraft. All experiences made by hand.</p>
          <p className="tracking-[0.16em] uppercase">Digital gifts, quietly extraordinary</p>
        </div>
      </div>
    </footer>
  );
}
