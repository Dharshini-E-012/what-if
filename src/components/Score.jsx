import { motion } from "framer-motion";

export default function Score({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 text-gray-400">
          <Icon size={18} />
          <span className="text-sm">{label}</span>
        </div>

        <span className="font-semibold text-white">
          {value}%
        </span>
      </div>

      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1.2 }}
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
        />
      </div>

    </div>
  );
}