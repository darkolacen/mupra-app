import { useEffect, useState } from "react";

export default function usePointer(enabled = true) {
  const [pointer, setPointer] = useState({ x: 0.62, y: 0.38, px: 0, py: 0 });

  useEffect(() => {
    if (!enabled) return undefined;

    const onMove = (event) => {
      const x = event.clientX / window.innerWidth;
      const y = event.clientY / window.innerHeight;
      setPointer({ x, y, px: event.clientX, py: event.clientY });
      document.documentElement.style.setProperty("--mx", `${event.clientX}px`);
      document.documentElement.style.setProperty("--my", `${event.clientY}px`);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled]);

  return pointer;
}
