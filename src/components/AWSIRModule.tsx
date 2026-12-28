import React, { useState } from "react";
import { Cloud, CheckCircle2, ArrowRight, RotateCcw, ExternalLink, FileText } from "lucide-react";

export default function AWSIRModule() {
  const [activeStep, setActiveStep] = useState(0);

  const STEPS = [
    {
      title: "1. Finding intake (lab)",
      detail:
        "Lab scenario centered on a GuardDuty-style UnauthorizedAccess / IAM credential finding. Triage notes treat it as a case to investigate—not a live production ticket.",
    },
    {
      title: "2. CloudTrail correlation & timeline",
      detail:
        "Correlated the finding narrative with CloudTrail-style event sequences in the lab materials (identity checks, key activity, follow-on API calls) to build a timeline for the write-up.",
    },
    {
      title: "3. Documented response options",
      detail:
        "Lab write-up documents expected containment options (restrict the principal, revoke sessions, rotate keys) and records IOCs plus MITRE ATT&CK mapping in INCIDENT-REPORT.md. Steps are documented for the exercise—not claimed as actions on a live breached account.",
    },
  ];

  return (
    <div className="space-y-4 sm:space-y-6 max-w-full overflow-x-hidden">
      <div className="bg-soc-card border border-soc-border p-4 sm:p-6 rounded-xl flex flex-col gap-4">
        <div className="min-w-0">
          <p className="text-[10px] font-mono uppercase tracking-wider text-soc-cyan mb-1">
            Lab simulation · portfolio write-up
          </p>
          <h2 className="text-base sm:text-xl font-bold text-white flex items-start gap-2 mb-2 font-mono">
            <Cloud className="w-5 h-5 text-soc-cyan shrink-0 mt-0.5" />
            <span className="break-words leading-snug">AWS GuardDuty & CloudTrail IR Lab</span>
          </h2>
          <p className="text-slate-400 text-sm leading-relaxed break-words">
            Hands-on <strong className="text-slate-300 font-medium">lab</strong> case: investigate a
            GuardDuty-oriented IAM finding with CloudTrail-style evidence, document timeline and
            containment options, and produce a formal report with ATT&CK mapping. Not a claim of a
            production incident handled for a customer account.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full">
          <a
            href="https://github.com/bermudd95/aws-cloudtrail-guardduty-incident-response"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 bg-soc-bg border border-soc-border hover:border-soc-cyan px-3 py-2.5 rounded-lg font-mono text-xs text-slate-300 hover:text-white transition-colors w-full sm:w-auto"
          >
            <ExternalLink className="w-3.5 h-3.5 text-soc-cyan shrink-0" />
            <span>GitHub repository</span>
          </a>
          <a
            href="https://github.com/bermudd95/aws-cloudtrail-guardduty-incident-response/blob/main/INCIDENT-REPORT.md"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 bg-soc-bg border border-soc-border hover:border-soc-emerald px-3 py-2.5 rounded-lg font-mono text-xs text-slate-300 hover:text-white transition-colors w-full sm:w-auto"
          >
            <FileText className="w-3.5 h-3.5 text-soc-emerald shrink-0" />
            <span>Incident report (lab)</span>
          </a>
        </div>
      </div>

      <div className="bg-soc-card border border-soc-border p-4 sm:p-6 rounded-xl space-y-6 overflow-hidden">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-soc-border/60 font-mono text-xs">
          <span className="text-slate-400 break-words">
            LAB WALKTHROUGH: STEP {activeStep + 1} OF {STEPS.length}
          </span>
          <button
            type="button"
            onClick={() => setActiveStep(0)}
            className="flex items-center gap-1 text-slate-400 hover:text-white transition self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span>Reset</span>
          </button>
        </div>

        <div className="space-y-4">
          {STEPS.map((step, idx) => {
            const isCurrent = idx === activeStep;
            const isPassed = idx < activeStep;

            return (
              <div
                key={step.title}
                className={`p-4 rounded-xl border font-mono transition-all min-w-0 overflow-hidden ${
                  isCurrent
                    ? "bg-slate-800/80 border-soc-cyan"
                    : isPassed
                    ? "bg-soc-bg border-soc-emerald/40 opacity-80"
                    : "bg-soc-bg border-soc-border/40 opacity-40"
                }`}
              >
                <h4 className="font-bold text-white text-sm flex items-start gap-2 min-w-0 mb-1">
                  {isPassed && <CheckCircle2 className="w-4 h-4 text-soc-emerald shrink-0 mt-0.5" />}
                  <span className="break-words">{step.title}</span>
                </h4>
                <p className="text-xs text-slate-300 break-words leading-relaxed">{step.detail}</p>
              </div>
            );
          })}
        </div>

        {activeStep < STEPS.length - 1 && (
          <button
            type="button"
            onClick={() => setActiveStep((prev) => prev + 1)}
            className="flex items-center gap-2 px-4 py-2 bg-soc-cyan text-slate-950 font-bold rounded-lg text-xs font-mono hover:bg-soc-cyan/90 transition shadow-md"
          >
            <span>Next lab step</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        )}

        {activeStep === STEPS.length - 1 && (
          <div className="pt-2 border-t border-soc-border/60">
            <p className="text-xs text-slate-400 font-mono mb-3 break-words leading-relaxed">
              Full lab write-up in the repository: summary, IOCs, timeline, ATT&CK mapping, and evidence
              index. How the finding was produced is documented in that repo (lab/sample materials).
            </p>
            <a
              href="https://github.com/bermudd95/aws-cloudtrail-guardduty-incident-response/blob/main/INCIDENT-REPORT.md"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono text-soc-emerald hover:underline"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>View INCIDENT-REPORT.md</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
