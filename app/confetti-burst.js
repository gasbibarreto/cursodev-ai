"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";

const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

const CONFETTI_STYLE = {
  position: "fixed",
  inset: 0,
  pointerEvents: "none",
  zIndex: 50,
};

export default function ConfettiBurst() {
  const [viewport, setViewport] = useState(null);
  const [active, setActive] = useState(true);

  const handleComplete = useCallback(() => {
    setActive(false);
  }, []);

  useEffect(() => {
    if (!active) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let resizeFrameId = null;

    function updateViewport() {
      setViewport((current) => {
        const width = window.innerWidth;
        const height = window.innerHeight;

        if (current && current.width === width && current.height === height) {
          return current;
        }

        return { width, height };
      });
    }

    function handleResize() {
      if (resizeFrameId !== null) {
        return;
      }

      resizeFrameId = window.requestAnimationFrame(() => {
        resizeFrameId = null;
        updateViewport();
      });
    }

    const useIdleCallback = typeof window.requestIdleCallback === "function";
    const startHandle = useIdleCallback
      ? window.requestIdleCallback(updateViewport, { timeout: 250 })
      : window.requestAnimationFrame(updateViewport);

    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      if (useIdleCallback) {
        window.cancelIdleCallback(startHandle);
      } else {
        window.cancelAnimationFrame(startHandle);
      }

      if (resizeFrameId !== null) {
        window.cancelAnimationFrame(resizeFrameId);
      }

      window.removeEventListener("resize", handleResize);
    };
  }, [active]);

  if (!active || !viewport) {
    return null;
  }

  return (
    <Confetti
      width={viewport.width}
      height={viewport.height}
      numberOfPieces={240}
      recycle={false}
      gravity={0.22}
      onConfettiComplete={handleComplete}
      aria-hidden="true"
      style={CONFETTI_STYLE}
    />
  );
}
