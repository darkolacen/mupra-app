import { useEffect, useRef, useState } from "react";
import fallback from "../assets/svg/journey-fallback.svg";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion.js";
import { createJourneyScene, detectWebGL } from "../three/createJourneyScene.js";

export default function JourneyScene({ progress = 0 }) {
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    if (!detectWebGL() || !canvasRef.current) {
      setFallbackMode(true);
      return undefined;
    }

    let scene;
    try {
      scene = createJourneyScene(canvasRef.current, { reducedMotion });
      sceneRef.current = scene;
    } catch {
      setFallbackMode(true);
      return undefined;
    }

    return () => {
      scene.dispose();
      sceneRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    sceneRef.current?.setProgress(progress);
  }, [progress]);

  if (fallbackMode) {
    return (
      <div className="journey-fallback" data-testid="journey-fallback">
        <img src={fallback} alt="Statični prikaz parcele, odmikov in umeščenega objekta" />
      </div>
    );
  }

  return (
    <div className="journey-stage" data-testid="journey-stage">
      <canvas
        ref={canvasRef}
        className="journey-canvas"
        data-testid="journey-canvas"
        aria-label="Samodejni tridimenzionalni prikaz parcele, odmikov in umestitve objekta, voden z drsenjem strani"
      />
    </div>
  );
}
