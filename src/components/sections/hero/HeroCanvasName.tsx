import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useCoverNext } from "@/components/kit/sectionNeighbour";
import { useKitMotion } from "@/components/kit/kitMotion";
import NudgeFrame from "@/components/kit/NudgeFrame";
import Media from "@/components/kit/Media";
import MirrorStage from "@/components/showcase/MirrorStage";
import { createMagicFrisbeeBall } from "@/components/kit/frisbeeModel";

type Cta = { text: string; href?: string };
type Avatar = { imageSrc: string; imageAlt?: string };

type HeroCanvasNameProps = {
  note?: string;
  title?: string;
  notes?: string[];
  status?: string;
  description?: string;
  primaryButton?: Cta;
  tags?: string[];
  avatars?: Avatar[];
  timeZone?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const NOTE_SLOTS = [
  { tone: "bg-[color-mix(in_srgb,var(--tint-3)_45%,var(--background))]", tilt: 3 },
  { tone: "bg-muted", tilt: -3 },
];

const TAG_SLOTS = [
  { tone: "bg-[var(--tint-1)] text-secondary-foreground", tilt: 2 },
  { tone: "bg-accent text-accent-foreground", tilt: -3 },
];

const formatTime = (timeZone?: string) => {
  try {
    return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit", timeZone }).format(new Date());
  } catch {
    return new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit" }).format(new Date());
  }
};

const HeroCanvasName = ({
  note = "we are",
  title = "Bramble",
  notes = ["Now designing for Northwind Health", "Recently shipped with Lumen AI"],
  status = "Booking projects for spring",
  description = "We design apps, websites and design systems for growing companies.",
  primaryButton = { text: "Contact us", href: "#contact" },
  tags = ["Product design", "Chicago, IL"],
  avatars = [],
  timeZone,
  introDelay = 0,
  ariaLabel,
  className = "",
}: HeroCanvasNameProps) => {
  const ref = useRef<HTMLElement>(null);
  useCoverNext(ref);
  const reduce = !!useReducedMotion();
  const live = !reduce;
  const { ease, base } = useKitMotion();
  const [time, setTime] = useState("");
  const chars = Array.from(description);
  const typeStart = introDelay + 0.5;
  const [typed, setTyped] = useState(live ? 0 : chars.length);

  const frisbeeModel = useMemo(() => createMagicFrisbeeBall(), []);

  useEffect(() => {
    const tick = () => setTime(formatTime(timeZone));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  useEffect(() => {
    if (!live) {
      setTyped(chars.length);
      return;
    }
    let count = 0;
    let interval = 0;
    const begin = window.setTimeout(() => {
      interval = window.setInterval(() => {
        count += 1;
        setTyped(count);
        if (count >= chars.length) window.clearInterval(interval);
      }, 35);
    }, typeStart * 1000);
    return () => {
      window.clearTimeout(begin);
      window.clearInterval(interval);
    };
  }, [live, chars.length, typeStart]);

  const rise = (delay: number) =>
    live ? { initial: { opacity: 0, y: "1rem" }, animate: { opacity: 1, y: "0rem" }, transition: { duration: base, ease, delay } } : {};

  const pop = (delay: number, tilt: number) =>
    live
      ? {
          initial: { scale: 0.8, rotate: tilt + 6, opacity: 0 },
          animate: { scale: 1, rotate: tilt, opacity: 1 },
          transition: { type: "spring" as const, stiffness: 400, damping: 18, delay, opacity: { duration: 0.15, delay } },
        }
      : { style: { rotate: tilt } };

  const size = `min(var(--text-display), ${(118 / Math.max(Array.from(title).length, 6)).toFixed(2)}vw)`;
  const words = description.split(" ");
  const wordStarts = words.map((_, index) => words.slice(0, index).reduce((sum, word) => sum + Array.from(word).length + 1, 0));

  return (
    <section ref={ref} aria-label={ariaLabel || "Hero section"} data-scene className={`relative min-h-svh py-10 lg:py-16 overflow-hidden bg-background ${className}`}>
      <div className="w-[var(--container)] mx-auto flex flex-col items-center text-center">
        {/* Top bar: Time & Note & Title */}
        <motion.p
          aria-hidden="true"
          {...rise(introDelay)}
          className="font-[family-name:var(--font-label)] text-[length:var(--text-small)] uppercase leading-none tabular-nums text-foreground/80 mb-4"
        >
          {time || " "}
        </motion.p>

        {note && (
          <motion.div {...rise(introDelay + 0.1)} className="mb-3 flex flex-col items-center">
            <p className="font-[family-name:var(--font-script,var(--font-heading))] text-[length:var(--text-h3)] leading-[1.1] -rotate-[3deg]">
              {note}
            </p>
            <svg viewBox="0 0 80 10" aria-hidden="true" className="h-[0.6rem] w-[4.5rem]" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
              <motion.path d="M2 3.5 C 25 2, 55 2, 78 3" initial={live ? { pathLength: 0 } : false} animate={{ pathLength: 1 }} transition={{ duration: base * 0.6, ease, delay: introDelay + 0.3 }} />
              <motion.path d="M6 7.5 C 30 6, 52 6.2, 74 7" initial={live ? { pathLength: 0 } : false} animate={{ pathLength: 1 }} transition={{ duration: base * 0.6, ease, delay: introDelay + 0.4 }} />
            </svg>
          </motion.div>
        )}

        <div className="relative max-w-full flex flex-col items-center">
          <NudgeFrame tone="secondary" delay={live ? introDelay : 0} className="px-[clamp(0.8rem,3vw,2.5rem)] py-[clamp(0.5rem,1.5vw,1.25rem)]">
            <div className="overflow-hidden pb-[0.15em] -mb-[0.15em]">
              <motion.h1
                initial={live ? { y: "105%" } : false}
                animate={{ y: "0%" }}
                transition={{ duration: base, ease, delay: introDelay + 0.2 }}
                style={{ fontSize: size }}
                className="whitespace-nowrap font-[family-name:var(--font-heading)] uppercase leading-[1]"
              >
                {title}
              </motion.h1>
            </div>
          </NudgeFrame>

          {/* Floating Notes Pills attached around title */}
          {notes.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              {notes.slice(0, 2).map((item, i) => (
                <motion.p
                  key={`${item}-${i}`}
                  {...pop(introDelay + 0.35 + i * 0.08, NOTE_SLOTS[i % NOTE_SLOTS.length].tilt)}
                  className={`rounded-full px-4 py-1.5 text-[length:var(--text-small)] font-medium leading-[1.3] text-foreground border border-border/50 shadow-sm ${NOTE_SLOTS[i % NOTE_SLOTS.length].tone}`}
                >
                  {item}
                </motion.p>
              ))}
            </div>
          )}
        </div>

        {status && (
          <motion.div {...rise(introDelay + 0.4)} className="mt-4 flex items-center gap-2">
            <div aria-hidden="true" className="size-3 shrink-0 rounded-full bg-secondary animate-pulse" />
            <p className="font-[family-name:var(--font-label)] text-[length:var(--text-small)] uppercase leading-[1.2] tracking-wider font-semibold">{status}</p>
          </motion.div>
        )}

        {/* Dedicated 3D MirrorStage Stage - Its own place in the flow, no text overlaying it! */}
        <motion.div
          {...rise(introDelay + 0.45)}
          className="relative w-full max-w-5xl my-6 sm:my-8 rounded-3xl overflow-hidden border border-border/40 bg-gradient-to-b from-background/80 to-background/40 shadow-2xl backdrop-blur-sm"
        >
          <MirrorStage
            model={frisbeeModel}
            glow="#7fd0ff"
            light={0.9}
            swing={40}
            tilt={4}
            className="h-[380px] sm:h-[480px] lg:h-[560px] w-full"
          />
        </motion.div>

        {/* Details, CTA & Badges Below 3D Stage */}
        {description && (
          <div className="max-w-[36rem] text-balance text-[length:var(--text-h3)] leading-[1.2] tracking-[-0.02em] font-medium">
            <p className="sr-only">{description}</p>
            {words.map((word, i) => {
              const start = wordStarts[i];
              const visible = Array.from(word).slice(0, Math.max(0, typed - start)).join("");
              const caret = live && typed < chars.length && typed >= start && typed <= start + Array.from(word).length;
              return (
                <div key={`${word}-${i}`} aria-hidden="true" className={`relative inline-block ${i < words.length - 1 ? "mr-[0.25em]" : ""}`}>
                  <div className="invisible">{word}</div>
                  <div className="absolute inset-0 flex whitespace-nowrap">
                    {visible}
                    {caret && <div className="ml-[0.05em] h-[1.05em] w-[2px] self-center bg-foreground" />}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* CTA Button */}
        {primaryButton && (
          <motion.div {...rise(introDelay + 0.6)} className="mt-6 sm:mt-8">
            <a href={primaryButton.href ?? "#"} className="btn-primary min-h-[3.5rem] gap-[0.75rem] py-[0.4rem] pl-[0.5rem] pr-[1.25rem] text-lg">
              <div aria-hidden="true" className="flex size-[2.5rem] shrink-0 items-center justify-center bg-accent p-[0.2rem] rounded-full">
                <div className="flex size-full items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                  <svg viewBox="0 0 20 20" className="size-[1rem]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square">
                    <path d="M4 5l5 5-5 5M11 5l5 5-5 5" />
                  </svg>
                </div>
              </div>
              <p className="btn-label font-bold">{primaryButton.text}</p>
            </a>
          </motion.div>
        )}

        {/* Social proof: Avatars & Tags */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          {avatars.length > 0 && (
            <motion.div {...rise(introDelay + 0.65)} className="flex items-center gap-2">
              <div className="flex -space-x-3">
                {avatars.slice(0, 3).map((avatar, i) => (
                  <div key={`${avatar.imageSrc}-${i}`} className="relative size-10 rounded-full border-2 border-background overflow-hidden shadow-sm">
                    <Media src={avatar.imageSrc} alt={avatar.imageAlt ?? ""} aria-hidden={!avatar.imageAlt} loading="eager" className="size-full object-cover" />
                  </div>
                ))}
              </div>
              <span className="font-[family-name:var(--font-label)] text-[length:var(--text-small)] uppercase text-muted-foreground font-medium">Clientes satisfechos</span>
            </motion.div>
          )}

          {tags.length > 0 && (
            <motion.div {...rise(introDelay + 0.7)} className="flex flex-wrap items-center justify-center gap-3">
              {tags.slice(0, 2).map((tag, i) => (
                <span
                  key={`${tag}-${i}`}
                  className={`whitespace-nowrap rounded-full border border-border px-4 py-1.5 font-[family-name:var(--font-label)] text-[length:var(--text-small)] font-semibold uppercase leading-none ${TAG_SLOTS[i % TAG_SLOTS.length].tone}`}
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroCanvasName;
