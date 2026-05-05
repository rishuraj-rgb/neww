import { motion, useSpring, useMotionValue, useTransform } from "motion/react";
import { useEffect } from "react";

export default function MouseTracker() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 40, stiffness: 100 };
  const sx = useSpring(mouseX, springConfig);
  const sy = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Center relative coordinates (-0.5 to 0.5)
      mouseX.set((e.clientX / window.innerWidth) - 0.5);
      mouseY.set((e.clientY / window.innerHeight) - 0.5);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const x = useTransform(sx, [-0.5, 0.5], [-100, 100]);
  const y = useTransform(sy, [-0.5, 0.5], [-100, 100]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Primary Atmospheric Blob - Sleek Dark Neutral */}
      <motion.div
        style={{
          x,
          y,
          left: "50%",
          top: "50%",
          translateX: "-50%",
          translateY: "-50%",
        }}
        className="absolute w-[80vw] h-[80vw] max-w-[1200px] max-h-[1200px]"
      >
        <div className="w-full h-full bg-radial from-surface-high via-surface-low to-transparent blur-[140px] opacity-70 scale-150" />
      </motion.div>

      {/* Secondary Subtle Blob */}
      <motion.div
        style={{
          x: useTransform(x, (v) => v * -0.5),
          y: useTransform(y, (v) => v * -0.5),
          left: "40%",
          top: "60%",
          translateX: "-50%",
          translateY: "-50%",
        }}
        className="absolute w-[60vw] h-[60vw]"
      >
        <div className="w-full h-full bg-radial from-white/5 via-transparent to-transparent blur-[180px] opacity-10" />
      </motion.div>
    </div>
  );
}
