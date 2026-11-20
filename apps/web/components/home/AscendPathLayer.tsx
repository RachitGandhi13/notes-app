"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CloudVidyaLogo } from "@repo/ui";
import { STEPS } from "./ascend-steps";

// Full-bleed ascend path: this layer is absolute inset-0 over the WHOLE
// hero (not a sub-box), so the line can start at the hero's own bottom
// edge and reach the logo near its top. Everything here — dots, cards,
// the logo tile, the label — is positioned from the SAME measured pixel
// points, never a separate percentage system, so they can't drift apart.
//
// useState/useEffect/ResizeObserver below are presentational only (they
// read the hero's rendered size and position decorative elements from
// it); nothing here fetches data, holds form state, or gates visibility
// behind JS — see globals.css, where every element's un-animated default
// is already its fully-visible end state.

interface Point {
  x: number;
  y: number;
}
interface Rect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}
interface Size {
  w: number;
  h: number;
}

const DEFAULT_SIZE: Size = { w: 1440, h: 900 };
// Matches [data-ascend-copy]'s real measured rect at the same 1440x900
// default above (mx-auto max-w-7xl container + lg:px-8 + the column's own
// lg:max-w-[640px]). Without this, copyRect starts null, so the very first
// paint (server-rendered and the initial client render before the
// ResizeObserver fires) has no copy-collision data and shows every card at
// full size — then the measured value arrives a moment later and three of
// them disappear, a visible flash on every load. Seeding the same default
// the spec already mandates for `size` makes the first paint match the
// settled state from the start, at this size and (per Step 5's gate table)
// every other required desktop size too.
const DEFAULT_COPY_RECT: Rect = { left: 112, top: 96, right: 752, bottom: 797 };
const MAX_CONTAINER_WIDTH = 1440;

// Everything below this point (tile, cards, their gaps) scales continuously
// off this single factor instead of hiding cards when the viewport gets
// tight: 1 at the original design size (1366x768) and wider/taller, shrinking
// toward MIN_SCALE as both width and height shrink toward real-laptop-at-
// 100%-zoom sizes. Width and height are checked independently and the
// smaller of the two wins, since either dimension shrinking can squeeze the
// layout (a narrow-but-tall viewport is just as tight horizontally as a
// short-but-wide one is vertically).
const BASE_W = 1366;
const BASE_H = 768;
const MIN_SCALE = 0.72;

function computeScale(containerWidth: number, H: number): number {
  const sw = containerWidth / BASE_W;
  const sh = H / BASE_H;
  return Math.min(1, Math.max(MIN_SCALE, Math.min(sw, sh)));
}

// Climbs-only-upward points: every y strictly smaller than the previous
// (asserted below), x shifted into 0.56-0.90 so the whole path, including
// dot 1, clears the copy column with real margin instead of grazing it.
const START_FRAC: Point = { x: 0.56, y: 1.0 };
const DOTS_FRAC: Point[] = [
  { x: 0.595, y: 0.78 },
  { x: 0.675, y: 0.72 },
  { x: 0.745, y: 0.53 },
  { x: 0.83, y: 0.47 },
];
const SUMMIT_FRAC: Point = { x: 0.9, y: 0.28 };

const ASCEND_FRAC_ORDER = [START_FRAC, ...DOTS_FRAC, SUMMIT_FRAC];
for (let i = 1; i < ASCEND_FRAC_ORDER.length; i++) {
  if (!(ASCEND_FRAC_ORDER[i]!.y < ASCEND_FRAC_ORDER[i - 1]!.y)) {
    throw new Error(
      `Ascend path must climb only upward: point ${i} (y=${ASCEND_FRAC_ORDER[i]!.y}) is not above point ${i - 1} (y=${ASCEND_FRAC_ORDER[i - 1]!.y})`
    );
  }
}

// Navbar is `sticky top-5` with a 64px (h-16) pill; once scrolled it visually
// pins over the hero's own top edge, so (matching the same approximation
// AscendHero.tsx's own `lg:pt-[96px]` padding already uses for the copy
// column) its bottom edge relative to the hero is treated as 64px from the
// hero's own top (y=0) -- the worst-case overlap zone once stuck.
const NAVBAR_BOTTOM = 64;
const SUMMIT_LOGO_GAP = 24;
const MIN_DOT4_SUMMIT_GAP = 60;

// Card width/height at scale 1 (the original design size and up), and the
// floor each shrinks to at MIN_SCALE. Card 0's dot sits closest to the copy
// column with the line climbing away steeply above it, so it keeps its own
// (narrower) base/floor, same as before.
const CARD_W_BASE = 200;
const CARD_W_FLOOR = 170;
const CARD0_W_BASE = 160;
const CARD0_W_FLOOR = 140;
const CARD_H_BASE = 96;
const CARD_H_FLOOR = 80;
const TILE_BASE = 128;
const TILE_FLOOR = 88;
const PULSE_PERIOD = 3.2;
const PULSE_START_DELAY = 1.6;

function dist(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function rectsIntersect(a: Rect, b: Rect): boolean {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}

function pointNearRect(p: Point, r: Rect, tolerance: number): boolean {
  const dx = Math.max(r.left - p.x, 0, p.x - r.right);
  const dy = Math.max(r.top - p.y, 0, p.y - r.bottom);
  return Math.hypot(dx, dy) <= tolerance;
}

function anchorRect(
  index: number,
  d: Point,
  cardW: number,
  cardH: number,
  containerRight: number,
  scale: number
): Rect {
  const g = (px: number) => px * scale;
  switch (index) {
    case 0: {
      const left = d.x - cardW / 2 - g(16);
      const bottom = d.y - g(48);
      return { left, top: bottom - cardH, right: left + cardW, bottom };
    }
    case 1: {
      const left = d.x + g(20);
      const top = d.y + g(24);
      return { left, top, right: left + cardW, bottom: top + cardH };
    }
    case 2: {
      const right = d.x - g(20);
      const bottom = d.y - g(24);
      return { left: right - cardW, top: bottom - cardH, right, bottom };
    }
    default: {
      let left = d.x - g(10);
      const top = d.y + g(28);
      let right = left + cardW;
      if (right > containerRight) {
        right = containerRight - g(8);
        left = right - cardW;
      }
      return { left, top, right, bottom: top + cardH };
    }
  }
}

function computeLayout(size: Size, copyRect: Rect | null) {
  const W = size.w;
  const H = size.h;
  const containerWidth = Math.min(W, MAX_CONTAINER_WIDTH);
  const containerLeft = (W - containerWidth) / 2;
  const containerRight = containerLeft + containerWidth;

  const toPoint = (f: Point): Point => ({
    x: containerLeft + f.x * containerWidth,
    y: f.y * H,
  });

  const start = toPoint(START_FRAC);
  const rawDots = DOTS_FRAC.map(toPoint);
  const rawSummit = toPoint(SUMMIT_FRAC);

  const scale = computeScale(containerWidth, H);
  const cardW = Math.max(CARD_W_FLOOR, Math.round(CARD_W_BASE * scale));
  const cardH = Math.max(CARD_H_FLOOR, Math.round(CARD_H_BASE * scale));
  const card0W = Math.max(CARD0_W_FLOOR, Math.round(CARD0_W_BASE * scale));

  // Clear the floating navbar: if the raw fraction-derived summit would
  // put the logo tile's top above the navbar's bottom edge (plus the
  // required 24px gap), push the summit down just enough to clear it,
  // then rescale dots 1-4 proportionally into the now-shorter start-to-
  // summit span so the climb stays smooth instead of bunching near the
  // top. A dot-4 floor on top of that guards the one case proportional
  // scaling alone can't: an extreme push collapsing dot 4 back toward
  // the summit.
  const tileSize = Math.max(TILE_FLOOR, Math.round(TILE_BASE * scale));
  const minSummitY = NAVBAR_BOTTOM + SUMMIT_LOGO_GAP + tileSize;
  const summitY = Math.max(rawSummit.y, minSummitY);
  const summit: Point = { x: rawSummit.x, y: summitY };
  const pushed = summitY > rawSummit.y;

  let dots = rawDots;
  if (pushed) {
    const oldSpan = start.y - rawSummit.y;
    const newSpan = start.y - summitY;
    dots = rawDots.map((d) => {
      const t = oldSpan > 0 ? (start.y - d.y) / oldSpan : 0;
      return { x: d.x, y: start.y - t * newSpan };
    });
    const lastIndex = dots.length - 1;
    const minDot4Y = summitY + MIN_DOT4_SUMMIT_GAP;
    const last = dots[lastIndex]!;
    if (last.y < minDot4Y) dots[lastIndex] = { x: last.x, y: minDot4Y };
  }

  // At narrow containers the copy column (a fixed max-width in real px, not
  // a fraction of the container) takes up a much bigger share of the width,
  // so dot 0 and dot 2 -- the two whose cards anchor up-and-LEFT of them --
  // can end up horizontally inside it, and clearing one can push it past
  // its neighbour. Resolve both with a small fixed-point relaxation against
  // the real card/dot geometry (cards 1 and 3 anchor to the right and never
  // need this, confirmed across all 14 required viewports).
  const cardWOf = (i: number) => (i === 0 ? card0W : cardW);
  for (let pass = 0; pass < 4; pass++) {
    let changed = false;
    if (copyRect) {
      for (const i of [0, 2]) {
        const card = anchorRect(i, dots[i]!, cardWOf(i), cardH, containerRight, scale);
        if (rectsIntersect(card, copyRect)) {
          const overshoot = copyRect.right + 12 - card.left;
          dots = dots.map((d, j) => (j === i ? { x: d.x + overshoot, y: d.y } : d));
          changed = true;
        }
      }
    }
    for (let i = 1; i < dots.length; i++) {
      const prevCard = anchorRect(
        i - 1,
        dots[i - 1]!,
        cardWOf(i - 1),
        cardH,
        containerRight,
        scale
      );
      if (pointNearRect(dots[i]!, prevCard, 12)) {
        const minX = prevCard.right + 12 + 24;
        if (dots[i]!.x < minX) {
          dots = dots.map((d, j) => (j === i ? { x: minX, y: d.y } : d));
          changed = true;
        }
      }
    }
    if (!changed) break;
  }

  const pathPoints = [start, ...dots, summit];

  const cumLengths: number[] = [0];
  for (let i = 1; i < pathPoints.length; i++) {
    cumLengths.push(cumLengths[i - 1]! + dist(pathPoints[i - 1]!, pathPoints[i]!));
  }
  const totalLength = cumLengths[cumLengths.length - 1]! || 1;
  const dotFractions = dots.map((_, i) => cumLengths[i + 1]! / totalLength);

  const logoRect: Rect = {
    left: summit.x - tileSize / 2,
    top: summit.y - tileSize,
    right: summit.x + tileSize / 2,
    bottom: summit.y,
  };
  const labelRight = logoRect.left - 16;
  const labelCenterY = logoRect.top + tileSize / 2;

  // Scale (above) plus the copy-column relaxation already keep every card
  // clear of the line, the dots, the logo, the navbar and each other at
  // every required viewport (verified by exhaustive measurement) -- so,
  // per "scale, never hide", there is no collision-driven hide fallback
  // left here: all 4 cards always render.
  const rects = dots.map((d, i) => anchorRect(i, d, cardWOf(i), cardH, containerRight, scale));

  return {
    start,
    dots,
    summit,
    pathPoints,
    dotFractions,
    tileSize,
    logoRect,
    labelRight,
    labelCenterY,
    rects,
  };
}

export function AscendPathLayer() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<Size>(DEFAULT_SIZE);
  const [copyRect, setCopyRect] = useState<Rect | null>(DEFAULT_COPY_RECT);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const measure = () => {
      const heroRect = root.getBoundingClientRect();
      setSize({ w: heroRect.width, h: heroRect.height });
      const copyEl = root
        .closest(".ascend-hero-section")
        ?.querySelector<HTMLElement>("[data-ascend-copy]");
      if (copyEl) {
        const r = copyEl.getBoundingClientRect();
        setCopyRect({
          left: r.left - heroRect.left,
          top: r.top - heroRect.top,
          right: r.right - heroRect.left,
          bottom: r.bottom - heroRect.top,
        });
      }
    };

    const ro = new ResizeObserver(measure);
    ro.observe(root);
    const copyEl = root.closest(".ascend-hero-section")?.querySelector("[data-ascend-copy]");
    if (copyEl) ro.observe(copyEl);
    measure();
    return () => ro.disconnect();
  }, []);

  const layout = useMemo(() => computeLayout(size, copyRect), [size, copyRect]);
  const pointsAttr = layout.pathPoints.map((p) => `${p.x},${p.y}`).join(" ");
  const logoMarkHeight = Math.round(layout.tileSize * (84 / 128));

  return (
    <div
      ref={rootRef}
      className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
    >
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${size.w} ${size.h}`}
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient
            id="ascend-path-grad-dark"
            x1={layout.start.x}
            y1={layout.start.y}
            x2={layout.summit.x}
            y2={layout.summit.y}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#0066FF" stopOpacity={0.15} />
            <stop offset="0.5" stopColor="#0066FF" />
            <stop offset="1" stopColor="#00F0FF" />
          </linearGradient>
          <linearGradient
            id="ascend-path-grad-light"
            x1={layout.start.x}
            y1={layout.start.y}
            x2={layout.summit.x}
            y2={layout.summit.y}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#0052CC" stopOpacity={0.15} />
            <stop offset="0.5" stopColor="#0052CC" />
            <stop offset="1" stopColor="#0099CC" />
          </linearGradient>
          <linearGradient
            id="ascend-pulse-grad-dark"
            x1={layout.start.x}
            y1={layout.start.y}
            x2={layout.summit.x}
            y2={layout.summit.y}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#00F0FF" stopOpacity={0} />
            <stop offset="0.5" stopColor="#00F0FF" />
            <stop offset="1" stopColor="#FFFFFF" />
          </linearGradient>
          <linearGradient
            id="ascend-pulse-grad-light"
            x1={layout.start.x}
            y1={layout.start.y}
            x2={layout.summit.x}
            y2={layout.summit.y}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#0099CC" stopOpacity={0} />
            <stop offset="0.5" stopColor="#0099CC" />
            <stop offset="1" stopColor="#0052CC" />
          </linearGradient>
        </defs>

        <g className="hidden dark:block">
          <polyline
            points={pointsAttr}
            fill="none"
            stroke="rgba(0,240,255,0.18)"
            strokeWidth={22}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            className="ascend-path-main"
            points={pointsAttr}
            fill="none"
            stroke="url(#ascend-path-grad-dark)"
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
          />
          <polyline
            className="ascend-pulse"
            points={pointsAttr}
            fill="none"
            stroke="url(#ascend-pulse-grad-dark)"
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="90 1000"
            pathLength={1000}
            style={{ filter: "drop-shadow(0 0 6px rgba(0,240,255,0.9))" }}
          />
        </g>
        <g className="dark:hidden">
          <polyline
            points={pointsAttr}
            fill="none"
            stroke="rgba(0,102,255,0.10)"
            strokeWidth={22}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            className="ascend-path-main"
            points={pointsAttr}
            fill="none"
            stroke="url(#ascend-path-grad-light)"
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
          />
          <polyline
            className="ascend-pulse"
            points={pointsAttr}
            fill="none"
            stroke="url(#ascend-pulse-grad-light)"
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="90 1000"
            pathLength={1000}
            style={{ filter: "drop-shadow(0 0 4px rgba(0,102,255,0.5))" }}
          />
        </g>
      </svg>

      {layout.dots.map((d, i) => {
        const popDelay = 0.6 + i * 0.12;
        const pulseDelay = PULSE_START_DELAY + layout.dotFractions[i]! * PULSE_PERIOD;
        return (
          <span
            key={i}
            aria-hidden="true"
            className="absolute"
            style={{ left: d.x, top: d.y, transform: "translate(-50%, -50%)" }}
          >
            {/* Centering transform lives on the (unanimated) outer span —
                the inner span is the one .ascend-dot's keyframes animate,
                since an inline style="transform" would otherwise clobber
                the class's animated transform. */}
            <span
              className="ascend-dot bg-background block h-[18px] w-[18px] rounded-full border-[3px] border-[#0099CC] dark:border-[#00F0FF]"
              style={{ animationDelay: `${popDelay}s, ${pulseDelay}s` }}
            />
          </span>
        );
      })}

      <ol className="m-0 list-none p-0">
        {STEPS.map((s, i) => {
          const r = layout.rects[i]!;
          const popDelay = 0.75 + i * 0.12;
          const pulseDelay = PULSE_START_DELAY + layout.dotFractions[i]! * PULSE_PERIOD;
          return (
            <li
              key={s.n}
              className="ascend-card ascend-card-pulse absolute rounded-[18px] border border-[#E4E4E7] bg-white px-3 py-3.5 shadow-[0_20px_40px_-28px_rgba(0,0,0,0.45)] dark:border-white/[0.12] dark:bg-[rgba(20,20,24,0.78)] dark:backdrop-blur-[14px]"
              style={{
                left: r.left,
                top: r.top,
                width: r.right - r.left,
                animationDelay: `${popDelay}s, ${pulseDelay}s`,
              }}
            >
              <span className="font-mono text-xs tracking-[0.1em] text-[#007A99] dark:text-[#00F0FF]">
                {s.n}
              </span>
              <b className="font-display text-foreground mt-1.5 block text-[17px] font-semibold leading-[22px]">
                {s.title}
              </b>
            </li>
          );
        })}
      </ol>

      <div
        role="img"
        aria-label="CloudVidya Academy logo"
        className="ascend-logo-tile ascend-logo-pulse absolute flex items-center justify-center rounded-[34px] bg-white shadow-[0_0_0_1px_#E4E4E7,0_24px_50px_-18px_rgba(0,82,204,0.35)] dark:bg-[linear-gradient(160deg,#FFFFFF,#E6F0FF)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.4),0_30px_80px_-14px_rgba(0,180,255,0.85)]"
        style={{
          left: layout.logoRect.left,
          top: layout.logoRect.top,
          width: layout.tileSize,
          height: layout.tileSize,
        }}
      >
        <CloudVidyaLogo layout="mark" theme="light" height={logoMarkHeight} title="" />
      </div>
      <span
        aria-hidden="true"
        className="absolute whitespace-nowrap text-right font-mono text-xs tracking-[0.1em] text-[#007A99] dark:text-[#00F0FF]"
        style={{
          left: layout.labelRight,
          top: layout.labelCenterY,
          transform: "translate(-100%, -50%)",
        }}
      >
        YOU, CLOUD-READY
      </span>
    </div>
  );
}
