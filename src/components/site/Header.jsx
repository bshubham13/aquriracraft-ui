import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Collection", to: "/products" },
  { label: "The Atelier", to: "/about" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:pt-5">
      <div
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full px-4 transition-all duration-500 sm:px-6 ${
          scrolled
            ? "border border-white/80 bg-white/80 shadow-[0_18px_50px_-30px_rgba(17,24,39,0.55)] backdrop-blur-xl"
            : "border border-white/50 bg-white/45 backdrop-blur-md"
        }`}
      >
        <Link to="/" className="group flex items-center gap-2.5">
          <span className="relative flex h-7 w-7 items-center justify-center">
            <span className="absolute inset-0 rounded-full bg-gradient-to-br from-[hsl(263_69%_42%)] to-[hsl(333_71%_51%)] opacity-90" />
            <span className="absolute inset-[5px] rounded-full bg-white/85 backdrop-blur-sm" />
            <span className="absolute inset-[10px] rounded-full bg-gradient-to-br from-[hsl(263_69%_42%)] to-[hsl(333_71%_51%)]" />
          </span>
          <span className="font-display text-[1.15rem] leading-none tracking-tight text-foreground">
            Aquira<span className="italic">Craft</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 sm:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-[0.82rem] tracking-wide text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/products"
          className="group inline-flex h-9 items-center gap-2 rounded-full bg-[hsl(263_69%_42%)] px-4 text-[0.78rem] font-medium tracking-wide text-white transition-all duration-300 hover:bg-[hsl(263_69%_36%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(263_69%_42%)] focus-visible:ring-offset-2"
        >
          <span className="sm:hidden">Explore</span>
          <span className="hidden sm:inline">Explore the collection</span>
          <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
        </Link>
      </div>
    </header>
  );
}
