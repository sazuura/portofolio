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
  accent: "btn-accent",
  pill: "back-pill",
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
