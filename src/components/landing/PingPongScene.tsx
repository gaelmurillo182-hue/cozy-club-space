import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import hall from "@/assets/hall-1.jpg";
import logo from "@/assets/logo.png";
import "./ping-pong-scene.css";

export function PingPongScene() {
  const host = useRef<HTMLDivElement>(null);
  const control = useRef<{ hit: () => void; reset: () => void } | null>(null);
  const [ready, setReady] = useState(false);
  const [hits, setHits] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    let dispose: (() => void) | undefined;
    let cancelled = false;
    const element = host.current;
    if (!element) return;
    import("./pingPongWorld").then(({ createWorld }) => {
      if (cancelled) return;
      const world = createWorld(element, logo, {
        onReady: () => setReady(true),
        onHit: () => { setHits(n => n + 1); setPlaying(true); },
        onRest: () => setPlaying(false),
        onError: () => { setReady(false); setPlaying(false); },
      });
      control.current = world;
      dispose = world.dispose;
    }).catch(() => { if (!cancelled) setReady(false); });
    return () => { cancelled = true; control.current = null; dispose?.(); };
  }, []);
  const reset = () => { control.current?.reset(); setHits(0); setPlaying(false); };
  return (
    <div className="game-hero-visual ping-scene">
      <img className="game-hero-image ping-fallback" src={hall} alt="Зал клуба Топ-Спин" decoding="async" />
      <div className="game-visual-shade" aria-hidden="true"/>
      <div ref={host} className="ping-canvas" style={{ visibility: ready ? "visible" : "hidden" }} aria-hidden="true"/>
      <div className="ping-top"><span><i/> TOPSPIN / INTERACTIVE COURT</span><span>01 — GAME ON</span></div>
      <div className="ping-title" aria-hidden="true">ТОП-СПИН<span>.</span></div>
      {ready && <div className="ping-hud">
        <div className="ping-counter"><span>УДАРЫ</span><strong aria-live="polite">{String(hits).padStart(2,"0")}</strong></div>
        <div className="ping-controls">
          <button type="button" className="ping-reset" onClick={reset} aria-label="Сбросить счёт"><RotateCcw size={19}/></button>
          <button type="button" className="game-button ping-hit" onClick={()=>control.current?.hit()} disabled={playing}>{playing?"Мяч в игре":"Ударить мяч"} <ArrowUpRight size={19}/></button>
        </div>
      </div>}
      <p className="ping-instructions">{ready?"Нажми на мяч или кнопку • короткая игровая сцена":"Клуб настольного тенниса • Екатеринбург"}</p>
    </div>
  );
}
