import { PageTransition } from "@/components/motion/PageTransition";

/** Remounts per route so the enter transition replays on every navigation. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
