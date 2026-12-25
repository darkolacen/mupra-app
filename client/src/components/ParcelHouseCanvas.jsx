import { useEffect, useRef, useState } from "react";
import fallbackHouse from "../assets/svg/fallback-house.svg";
import { createParcelHouseScene, detectWebGL } from "../three/createParcelHouseScene.js";

export default function ParcelHouseCanvas({ reducedMotion }) {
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
      api = createParcelHouseScene(canvasRef.current, { reducedMotion });
      apiRef.current = api;
    } catch (error) {
      console.error(error);
      setFailed(true);
    }

    const onScroll = () => {
      const hero = canvasRef.current?.closest(".hero");
      const height = hero?.offsetHeight || window.innerHeight;
      const t = Math.min(1, Math.max(0, window.scrollY / Math.max(height * 0.85, 1)));
      apiRef.current?.setScroll(t);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      apiRef.current = null;
      api?.dispose();
    };
  }, [webgl, reducedMotion]);

  if (!webgl || failed) {
    return (
      <div className="house-fallback" data-testid="webgl-fallback">
        <img src={fallbackHouse} alt="Sodobna hiša znotraj odmikov na parceli" />
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="house-canvas"
      data-testid="hero-canvas"
      aria-label="Svetla 3D hiša na parceli z vidnimi odmiki"
    />
  );
}
