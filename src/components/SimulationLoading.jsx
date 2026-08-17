import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function SimulationLoading({ onComplete }) {
  const steps = [
    "Understanding your decision",
    "Mapping possible outcomes",
    "Analyzing risks and opportunities",
    "Constructing possible futures",
  ];

  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((value) => {
        if (value >= steps.length - 1) {
          clearInterval(interval);
          setTimeout(onComplete, 700);
          return value;
        }

        return value + 1;
      });
    }, 900);

    return () => clearInterval(interval);
  }, [onComplete, steps.length]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#050509] px-6 text-white">
      <div className="w-full max-w-xl text-center">

        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="mx-auto mb-10 flex h-24 w-24 items-center justify-center rounded-full border border-violet-500/30 bg-violet-500/10"
        >
          <Sparkles
            className="text-violet-400"
            size={32}
          />
        </motion.div>

        <h1 className="text-3xl font-semibold">
          Simulating your future
          <span className="text-violet-400">...</span>
        </h1>

        <p className="mt-4 text-gray-500">
          Exploring possible paths based on your decision.
        </p>

        <div className="mt-10 space-y-4 text-left">
          {steps.map((step, index) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: -10 }}
              animate={{
                opacity: index <= currentStep ? 1 : 0.25,
                x: 0,
              }}
              className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-4"
            >
              <div
                className={`h-2.5 w-2.5 rounded-full ${
                  index <= currentStep
                    ? "bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.8)]"
                    : "bg-gray-700"
                }`}
              />

              <span className="text-sm text-gray-400">
                {step}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}