import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Confetti } from "./Confetti";

export const ScratchCard = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const drawing = useRef(false);
  const hasTriggeredReveal = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#3a2a6b");
    grad.addColorStop(0.5, "#6b4ea8");
    grad.addColorStop(1, "#3a2a6b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(232, 200, 130, 0.92)";
    ctx.font = "600 18px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✦  SCRATCH HERE  ✦", w / 2, h / 2);
  }, []);

  const scratch = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas || hasTriggeredReveal.current) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const sx = ((x - rect.left) / rect.width) * canvas.width;
    const sy = ((y - rect.top) / rect.height) * canvas.height;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(sx, sy, 32, 0, Math.PI * 2);
    ctx.fill();

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    for (let i = 3; i < data.length; i += 32) if (data[i] === 0) cleared++;
    const revealPercentage = cleared / (data.length / 32);

    if (revealPercentage > 0.3 && !hasTriggeredReveal.current) {
      hasTriggeredReveal.current = true;
      setTimeout(() => {
        revealCard();
      }, 200);
    }
  };

  const revealCard = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const startOpacity = 1;
    const animationDuration = 600;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / animationDuration, 1);
      canvas.style.opacity = String(startOpacity * (1 - progress));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setRevealed(true);
        setShowConfetti(true);
        window.setTimeout(() => setShowConfetti(false), 2800);
      }
    };

    animate();
  };

  return (
    <>
      <div className="relative w-full max-w-md mx-auto aspect-[3/2] rounded-xl overflow-hidden border border-gold/40 shadow-royal">
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-midnight-soft to-royal text-center p-6"
          animate={revealed ? { scale: 1.05 } : { scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <p className="font-display text-[10px] tracking-[0.4em] text-gold/80 mb-3">
            YOU'RE INVITED
          </p>
          <p className="font-names text-5xl text-gradient-gold leading-none">
            Sam & Sofía
          </p>
          <p className="font-serif-elegant text-champagne mt-3">June 14, 2026</p>
          <p className="font-display text-xs tracking-[0.3em] text-champagne/70 mt-1">
            SUNDAY · 5:00 PM
          </p>
        </motion.div>
        <canvas
          ref={canvasRef}
          width={600}
          height={400}
          className={`absolute inset-0 w-full h-full cursor-pointer transition-opacity duration-700 ${revealed ? "opacity-0 pointer-events-none" : "opacity-100"}`}
          onMouseDown={(e) => {
            drawing.current = true;
            scratch(e.clientX, e.clientY);
          }}
          onMouseUp={() => (drawing.current = false)}
          onMouseLeave={() => (drawing.current = false)}
          onMouseMove={(e) => drawing.current && scratch(e.clientX, e.clientY)}
          onTouchStart={(e) => {
            drawing.current = true;
            const t = e.touches[0];
            scratch(t.clientX, t.clientY);
          }}
          onTouchEnd={() => (drawing.current = false)}
          onTouchMove={(e) => {
            const t = e.touches[0];
            if (drawing.current) scratch(t.clientX, t.clientY);
          }}
        />
      </div>
      {showConfetti && <Confetti />}
    </>
  );
};