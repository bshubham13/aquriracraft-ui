import { Link } from "@tanstack/react-router";
import { useRef } from "react";
import { Image } from "@/components/ui/image";

const HERO_IMAGE =
  "https://media.base44.com/images/public/6b09dd40bc9dd2c318e93fbc/94b730480dee9ea1fabecd3e77850c13_generated_8bbb30a3.png";

const microFacts = ["Personalised to one person", "Shared by a single link", "Opens in any browser"];

export default function Hero() {
  const glowRef = useRef(null);

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (glowRef.current) {
      glowRef.current.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      glowRef.current.style.setProperty("--my", `${event.clientY - rect.top}px`);
    }
  };

  return (
    <section onMouseMove={handlePointerMove} className="relative overflow-hidden pb-16 pt-32 sm:pt-40 lg:pb-24 lg:pt-44">
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            "radial-gradient(26rem 26rem at var(--mx, 50%) var(--my, 30%), hsl(263 69% 42% / 0.10), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-24 h-[34rem] w-[34rem] rounded-full bg-[hsl(263_69%_42%)]/10 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/70 bg-white/60 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[hsl(333_71%_51%)]" />
            <span className="text-[0.7rem] uppercase tracking-[0.24em] text-muted-foreground">
              Digital gifting atelier
            </span>
          </div>

          <h1 className="mt-7 font-display text-[clamp(2.9rem,7vw,4.9rem)] font-light leading-[0.98] text-foreground text-balance">
            Gifts that keep
            <br />
            <span className="italic text-[hsl(263_69%_42%)]">unfolding.</span>
          </h1>

          <p className="mt-7 max-w-md text-[1.05rem] leading-relaxed text-muted-foreground text-pretty">
            AquiraCraft makes personalised, interactive experiences — not parcels. You shape one
            around someone you love, send a single link, and watch it open in their hands.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              to="/products"
              className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[hsl(263_69%_42%)] px-6 text-[0.9rem] font-medium text-white shadow-[0_18px_40px_-22px_hsl(263_69%_42%)] transition-all duration-300 hover:bg-[hsl(263_69%_36%)] hover:shadow-[0_22px_50px_-20px_hsl(263_69%_42%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(263_69%_42%)] focus-visible:ring-offset-2"
            >
              Explore the collection
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
            <Link
              to="/about"
              className="group inline-flex h-12 items-center gap-2 text-[0.9rem] text-foreground/80 transition-colors hover:text-foreground"
            >
              <span className="border-b border-foreground/25 pb-0.5 transition-colors group-hover:border-foreground/60">
                Read our story
              </span>
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border/70 pt-6">
            {microFacts.map((fact, index) => (
              <div key={fact} className="flex items-center gap-6">
                <span className="text-[0.76rem] uppercase tracking-[0.14em] text-muted-foreground">
                  {fact}
                </span>
                {index < microFacts.length - 1 && (
                  <span className="hidden h-1 w-1 rounded-full bg-border sm:block" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[25rem] lg:max-w-[27rem]">
          <div
            aria-hidden="true"
            className="animate-breathe absolute -inset-8 rounded-[3.5rem] bg-gradient-to-br from-[hsl(263_69%_42%)]/25 via-transparent to-[hsl(333_71%_51%)]/25 blur-3xl"
          />
          <div className="glass-panel relative rounded-[2.6rem] p-2.5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2.1rem] bg-secondary">
              <Image
                src={HERO_IMAGE}
                alt="A translucent glass envelope made of light, refracting amethyst and rose"
                className="h-full w-full object-cover"
                fittingType="fill"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-white/10" />
            </div>
          </div>

          <div className="glass-chip animate-drift absolute -left-4 top-10 rounded-2xl px-4 py-3 sm:-left-8">
            <p className="text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">Sent as</p>
            <p className="mt-1 font-display text-[1.05rem] leading-none text-foreground">one link</p>
          </div>

          <div className="glass-chip absolute -bottom-6 right-0 rounded-2xl px-4 py-3 sm:-right-6">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[hsl(333_71%_51%)]" />
              <p className="text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
                Opened by them
              </p>
            </div>
            <p className="mt-1 font-display text-[1.05rem] leading-none text-foreground">
              whenever they're ready
            </p>
          </div>
        </div>
      </div>

      <div className="relative mt-20 overflow-hidden border-y border-border/70 py-4">
        <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, groupIndex) => (
            <div key={groupIndex} className="flex items-center gap-10">
              {[
                "Personalised experiences",
                "Made to be kept",
                "Birthday Experience",
                "Aquira Valentine Week",
                "Digital, but deeply human",
              ].map((phrase) => (
                <span
                  key={phrase}
                  className="flex items-center gap-10 text-[0.7rem] uppercase tracking-[0.28em] text-muted-foreground/70"
                >
                  {phrase}
                  <span className="text-[hsl(333_71%_51%)]/60">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
