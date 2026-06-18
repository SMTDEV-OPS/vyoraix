"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { scrollToSection } from "@/hooks/use-active-section";

interface CtaButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  size?: "default" | "lg";
  className?: string;
  onClick?: () => void;
}

export function CtaButton({
  children,
  href,
  variant = "primary",
  size = "lg",
  className,
  onClick,
}: CtaButtonProps) {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (href) {
      scrollToSection(href);
    }
  };

  if (variant === "primary") {
    return (
      <Button
        size={size}
        onClick={handleClick}
        className={cn(
          "h-12 rounded-xl bg-vyora-blue px-8 text-base font-semibold text-white shadow-lg transition-all hover:bg-vyora-blue-bright hover:glow-blue-sm",
          className
        )}
      >
        {children}
      </Button>
    );
  }

  return (
    <Button
      variant="outline"
      size={size}
      onClick={handleClick}
      className={cn(
        "h-12 rounded-xl border-white/20 bg-white/5 px-8 text-base font-semibold text-white backdrop-blur-sm transition-all hover:border-vyora-blue-bright/50 hover:bg-white/10",
        className
      )}
    >
      {children}
    </Button>
  );
}
