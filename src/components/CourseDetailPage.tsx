import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle2,
  UserCheck,
  Phone,
  MessageSquare,
  type LucideIcon,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { brand, type Course } from "@/data/seg";

export type CourseHighlight = {
  icon: LucideIcon;
  iconColorClass?: string;
  title: string;
  description: string;
};

export type CoursePillar = {
  title: string;
  description: string;
};

export type CoursePageConfig = {
  course: Course;
  badgeText: string;
  headline: string;
  subHeadline: string;
  quoteLine: string;
  introLead: string;
  introBody: string;
  highlightsTitle: string;
  highlightsSubtitle: string;
  highlights: CourseHighlight[];
  pillarsTitle: string;
  pillars: CoursePillar[];
  facultyFallback?: {
    name: string;
    badge: string;
    role: string;
    image: string;
    stats: string[];
  };
};

export function CourseDetailPage({ config }: { config: CoursePageConfig }) {
  const {
    course,
    badgeText,
    headline,
    subHeadline,
    quoteLine,
    introLead,
    introBody,
    highlightsTitle,
    highlightsSubtitle,
    highlights,
    pillarsTitle,
    pillars,
    facultyFallback,
  } = config;

  const trainerInfo = course.trainer
    ? {
        name: course.trainer.name,
        badge: course.trainer.credentials[0] || "Senior Mentor",
        role: course.trainer.role || "Lead Market Mentor & Quantitative Trainer",
        image: course.trainer.image,
        stats: [
          course.trainer.studentsTrained,
          course.trainer.experience,
        ].filter(Boolean) as string[],
      }
    : facultyFallback;

  const HighlightHeaderIcon = highlights[0]?.icon;

  const whatsappUrl = `${brand.whatsappHref}?text=${encodeURIComponent(
    `Hello, SEG Academy. I am interested in the ${course.name}. Please share batch details and fee structure.`
  )}`;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="pt-24 lg:pt-32">
        {/* Breadcrumb Header */}
        <div className="bg-[#0b0318] border-b border-purple-500/20 py-8 lg:py-12">
          <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
            <Link
              to="/"
              hash="courses"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-gold transition-colors"
            >
              <ArrowLeft className="h-4 w-4" /> Back to All Courses
            </Link>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-gold/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-gold-strong border border-gold/30">
                {badgeText}
              </span>
              <span className="text-xs text-white/60">
                SEG Academy Academic Offering
              </span>
            </div>

            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {headline}
            </h1>
            <p className="mt-2 text-lg font-medium text-gold sm:text-xl">
              {subHeadline}
            </p>
            <p className="mt-1 text-sm text-white/70 sm:text-base">
              &quot;{quoteLine}&quot;
            </p>
          </div>
        </div>

        {/* Course Details Content */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left Column: Official Program Poster */}
              <div className="lg:col-span-5">
                <div className="sticky top-28 overflow-hidden rounded-3xl border border-border bg-white p-3 shadow-lift">
                  <div className="overflow-hidden rounded-2xl bg-white">
                    <img
                      src={course.image}
                      alt={`${course.name} Official Poster - SEG Academy`}
                      className="w-full h-auto object-contain transition-transform duration-500 hover:scale-[1.01]"
                    />
                  </div>

                  <div className="mt-2 p-2 text-center">
                    <p className="text-xs font-medium text-muted-foreground">
                      Official SEG Academy Course Poster
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Detailed Program Specifications */}
              <div className="lg:col-span-7 space-y-10">
                {/* 1. Program Introduction */}
                <div>
                  <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                    Program Introduction
                  </h2>
                  <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
                    <p className="text-lg font-medium text-foreground">
                      {introLead}
                    </p>
                    <p>{introBody}</p>
                  </div>
                </div>

                {/* 2. Highlights / Markets Covered */}
                <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-card">
                  <div className="flex items-center gap-3">
                    {HighlightHeaderIcon && (
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand/10 text-brand">
                        <HighlightHeaderIcon className="h-5 w-5" />
                      </div>
                    )}
                    <div>
                      <h3 className="font-display text-xl font-bold text-ink">
                        {highlightsTitle}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {highlightsSubtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-3">
                    {highlights.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.title}
                          className="rounded-xl border border-border/80 bg-sand/60 p-4"
                        >
                          <div className="flex items-center gap-2">
                            <Icon
                              className={`h-4 w-4 ${
                                item.iconColorClass || "text-brand"
                              }`}
                            />
                            <h4 className="font-display text-sm font-bold text-ink">
                              {item.title}
                            </h4>
                          </div>
                          <p className="mt-1.5 text-xs text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Trainer Profile */}
                {trainerInfo && (
                  <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-card">
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold/15 text-gold-strong">
                        <UserCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-ink">
                          Trainer Information
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          Direct mentorship from an experienced market educator
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center">
                      <img
                        src={trainerInfo.image}
                        alt={`${trainerInfo.name} - ${trainerInfo.badge}`}
                        className="h-24 w-24 rounded-2xl object-cover border-2 border-brand/20 shadow-sm"
                      />
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h4 className="font-display text-2xl font-extrabold text-ink">
                            {trainerInfo.name}
                          </h4>
                          <span className="rounded-full bg-brand/12 px-3 py-0.5 text-xs font-bold text-brand">
                            {trainerInfo.badge}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {trainerInfo.role}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold text-ink">
                          {trainerInfo.stats.map((stat) => (
                            <div
                              key={stat}
                              className="rounded-lg bg-sand px-3 py-1.5"
                            >
                              ✓ {stat}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. Core Learning Pillars */}
                <div className="rounded-2xl border border-border bg-sand/40 p-6 sm:p-8">
                  <h3 className="font-display text-lg font-bold text-ink">
                    {pillarsTitle}
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                    {pillars.map((pillar) => (
                      <li
                        key={pillar.title}
                        className="flex items-start gap-2.5"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                        <span>
                          <strong>{pillar.title}:</strong> {pillar.description}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 5. Admission & Inquiry CTA */}
                <div className="rounded-2xl border border-purple-500/30 bg-[#120526] p-6 text-white sm:p-8 shadow-card">
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    Enquire About {course.name}
                  </h3>
                  <p className="mt-2 text-sm text-white/80">
                    Connect directly with the SEG Academy admissions desk for
                    curriculum details, upcoming batch schedules, and seat
                    availability.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <a
                      href={brand.phoneHref}
                      className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-ink transition-transform hover:scale-[1.02] shadow-sm"
                    >
                      <Phone className="h-4 w-4" /> Call: {brand.phone}
                    </a>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                    >
                      <MessageSquare className="h-4 w-4" /> Enquire via WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
