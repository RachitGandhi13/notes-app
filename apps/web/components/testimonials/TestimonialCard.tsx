import { Quote, Star } from "lucide-react";
import { TestimonialVideoPlayer } from "./TestimonialVideoPlayer";
import { ReadMoreQuote } from "./ReadMoreQuote";

export interface TestimonialListItem {
  id: string;
  type: "TEXT" | "VIDEO";
  studentName: string;
  role: string | null;
  quote: string | null;
  bunnyVideoId: string | null;
  bunnyLibraryId: string | null;
  photoUrl: string | null;
  rating: number | null;
}

function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");
}

function Avatar({ name, photoUrl }: { name: string; photoUrl: string | null }) {
  if (photoUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- admin-pasted URL, not a static asset next/image can optimize without a config change.
      <img
        src={photoUrl}
        alt={`${name}'s photo`}
        loading="lazy"
        className="h-10 w-10 shrink-0 rounded-full object-cover"
      />
    );
  }
  return (
    <span className="bg-primary/15 text-primary-ink flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold">
      {initials(name)}
    </span>
  );
}

export function TestimonialCard({
  testimonial,
  cdnHost,
}: {
  testimonial: TestimonialListItem;
  cdnHost?: string;
}) {
  return (
    <div className="bg-card border-border/60 flex flex-col gap-4 rounded-2xl border p-5">
      {testimonial.type === "VIDEO" && testimonial.bunnyVideoId ? (
        <TestimonialVideoPlayer
          videoId={testimonial.bunnyVideoId}
          bunnyLibraryId={testimonial.bunnyLibraryId}
          cdnHost={cdnHost}
          studentName={testimonial.studentName}
        />
      ) : (
        <Quote className="text-primary/30 h-7 w-7" aria-hidden="true" />
      )}

      {testimonial.quote &&
        (testimonial.type === "TEXT" ? (
          <ReadMoreQuote quote={testimonial.quote} />
        ) : (
          <p className="text-muted-foreground text-sm leading-relaxed">{testimonial.quote}</p>
        ))}

      {testimonial.rating && (
        <div
          role="img"
          className="flex gap-0.5"
          aria-label={`${testimonial.rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }, (_, i) => (
            <Star
              key={i}
              aria-hidden="true"
              className={
                i < testimonial.rating!
                  ? "h-4 w-4 fill-current text-amber-500"
                  : "text-muted-foreground/30 h-4 w-4"
              }
            />
          ))}
        </div>
      )}

      <div className="mt-auto flex items-center gap-3">
        <Avatar name={testimonial.studentName} photoUrl={testimonial.photoUrl} />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{testimonial.studentName}</p>
          {testimonial.role && (
            <p className="text-muted-foreground truncate text-xs">{testimonial.role}</p>
          )}
        </div>
      </div>
    </div>
  );
}
