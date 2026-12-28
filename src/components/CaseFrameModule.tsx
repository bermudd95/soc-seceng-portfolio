import React, { useState } from "react";
import { Network, ExternalLink, CheckCircle2 } from "lucide-react";

export default function CaseFrameModule() {
  const [activeStep, setActiveStep] = useState(0);

  const STEPS = [
    {
      title: "Multi-source intake",
      detail:
        "Forms for badge access, POS/transaction, camera flags, and investigator notes. Events attach to the active case. Demo content is synthetic.",
    },
    {
      title: "Timeline & correlation",
      detail:
        "Chronological event list with time gaps between events. Correlation lists candidate links from time proximity, shared IDs, and location/zone overlap—not confirmed causation.",
    },
    {
      title: "Links, disposition & export",
      detail:
        "Simple entity list and co-occurrence links (badge, associate, terminal, camera, place). Clear a case with an outcome and notes. Export the active case as JSON or Markdown.",
    },
  ];

  const FEATURES = [
    "Cases with search/filter, clear with outcome notes, reopen, and localStorage persistence",
    "Correlation and link views labeled as candidate leads, not confirmed findings",
    "JSON and Markdown export for the active case",
    "Built with Vite, vanilla JavaScript, and Tailwind CSS",
  ];

  return (
    <div className="space-y-4 sm:space-y-6 max-w-full overflow-x-hidden">
      <div className="bg-soc-card border border-soc-border p-4 sm:p-6 rounded-xl flex flex-col gap-4">
        <div className="min-w-0">
          <h2 className="text-base sm:text-xl font-bold text-white flex items-start gap-2 mb-2 font-mono">
            <Network className="w-5 h-5 text-soc-emerald shrink-0 mt-0.5" />
            <span className="leading-snug break-words">CaseFrame — Converged Investigations</span>
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed break-words">
            Portfolio app for practicing multi-source case work: intake, timeline, correlation, link view, case
            outcomes, and export. Synthetic data only—not a production case system.
          </p>
          <p className="text-slate-500 text-xs mt-2 leading-relaxed break-words">
            CaseFrame is the standalone investigator workflow. Blackridge&apos;s LP module applies the same badge /
            POS / camera idea inside a SIEM-style training UI.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full">
          <a
            href="https://converged-case-manager.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 bg-soc-emerald/15 border border-soc-emerald/40 hover:border-soc-emerald px-3 py-2.5 rounded-lg font-mono text-xs text-soc-emerald hover:text-white transition-colors w-full sm:w-auto"
          >
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            <span>Live demo</span>
          </a>
          <a
            href="https://github.com/bermudd95/converged-case-manager"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 bg-soc-bg border border-soc-border hover:border-soc-cyan px-3 py-2.5 rounded-lg font-mono text-xs text-slate-300 hover:text-white transition-colors w-full sm:w-auto"
          >
            <ExternalLink className="w-3.5 h-3.5 text-soc-cyan shrink-0" />
            <span>GitHub repository</span>
          </a>
        </div>
      </div>

      <div className="bg-soc-card border border-soc-border rounded-xl overflow-hidden">
        <div className="flex flex-col sm:flex-row border-b border-soc-border">
          {STEPS.map((step, idx) => {
            const on = activeStep === idx;
            return (
              <button
                key={step.title}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`w-full sm:flex-1 text-left px-3 py-3 text-xs sm:text-sm font-mono border-b sm:border-b-0 sm:border-r border-soc-border last:border-0 transition ${
                  on
                    ? "bg-soc-bg text-soc-emerald"
                    : "text-slate-400 hover:text-white hover:bg-soc-bg/50"
                }`}
              >
                <span className="flex items-start gap-2">
                  {on ? (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  ) : (
                    <span className="w-3.5 h-3.5 rounded-full border border-slate-600 shrink-0 mt-0.5" />
                  )}
                  <span className="leading-snug break-words min-w-0">
                    <span className="text-slate-500">{idx + 1}.</span> {step.title}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-sm text-slate-300 leading-relaxed break-words">{STEPS[activeStep].detail}</p>
        </div>
      </div>

      <div className="bg-soc-card border border-soc-border rounded-xl p-4 sm:p-5">
        <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wide mb-3">What is in the app</h3>
        <ul className="space-y-2.5 text-sm text-slate-300">
          {FEATURES.map((line) => (
            <li key={line} className="flex items-start gap-2">
              <span className="text-soc-emerald font-mono shrink-0 leading-relaxed" aria-hidden>
                ·
              </span>
              <span className="leading-relaxed break-words min-w-0">{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
