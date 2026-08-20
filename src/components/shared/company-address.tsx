import { CONTACT_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface CompanyAddressProps {
  variant?: "default" | "muted" | "footer";
  className?: string;
}

export function CompanyAddress({
  variant = "default",
  className,
}: CompanyAddressProps) {
  const isFooter = variant === "footer";
  const isMuted = variant === "muted";

  return (
    <div className={cn("leading-relaxed", className)}>
      <p
        className={cn(
          "break-words text-sm leading-snug font-medium sm:text-base",
          isFooter || isMuted ? "text-slate-300" : "text-white"
        )}
      >
        {CONTACT_INFO.companyName}
      </p>
      <p
        className={cn(
          "mt-1 break-words leading-relaxed",
          isFooter || isMuted ? "text-sm text-slate-400" : "text-slate-300"
        )}
      >
        {CONTACT_INFO.address}
      </p>
    </div>
  );
}
