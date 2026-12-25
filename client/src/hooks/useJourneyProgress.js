import { useEffect, useRef, useState } from "react";

function easeInOut(t) {
  return t * t * (3 - 2 * t);
}

export default function useJourneyProgress(scrollProgress, reducedMotion = false) {
  const [intro, setIntro] = useState(reducedMotion ? 1 : 0);
  const [takenOver, setTakenOver] = useState(false);
  const [display, setDisplay] = useState(reducedMotion ? 1 : 0);
  const displayRef = useRef(display);
  displayRef.current = display;

  useEffect(() => {
    if (reducedMotion) {
      setIntro(1);
      return undefined;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 4200;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      setIntro(easeInOut(t));
      if (t < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [reducedMotion]);

  useEffect(() => {
    if (scrollProgress > 0.012) setTakenOver(true);
  }, [scrollProgress]);

  const target = takenOver ? scrollProgress : Math.max(intro, scrollProgress);

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(target);
      return undefined;
    }

    let frame = 0;
    const tick = () => {
      const current = displayRef.current;
      const next = current + (target - current) * 0.14;
      const settled = Math.abs(target - next) < 0.001 ? target : next;
      displayRef.current = settled;
      setDisplay(settled);
      if (settled !== target) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [reducedMotion, target]);

  return display;
}
