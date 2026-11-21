import type { Metadata } from "next";
import { getActiveTestimonials, getTestimonialsCdnHost } from "@/lib/testimonials";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { TestimonialGrid } from "@/components/testimonials/TestimonialGrid";

export const metadata: Metadata = {
  title: "Student Testimonials",
  description:
    "Real stories from CloudVidya Academy students and interns, in their own words and on video.",
  alternates: { canonical: "/testimonials" },
};

// Rendered per request — testimonials are admin/DB-driven, same reasoning as
// every other data page in this app.
export const dynamic = "force-dynamic";

export default async function TestimonialsPage() {
  const testimonials = await getActiveTestimonials();
  const cdnHost = getTestimonialsCdnHost();

  return (
    <main className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Testimonials" }]} />

      <div className="text-center">
        <SectionEyebrow>Student Voices</SectionEyebrow>
        <h1 className="font-display mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
          Real journeys. Real transformations.
        </h1>
      </div>

      <TestimonialGrid testimonials={testimonials} cdnHost={cdnHost} />
    </main>
  );
}
