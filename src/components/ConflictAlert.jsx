import React from "react";
import { AlertTriangle } from "lucide-react";

export default function ConflictAlert({ conflict, onSelectOption, loading }) {
  if (!conflict) return null;

  return (
    <div className="bg-rose-950/40 border border-rose-600/70 rounded-xl p-4 my-3 shadow-lg">
      <div className="flex items-center gap-2 mb-2 text-rose-400">
        <AlertTriangle className="w-4 h-4 shrink-0" />
        <span className="text-xs font-bold uppercase tracking-wider">Physiological Conflict Detected</span>
      </div>
      <p className="text-xs text-rose-200 leading-relaxed mb-3">
        {conflict.message}
      </p>

      {conflict.tiebreaker && (
        <div className="space-y-2 pt-2 border-t border-rose-900/60">
          <p className="text-xs font-semibold text-rose-300">
            {conflict.tiebreaker.question}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {conflict.tiebreaker.options.map((opt, i) => (
              <button
                key={i}
                disabled={loading}
                onClick={() => onSelectOption(opt)}
                className="text-xs text-left px-3 py-2 rounded-lg bg-rose-900/40 border border-rose-700/60 text-rose-100 hover:bg-rose-800/70 hover:border-rose-500 transition disabled:opacity-50"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
