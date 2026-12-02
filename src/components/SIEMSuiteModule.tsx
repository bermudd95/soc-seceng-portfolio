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
      "Interactive SOC training app with synthetic Windows/Sysmon, Cowrie, and Palo Alto events. SPL-style search, incident correlation, MITRE mapping, attack replay, and executive reporting.",
    stack: "React · TanStack · Vite · Tailwind",
    live: "https://blackridge-siem-lab.vercel.app",
    github: "https://github.com/bermudd95/blackridge-siem-lab",
    badge: "Live demo",
  },
  {
    name: "Splunk SOC Operations Lab",
    blurb:
      "15 SPL detections, operational dashboards, and synthetic shift telemetry for triage, false-positive tuning, and MITRE-aligned investigation practice.",
    stack: "Splunk · SPL · Simple XML",
    live: null,
    github: "https://github.com/bermudd95/splunk-soc-operations-lab",
    badge: "Detections",
  },
  {
    name: "Elastic SIEM Attack Lab",
    blurb:
      "Multi-stage attack detection, log correlation, and incident investigation in Elastic SIEM using KQL/EQL mapped to MITRE ATT&CK.",
    stack: "Elastic · KQL · EQL",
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
    <div className="space-y-6">
      <div className="bg-soc-card border border-soc-border p-6 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2 mb-2 font-mono">
            <Terminal className="w-5 h-5 text-soc-emerald" />
            <span>SOC Threat Detection & SIEM Analytics Suite</span>
          </h2>
          <p className="text-slate-400 text-sm max-w-2xl">
            Portfolio SIEM labs spanning interactive Blackridge training, Splunk shift operations, and Elastic
            attack correlation — all built around MITRE ATT&CK and realistic synthetic telemetry.
          </p>
        </div>
        <a
          href="https://blackridge-siem-lab.vercel.app"
          target="_blank"
          rel="noreferrer"
          className="flex items-center space-x-2 bg-soc-emerald/15 border border-soc-emerald/40 hover:border-soc-emerald px-3 py-2 rounded-lg font-mono text-xs text-soc-emerald hover:text-white transition-colors"
        >
          <Activity className="w-3.5 h-3.5" />
          <span>Open Blackridge Lab</span>
        </a>
      </div>

      {/* Lab cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {LABS.map((lab) => (
          <div
            key={lab.name}
            className="bg-soc-card border border-soc-border rounded-xl p-5 flex flex-col justify-between hover:border-soc-cyan/50 transition"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">{lab.badge}</span>
                <Database className="w-4 h-4 text-soc-cyan" />
              </div>
              <h3 className="text-sm font-bold text-white mb-2">{lab.name}</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-3">{lab.blurb}</p>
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

      {/* Sample correlated events from Blackridge scenarios */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-black/40 p-4 border border-soc-border rounded-xl">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
          <input
            type="text"
            placeholder="Search MITRE, Rule, Source..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-soc-card border border-soc-border rounded-lg pl-9 pr-4 py-2 text-xs font-mono text-white focus:outline-none focus:border-soc-cyan"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto font-mono text-xs">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={selectedSeverity}
            onChange={(e) => setSelectedSeverity(e.target.value)}
            className="bg-soc-card border border-soc-border text-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-soc-cyan"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      <div className="bg-soc-card border border-soc-border rounded-xl overflow-hidden shadow-xl">
        <div className="px-4 py-3 border-b border-soc-border flex items-center gap-2">
          <Shield className="w-4 h-4 text-soc-emerald" />
          <span className="text-xs font-mono text-slate-400">
            Sample notables from Blackridge scenarios (synthetic training data)
          </span>
        </div>
        {filteredLogs.length === 0 ? (
          <div className="p-8 text-center text-slate-500 font-mono text-sm">
            <AlertTriangle className="w-6 h-6 mx-auto mb-2 text-soc-amber" />
            No telemetry records matched your active filters.
          </div>
        ) : (
          <div className="divide-y divide-soc-border/60">
            {filteredLogs.map((log) => (
              <div
                key={log.id}
                className="p-4 hover:bg-slate-800/30 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2 flex-wrap">
                    <span className="text-xs font-mono px-2 py-0.5 bg-soc-bg border border-soc-border rounded text-soc-cyan">
                      {log.mitreTechnique}
                    </span>
                    <span className="text-sm font-bold text-white font-mono">{log.ruleName}</span>
                  </div>
                  <div className="text-xs text-slate-400 font-mono">
                    Source: {log.source} | EventID: {log.eventCode} | Time: {log.timestamp}
                  </div>
                </div>

                <span
                  className={`text-xs font-mono px-2.5 py-1 rounded border self-start sm:self-center uppercase font-bold ${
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
