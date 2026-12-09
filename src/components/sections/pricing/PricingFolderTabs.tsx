import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import NudgeHeader from "@/components/kit/NudgeHeader";
import DepthTiltCard from "@/components/library/effects/DepthTiltCard";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Plan = {
  label?: string;
  title: string;
  price: string;
  period?: string;
  description?: string;
  badge?: string;
  featured?: boolean;
  features?: string[];
  button?: { text: string; href?: string };
};

type PricingFolderTabsProps = {
  note?: string;
  title?: string;
  description?: string;
  items?: Plan[];
  ariaLabel?: string;
  className?: string;
};

const BULLETS = ["bg-secondary", "bg-[var(--tint-1)]", "bg-[var(--tint-3)]", "bg-accent"];

const DEFAULT_ITEMS: Plan[] = [
  {
    label: "1 Unidad",
    title: "1 Frisbee Mágico",
    price: "$24.990",
    period: "CLP",
    description: "Precio normal $29.990",
    features: ["Azul con amarillo", "Envío a todo Chile", "100% Garantizado"],
    button: { text: "Comprar 1 unidad", href: "#contact?pack=pack1" },
  },
  {
    label: "Pack 2",
    title: "2 Frisbees Mágicos",
    price: "$44.990",
    period: "CLP",
    description: "El pack más vendido para tu mascota",
    badge: "🔥 MÁS VENDIDO",
    featured: true,
    features: ["2 Frisbees Azul/Amarillo", "Envío prioritario a Chile", "Ahorro inmediato de $14.990"],
    button: { text: "Comprar Pack 2", href: "#contact?pack=pack2" },
  },
  {
    label: "Pack 3",
    title: "3 Frisbees Mágicos",
    price: "$59.990",
    period: "CLP",
    description: "El mayor descuento para regalar",
    badge: "🎁 MÁXIMO AHORRO",
    features: ["3 Frisbees Azul/Amarillo", "Envío gratis a todo Chile", "Máximo ahorro familiar"],
    button: { text: "Comprar Pack 3", href: "#contact?pack=pack3" },
  },
];

const PlanCard = ({
  plan,
  index,
  isSelected,
  onSelect,
}: {
  plan: Plan;
  index: number;
  isSelected?: boolean;
  onSelect?: () => void;
}) => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [touch, setTouch] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [7, -7]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [index % 2 === 0 ? -4 : 4, index % 2 === 0 ? 4 : -4]);

  const isFeatured = plan.featured || index === 1;

  useEffect(() => {
    setTouch(!window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  const scrollTilt = touch && !reduce;

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      style={scrollTilt ? { rotateX, rotateY, transformPerspective: 900 } : undefined}
      className="h-full relative"
      onClick={onSelect}
    >
      <DepthTiltCard maxTilt={8} className="h-full">
        <div
          className={cn(
            "flex h-full flex-col transition-all duration-300 rounded-[var(--radius-card)]",
            isFeatured ? "ring-2 ring-accent shadow-2xl scale-[1.02] lg:scale-105 z-10" : "ring-1 ring-border/80",
            isSelected ? "ring-2 ring-secondary" : ""
          )}
        >
          {/* Tab label header */}
          <div className="flex items-center justify-between">
            <motion.div
              variants={{ hidden: { scale: 0.6, rotate: -8, opacity: 0 }, shown: { scale: 1, rotate: 0, opacity: 1 } }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 17, delay: index * 0.06 }}
              className="ml-[clamp(1rem,2vw,1.75rem)] w-fit origin-bottom"
            >
              <div
                className={cn(
                  "flex h-[2.5rem] items-center gap-[0.5rem] px-[1.75rem] text-background [clip-path:polygon(0_100%,1.25rem_0,calc(100%-1.25rem)_0,100%_100%)]",
                  isFeatured ? "bg-accent text-accent-foreground font-bold" : "bg-foreground text-background"
                )}
              >
                <div aria-hidden="true" className="size-[0.5rem] bg-current" />
                <p className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase leading-none font-bold">
                  {plan.label ?? `Pack ${String(index + 1)}`}
                </p>
              </div>
            </motion.div>

            {(plan.badge || isFeatured) && (
              <span className="mr-3 mb-1 px-3 py-1 bg-accent text-accent-foreground font-mono text-[0.75rem] font-extrabold uppercase tracking-wider rounded-full shadow-md animate-pulse">
                {plan.badge || "🔥 MÁS VENDIDO"}
              </span>
            )}
          </div>

          <div className="flex grow flex-col bg-card p-[clamp(1.25rem,2.4vw,2rem)] text-card-foreground rounded-b-[var(--radius-card)]">
            <h3 className="font-[family-name:var(--font-body)] text-[length:var(--text-h3)] font-medium leading-[1.1] [overflow-wrap:break-word]">
              {plan.title}
            </h3>
            <div className="mt-[1rem] flex flex-wrap items-baseline gap-x-[0.4rem]">
              <p className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-h3)] font-bold leading-[1.1] text-accent">
                {plan.price}
              </p>
              {plan.period && (
                <p className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-small)] uppercase text-muted-foreground font-medium">
                  {plan.period}
                </p>
              )}
            </div>
            {plan.description && (
              <p className="mt-[0.75rem] text-[length:var(--text-body)] leading-[1.45] text-balance text-muted-foreground">
                {plan.description}
              </p>
            )}
            <div aria-hidden="true" className="my-[1.25rem] h-px w-full bg-input/50" />
            <ul className="flex grow flex-col gap-[0.65rem]">
              {(plan.features ?? []).map((feature, featureIndex) => (
                <li key={featureIndex} className="flex items-start gap-[0.65rem]">
                  <div aria-hidden="true" className={`mt-[0.45em] size-[0.55rem] shrink-0 rounded-full ${BULLETS[featureIndex % BULLETS.length]}`} />
                  <p className="text-[length:var(--text-body)] leading-[1.45]">{feature}</p>
                </li>
              ))}
            </ul>

            {plan.button && (
              <div className="mt-[1.75rem] flex flex-col gap-3">
                <a
                  href={plan.button.href ?? "#contact"}
                  className={cn("btn-primary w-full shadow-lg text-center font-bold", isFeatured ? "bg-accent text-accent-foreground" : "")}
                >
                  <p className="btn-label">{plan.button.text}</p>
                </a>

                {/* Trust Badges under buy button */}
                <div className="flex items-center justify-center gap-1.5 text-[0.7rem] font-[family-name:var(--font-label)] text-muted-foreground text-center pt-1.5 border-t border-border/40 uppercase">
                  <span>🔒 Pago seguro</span>
                  <span>·</span>
                  <span>🚚 Seguimiento del pedido</span>
                  <span>·</span>
                  <span>✅ Garantía</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </DepthTiltCard>
    </motion.div>
  );
};

const PricingFolderTabs = ({
  note = "Oferta de Navidad",
  title = "Elige tu pack",
  description,
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}: PricingFolderTabsProps) => {
  const [selectedIndex, setSelectedIndex] = useState(1); // Default select Pack 2 (Más vendido)

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <NudgeHeader note={note} title={title} description={description} />

        {/* Quick selector buttons for mobile */}
        <div className="mt-8 flex justify-center gap-2 sm:hidden px-2">
          {items.map((item, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={cn(
                "flex-1 py-2 px-2 text-xs font-[family-name:var(--font-label)] font-bold rounded-lg border transition-all text-center",
                selectedIndex === idx
                  ? "bg-accent text-accent-foreground border-accent shadow-md"
                  : "bg-card text-muted-foreground border-border"
              )}
            >
              {item.label ?? `Pack ${idx + 1}`}
              {idx === 1 && " 🔥"}
            </button>
          ))}
        </div>

        <div
          className={cn(
            "mx-auto mt-[clamp(2rem,5vw,4.5rem)] grid grid-cols-1 gap-[clamp(2rem,3vw,2.5rem)] lg:gap-[var(--gap)]",
            items.length === 1 ? "max-w-[30rem]" : items.length === 2 || items.length === 4 ? "lg:grid-cols-2" : "lg:grid-cols-3",
          )}
        >
          {items.map((plan, index) => (
            <PlanCard
              key={index}
              plan={plan}
              index={index}
              isSelected={selectedIndex === index}
              onSelect={() => setSelectedIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingFolderTabs;
