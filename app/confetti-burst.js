"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function ConfettiBurst() {
  const [viewport, setViewport] = useState(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    function updateViewport() {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    updateViewport();
    window.addEventListener("resize", updateViewport);

    return () => {
      window.removeEventListener("resize", updateViewport);
    };
  }, []);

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
      onConfettiComplete={() => setActive(false)}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 50,
      }}
    />
  );
}
