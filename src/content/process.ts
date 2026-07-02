import type { ProcessStep } from "@/types";

/** Home shows short[]; the process page expands detail/youGet/duration. */
export const processSteps: ProcessStep[] = [
  {
    n: "01",
    title: "Discover & define",
    short:
      "We dig into your goals, users, and constraints, and agree on what success looks like.",
    detail:
      "Workshops, goal-setting, user and technical research. We pressure-test the idea, surface risks early, and turn ambition into a scope everyone agrees on.",
    youGet: "A shared definition of success, scope, and a plan.",
    duration: "1–2 weeks",
  },
  {
    n: "02",
    title: "Design",
    short:
      "We turn the strategy into flows, wireframes, and a polished, tested interface.",
    detail:
      "Flows, wireframes, UI, prototype, and a design system. Because designers sit beside engineers, what we draw is realistic and ready to build.",
    youGet: "A tested, buildable design you can see and click.",
    duration: "2–4 weeks",
  },
  {
    n: "03",
    title: "Build",
    short:
      "Designers and engineers ship in tight loops, with working software every sprint.",
    detail:
      "Sprint-based engineering with working software every cycle and weekly demos. Clean architecture and real testing from the first commit, not bolted on later.",
    youGet: "Visible progress and no end-of-project surprises.",
    duration: "Ongoing, in sprints",
  },
  {
    n: "04",
    title: "Test & launch",
    short: "We test, optimise, and deploy to production with monitoring in place.",
    detail:
      "QA, performance, security, deployment, and monitoring. We launch deliberately, with the dashboards and alerts that let us catch issues before users do.",
    youGet: "A confident, monitored production launch.",
    duration: "1–2 weeks",
  },
  {
    n: "05",
    title: "Scale & support",
    short:
      "We measure, iterate, and grow the product alongside your business.",
    detail:
      "Analytics, iteration, growth work, and SLA-backed support. We measure what matters and keep improving the product long after launch.",
    youGet: "A partner for the long run.",
    duration: "Ongoing",
  },
];
