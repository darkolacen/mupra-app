import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion.js";
import usePointer from "../hooks/usePointer.js";

export default function CursorLight() {
  const reducedMotion = usePrefersReducedMotion();
  usePointer(!reducedMotion);

  return (
    <div className={`cursor-light ${reducedMotion ? "is-static" : ""}`} aria-hidden="true">
      <div className="cursor-light-core" />
      <div className="cursor-light-beam" />
    </div>
  );
}
