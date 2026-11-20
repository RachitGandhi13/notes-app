// Pure parsing — no DB, no auth — so the admin form can preview a pasted
// value client-side, while testimonial-actions.ts calls this same function
// server-side as the only source of truth for what gets stored.

const GUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EMBED_URL_RE =
  /^https:\/\/iframe\.mediadelivery\.net\/(?:embed|play)\/(\d+)\/([0-9a-f-]{36})(?:[/?].*)?$/i;

export interface ParsedBunnyVideo {
  libraryId: string | null;
  videoId: string;
}

export type ParseBunnyVideoResult =
  { ok: true; value: ParsedBunnyVideo } | { ok: false; error: string };

/**
 * Accepts a Bunny Stream embed URL (iframe.mediadelivery.net/embed/<library>/<video>),
 * a play URL (/play/<library>/<video>), or a bare video GUID. libraryId is null for a
 * bare GUID — callers fall back to the testimonials library env var in that case.
 */
export function parseBunnyVideoInput(raw: string): ParseBunnyVideoResult {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: "Enter a Bunny video URL or GUID." };
  }

  const urlMatch = trimmed.match(EMBED_URL_RE);
  if (urlMatch) {
    return { ok: true, value: { libraryId: urlMatch[1]!, videoId: urlMatch[2]!.toLowerCase() } };
  }

  if (GUID_RE.test(trimmed)) {
    return { ok: true, value: { libraryId: null, videoId: trimmed.toLowerCase() } };
  }

  return {
    ok: false,
    error:
      "Enter a Bunny embed/play URL (iframe.mediadelivery.net/embed/<library>/<video>) or a bare video GUID.",
  };
}
