import { useEffect, useRef, useState } from "react";
import fallbackVilla from "../assets/svg/fallback-villa.svg";
import { createMassingScene, detectWebGL } from "../three/createMassingScene.js";

export default function MassingCanvas({ sun, wireframe, reducedMotion }) {
  const canvasRef = useRef(null);
  const apiRef = useRef(null);
  const [webgl, setWebgl] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setWebgl(detectWebGL());
  }, []);

  useEffect(() => {
    if (!webgl || !canvasRef.current) return undefined;
    let api;
    try {
      api = createMassingScene(canvasRef.current, { reducedMotion });
      apiRef.current = api;
      api.setSun(sun);
      api.setWireframe(wireframe);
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
    apiRef.current?.setSun(sun);
  }, [sun]);

  useEffect(() => {
    apiRef.current?.setWireframe(wireframe);
  }, [wireframe]);

  if (!webgl || failed) {
    return (
      <div className="massing-fallback" data-testid="webgl-fallback">
        <img src={fallbackVilla} alt="Arhitekturna masa vile na koordinatni mreži" />
        <p>3D pogled ni na voljo. Prikazujemo arhitekturno risbo mase objekta.</p>
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="massing-canvas"
      data-testid="hero-canvas"
      aria-label="Interaktivna 3D masa stanovanjske vile"
    />
  );
}
