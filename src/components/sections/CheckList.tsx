import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function CheckList({
  items,
  tone = "light",
  className,
}: {
  items: readonly string[];
  tone?: "light" | "dark" | "sun";
  className?: string;
}) {
  const icon = { light: "text-brand-500", dark: "text-brand-300", sun: "text-sun-500" }[tone];
  const text = tone === "dark" ? "text-navy-50" : "text-navy-900";
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item) => (
        <li key={item} className={cn("flex items-start gap-3 text-[15px]", text)}>
          <CheckCircle2 className={cn("mt-0.5 size-5 shrink-0", icon)} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
