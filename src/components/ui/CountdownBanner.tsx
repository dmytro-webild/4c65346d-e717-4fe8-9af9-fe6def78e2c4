import { useState, useEffect } from "react";

type CountdownBannerProps = {
  targetDate?: string;
  label?: string;
};

export default function CountdownBanner({
  targetDate = "2026-12-25T23:59:59",
  label = "🎄 Oferta de Navidad finaliza en [FECHA Y HORA]:",
}: CountdownBannerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  useEffect(() => {
    const calculateTime = () => {
      const target = new Date(targetDate).getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0 || isNaN(target)) {
        // Fallback for demo/passed dates: display a fixed/rolling timer
        const future = now + 48 * 3600 * 1000 + 14 * 60 * 1000 + 32 * 1000;
        const diff = future - now;
        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const m = Math.floor((diff / 1000 / 60) % 60);
        const s = Math.floor((diff / 1000) % 60);
        setTimeLeft({
          days: String(d).padStart(2, "0"),
          hours: String(h).padStart(2, "0"),
          minutes: String(m).padStart(2, "0"),
          seconds: String(s).padStart(2, "0"),
        });
        return;
      }

      const d = Math.floor(difference / (1000 * 60 * 60 * 24));
      const h = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const m = Math.floor((difference / 1000 / 60) % 60);
      const s = Math.floor((difference / 1000) % 60);

      setTimeLeft({
        days: String(d).padStart(2, "0"),
        hours: String(h).padStart(2, "0"),
        minutes: String(m).padStart(2, "0"),
        seconds: String(s).padStart(2, "0"),
      });
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="w-full bg-secondary text-secondary-foreground py-1.5 px-3 text-center text-[length:var(--text-small)] font-[family-name:var(--font-label)] font-medium uppercase tracking-wider flex items-center justify-center gap-2 overflow-hidden shadow-sm">
      <span className="truncate">{label}</span>
      <div className="inline-flex items-center gap-1 font-[family-name:var(--font-label)] bg-background/25 px-2 py-0.5 text-[0.8rem] font-bold uppercase tracking-wider shrink-0 text-foreground">
        <span>{timeLeft.days}d</span>:
        <span>{timeLeft.hours}h</span>:
        <span>{timeLeft.minutes}m</span>:
        <span className="text-accent">{timeLeft.seconds}s</span>
      </div>
    </div>
  );
}

