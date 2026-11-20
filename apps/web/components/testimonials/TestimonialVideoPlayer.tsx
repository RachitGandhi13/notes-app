"use client";

import { useState } from "react";
import { Play } from "lucide-react";

const CDN_HOST = process.env.NEXT_PUBLIC_BUNNY_TESTIMONIALS_CDN_HOST;
const DEFAULT_LIBRARY_ID = process.env.NEXT_PUBLIC_BUNNY_TESTIMONIALS_LIBRARY_ID;

interface TestimonialVideoPlayerProps {
  videoId: string;
  bunnyLibraryId: string | null;
  studentName: string;
}

// Thumbnail + play button only — the iframe is never mounted until clicked,
// unlike BunnyVideoPlayer (course videos), which always renders its iframe.
export function TestimonialVideoPlayer({
  videoId,
  bunnyLibraryId,
  studentName,
}: TestimonialVideoPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const libraryId = bunnyLibraryId ?? DEFAULT_LIBRARY_ID;

  if (!libraryId) {
    return (
      <div className="bg-muted/40 text-muted-foreground flex aspect-video w-full items-center justify-center rounded-lg text-sm">
        Video unavailable.
      </div>
    );
  }

  if (playing) {
    const src = `https://iframe.mediadelivery.net/embed/${libraryId}/${videoId}?autoplay=true&preload=false&responsive=true`;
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
      {CDN_HOST && (
        // eslint-disable-next-line @next/next/no-img-element -- Bunny thumbnails come from a dynamic per-video host; next/image's loader is irrelevant here.
        <img
          src={`https://${CDN_HOST}/${videoId}/thumbnail.jpg`}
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
