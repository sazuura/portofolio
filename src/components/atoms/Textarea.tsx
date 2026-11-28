import type { TextareaHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  label: string;
  error?: string;
}

export function Textarea({ id, label, error, className, required, ...rest }: TextareaProps) {
  return (
    <div className="flex flex-col gap-[5px]">
      <label htmlFor={id} className="text-[0.78rem] font-semibold text-[var(--ink)]">
        {label}
        {required && (
          <span className="text-[var(--accent)] ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <textarea
        id={id}
        className={cn(
          "w-full min-h-[120px] resize-y px-[13px] py-[10px] rounded-[10px] border border-[var(--border)] bg-[var(--bg-page)] text-[var(--ink)] text-[0.88rem] focus:outline-none focus:border-[var(--accent)] transition-colors",
          className
        )}
        aria-invalid={Boolean(error)}
        required={required}
        {...rest}
      />
      {error && (
        <span className="text-[0.74rem] font-semibold text-[var(--accent)]" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}
