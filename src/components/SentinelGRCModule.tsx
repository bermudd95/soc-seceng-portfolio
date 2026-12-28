import React, { useState } from "react";
import { FileCheck, Lock, Code2, CheckCircle2, ExternalLink } from "lucide-react";

interface NISTControl {
  id: string;
  family: string;
  title: string;
  framework: string;
  status: "Example" | "Draft";
  description: string;
  securityRuleSnippet: string;
}

/** Example control cards for the learning MVP UI — not a live compliance posture. */
const nistControls: NISTControl[] = [
  {
    id: "AC-3",
    family: "Access Control",
    title: "Access Enforcement (example)",
    framework: "NIST SP 800-53 (reference)",
    status: "Example",
    description:
      "Illustrative tenant-scoped read/write pattern used while practicing Firestore-style rules in a portfolio app.",
    securityRuleSnippet: `match /tenants/{tenantId}/items/{id} {\n  allow read, write: if request.auth != null\n    && request.auth.token.tenantId == tenantId;\n}`,
  },
  {
    id: "AU-2",
    family: "Audit and Accountability",
    title: "Event Logging (example)",
    framework: "NIST SP 800-53 (reference)",
    status: "Example",
    description:
      "Illustrative create-only audit pattern. In a real system, rules and backend design must match the threat model.",
    securityRuleSnippet: `match /audit_events/{eventId} {\n  allow create: if request.auth != null\n    && request.resource.data.actor == request.auth.uid;\n  allow update, delete: if false;\n}`,
  },
  {
    id: "PR.AA-01",
    family: "Identity (CSF 2.0 reference)",
    title: "Authentication check (example)",
    framework: "NIST CSF 2.0 (reference)",
    status: "Draft",
    description:
      "Simple helper pattern for auth presence. Session and MFA policy belong in the identity provider, not only client rules.",
    securityRuleSnippet: `function isAuthenticated() {\n  return request.auth != null;\n}`,
  },
];

export default function SentinelGRCModule() {
  const [selectedControl, setSelectedControl] = useState<NISTControl>(nistControls[0]);

  return (
    <div className="space-y-4 sm:space-y-6 max-w-full overflow-x-hidden">
      <div className="bg-soc-card border border-soc-border p-4 sm:p-6 rounded-xl flex flex-col gap-4">
        <div className="min-w-0">
          <div className="flex items-center space-x-2 text-purple-400 font-mono text-xs mb-1">
            <FileCheck className="w-4 h-4 shrink-0" />
            <span>LEARNING MVP</span>
          </div>
          <h2 className="text-base sm:text-xl font-bold text-white leading-snug">
            SentinelGRC — Risk Register Learning App
          </h2>
          <p className="text-sm text-slate-400 mt-1 leading-relaxed break-words">
            Portfolio practice app for a risk register UI, Impact × Likelihood scoring, and example
            access-rule snippets. Learning MVP—not an automated compliance or policy engine, and not
            enterprise GRC SaaS.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <a
            href="https://github.com/bermudd95/sentinel-grc"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 bg-soc-bg border border-soc-border hover:border-soc-cyan px-3 py-2.5 rounded-lg font-mono text-xs text-slate-300 hover:text-white transition-colors w-full sm:w-auto"
          >
            <ExternalLink className="w-3.5 h-3.5 text-soc-cyan shrink-0" />
            <span>GitHub: sentinel-grc</span>
          </a>
          <div className="flex items-center justify-center gap-2 bg-soc-bg border border-soc-border px-3 py-2.5 rounded-lg font-mono text-xs text-slate-400 w-full sm:w-auto">
            <Lock className="w-4 h-4 text-purple-400 shrink-0" />
            <span>Practice UI only</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
        <div className="lg:col-span-5 space-y-3">
          <h3 className="text-sm font-mono text-slate-400 uppercase tracking-wider px-1">
            Example control cards
          </h3>
          {nistControls.map((control) => {
            const isSelected = selectedControl.id === control.id;
            return (
              <button
                type="button"
                key={control.id}
                onClick={() => setSelectedControl(control)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  isSelected
                    ? "bg-soc-card border-purple-500 shadow-md shadow-purple-500/10"
                    : "bg-soc-card/60 border-soc-border hover:border-slate-600"
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono mb-2 gap-2">
                  <span className="text-purple-400 font-bold break-words">
                    {control.id} · {control.family}
                  </span>
                  <span className="px-2 py-0.5 rounded font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30 shrink-0">
                    {control.status}
                  </span>
                </div>
                <div className="font-bold text-white text-sm leading-snug">{control.title}</div>
                <div className="text-xs text-slate-400 font-mono mt-1">{control.framework}</div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-7 bg-soc-card border border-soc-border rounded-xl p-4 sm:p-6 flex flex-col">
          <div className="border-b border-soc-border pb-4 mb-4">
            <div className="flex items-center justify-between mb-1 gap-2 text-xs font-mono">
              <span className="text-purple-400">{selectedControl.framework}</span>
              <span className="text-slate-500">ID: {selectedControl.id}</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-2 leading-snug">{selectedControl.title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{selectedControl.description}</p>
          </div>

          <div className="mb-4">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-2">
              <Code2 className="w-4 h-4 text-purple-400 shrink-0" />
              <span>Example rule snippet (not deployed production rules)</span>
            </div>
            <div className="bg-black/80 rounded-lg p-4 font-mono text-xs border border-soc-border overflow-x-auto">
              <pre className="text-purple-300 whitespace-pre-wrap break-words">
                {selectedControl.securityRuleSnippet}
              </pre>
            </div>
          </div>

          <div className="mt-auto pt-4 border-t border-soc-border flex items-center gap-2 text-xs font-mono text-slate-400">
            <CheckCircle2 className="w-4 h-4 text-soc-emerald shrink-0" />
            <span>Portfolio learning app — see repo README for scope</span>
          </div>
        </div>
      </div>
    </div>
  );
}
