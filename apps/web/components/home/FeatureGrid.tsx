"use client";

import { m, type Variants } from "framer-motion";
import { CheckCircle2, Circle, Play, XCircle } from "lucide-react";
import { HeroGrid, WindowCard } from "@repo/ui";

function CodeMockup() {
  return (
    <div className="flex h-full flex-col gap-2 bg-gradient-to-b from-white to-zinc-50/60 p-4 font-mono text-[11px] leading-relaxed dark:from-[#111318] dark:to-[#0B0D12]">
      <div className="flex items-center gap-1.5 text-zinc-400 dark:text-white/35">
        <span className="h-1.5 w-1.5 rounded-full bg-[#0066FF] shadow-[0_0_5px_rgb(0_102_255_/_0.5)] dark:bg-[#00F0FF] dark:shadow-[0_0_6px_rgb(0_240_255_/_0.7)]" />
        main.tf
      </div>
      <div className="space-y-1 text-zinc-500 dark:text-white/40">
        <p>
          <span className="text-violet-600 dark:text-violet-400">resource</span>{" "}
          <span className="text-emerald-600 dark:text-emerald-400">&quot;aws_instance&quot;</span>{" "}
          &quot;app&quot; {"{"}
        </p>
        <p className="pl-3">
          ami &nbsp;={" "}
          <span className="text-amber-600 dark:text-amber-400">&quot;ami-0abc&quot;</span>
        </p>
        <p className="pl-3">
          type = <span className="text-amber-600 dark:text-amber-400">&quot;t3.micro&quot;</span>
        </p>
        <p>{"}"}</p>
      </div>
      <div className="mt-auto flex items-center gap-1.5 rounded-md bg-emerald-50 px-2 py-1.5 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-400 dark:ring-1 dark:ring-inset dark:ring-emerald-400/20">
        <CheckCircle2 className="h-3 w-3 shrink-0" />
        Apply complete: 3 resources
      </div>
    </div>
  );
}

function VideoMockup() {
  return (
    <div className="relative flex h-full items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-950 ring-1 ring-inset ring-white/[0.06]">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-zinc-900 shadow-[0_0_0_1px_rgb(255_255_255_/_0.4),0_0_24px_rgb(0_240_255_/_0.35)]">
        <Play className="ml-0.5 h-5 w-5 fill-current" />
      </span>
      <div className="absolute inset-x-3 bottom-3 space-y-1.5">
        <div className="h-1 w-full overflow-hidden rounded-full bg-white/15">
          <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#0066FF] to-[#00F0FF]" />
        </div>
        <div className="flex items-center justify-between text-[10px] text-zinc-400">
          <span>Module 3 · VPC Networking</span>
          <span>12:04 / 18:30</span>
        </div>
      </div>
    </div>
  );
}

function NotesMockup() {
  return (
    <div className="grid h-full grid-cols-2 gap-3 bg-gradient-to-b from-white to-zinc-50/60 p-4 dark:from-[#111318] dark:to-[#0B0D12]">
      <div className="flex flex-col justify-center gap-1.5 rounded-lg border border-blue-100 bg-blue-50 p-2.5 shadow-[inset_0_1px_0_rgb(255_255_255_/_0.6)] dark:border-[#0066FF]/25 dark:bg-[#0066FF]/[0.08] dark:shadow-[inset_0_1px_0_rgb(255_255_255_/_0.04)]">
        <div className="h-2 w-3/4 rounded bg-blue-300 dark:bg-[#4D94FF]" />
        <div className="h-10 w-full rounded bg-blue-200/70 dark:bg-[#0066FF]/15" />
        <div className="h-1.5 w-1/2 rounded bg-blue-300/80 dark:bg-[#4D94FF]/70" />
      </div>
      <div className="flex flex-col justify-center gap-2">
        <div className="h-1.5 w-full rounded bg-zinc-200 dark:bg-white/10" />
        <div className="h-1.5 w-5/6 rounded bg-zinc-200 dark:bg-white/10" />
        <div className="h-1.5 w-full rounded bg-zinc-200 dark:bg-white/10" />
        <div className="h-1.5 w-2/3 rounded bg-zinc-200 dark:bg-white/10" />
      </div>
    </div>
  );
}

function QuizMockup() {
  return (
    <div className="flex h-full flex-col gap-2 bg-gradient-to-b from-white to-zinc-50/60 p-4 dark:from-[#111318] dark:to-[#0B0D12]">
      <div className="h-2 w-5/6 rounded bg-zinc-200 dark:bg-white/10" />
      <div className="mt-1 space-y-1.5">
        <div className="flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 dark:border-emerald-400/20 dark:bg-emerald-400/[0.08]">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <div className="h-1.5 w-2/3 rounded bg-emerald-300 dark:bg-emerald-400/60" />
        </div>
        <div className="flex items-center gap-2 rounded-md border border-zinc-200 px-2.5 py-1.5 dark:border-white/[0.08]">
          <Circle className="h-3.5 w-3.5 shrink-0 text-zinc-300 dark:text-white/20" />
          <div className="h-1.5 w-1/2 rounded bg-zinc-200 dark:bg-white/10" />
        </div>
        <div className="flex items-center gap-2 rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 dark:border-red-400/20 dark:bg-red-400/[0.08]">
          <XCircle className="h-3.5 w-3.5 shrink-0 text-red-400 dark:text-red-400" />
          <div className="h-1.5 w-3/5 rounded bg-red-200 dark:bg-red-400/40" />
        </div>
      </div>
      <span className="mt-auto text-[10px] font-medium text-zinc-400 dark:text-white/35">
        Score: 2/2 correct
      </span>
    </div>
  );
}

function ProgressMockup() {
  const lessons = ["EC2 & Networking", "S3 & Storage", "IAM & Security"];
  return (
    <div className="flex h-full flex-col justify-between bg-gradient-to-b from-white to-zinc-50/60 p-4 dark:from-[#111318] dark:to-[#0B0D12]">
      <div className="space-y-2">
        {lessons.map((lesson, i) => (
          <div key={lesson} className="flex items-center gap-2">
            {i < 2 ? (
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Circle className="h-3.5 w-3.5 shrink-0 text-zinc-300 dark:text-white/20" />
            )}
            <span className="text-[11px] text-zinc-600 dark:text-white/50">{lesson}</span>
          </div>
        ))}
      </div>
      <div className="space-y-1">
        <div className="flex items-center justify-between text-[10px] text-zinc-400 dark:text-white/35">
          <span>Course progress</span>
          <span className="font-semibold text-blue-600 dark:text-[#00F0FF]">73%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-white/10">
          <div className="h-full w-[73%] rounded-full bg-gradient-to-r from-[#0066FF] to-[#00B8E0] shadow-[0_0_5px_rgb(0_102_255_/_0.35)] dark:to-[#00F0FF] dark:shadow-[0_0_8px_rgb(0_240_255_/_0.5)]" />
        </div>
      </div>
    </div>
  );
}

function ChatMockup() {
  return (
    <div className="flex h-full flex-col justify-end gap-2 bg-gradient-to-b from-white to-zinc-50/60 p-4 dark:from-[#111318] dark:to-[#0B0D12]">
      <div className="flex items-start gap-2">
        <span className="h-6 w-6 shrink-0 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-400" />
        <div className="rounded-xl rounded-tl-sm bg-zinc-100 px-2.5 py-1.5 text-[11px] text-zinc-700 dark:bg-white/[0.06] dark:text-white/60">
          Why is the subnet unreachable?
        </div>
      </div>
      <div className="flex items-start justify-end gap-2">
        <div className="rounded-xl rounded-tr-sm bg-gradient-to-br from-[#0066FF] to-[#0052CC] px-2.5 py-1.5 text-[11px] text-white shadow-[0_4px_12px_rgb(0_102_255_/_0.25)] dark:to-[#00A8E0] dark:shadow-[0_0_16px_rgb(0_102_255_/_0.35)]">
          Check the route table&apos;s NAT Gateway
        </div>
        <span className="h-6 w-6 shrink-0 rounded-full bg-gradient-to-br from-[#0066FF] to-[#00F0FF]" />
      </div>
    </div>
  );
}

// Six of the site's eight real features, picked for how well each one reads as
// a small mockup — "Section reviews" and "Real support" stayed off this grid
// since they'd mostly repeat the quiz/chat cards visually.
const FEATURES: { title: string; text: string; Mockup: () => JSX.Element }[] = [
  {
    title: "Project-based learning",
    text: "Build real infrastructure and pipelines, guided step by step, not just slides.",
    Mockup: CodeMockup,
  },
  {
    title: "Learn at your own pace",
    text: "Pause, replay and revisit video lessons anytime, with lifetime access to every course you join.",
    Mockup: VideoMockup,
  },
  {
    title: "Notes & slides",
    text: "Structured notes with a slide deck for each section, right alongside the videos.",
    Mockup: NotesMockup,
  },
  {
    title: "Learn from your mistakes",
    text: "Test yourself with multiple-choice questions, see the answers, and try again.",
    Mockup: QuizMockup,
  },
  {
    title: "Progress tracking",
    text: "Mark lessons complete, bookmark favourites and pick up right where you left off.",
    Mockup: ProgressMockup,
  },
  {
    title: "Ask & discuss",
    text: "Comment and ask questions on every video, and learn from other students.",
    Mockup: ChatMockup,
  },
];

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
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={gridVariants}
        >
          {FEATURES.map(({ title, text, Mockup }) => (
            <m.div key={title} variants={cardVariants}>
              <WindowCard title={title} description={text}>
                <Mockup />
              </WindowCard>
            </m.div>
          ))}
        </m.div>
      </div>
    </section>
  );
}
