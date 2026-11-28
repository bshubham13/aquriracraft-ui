import { Link } from "@tanstack/react-router";

export default function PortalCta({
  eyebrow = "Start here",
  title = "Ready to craft a memory?",
  text = "Choose an experience, personalise it in an evening, and send it as a single link. That is the whole ritual.",
  primaryLabel = "Explore the collection",
  primaryTo = "/products",
  secondaryLabel = "Read our story",
  secondaryTo = "/about",
}) {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <div className="relative overflow-hidden rounded-[2.75rem] border border-white/70 bg-white/60 px-6 py-16 text-center backdrop-blur-xl sm:px-14 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-64 w-[32rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[hsl(263_69%_42%)]/25 to-[hsl(333_71%_51%)]/25 blur-[80px]"
          />
          <div className="relative">
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="mx-auto mt-5 max-w-xl font-display text-[clamp(2rem,5vw,3.4rem)] font-light leading-[1.02] text-foreground text-balance">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-md text-[0.98rem] leading-relaxed text-muted-foreground text-pretty">
              {text}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
              <Link
                to={primaryTo}
                className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[hsl(263_69%_42%)] px-7 text-[0.9rem] font-medium text-white shadow-[0_20px_44px_-24px_hsl(263_69%_42%)] transition-all duration-300 hover:bg-[hsl(263_69%_36%)] hover:shadow-[0_24px_54px_-22px_hsl(263_69%_42%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(263_69%_42%)] focus-visible:ring-offset-2"
              >
                {primaryLabel}
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
              <Link
                to={secondaryTo}
                className="group inline-flex h-12 items-center gap-2 text-[0.88rem] text-foreground/75 transition-colors hover:text-foreground"
              >
                <span className="border-b border-foreground/20 pb-0.5 transition-colors group-hover:border-foreground/60">
                  {secondaryLabel}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
