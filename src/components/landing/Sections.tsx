// The mockup class names beside the Tailwind utilities are hooks for tests, story/avoid.ts and
// src/styles/landing/story.css.

import { neoPieces } from "../../brand/neo-logo";
import { Announcement } from "../banners/Announcement";
import type { AnnouncementProps } from "../banners/announcements";
import { MoreLink } from "../ui/MoreLink";
import { cellHover, cx, focusRingInset, Glyph, RuledGrid, Wordmark } from "../ui/primitives";
import { bandHeadingClass, claimClass, factClass } from "./classes";
import type { DoorIcon } from "./landing.config";
import type { Door, Principle } from "./landing-data";
import { StopStill } from "./Still";
import type { StopStills } from "./statue-stills";

export function HeroCopy({
  announcements = [],
  home,
  wordmark,
  title,
}: {
  announcements?: readonly AnnouncementProps[];
  home: string;
  wordmark: string;
  title: string;
}) {
  return (
    <div className="step hero flex-col items-end" data-story-step="">
      <Wordmark
        as="a"
        href={home}
        name={wordmark}
        className="hero-logo absolute top-[var(--hero-logo-top)] start-gutter text-[length:var(--hero-logo-size)]"
        data-avoid=""
        data-hero-logo=""
      />
      {announcements.length > 0 && (
        <div className="hero-banners absolute start-gutter flex gap-2 motion-safe:transition-opacity motion-safe:duration-300">
          {announcements.map((a) => (
            <Announcement key={a.id} {...a} hero />
          ))}
        </div>
      )}
      <script
        // biome-ignore lint/security/noDangerouslySetInnerHtml: a fixed script written here, no outside text
        dangerouslySetInnerHTML={{
          __html: `(() => {
        const box = document.querySelector(".hero-banners [data-announcement]");
        if (!box) return;
        const particles = [];
        let hovered = false;
        box.addEventListener("mouseenter", () => { hovered = true; });
        box.addEventListener("mouseleave", () => { hovered = false; });
        const spawn = () => {
          const r = box.getBoundingClientRect();
          const edge = Math.floor(Math.random() * 4);
          const p = document.createElement("i");
          p.className = "pqai-particle";
          const x = edge === 1 ? r.width : edge === 3 ? 0 : Math.random() * r.width;
          const y = edge === 0 ? 0 : edge === 2 ? r.height : Math.random() * r.height;
          p.style.left = x + "px"; p.style.top = y + "px";
          box.append(p);
          particles.push({ p, x, y, dx: (x - r.width / 2) / Math.max(1, r.width), dy: (y - r.height / 2) / Math.max(1, r.height), reach: 20 + 120 * Math.random() ** 2, age: 0, life: 500 + Math.random() * 700 });
        };
        let last = performance.now();
        let due = 0;
        const frame = (now) => {
          const dt = now - last; last = now;
          due += (Math.min(dt, 100) / 1000) * (hovered ? 240 : 42);
          for (; due >= 1; due--) spawn();
          for (let i = particles.length - 1; i >= 0; i--) {
            const a = particles[i]; a.age += dt;
            const t = a.age / a.life;
            if (t >= 1) { a.p.remove(); particles.splice(i, 1); continue; }
            a.p.style.transform = "translate(" + (a.dx * t * a.reach) + "px," + (a.dy * t * a.reach) + "px)";
            a.p.style.opacity = String(1 - t);
          }
          requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
      })()`,
        }}
      />
      <div className="hero-copy" data-avoid="">
        <h1>{title}</h1>
      </div>
    </div>
  );
}

const etcDoorIcon = neoPieces.map((piece, i) => {
  const at = (v: number) => String(Math.round(v * 100) / 100);
  const pts = piece.map(([x, y]) => `${at(16 + x * 0.024)} ${at(3.3 + y * 0.024 + i * 0.7)}`);
  return `M${pts.join(" ")}Z`;
});

function Icon({ name }: { name: DoorIcon }) {
  const paths: Record<DoorIcon, string[]> = {
    wallet: [
      "M5 10h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V10Z",
      "M5 10l15-5 2 5",
      "M21 17h6v4h-6a2 2 0 0 1 0-4Z",
    ],
    etc: etcDoorIcon,
    node: ["M6 5h20v8H6z", "M6 19h20v8H6z", "M10 9h2", "M10 23h2", "M16 13v6"],
    code: ["M11 9l-7 7 7 7", "M21 9l7 7-7 7", "M18 6l-4 20"],
    pick: ["M6 27L19 14", "M10 8c7-3 14 1 16 9", "M17 12l4 4"],
    book: ["M16 8c-3-2-7-3-12-3v19c5 0 9 1 12 3 3-2 7-3 12-3V5c-5 0-9 1-12 3Z", "M16 8v19"],
    timeline: [
      "M9 4v5",
      "M9 13v6",
      "M9 23v5",
      "M9 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
      "M9 19a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
      "M16 11h11",
      "M16 21h7",
    ],
    people: [
      "M12 6a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z",
      "M4 27c0-5 3-8 8-8s8 3 8 8",
      "M21 6.5a4.5 4.5 0 0 1 0 8",
      "M24 19.5c3 1.2 4 4 4 7.5",
    ],
    question: [
      "M16 4a12 12 0 1 0 0 24a12 12 0 1 0 0-24Z",
      "M12.5 13a3.5 3.5 0 1 1 5.2 3c-1.1.7-1.7 1.4-1.7 2.8",
      "M16 22.5v.5",
    ],
  };
  return (
    <Glyph size="xl" weight="art" viewBox="0 0 32 32" className="door-icon text-accent">
      {paths[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </Glyph>
  );
}

export function Doors({ heading, doors }: { heading: string; doors: Door[] }) {
  return (
    <section className="doors" aria-labelledby="doors-h" id="doors">
      <h2 id="doors-h" className="sr-only">
        {heading}
      </h2>
      <RuledGrid as="ul" cols={{ base: 1, sm: 2, md: 3 }} frame="square">
        {doors.map((door) => (
          <li key={door.key}>
            <a
              className={cx(
                "door block h-full bg-ink px-5 pt-5.5 pb-6.5 no-underline md:min-h-55 md:px-6 md:pt-7 md:pb-8.5",
                cellHover,
                focusRingInset,
              )}
              href={door.href}
              data-door={door.key}
            >
              <Icon name={door.icon} />
              <h3 className="mt-2 mb-1.5 font-serif text-door font-light tracking-tight text-head">
                {door.title}
              </h3>
              <p className="text-ui text-copy">{door.text}</p>
            </a>
          </li>
        ))}
      </RuledGrid>
    </section>
  );
}

export function PrincipleStep({ principle, still }: { principle: Principle; still?: StopStills }) {
  return (
    <div className="step" data-story-step="">
      {still ? <StopStill still={still} /> : null}
      <article className="card" data-avoid="" data-principle={principle.key}>
        <h2>{principle.title}</h2>
        <p className={factClass}>
          {principle.before}
          <a className={claimClass} href={principle.href}>
            {principle.claim}
          </a>
          {principle.after}
        </p>
      </article>
    </div>
  );
}

export function CircuitIntro({
  heading,
  sub,
  intro,
}: {
  heading: string;
  sub: string;
  intro: string;
}) {
  return (
    <div className="cx-intro mx-auto mb-12 max-w-[44rem] text-center">
      <h2 id="cx-h" className={cx(bandHeadingClass, "mb-3 text-balance")}>
        {heading}
      </h2>
      <p className="m-0 text-dek text-balance text-copy">{sub}</p>
      <p id="cx-d" className="sr-only">
        {intro}
      </p>
    </div>
  );
}

export function ActivityHead({
  strings,
  allHref,
}: {
  strings: { heading: string; all: string };
  allHref: string;
}) {
  return (
    <div className="mb-7 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
      <h2 id="activity-h" className={cx(bandHeadingClass, "mb-0")}>
        {strings.heading}
      </h2>
      <MoreLink href={allHref} data-activity-all="">
        {strings.all}
      </MoreLink>
    </div>
  );
}
