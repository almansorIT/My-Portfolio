"use client";

import { useEffect, useId, useRef, useState } from "react";
import styles from "./TissueHero.module.css";

// Keep this array outside components (or memoize it) so the loop doesn't restart on every render.
// Use "\n" to force a line break on the tissue.
export const DEFAULT_SKILLS = [
  "ASP.NET Core", "DevOps & SRE", "Next.js", "React", "MongoDB", "MySQL",
  "Docker", "Kubernetes", "Azure", "CI/CD", "RabbitMQ", "Redis",
  "API Gateway\n& BFF",
];

type Props = { skills?: string[] };

const SVG_NS = "http://www.w3.org/2000/svg";
const MAX_TEXT_WIDTH = 150;
const HIDDEN_HAND = "translate(70px, -340px) rotate(8deg)";
const PULLED = "translate(0px, -175px) rotate(-4deg)";

// Initial poses so the first paint (SSR) matches the start of the loop
const INITIAL_HAND = { transform: HIDDEN_HAND };
const INITIAL_SHEET = { transform: "translate(0px, 45px) rotate(0deg)" };

function setSkill(text: SVGTextElement, label: string) {
  text.textContent = "";
  text.setAttribute("font-size", "22");
  const lines = label.split("\n");
  lines.forEach((line, i) => {
    const t = document.createElementNS(SVG_NS, "tspan");
    t.setAttribute("x", "200");
    t.setAttribute("dy", i === 0 ? `${-(lines.length - 1) * 13}` : "26");
    t.textContent = line;
    text.appendChild(t);
  });
  const widest = Math.max(
    ...Array.from(text.children).map((t) => (t as SVGTextContentElement).getComputedTextLength()),
  );
  if (widest > MAX_TEXT_WIDTH) {
    text.setAttribute("font-size", String(Math.floor((22 * MAX_TEXT_WIDTH) / widest)));
  }
}

function setPose(el: SVGElement, transform: string, opacity = 1) {
  el.style.transform = transform;
  el.style.opacity = String(opacity);
}

export default function TissueHero({ skills = DEFAULT_SKILLS }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const clipAbove = `above-slot-${uid}`;
  const clipFront = `front-face-${uid}`;

  const stageRef = useRef<HTMLDivElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<SVGGElement>(null);
  const handRef = useRef<SVGGElement>(null);
  const indexRef = useRef<SVGRectElement>(null);
  const thumbRef = useRef<SVGRectElement>(null);
  const textRef = useRef<SVGTextElement>(null);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [staticIndex, setStaticIndex] = useState(0);

  const pausedRef = useRef({ user: false, offscreen: false });
  const syncRef = useRef<() => void>(() => {});
  const skillsRef = useRef(skills);
  const skillsKey = skills.join("\u0000");

  // Keep the latest list for the loop (declared before the loop so it runs first)
  useEffect(() => {
    skillsRef.current = skills;
  }, [skills]);

  // Track the OS reduced-motion setting
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Forward the user's pause choice to the running loop
  useEffect(() => {
    pausedRef.current.user = userPaused;
    syncRef.current();
  }, [userPaused]);

  // Animated loop
  useEffect(() => {
    if (reducedMotion) return;
    const stage = stageRef.current, ticker = tickerRef.current;
    const sheet = sheetRef.current, hand = handRef.current;
    const index = indexRef.current, thumb = thumbRef.current, text = textRef.current;
    if (!stage || !ticker || !sheet || !hand || !index || !thumb || !text) return;

    const running = new Set<Animation>();
    let cancelled = false;

    const isPaused = () =>
      pausedRef.current.user || pausedRef.current.offscreen || document.hidden;
    const sync = () => running.forEach((a) => (isPaused() ? a.pause() : a.play()));
    syncRef.current = sync;

    const play = (el: Element, frames: Keyframe[], opts: KeyframeAnimationOptions) => {
      const a = el.animate(frames, { fill: "forwards", ...opts });
      running.add(a);
      if (isPaused()) a.pause();
      return a.finished.then(() => {
        try { a.commitStyles(); } catch { /* not rendered */ }
        a.cancel();
        running.delete(a);
      });
    };
    const wait = (ms: number) => play(ticker, [{ opacity: 0 }, { opacity: 0 }], { duration: ms });

    async function cycle(label: string) {
      setSkill(text!, label);
      setPose(sheet!, INITIAL_SHEET.transform);
      setPose(hand!, HIDDEN_HAND);
      setPose(index!, "rotate(20deg)");
      setPose(thumb!, "rotate(-24deg)");

      // New tissue pops out of the slot
      await play(sheet!, [
        { transform: "translate(0px, 45px) rotate(0deg)" },
        { transform: "translate(0px, -6px) rotate(0deg)", offset: 0.7 },
        { transform: "translate(0px, 0px) rotate(0deg)" },
      ], { duration: 500, easing: "ease-out" });
      await wait(250);

      // Hand reaches down
      await play(hand!, [
        { transform: HIDDEN_HAND },
        { transform: "translate(0px, 0px) rotate(0deg)" },
      ], { duration: 750, easing: "cubic-bezier(.2,.8,.2,1)" });

      // Pinch
      await Promise.all([
        play(index!, [{ transform: "rotate(20deg)" }, { transform: "rotate(0deg)" }], { duration: 180, easing: "ease-in" }),
        play(thumb!, [{ transform: "rotate(-24deg)" }, { transform: "rotate(0deg)" }], { duration: 180, easing: "ease-in" }),
      ]);
      await wait(120);

      // Pull: the skill emerges from the slot
      const pull = { duration: 1000, easing: "cubic-bezier(.45,0,.2,1)" };
      const rest = { transform: "translate(0px, 0px) rotate(0deg)" };
      await Promise.all([
        play(hand!, [rest, { transform: PULLED }], pull),
        play(sheet!, [rest, { transform: PULLED }], pull),
      ]);
      await wait(1500);

      // Carry it away
      const away = { duration: 850, easing: "cubic-bezier(.5,0,.8,.4)" };
      const from = { transform: PULLED, opacity: 1 };
      const to = { transform: "translate(170px, -420px) rotate(14deg)", opacity: 0 };
      await Promise.all([play(hand!, [from, to], away), play(sheet!, [from, to], away)]);
      await wait(300);
    }

    const io = new IntersectionObserver(([entry]) => {
      pausedRef.current.offscreen = !entry.isIntersecting;
      sync();
    });
    io.observe(stage);
    document.addEventListener("visibilitychange", sync);

    (async () => {
      let i = 0;
      while (!cancelled) {
        const list = skillsRef.current;
        try {
          await cycle(list[i % list.length]);
        } catch {
          return; // cancelled on unmount
        }
        i = (i + 1) % list.length;
      }
    })();

    return () => {
      cancelled = true;
      running.forEach((a) => a.cancel());
      running.clear();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      syncRef.current = () => {};
    };
  }, [reducedMotion, skillsKey]);

  // Static pose for reduced motion
  useEffect(() => {
    if (!reducedMotion) return;
    const sheet = sheetRef.current, hand = handRef.current;
    const index = indexRef.current, thumb = thumbRef.current, text = textRef.current;
    if (!sheet || !hand || !index || !thumb || !text) return;
    const list = skillsRef.current;
    setSkill(text, list[staticIndex % list.length]);
    setPose(sheet, PULLED);
    setPose(hand, PULLED);
    setPose(index, "rotate(0deg)");
    setPose(thumb, "rotate(0deg)");
  }, [reducedMotion, staticIndex, skillsKey]);

  const controlLabel = reducedMotion
    ? "Show next skill"
    : userPaused ? "Play animation" : "Pause animation";

  return (
    <div className={styles.stage} ref={stageRef}>
      <h2 className={styles.srOnly}>Skills</h2>
      <ul className={styles.srOnly}>
        {skills.map((s) => <li key={s}>{s.replace("\n", " ")}</li>)}
      </ul>

      <svg viewBox="0 -50 400 500" aria-hidden="true" focusable="false" className={styles.svg}>
        <defs>
          <clipPath id={clipAbove}>
            <rect x="0" y="-600" width="400" height="888" />
          </clipPath>
          <clipPath id={clipFront}>
            <rect x="70" y="300" width="260" height="120" rx="10" />
          </clipPath>
        </defs>

        <ellipse cx="200" cy="426" rx="150" ry="10" className={styles.shadow} />

        <polygon points="70,302 330,302 308,272 92,272" className={styles.boxTop} strokeWidth="3" strokeLinejoin="round" />
        <ellipse cx="200" cy="287" rx="92" ry="7" className={styles.slot} />

        <g clipPath={`url(#${clipAbove})`}>
          <g ref={sheetRef} className={styles.sheet} style={INITIAL_SHEET}>
            <path className={styles.tissueShade}
              d="M121,470 L123,304 C124,284 146,266 166,270 C180,273 188,256 204,254 C219,256 227,273 242,270 C262,266 284,284 285,304 L287,470 Z" />
            <path className={styles.tissue} strokeWidth="3" strokeLinejoin="round"
              d="M115,470 L117,300 C118,280 140,262 160,266 C175,269 185,252 200,250 C215,252 225,269 240,266 C260,262 282,280 283,300 L285,470 Z" />
            <path className={styles.fold} d="M150,300 C165,310 175,306 185,318" />
            <path className={styles.fold} d="M252,420 C240,428 232,424 222,434" />
            <text ref={textRef} className={styles.skillText} x="200" y="372" textAnchor="middle" fontSize="22" />
          </g>
        </g>

        <rect x="70" y="300" width="260" height="120" rx="10" className={styles.boxFront} />
        <g clipPath={`url(#${clipFront})`} className={styles.wave}>
          <path d="M60,322 q 32.5,-12 65,0 t 65,0 t 65,0 t 65,0 t 65,0" />
          <path d="M60,410 q 32.5,-12 65,0 t 65,0 t 65,0 t 65,0 t 65,0" />
        </g>
        <rect x="70" y="300" width="260" height="120" rx="10" fill="none" className={styles.outline} strokeWidth="3" />
        <text x="200" y="372" textAnchor="middle" className={styles.boxLabel}>skills</text>
        <text x="200" y="394" textAnchor="middle" className={styles.boxSub}>infinite supply, one at a time</text>

        <g ref={handRef} className={styles.hand} style={INITIAL_HAND}>
          <rect ref={indexRef} className={`${styles.skin} ${styles.finger}`} x="186" y="208" width="13" height="44" rx="6.5" strokeWidth="3" />
          <rect ref={thumbRef} className={`${styles.skin} ${styles.finger}`} x="202" y="214" width="13" height="38" rx="6.5" strokeWidth="3" />
          <rect className={styles.skin} x="170" y="160" width="58" height="58" rx="18" strokeWidth="3" />
          <rect className={styles.skin} x="171" y="200" width="15" height="22" rx="7.5" strokeWidth="3" />
          <rect className={styles.sleeve} x="175" y="-160" width="48" height="330" strokeWidth="3" />
          <rect className={styles.cuff} x="171" y="156" width="56" height="16" rx="4" strokeWidth="3" />
        </g>
      </svg>

      <div ref={tickerRef} className={styles.ticker} />

      <button
        type="button"
        className={styles.control}
        onClick={() =>
          reducedMotion ? setStaticIndex((i) => i + 1) : setUserPaused((p) => !p)
        }
      >
        {controlLabel}
      </button>
    </div>
  );
}
