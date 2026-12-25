import { useEffect, useRef, useState } from "react";
import fallbackVilla from "../assets/svg/fallback-villa.svg";
import { createMassingScene, detectWebGL } from "../three/createMassingScene.js";
import useScrollProgress from "../hooks/useScrollProgress.js";

export default function MassingCanvas({ reducedMotion }) {
  const canvasRef = useRef(null);
  const apiRef = useRef(null);
  const [webgl, setWebgl] = useState(true);
  const [failed, setFailed] = useState(false);
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    setWebgl(detectWebGL());
  }, []);

  useEffect(() => {
    if (!webgl || !canvasRef.current) return undefined;
    let api;
    try {
      api = createMassingScene(canvasRef.current, { reducedMotion });
      apiRef.current = api;
      api.setScroll(scrollProgress);
    } catch (error) {
      console.error(error);
      setFailed(true);
    }
    return () => {
      apiRef.current = null;
      api?.dispose();
    };
  }, [webgl, reducedMotion]);

  useEffect(() => {
    apiRef.current?.setScroll(scrollProgress);
  }, [scrollProgress]);

  if (!webgl || failed) {
    return (
      <div className="massing-fallback" data-testid="webgl-fallback">
        <img src={fallbackVilla} alt="Dvonadstropna hiša z lesenimi letvami na parceli z odmiki" />
        <p>3D pogled ni na voljo. Prikazujemo hišo na parceli z odmiki in sloji dovoljenj.</p>
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="massing-canvas"
      data-testid="hero-canvas"
      aria-label="Samodejni 3D prikaz dvonadstropne hiše z lesenimi letvami na parceli z odmiki"
    />
  );
}
