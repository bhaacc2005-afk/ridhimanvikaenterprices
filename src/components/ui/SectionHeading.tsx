import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12",
        align === "center" && "text-center",
        className
      )}
    >
      <span className={cn("gold-accent mb-4", align === "center" && "mx-auto")} />
      <h2 className="text-3xl md:text-4xl font-bold text-navy mt-4 tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-text-muted text-lg max-w-2xl leading-relaxed mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}

