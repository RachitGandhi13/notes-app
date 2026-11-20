"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Pencil, Star, Trash2 } from "lucide-react";
import { Dialog, DialogContent } from "@repo/ui";
import {
  createTestimonial,
  deleteTestimonial,
  setTestimonialPublished,
  updateTestimonial,
  type TestimonialInput,
} from "@/lib/testimonial-actions";
import { parseBunnyVideoInput } from "@/lib/bunny-video-parse";

interface Testimonial {
  id: string;
  type: "TEXT" | "VIDEO";
  studentName: string;
  role: string | null;
  quote: string | null;
  bunnyVideoId: string | null;
  bunnyLibraryId: string | null;
  photoUrl: string | null;
  rating: number | null;
  featured: boolean;
  published: boolean;
  sortOrder: number;
}

const inputClass =
  "border-input bg-background focus:ring-ring flex h-9 w-full rounded-md border px-3 py-1.5 text-sm focus:outline-none focus:ring-2";

const EMPTY_FORM: TestimonialInput = {
  type: "TEXT",
  studentName: "",
  role: "",
  quote: "",
  bunnyVideoInput: "",
  photoUrl: "",
  rating: undefined,
  featured: false,
  published: false,
  sortOrder: 0,
};

function TestimonialForm({
  initial,
  submitting,
  error,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  initial: TestimonialInput;
  submitting: boolean;
  error: string;
  submitLabel: string;
  onSubmit: (data: TestimonialInput) => void;
  onCancel?: () => void;
}) {
  const [form, setForm] = useState<TestimonialInput>(initial);

  const videoPreview =
    form.type === "VIDEO" && form.bunnyVideoInput?.trim()
      ? parseBunnyVideoInput(form.bunnyVideoInput)
      : null;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="space-y-3"
    >
      {error && <p className="text-destructive text-sm">{error}</p>}

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <label className="text-sm font-medium">Type</label>
          <select
            value={form.type}
            onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as "TEXT" | "VIDEO" }))}
            className={inputClass}
          >
            <option value="TEXT">Text</option>
            <option value="VIDEO">Video</option>
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Student name</label>
          <input
            required
            value={form.studentName}
            onChange={(e) => setForm((f) => ({ ...f, studentName: e.target.value }))}
            className={inputClass}
          />
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium">Role (optional)</label>
        <input
          placeholder='e.g. "AWS Cloud Engineering intern"'
          value={form.role}
          onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
          className={inputClass}
        />
      </div>

      {form.type === "VIDEO" && (
        <div className="space-y-1">
          <label className="text-sm font-medium">Bunny video URL or GUID</label>
          <input
            placeholder="https://iframe.mediadelivery.net/embed/<library>/<video> or a bare GUID"
            value={form.bunnyVideoInput}
            onChange={(e) => setForm((f) => ({ ...f, bunnyVideoInput: e.target.value }))}
            className={inputClass}
          />
          {videoPreview && (
            <p
              className={
                videoPreview.ok ? "text-muted-foreground text-xs" : "text-destructive text-xs"
              }
            >
              {videoPreview.ok
                ? `Parsed: video ${videoPreview.value.videoId}${
                    videoPreview.value.libraryId
                      ? `, library ${videoPreview.value.libraryId}`
                      : " (using the default testimonials library)"
                  }`
                : videoPreview.error}
            </p>
          )}
        </div>
      )}

      <div className="space-y-1">
        <label className="text-sm font-medium">
          {form.type === "TEXT" ? "Quote (20–600 characters)" : "Caption (optional)"}
        </label>
        <textarea
          required={form.type === "TEXT"}
          rows={3}
          value={form.quote}
          onChange={(e) => setForm((f) => ({ ...f, quote: e.target.value }))}
          className="border-input bg-background focus:ring-ring w-full resize-none rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2"
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="space-y-1">
          <label className="text-sm font-medium">Photo URL (optional)</label>
          <input
            placeholder="https://..."
            value={form.photoUrl}
            onChange={(e) => setForm((f) => ({ ...f, photoUrl: e.target.value }))}
            className={inputClass}
          />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Rating (optional)</label>
          <select
            value={form.rating ?? ""}
            onChange={(e) =>
              setForm((f) => ({
                ...f,
                rating: e.target.value ? Number(e.target.value) : undefined,
              }))
            }
            className={inputClass}
          >
            <option value="">No rating</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n} star{n > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Sort order</label>
          <input
            type="number"
            value={form.sortOrder}
            onChange={(e) => setForm((f) => ({ ...f, sortOrder: Number(e.target.value) }))}
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 text-sm">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
            className="accent-primary h-4 w-4"
          />
          Featured on homepage
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={form.published}
            onChange={(e) => setForm((f) => ({ ...f, published: e.target.checked }))}
            className="accent-primary h-4 w-4"
          />
          Published
        </label>
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={submitting}
          className="bg-primary text-primary-foreground ring-offset-background focus-visible:ring-ring rounded-md px-4 py-2 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-95 disabled:pointer-events-none disabled:opacity-50"
        >
          {submitting ? "Saving…" : submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            className="hover:bg-accent ring-offset-background focus-visible:ring-ring rounded-md border px-4 py-2 text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-95 disabled:opacity-50"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export function TestimonialManager({ testimonials: initial }: { testimonials: Testimonial[] }) {
  const router = useRouter();
  const [testimonials, setTestimonials] = useState(initial);

  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editSaving, setEditSaving] = useState(false);
  const [editError, setEditError] = useState("");

  const [deletingItem, setDeletingItem] = useState<Testimonial | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  async function handleCreate(data: TestimonialInput) {
    setCreating(true);
    setCreateError("");
    try {
      await createTestimonial(data);
      router.refresh();
    } catch (err: any) {
      setCreateError(err?.message ?? "Couldn't create this testimonial.");
    } finally {
      setCreating(false);
    }
  }

  async function handleSaveEdit(id: string, data: TestimonialInput) {
    setEditSaving(true);
    setEditError("");
    try {
      await updateTestimonial(id, data);
      setEditingId(null);
      router.refresh();
    } catch (err: any) {
      setEditError(err?.message ?? "Couldn't save this.");
    } finally {
      setEditSaving(false);
    }
  }

  async function handleTogglePublished(item: Testimonial) {
    await setTestimonialPublished(item.id, !item.published);
    setTestimonials((prev) =>
      prev.map((t) => (t.id === item.id ? { ...t, published: !t.published } : t))
    );
    router.refresh();
  }

  async function handleDelete() {
    if (!deletingItem) return;
    setDeleting(true);
    setDeleteError("");
    try {
      await deleteTestimonial(deletingItem.id);
      setTestimonials((prev) => prev.filter((t) => t.id !== deletingItem.id));
      setDeletingItem(null);
    } catch (err: any) {
      setDeleteError(err?.message ?? "Failed to delete.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-card border-border/60 space-y-3 rounded-xl border p-6">
        <h3 className="font-semibold">Add a testimonial</h3>
        <TestimonialForm
          initial={EMPTY_FORM}
          submitting={creating}
          error={createError}
          submitLabel="Add testimonial"
          onSubmit={handleCreate}
        />
      </div>

      <div className="bg-card border-border/60 space-y-3 rounded-xl border p-6">
        <h3 className="font-semibold">Testimonials</h3>
        {testimonials.length === 0 ? (
          <p className="text-muted-foreground text-sm">No testimonials yet. Add one above.</p>
        ) : (
          <ul className="border-border/60 divide-border/60 divide-y rounded-lg border text-sm">
            {testimonials.map((item) => (
              <li key={item.id} className="hover:bg-muted/40 space-y-2 px-4 py-3 transition-colors">
                {editingId === item.id ? (
                  <div className="space-y-2">
                    {editError && <p className="text-destructive text-xs">{editError}</p>}
                    <TestimonialForm
                      initial={{
                        type: item.type,
                        studentName: item.studentName,
                        role: item.role ?? "",
                        quote: item.quote ?? "",
                        bunnyVideoInput: item.bunnyVideoId ?? "",
                        photoUrl: item.photoUrl ?? "",
                        rating: item.rating ?? undefined,
                        featured: item.featured,
                        published: item.published,
                        sortOrder: item.sortOrder,
                      }}
                      submitting={editSaving}
                      error=""
                      submitLabel="Save"
                      onSubmit={(data) => handleSaveEdit(item.id, data)}
                      onCancel={() => setEditingId(null)}
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="bg-muted shrink-0 rounded-full px-2 py-0.5 text-xs font-medium">
                          {item.type}
                        </span>
                        <p className="truncate font-medium">{item.studentName}</p>
                        {item.featured && (
                          <Star className="h-3.5 w-3.5 shrink-0 fill-current text-amber-500" />
                        )}
                        {!item.published && (
                          <span className="bg-muted text-muted-foreground shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium">
                            Draft
                          </span>
                        )}
                      </div>
                      <p className="text-muted-foreground truncate text-xs">
                        {item.role || "—"} · order {item.sortOrder}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        onClick={() => handleTogglePublished(item)}
                        className="text-muted-foreground hover:bg-accent ring-offset-background focus-visible:ring-ring rounded-md p-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-95"
                        aria-label={item.published ? "Unpublish" : "Publish"}
                        title={
                          item.published
                            ? "Published — click to unpublish"
                            : "Draft — click to publish"
                        }
                      >
                        {item.published ? (
                          <Eye className="h-4 w-4" />
                        ) : (
                          <EyeOff className="h-4 w-4" />
                        )}
                      </button>
                      <button
                        onClick={() => {
                          setEditError("");
                          setEditingId(item.id);
                        }}
                        className="text-muted-foreground hover:bg-accent ring-offset-background focus-visible:ring-ring rounded-md p-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-95"
                        aria-label="Edit testimonial"
                        title="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => {
                          setDeleteError("");
                          setDeletingItem(item);
                        }}
                        className="text-destructive hover:bg-destructive/10 ring-offset-background focus-visible:ring-ring rounded-md p-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-95"
                        aria-label="Delete testimonial"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>

      <Dialog
        open={!!deletingItem}
        onOpenChange={(open) => !deleting && !open && setDeletingItem(null)}
      >
        <DialogContent className="max-w-sm">
          <h3 className="text-lg font-semibold">
            Delete &quot;{deletingItem?.studentName}&quot;&apos;s testimonial?
          </h3>
          <p className="text-muted-foreground text-sm">This can&apos;t be undone.</p>
          {deleteError && <p className="text-destructive text-sm">{deleteError}</p>}
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setDeletingItem(null)}
              disabled={deleting}
              className="hover:bg-accent ring-offset-background focus-visible:ring-ring rounded-md border px-4 py-1.5 text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-95 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="bg-destructive text-destructive-foreground ring-offset-background focus-visible:ring-ring rounded-md px-4 py-1.5 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-95 disabled:opacity-50"
            >
              {deleting ? "Deleting…" : "Delete"}
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
