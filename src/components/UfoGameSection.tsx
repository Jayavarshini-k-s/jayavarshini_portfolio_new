import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Trophy, Volume2, VolumeX, Zap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import FocusFrame from './FocusFrame';
import {
  playSlingshotDragSound,
  playSlingshotReleaseSound,
  unlockBirdAudio,
} from '../utils/angryBirdSound';

type ShipKind = 'emerald' | 'coral' | 'violet';

interface ShipState {
  id: number;
  kind: ShipKind;
  yPct: number;
  direction: -1 | 1;
  speedSec: number;
  scale: number;
  escaping: boolean;
  escapeDir: -1 | 1;
  escapeDy: number;
  escapeSpin: number;
  spawnCount: number;
}

interface DragState {
  shipId: number;
  anchorX: number;
  anchorY: number;
  currentX: number;
  currentY: number;
  lastCreakAt: number;
}

interface BurstFX {
  id: number;
  x: number;
  y: number;
  word: string;
  color: string;
}

const BEST_SCORE_KEY = 'jay_ufo_game_best_score';
const MAX_PULL_PX = 120;
const CALLOUT_WORDS = ['TWANG!', 'SQUAWK!', 'WEEE!', 'YAAHOO!', 'ZIP!', 'TWEET!', 'BOING!'];
const CALLOUT_COLORS = ['#6ee7b7', '#7dd3fc', '#fde047', '#f9a8d4', '#c084fc'];

const ARENA_STARS = Array.from({ length: 44 }, (_, i) => ({
  id: i,
  left: `${(i * 23 + 7) % 98}%`,
  top: `${(i * 19 + 11) % 90}%`,
  size: i % 5 === 0 ? 3 : i % 3 === 0 ? 2 : 1.5,
  opacity: 0.35 + (i % 4) * 0.16,
}));

const INITIAL_SHIPS: ShipState[] = [
  {
    id: 1,
    kind: 'emerald',
    yPct: 22,
    direction: 1,
    speedSec: 12,
    scale: 1,
    escaping: false,
    escapeDir: 1,
    escapeDy: 0,
    escapeSpin: 0,
    spawnCount: 0,
  },
  {
    id: 2,
    kind: 'coral',
    yPct: 48,
    direction: -1,
    speedSec: 14,
    scale: 0.96,
    escaping: false,
    escapeDir: -1,
    escapeDy: 0,
    escapeSpin: 0,
    spawnCount: 0,
  },
  {
    id: 3,
    kind: 'violet',
    yPct: 72,
    direction: 1,
    speedSec: 10.5,
    scale: 0.88,
    escaping: false,
    escapeDir: 1,
    escapeDy: 0,
    escapeSpin: 0,
    spawnCount: 0,
  },
  {
    id: 4,
    kind: 'emerald',
    yPct: 35,
    direction: -1,
    speedSec: 9.5,
    scale: 0.72,
    escaping: false,
    escapeDir: -1,
    escapeDy: 0,
    escapeSpin: 0,
    spawnCount: 0,
  },
];

const EmeraldSaucerSprite: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="176"
    height="104"
    viewBox="0 0 176 104"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`drop-shadow-[0_0_20px_rgba(52,211,153,0.68)] ${className}`}
  >
    <defs>
      <linearGradient id="arcade-em-hull" x1="12" y1="36" x2="164" y2="62" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#1e3a5f" />
        <stop offset="35%" stopColor="#60a5fa" />
        <stop offset="52%" stopColor="#e2e8f0" />
        <stop offset="76%" stopColor="#34d399" />
        <stop offset="100%" stopColor="#0f172a" />
      </linearGradient>
      <linearGradient id="arcade-em-under" x1="20" y1="54" x2="156" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0f172a" />
        <stop offset="35%" stopColor="#0e7490" />
        <stop offset="50%" stopColor="#f59e0b" />
        <stop offset="68%" stopColor="#0e7490" />
        <stop offset="100%" stopColor="#0f172a" />
      </linearGradient>
      <linearGradient id="arcade-em-dome" x1="68" y1="16" x2="112" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.9" />
        <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.58" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0.82" />
      </linearGradient>
      <radialGradient id="arcade-em-beam" cx="50%" cy="0%" r="100%">
        <stop offset="0%" stopColor="#fde68a" stopOpacity="0.65" />
        <stop offset="45%" stopColor="#34d399" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
      </radialGradient>
    </defs>
    <polygon points="62,68 114,68 134,104 42,104" fill="url(#arcade-em-beam)" />
    <ellipse cx="88" cy="54" rx="82" ry="18" stroke="#34d399" strokeOpacity="0.6" strokeWidth="1.6" strokeDasharray="10 6" />
    <path d="M22 55 Q52 79 88 78 Q124 79 154 55 Z" fill="url(#arcade-em-under)" stroke="#34d399" strokeOpacity="0.72" strokeWidth="1" />
    <ellipse cx="88" cy="72" rx="18" ry="5.5" fill="#fef08a" />
    <ellipse cx="88" cy="51" rx="72" ry="16" fill="url(#arcade-em-hull)" stroke="#a7f3d0" strokeOpacity="0.9" strokeWidth="1.4" />
    <path d="M58 46 C58 24 72 15 88 15 C104 15 118 24 118 46 Q88 53 58 46 Z" fill="url(#arcade-em-dome)" stroke="#a7f3d0" strokeOpacity="0.85" strokeWidth="1.2" />
    <path d="M67 35 C70 25 78 21 86 20" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" />
    {[34, 52, 70, 88, 106, 124, 142].map((cx, i) => (
      <circle
        key={cx}
        cx={cx}
        cy={52 + (i === 3 ? 5 : i === 2 || i === 4 ? 4 : i === 1 || i === 5 ? 2 : 0)}
        r="2.4"
        fill={i % 3 === 0 ? '#fde68a' : i % 3 === 1 ? '#6ee7b7' : '#7dd3fc'}
      />
    ))}
  </svg>
);

const CoralSaucerSprite: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="156"
    height="108"
    viewBox="0 0 156 108"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`drop-shadow-[0_0_20px_rgba(244,114,182,0.58)] ${className}`}
  >
    <defs>
      <linearGradient id="arcade-co-body" x1="20" y1="30" x2="136" y2="82" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#fde6da" />
        <stop offset="55%" stopColor="#f9a8d4" />
        <stop offset="100%" stopColor="#fb7185" />
      </linearGradient>
      <linearGradient id="arcade-co-rim" x1="12" y1="68" x2="144" y2="82" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#ea580c" />
        <stop offset="50%" stopColor="#fb923c" />
        <stop offset="100%" stopColor="#be123c" />
      </linearGradient>
      <radialGradient id="arcade-co-glow" cx="50%" cy="0%" r="100%">
        <stop offset="0%" stopColor="#c084fc" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#c084fc" stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="78" cy="88" rx="34" ry="12" fill="url(#arcade-co-glow)" />
    <line x1="78" y1="26" x2="78" y2="9" stroke="#fda4af" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="78" cy="7" r="3.2" fill="#fde047" />
    <line x1="108" y1="34" x2="114" y2="18" stroke="#fda4af" strokeWidth="2" strokeLinecap="round" />
    <circle cx="115" cy="16" r="2.8" fill="#fb7185" />
    <path d="M46 78 L38 92 L54 80 Z" fill="#fb7185" />
    <path d="M110 78 L118 92 L102 80 Z" fill="#fb7185" />
    <path d="M22 72 C24 38 48 22 78 22 C108 22 132 38 134 72 Z" fill="url(#arcade-co-body)" stroke="#fff1f2" strokeOpacity="0.7" strokeWidth="1.2" />
    <ellipse cx="78" cy="73" rx="64" ry="10.5" fill="url(#arcade-co-rim)" stroke="#fed7aa" strokeOpacity="0.75" strokeWidth="1.2" />
    <ellipse cx="74" cy="51" rx="28" ry="17" fill="#0f172a" stroke="#f472b6" strokeWidth="2.6" />
    <path d="M58 43 Q68 38 78 40" stroke="#7dd3fc" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
    <path d="M88 42 L89.5 45.5 L93 47 L89.5 48.5 L88 52 L86.5 48.5 L83 47 L86.5 45.5 Z" fill="#fde047" />
  </svg>
);

const VioletSaucerSprite: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    width="168"
    height="100"
    viewBox="0 0 168 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`drop-shadow-[0_0_20px_rgba(192,132,252,0.68)] ${className}`}
  >
    <defs>
      <linearGradient id="arcade-vi-hull" x1="12" y1="36" x2="156" y2="62" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#312e81" />
        <stop offset="40%" stopColor="#c084fc" />
        <stop offset="55%" stopColor="#f8fafc" />
        <stop offset="78%" stopColor="#38bdf8" />
        <stop offset="100%" stopColor="#1e1b4b" />
      </linearGradient>
      <linearGradient id="arcade-vi-dome" x1="64" y1="16" x2="106" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#f0abfc" stopOpacity="0.88" />
        <stop offset="55%" stopColor="#7dd3fc" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0.82" />
      </linearGradient>
    </defs>
    <ellipse cx="84" cy="70" rx="22" ry="8" fill="#7dd3fc" fillOpacity="0.45" />
    <path d="M22 52 Q52 76 84 74 Q116 76 146 52 Z" fill="#312e81" stroke="#c084fc" strokeOpacity="0.8" strokeWidth="1.2" />
    <ellipse cx="84" cy="49" rx="68" ry="15" fill="url(#arcade-vi-hull)" stroke="#e9d5ff" strokeOpacity="0.9" strokeWidth="1.3" />
    <path d="M56 44 C56 22 69 14 84 14 C99 14 112 22 112 44 Q84 51 56 44 Z" fill="url(#arcade-vi-dome)" stroke="#e9d5ff" strokeOpacity="0.85" strokeWidth="1.2" />
    <path d="M64 33 C67 24 74 20 82 19" stroke="#ffffff" strokeOpacity="0.72" strokeWidth="1.8" strokeLinecap="round" />
    {[34, 54, 74, 94, 114, 134].map((cx, i) => (
      <circle
        key={cx}
        cx={cx}
        cy={50 + (i === 2 || i === 3 ? 4 : i === 1 || i === 4 ? 2.5 : 0)}
        r="2.4"
        fill={i % 2 === 0 ? '#f472b6' : '#7dd3fc'}
      />
    ))}
  </svg>
);

const UfoGameSection: React.FC = () => {
  const arenaRef = useRef<HTMLDivElement>(null);
  const [ships, setShips] = useState<ShipState[]>(INITIAL_SHIPS);
  const [drag, setDrag] = useState<DragState | null>(null);
  const [bursts, setBursts] = useState<BurstFX[]>([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    try {
      const saved = window.localStorage.getItem(BEST_SCORE_KEY);
      return saved ? parseInt(saved, 10) || 0 : 0;
    } catch {
      return 0;
    }
  });
  const [combo, setCombo] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const dragRef = useRef<DragState | null>(null);
  const lastCatchRef = useRef<number>(0);
  const burstSeqRef = useRef<number>(1);
  const comboTimerRef = useRef<number | null>(null);
  const respawnTimersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = respawnTimersRef.current;
    return () => {
      if (comboTimerRef.current) window.clearTimeout(comboTimerRef.current);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const launchShip = useCallback(
    (
      shipId: number,
      launchX: number,
      launchY: number,
      escapeDir: -1 | 1,
      escapeDy: number,
      power: number
    ) => {
      const now = Date.now();
      const nextCombo = now - lastCatchRef.current < 3200 ? combo + 1 : 1;
      lastCatchRef.current = now;

      setScore((prev) => {
        const next = prev + 1;
        if (next > bestScore) {
          setBestScore(next);
          try {
            window.localStorage.setItem(BEST_SCORE_KEY, String(next));
          } catch {
            // Ignore storage errors
          }
        }
        return next;
      });
      setCombo(nextCombo);

      if (comboTimerRef.current) window.clearTimeout(comboTimerRef.current);
      comboTimerRef.current = window.setTimeout(() => setCombo(0), 3200);

      if (soundEnabled) {
        playSlingshotReleaseSound(escapeDir, power);
      }

      const burstId = burstSeqRef.current++;
      const word =
        nextCombo >= 3
          ? `${CALLOUT_WORDS[burstId % CALLOUT_WORDS.length]} x${nextCombo}`
          : CALLOUT_WORDS[burstId % CALLOUT_WORDS.length];
      const color = CALLOUT_COLORS[burstId % CALLOUT_COLORS.length];

      setBursts((prev) => [...prev, { id: burstId, x: launchX, y: launchY, word, color }]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== burstId));
      }, 850);

      const escapeSpin = escapeDir * (260 + Math.random() * 140);
      setShips((prev) =>
        prev.map((s) =>
          s.id === shipId
            ? {
                ...s,
                escaping: true,
                escapeDir,
                escapeDy,
                escapeSpin,
              }
            : s
        )
      );

      const timerId = window.setTimeout(() => {
        const nextYPct = 16 + Math.floor(Math.random() * 68);
        const nextDir: -1 | 1 = Math.random() > 0.5 ? 1 : -1;
        setShips((prev) =>
          prev.map((s) =>
            s.id === shipId
              ? {
                  ...s,
                  escaping: false,
                  escapeDy: 0,
                  escapeSpin: 0,
                  yPct: nextYPct,
                  direction: nextDir,
                  speedSec: Math.max(6.2, s.speedSec - 0.8),
                  spawnCount: s.spawnCount + 1,
                }
              : s
          )
        );
      }, 1350);

      respawnTimersRef.current.push(timerId);
    },
    [bestScore, combo, soundEnabled]
  );

  // Pointer grab -> stretch slingshot with elastic creak & anticipation bird chirp
  const handleShipPointerDown = useCallback(
    (ship: ShipState, e: React.PointerEvent<HTMLButtonElement>) => {
      if (ship.escaping) return;
      e.stopPropagation();
      e.preventDefault();
      unlockBirdAudio();

      const arenaRect = arenaRef.current?.getBoundingClientRect();
      if (!arenaRect) return;

      const anchorX = e.clientX - arenaRect.left;
      const anchorY = e.clientY - arenaRect.top;

      const newDrag: DragState = {
        shipId: ship.id,
        anchorX,
        anchorY,
        currentX: anchorX,
        currentY: anchorY,
        lastCreakAt: Date.now(),
      };
      dragRef.current = newDrag;
      setDrag(newDrag);

      if (soundEnabled) {
        playSlingshotDragSound(0.45);
      }
    },
    [soundEnabled]
  );

  // Global move & release handlers so dragging smoothly tracks even past the UFO edge
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const current = dragRef.current;
      const arenaRect = arenaRef.current?.getBoundingClientRect();
      if (!current || !arenaRect) return;

      const rawDx = e.clientX - arenaRect.left - current.anchorX;
      const rawDy = e.clientY - arenaRect.top - current.anchorY;
      const dist = Math.hypot(rawDx, rawDy);
      const scale = dist > MAX_PULL_PX ? MAX_PULL_PX / dist : 1;

      const nextX = current.anchorX + rawDx * scale;
      const nextY = current.anchorY + rawDy * scale;

      const now = Date.now();
      let lastCreakAt = current.lastCreakAt;
      if (soundEnabled && dist > 16 && now - current.lastCreakAt > 190) {
        playSlingshotDragSound(Math.min(1, dist / MAX_PULL_PX));
        lastCreakAt = now;
      }

      const updated: DragState = {
        ...current,
        currentX: nextX,
        currentY: nextY,
        lastCreakAt,
      };
      dragRef.current = updated;
      setDrag(updated);
    };

    const onPointerUp = () => {
      const current = dragRef.current;
      const arenaRect = arenaRef.current?.getBoundingClientRect();
      if (!current) return;

      const pullDx = current.anchorX - current.currentX;
      const pullDy = current.anchorY - current.currentY;
      const pullDist = Math.hypot(pullDx, pullDy);

      dragRef.current = null;
      setDrag(null);

      // Launch opposite the slingshot pull if dragged, or away from center if quick-clicked!
      let escapeDir: -1 | 1;
      let escapeDy: number;
      let power = 1;

      if (pullDist > 14) {
        escapeDir = pullDx >= 0 ? 1 : -1;
        escapeDy = Math.max(-220, Math.min(220, pullDy * 2.2));
        power = Math.max(0.75, Math.min(1.25, 0.75 + (pullDist / MAX_PULL_PX) * 0.5));
      } else {
        const arenaW = arenaRect?.width ?? 800;
        const arenaH = arenaRect?.height ?? 380;
        escapeDir = current.anchorX > arenaW * 0.5 ? -1 : 1;
        escapeDy = (current.anchorY > arenaH * 0.5 ? -1 : 1) * (95 + Math.random() * 105);
      }

      launchShip(current.shipId, current.currentX, current.currentY, escapeDir, escapeDy, power);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, [launchShip, soundEnabled]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        unlockBirdAudio();
        playSlingshotDragSound(0.65);
      }
      return next;
    });
  }, []);

  const handleReset = useCallback(() => {
    dragRef.current = null;
    setDrag(null);
    setScore(0);
    setCombo(0);
    setBursts([]);
    setShips((prev) =>
      INITIAL_SHIPS.map((init, idx) => ({
        ...init,
        spawnCount: (prev[idx]?.spawnCount ?? 0) + 1,
      }))
    );
  }, []);

  // Compute aim trajectory dots while dragging a slingshot shot
  const pullDx = drag ? drag.anchorX - drag.currentX : 0;
  const pullDy = drag ? drag.anchorY - drag.currentY : 0;
  const pullDist = Math.hypot(pullDx, pullDy);

  return (
    <section id="arcade" className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <SectionHeading
          kicker="Mini-Game"
          lead="Catch The"
          outline="UFOs"
          caption="Drag back any saucer like a slingshot and release — or simply click it — to hear the elastic snap and Angry Birds–style launch cry."
        />

        <FocusFrame accent="cyan" className="p-4 sm:p-6">
          {/* Clean inline arcade stats & controls bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-purple-300/15">
            <div className="flex flex-wrap items-center gap-5 sm:gap-7">
              <div className="flex items-center gap-2">
                <Zap size={16} className="text-emerald-300" />
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-slate-400">
                  Launched
                </span>
                <span className="font-display text-xl font-bold text-white tabular-nums">
                  {score}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Trophy size={16} className="text-amber-300" />
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-slate-400">
                  Best
                </span>
                <span className="font-display text-xl font-bold text-amber-200 tabular-nums">
                  {bestScore}
                </span>
              </div>

              <AnimatePresence mode="popLayout">
                {combo >= 2 && (
                  <motion.span
                    key={combo}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.7, opacity: 0 }}
                    className="font-mono text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-md bg-amber-400/15 border border-amber-300/40 text-amber-200 tabular-nums"
                  >
                    Combo ×{combo}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleSound}
                aria-label={soundEnabled ? 'Mute game sound' : 'Unmute game sound'}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-sky-400/15 border border-purple-300/20 hover:border-sky-300/50 text-xs font-mono uppercase tracking-wider text-slate-200 hover:text-sky-200 transition-colors"
              >
                {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                <span>{soundEnabled ? 'Sound On' : 'Muted'}</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset game score and speeds"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-purple-400/15 border border-purple-300/20 hover:border-purple-300/50 text-xs font-mono uppercase tracking-wider text-slate-200 hover:text-purple-200 transition-colors"
              >
                <RotateCcw size={14} />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Contained interactive cosmic slingshot radar arena */}
          <div
            ref={arenaRef}
            onPointerDown={() => unlockBirdAudio()}
            className="relative w-full h-[340px] sm:h-[400px] md:h-[440px] rounded-xl overflow-hidden border border-sky-300/25 select-none touch-none"
            style={{
              background:
                'radial-gradient(ellipse 85% 60% at 50% 100%, rgba(56, 189, 248, 0.22), rgba(16, 10, 38, 0.9) 55%, #070312 100%)',
            }}
          >
            {/* Subtle radar reticle rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20"
            >
              <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full border border-dashed border-sky-300/60" />
              <div className="absolute w-80 h-80 sm:w-[26rem] sm:h-[26rem] rounded-full border border-purple-300/35" />
            </div>

            {/* Subtle crisp starfield */}
            {ARENA_STARS.map((star) => (
              <span
                key={star.id}
                aria-hidden="true"
                className="pointer-events-none absolute rounded-full bg-white"
                style={{
                  left: star.left,
                  top: star.top,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  opacity: star.opacity,
                }}
              />
            ))}

            {/* Glowing rubber slingshot bands & trajectory aim dots while dragging */}
            {drag && pullDist > 6 && (
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full z-20"
              >
                {/* Elastic pull bands */}
                <line
                  x1={drag.anchorX - 18}
                  y1={drag.anchorY}
                  x2={drag.currentX}
                  y2={drag.currentY}
                  stroke="#34d399"
                  strokeWidth={Math.max(2.5, 5 - pullDist / 45)}
                  strokeLinecap="round"
                />
                <line
                  x1={drag.anchorX + 18}
                  y1={drag.anchorY}
                  x2={drag.currentX}
                  y2={drag.currentY}
                  stroke="#38bdf8"
                  strokeWidth={Math.max(2.5, 5 - pullDist / 45)}
                  strokeLinecap="round"
                />
                {/* Anchor posts */}
                <circle cx={drag.anchorX - 18} cy={drag.anchorY} r="4.5" fill="#fde047" />
                <circle cx={drag.anchorX + 18} cy={drag.anchorY} r="4.5" fill="#fde047" />

                {/* Dotted slingshot launch preview */}
                {Array.from({ length: 6 }).map((_, i) => {
                  const t = (i + 1) * 0.42;
                  return (
                    <circle
                      key={i}
                      cx={drag.anchorX + pullDx * t}
                      cy={drag.anchorY + pullDy * t}
                      r={Math.max(2, 4.5 - i * 0.4)}
                      fill="#e0f2fe"
                      fillOpacity={0.85 - i * 0.12}
                    />
                  );
                })}
              </svg>
            )}

            {/* Gentle prompt overlay until first launch */}
            {score === 0 && !drag && (
              <div className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center px-4">
                <p className="font-mono text-xs tracking-[0.14em] uppercase text-sky-200/85 bg-[#0b0618]/70 border border-sky-300/25 px-4 py-1.5 rounded-md backdrop-blur-sm text-center">
                  Drag back &amp; release like a slingshot — or tap any UFO
                </p>
              </div>
            )}

            {/* Flying saucer ships contained strictly inside the arena */}
            {ships.map((ship) => {
              const isDraggingThis = drag?.shipId === ship.id;
              const fromX = ship.direction === 1 ? '-14%' : '114%';
              const toX = ship.direction === 1 ? '114%' : '-14%';
              const sizeClass =
                ship.kind === 'emerald'
                  ? 'w-24 sm:w-28 md:w-32'
                  : ship.kind === 'coral'
                  ? 'w-20 sm:w-24 md:w-28'
                  : 'w-20 sm:w-24';

              const shipContent =
                ship.kind === 'coral' ? (
                  <CoralSaucerSprite className={`${sizeClass} h-auto`} />
                ) : ship.kind === 'violet' ? (
                  <VioletSaucerSprite className={`${sizeClass} h-auto`} />
                ) : (
                  <EmeraldSaucerSprite
                    className={`${sizeClass} h-auto ${ship.direction === -1 ? '-scale-x-100' : ''}`}
                  />
                );

              // While dragging this ship, pin it smoothly right under the stretched slingshot band
              if (isDraggingThis && drag) {
                const tilt = Math.atan2(pullDy, pullDx) * (180 / Math.PI) * 0.18;
                return (
                  <div
                    key={`${ship.id}-${ship.spawnCount}`}
                    style={{
                      left: drag.currentX,
                      top: drag.currentY,
                      transform: `translate(-50%, -50%) scale(${ship.scale * 1.12}) rotate(${tilt}deg)`,
                    }}
                    className="absolute z-30 pointer-events-none select-none"
                  >
                    {shipContent}
                  </div>
                );
              }

              return (
                <motion.div
                  key={`${ship.id}-${ship.spawnCount}`}
                  initial={{ left: fromX, top: `${ship.yPct}%` }}
                  animate={
                    ship.escaping
                      ? {
                          left: ship.escapeDir === 1 ? '124%' : '-24%',
                          top: `calc(${ship.yPct}% + ${ship.escapeDy}px)`,
                          scale: [ship.scale * 1.28, ship.scale * 0.8, ship.scale * 0.4],
                          rotate: [0, ship.escapeSpin * 0.45, ship.escapeSpin],
                          opacity: [1, 1, 0],
                        }
                      : {
                          left: toX,
                          top: [
                            `${ship.yPct}%`,
                            `${Math.max(10, ship.yPct - 6)}%`,
                            `${Math.min(86, ship.yPct + 5)}%`,
                            `${Math.max(10, ship.yPct - 4)}%`,
                            `${ship.yPct}%`,
                          ],
                        }
                  }
                  transition={
                    ship.escaping
                      ? { duration: 0.56, ease: [0.36, 0, 0.66, -0.35] }
                      : {
                          left: { duration: ship.speedSec, repeat: Infinity, ease: 'linear' },
                          top: { duration: 3.8, repeat: Infinity, ease: 'easeInOut' },
                        }
                  }
                  className="absolute -translate-x-1/2 -translate-y-1/2 will-change-transform"
                >
                  <motion.button
                    type="button"
                    onPointerDown={(e) => handleShipPointerDown(ship, e)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        const rect = arenaRef.current?.getBoundingClientRect();
                        const x = (rect?.width ?? 600) * 0.5;
                        const y = ((rect?.height ?? 380) * ship.yPct) / 100;
                        launchShip(ship.id, x, y, ship.direction, -80, 1);
                      }
                    }}
                    whileHover={{ scale: 1.15, rotate: ship.direction * -6 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label="Drag or click to launch UFO spaceship"
                    className="cursor-grab active:cursor-grabbing touch-none group relative rounded-full bg-transparent p-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/80"
                  >
                    {shipContent}
                  </motion.button>
                </motion.div>
              );
            })}

            {/* Cartoon starburst puff & comic callout popups inside arena */}
            <AnimatePresence>
              {bursts.map((burst) => (
                <div
                  key={burst.id}
                  style={{ left: burst.x, top: burst.y }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20"
                >
                  <motion.span
                    initial={{ scale: 0.25, opacity: 0.9 }}
                    animate={{ scale: 2.1, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.48, ease: 'easeOut' }}
                    style={{ borderColor: burst.color }}
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full border-2"
                  />

                  {Array.from({ length: 8 }).map((_, idx) => {
                    const angle = (idx / 8) * Math.PI * 2;
                    const dist = 36 + (idx % 2) * 18;
                    return (
                      <motion.span
                        key={idx}
                        initial={{ x: 0, y: 0, scale: 1.05, opacity: 1 }}
                        animate={{
                          x: Math.cos(angle) * dist,
                          y: Math.sin(angle) * dist - 10,
                          scale: 0.15,
                          opacity: 0,
                        }}
                        transition={{ duration: 0.52, ease: 'easeOut' }}
                        style={{ backgroundColor: idx % 2 === 0 ? burst.color : '#ffffff' }}
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full"
                      />
                    );
                  })}

                  <motion.div
                    initial={{ scale: 0.4, y: 6, rotate: -10, opacity: 0 }}
                    animate={{ scale: [0.4, 1.2, 1], y: -32, rotate: [-10, 6, -3], opacity: [0, 1, 0] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    style={{ color: burst.color, textShadow: '0 2px 12px rgba(11,6,24,0.95)' }}
                    className="font-display text-lg sm:text-xl font-extrabold tracking-wider whitespace-nowrap"
                  >
                    {burst.word}
                  </motion.div>
                </div>
              ))}
            </AnimatePresence>
          </div>
        </FocusFrame>
      </div>
    </section>
  );
};

export default UfoGameSection;
