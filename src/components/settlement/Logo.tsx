import mark from "@/assets/ai-siri-mark.jpeg.asset.json";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export function Logo({ className, size = 40, showText = true }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <img
        src={mark.url}
        alt="Apple Intelligence and Siri Settlement emblem"
        width={size}
        height={size}
        className="rounded-[22%] shadow-soft"
        style={{ width: size, height: size }}
      />
      {showText && (
        <span className="flex flex-col leading-tight">
          <span className="text-[0.95rem] font-semibold text-foreground">
            Apple Intelligence &amp; Siri
          </span>
          <span className="text-xs font-medium text-muted-foreground">
            Class Action Settlement
          </span>
        </span>
      )}
    </div>
  );
}
