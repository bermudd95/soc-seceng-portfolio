import React, { useState } from "react";
import { Network, ExternalLink, CheckCircle2 } from "lucide-react";

export default function CaseFrameModule() {
  const [activeStep, setActiveStep] = useState(0);

  const STEPS = [
    {
      title: "1. Multi-source intake",
      detail:
        "Record badge access, POS/transaction, camera flags, and investigator notes against a case. Demo data is synthetic; fields mirror real investigation source types.",
    },
    {
      title: "2. Timeline & correlation",
      detail:
        "Build a chronological narrative with inter-event gaps. Correlation surfaces time proximity, shared identifiers, and location/zone overlap as candidate leads—not confirmed causation.",
    },
    {
      title: "3. Link analysis, disposition & export",
      detail:
        "Entity graph from badge, associate, terminal, camera, and place co-occurrence. Clear cases with outcome and result notes. Export JSON or Markdown evidence packages for the next reader.",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-soc-card border border-soc-border p-4 sm:p-6 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="min-w-0">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-start sm:items-center gap-2 mb-2 font-mono">
            <Network className="w-5 h-5 text-soc-emerald shrink-0 mt-0.5 sm:mt-0" />
            <span className="break-words">CaseFrame — Converged Investigations</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-2xl">
            Portfolio workbench for multi-source investigations: intake, timeline, correlation, link
            analysis, case disposition, and evidence export. Synthetic demo data only—not for
            production evidentiary use.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto shrink-0">
          <a
            href="https://converged-case-manager.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center space-x-2 bg-soc-emerald/15 border border-soc-emerald/40 hover:border-soc-emerald px-3 py-2 rounded-lg font-mono text-xs text-soc-emerald hover:text-white transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            <span>Live demo</span>
          </a>
          <a
            href="https://github.com/bermudd95/converged-case-manager"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center space-x-2 bg-soc-bg border border-soc-border hover:border-soc-cyan px-3 py-2 rounded-lg font-mono text-xs text-slate-300 hover:text-white transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-soc-cyan shrink-0" />
            <span>GitHub Repository</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {STEPS.map((step, idx) => (
          <button
            key={step.title}
            type="button"
            onClick={() => setActiveStep(idx)}
            className={`text-left p-4 rounded-xl border transition ${
              activeStep === idx
                ? "bg-soc-bg border-soc-emerald/50 shadow-md"
                : "bg-soc-card border-soc-border hover:border-soc-border/80"
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              {activeStep === idx ? (
                <CheckCircle2 className="w-4 h-4 text-soc-emerald shrink-0" />
              ) : (
                <span className="w-4 h-4 rounded-full border border-slate-600 shrink-0" />
              )}
              <span className="text-xs font-mono text-slate-400">Workflow</span>
            </div>
            <h3 className="text-sm font-semibold text-white mb-2">{step.title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{step.detail}</p>
          </button>
        ))}
      </div>

      <div className="bg-soc-card border border-soc-border rounded-xl p-4 sm:p-6">
        <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wide mb-3">
          What this demonstrates
        </h3>
        <ul className="space-y-2 text-sm text-slate-300">
          <li className="flex gap-2">
            <span className="text-soc-emerald font-mono">·</span>
            Multi-source case building (badge, POS, camera, notes) with localStorage persistence
          </li>
          <li className="flex gap-2">
            <span className="text-soc-emerald font-mono">·</span>
            Separating correlation <em>leads</em> from verified findings in the UI language
          </li>
          <li className="flex gap-2">
            <span className="text-soc-emerald font-mono">·</span>
            Disposition outcomes (substantiated, unfounded, inconclusive, referred) and export packages
          </li>
          <li className="flex gap-2">
            <span className="text-soc-emerald font-mono">·</span>
            Stack: Vite, vanilla JavaScript, Tailwind CSS — same design tokens as the lab aesthetic
          </li>
        </ul>
      </div>
    </div>
  );
}
