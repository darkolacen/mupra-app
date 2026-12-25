import { useEffect, useRef, useState } from "react";
import parcelFallback from "../assets/img/parcel-fallback.jpg";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion.js";
import { createParcelScene, detectWebGL } from "../three/createParcelScene.js";

export default function ParcelScene() {
  const canvasRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    if (!detectWebGL() || !canvasRef.current) {
      setFallback(true);
      return undefined;
    }

    let scene;
    try {
      scene = createParcelScene(canvasRef.current, { reducedMotion });
    } catch {
      setFallback(true);
      return undefined;
    }

    const onMove = (event) => {
      const rect = canvasRef.current.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width;
      const ny = (event.clientY - rect.top) / rect.height;
      scene.setPointer(nx, ny);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      scene.dispose();
    };
  }, [reducedMotion]);

  if (fallback) {
    return (
      <div className="parcel-fallback" data-testid="parcel-fallback">
        <img src={parcelFallback} alt="Topografski prikaz parcele z mejami in odmiki" />
      </div>
    );
  }

  return (
    <div className="parcel-stage" data-testid="parcel-stage">
      <canvas
        ref={canvasRef}
        className="parcel-canvas"
        data-testid="parcel-canvas"
        aria-label="Tridimenzionalni katastrski prikaz parcele, odmikov in mejnikov dovoljenja"
      />
      <ul className="parcel-legend">
        <li>
          <span className="legend-swatch boundary" /> Parcelna meja
        </li>
        <li>
          <span className="legend-swatch setback" /> Odmik / zazidljivost
        </li>
        <li>
          <span className="legend-swatch review" /> V pregledu
        </li>
        <li>
          <span className="legend-swatch approved" /> Odobreno
        </li>
      </ul>
    </div>
  );
}
