import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, TrendingUp, Layers } from "lucide-react";
import { CourseDetailPage } from "@/components/CourseDetailPage";
import { courses } from "@/data/seg";

const bpfmCourse = courses.find((c) => c.id === "bpfm")!;

const title = "Basic Program in Financial Market (BPFM) | SEG Academy Varanasi";
const description =
  "Basic Program in Financial Market (BPFM) at SEG Academy: A comprehensive 30-hour foundation course covering stock exchange basics, SEBI regulations, mutual funds & demat operations.";

export const Route = createFileRoute("/bpfm")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/bpfm" },
    ],
    links: [{ rel: "canonical", href: "/bpfm" }],
  }),
  component: BpfmPage,
});

function BpfmPage() {
  return (
    <CourseDetailPage
      config={{
        course: bpfmCourse,
        badgeText: "FOUNDATION COURSE",
        headline: "Basic Program in Financial Market",
        subHeadline: "30 Hours Course | Foundation in Financial Markets",
        quoteLine:
          "A comprehensive 30Hrs program designed to provide a strong foundation in financial markets, from basics to advanced concepts.",
        introLead:
          "Build rock-solid financial literacy and understand how Indian stock markets truly operate.",
        introBody:
          "The Basic Program in Financial Market (BPFM) is a structured 30-hour classroom program tailored for beginners, college students, and first-time investors. From understanding NSE, BSE, and SEBI regulations to reading corporate balance sheets, evaluating Mutual Funds & ETFs, and executing safe demat orders, every concept is taught step by step.",
        highlightsTitle: "What You Will Master",
        highlightsSubtitle:
          "Structured 30-hour classroom curriculum for beginners & aspiring investors",
        highlights: [
          {
            icon: BookOpen,
            title: "Learn Market Basics",
            description:
              "Stock exchanges (NSE & BSE), SEBI market structure, IPOs, and primary vs secondary markets.",
          },
          {
            icon: TrendingUp,
            title: "Build Trading Skills",
            description:
              "Fundamental analysis, corporate balance sheet reading, and index investing principles.",
          },
          {
            icon: Layers,
            iconColorClass: "text-gold-strong",
            title: "Step-by-Step Learning",
            description:
              "Mutual Funds, ETFs, order types, and safe Demat account operations.",
          },
        ],
        pillarsTitle: "Core Learning Pillars",
        pillars: [
          {
            title: "Stock Exchange & Regulatory Clarity",
            description:
              "Complete clarity on NSE, BSE, SEBI guidelines, clearing corporations, and market participants.",
          },
          {
            title: "Fundamental & Wealth Basics",
            description:
              "Learn to evaluate companies using financial statements alongside Mutual Funds and ETFs.",
          },
          {
            title: "Safe Order Execution",
            description:
              "Hands-on guidance on Demat accounts, limit/market orders, and avoiding beginner traps.",
          },
        ],
        facultyFallback: {
          name: "Sandeep Chatterjee & Faculty",
          badge: "Director & Certified Mentors",
          role: "SEG Academy Academic & Terminal Faculty",
          image: "/team/sandeep-chatterjee.jpeg",
          stats: [
            "30 Hours Classroom Training",
            "Live Terminal Lab Access (Sigra, Varanasi)",
          ],
        },
      }}
    />
  );
}
