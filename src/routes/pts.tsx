import { createFileRoute } from "@tanstack/react-router";
import { TrendingUp, Target, ShieldCheck } from "lucide-react";
import { CourseDetailPage } from "@/components/CourseDetailPage";
import { courses } from "@/data/seg";

const ptsCourse = courses.find((c) => c.id === "pts")!;

const title = "Pro Trading Secret (PTS) | SEG Academy Varanasi";
const description =
  "Pro Trading Secret (PTS) at SEG Academy: Master Swing Trading Secret, Trend Following Setup, MARS Multibagger Setup, and Intraday Secret with Mr. M. S. Mehdadi.";

export const Route = createFileRoute("/pts")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/pts" },
    ],
    links: [{ rel: "canonical", href: "/pts" }],
  }),
  component: PtsPage,
});

function PtsPage() {
  return (
    <CourseDetailPage
      config={{
        course: ptsCourse,
        badgeText: "BOOTCAMP TRAINING",
        headline: "Pro Trading Secret",
        subHeadline: "Advanced Trading & Technical Analysis",
        quoteLine: "From Basics to Advanced Trading Like a Professional.",
        introLead:
          "Master high-probability setups across swing, trend-following, multibagger screening, and intraday trading.",
        introBody:
          "Pro Trading Secret (PTS) is an action-oriented technical analysis bootcamp led by Senior Market Mentor Mr. M. S. Mehdadi. Designed for both aspiring traders and working professionals, it starts from core chart mechanics and progresses into proprietary setups including Swing Trading Secret, Trend Following Setup, MARS Multibagger Setup, and Intraday Secret.",
        highlightsTitle: "Setups & Strategies Covered",
        highlightsSubtitle:
          "Rule-based setups for swing, positional, and intraday execution",
        highlights: [
          {
            icon: TrendingUp,
            title: "Swing & Trend Following",
            description:
              "Capture multi-day momentum swings and ride high-conviction market trends.",
          },
          {
            icon: Target,
            title: "MARS Multibagger Setup",
            description:
              "Systematic stock screening framework to spot high-growth positional opportunities.",
          },
          {
            icon: ShieldCheck,
            iconColorClass: "text-gold-strong",
            title: "Intraday Secret & Risk",
            description:
              "Strict stop-loss placement, risk-to-reward planning, and disciplined execution.",
          },
        ],
        pillarsTitle: "Core Learning Pillars",
        pillars: [
          {
            title: "Starts from Basics to Pro",
            description:
              "Structured progression from foundational price action to advanced multi-setup execution.",
          },
          {
            title: "Four Proprietary Trading Setups",
            description:
              "Learn Swing Trading Secret, Trend Following Setup, MARS Multibagger Setup, and Intraday Secret.",
          },
          {
            title: "Offline Classes & Flexible Learning",
            description:
              "Includes offline classroom mentorship, flexible hours for working professionals, and free demo classes.",
          },
        ],
      }}
    />
  );
}
