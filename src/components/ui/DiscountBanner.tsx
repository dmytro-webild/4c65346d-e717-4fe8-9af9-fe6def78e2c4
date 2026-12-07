import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

type DiscountBannerProps = {
  code?: string;
  discountText?: string;
};

export default function DiscountBanner({
  code = "NAVIDAD10",
  discountText = "🎁 ¡Descuento de Navidad! Consigue un 10% OFF EXTRA hoy:",
}: DiscountBannerProps) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (dismissed) return;

    // Trigger after 15 seconds
    const timer = setTimeout(() => {
      setVisible(true);
    }, 15000);

    // Or trigger on scroll past 300px
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [dismissed]);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleClose = () => {
    setVisible(false);
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      {visible && !dismissed && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="fixed top-16 right-3 left-3 sm:left-auto sm:right-6 sm:max-w-sm z-30 bg-card/95 backdrop-blur-md border border-border rounded-[var(--radius-card)] p-4 shadow-2xl flex flex-col gap-3 text-card-foreground"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="text-[length:var(--text-body)] font-[family-name:var(--font-body)] leading-snug">
              {discountText}
            </p>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Cerrar banner"
              className="text-muted-foreground hover:text-foreground p-1 shrink-0 rounded hover:bg-muted/30 transition-colors"
            >
              <svg viewBox="0 0 16 16" className="size-4 fill-current">
                <path d="M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.75.75 0 1 1 1.06 1.06L9.06 8l3.22 3.22a.75.75 0 1 1-1.06 1.06L8 9.06l-3.22 3.22a.75.75 0 0 1-1.06-1.06L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06z" />
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-[family-name:var(--font-label)] bg-accent/20 border border-accent/40 text-accent font-bold px-2.5 py-1.5 text-xs tracking-wider uppercase flex-1 text-center select-all">
              {code}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="btn-secondary min-h-[2.25rem] px-3 text-xs py-1"
            >
              <span className="btn-label">{copied ? "¡Copiado!" : "Copiar"}</span>
            </button>
            <a
              href="#pricing"
              onClick={() => setVisible(false)}
              className="btn-primary min-h-[2.25rem] px-3 text-xs py-1"
            >
              <span className="btn-label">Usar 🎁</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

