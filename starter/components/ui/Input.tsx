"use client";

import * as React from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Input — brique mécanique fixe (label lié via id, aria-describedby,
 * état error/disabled). Le style vient des tokens CSS, jamais en dur ici.
 */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  /** Texte d'aide sous le champ, masqué si `error` est présent. */
  helperText?: string;
  /** Message d'erreur — bascule automatiquement le style et aria-invalid. */
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, helperText, error, id, required, ...props }, ref) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const helperId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-[var(--text-primary)]"
          >
            {label}
            {required && <span className="text-[var(--danger)] ml-0.5">*</span>}
          </label>
        )}

        <input
          ref={ref}
          id={inputId}
          required={required}
          aria-invalid={!!error || undefined}
          aria-describedby={error ? errorId : helperText ? helperId : undefined}
          className={cn(
            "h-9 w-full rounded-lg border bg-[var(--bg-surface)] px-3 text-sm text-[var(--text-primary)]",
            "placeholder:text-[var(--text-muted)] transition-colors duration-150",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1",
            "disabled:cursor-not-allowed disabled:opacity-50",
            error
              ? "border-[var(--danger)] focus-visible:ring-[var(--danger)]"
              : "border-[var(--border-default)] focus-visible:ring-[var(--brand-primary)]",
            className
          )}
          {...props}
        />

        {error ? (
          <p id={errorId} className="flex items-center gap-1 text-xs text-[var(--danger)]">
            <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
            {error}
          </p>
        ) : helperText ? (
          <p id={helperId} className="text-xs text-[var(--text-muted)]">
            {helperText}
          </p>
        ) : null}
      </div>
    );
  }
);
Input.displayName = "Input";
