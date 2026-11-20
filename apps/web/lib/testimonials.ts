import { prisma } from "@repo/db/client";

// Public read — no auth, callable from any server component. Mutations live in
// testimonial-actions.ts instead, each gated by requireAdmin().
export async function getActiveTestimonials() {
  return prisma.testimonial.findMany({
    where: { published: true },
    orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
  });
}
