import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

type MobileStickyBuyBarProps = {
  price?: string;
  packName?: string;
  targetHref?: string;
  buttonText?: string;
};

export default function MobileStickyBuyBar({
  price = "$44.990 CLP",
  packName = "Pack 2 (Más vendido)",
  targetHref = "#pricing",
  buttonText = "Comprar ahora",
}: MobileStickyBuyBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById("hero");
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        // Visible when hero bottom is above viewport (hero passed)
        setVisible(rect.bottom <= 100);
      } else {
        setVisible(window.scrollY > 400);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="fixed bottom-0 inset-x-0 z-40 bg-card/95 backdrop-blur-md border-t border-border px-3.5 py-2.5 shadow-2xl lg:hidden flex flex-col gap-2"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-col min-w-0">
              <span className="text-[0.7rem] font-[family-name:var(--font-label)] uppercase text-accent font-bold truncate">
                {packName}
              </span>
              <span className="text-[length:var(--text-body-lg)] font-[family-name:var(--font-label)] font-bold text-foreground">
                {price}
              </span>
            </div>
            <a
              href={targetHref}
              className="btn-primary min-h-[2.75rem] px-4 py-2 shrink-0 font-bold shadow-md active:scale-95 transition-transform"
            >
              <span className="btn-label flex items-center gap-1.5 text-xs tracking-wider">
                {buttonText} 🛒
              </span>
            </a>
          </div>

          {/* Trust badges block under buy button */}
          <div className="flex items-center justify-center gap-2 text-[0.68rem] font-[family-name:var(--font-label)] text-muted-foreground border-t border-border/40 pt-1.5 text-center truncate">
            <span>🔒 Pago seguro</span>
            <span>·</span>
            <span>🚚 Seguimiento del pedido</span>
            <span>·</span>
            <span>✅ Garantía</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

