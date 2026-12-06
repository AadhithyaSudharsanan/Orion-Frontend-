import React from "react";
import { BookOpen, GitCommit } from "lucide-react";

export default function RecommendationCard({ rec }) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 mb-4 shadow-sm relative overflow-hidden">
      <div className="flex items-start justify-between gap-2 mb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-cyan-100 border border-cyan-300 text-cyan-900">
              #{rec.rank}
            </span>
            <h3 className="text-base font-bold text-slate-900 tracking-wide">{rec.herb}</h3>
          </div>
          {rec.scientific_name && (
            <p className="text-xs italic text-slate-600 mt-0.5 font-medium">{rec.scientific_name}</p>
          )}
        </div>
        <div className="text-right">
          <span className="text-xs font-mono text-cyan-700 font-bold block">
            Match: {rec.score}/10
          </span>
          <span className="text-[10px] text-slate-500 font-medium">Classical Match</span>
        </div>
      </div>

      <p className="text-xs text-slate-800 font-medium leading-relaxed mb-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
        {rec.reason}
      </p>

      {rec.evidence_trail && (
        <div className="mb-3 bg-slate-50/60 p-3 rounded-xl border border-slate-200/80">
          <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-2 flex items-center gap-1">
            <GitCommit className="w-3.5 h-3.5 text-cyan-600" /> Evidence Trail:
          </span>
          <ul className="space-y-1.5">
            {rec.evidence_trail.map((step, i) => (
              <li key={i} className="text-xs text-slate-800 flex items-start gap-1.5 font-mono font-medium">
                <span className="text-cyan-600 font-bold">↳</span> {step}
              </li>
            ))}
          </ul>
        </div>
      )}

      {rec.source && (
        <div className="bg-amber-50/80 border-l-4 border-amber-500 rounded-r-xl p-3 text-xs">
          <div className="flex items-center gap-1 text-amber-900 font-bold mb-0.5">
            <BookOpen className="w-3.5 h-3.5 text-amber-700" />
            <span className="uppercase text-[10px] tracking-wider">Classical Source Monograph</span>
          </div>
          <p className="text-slate-800 font-mono text-xs font-semibold">
            {rec.source.text} — {rec.source.chapter} ({rec.source.reference})
          </p>
        </div>
      )}
    </div>
  );
}