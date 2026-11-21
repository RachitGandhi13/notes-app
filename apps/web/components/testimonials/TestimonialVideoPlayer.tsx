"use client";

import { useState } from "react";
import { Play } from "lucide-react";

interface TestimonialVideoPlayerProps {
  videoId: string;
  // Resolved server-side (row override vs. BUNNY_TESTIMONIALS_LIBRARY_ID) by
  // getActiveTestimonials() before this ever reaches the client — a null here
  // means no library id was available anywhere, not that the fallback hasn't
  // run yet.
  bunnyLibraryId: string | null;
  cdnHost: string | undefined;
  studentName: string;
}

// Thumbnail + play button only — the iframe is never mounted until clicked,
// unlike BunnyVideoPlayer (course videos), which always renders its iframe.
export function TestimonialVideoPlayer({
  videoId,
  bunnyLibraryId,
  cdnHost,
  studentName,
}: TestimonialVideoPlayerProps) {
  const [playing, setPlaying] = useState(false);

  if (!bunnyLibraryId) {
    return (
      <div className="bg-muted/40 text-muted-foreground flex aspect-video w-full items-center justify-center rounded-lg text-sm">
        Video unavailable.
      </div>
    );
  }

  if (playing) {
    const src = `https://iframe.mediadelivery.net/embed/${bunnyLibraryId}/${videoId}?autoplay=true&preload=false&responsive=true`;
    return (
      <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
        <iframe
          src={src}
          title={`${studentName}'s testimonial`}
          allow="accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative aspect-video w-full overflow-hidden rounded-lg bg-black"
      aria-label={`Play ${studentName}'s testimonial video`}
    >
      {cdnHost && (
        // eslint-disable-next-line @next/next/no-img-element -- Bunny thumbnails come from a dynamic per-video host; next/image's loader is irrelevant here.
        <img
          src={`https://${cdnHost}/${videoId}/thumbnail.jpg`}
          alt={`${studentName}'s testimonial video thumbnail`}
          loading="lazy"
          className="h-full w-full object-cover transition-opacity group-hover:opacity-80"
        />
      )}
      <span className="absolute inset-0 flex items-center justify-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform group-hover:scale-110">
          <Play className="h-6 w-6 fill-current text-black" />
        </span>
      </span>
    </button>
  );
}
