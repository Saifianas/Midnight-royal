import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  delay: number;
  duration: number;
  rotation: number;
  size: number;
  color: string;
  type: "confetti" | "sparkle" | "rocket" | "prop" | "firecracker";
  shape?: string;
}

export const Confetti = () => {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    const colors = ["#e8c882", "#d4af37", "#ffd700", "#b8860b", "#daa520"];
    const props = ["🎈", "💐", "🎁", "✨"];
    const fireworks = ["🧨", "🎆", "💥"];
    const generated: ConfettiPiece[] = [];

    for (let i = 0; i < 80; i++) {
      const roll = Math.random();
      const type: ConfettiPiece["type"] =
        roll > 0.92
          ? "rocket"
          : roll > 0.82
          ? "firecracker"
          : roll > 0.65
          ? "prop"
          : roll > 0.45
          ? "sparkle"
          : "confetti";

      generated.push({
        id: i,
        x: Math.random() * 100,
        y: type === "rocket" ? 110 : type === "prop" ? -15 : Math.random() * 20 - 10,
        delay: Math.random() * 0.3,
        duration: 1.5 + Math.random() * 1.2,
        rotation: Math.random() * 720,
        size: Math.random() * 10 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        type,
        shape:
          type === "prop"
            ? props[Math.floor(Math.random() * props.length)]
            : type === "firecracker"
            ? fireworks[Math.floor(Math.random() * fireworks.length)]
            : undefined,
      });
    }

    setPieces(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {pieces.map((piece) => {
        const common = {
          key: piece.id,
          className: "absolute",
          initial: {
            left: `${piece.x}%`,
            top: `${piece.y}%`,
            opacity: 1,
            rotate: 0,
          },
          transition: {
            duration: piece.duration,
            delay: piece.delay,
            ease: "easeOut",
          },
        } as const;

        if (piece.type === "rocket") {
          return (
            <motion.div
              {...common}
              animate={{
                left: `${piece.x + (Math.random() - 0.5) * 20}%`,
                top: "-15%",
                opacity: 0,
                rotate: piece.rotation,
              }}
            >
              <div
                className="text-2xl drop-shadow-lg"
                style={{ transform: "translateX(-50%)" }}
              >
                🚀
              </div>
            </motion.div>
          );
        }

        if (piece.type === "prop") {
          return (
            <motion.div
              {...common}
              animate={{
                left: `${piece.x + (Math.random() - 0.5) * 20}%`,
                top: "110%",
                opacity: 0,
                scale: [0.9, 1.05, 0.8],
              }}
            >
              <div
                className="text-2xl"
                style={{ filter: `drop-shadow(0 0 8px ${piece.color})` }}
              >
                {piece.shape}
              </div>
            </motion.div>
          );
        }

        if (piece.type === "firecracker") {
          return (
            <motion.div
              {...common}
              animate={{
                left: `${piece.x + (Math.random() - 0.5) * 12}%`,
                top: `${Math.random() * 40}%`,
                opacity: [1, 0.6, 0],
                scale: [0.8, 1.1, 0.6],
              }}
            >
              <div
                className="text-3xl"
                style={{ filter: `drop-shadow(0 0 8px ${piece.color})` }}
              >
                {piece.shape}
              </div>
            </motion.div>
          );
        }

        return (
          <motion.div
            {...common}
            animate={{
              left: `${piece.x + (Math.random() - 0.5) * 30}%`,
              top: "110%",
              opacity: 0,
              scale: 0,
              rotate: piece.rotation,
            }}
          >
            {piece.type === "sparkle" ? (
              <div
                className="text-2xl"
                style={{
                  opacity: 0.8,
                  filter: `drop-shadow(0 0 6px ${piece.color})`,
                }}
              >
                ✨
              </div>
            ) : (
              <div
                className="rounded-full"
                style={{
                  backgroundColor: piece.color,
                  width: `${piece.size}px`,
                  height: `${piece.size}px`,
                  boxShadow: `0 0 12px ${piece.color}`,
                }}
              />
            )}
          </motion.div>
        );
      })}
    </div>
  );
};
