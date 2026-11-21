import { ArrowRight, Lock, PlayCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AscendButton } from "@repo/ui";
import { needsUnoptimized } from "@/lib/images";

interface CourseCardProps {
  slug: string;
  title: string;
  description: string;
  imageUrl?: string | null;
  price: number;
  purchased?: boolean;
  /** Set for cards in the first visible row — skips lazy-loading for above-the-fold images. */
  priority?: boolean;
  /** Admins bypass purchase checks everywhere, so an Enrolled/Enroll Now badge would be
   * meaningless noise on their own view — neither one renders when this is true. */
  isAdmin?: boolean;
}

// Mirrors CourseNoteCard's thumbnail and typography so course and notes
// cards read as one consistent style across the site.
export function CourseCard({
  slug,
  title,
  description,
  imageUrl,
  price,
  purchased,
  priority,
  isAdmin,
}: CourseCardProps) {
  return (
    <div className="bg-card border-border group flex h-full flex-col overflow-hidden rounded-2xl border transition-transform duration-300 hover:-translate-y-1">
      <Link
        href={`/courses/${slug}`}
        aria-label={title}
        className="bg-muted relative block aspect-video w-full shrink-0 overflow-hidden"
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            unoptimized={needsUnoptimized(imageUrl)}
            alt=""
            fill
            priority={priority}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="from-muted to-muted/60 flex h-full items-center justify-center bg-gradient-to-br">
            <PlayCircle className="text-muted-foreground/40 h-14 w-14" />
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </Link>

      <div className="flex flex-1 flex-col p-7">
        <div className="flex-1">
          <h3 className="text-base font-semibold leading-snug tracking-tight">{title}</h3>
          <p className="text-muted-foreground mt-1.5 line-clamp-2 text-sm leading-5">
            {description}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t pt-5">
          <span className="text-foreground mr-auto text-sm font-semibold tabular-nums">
            {price === 0 ? "Free" : `₹${price}`}
          </span>
          {!isAdmin && !purchased && (
            <AscendButton asChild size="sm" icon={<Lock className="h-3.5 w-3.5" />}>
              <Link href={`/courses/${slug}`}>Enroll Now!</Link>
            </AscendButton>
          )}
          <AscendButton asChild variant="secondary" size="sm">
            <Link href={`/courses/${slug}`}>
              View course
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </AscendButton>
        </div>
      </div>
    </div>
  );
}
