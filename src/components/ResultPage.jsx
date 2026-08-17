import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Brain,
  Heart,
  Wallet,
  Shield,
  TrendingUp,
  ChevronRight,
} from "lucide-react";

import FutureCard from "./FutureCard";
import Score from "./Score";

export default function ResultPage({
  data,
  onBack,
}) {
  const [selectedFuture, setSelectedFuture] =
    useState(null);

  return (
    <main className="min-h-screen bg-[#050509] px-6 py-10 text-white">

      <div className="mx-auto max-w-7xl">

        {/* Back */}
        <button
          onClick={onBack}
          className="mb-10 flex items-center gap-2 text-sm text-gray-500 hover:text-white"
        >
          <ArrowLeft size={18} />
          New Simulation
        </button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >

          <div className="flex items-center gap-2 text-sm text-violet-400">
            <Sparkles size={16} />
            SIMULATION COMPLETE
          </div>

          <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">
            Your possible futures
            <br />

            <span className="text-gray-500">
              have been mapped.
            </span>
          </h1>

          {/* Decision */}
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5">

            <p className="text-xs uppercase tracking-widest text-gray-600">
              Your decision
            </p>

            <p className="mt-2 text-lg text-gray-300">
              "{data.decision}"
            </p>

            {data.priorities?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">

                {data.priorities.map((priority) => (
                  <span
                    key={priority}
                    className="rounded-full bg-violet-500/10 px-3 py-1 text-xs text-violet-300"
                  >
                    {priority}
                  </span>
                ))}

              </div>
            )}

          </div>
        </motion.div>

        {/* Future Tree */}
        <section className="mt-16">

          <div className="mb-8">
            <p className="text-sm text-gray-500">
              FUTURE MAP
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
              Three paths. One decision.
            </h2>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#08080e] p-8 md:p-12">

            <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/10 blur-[100px]" />

            <div className="relative mx-auto h-[420px] max-w-5xl">

              {/* TODAY */}
              <div className="absolute left-1/2 top-5 -translate-x-1/2 text-center">
                <p className="text-xs text-gray-600">
                  TODAY
                </p>
              </div>

              {/* Main vertical */}
              <div className="absolute left-1/2 top-12 h-24 w-px bg-gradient-to-b from-violet-400/0 to-violet-400/70" />

              {/* Decision node */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute left-1/2 top-20 -translate-x-1/2"
              >
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-violet-400/50 bg-violet-500/10 shadow-[0_0_50px_rgba(139,92,246,0.25)]">
                  <Brain
                    className="text-violet-300"
                    size={24}
                  />
                </div>
              </motion.div>

              {/* Connecting lines */}
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 1000 420"
                preserveAspectRatio="none"
              >
                <path
                  d="M500 150 C500 220 170 210 170 300"
                  stroke="rgba(139,92,246,0.5)"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="8 8"
                />

                <path
                  d="M500 150 C500 220 500 210 500 300"
                  stroke="rgba(34,211,238,0.7)"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="8 8"
                />

                <path
                  d="M500 150 C500 220 830 210 830 300"
                  stroke="rgba(52,211,153,0.5)"
                  strokeWidth="2"
                  fill="none"
                  strokeDasharray="8 8"
                />
              </svg>

              {/* Challenging */}
              <div className="absolute left-[17%] top-[300px] -translate-x-1/2 text-center">
                <div className="mx-auto h-4 w-4 rounded-full bg-violet-400 shadow-[0_0_20px_rgba(167,139,250,0.8)]" />

                <p className="mt-4 text-xs text-gray-500">
                  CHALLENGING
                </p>
              </div>

              {/* Realistic */}
              <div className="absolute left-1/2 top-[300px] -translate-x-1/2 text-center">
                <div className="mx-auto h-4 w-4 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.8)]" />

                <p className="mt-4 text-xs text-gray-500">
                  REALISTIC
                </p>
              </div>

              {/* Optimistic */}
              <div className="absolute left-[83%] top-[300px] -translate-x-1/2 text-center">
                <div className="mx-auto h-4 w-4 rounded-full bg-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.8)]" />

                <p className="mt-4 text-xs text-gray-500">
                  OPTIMISTIC
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Future Cards */}
        <section className="mt-16">

          <div className="mb-8">
            <p className="text-sm text-gray-500">
              POSSIBLE OUTCOMES
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
              Where could this lead?
            </h2>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">

            <FutureCard
              icon="🌧️"
              title="The Challenging Path"
              subtitle="Higher uncertainty"
              accent="bg-violet-500"
              description="Unexpected obstacles slow your progress, but they create opportunities to develop resilience and new skills."
              onExplore={() =>
                setSelectedFuture("challenging")
              }
            />

            <FutureCard
              icon="🌌"
              title="The Realistic Path"
              subtitle="Most probable scenario"
              accent="bg-cyan-500"
              description="Steady progress with a mixture of opportunities and challenges. Your choices gradually shape the outcome."
              onExplore={() =>
                setSelectedFuture("realistic")
              }
            />

            <FutureCard
              icon="✨"
              title="The Optimistic Path"
              subtitle="High potential"
              accent="bg-emerald-500"
              description="Strong opportunities align in your favor, leading to accelerated growth and greater possibilities."
              onExplore={() =>
                setSelectedFuture("optimistic")
              }
            />

          </div>
        </section>

        {/* Scores */}
        <section className="mt-16">

          <div className="mb-8">

            <p className="text-sm text-gray-500">
              IMPACT ANALYSIS
            </p>

            <h2 className="mt-2 text-2xl font-semibold">
              How this decision could affect your life
            </h2>

          </div>

          <div className="grid gap-4 md:grid-cols-2">

            <Score
              icon={TrendingUp}
              label="Career Growth"
              value={88}
            />

            <Score
              icon={Wallet}
              label="Financial Potential"
              value={76}
            />

            <Score
              icon={Heart}
              label="Personal Fulfillment"
              value={82}
            />

            <Score
              icon={Shield}
              label="Stability"
              value={69}
            />

          </div>
        </section>

        {/* Disclaimer */}
        <div className="mt-16 border-t border-white/5 pt-8 text-center text-xs leading-6 text-gray-600">
          These scenarios are AI-generated possibilities, not predictions.
          Your actual future depends on circumstances and decisions that
          cannot be fully modeled.
        </div>

      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedFuture && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-6 backdrop-blur-md"
            onClick={() => setSelectedFuture(null)}
          >

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.95,
                y: 20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.95,
              }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl border border-white/10 bg-[#0b0b12] p-8 shadow-2xl"
            >

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-xs uppercase tracking-widest text-violet-400">
                    Future exploration
                  </p>

                  <h2 className="mt-2 text-3xl font-semibold">
                    {selectedFuture === "optimistic"
                      ? "The Optimistic Path"
                      : selectedFuture === "challenging"
                      ? "The Challenging Path"
                      : "The Realistic Path"}
                  </h2>

                </div>

                <button
                  onClick={() =>
                    setSelectedFuture(null)
                  }
                  className="text-gray-500 hover:text-white"
                >
                  ✕
                </button>

              </div>

              <div className="mt-8 space-y-5">

                {[
                  [
                    "YEAR 1",
                    "You begin adapting to your new path."
                  ],
                  [
                    "YEAR 3",
                    "Your accumulated choices begin producing noticeable results."
                  ],
                  [
                    "YEAR 5",
                    "Your experience opens new opportunities and decisions."
                  ],
                ].map(([year, text]) => (

                  <div
                    key={year}
                    className="rounded-2xl border border-white/5 bg-white/[0.03] p-5"
                  >

                    <p className="text-xs text-violet-400">
                      {year}
                    </p>

                    <p className="mt-2 text-gray-300">
                      {text}
                    </p>

                  </div>

                ))}

              </div>

              <button
                onClick={() =>
                  setSelectedFuture(null)
                }
                className="mt-8 flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black"
              >
                Continue exploring
                <ArrowRight size={17} />
              </button>

            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}