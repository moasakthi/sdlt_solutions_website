import { useCallback, useEffect, useRef, useState } from "react";

type UseHeroCarouselOptions = {
  length: number;
  autoplayMs?: number;
  paused?: boolean;
};

/** Index, autoplay, and swipe helpers for the homepage hero carousel. */
export function useHeroCarousel({
  length,
  autoplayMs = 5600,
  paused = false,
}: UseHeroCarouselOptions) {
  const [index, setIndex] = useState(0);
  const [cycle, setCycle] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const goTo = useCallback(
    (next: number) => {
      setIndex(((next % length) + length) % length);
      setCycle((current) => current + 1);
    },
    [length],
  );

  const goNext = useCallback(() => goTo(index + 1), [goTo, index]);
  const goPrev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (paused || length < 2) {
      return;
    }

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % length);
      setCycle((current) => current + 1);
    }, autoplayMs);

    return () => window.clearInterval(timer);
  }, [autoplayMs, length, paused, cycle]);

  const onTouchStart = (clientX: number) => {
    touchStartX.current = clientX;
  };

  const onTouchEnd = (clientX: number) => {
    if (touchStartX.current === null) {
      return;
    }

    const delta = clientX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) < 40) {
      return;
    }

    if (delta < 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  return {
    index,
    cycle,
    goTo,
    goNext,
    goPrev,
    onTouchStart,
    onTouchEnd,
  };
}
