import Image from "next/image";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  size?: "sm" | "md";
};

const sizeClasses = {
  sm: "h-12 w-12 rounded-2xl p-1.5",
  md: "h-14 w-14 rounded-[1.1rem] p-1.5",
} as const;

export default function BrandLogo({
  className,
  imageClassName,
  priority = false,
  size = "sm",
}: BrandLogoProps) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden border border-slate-200/80 bg-white shadow-[0_14px_30px_rgba(8,25,58,0.1)]",
        sizeClasses[size],
        className
      )}
    >
      <Image
        alt="Brothers Automobiles logo"
        className={cn("object-contain", imageClassName)}
        fill
        priority={priority}
        sizes={size === "md" ? "56px" : "48px"}
        src="/logo.png"
      />
    </span>
  );
}
