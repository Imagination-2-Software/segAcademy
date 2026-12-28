import { createFileRoute } from "@tanstack/react-router";
import { TrendingUp, Layers, MonitorSmartphone } from "lucide-react";
import { CourseDetailPage } from "@/components/CourseDetailPage";
import { courses } from "@/data/seg";

const apfmCourse = courses.find((c) => c.id === "apfm")!;

const title = "APFM - Advance Program in Financial Market | SEG Academy Varanasi";
const description =
  "Advance Program in Financial Market (APFM) at SEG Academy: Comprehensive equity, F&O derivatives, technical analysis & live market terminal training with Ashish Sir (IIT Kanpur Alumni).";

export const Route = createFileRoute("/apfm")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/apfm" },
    ],
    links: [{ rel: "canonical", href: "/apfm" }],
  }),
  component: ApfmPage,
});

function ApfmPage() {
  return (
    <CourseDetailPage
      config={{
        course: apfmCourse,
        badgeText: "NEW BATCH STARTED",
        headline: "APFM — Advance Program in Financial Market",
        subHeadline: "Comprehensive Market Training | Beginner to Pro",
        quoteLine:
          "Master equity, derivatives, technical analysis, and live terminal execution.",
        introLead:
          "Our flagship career-oriented certification designed for serious traders and long-term investors.",
        introBody:
          "The Advance Program in Financial Market (APFM) bridges foundational financial literacy with institutional-grade technical analysis, Futures & Options (F&O) derivatives, and live market terminal handling on NSE and BSE. Students transition from chart basics to disciplined risk management and real-time trade execution.",
        highlightsTitle: "Program Coverage",
        highlightsSubtitle:
          "End-to-end training across cash equity, derivatives & live market labs",
        highlights: [
          {
            icon: TrendingUp,
            title: "Comprehensive Market Training",
            description:
              "Market structure, trendlines, candlestick patterns, and volume breakout confirmations.",
          },
          {
            icon: Layers,
            title: "Practical & Live Learning",
            description:
              "Futures & Options (F&O) fundamentals, hedging strategies, and real-time chart reading.",
          },
          {
            icon: MonitorSmartphone,
            iconColorClass: "text-gold-strong",
            title: "Serious Traders & Investors",
            description:
              "Position sizing, capital preservation, and live NSE/BSE terminal operations.",
          },
        ],
        pillarsTitle: "Core Learning Pillars",
        pillars: [
          {
            title: "Market Structure & Price Action",
            description:
              "Decode trendlines, multi-timeframe support/resistance, and institutional volume breakouts.",
          },
          {
            title: "Derivatives & Risk Hedging",
            description:
              "Understand Futures & Options mechanics, payoff profiles, and structured capital protection.",
          },
          {
            title: "Live Terminal Execution",
            description:
              "Hands-on classroom practice with live market terminals in both online and offline modes.",
          },
        ],
      }}
    />
  );
}
