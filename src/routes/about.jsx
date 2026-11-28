import { createFileRoute, Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import PageIntro from "@/components/site/PageIntro";
import Process from "@/components/home/Process";
import PortalCta from "@/components/site/PortalCta";

const CRAFT_IMAGE =
  "https://media.base44.com/images/public/6b09dd40bc9dd2c318e93fbc/c5204641816bd6ec1bd921944a3f87d7_generated_fef0865f.png";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "The Atelier — AquiraCraft" },
      {
        name: "description",
        content:
          "AquiraCraft is a digital gifting atelier making personalised, interactive experiences that people keep for years.",
      },
    ],
  }),
  component: AboutPage,
});

const beliefs = [
  {
    number: "01",
    title: "Personal beats perfect",
    text: "A polished gift with no name in it is furniture. A slightly imperfect one that mentions the night you got lost in Lisbon is a keepsake.",
  },
  {
    number: "02",
    title: "Digital can be tactile",
    text: "Weightlessness is a design problem, not a limitation. Pacing, typography, light and silence can make a link feel like an object.",
  },
  {
    number: "03",
    title: "Small catalogue, deep care",
    text: "We would rather make two experiences properly than twenty adequately. Everything here is finished before it is listed.",
  },
];

function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="The atelier"
        title="A small studio for gifts that aren't objects."
        text="AquiraCraft designs digital experiences for the moments people usually mark with wrapping paper. We think the feeling can survive the format — if the craft is good enough."
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="glass-panel overflow-hidden rounded-[2.5rem] p-2">
            <Image
              src={CRAFT_IMAGE}
              alt="A glass prism splitting light into amethyst and rose caustics"
              className="aspect-[16/9] w-full rounded-[2rem] object-cover"
              fittingType="fill"
            />
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="eyebrow">Why we exist</p>
            <h2 className="mt-4 font-display text-[clamp(1.8rem,3.8vw,2.7rem)] font-light leading-[1.06] text-foreground text-balance">
              The best gifts were never the expensive ones.
            </h2>
          </div>
          <div className="space-y-5 text-[1rem] leading-relaxed text-muted-foreground text-pretty">
            <p>
              They were the ones that proved someone had been paying attention. A mixtape, a letter,
              a scrapbook, a playlist made for one commute. What those had in common was effort and
              specificity — and what they lacked was a way to be made quickly.
            </p>
            <p>
              AquiraCraft exists to close that gap. We take the thing that takes effort — noticing
              someone, remembering the details, choosing the right words — and give it a format that
              can be built in an evening and opened on any screen.
            </p>
            <p>
              Each experience in the collection is a different way of doing that. They are not
              templates with your name pasted in. They are frameworks for your own specificity.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <p className="eyebrow">What we believe</p>
          <div className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
            {beliefs.map((belief) => (
              <div key={belief.number} className="border-t border-foreground/10 pt-6">
                <span className="font-display text-[1.4rem] font-light text-[hsl(263_69%_42%)]/70">
                  {belief.number}
                </span>
                <h3 className="mt-3 font-display text-[1.25rem] text-foreground">{belief.title}</h3>
                <p className="mt-2.5 text-[0.92rem] leading-relaxed text-muted-foreground text-pretty">
                  {belief.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Process />

      <section className="pt-16 sm:pt-20">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">The collection</p>
              <h2 className="mt-4 max-w-md font-display text-[clamp(1.7rem,3.4vw,2.4rem)] font-light leading-[1.08] text-foreground">
                Two pieces, both finished, both waiting for a name.
              </h2>
            </div>
            <Link
              to="/products"
              className="group inline-flex h-11 items-center gap-2 rounded-full border border-foreground/15 px-5 text-[0.85rem] font-medium text-foreground transition-colors hover:border-foreground/40"
            >
              View the collection
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </section>

      <PortalCta
        eyebrow="One last thing"
        title="The gift is the attention."
        text="If you take one idea from this page, take that one. Everything we build is just a way of carrying it."
        primaryLabel="Start with the collection"
        primaryTo="/products"
        secondaryLabel="Back to the top"
        secondaryTo="/"
      />
    </>
  );
}
