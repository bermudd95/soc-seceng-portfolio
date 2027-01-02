import React from "react";
import {
  ExternalLink,
  CalendarDays,
  ClipboardList,
  BarChart3,
  AlertTriangle,
} from "lucide-react";

const LIVE = "https://na-crisis-exercise-lab.vercel.app";
const REPO = "https://github.com/bermudd95/na-crisis-exercise-lab";

export default function CrisisExerciseModule() {
  return (
    <div className="space-y-6">
      <div className="bg-soc-card border border-soc-border p-6 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2 text-soc-amber font-mono text-xs mb-1">
            <CalendarDays className="w-4 h-4" />
            <span>Crisis exercise · synthetic data</span>
          </div>
          <h2 className="text-xl font-bold text-white">NA Crisis Exercise Lab</h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Learning workbench for a regional <strong className="text-slate-300">crisis management exercising program</strong>:
            property-type schedule coverage, facilitated tabletop injects, stakeholder accountability, and a print-ready
            after-action report with readiness KPIs. Informed by FEMA IS-100 / IS-120 concepts—not an official FEMA or
            NIMS product.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 shrink-0">
          <a
            href={LIVE}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center space-x-2 bg-soc-emerald/15 border border-soc-emerald/40 hover:bg-soc-emerald/25 px-3 py-2 rounded-lg font-mono text-xs text-soc-emerald transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Live demo</span>
          </a>
          <a
            href={REPO}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center space-x-2 bg-soc-bg border border-soc-border hover:border-soc-cyan px-3 py-2 rounded-lg font-mono text-xs text-slate-300 hover:text-white transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-soc-cyan" />
            <span>GitHub</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Feature
          icon={CalendarDays}
          title="Exercise schedule"
          body="Synthetic NA sites filtered by Office, Production Studio, IndustryX, Retail, and Data Center—with Planned, Completed, and Overdue badges."
        />
        <Feature
          icon={ClipboardList}
          title="Inject runner"
          body="Seattle office and data-center tabletops: decision prompts, countdown timer, stakeholder checkboxes (RPS, Resiliency, WHS, BTAT awareness, LE), notes in localStorage."
        />
        <Feature
          icon={BarChart3}
          title="AAR & KPIs"
          body="Schedule health metrics, inject completion stats, open mitigations, strengths/gaps, and a one-page print/PDF after-action report."
        />
      </div>

      <div className="bg-soc-card border border-soc-border rounded-xl p-5 space-y-3">
        <h3 className="text-sm font-bold text-white font-mono">Why it exists</h3>
        <p className="text-sm text-slate-400 leading-relaxed">
          Demonstrates program-style crisis exercise thinking relevant to protective services and resiliency roles:
          coverage by property type, facilitated injects, multi-stakeholder coordination, and continuous improvement via
          AAR—without claiming operational EP detail experience or certified continuity tooling.
        </p>
        <div className="flex items-start gap-2 text-xs text-slate-500 bg-soc-bg border border-soc-border rounded-lg p-3">
          <AlertTriangle className="w-3.5 h-3.5 text-soc-amber shrink-0 mt-0.5" />
          <span>
            Client-side only. No live risk feeds, no real floor plans or PII. Behavioral threat content is
            awareness/referral-level only.
          </span>
        </div>
      </div>
    </div>
  );
}

function Feature({
  icon: Icon,
  title,
  body,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
}) {
  return (
    <div className="bg-soc-card border border-soc-border rounded-xl p-4 space-y-2">
      <div className="flex items-center gap-2 text-soc-cyan">
        <Icon className="w-4 h-4" />
        <h3 className="text-sm font-bold text-white font-mono">{title}</h3>
      </div>
      <p className="text-xs text-slate-400 leading-relaxed">{body}</p>
    </div>
  );
}
