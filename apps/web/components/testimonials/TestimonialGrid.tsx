"use client";

import { useMemo, useState } from "react";
import { TestimonialCard, type TestimonialListItem } from "./TestimonialCard";

type Filter = "all" | "video" | "text";

const CHIPS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "video", label: "Videos" },
  { value: "text", label: "Text" },
];

export function TestimonialGrid({
  testimonials,
  cdnHost,
}: {
  testimonials: TestimonialListItem[];
  cdnHost?: string;
}) {
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    if (filter === "all") return testimonials;
    const type = filter === "video" ? "VIDEO" : "TEXT";
    return testimonials.filter((t) => t.type === type);
  }, [filter, testimonials]);

  if (testimonials.length === 0) {
    return (
      <p className="text-muted-foreground py-16 text-center text-sm">
        No testimonials published yet — check back soon.
      </p>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-center gap-2">
        {CHIPS.map((chip) => (
          <button
            key={chip.value}
            type="button"
            onClick={() => setFilter(chip.value)}
            aria-pressed={filter === chip.value}
            className={
              filter === chip.value
                ? "bg-primary text-primary-foreground rounded-full px-4 py-1.5 text-sm font-medium"
                : "bg-muted text-muted-foreground hover:bg-accent rounded-full px-4 py-1.5 text-sm font-medium transition-colors"
            }
          >
            {chip.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-muted-foreground py-16 text-center text-sm">
          No testimonials in this category yet.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} cdnHost={cdnHost} />
          ))}
        </div>
      )}
    </div>
  );
}
