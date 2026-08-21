import { useEffect, useRef, useState } from "react";

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

/**
 * Decorative hero video. Runs on phones as well as desktop.
 *
 * The still image underneath is never removed and stays the LCP element, so if
 * the video is blocked, slow, unsupported, or refused by the browser the hero
 * still looks finished.
 *
 * Not mounted at all when any of these is true:
 *   - the visitor has reduced motion turned on
 *   - the browser reports data saver
 *   - the connection reports slower than 4g
 */
export function HeroVideo({ mp4, webm }: { mp4: string; webm?: string | undefined }) {
  const [mount, setMount] = useState(false);
  const [ready, setReady] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const conn = (navigator as Navigator & { connection?: NetworkInfo }).connection;
    if (conn?.saveData) return;
    if (conn?.effectiveType && conn.effectiveType !== "4g") return;

    let timer = 0;
    const arm = () => {
      timer = window.setTimeout(() => setMount(true), 700);
    };

    if (document.readyState === "complete") {
      arm();
    } else {
      window.addEventListener("load", arm, { once: true });
    }

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", arm);
    };
  }, []);

  /**
   * iOS will only autoplay when the element is genuinely muted and inline.
   * React does not always reflect the muted prop onto the DOM node, so it is
   * set imperatively here before play is attempted. If iOS still refuses, for
   * example in Low Power Mode, the rejection is swallowed and the still image
   * simply remains visible.
   */
  useEffect(() => {
    const el = ref.current;
    if (!mount || !el) return;

    el.muted = true;
    el.defaultMuted = true;
    el.playsInline = true;

    const attempt = () => {
      const p = el.play();
      if (p && typeof p.catch === "function") p.catch(() => undefined);
    };

    attempt();
    el.addEventListener("loadeddata", attempt);

    // Safari on iOS pauses background video when the tab is restored.
    const onVisible = () => {
      if (document.visibilityState === "visible" && el.paused) attempt();
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      el.removeEventListener("loadeddata", attempt);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [mount]);

  if (!mount) return null;

  return (
    <video
      ref={ref}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
      disablePictureInPicture
      onCanPlay={() => setReady(true)}
      onPlaying={() => setReady(true)}
      className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-out ${
        ready ? "opacity-45" : "opacity-0"
      }`}
    >
      {webm ? <source src={webm} type="video/webm" /> : null}
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
