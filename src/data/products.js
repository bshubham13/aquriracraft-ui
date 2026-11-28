/**
 * AquiraCraft product catalog.
 *
 * To add a new product: append an object to this array. The home page,
 * the collection page and the product detail route all read from here.
 * Remove an object to retire a product. Nothing else needs to change.
 *
 * experienceUrl: paste the live link to the experience when it is ready.
 * Leave it empty and the site shows a quiet "link arriving" state instead
 * of a broken button.
 */

export const products = [
  {
    slug: "birthday-experience",
    index: "01",
    name: "Birthday Experience",
    tagline: "A birthday that keeps unfolding, long after the candles.",
    summary:
      "A personalised, interactive birthday experience built around one person. Their name, their story, the things only you would remember — layered into moments they discover one by one.",
    description:
      "Most birthday messages arrive all at once and are gone by the next scroll. This one is made to be lingered in. You shape it around a single person: the words you would never say out loud, the small details of a shared history, the private jokes that only land between the two of you. Then you send one link. They open it, and the experience unfolds at its own pace — quiet, cinematic, entirely theirs.",
    accent: "amethyst",
    image:
      "https://media.base44.com/images/public/6b09dd40bc9dd2c318e93fbc/ca518a57551c55af26ae300d2b64471d_generated_eba668ab.png",
    features: [
      "Built around one person, not a template",
      "Reveals that unfold one moment at a time",
      "Shared with a single private link",
      "Opens in any browser, nothing to install",
    ],
    moments: [
      {
        title: "You personalise it",
        text: "Names, notes and the details that make the day theirs. Five quiet minutes of typing, a lifetime of reference.",
      },
      {
        title: "We compose it",
        text: "Your words are arranged into a sequence of reveals, paced so the meaning lands instead of scrolling past.",
      },
      {
        title: "They open it",
        text: "One link, sent however you like. No account, no app, no instructions. It simply begins.",
      },
    ],
    experienceUrl: "",
  },
  {
    slug: "valentine-week",
    index: "02",
    name: "Aquira Valentine Week",
    tagline: "Seven days of small ceremonies for someone you love.",
    summary:
      "A collection of personalised experiences inspired by Valentine's Week — a full week of quiet gestures instead of one expensive evening.",
    description:
      "Valentine's Day asks for one grand performance. This asks for seven small ones. Aquira Valentine Week is a collection of personalised experiences, each shaped around a different way of saying the same thing: I noticed, I remember, I am still choosing you. You create the whole week in one sitting, then send a single link that carries all of it.",
    accent: "rose",
    image:
      "https://media.base44.com/images/public/6b09dd40bc9dd2c318e93fbc/810eac835259d68910aaa77779b3fd17_generated_dee6fe3f.png",
    features: [
      "A full week of experiences in one collection",
      "Every moment personalisable to your person",
      "One link for the whole week",
      "Made for close, unhurried moments",
    ],
    moments: [
      {
        title: "Choose the week",
        text: "Seven experiences, each with its own tone. Keep them all, or lean into the ones that sound most like you two.",
      },
      {
        title: "Fill in the truth",
        text: "Your memories, your words, the specifics. The generic version is what everyone else sends.",
      },
      {
        title: "Send one link",
        text: "They move through the week at their own pace, and keep it afterwards.",
      },
    ],
    experienceUrl: "",
  },
];

export const getProduct = (slug) => products.find((product) => product.slug === slug);

export const accentClasses = {
  amethyst: {
    text: "text-[hsl(263_69%_42%)]",
    bg: "bg-[hsl(263_69%_42%)]",
    soft: "bg-[hsl(263_69%_96%)]",
    ring: "ring-[hsl(263_69%_42%)]/20",
    glow: "from-[hsl(263_69%_42%)]/25",
  },
  rose: {
    text: "text-[hsl(333_71%_44%)]",
    bg: "bg-[hsl(333_71%_44%)]",
    soft: "bg-[hsl(333_71%_96%)]",
    ring: "ring-[hsl(333_71%_44%)]/20",
    glow: "from-[hsl(333_71%_44%)]/25",
  },
};
