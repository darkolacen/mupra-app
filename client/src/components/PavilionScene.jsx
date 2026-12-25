import { useEffect, useRef, useState } from "react";
import pavilionHero from "../assets/img/pavilion-hero.jpg";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion.js";
import { createPavilionScene, detectWebGL } from "../three/createPavilionScene.js";

export default function PavilionScene() {
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    if (!detectWebGL() || !canvasRef.current) {
      setFallback(true);
      return undefined;
    }

    let scene;
    try {
      scene = createPavilionScene(canvasRef.current, { reducedMotion });
      sceneRef.current = scene;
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
      sceneRef.current = null;
    };
  }, [reducedMotion]);

  if (fallback) {
    return (
      <div className="pavilion-fallback" data-testid="pavilion-fallback">
        <img src={pavilionHero} alt="Stekleni in betonski paviljon z volumetrično svetlobo" />
        <div className="pavilion-fallback-light" />
      </div>
    );
  }

  return (
    <div className="pavilion-stage" data-testid="pavilion-stage">
      <canvas
        ref={canvasRef}
        className="pavilion-canvas"
        data-testid="pavilion-canvas"
        aria-label="Tridimenzionalni arhitekturni paviljon z dinamično osvetlitvijo"
      />
    </div>
  );
}
