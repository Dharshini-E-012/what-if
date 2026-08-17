import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export default function FutureCard({
  icon,
  title,
  subtitle,
  description,
  accent,
  onExplore,
}) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-6"
    >
      <div
        className={`absolute -right-20 -top-20 h-40 w-40 rounded-full ${accent} opacity-10 blur-3xl`}
      />

      <div className="relative">
        <div className="flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-xl">
            {icon}
          </div>

          <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-500">
            Possible
          </span>
        </div>

        <h3 className="mt-6 text-xl font-semibold">
          {title}
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          {subtitle}
        </p>

        <p className="mt-5 text-sm leading-6 text-gray-400">
          {description}
        </p>

        <button
          onClick={onExplore}
          className="mt-6 flex items-center gap-2 text-sm font-medium text-white"
        >
          Explore this future

          <ChevronRight
            size={17}
            className="transition-transform group-hover:translate-x-1"
          />
        </button>
      </div>
    </motion.div>
  );
}