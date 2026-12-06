import React from "react";
import { Utensils } from "lucide-react";

export default function LifestyleCard({ lifestyle }) {
  if (!lifestyle || lifestyle.length === 0) return null;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm mt-4">
      <div className="flex items-center gap-2 mb-3 text-xs font-bold uppercase tracking-wider text-emerald-600">
        <Utensils className="w-4 h-4" />
        <span>Pathya & Vihara (Diet & Lifestyle Regimen)</span>
      </div>
      <div className="space-y-2.5">
        {lifestyle.map((item, idx) => (
          <div 
            key={idx} 
            className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs leading-relaxed"
          >
            <p className="text-slate-800 font-semibold">{item.text}</p>
            {item.source && (
              <span className="block mt-1.5 text-[11px] font-mono font-medium text-slate-500">
                Source: {item.source}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}