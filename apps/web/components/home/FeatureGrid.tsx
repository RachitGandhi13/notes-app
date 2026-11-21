"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { m, type Variants } from "framer-motion";
import { Check, Play } from "lucide-react";
import { AscendButton, HeroGrid } from "@repo/ui";

const BROWSE_HREF = "/#browse";
const NOTES_HREF = "/notes";

// Hover-triggered keyframes for the three illustrations the brief calls out
// (progress ring / video bar / deploy pill). Kept as a literal <style> tag,
// scoped to this file per the task's stated scope, since a *new* @keyframes
// name can't be expressed through a Tailwind utility alone — only an
// existing one can be referenced via animate-[name_duration_ease]. Each
// keyframe's "to" value matches the element's own resting style exactly, so
// the illustration always lands on, and reverts to, the same static look
// prefers-reduced-motion users see from the start.
const HOVER_MOTION_STYLES = `
  @keyframes cv-ring-draw { from { stroke-dashoffset: 100; } to { stroke-dashoffset: 27; } }
  @keyframes cv-bar-slide { from { width: 45%; } to { width: 62%; } }
  @keyframes cv-pill-fade { from { opacity: 0; transform: translateY(2px); } to { opacity: 1; transform: translateY(0); } }
`;

// Only fires for a pointer that can truly hover (desktop mouse/trackpad) and
// only when the visitor hasn't asked for reduced motion.
const HOVER_MOTION_VARIANT =
  "[@media(hover:hover)_and_(pointer:fine)_and_(prefers-reduced-motion:no-preference)]:group-hover:";

function DeployIllustration() {
  return (
    <div className="w-[190px] rounded-lg bg-[#0B1220] p-3 font-mono text-[10.5px] leading-relaxed">
      <p className="text-white/85">$ terraform apply</p>
      <p className="mt-0.5 text-white/40">Creating aws_instance.app…</p>
      <div
        className={`mt-2.5 inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2 py-1 text-[10px] font-medium text-emerald-400 ring-1 ring-inset ring-emerald-400/25 ${HOVER_MOTION_VARIANT}animate-[cv-pill-fade_300ms_ease]`}
      >
        <Check className="h-2.5 w-2.5 shrink-0" />
        Deployed: 3 resources
      </div>
    </div>
  );
}

function VideoIllustration() {
  return (
    <div className="aspect-video w-[220px] overflow-hidden rounded-lg bg-gradient-to-br from-[#0052CC] to-[#0066FF]">
      <div className="relative flex h-full items-center justify-center">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0052CC]">
          <Play className="ml-0.5 h-4 w-4 fill-current" />
        </span>
        <div className="absolute inset-x-3 bottom-2.5 h-1 overflow-hidden rounded-full bg-white/25">
          <div
            style={{ width: "62%" }}
            className={`h-full rounded-full bg-white ${HOVER_MOTION_VARIANT}animate-[cv-bar-slide_300ms_ease]`}
          />
        </div>
      </div>
    </div>
  );
}

function NotesIllustration() {
  return (
    <div className="relative w-[150px] rounded-lg bg-white p-3 shadow-sm dark:bg-[#1A1D24]">
      <p className="text-[11px] font-semibold text-zinc-800 dark:text-white/80">IAM basics</p>
      <div className="mt-2 space-y-1.5">
        <div className="h-1.5 w-full rounded bg-zinc-200 dark:bg-white/10" />
        <div className="h-1.5 w-5/6 rounded bg-zinc-200 dark:bg-white/10" />
        <div className="h-1.5 w-full rounded bg-zinc-200 dark:bg-white/10" />
        <div className="h-1.5 w-2/3 rounded bg-zinc-200 dark:bg-white/10" />
      </div>
      <span className="absolute -right-2 top-4 rounded bg-[#0066FF] px-1.5 py-0.5 text-[9px] font-bold text-white">
        PDF
      </span>
    </div>
  );
}

function QuizIllustration() {
  return (
    <div className="w-[180px] rounded-lg bg-white p-3 shadow-sm dark:bg-[#1A1D24]">
      <p className="text-[11px] font-medium text-zinc-700 dark:text-white/70">
        Which service stores files?
      </p>
      <div className="mt-2 space-y-1.5">
        <div className="rounded-md border border-zinc-200 px-2 py-1 text-[11px] text-zinc-500 dark:border-white/10 dark:text-white/40">
          EBS
        </div>
        <div className="flex items-center justify-between rounded-md bg-emerald-50 px-2 py-1 text-[11px] font-medium text-emerald-700 ring-1 ring-inset ring-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-400">
          S3
          <Check className="h-3 w-3 shrink-0" />
        </div>
      </div>
    </div>
  );
}

function ProgressIllustration() {
  return (
    <div className="flex items-center gap-4">
      <div className="relative h-16 w-16 shrink-0">
        <svg viewBox="0 0 100 100" className="h-16 w-16 -rotate-90">
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            strokeWidth="8"
            className="stroke-zinc-200 dark:stroke-white/10"
          />
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            strokeWidth="8"
            strokeLinecap="round"
            pathLength={100}
            style={{ strokeDasharray: 100, strokeDashoffset: 27 }}
            className={`stroke-[#0052CC] dark:stroke-[#0066FF] ${HOVER_MOTION_VARIANT}animate-[cv-ring-draw_300ms_ease]`}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-[13px] font-bold text-zinc-800 dark:text-white">
          73%
        </span>
      </div>
      <div className="text-[12px] leading-tight text-zinc-600 dark:text-white/60">
        <p className="font-medium text-zinc-800 dark:text-white/80">Course progress</p>
        <p>8 of 11 lessons</p>
      </div>
    </div>
  );
}

function ChatIllustration() {
  return (
    <div className="flex w-full max-w-[200px] flex-col gap-2">
      <div className="self-start rounded-xl rounded-bl-sm bg-zinc-100 px-2.5 py-1.5 text-[11px] text-zinc-700 dark:bg-white/[0.08] dark:text-white/70">
        Why is my subnet unreachable?
      </div>
      <div className="self-end rounded-xl rounded-br-sm bg-[#0066FF] px-2.5 py-1.5 text-[11px] text-white">
        Add a route to the NAT gateway.
      </div>
    </div>
  );
}

// Six of the site's eight real features, picked for how well each one reads as
// a small mockup — "Section reviews" and "Real support" stayed off this grid
// since they'd mostly repeat the quiz/chat cards visually.
const FEATURES: { title: string; text: string; Illustration: () => JSX.Element }[] = [
  {
    title: "Project-based learning",
    text: "Build real infrastructure and pipelines, guided step by step, not just slides.",
    Illustration: DeployIllustration,
  },
  {
    title: "Learn at your own pace",
    text: "Pause, replay and revisit video lessons anytime, with lifetime access to every course you join.",
    Illustration: VideoIllustration,
  },
  {
    title: "Notes & slides",
    text: "Structured notes with a slide deck for each section, right alongside the videos.",
    Illustration: NotesIllustration,
  },
  {
    title: "Learn from your mistakes",
    text: "Test yourself with multiple-choice questions, see the answers, and try again.",
    Illustration: QuizIllustration,
  },
  {
    title: "Progress tracking",
    text: "Mark lessons complete, bookmark favourites and pick up right where you left off.",
    Illustration: ProgressIllustration,
  },
  {
    title: "Ask & discuss",
    text: "Comment and ask questions on every video, and learn from other students.",
    Illustration: ChatIllustration,
  },
];

function IllustrationPanel({ children }: { children: React.ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="flex h-[210px] items-center justify-center overflow-hidden rounded-2xl border border-[#DCE6F7] bg-gradient-to-b from-[#EEF4FF] to-[#F6F9FF] dark:border-[rgba(77,148,255,0.18)] dark:from-[#14213D] dark:to-[#101827]"
    >
      {children}
    </div>
  );
}

function FeatureCard({
  title,
  text,
  Illustration,
}: {
  title: string;
  text: string;
  Illustration: () => JSX.Element;
}) {
  return (
    <div className="group flex h-full flex-col rounded-3xl border border-[#E4E4E7] bg-white pb-[26px] pl-[14px] pr-[14px] pt-[14px] transition-[transform,border-color] duration-200 ease-out motion-reduce:transition-none motion-reduce:hover:translate-y-0 dark:border-white/[0.08] dark:bg-[#111114] [@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:border-[#D4D4D8] dark:[@media(hover:hover)_and_(pointer:fine)]:hover:border-white/[0.16]">
      <IllustrationPanel>
        <Illustration />
      </IllustrationPanel>
      <h3 className="font-display mt-5 text-[22px] font-semibold leading-[28px]">{title}</h3>
      <p className="mt-2 text-base leading-[26px] text-[#52525B] dark:text-[#A1A1AA]">{text}</p>
    </div>
  );
}

function SwipeDots({ active, count }: { active: number; count: number }) {
  return (
    <div aria-hidden="true" className="mt-4 flex justify-center gap-1.5">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={`h-1.5 rounded-full transition-all duration-300 ${
            i === active ? "w-4 bg-[#0066FF]" : "w-1.5 bg-zinc-300 dark:bg-white/15"
          }`}
        />
      ))}
    </div>
  );
}

// <640px only: the grid becomes a horizontal scroll-snap row. A tiny
// IntersectionObserver (no new package) tracks which card is most visible
// inside the scroller to light up the matching dot — the dots themselves are
// decorative (aria-hidden); the cards stay in normal DOM/reading order.
function MobileSwipeRow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      (entries) => {
        let best: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting && (!best || entry.intersectionRatio > best.intersectionRatio)) {
            best = entry;
          }
        }
        if (best) {
          const idx = cardRefs.current.findIndex((el) => el === best!.target);
          if (idx !== -1) setActive(idx);
        }
      },
      { root: container, threshold: [0.5, 0.6, 0.7, 0.8, 0.9, 1] }
    );
    cardRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="sm:hidden">
      <div
        ref={containerRef}
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {FEATURES.map((feature, i) => (
          <div
            key={feature.title}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="w-[85vw] shrink-0 snap-center"
          >
            <FeatureCard {...feature} />
          </div>
        ))}
      </div>
      <SwipeDots active={active} count={FEATURES.length} />
    </div>
  );
}

const gridVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export function FeatureGrid() {
  return (
    <section className="sm:py-21 relative isolate overflow-hidden py-16">
      <style>{HOVER_MOTION_STYLES}</style>
      <div className="pointer-events-none absolute left-1/2 top-0 hidden h-[500px] w-[900px] -translate-x-1/2 dark:block">
        <HeroGrid />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(45% 50% at 50% 0%, rgb(0 102 255 / 0.18), transparent 70%)",
          }}
        />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-[760px] text-center">
          <p className="text-eyebrow uppercase text-[#0052CC] dark:text-[#4D94FF]">
            Why CloudVidya Academy
          </p>
          <h2
            className="font-display mt-3"
            style={{ fontSize: "clamp(36px, 4vw, 52px)", letterSpacing: "-0.035em" }}
          >
            Everything you need to go from learning to{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "var(--cv-gradient-headline)" }}
            >
              doing
            </span>
          </h2>
          <p className="mt-3 text-[18px] leading-[28px] text-[#52525B] dark:text-[#A1A1AA]">
            Video courses, notes and quizzes. All in one place, built around hands-on AWS and DevOps
            training.
          </p>
        </div>

        <m.div
          className="mt-12 hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={gridVariants}
        >
          {FEATURES.map((feature) => (
            <m.div key={feature.title} variants={cardVariants}>
              <FeatureCard {...feature} />
            </m.div>
          ))}
        </m.div>

        <div className="mt-12">
          <MobileSwipeRow />
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <AscendButton asChild size="lg">
            <Link href={BROWSE_HREF}>Browse courses →</Link>
          </AscendButton>
          <AscendButton asChild variant="secondary" size="lg">
            <Link href={NOTES_HREF}>Explore notes</Link>
          </AscendButton>
        </div>
      </div>
    </section>
  );
}
