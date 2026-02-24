import { motion } from "framer-motion";

const shapes = [
  { size: 80, x: "10%", y: "20%", delay: 0, duration: 7, color: "neon-blue" },
  { size: 120, x: "80%", y: "15%", delay: 1, duration: 9, color: "neon-purple" },
  { size: 60, x: "70%", y: "70%", delay: 2, duration: 6, color: "neon-cyan" },
  { size: 100, x: "20%", y: "75%", delay: 0.5, duration: 8, color: "neon-blue" },
  { size: 50, x: "50%", y: "40%", delay: 1.5, duration: 10, color: "neon-purple" },
  { size: 70, x: "90%", y: "50%", delay: 3, duration: 7, color: "neon-cyan" },
  { size: 40, x: "30%", y: "10%", delay: 2, duration: 12, color: "neon-blue" },
  { size: 35, x: "60%", y: "85%", delay: 4, duration: 11, color: "neon-purple" },
  { size: 25, x: "15%", y: "55%", delay: 1, duration: 9, color: "neon-cyan" },
  { size: 30, x: "85%", y: "35%", delay: 3.5, duration: 13, color: "neon-blue" },
];

const FloatingShapes = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.x,
            top: shape.y,
            background: `radial-gradient(circle, hsl(var(--${shape.color}) / 0.2) 0%, hsl(var(--${shape.color}) / 0.05) 60%, transparent 100%)`,
            filter: 'blur(8px)',
          }}
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            scale: [1, 1.3, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            delay: shape.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default FloatingShapes;
