"use server";

import { prisma } from "@repo/db/client";
import { requireAdmin } from "@repo/auth";
import { revalidatePath } from "next/cache";
import { parseBunnyVideoInput } from "@/lib/bunny-video-parse";

export interface TestimonialInput {
  type: "TEXT" | "VIDEO";
  studentName: string;
  role?: string;
  quote?: string;
  /** Raw pasted Bunny embed/play URL or bare GUID — required when type is VIDEO.
   * Always re-parsed here; a client never gets to hand us a trusted libraryId/videoId. */
  bunnyVideoInput?: string;
  photoUrl?: string;
  rating?: number;
  featured?: boolean;
  published?: boolean;
  sortOrder?: number;
}

function validateTestimonialInput(data: TestimonialInput) {
  const studentName = data.studentName?.trim();
  if (!studentName) {
    throw new Error("Student name is required.");
  }

  const role = data.role?.trim() || null;

  let photoUrl: string | null = null;
  if (data.photoUrl?.trim()) {
    const trimmed = data.photoUrl.trim();
    if (!trimmed.startsWith("https://")) {
      throw new Error("Photo URL must start with https://.");
    }
    photoUrl = trimmed;
  }

  let rating: number | null = null;
  if (data.rating !== undefined && data.rating !== null) {
    if (!Number.isInteger(data.rating) || data.rating < 1 || data.rating > 5) {
      throw new Error("Rating must be a whole number between 1 and 5.");
    }
    rating = data.rating;
  }

  if (data.type === "TEXT") {
    const quote = data.quote?.trim();
    if (!quote || quote.length < 20 || quote.length > 600) {
      throw new Error("A text testimonial's quote must be between 20 and 600 characters.");
    }
    return {
      type: "TEXT" as const,
      studentName,
      role,
      quote,
      bunnyVideoId: null,
      bunnyLibraryId: null,
      photoUrl,
      rating,
    };
  }

  // VIDEO
  const caption = data.quote?.trim();
  if (caption && caption.length > 600) {
    throw new Error("The caption must be 600 characters or fewer.");
  }
  const parsed = parseBunnyVideoInput(data.bunnyVideoInput ?? "");
  if (!parsed.ok) {
    throw new Error(parsed.error);
  }
  return {
    type: "VIDEO" as const,
    studentName,
    role,
    quote: caption || null,
    bunnyVideoId: parsed.value.videoId,
    bunnyLibraryId: parsed.value.libraryId,
    photoUrl,
    rating,
  };
}

export async function getAllTestimonialsForAdmin() {
  await requireAdmin();
  return prisma.testimonial.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
}

export async function createTestimonial(data: TestimonialInput) {
  await requireAdmin();
  const validated = validateTestimonialInput(data);

  await prisma.testimonial.create({
    data: {
      ...validated,
      featured: data.featured ?? false,
      published: data.published ?? false,
      sortOrder: data.sortOrder ?? 0,
    },
  });

  revalidatePath("/testimonials");
  revalidatePath("/");
}

export async function updateTestimonial(id: string, data: TestimonialInput) {
  await requireAdmin();
  const validated = validateTestimonialInput(data);

  await prisma.testimonial.update({
    where: { id },
    data: {
      ...validated,
      featured: data.featured ?? false,
      published: data.published ?? false,
      sortOrder: data.sortOrder ?? 0,
    },
  });

  revalidatePath("/testimonials");
  revalidatePath("/");
}

export async function deleteTestimonial(id: string) {
  await requireAdmin();
  await prisma.testimonial.delete({ where: { id } });
  revalidatePath("/testimonials");
  revalidatePath("/");
}

export async function setTestimonialPublished(id: string, published: boolean) {
  await requireAdmin();
  await prisma.testimonial.update({ where: { id }, data: { published } });
  revalidatePath("/testimonials");
  revalidatePath("/");
}
