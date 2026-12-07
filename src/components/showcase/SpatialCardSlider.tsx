"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useFullBleed } from "@/components/kit/useFullBleed";
import Media from "@/components/kit/Media";
import { ChevronLeft, ChevronRight } from "lucide-react";

gsap.registerPlugin(CustomEase);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type SpatialCardItem = {
  title: string;
  description?: string;
  imageSrc: string;
  imageAlt?: string;
  tags?: string[];
  href?: string;
  linkText?: string;
};

export type SpatialCardSliderProps = {
  items: SpatialCardItem[];
  curve?: number;
  autoplay?: number;
  prevLabel?: string;
  nextLabel?: string;
  ariaLabel?: string;
  className?: string;
};

const EASE = CustomEase.create("spatial-card-slider", "M0,0 C0.25,0.1 0,1 1,1");
const MIN_CARDS = 7;

const wrap = (value: number, size: number) => ((value % size) + size) % size;

const SpatialCardSlider = ({
  items,
  curve = 30,
  autoplay = 0,
  prevLabel = "Anterior",
  nextLabel = "Siguiente",
  ariaLabel = "Carrusel 3D de fotos",
  className,
}: SpatialCardSliderProps) => {
  const bleedRef = useRef<HTMLDivElement>(null);
  useFullBleed(bleedRef);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const goRef = useRef<(delta: number) => void>(() => {});
  const goToRef = useRef<(index: number) => void>(() => {});
  const [active, setActive] = useState(0);
  const total = items.length;
  const count = total ? total * Math.ceil(MIN_CARDS / total) : 0;
  const cards = Array.from({ length: count }, (_, i) => items[i % total]);

  useEffect(() => {
    const stage = stageRef.current;
    const els = cardRefs.current.slice(0, count).filter((el): el is HTMLDivElement => !!el);
    if (!stage || !els.length) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const state = { pos: 0 };
    let width = 0;
    let radius = 0;
    let step = 0;
    let shown = -1;
    let visible = false;
    const drag = { on: false, x: 0, start: 0, lx: 0, lt: 0, v: 0 };

    const measure = () => {
      width = els[0].offsetWidth;
      const gap = width * 0.08;
      step = ((window.matchMedia("(max-width: 767px)").matches ? curve * 1.5 : curve) * Math.PI) / 180;
      radius = (width + gap) / (2 * Math.sin(step / 2));
    };

    const render = () => {
      els.forEach((el, i) => {
        let offset = wrap(i - state.pos, count);
        if (offset > count / 2) offset -= count;
        const angle = offset * step;
        const fade = Math.min(Math.max(3 - Math.abs(offset), 0), 1);
        el.style.transform = `translate3d(${(Math.sin(angle) * radius).toFixed(2)}px, 0, ${((1 - Math.cos(angle)) * radius).toFixed(2)}px) rotateY(${((-angle * 180) / Math.PI).toFixed(3)}deg)`;
        el.style.opacity = fade.toFixed(3);
        el.style.visibility = fade > 0 ? "visible" : "hidden";
        el.style.zIndex = String(100 - Math.round(Math.abs(offset) * 10));
      });
      const now = wrap(Math.round(state.pos), total);
      if (now !== shown) {
        shown = now;
        setActive(now);
      }
    };

    let target = 0;
    const tweenTo = (next: number, duration: number) => {
      target = next;
      gsap.killTweensOf(state);
      gsap.to(state, { pos: next, duration: reduce ? 0 : duration, ease: EASE, onUpdate: render });
    };

    goRef.current = (delta) => tweenTo((drag.on ? Math.round(state.pos) : target) + delta, 1);
    goToRef.current = (index) => {
      const base = drag.on ? Math.round(state.pos) : target;
      let delta = wrap(index - base, total);
      if (delta > total / 2) delta -= total;
      tweenTo(base + delta, 1);
    };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      gsap.killTweensOf(state);
      stage.setPointerCapture(event.pointerId);
      drag.on = true;
      drag.x = drag.lx = event.clientX;
      drag.start = state.pos;
      drag.lt = performance.now();
      drag.v = 0;
      stage.dataset.dragging = "true";
    };
    const onMove = (event: PointerEvent) => {
      if (!drag.on) return;
      const now = performance.now();
      const dt = Math.max(now - drag.lt, 1);
      drag.v = drag.v * 0.6 + ((event.clientX - drag.lx) / dt) * 0.4;
      drag.lx = event.clientX;
      drag.lt = now;
      state.pos = drag.start - (event.clientX - drag.x) / (width * 1.08);
      render();
    };
    const onUp = () => {
      if (!drag.on) return;
      drag.on = false;
      stage.dataset.dragging = "false";
      const fling = performance.now() - drag.lt < 100 ? (-drag.v * 260) / (width * 1.08) : 0;
      tweenTo(Math.round(state.pos + Math.max(Math.min(fling, 3), -3)), 0.9);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    const resize = new ResizeObserver(() => {
      measure();
      render();
    });
    const timer =
      autoplay > 0 && !reduce
        ? window.setInterval(() => {
            if (visible && !drag.on && !gsap.isTweening(state) && !document.hidden) goRef.current(1);
          }, autoplay * 1000)
        : 0;

    measure();
    render();
    observer.observe(stage);
    resize.observe(els[0]);
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("pointercancel", onUp);

    return () => {
      window.clearInterval(timer);
      gsap.killTweensOf(state);
      observer.disconnect();
      resize.disconnect();
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
    };
  }, [count, total, curve, autoplay]);

  return (
    <div ref={bleedRef} className="relative mx-[calc(50%-50vw+var(--sbw,0px)/2)] w-[calc(100vw-var(--sbw,0px))] max-w-none">
      <section aria-roledescription="carousel" aria-label={ariaLabel} className={cn("flex w-full flex-col items-center gap-[clamp(1.5rem,4svh,2.5rem)] overflow-x-clip py-4", className)}>
        <div
          ref={stageRef}
          data-demo-stage
          data-dragging="false"
          className="grid w-full cursor-grab touch-pan-y select-none place-items-center [perspective:120em] data-[dragging=true]:cursor-grabbing"
        >
          {cards.map((item, i) => (
            <div
              key={i}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              aria-hidden={i % total !== active || i >= total ? true : undefined}
              className="flex w-[15.5rem] md:w-[20rem] flex-col gap-[0.875rem] rounded-[var(--radius-card)] bg-card border border-border/70 p-[0.75rem] pb-[1.25rem] text-card-foreground shadow-2xl will-change-transform [grid-area:1/1]"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-[calc(var(--radius-card)-0.25rem)] bg-muted">
                <Media
                  src={item.imageSrc}
                  alt={item.imageAlt ?? item.title}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div data-effect-copy className="flex flex-col gap-[0.375rem] px-[0.375rem] text-left">
                <h3 className="w-full font-[family-name:var(--font-heading)] text-[length:max(var(--text-body-lg),1.125rem)] uppercase leading-[1.1] text-foreground tracking-tight">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="font-sans text-[length:var(--text-small)] leading-[1.45] text-muted-foreground line-clamp-3">
                    {item.description}
                  </p>
                )}
                {item.tags && item.tags.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {item.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="font-[family-name:var(--font-label)] text-[0.75rem] font-medium uppercase tracking-wider text-muted-foreground bg-muted/80 px-2 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                {item.href && (
                  <a href={item.href} className="btn-link mt-2 text-[length:var(--text-label)] self-start">
                    {item.linkText ?? "Ver ofertas"}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-[1.25rem]">
          <button
            type="button"
            onClick={() => goRef.current(-1)}
            aria-label={prevLabel}
            className="btn-secondary inline-flex h-10 cursor-pointer items-center justify-center rounded-[var(--radius-button,0rem)] px-[1.25rem] text-[0.85rem] font-medium"
          >
            <ChevronLeft className="size-4 mr-1" />
            <span className="btn-label">{prevLabel}</span>
          </button>
          <div className="flex items-center gap-[0.5rem]">
            {items.map((item, i) => (
              <button
                key={i}
                type="button"
                aria-label={item.title}
                aria-current={i === active ? true : undefined}
                onClick={() => goToRef.current(i)}
                className={cn(
                  "size-[0.5rem] cursor-pointer rounded-full transition-all duration-300",
                  i === active ? "bg-accent scale-125 w-4" : "bg-foreground/30 hover:bg-foreground/60"
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => goRef.current(1)}
            aria-label={nextLabel}
            className="btn-primary inline-flex h-10 cursor-pointer items-center justify-center rounded-[var(--radius-button,0rem)] px-[1.25rem] text-[0.85rem] font-medium"
          >
            <span className="btn-label">{nextLabel}</span>
            <ChevronRight className="size-4 ml-1" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default SpatialCardSlider;
