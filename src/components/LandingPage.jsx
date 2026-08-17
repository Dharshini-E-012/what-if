import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const particles = Array.from({ length: 45 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 5 + 4,
  delay: Math.random() * 4,
}));

function FutureNode({ className, delay = 0, label }) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0.4, 1, 0.4],
        scale: [0.9, 1.15, 0.9],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    >
      <div className="relative">
        <div className="absolute -inset-4 rounded-full bg-violet-500/20 blur-xl" />

        <div className="relative h-3 w-3 rounded-full bg-violet-400 shadow-[0_0_20px_rgba(167,139,250,0.9)]" />

        {label && (
          <span className="absolute left-6 top-1/2 hidden -translate-y-1/2 whitespace-nowrap text-xs text-gray-500 md:block">
            {label}
          </span>
        )}
      </div>
    </motion.div>
  );
}

export default function LandingPage({ onStart }) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050509] text-white">

      {/* Background */}
      <div className="pointer-events-none absolute inset-0">

        <div className="absolute left-1/2 top-[35%] h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[140px]" />

        <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[140px]" />

        <div className="absolute -left-40 top-0 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[140px]" />

        {/* Particles */}
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full bg-white"
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
            }}
            animate={{
              opacity: [0.1, 0.8, 0.1],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Future tree */}
        <svg
          className="absolute left-1/2 top-1/2 h-[700px] w-[1100px] -translate-x-1/2 -translate-y-1/2 opacity-50"
          viewBox="0 0 1100 700"
          fill="none"
        >
          <motion.path
            d="M550 700 C550 560 550 500 550 430"
            stroke="url(#gradient)"
            strokeWidth="2"
            strokeDasharray="8 10"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2 }}
          />

          <motion.path
            d="M550 430 C500 360 380 330 240 280"
            stroke="url(#gradient)"
            strokeWidth="2"
            strokeDasharray="8 10"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.4 }}
          />

          <motion.path
            d="M550 430 C600 360 720 330 860 280"
            stroke="url(#gradient)"
            strokeWidth="2"
            strokeDasharray="8 10"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.6 }}
          />

          <motion.path
            d="M240 280 C190 220 140 190 90 160"
            stroke="url(#gradient)"
            strokeWidth="1.5"
            strokeDasharray="6 10"
          />

          <motion.path
            d="M240 280 C260 210 300 170 340 120"
            stroke="url(#gradient)"
            strokeWidth="1.5"
            strokeDasharray="6 10"
          />

          <motion.path
            d="M860 280 C820 210 790 170 750 120"
            stroke="url(#gradient)"
            strokeWidth="1.5"
            strokeDasharray="6 10"
          />

          <motion.path
            d="M860 280 C920 220 970 190 1020 160"
            stroke="url(#gradient)"
            strokeWidth="1.5"
            strokeDasharray="6 10"
          />

          <defs>
            <linearGradient
              id="gradient"
              x1="0"
              y1="0"
              x2="1100"
              y2="700"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#8b5cf6" stopOpacity="0.1" />
              <stop
                offset="0.5"
                stopColor="#a78bfa"
                stopOpacity="0.8"
              />
              <stop
                offset="1"
                stopColor="#22d3ee"
                stopOpacity="0.1"
              />
            </linearGradient>
          </defs>
        </svg>

        <FutureNode
          className="left-[20%] top-[35%]"
          delay={0}
          label="Possible Future"
        />

        <FutureNode
          className="left-[31%] top-[25%]"
          delay={0.7}
          label="Career"
        />

        <FutureNode
          className="right-[20%] top-[35%]"
          delay={1.2}
          label="Alternative Future"
        />

        <FutureNode
          className="right-[31%] top-[25%]"
          delay={1.8}
          label="Life Path"
        />
      </div>

      {/* Main */}
      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-gray-300 backdrop-blur-xl"
        >
          <Sparkles size={15} className="text-violet-400" />
          AI-Powered Life Simulation
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl font-bold tracking-[-0.05em] md:text-8xl"
        >
          WHAT IF<span className="text-violet-500">?</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-400 md:text-xl"
        >
          Explore the life you haven't lived yet.
          <br />
          Simulate your decisions. Discover possible futures.
        </motion.p>

        <motion.button
          onClick={onStart}
          whileHover={{
            scale: 1.05,
            boxShadow: "0 0 40px rgba(139,92,246,0.35)",
          }}
          whileTap={{ scale: 0.97 }}
          className="group mt-10 flex items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-black"
        >
          Start Simulation

          <ArrowRight
            size={20}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </motion.button>

        <div className="mt-16 text-xs uppercase tracking-[0.25em] text-gray-600">
          Your future is not predetermined.
        </div>

      </section>
    </main>
  );
}