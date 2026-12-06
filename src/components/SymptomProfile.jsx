import React from "react";
import { CheckCircle2, Activity } from "lucide-react";

export default function SymptomProfile({ profile }) {
  if (!profile || !profile.symptoms || profile.symptoms.length === 0) return null;

  return (
    <div className="bg-ayur-card border border-ayur-border rounded-xl p-4 mb-4">
      <div className="flex items-center gap-2 mb-2.5 text-xs font-semibold uppercase tracking-wider text-emerald-400">
        <Activity className="w-3.5 h-3.5" />
        <span>Active Symptom Profile</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {profile.symptoms.map((s, idx) => (
          <span
            key={idx}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-950/60 border border-emerald-800/60 text-emerald-300"
          >
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}