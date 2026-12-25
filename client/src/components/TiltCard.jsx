import { useRef } from "react";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion.js";

export default function TiltCard({ children, className = "", as: Tag = "article" }) {
  const ref = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const reset = () => {
    const node = ref.current;
    if (!node) return;
    node.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg)";
    node.style.setProperty("--sx", "50%");
    node.style.setProperty("--sy", "40%");
    node.style.setProperty("--shadow-x", "0px");
    node.style.setProperty("--shadow-y", "28px");
  };

  const onMove = (event) => {
    if (reducedMotion) return;
    const node = ref.current;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - y) * 11;
    const rotateY = (x - 0.5) * 13;
    node.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    node.style.setProperty("--sx", `${x * 100}%`);
    node.style.setProperty("--sy", `${y * 100}%`);
    node.style.setProperty("--shadow-x", `${(0.5 - x) * 36}px`);
    node.style.setProperty("--shadow-y", `${18 + y * 22}px`);
  };

  return (
    <Tag
      ref={ref}
      className={`tilt-card ${className}`.trim()}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      <div className="tilt-card-specular" />
      {children}
    </Tag>
  );
}
