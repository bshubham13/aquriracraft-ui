export default function PageIntro({ eyebrow, title, text, children }) {
  return (
    <section className="relative overflow-hidden pb-6 pt-32 sm:pt-40">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-[26rem] w-[26rem] rounded-full bg-[hsl(263_69%_42%)]/10 blur-[110px]"
      />
      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,6vw,4.2rem)] font-light leading-[1.0] text-foreground text-balance">
          {title}
        </h1>
        {text && (
          <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-muted-foreground text-pretty">
            {text}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
