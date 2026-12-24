import type { ReactNode } from "react";
import styles from "./Icon.module.css";

export type IconName =
  | "accessible"
  | "agents"
  | "analytics"
  | "apps"
  | "bolt"
  | "chat"
  | "check"
  | "cloud"
  | "compass"
  | "database"
  | "embed"
  | "flask"
  | "handover"
  | "layers"
  | "lock"
  | "ownership"
  | "rocket"
  | "shield"
  | "spark"
  | "users"
  | "workflow";

type IconProps = {
  name: IconName;
  className?: string;
};

const paths: Record<IconName, ReactNode> = {
  accessible: (
    <>
      <circle cx="12" cy="5" r="2" />
      <path d="M5 9h14M12 9v5m0 0-3.5 6M12 14l3.5 6" />
    </>
  ),
  agents: (
    <>
      <rect x="5" y="7" width="14" height="11" rx="3" />
      <path d="M12 7V4M9 12h.01M15 12h.01M9 16h6" />
    </>
  ),
  analytics: (
    <>
      <path d="M4 19V5M4 19h16" />
      <path d="M8 15v-4M12 15V8M16 15v-6" />
    </>
  ),
  apps: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1.5" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" />
      <rect x="13" y="13" width="7" height="7" rx="1.5" />
    </>
  ),
  bolt: <path d="M13 3 5 14h6l-1 7 9-12h-6l0-6Z" />,
  chat: (
    <>
      <path d="M5 6h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-4 3v-3H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
      <path d="M8 11h8M8 14h5" />
    </>
  ),
  check: <path d="M5 12.5 9.5 17 19 7.5" />,
  cloud: <path d="M7.5 18h9.2A3.8 3.8 0 0 0 18 10.6 5.2 5.2 0 0 0 8.2 9.2 3.6 3.6 0 0 0 7.5 18Z" />,
  compass: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="m14.8 9.2-1.5 4.1-4.1 1.5 1.5-4.1 4.1-1.5Z" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="6.5" rx="7" ry="2.5" />
      <path d="M5 6.5v11c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-11" />
      <path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
    </>
  ),
  embed: (
    <>
      <circle cx="8" cy="9" r="2.4" />
      <circle cx="16" cy="9" r="2.4" />
      <path d="M4.5 18c.6-2.4 2.3-3.6 3.5-3.6s2.9 1.2 3.5 3.6M12.5 18c.6-2.4 2.3-3.6 3.5-3.6s2.9 1.2 3.5 3.6" />
    </>
  ),
  flask: (
    <>
      <path d="M9 3h6M10 3v5.2L5.8 18a2 2 0 0 0 1.8 3h8.8a2 2 0 0 0 1.8-3L14 8.2V3" />
      <path d="M8.2 14h7.6" />
    </>
  ),
  handover: (
    <>
      <path d="M8 11V7.5A1.5 1.5 0 0 1 9.5 6h0A1.5 1.5 0 0 1 11 7.5V12" />
      <path d="M11 11.5V6.8A1.5 1.5 0 0 1 12.5 5.3h0A1.5 1.5 0 0 1 14 6.8V12" />
      <path d="M14 12V8.2A1.5 1.5 0 0 1 15.5 6.7h0A1.5 1.5 0 0 1 17 8.2V14c0 3-1.8 5-5 5H10c-2.4 0-4-1.5-4.6-3.4L4 12.8A1.6 1.6 0 0 1 6.7 11L8 13" />
    </>
  ),
  layers: (
    <>
      <path d="m12 4 8 4-8 4-8-4 8-4Z" />
      <path d="m4 12 8 4 8-4M4 16l8 4 8-4" />
    </>
  ),
  lock: (
    <>
      <rect x="6" y="11" width="12" height="9" rx="2" />
      <path d="M8.5 11V8.2a3.5 3.5 0 0 1 7 0V11" />
    </>
  ),
  ownership: (
    <>
      <path d="M12 3 5 6.5v5.2c0 4 2.8 6.8 7 8.3 4.2-1.5 7-4.3 7-8.3V6.5L12 3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  rocket: (
    <>
      <path d="M12 3c3 2.2 4.8 5.6 4.8 9.2L12 17l-4.8-4.8C7.2 8.6 9 5.2 12 3Z" />
      <path d="M9.2 14.8 7 20l4-1.6M14.8 14.8 17 20l-4-1.6" />
      <circle cx="12" cy="10" r="1.3" />
    </>
  ),
  shield: <path d="M12 3 5 6.5v5.2c0 4 2.8 6.8 7 8.3 4.2-1.5 7-4.3 7-8.3V6.5L12 3Z" />,
  spark: (
    <>
      <path d="M12 3v4M12 17v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M3 12h4M17 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="2.5" />
      <circle cx="16" cy="9" r="2" />
      <path d="M4.5 18c.7-2.8 2.6-4.2 4.5-4.2s3.8 1.4 4.5 4.2M14 14.2c1.5 0 3 .9 3.7 3.3" />
    </>
  ),
  workflow: (
    <>
      <rect x="3.5" y="4" width="6" height="6" rx="1.4" />
      <rect x="14.5" y="14" width="6" height="6" rx="1.4" />
      <path d="M9.5 7h3.2A3.3 3.3 0 0 1 16 10.3V14" />
    </>
  ),
};

/** Shared stroke icon used across marketing sections. */
export function Icon({ name, className }: IconProps) {
  return (
    <svg
      className={[styles.icon, className].filter(Boolean).join(" ")}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
