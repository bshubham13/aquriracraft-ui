import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import CollectionShowcase from "@/components/home/CollectionShowcase";
import Process from "@/components/home/Process";
import BrandStory from "@/components/home/BrandStory";
import PortalCta from "@/components/site/PortalCta";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AquiraCraft — Digital gifts that keep unfolding" },
      {
        name: "description",
        content:
          "AquiraCraft is a digital gifting atelier. Personalised, interactive experiences — shared as a single link and kept for years.",
      },
      { property: "og:title", content: "AquiraCraft — Digital gifts that keep unfolding" },
      {
        property: "og:description",
        content:
          "Personalised, interactive digital experiences for someone you love. Explore the Birthday Experience and Aquira Valentine Week.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <CollectionShowcase />
      <Process />
      <BrandStory />
      <PortalCta />
    </>
  );
}
