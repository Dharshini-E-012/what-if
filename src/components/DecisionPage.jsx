import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Brain,
  Target,
  Heart,
  Wallet,
  Briefcase,
} from "lucide-react";

export default function DecisionPage({
  onBack,
  onSimulate,
}) {
  const [decision, setDecision] = useState("");
  const [priorities, setPriorities] = useState([]);

  const priorityOptions = [
    {
      name: "Career Growth",
      icon: Briefcase,
    },
    {
      name: "Money",
      icon: Wallet,
    },
    {
      name: "Happiness",
      icon: Heart,
    },
    {
      name: "Personal Growth",
      icon: Brain,
    },
    {
      name: "Stability",
      icon: Target,
    },
  ];

  const togglePriority = (name) => {
    setPriorities((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name]
    );
  };

  const handleSimulate = () => {
    if (!decision.trim()) return;

    onSimulate({
      decision: decision.trim(),
      priorities,
    });
  };

  return (
    <main className="min-h-screen bg-[#050509] px-6 py-10 text-white">

      <div className="mx-auto max-w-4xl">

        {/* Back */}
        <button
          onClick={onBack}
          className="mb-12 flex items-center gap-2 text-sm text-gray-500 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >

          {/* Heading */}
          <div className="mb-4 flex items-center gap-2 text-sm text-violet-400">
            <Sparkles size={16} />
            STEP 01 · YOUR DECISION
          </div>

          <h1 className="text-4xl font-semibold md:text-6xl">
            What are you
            <br />

            <span className="text-gray-500">
              wondering about?
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-gray-400">
            Describe a decision you're considering.
            The AI will explore multiple possible futures
            based on your choice.
          </p>

          {/* Text area */}
          <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">

            <textarea
              value={decision}
              onChange={(e) => setDecision(e.target.value)}
              placeholder="Example: What if I choose a software job instead of pursuing higher studies?"
              className="min-h-[180px] w-full resize-none bg-transparent text-lg text-white outline-none placeholder:text-gray-700"
            />

            <div className="mt-4 text-right text-xs text-gray-600">
              {decision.length} characters
            </div>

          </div>

          {/* Priorities */}
          <div className="mt-12">

            <h2 className="text-xl font-medium">
              What matters most to you?
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Select the factors that should influence your simulation.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3">

              {priorityOptions.map(
                ({ name, icon: Icon }) => {
                  const selected =
                    priorities.includes(name);

                  return (
                    <button
                      key={name}
                      onClick={() =>
                        togglePriority(name)
                      }
                      className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition ${
                        selected
                          ? "border-violet-500/60 bg-violet-500/10 text-white"
                          : "border-white/10 bg-white/[0.02] text-gray-500 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      <Icon
                        size={19}
                        className={
                          selected
                            ? "text-violet-400"
                            : "text-gray-600"
                        }
                      />

                      {name}
                    </button>
                  );
                }
              )}

            </div>
          </div>

          {/* Simulate */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={!decision.trim()}
            onClick={handleSimulate}
            className="mt-12 flex items-center gap-3 rounded-full bg-white px-8 py-4 font-semibold text-black transition disabled:cursor-not-allowed disabled:opacity-30"
          >
            Simulate My Future

            <ArrowRight size={20} />
          </motion.button>

        </motion.div>
      </div>
    </main>
  );
}