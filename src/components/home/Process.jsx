const steps = [
  {
    number: "01",
    title: "You personalise it",
    text: "Names, notes, memories, the details that make someone recognisable to you. It takes minutes, and it is the whole point.",
  },
  {
    number: "02",
    title: "We compose it",
    text: "Your words are shaped into a sequence of moments, paced so each one lands instead of scrolling past.",
  },
  {
    number: "03",
    title: "They open it",
    text: "One private link, sent however you like. No account, no app, no instructions. It simply begins.",
  },
];

export default function Process() {
  return (
    <section id="craft" className="scroll-mt-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/70 bg-secondary/60 px-6 py-14 sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[hsl(333_71%_51%)]/10 blur-[90px]"
          />
          <div className="relative">
            <p className="eyebrow">Anatomy of a gift</p>
            <h2 className="mt-4 max-w-lg font-display text-[clamp(1.9rem,3.8vw,2.8rem)] font-light leading-[1.08] text-foreground text-balance">
              Three quiet steps between an idea and a moment.
            </h2>

            <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
              {steps.map((step) => (
                <div key={step.number} className="border-t border-foreground/10 pt-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-[1.6rem] font-light text-[hsl(263_69%_42%)]/70">
                      {step.number}
                    </span>
                    <span className="h-px flex-1 bg-foreground/10" />
                  </div>
                  <h3 className="mt-4 font-display text-[1.3rem] font-normal text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[0.92rem] leading-relaxed text-muted-foreground text-pretty">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
