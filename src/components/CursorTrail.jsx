import { useEffect, useRef } from "react";

export function CursorTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    // Skip on touch devices (phones/tablets)
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let points = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const handleMouseMove = (e) => {
      points.push({
        x: e.clientX,
        y: e.clientY,
        age: 0,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    const maxAge = 24; // Length of the trail (higher = longer tail)

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update & remove faded points
      points = points.filter((p) => {
        p.age += 1;
        return p.age < maxAge;
      });

      // Draw smooth tapered glowing ribbon
      for (let i = 1; i < points.length; i++) {
        const prev = points[i - 1];
        const curr = points[i];
        const life = 1 - curr.age / maxAge; // 1 = newest, 0 = oldest

        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(curr.x, curr.y);
        ctx.strokeStyle = `rgba(255, 255, 255, ${life * 0.45})`;
        ctx.lineWidth = life * 6;
        ctx.lineCap = "round";
        ctx.stroke();
      }

      // Draw subtle glowing dot right at the cursor tip
      if (points.length > 0) {
        const tip = points[points.length - 1];
        ctx.beginPath();
        ctx.arc(tip.x, tip.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-50 hidden md:block"
    />
  );
}
