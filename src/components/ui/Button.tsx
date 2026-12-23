import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "secondary" | "ghost";

type CommonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
    href?: never;
  };

type ButtonAsLink = CommonProps & {
  to: string;
  href?: never;
};

type ButtonAsAnchor = CommonProps & {
  href: string;
  to?: never;
};

type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

/** Shared button that can render as a button, router link, or external anchor. */
export function Button(props: ButtonProps) {
  const { children, variant = "primary", className } = props;
  const classes = [styles.button, styles[variant], className]
    .filter(Boolean)
    .join(" ");

  if ("to" in props && props.to) {
    return (
      <Link className={classes} to={props.to}>
        {children}
      </Link>
    );
  }

  if ("href" in props && props.href) {
    const external = props.href.startsWith("http");
    return (
      <a
        className={classes}
        href={props.href}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  const buttonProps = props as ButtonAsButton;

  return (
    <button
      className={classes}
      type={buttonProps.type ?? "button"}
      onClick={buttonProps.onClick}
      disabled={buttonProps.disabled}
    >
      {children}
    </button>
  );
}
