"use client";

/**
 * <PasswordInput> — a password field with an eye button that shows or hides
 * what was typed (client component). The button sits on the end side,
 * so it moves to the left in Arabic.
 */
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { inputClassName } from "./input";

type PasswordInputProps = Omit<React.ComponentProps<"input">, "type"> & {
  /** aria-labels for the eye button, already translated */
  showLabel: string;
  hideLabel: string;
};

export function PasswordInput({ showLabel, hideLabel, className, ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={cn("relative", className)}>
      <input type={visible ? "text" : "password"} className={cn(inputClassName, "pe-13")} {...props} />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? hideLabel : showLabel}
        aria-pressed={visible}
        className="absolute end-0.5 top-0.5 grid size-11 place-items-center rounded-md text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        {visible ? <EyeOff className="size-[18px]" aria-hidden /> : <Eye className="size-[18px]" aria-hidden />}
      </button>
    </div>
  );
}
