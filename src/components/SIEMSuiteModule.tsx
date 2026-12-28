import React, { useState, useMemo } from "react";
import {
  Terminal,
  Search,
  Filter,
  AlertTriangle,
  ExternalLink,
  Shield,
  Activity,
  Database,
} from "lucide-react";

interface LogEntry {
  id: string;
  timestamp: string;
  eventCode: number;
  source: string;
  ruleName: string;
  mitreTechnique: string;
  severity: "low" | "medium" | "high" | "critical";
}

const MOCK_LOGS: LogEntry[] = [
  {
    id: "evt-001",
    timestamp: "2026-10-01 01:12:04",
    eventCode: 0,
    source: "Cowrie honeypot",
    ruleName: "SSH password guessing (Night Latch)",
    mitreTechnique: "T1110.001",
    severity: "high",
  },
  {
    id: "evt-002",
    timestamp: "2026-10-01 09:14:22",
    eventCode: 4688,
    source: "WinEventLog:Security",
    ruleName: "Encoded PowerShell (Ledgerlock)",
    mitreTechnique: "T1059.001",
    severity: "critical",
  },
  {
    id: "evt-003",
    timestamp: "2026-10-01 11:02:19",
    eventCode: 53,
    source: "pan:traffic",
    ruleName: "DNS TXT tunneling volume (Silent Siphon)",
    mitreTechnique: "T1071.004",
    severity: "high",
  },
  {
    id: "evt-004",
    timestamp: "2026-10-01 14:22:00",
    eventCode: 4769,
    source: "WinEventLog:Security",
    ruleName: "Kerberoast RC4 TGS (Ticket Forge)",
    mitreTechnique: "T1558.003",
    severity: "critical",
  },
];

const LABS = [
  {
    name: "Blackridge SIEM Lab",
    blurb:
      "Interactive training UI with synthetic Windows/Sysmon, Cowrie, and Palo Alto-style events. Search, correlation practice, MITRE labels, and reporting flows in a controlled lab app.",
    stack: "React · Vite · Tailwind",
    live: "https://blackridge-siem-lab.vercel.app",
    github: "https://github.com/bermudd95/blackridge-siem-lab",
    badge: "Live demo",
  },
  {
    name: "Splunk SOC Operations Lab",
    blurb:
      "Synthetic SOC-shift style materials: sample telemetry, SPL detection examples, and triage/tuning documentation for practice—not a live Splunk deployment.",
    stack: "SPL · lab docs",
    live: null,
    github: "https://github.com/bermudd95/splunk-soc-operations-lab",
    badge: "Detections",
  },
  {
    name: "Elastic SIEM Attack Lab",
    blurb:
      "Benign multi-step Windows activity observed with Sysmon in Elastic Security. Includes KQL/EQL drafts and a write-up that notes where first-pass rules were weak.",
    stack: "Elastic · Sysmon · KQL/EQL",
    live: null,
    github: "https://github.com/bermudd95/elastic-siem-attack-lab",
    badge: "Elastic",
  },
];

export default function SIEMSuiteModule() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSeverity, setSelectedSeverity] = useState<string>("all");

  const filteredLogs = useMemo(() => {
    return MOCK_LOGS.filter((log) => {
      const matchesSearch =
        (log.ruleName?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (log.mitreTechnique?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (log.source?.toLowerCase() || "").includes(searchTerm.toLowerCase());

      const matchesSeverity =
        selectedSeverity === "all" || log.severity === selectedSeverity;

      return matchesSearch && matchesSeverity;
    });
  }, [searchTerm, selectedSeverity]);

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-soc-card border border-soc-border p-4 sm:p-6 rounded-xl flex flex-col gap-4">
        <div className="min-w-0">
          <h2 className="text-base sm:text-xl font-bold text-white flex items-center gap-2 mb-2 font-mono">
            <Terminal className="w-5 h-5 text-soc-emerald shrink-0" />
            <span className="leading-snug">SOC / SIEM Lab Collection</span>
          </h2>
          <p className="text-slate-400 text-sm leading-snug">
            Three separate lab repositories for detection and investigation practice using synthetic
            telemetry. Not production SOC tooling.
          </p>
        </div>
        <a
          href="https://blackridge-siem-lab.vercel.app"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 bg-soc-emerald/15 border border-soc-emerald/40 hover:border-soc-emerald px-3 py-2.5 rounded-lg font-mono text-xs text-soc-emerald hover:text-white transition-colors w-full sm:w-auto self-start"
        >
          <Activity className="w-3.5 h-3.5" />
          <span>Open Blackridge Lab</span>
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {LABS.map((lab) => (
          <div
            key={lab.name}
            className="bg-soc-card border border-soc-border rounded-xl p-4 sm:p-5 flex flex-col justify-between hover:border-soc-cyan/50 transition"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">{lab.badge}</span>
                <Database className="w-4 h-4 text-soc-cyan" />
              </div>
              <h3 className="text-sm font-bold text-white mb-2 leading-snug">{lab.name}</h3>
              <p className="text-xs text-slate-400 leading-snug mb-3">{lab.blurb}</p>
              <p className="text-[10px] font-mono text-slate-500">{lab.stack}</p>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              {lab.live ? (
                <a
                  href={lab.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1.5 rounded border border-soc-emerald/40 text-soc-emerald hover:bg-soc-emerald/10"
                >
                  <Activity className="w-3 h-3" /> Live demo
                </a>
              ) : null}
              <a
                href={lab.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1.5 rounded border border-soc-border text-slate-300 hover:border-soc-cyan hover:text-white"
              >
                <ExternalLink className="w-3 h-3" /> GitHub
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between bg-black/40 p-3 sm:p-4 border border-soc-border rounded-xl">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
          <input
            type="text"
            placeholder="Search MITRE, rule, source..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-soc-card border border-soc-border rounded-lg pl-9 pr-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-soc-cyan"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto font-mono text-xs">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <select
            value={selectedSeverity}
            onChange={(e) => setSelectedSeverity(e.target.value)}
            className="flex-1 sm:flex-none bg-soc-card border border-soc-border text-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-soc-cyan"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      <div className="bg-soc-card border border-soc-border rounded-xl overflow-hidden">
        <div className="px-3 sm:px-4 py-3 border-b border-soc-border flex items-center gap-2">
          <Shield className="w-4 h-4 text-soc-emerald shrink-0" />
          <span className="text-xs font-mono text-slate-400 leading-snug">
            Sample notables (synthetic training data for the portfolio UI)
          </span>
        </div>
        {filteredLogs.length === 0 ? (
          <div className="p-6 text-center text-slate-500 font-mono text-sm">
            <AlertTriangle className="w-6 h-6 mx-auto mb-2 text-soc-amber" />
            No records matched the filters.
          </div>
        ) : (
          <div className="divide-y divide-soc-border/60">
            {filteredLogs.map((log) => (
              <div
                key={log.id}
                className="p-3 sm:p-4 hover:bg-slate-800/30 transition flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-mono px-2 py-0.5 bg-soc-bg border border-soc-border rounded text-soc-cyan">
                      {log.mitreTechnique}
                    </span>
                    <span className="text-sm font-bold text-white font-mono leading-snug break-words">
                      {log.ruleName}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 font-mono leading-snug break-words">
                    Source: {log.source} | EventID: {log.eventCode} | Time: {log.timestamp}
                  </div>
                </div>

                <span
                  className={`text-xs font-mono px-2.5 py-1 rounded border self-start sm:self-center uppercase font-bold shrink-0 ${
                    log.severity === "critical"
                      ? "bg-red-950/60 border-red-500/50 text-red-400"
                      : "bg-amber-950/60 border-amber-500/50 text-amber-400"
                  }`}
                >
                  {log.severity}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
