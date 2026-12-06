import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, ShieldCheck, Leaf } from "lucide-react";

export function Skiper84({
  title = "ORION AYURVEDIC MATRIX",
  subtitle = "Precision holistic diagnosis backed by classical monographs & verified herbology.",
  badge = "AyurEngine Online",
  onAction,
}) {
  return (
    <div className="relative w-full max-w-2xl mx-auto overflow-hidden rounded-3xl border border-emerald-300/80 bg-white/90 p-8 shadow-2xl backdrop-blur-2xl transition-all duration-300 hover:border-emerald-500 hover:shadow-emerald-600/15">
      
      {/* Animated Green Ambient Aura */}
      <motion.div
        animate={{
          scale: [1, 1.18, 1],
          opacity: [0.35, 0.65, 0.35],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gradient-to-br from-emerald-300 via-teal-200 to-green-100 blur-3xl"
      />
      
      <motion.div
        animate={{
          scale: [1.15, 1, 1.15],
          opacity: [0.25, 0.5, 0.25],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-gradient-to-tr from-green-300 via-emerald-100 to-white blur-3xl"
      />

      {/* Grid Pattern Accent */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#0596690a_1px,transparent_1px),linear-gradient(to_bottom,#0596690a_1px,transparent_1px)] bg-[size:20px_20px]" />

      <div className="relative z-10 flex flex-col items-center text-center">
        
        {/* Animated Green Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-emerald-50/95 px-3.5 py-1.5 text-xs font-mono font-bold text-emerald-900 shadow-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600"></span>
          </span>
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
          <span>{badge}</span>
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-rostex text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-emerald-900 via-emerald-700 to-teal-800 sm:text-3xl uppercase"
        >
          {title}
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-3 max-w-md text-xs sm:text-sm font-semibold leading-relaxed text-slate-700"
        >
          {subtitle}
        </motion.p>

        {/* Call-to-Action Button */}
        {onAction && (
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onAction}
            className="group mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-green-600 px-6 py-3 text-xs font-bold text-white shadow-lg shadow-emerald-700/25 transition-all duration-200 hover:shadow-emerald-700/40 cursor-pointer"
          >
            <Leaf className="h-3.5 w-3.5 text-emerald-200" />
            <span>Start Ayurvedic Consultation</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </motion.button>
        )}

      </div>
    </div>
  );
}

export default Skiper84;