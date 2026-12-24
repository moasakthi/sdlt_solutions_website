import { useState } from "react";
import { heroSlides } from "../../data/heroSlides";
import { useHeroCarousel } from "../../hooks/useHeroCarousel";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { Button } from "../ui/Button";
import { Container } from "../ui/Container";
import styles from "./HeroCarousel.module.css";

const AUTOPLAY_MS = 5600;

const slideKindLabel = {
  intro: "Overview",
  service: "Service",
  usecase: "Use case",
} as const;

/** Animated homepage hero that explains the brand, services, and use cases. */
export function HeroCarousel() {
  const reducedMotion = usePrefersReducedMotion();
  const [hovered, setHovered] = useState(false);
  const paused = reducedMotion || hovered;
  const { index, cycle, goTo, goNext, goPrev, onTouchStart, onTouchEnd } = useHeroCarousel({
    length: heroSlides.length,
    autoplayMs: AUTOPLAY_MS,
    paused,
  });

  const slide = heroSlides[index];

  return (
    <section
      className={styles.hero}
      tabIndex={0}
      aria-roledescription="carousel"
      aria-label="SDLT Solutions services and use cases"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          goNext();
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          goPrev();
        }
      }}
    >
      <div className={styles.mesh} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.beam} aria-hidden="true" />
      <div className={styles.orb} aria-hidden="true" />
      <div className={styles.orbAlt} aria-hidden="true" />
      <div className={styles.nodes} aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>

      <Container>
        <div
          className={styles.stage}
          onTouchStart={(event) => onTouchStart(event.changedTouches[0].clientX)}
          onTouchEnd={(event) => onTouchEnd(event.changedTouches[0].clientX)}
        >
          <div key={slide.id} className={styles.slide} aria-live="polite">
            <p className={styles.eyebrow}>{slide.eyebrow}</p>
            <h1>{slide.title}</h1>
            <p className={styles.lead}>{slide.description}</p>
            {slide.chips ? (
              <ul className={styles.chips}>
                {slide.chips.map((chip) => (
                  <li key={chip}>{chip}</li>
                ))}
              </ul>
            ) : null}
            <div className={styles.actions}>
              <Button to={slide.primaryCta.to}>{slide.primaryCta.label}</Button>
              {slide.secondaryCta ? (
                <Button
                  to={slide.secondaryCta.to}
                  variant="secondary"
                  className={styles.heroSecondary}
                >
                  {slide.secondaryCta.label}
                </Button>
              ) : null}
            </div>
          </div>
        </div>

        <div className={styles.controls}>
          <p className={styles.caption}>
            <span>{slideKindLabel[slide.kind]}</span>
            {slide.kind === "intro" ? "SDLT Solutions" : slide.title}
          </p>
          <div className={styles.dots} role="tablist" aria-label="Hero slides">
            {heroSlides.map((item, slideIndex) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-label={`Show ${item.title}`}
                aria-selected={slideIndex === index}
                className={slideIndex === index ? styles.dotActive : styles.dot}
                onClick={() => goTo(slideIndex)}
              />
            ))}
          </div>
          <div className={styles.progress} aria-hidden="true">
            <span
              key={`${slide.id}-${cycle}-${paused ? "paused" : "play"}`}
              className={paused ? styles.progressPaused : styles.progressBar}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
