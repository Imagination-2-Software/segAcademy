import { createFileRoute } from "@tanstack/react-router";
import { Calendar, TrendingUp, Clock } from "lucide-react";
import { CourseDetailPage } from "@/components/CourseDetailPage";
import { courses } from "@/data/seg";

const satyaCourse = courses.find((c) => c.id === "trade-with-satya")!;

const title = "Trade with Satya - Options & Expiry Day Trading | SEG Academy";
const description =
  "Trade with Satya at SEG Academy: Learn the art of successful Options Trading on Expiry Days with 1 week intensive classes + 3 weeks live practice with Satyajeet Biswas.";

export const Route = createFileRoute("/trade-with-satya")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/trade-with-satya" },
    ],
    links: [{ rel: "canonical", href: "/trade-with-satya" }],
  }),
  component: TradeWithSatyaPage,
});

function TradeWithSatyaPage() {
  return (
    <CourseDetailPage
      config={{
        course: satyaCourse,
        badgeText: "ADVANCED OPTIONS",
        headline: "Trade with Satya",
        subHeadline: "Options Trading & Expiry Day Strategies",
        quoteLine:
          "Learn the art of Successful Options Trading on Expiry Days for one full month.",
        introLead:
          "A dedicated 1-month live options mentorship combining intensive theory with three full weeks of real-time trading.",
        introBody:
          "Trade with Satya is a specialized derivatives program led by Options Strategist Satyajeet Biswas. Unlike purely theoretical courses, this program pairs one week of structured options & Greeks classes with three consecutive weeks of live market practice alongside your trainer — scheduled in convenient evening hours for working professionals.",
        highlightsTitle: "1-Month Program Structure",
        highlightsSubtitle:
          "1 week intensive concepts + 3 weeks guided live market execution",
        highlights: [
          {
            icon: Calendar,
            title: "One Week Class",
            description:
              "Focused classroom foundation on option buying vs selling, Greeks, and expiry dynamics.",
          },
          {
            icon: TrendingUp,
            title: "Three Weeks Live Practice",
            description:
              "Real-time trade planning, expiry-day setups, and live execution with your trainer.",
          },
          {
            icon: Clock,
            iconColorClass: "text-gold-strong",
            title: "Evening Live Class",
            description:
              "Flexible evening online schedule tailored specifically for working professionals.",
          },
        ],
        pillarsTitle: "Core Learning Pillars",
        pillars: [
          {
            title: "Option Greeks & Volatility",
            description:
              "Master Delta, Theta, Gamma, Vega, and implied volatility shifts around weekly expiries.",
          },
          {
            title: "Expiry Day Spread Tactics",
            description:
              "Execute directional and non-directional options strategies with defined risk parameters.",
          },
          {
            title: "Real-Time Position Adjustments",
            description:
              "Learn live hedging and trade adjustment protocols during three weeks of guided practice.",
          },
        ],
      }}
    />
  );
}
