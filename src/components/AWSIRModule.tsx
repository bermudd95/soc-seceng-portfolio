import React, { useState } from "react";
import { Cloud, CheckCircle2, ArrowRight, RotateCcw, ExternalLink, FileText } from "lucide-react";

export default function AWSIRModule() {
  const [activeStep, setActiveStep] = useState(0);

  const STEPS = [
    {
      title: "1. GuardDuty Alert Ingestion",
      detail:
        "UnauthorizedAccess:IAMUser/InstanceCredentialExfiltration finding raised against an EC2 instance role. Initial triage confirmed the finding was not a false positive.",
    },
    {
      title: "2. CloudTrail Correlation & Timeline",
      detail:
        "Correlated GuardDuty with CloudTrail JSON. Sequence: GetCallerIdentity → CreateAccessKey from anomalous IP, followed by reconnaissance API calls outside normal baseline.",
    },
    {
      title: "3. Containment & Remediation",
      detail:
        "Applied inline deny on the compromised role, revoked active sessions, rotated access keys, and documented IOCs + MITRE ATT&CK mapping in a formal incident report.",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-soc-card border border-soc-border p-4 sm:p-6 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="min-w-0">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-start sm:items-center gap-2 mb-2 font-mono">
            <Cloud className="w-5 h-5 text-soc-cyan shrink-0 mt-0.5 sm:mt-0" />
            <span className="break-words">AWS GuardDuty & CloudTrail Incident Response</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-2xl">
            End-to-end cloud IR lab: GuardDuty finding → CloudTrail correlation → containment → formal
            incident report with IOCs, timeline, and MITRE ATT&CK mapping.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto shrink-0">
          <a
            href="https://github.com/bermudd95/aws-cloudtrail-guardduty-incident-response"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center space-x-2 bg-soc-bg border border-soc-border hover:border-soc-cyan px-3 py-2 rounded-lg font-mono text-xs text-slate-300 hover:text-white transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-soc-cyan shrink-0" />
            <span>GitHub Repository</span>
          </a>
          <a
            href="https://github.com/bermudd95/aws-cloudtrail-guardduty-incident-response/blob/main/INCIDENT-REPORT.md"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center space-x-2 bg-soc-bg border border-soc-border hover:border-soc-emerald px-3 py-2 rounded-lg font-mono text-xs text-slate-300 hover:text-white transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-soc-emerald shrink-0" />
            <span>Incident Report</span>
          </a>
        </div>
      </div>

      <div className="bg-soc-card border border-soc-border p-4 sm:p-6 rounded-xl space-y-6 overflow-hidden">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-soc-border/60 font-mono text-xs">
          <span className="text-slate-400 break-words">
            INVESTIGATION_PROGRESS: STEP {activeStep + 1} OF {STEPS.length}
          </span>
          <button
            onClick={() => setActiveStep(0)}
            className="flex items-center space-x-1 text-slate-400 hover:text-white transition self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" />
            <span>Reset Scenario</span>
          </button>
        </div>

        <div className="space-y-4">
          {STEPS.map((step, idx) => {
            const isCurrent = idx === activeStep;
            const isPassed = idx < activeStep;

            return (
              <div
                key={idx}
                className={`p-4 rounded-xl border font-mono transition-all min-w-0 overflow-hidden ${
                  isCurrent
                    ? "bg-slate-800/80 border-soc-cyan"
                    : isPassed
                    ? "bg-soc-bg border-soc-emerald/40 opacity-80"
                    : "bg-soc-bg border-soc-border/40 opacity-40"
                }`}
              >
                <div className="flex items-start justify-between mb-1 gap-2 min-w-0">
                  <h4 className="font-bold text-white text-sm flex items-start gap-2 min-w-0">
                    {isPassed && (
                      <CheckCircle2 className="w-4 h-4 text-soc-emerald shrink-0 mt-0.5" />
                    )}
                    <span className="break-words">{step.title}</span>
                  </h4>
                </div>
                <p className="text-xs text-slate-300 font-mono break-words [overflow-wrap:anywhere]">
                  {step.detail}
                </p>
              </div>
            );
          })}
        </div>

        {activeStep < STEPS.length - 1 && (
          <button
            onClick={() => setActiveStep((prev) => prev + 1)}
            className="flex items-center space-x-2 px-4 py-2 bg-soc-cyan text-slate-950 font-bold rounded-lg text-xs font-mono hover:bg-soc-cyan/90 transition shadow-md"
          >
            <span>Execute Next Response Phase</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        )}

        {activeStep === STEPS.length - 1 && (
          <div className="pt-2 border-t border-soc-border/60">
            <p className="text-xs text-slate-400 font-mono mb-3 break-words">
              Full write-up available in the repository: executive summary, IOCs, timeline, ATT&CK
              mapping, and evidence index.
            </p>
            <a
              href="https://github.com/bermudd95/aws-cloudtrail-guardduty-incident-response/blob/main/INCIDENT-REPORT.md"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-2 text-xs font-mono text-soc-emerald hover:underline"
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
