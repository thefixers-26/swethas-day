import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";

interface Sparkle {
  id: number;
  x: number;
  y: number;
  timestamp: number;
}

export const CursorSparkles = () => {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    let sparkleId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const newSparkle: Sparkle = {
        id: sparkleId++,
        x: e.clientX,
        y: e.clientY,
        timestamp: Date.now(),
      };

      setSparkles((prev) => [...prev, newSparkle]);

      // Remove sparkle after animation
      setTimeout(() => {
        setSparkles((prev) => prev.filter((s) => s.id !== newSparkle.id));
      }, 1000);
    };

    // Throttle sparkle creation
    let lastSparkleTime = 0;
    const throttledMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastSparkleTime > 100) {
        handleMouseMove(e);
        lastSparkleTime = now;
      }
    };

    window.addEventListener("mousemove", throttledMouseMove);
    return () => window.removeEventListener("mousemove", throttledMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {sparkles.map((sparkle) => (
        <Sparkles
          key={sparkle.id}
          className="absolute text-champagne animate-ping"
          style={{
            left: sparkle.x - 12,
            top: sparkle.y - 12,
            width: 24,
            height: 24,
          }}
        />
      ))}
    </div>
  );
};
