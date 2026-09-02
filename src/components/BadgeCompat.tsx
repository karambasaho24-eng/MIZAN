export function BadgeCompat({
  children,
  tone = "outline",
}: {
  children: React.ReactNode;
  tone?: "emerald" | "gold" | "outline";
}) {
  const tones = {
    emerald: "bg-mizan-primary text-white border-transparent",
    gold: "bg-mizan-gold-soft text-mizan-gold border-mizan-gold/30",
    outline: "bg-white text-mizan-primary border-mizan-border",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.72rem] font-medium whitespace-nowrap ${tones[tone]}`}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current opacity-60" />
      {children}
    </span>
  );
}
