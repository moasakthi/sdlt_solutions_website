import { useTheme } from "../../theme/useTheme";
import styles from "./Logo.module.css";

type LogoProps = {
  tone?: "auto" | "on-dark" | "on-light";
  className?: string;
};

/** Brand logo that swaps artwork for light and dark surfaces. */
export function Logo({ tone = "auto", className }: LogoProps) {
  const { theme } = useTheme();
  const useLightLogo =
    tone === "on-dark" || (tone === "auto" && theme === "dark");

  return (
    <img
      className={[styles.logo, className].filter(Boolean).join(" ")}
      src={useLightLogo ? "/brand/logo-light.png" : "/brand/logo-dark.png"}
      alt="SDLT Solutions"
    />
  );
}
