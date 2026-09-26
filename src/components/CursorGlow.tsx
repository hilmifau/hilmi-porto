"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorGlow() {
  const cursorX = useMotionValue(-500);
  const cursorY = useMotionValue(-500);
  const springX = useSpring(cursorX, { stiffness: 80, damping: 25, mass: 0.5 });
  const springY = useSpring(cursorY, { stiffness: 80, damping: 25, mass: 0.5 });
  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;
    const move = (e: MouseEvent) => {
      if (isMounted.current) {
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
      }
    };
    window.addEventListener("mousemove", move);
    return () => {
      isMounted.current = false;
      window.removeEventListener("mousemove", move);
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: "fixed",
        left: springX,
        top: springY,
        pointerEvents: "none",
        zIndex: 1,
        width: 300,
        height: 300,
        borderRadius: "50%",
        transform: "translate(-50%, -50%)",
        background: "radial-gradient(circle, rgba(80,250,123,0.05) 0%, transparent 70%)",
        filter: "blur(40px)",
      }}
    />
  );
}
