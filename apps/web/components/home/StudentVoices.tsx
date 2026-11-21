import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import {
  TestimonialCard,
  type TestimonialListItem,
} from "@/components/testimonials/TestimonialCard";

// Hidden entirely when there's nothing published — no empty section, no
// placeholder copy on the homepage.
export function StudentVoices({
  testimonials,
  cdnHost,
}: {
  testimonials: TestimonialListItem[];
  cdnHost?: string;
}) {
  if (testimonials.length === 0) return null;

  return (
    <section className="container py-10 sm:py-16">
      <div className="text-center">
        <SectionEyebrow>Student Voices</SectionEyebrow>
        <h2 className="font-display mt-2 text-3xl tracking-tight sm:text-4xl">
          What our students say
        </h2>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <TestimonialCard key={t.id} testimonial={t} cdnHost={cdnHost} />
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/testimonials"
          className="text-primary inline-flex items-center gap-1.5 text-sm font-semibold transition-all hover:gap-2.5"
        >
          View all testimonials
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
