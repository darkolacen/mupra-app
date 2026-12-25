import { useRef } from "react";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion.js";

export default function TiltCard({ children, className = "", as: Tag = "article" }) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const reset = () => {
    const node = ref.current;
    if (!node) return;
    node.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
  };

  const onMove = (event) => {
    if (reducedMotion) return;
    const node = ref.current;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - y) * 5;
    const rotateY = (x - 0.5) * 6;
    node.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  return (
    <Tag
      ref={ref}
      className={`tilt-card ${className}`.trim()}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </Tag>
  );
}
