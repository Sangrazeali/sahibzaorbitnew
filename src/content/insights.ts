import type { Post } from "@/types";

/** Starter posts — seed content. Replace or extend with real articles. */
export const posts: Post[] = [
  {
    slug: "design-and-engineering-under-one-roof",
    title: "Why design and engineering shouldn't live in separate buildings",
    category: "Studio",
    date: "2026-05-12",
    readTime: 6,
    excerpt:
      "Most software fails at the seam between design and engineering. Here's how working in one room — on the same goals — changes what you can ship.",
    author: "SoftBuilders",
    content: [
      "The most expensive gap in software isn't a missing feature. It's the handoff — the moment a beautiful design meets the reality of code and someone says “that can't be built.” By then, decisions have hardened, timelines are set, and the compromise is always worse than it needed to be.",
      "We started SoftBuilders on a simple conviction: design and engineering shouldn't live in separate buildings. When the people who imagine a product and the people who build it work shoulder to shoulder, the result is faster, sharper, and far better.",
      "In practice that means designers sit in the same sprints as engineers. A flow isn't “done” until an engineer has sanity-checked that it's buildable, and a component isn't “shipped” until it matches the design pixel-for-pixel in production. The feedback loop is hours, not weeks.",
      "It sounds obvious. It's rare. And it's the single biggest reason our work ships looking like the mockups — because what we draw is what we build, and what we build performs.",
    ],
  },
  {
    slug: "performance-is-a-feature",
    title: "Performance is a feature, not a finishing pass",
    category: "Engineering",
    date: "2026-04-03",
    readTime: 7,
    excerpt:
      "Speed isn't something you sprinkle on at the end. It's an architecture decision you make on the first commit — and it pays back in rankings, conversion, and trust.",
    author: "SoftBuilders",
    content: [
      "Teams love to treat performance as a finishing pass: build the thing, then “optimise” it before launch. By then the slow parts are load-bearing, and every fix is a renovation.",
      "We engineer performance in from the first commit. That means measuring real metrics — LCP, CLS, time to interactive — as constraints, not aspirations. It means shipping the right amount of JavaScript, not all of it, and treating images and fonts as first-class performance concerns.",
      "The payoff is concrete. Faster sites rank better, convert better, and earn trust in the first three seconds. A site that loads instantly feels more credible than one that doesn't, before a visitor reads a word.",
      "None of this is exotic. It's discipline: a performance budget everyone respects, and the willingness to say no to the thing that would blow it.",
    ],
  },
  {
    slug: "shipping-an-mvp-without-regret",
    title: "How to ship an MVP without the rewrite that follows",
    category: "Product",
    date: "2026-02-18",
    readTime: 5,
    excerpt:
      "Speed matters most at the start — but “move fast” shouldn't mean “rebuild later.” Here's how to stay lean and still build on solid foundations.",
    author: "SoftBuilders",
    content: [
      "Founders are told to move fast and cut corners. The trouble is that the corners you cut at the start are the ones that come back to bite you — usually right when traction arrives and you can least afford a rewrite.",
      "The trick isn't doing more. It's scoping ruthlessly to the one assumption worth testing, then building that one thing on foundations that won't need replacing. Lean and solid aren't opposites.",
      "Concretely: a clean data model, sensible architecture, and analytics from day one cost almost nothing extra up front and save a fortune later. Everything else — the nice-to-haves, the edge cases, the “what if we also” — can wait.",
      "A good partner tells you what to build now and what to wait on. That clarity is worth more than raw speed, because it lets you go fast without going backwards.",
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
