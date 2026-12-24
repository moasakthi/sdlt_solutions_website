import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { INTRO_DURATION_MS, introBeats } from "../../data/intro";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { Logo } from "../ui/Logo";
import styles from "./SiteIntro.module.css";

type SiteIntroProps = {
  children: ReactNode;
};

/** Full-load cinematic intro that states the SDLT core values in five seconds. */
export function SiteIntro({ children }: SiteIntroProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [dismissed, setDismissed] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [beat, setBeat] = useState(0);
  const visible = !dismissed && !reducedMotion;

  useLockBodyScroll(visible);

  useEffect(() => {
    if (!visible) {
      return;
    }

    const beatMs = INTRO_DURATION_MS / introBeats.length;
    const beatTimer = window.setInterval(() => {
      setBeat((current) => Math.min(current + 1, introBeats.length - 1));
    }, beatMs);

    const leaveTimer = window.setTimeout(() => setLeaving(true), INTRO_DURATION_MS);
    const hideTimer = window.setTimeout(() => {
      setDismissed(true);
    }, INTRO_DURATION_MS + 450);

    return () => {
      window.clearInterval(beatTimer);
      window.clearTimeout(leaveTimer);
      window.clearTimeout(hideTimer);
    };
  }, [visible]);

  return (
    <>
      {children}
      {visible ? (
        <div
          className={[styles.overlay, leaving ? styles.leaving : ""].filter(Boolean).join(" ")}
          role="dialog"
          aria-modal="true"
          aria-label="SDLT Solutions introduction"
          style={{ "--intro-duration": `${INTRO_DURATION_MS}ms` } as CSSProperties}
        >
          <div className={styles.mesh} aria-hidden="true" />
          <div className={styles.glow} aria-hidden="true" />
          <div className={styles.stage}>
            <div className={styles.logoWrap}>
              <Logo tone="on-dark" />
            </div>
            <p className={styles.eyebrow}>{introBeats[beat].eyebrow}</p>
            <p key={introBeats[beat].title} className={styles.title}>
              {introBeats[beat].title}
            </p>
            <p key={introBeats[beat].line} className={styles.line}>
              {introBeats[beat].line}
            </p>
            <div className={styles.track} aria-hidden="true">
              <span className={styles.progress} />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
