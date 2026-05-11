type Props = { icon?: "om" | "diamond" | "lotus"; className?: string };

export default function OrnateDivider({ icon = "diamond", className = "" }: Props) {
  return (
    <div className={`flex items-center justify-center gap-4 my-8 ${className}`}>
      <span className="ornate-divider flex-1 max-w-[180px]" />
      <span className="text-gold text-2xl animate-shimmer">
        {icon === "om" && "ॐ"}
        {icon === "diamond" && "❖"}
        {icon === "lotus" && "✦"}
      </span>
      <span className="ornate-divider flex-1 max-w-[180px]" />
    </div>
  );
}
