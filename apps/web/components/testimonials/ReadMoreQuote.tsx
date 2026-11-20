"use client";

import { useEffect, useRef, useState } from "react";

// Clamps to 6 lines and only shows "Read more" if the quote actually
// overflows at that clamp — measured via scrollHeight, not a character count.
export function ReadMoreQuote({ quote }: { quote: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [overflowing, setOverflowing] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (el) setOverflowing(el.scrollHeight > el.clientHeight + 1);
  }, [quote]);

  return (
    <div>
      <p
        ref={ref}
        className={
          expanded
            ? "text-muted-foreground text-sm leading-relaxed"
            : "text-muted-foreground line-clamp-6 text-sm leading-relaxed"
        }
      >
        {quote}
      </p>
      {overflowing && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          className="text-primary mt-1 text-sm font-medium hover:underline"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}
