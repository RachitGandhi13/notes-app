import { prisma } from "@repo/db/client";

// Public read — no auth, callable from any server component. Mutations live in
// testimonial-actions.ts instead, each gated by requireAdmin().
//
// A VIDEO row's own bunnyLibraryId is resolved here against the
// BUNNY_TESTIMONIALS_LIBRARY_ID fallback (both server-only, read at request
// time — never NEXT_PUBLIC_*, so a library id change doesn't need a rebuild).
// A row that still has no library id either way is dropped from the public
// list entirely (not shown as a broken player) and logged once for an admin
// to notice; text testimonials are never affected.
export async function getActiveTestimonials() {
  const rows = await prisma.testimonial.findMany({
    where: { published: true },
    orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
  });

  const defaultLibraryId = process.env.BUNNY_TESTIMONIALS_LIBRARY_ID || null;

  return rows.flatMap((row) => {
    if (row.type !== "VIDEO") return [row];
    const libraryId = row.bunnyLibraryId ?? defaultLibraryId;
    if (!libraryId) {
      console.warn(
        `[testimonials] Testimonial ${row.id} (${row.studentName}) has no bunnyLibraryId and BUNNY_TESTIMONIALS_LIBRARY_ID is unset — hiding it from the public list.`
      );
      return [];
    }
    return [{ ...row, bunnyLibraryId: libraryId }];
  });
}

// Shared by both public pages that render testimonial video thumbnails
// (server-only, read at request time).
export function getTestimonialsCdnHost(): string | undefined {
  return process.env.BUNNY_TESTIMONIALS_CDN_HOST || undefined;
}
