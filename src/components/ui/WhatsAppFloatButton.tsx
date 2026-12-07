import { motion } from "motion/react";

type WhatsAppFloatButtonProps = {
  phone?: string;
  message?: string;
};

export default function WhatsAppFloatButton({
  phone = "[NÚMERO]",
  message = "Hola, quiero info de la pelota frisbee",
}: WhatsAppFloatButtonProps) {
  const encodedMsg = encodeURIComponent(message);
  const waUrl = `https://wa.me/${phone.replace(/[^0-9]/g, "") || "[NÚMERO]"}?text=${encodedMsg}`;

  return (
    <motion.a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-[7rem] right-4 lg:bottom-6 lg:right-6 z-40 flex items-center gap-2 bg-[#25D366] text-white p-3 lg:px-4 lg:py-3 rounded-full shadow-xl hover:shadow-2xl transition-shadow cursor-pointer group"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-6 lg:size-7 fill-current shrink-0"
        aria-hidden="true"
      >
        <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984 0 1.763.459 3.486 1.332 5.006L2 22l5.127-1.343c1.472.802 3.136 1.226 4.881 1.227h.004c5.505 0 9.988-4.478 9.989-9.985 0-2.668-1.039-5.176-2.926-7.062A9.924 9.924 0 0 0 12.012 2zm0 18.257h-.003c-1.494 0-2.96-.401-4.24-1.159l-.305-.181-3.149.824.84-3.068-.198-.315a8.307 8.307 0 0 1-1.275-4.357c.001-4.577 3.725-8.301 8.304-8.301 2.217 0 4.301.864 5.868 2.432A8.254 8.254 0 0 1 20.3 11.984c-.001 4.578-3.725 8.301-8.288 8.301zm4.551-6.223c-.25-.125-1.477-.729-1.706-.812-.228-.083-.395-.125-.561.125-.167.25-.646.812-.792.979-.146.167-.292.188-.542.063-.25-.125-1.055-.389-2.01-1.24-.743-.662-1.245-1.48-1.391-1.73-.146-.25-.016-.385.109-.509.113-.113.25-.292.375-.438.125-.146.167-.25.25-.417.083-.167.042-.313-.021-.438-.063-.125-.562-1.354-.77-1.854-.202-.488-.408-.422-.561-.43-.146-.007-.313-.008-.479-.008-.167 0-.438.063-.667.313s-.875.854-.875 2.083c0 1.229.896 2.417 1.021 2.583.125.167 1.763 2.693 4.272 3.777.597.258 1.063.412 1.426.528.599.19 1.144.163 1.575.099.48-.071 1.477-.604 1.686-1.188.209-.583.209-1.083.146-1.188-.063-.104-.229-.167-.479-.292z" />
      </svg>
      <span className="hidden sm:inline font-[family-name:var(--font-label)] text-xs font-semibold tracking-wide uppercase pr-1">
        WhatsApp
      </span>
      {/* Pulse ring indicator */}
      <span className="absolute -top-1 -right-1 flex size-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75"></span>
        <span className="relative inline-flex size-3 rounded-full bg-accent"></span>
      </span>
    </motion.a>
  );
}

