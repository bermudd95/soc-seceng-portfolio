import React from "react";
import {
  ExternalLink,
  FileSearch,
  AlertTriangle,
  Shield,
  Clock,
  ListChecks,
} from "lucide-react";

/** Synthetic case highlights for portfolio presentation (not live accounts). */
const TIMELINE = [
  { t: "2026-11-01", event: "Historical login (dev-hist-01, US-WA)" },
  { t: "2026-11-03", event: "Low-value order from historical device ($28.50)" },
  { t: "2026-11-15 02:41", event: "New-device login (dev-new-77, US-NJ)" },
  { t: "+17 min", event: "Password change" },
  { t: "+7 min", event: "Primary shipping address updated" },
  { t: "~82 min window", event: "Three orders placed (apparel / electronics accessory)" },
  { t: "+2–3 days", event: "Carrier delivery scans (ORD-1006, ORD-1007)" },
  { t: "+5–6 days", event: "Refund requests; one “did not receive” after delivery scan" },
];

const INDICATORS = [
  "First-seen device/geo in the case window",
  "Password change within 17 minutes of new login",
  "Shipping address change 7 minutes after credential change",
  "Three post-control-change orders in 82 minutes",
  "Refund requests after delivery, including claim conflicting with carrier scan",
];

export default function BuyerFraudIntelModule() {
  return (
    <div className="space-y-6">
      <div className="bg-soc-card border border-soc-border p-6 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2 text-soc-amber font-mono text-xs mb-1">
            <FileSearch className="w-4 h-4" />
            <span>Case study · synthetic data</span>
          </div>
          <h2 className="text-xl font-bold text-white">Buyer Fraud Threat Intelligence</h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl leading-relaxed">
            Investigation pack for <strong className="text-slate-300">suspected account takeover</strong> followed by{" "}
            <strong className="text-slate-300">possible return/refund abuse</strong>. Scenario, public-source notes,
            threat profile with confidence tiers, ATT&amp;CK vs fraud-typology mapping, intelligence report, event CSV,
            and a stdlib pattern-analysis script.
          </p>
          <p className="text-xs font-mono text-slate-500 mt-2">
            Case ID BTIU-CS-2026-001 · ACC-78421 · activity label RIVER-77 (session/cluster — not a confirmed actor)
          </p>
        </div>
        <a
          href="https://github.com/bermudd95/buyer-fraud-threat-intel-case-study"
          target="_blank"
          rel="noreferrer"
          className="flex items-center space-x-2 bg-soc-bg border border-soc-border hover:border-soc-cyan px-3 py-2 rounded-lg font-mono text-xs text-slate-300 hover:text-white transition-colors shrink-0"
        >
          <ExternalLink className="w-3.5 h-3.5 text-soc-cyan" />
          <span>Full case study on GitHub</span>
        </a>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-soc-card border border-soc-border p-4 rounded-xl">
          <div className="text-2xl font-bold font-mono text-soc-cyan">13</div>
          <div className="text-xs font-mono text-slate-400 uppercase mt-1">Events</div>
        </div>
        <div className="bg-soc-card border border-soc-border p-4 rounded-xl">
          <div className="text-2xl font-bold font-mono text-soc-amber">17m</div>
          <div className="text-xs font-mono text-slate-400 uppercase mt-1">Login → password</div>
        </div>
        <div className="bg-soc-card border border-soc-border p-4 rounded-xl">
          <div className="text-2xl font-bold font-mono text-soc-amber">82m</div>
          <div className="text-xs font-mono text-slate-400 uppercase mt-1">Order span</div>
        </div>
        <div className="bg-soc-card border border-soc-border p-4 rounded-xl">
          <div className="text-2xl font-bold font-mono text-slate-200">$213</div>
          <div className="text-xs font-mono text-slate-400 uppercase mt-1">Requested refunds</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-soc-card border border-soc-border rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-2 border-b border-soc-border pb-3">
            <Clock className="w-4 h-4 text-soc-cyan" />
            <h3 className="text-sm font-bold text-white font-mono">Assessed sequence</h3>
          </div>
          <ol className="space-y-2.5 text-sm text-slate-400 list-decimal list-inside leading-relaxed">
            {TIMELINE.map((row) => (
              <li key={row.t + row.event}>
                <span className="font-mono text-xs text-soc-cyan">{row.t}</span>
                <span className="text-slate-500"> — </span>
                <span className="text-slate-300">{row.event}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="bg-soc-card border border-soc-border rounded-xl p-5 space-y-4">
          <div className="flex items-center gap-2 border-b border-soc-border pb-3">
            <ListChecks className="w-4 h-4 text-soc-amber" />
            <h3 className="text-sm font-bold text-white font-mono">Clustered indicators</h3>
          </div>
          <ul className="space-y-2 text-sm text-slate-400 list-disc list-inside leading-relaxed">
            {INDICATORS.map((item) => (
              <li key={item}>
                <span className="text-slate-300">{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-500 leading-relaxed pt-2 border-t border-soc-border">
            Stronger when observed together. Individual events can occur in legitimate use.
          </p>
        </div>
      </div>

      <div className="bg-soc-card border border-soc-border rounded-xl p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-soc-emerald" />
          <h3 className="text-sm font-bold text-white font-mono">Assessment &amp; confidence</h3>
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">
          <span className="text-soc-amber font-mono text-xs uppercase">Moderate</span> confidence that the timeline is
          consistent with <strong>suspected</strong> ATO followed by <strong>possible</strong> refund/return abuse.
        </p>
        <p className="text-sm text-slate-400 leading-relaxed">
          <span className="text-slate-500 font-mono text-xs uppercase">Low / undetermined</span> on session-operator
          identity, credential source, and any group affiliation. Refund totals are <em>requested</em> amounts only — not
          confirmed loss. ATT&amp;CK concepts (e.g. valid accounts) are documented separately from fraud typologies.
        </p>
        <div className="flex items-start gap-2 text-xs text-slate-500 bg-soc-bg border border-soc-border rounded-lg p-3 mt-2">
          <AlertTriangle className="w-3.5 h-3.5 text-soc-amber shrink-0 mt-0.5" />
          <span>
            Synthetic identities, documentation-range IPs, and scenario geos only. No dark-web collection, no live
            account targeting. Full source register and report: GitHub repo.
          </span>
        </div>
      </div>

      <div className="bg-soc-card border border-soc-border rounded-xl p-5">
        <h3 className="text-sm font-bold text-white font-mono mb-3">Repo contents</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-400">
          <span className="bg-soc-bg border border-soc-border rounded px-2 py-1.5">docs/01_scenario.md</span>
          <span className="bg-soc-bg border border-soc-border rounded px-2 py-1.5">docs/02_osint_notes.md</span>
          <span className="bg-soc-bg border border-soc-border rounded px-2 py-1.5">docs/03_threat_profile.md</span>
          <span className="bg-soc-bg border border-soc-border rounded px-2 py-1.5">docs/04_attack_mapping.md</span>
          <span className="bg-soc-bg border border-soc-border rounded px-2 py-1.5">docs/05_intelligence_report.md</span>
          <span className="bg-soc-bg border border-soc-border rounded px-2 py-1.5">data/synthetic_events.csv</span>
          <span className="bg-soc-bg border border-soc-border rounded px-2 py-1.5 sm:col-span-2">
            scripts/pattern_analysis.py
          </span>
        </div>
      </div>
    </div>
  );
}
