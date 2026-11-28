import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";

const STORY_IMAGE =
  "https://media.base44.com/images/public/6b09dd40bc9dd2c318e93fbc/f222764b18e9f0f75a662b9a68eecf35_generated_051e9fa7.png";

const principles = [
  {
    title: "Nothing generic",
    text: "A gift that could have been sent to anyone is not a gift. Everything we make is shaped around one name.",
  },
  {
    title: "Made of moments",
    text: "We design for the pause between reveals, not the reveal itself. That is where the feeling lives.",
  },
  {
    title: "Kept, not discarded",
    text: "A link that stays open. Something to return to on an ordinary Tuesday, years later.",
  },
];

export default function BrandStory() {
  return (
    <section className="relative py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="relative">
          <div className="glass-panel rounded-[2.2rem] p-2">
            <div className="overflow-hidden rounded-[1.8rem] bg-secondary">
              <Image
                src={STORY_IMAGE}
                alt="Two ribbons of glowing glass curling toward each other, passing a pulse of light"
                className="aspect-[3/2] h-full w-full object-cover"
                fittingType="fill"
              />
            </div>
          </div>
          <div className="glass-chip absolute -bottom-6 left-4 max-w-[15rem] rounded-2xl px-4 py-3 sm:-left-6">
            <p className="font-display text-[0.95rem] italic leading-snug text-foreground">
              “The smallest gesture, made permanent.”
            </p>
            <p className="mt-2 text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">
              The AquiraCraft principle
            </p>
          </div>
        </div>

        <div>
          <p className="eyebrow">The atelier</p>
          <h2 className="mt-4 font-display text-[clamp(1.9rem,4vw,3rem)] font-light leading-[1.05] text-foreground text-balance">
            We don't ship boxes.
            <br />
            We build <span className="italic text-[hsl(263_69%_42%)]">moments</span>.
          </h2>
          <p className="mt-6 max-w-lg text-[1rem] leading-relaxed text-muted-foreground text-pretty">
            AquiraCraft began with a simple frustration: the gifts that meant the most were the ones
            that took effort, and the ones that took effort were the hardest to make. So we started
            building a different kind of gift — digital, but not disposable. Something you compose in
            an evening and someone else keeps for years.
          </p>

          <div className="mt-9 space-y-6">
            {principles.map((principle) => (
              <div key={principle.title} className="flex gap-4">
                <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-[hsl(333_71%_51%)]" />
                <div>
                  <p className="font-display text-[1.05rem] text-foreground">{principle.title}</p>
                  <p className="mt-1 text-[0.9rem] leading-relaxed text-muted-foreground">
                    {principle.text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/about"
            className="group mt-9 inline-flex items-center gap-2 text-[0.85rem] font-medium text-[hsl(263_69%_42%)] transition-colors hover:text-[hsl(263_69%_36%)]"
          >
            <span className="border-b border-[hsl(263_69%_42%)]/30 pb-0.5 transition-colors group-hover:border-[hsl(263_69%_42%)]">
              Read the full story
            </span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
