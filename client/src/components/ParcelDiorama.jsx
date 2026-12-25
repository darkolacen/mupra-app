import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { hotspots } from "../content/company.js";
import fallbackImage from "../assets/img/mupra-diorama-fallback.svg";
import { createDiorama, webglAvailable } from "../diorama/createDiorama.js";

function formatHour(hour) {
  const h = Math.floor(hour);
  const m = Math.round((hour - h) * 60);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export default function ParcelDiorama() {
  const mountRef = useRef(null);
  const apiRef = useRef(null);
  const [hour, setHour] = useState(11);
  const [pins, setPins] = useState([]);
  const [active, setActive] = useState(null);
  const [fallback, setFallback] = useState(false);
  const [playing, setPlaying] = useState(false);
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    if (!webglAvailable()) {
      setFallback(true);
      return undefined;
    }
    const node = mountRef.current;
    if (!node) return undefined;
    try {
      apiRef.current = createDiorama(node, {
        reducedMotion,
        onHotspots: setPins,
      });
    } catch (error) {
      console.error(error);
      setFallback(true);
    }
    return () => {
      apiRef.current?.dispose();
      apiRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    apiRef.current?.setHour(hour);
  }, [hour]);

  useEffect(() => {
    if (!playing || reducedMotion) return undefined;
    let raf;
    let last = performance.now();
    const step = (now) => {
      const delta = (now - last) / 1000;
      last = now;
      setHour((current) => {
        const next = current + delta * 1.6;
        return next > 20 ? 6 : next;
      });
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing, reducedMotion]);

  const activeHotspot = hotspots.find((item) => item.id === active);

  return (
    <section className="diorama-shell" aria-labelledby="diorama-title">
      <div className="diorama-copy">
        <p className="eyebrow">Parcela, odmiki in dovoljenje</p>
        <h2 id="diorama-title">Zakoličena parcela in pripravljenost za gradnjo</h2>
        <p>
          Zavrtite parcelo in preverite mejo zemljišča, odmike, ureditveni ovoj
          in umestitev že zasnovanega objekta. Sončna pot ostaja svetla in
          umirjena, točke na modelu pa vodijo do zemljiške preverbe, dokumentacije
          in gradbenega dovoljenja.
        </p>
      </div>

      <div className="diorama-stage">
        {fallback ? (
          <div className="diorama-fallback">
            <img
              src={fallbackImage}
              alt="Zakoličena parcela z mejo, odmiki in ureditvenim ovojem"
            />
            <p>3D pogled ni na voljo. Prikazujemo shemo parcele, odmikov in dovoljenja.</p>
          </div>
        ) : (
          <div className="diorama-canvas" ref={mountRef} />
        )}

        {!fallback &&
          pins.map((pin) => {
            const meta = hotspots.find((item) => item.id === pin.id);
            if (!meta || !pin.visible) return null;
            const stage = mountRef.current;
            const maxX = stage?.clientWidth || pin.x;
            const maxY = stage?.clientHeight || pin.y;
            const left = Math.min(Math.max(pin.x, 56), Math.max(maxX - 56, 56));
            const top = Math.min(Math.max(pin.y, 36), Math.max(maxY - 18, 36));
            return (
              <button
                key={pin.id}
                type="button"
                className={`hotspot ${active === pin.id ? "is-active" : ""}`}
                style={{ left, top }}
                data-hotspot={pin.id}
                onClick={() => setActive(pin.id)}
              >
                <span className="hotspot-dot" />
                <span className="hotspot-label">{meta.label}</span>
              </button>
            );
          })}
      </div>

      <div className="sun-controls">
        <label htmlFor="sun-time">
          Sončna pot · {formatHour(hour)}
        </label>
        <input
          id="sun-time"
          type="range"
          min="6"
          max="20"
          step="0.1"
          value={hour}
          onChange={(event) => {
            setPlaying(false);
            setHour(Number(event.target.value));
          }}
        />
        <div className="sun-scale" aria-hidden="true">
          <span>06:00</span>
          <span>Poldne</span>
          <span>Popoldne</span>
          <span>20:00</span>
        </div>
        {!reducedMotion && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setPlaying((value) => !value)}
          >
            {playing ? "Ustavi sence" : "Predvajaj sončno pot"}
          </button>
        )}
      </div>

      <ul className="diorama-legend">
        <li><span className="legend-boundary" /> Meja parcele</li>
        <li><span className="legend-setback" /> Odmik</li>
        <li><span className="legend-envelope" /> Ureditveni ovoj</li>
        <li><span className="legend-ready" /> Pripravljenost za GD</li>
      </ul>

      {activeHotspot && (
        <aside className="hotspot-card">
          <p className="eyebrow">{activeHotspot.label}</p>
          <p>{activeHotspot.summary}</p>
          <Link className="btn" to={activeHotspot.to}>
            Več o storitvi
          </Link>
        </aside>
      )}
    </section>
  );
}
