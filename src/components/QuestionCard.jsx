import React from "react";
import { HelpCircle, ChevronRight } from "lucide-react";

export default function QuestionCard({ question, options, onSelectOption, loading }) {
  if (!question) return null;

  return (
    <div className="bg-ayur-card border border-indigo-500/40 rounded-xl p-4 my-3 shadow-md">
      <div className="flex items-center gap-2 mb-2 text-indigo-400">
        <HelpCircle className="w-4 h-4" />
        <span className="text-xs font-semibold uppercase tracking-wider">Follow-up Clarification</span>
      </div>
      <p className="text-xs sm:text-sm text-slate-200 mb-3">{question}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {options.map((opt, idx) => (
          <button
            key={idx}
            disabled={loading}
            onClick={() => onSelectOption(opt)}
            className="flex items-center justify-between text-xs text-left px-3 py-2 rounded-lg bg-indigo-950/40 border border-indigo-800/60 text-indigo-200 hover:bg-indigo-900/60 hover:border-indigo-400 transition disabled:opacity-50"
          >
            <span>{opt}</span>
            <ChevronRight className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}