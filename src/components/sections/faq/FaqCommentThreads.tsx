import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import NudgeHeader from "@/components/kit/NudgeHeader";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Question = { title: string; description: string; reactions?: number };

type FaqCommentThreadsProps = {
  note?: string;
  title?: string;
  description?: string;
  headerLabel?: string;
  askerLabel?: string;
  avatarSrc?: string;
  avatarAlt?: string;
  items?: Question[];
  ariaLabel?: string;
  className?: string;
};

const AVATARS = [
  "bg-secondary text-secondary-foreground",
  "bg-[var(--tint-3)] text-secondary-foreground",
  "bg-[var(--tint-1)] text-secondary-foreground",
  "bg-accent text-accent-foreground",
];

const CHIPS = [
  "border-secondary bg-secondary/15 text-secondary",
  "border-[var(--tint-3)] bg-[var(--tint-3)]/15 text-[var(--tint-3)]",
  "border-[var(--tint-1)] bg-[var(--tint-1)]/15 text-[var(--tint-1)]",
  "border-accent bg-accent/15 text-accent",
];

const DEFAULT_ITEMS: Question[] = [
  {
    title: "¿Es resistente para cualquier perro?",
    description: "Está fabricado en plástico ABS suave y flexible con resorte interno. Úsala siempre con supervisión.",
    reactions: 5,
  },
  {
    title: "¿Cuáles son las medidas del juguete?",
    description: "Mide aproximadamente 17 cm de diámetro como pelota y 23 cm como disco frisbee.",
    reactions: 3,
  },
  {
    title: "¿Cuánto tarda el envío y entrega?",
    description: "El tiempo estimado de despacho y entrega es de 24 a 48 horas a todo Chile.",
    reactions: 4,
  },
  {
    title: "¿Qué garantía tiene mi compra?",
    description: "Garantía de satisfacción de 30 días. Contamos con pago seguro y número de seguimiento para tu tranquilidad.",
    reactions: 2,
  },
  {
    title: "¿Cómo funciona el sistema 2 en 1?",
    description: "Se aplasta al presionar la superficie, se lanza como disco volador y se transforma en pelota en pleno vuelo.",
    reactions: 6,
  },
];

const FaqCommentThreads = ({
  note = "Preguntas Frecuentes",
  title = "Antes de comprar",
  description,
  headerLabel = "Pregunta",
  askerLabel = "Verificado",
  avatarSrc = "https://img.b2bpic.net/free-photo/side-view-smiling-young-man-having-fun-with-his-dog-garden_23-2147902075.jpg",
  avatarAlt = "Side view of a smiling young man having fun with his dog in garden",
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: FaqCommentThreadsProps) => {
  const reduce = useReducedMotion();
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggleAccordion = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section aria-label={ariaLabel ?? title ?? "FAQ"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)] max-w-[52rem]">
        <NudgeHeader note={note} title={title} description={description} />

        <div className="mt-[clamp(2rem,4vw,3.5rem)] flex flex-col gap-3.5">
          {items.map((item, index) => {
            const tone = index % AVATARS.length;
            const isOpen = openIndices.includes(index);

            return (
              <motion.div
                key={`${item.title}-${index}`}
                initial="hidden"
                whileInView="shown"
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                variants={{
                  hidden: { y: 20, opacity: 0 },
                  shown: { y: 0, opacity: 1, transition: reduce ? { duration: 0 } : { duration: 0.4, delay: index * 0.05 } },
                }}
                className={cn(
                  "flex flex-col rounded-[var(--radius-card)] bg-card border transition-all overflow-hidden shadow-sm",
                  isOpen ? "border-accent ring-1 ring-accent/40" : "border-border hover:border-border/80"
                )}
              >
                {/* Accordion Header Button */}
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-3.5 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div aria-hidden="true" className={`flex size-9 shrink-0 items-center justify-center font-[family-name:var(--font-label)] text-xs font-bold uppercase ${AVATARS[tone]}`}>
                      Q{index + 1}
                    </div>

                    <div className="flex flex-col min-w-0">
                      <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                        <span className="font-[family-name:var(--font-label)] text-[0.7rem] uppercase tracking-wider text-accent font-semibold">
                          {headerLabel} #{index + 1}
                        </span>
                        <span className="text-muted-foreground/40">•</span>
                        <span className="font-[family-name:var(--font-label)] text-[0.7rem] uppercase text-muted-foreground">
                          {askerLabel}
                        </span>
                        {item.reactions && (
                          <div className={`flex items-center gap-1 border px-1.5 py-0.2 rounded text-[0.65rem] font-[family-name:var(--font-label)] uppercase font-bold ${CHIPS[tone]}`}>
                            <span>★</span>
                            <span>{item.reactions}</span>
                          </div>
                        )}
                      </div>
                      <h3 className="font-[family-name:var(--font-body)] text-[length:max(var(--text-body-lg),1.125rem)] font-medium leading-[1.3] text-foreground">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  {/* Accordion Expand Icon */}
                  <div className="shrink-0 pt-1 text-muted-foreground">
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25 }}
                      className="size-6 flex items-center justify-center bg-background border border-border"
                    >
                      <svg viewBox="0 0 16 16" className="size-3.5 fill-current" aria-hidden="true">
                        <path d="M3.72 5.72a.75.75 0 0 1 1.06 0L8 8.94l3.22-3.22a.75.75 0 1 1 1.06 1.06l-3.75 3.75a.75.75 0 0 1-1.06 0L3.72 6.78a.75.75 0 0 1 0-1.06z" />
                      </svg>
                    </motion.div>
                  </div>
                </button>

                {/* Accordion Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] }}
                    >
                      <div className="px-4 pb-5 sm:px-5 sm:pb-6 pt-2 border-t border-border/40 flex items-start gap-3 bg-background/30">
                        <Media
                          src={avatarSrc}
                          alt={avatarAlt}
                          loading="lazy"
                          decoding="async"
                          className="size-8 shrink-0 rounded-full object-cover mt-1 border border-border"
                        />
                        <div className="flex-1 text-[length:var(--text-body)] leading-[1.5] text-muted-foreground bg-card p-3.5 border border-border/60">
                          {item.description}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FaqCommentThreads;

