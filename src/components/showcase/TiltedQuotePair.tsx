"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import NudgeHeader from "@/components/kit/NudgeHeader";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type TiltedQuotePairItem = {
  imageSrc: string;
  imageAlt?: string;
  title: string;
  text: string;
  meta?: string;
};

export type TiltedQuotePairProps = {
  note?: string;
  title?: string;
  description?: string;
  items?: TiltedQuotePairItem[];
  autoplay?: number;
  ariaLabel?: string;
  className?: string;
  tone?: string;
  descriptionClassName?: string;
};

const DEFAULT_ITEMS: TiltedQuotePairItem[] = [
  {
    title: "1. Sobrepeso por sedentarismo",
    text: "La falta de actividad física causa sobrepeso y aletargamiento. Frisbee Mágico motiva carreras intensas y saltos, quemando calorías y manteniendo el peso ideal de tu perro.",
    meta: "Solución: Ejercicio activo y control de peso",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NA6CgNascFZrSnMUfSoG5MYwIn/uploaded-1796691719359-vpxgiavb.jpg?_wi=1",
    imageAlt: "Perro descansando en su cama por sedentarismo",
  },
  {
    title: "2. Hiperactividad y exceso de energía",
    text: "Sin un juego estimulante acumulante mucha energía e inquietud. Su mecanismo 2 en 1 (pelota y disco volador) mantiene su mente alerta y canaliza su fuerza de forma saludable.",
    meta: "Solución: Liberación sana de energía",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NA6CgNascFZrSnMUfSoG5MYwIn/uploaded-1796692146471-85nwqkic.jpg?_wi=1",
    imageAlt: "Perro jugando con hiperactividad y liberando energía",
  },
  {
    title: "3. Soledad y aburrimiento en casa",
    text: "Quedarse solo durante el día provoca aburrimiento y tristeza. Su diseño dinámico despierta el instinto de juego autónomo e interactivo para mantenerse entretenido.",
    meta: "Solución: Entretenimiento constante",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NA6CgNascFZrSnMUfSoG5MYwIn/uploaded-1796693150506-t4ljpbj6.jpg?_wi=1",
    imageAlt: "Perro en casa combate la soledad y aburrimiento con juego",
  },
  {
    title: "4. Conducta destructiva y destrozos",
    text: "Morder muebles, ropa o calzado surge por estrés y aburrimiento. Este juguete de plástico ABS suave y flexible redirige la mordida hacia un objeto seguro.",
    meta: "Solución: Protección del hogar y mordida segura",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NA6CgNascFZrSnMUfSoG5MYwIn/uploaded-1796693487632-phyzefuu.jpg?_wi=1",
    imageAlt: "Perro evitando conducta destructiva jugando de forma segura",
  },
  {
    title: "5. Falta de estimulación mental",
    text: "Los juguetes comunes pierden el interés rápidamente. Al transformarse en pleno vuelo de disco a pelota saltarina, agudiza los reflejos y coordinación de tu mascota.",
    meta: "Solución: Reflejos y agilidad mental",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3NA6CgNascFZrSnMUfSoG5MYwIn/uploaded-1796757514154-6te4jwoz.jpg?_wi=1",
    imageAlt: "Perro ejercitando la mente y reflejos",
  },
];

const LEAVE_MS = 400;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const TiltedQuotePair = ({
  note = "Problemáticas que soluciona",
  title = "Problemas que resuelve",
  description = "Descubre cómo Frisbee Mágico transforma la salud, energía y bienestar de tu mascota.",
  items = DEFAULT_ITEMS,
  autoplay = 6,
  ariaLabel,
  className,
  tone = "accent",
  descriptionClassName,
}: TiltedQuotePairProps) => {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState<number[]>([]);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const [shown, setShown] = useState(false);
  const [reduced, setReduced] = useState(false);
  const count = items.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const root = rootRef.current;
    if (!root) return () => mq.removeEventListener("change", sync);
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setShown(true);
      },
      { threshold: 0.3 }
    );
    io.observe(root);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!leaving.length) return;
    const id = window.setTimeout(() => setLeaving([]), LEAVE_MS);
    return () => window.clearTimeout(id);
  }, [leaving]);

  const go = useCallback(
    (index: number) => {
      if (index === active) return;
      setLeaving((list) => [...list.filter((i) => i !== index && i !== active), active]);
      setActive(index);
    },
    [active]
  );

  useEffect(() => {
    if (!auto || !inView || reduced || count < 2) return;
    const id = window.setTimeout(() => go((active + 1) % count), autoplay * 1000);
    return () => window.clearTimeout(id);
  }, [active, auto, inView, reduced, autoplay, count, go]);

  const cardStyle = (index: number, delay: number) => {
    const status = index === active ? "active" : leaving.includes(index) ? "out" : "hidden";
    if (reduced) {
      return { opacity: status === "active" ? 1 : 0, zIndex: status === "active" ? 2 : 0, transition: "opacity 300ms ease-out" };
    }
    if (status === "active") {
      return {
        zIndex: 2,
        opacity: 1,
        transform: "none",
        transition: `transform 650ms ${EASE} ${delay}ms, opacity 450ms ${EASE} ${delay}ms`,
      };
    }
    if (status === "out") {
      return { zIndex: 1, opacity: 0, transform: "scale(0.8)", transition: `transform 300ms ${EASE}, opacity 300ms ease-out` };
    }
    return { zIndex: 0, opacity: 0, transform: `translateY(50%) scale(0.75) rotate(${index % 2 ? -5 : 5}deg)`, transition: "none" };
  };

  const revealStyle = (order: number) => ({
    opacity: shown || reduced ? 1 : 0,
    transform: shown || reduced ? "none" : "translateY(2.5rem)",
    transition: reduced ? "none" : `transform 1000ms cubic-bezier(0.16, 1, 0.3, 1) ${order * 125}ms, opacity 1000ms cubic-bezier(0.16, 1, 0.3, 1) ${order * 125}ms`,
  });

  const step = (offset: number) => {
    setAuto(false);
    go((active + offset + count) % count);
  };

  return (
    <section
      ref={rootRef}
      aria-label={ariaLabel ?? title ?? "Problemáticas y Soluciones"}
      className={cn("relative flex w-full flex-col items-center py-[var(--section-space)] text-foreground overflow-x-clip", className)}
    >
      <div className="w-[var(--container)] mx-auto flex flex-col items-center">
        {(note || title) && (
          <div style={revealStyle(0)} className="mb-[clamp(2rem,4vw,3.5rem)] text-center">
            <NudgeHeader note={note} title={title} description={description} tone={tone} descriptionClassName={descriptionClassName} />
          </div>
        )}

        <div className="relative flex min-h-[30rem] w-[21rem] items-start justify-center lg:min-h-[28rem] lg:w-auto lg:items-center">
          {/* Tilted Photo Card */}
          <div
            style={revealStyle(2)}
            className="pointer-events-none absolute left-0 top-0 h-[17rem] w-[17.5rem] rotate-[5deg] sm:h-[19rem] sm:w-[19.5rem] lg:relative lg:h-[25rem] lg:w-[22rem] lg:-rotate-[4deg]"
          >
            {items.map((item, index) => (
              <div
                key={index}
                aria-hidden={index !== active}
                style={cardStyle(index, 0)}
                className="absolute inset-0 overflow-hidden rounded-[var(--radius-card)] bg-muted ring-1 ring-border shadow-xl"
              >
                <Media
                  src={item.imageSrc}
                  alt={item.imageAlt ?? item.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Tilted Content Card */}
          <div
            style={revealStyle(3)}
            className="pointer-events-none absolute bottom-0 right-0 grid min-h-[15rem] w-[19.5rem] -rotate-[1deg] sm:w-[21rem] lg:relative lg:bottom-auto lg:right-auto lg:-ml-[5rem] lg:mt-[2rem] lg:min-h-[25rem] lg:w-[23rem] lg:rotate-[1.8deg]"
          >
            {items.map((item, index) => (
              <div
                key={index}
                aria-hidden={index !== active}
                style={cardStyle(index, 60)}
                className="relative flex flex-col items-start justify-center gap-[1rem] rounded-[var(--radius-card)] bg-card p-[1.5rem] sm:p-[1.75rem] text-left text-card-foreground shadow-2xl ring-1 ring-border [grid-area:1/1]"
              >
                {item.meta && (
                  <span className="inline-block rounded-full bg-secondary/15 px-[0.75rem] py-[0.25rem] font-[family-name:var(--font-label)] text-[length:var(--text-small)] uppercase text-secondary font-medium">
                    {item.meta}
                  </span>
                )}
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-semibold leading-[1.1] tracking-tight text-foreground">
                  {item.title}
                </h3>
                <p className="text-[length:var(--text-body)] leading-[1.5] text-muted-foreground text-balance">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Controls */}
        <div style={revealStyle(4)} className="relative z-10 mt-[2.5rem] flex items-center justify-center gap-[0.75rem]">
          <button
            type="button"
            aria-label="Anterior problemática"
            onClick={() => step(-1)}
            className="flex size-[2.75rem] cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors duration-300 hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <ArrowLeft aria-hidden="true" className="size-[1.2rem]" strokeWidth={2} />
          </button>
          <div className="flex items-center gap-[0.35rem] px-[0.5rem]">
            {items.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Ver diapositiva ${index + 1}`}
                onClick={() => {
                  setAuto(false);
                  go(index);
                }}
                className={cn(
                  "size-[0.5rem] rounded-full transition-all duration-300 cursor-pointer",
                  index === active ? "w-[1.25rem] bg-primary" : "bg-muted-foreground/40 hover:bg-muted-foreground"
                )}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Siguiente problemática"
            onClick={() => step(1)}
            className="flex size-[2.75rem] cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors duration-300 hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <ArrowRight aria-hidden="true" className="size-[1.2rem]" strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default TiltedQuotePair;
