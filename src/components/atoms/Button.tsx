import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../utils/cn";

export type ButtonVariant = "accent" | "pill" | "ghost";

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
    href?: undefined;
  };

type RouterLinkProps = BaseProps & {
  to: string;
  href?: undefined;
  ariaLabel?: string;
};

type AnchorProps = BaseProps & {
  href: string;
  to?: undefined;
  target?: string;
  rel?: string;
  id?: string;
};

export type ButtonProps = NativeButtonProps | RouterLinkProps | AnchorProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  accent:
    "btn-accent inline-flex items-center gap-2 px-[22px] py-[11px] rounded-full bg-[var(--accent)] text-[#FCF6D4] text-[0.82rem] font-bold tracking-[0.05em] uppercase shadow-[0_10px_22px_rgba(168,85,74,0.25)] transition duration-200 hover:bg-[var(--accent-coral)] hover:text-[#141416] hover:-translate-y-0.5",
  pill:
    "back-pill group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] shadow-[var(--shadow-sm)] text-[0.84rem] font-semibold text-[var(--text-secondary)] shrink-0 transition hover:border-[var(--accent)] hover:text-[var(--accent)]",
  ghost: ""
};

export function Button(props: ButtonProps) {
  const { variant = "accent", className, children } = props;
  const classes = cn(VARIANT_CLASSES[variant], className);

  if ("to" in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={classes} aria-label={props.ariaLabel}>
        {children}
      </Link>
    );
  }

  if ("href" in props && props.href !== undefined) {
    return (
      <a
        id={props.id}
        href={props.href}
        target={props.target}
        rel={props.rel}
        className={classes}
      >
        {children}
      </a>
    );
  }

  const buttonProps: ButtonHTMLAttributes<HTMLButtonElement> = { ...props };
  delete (buttonProps as { variant?: ButtonVariant }).variant;
  delete buttonProps.className;
  delete buttonProps.children;

  const { type = "button", ...rest } = buttonProps;
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
