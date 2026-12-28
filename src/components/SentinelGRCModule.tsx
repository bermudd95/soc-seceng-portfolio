import React, { useMemo, useState } from "react";
import {
  FileCheck,
  ExternalLink,
  Code2,
  CheckCircle2,
  Plus,
  Filter,
  ShieldAlert,
} from "lucide-react";

type Severity = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
type RiskStatus = "Open" | "In Progress" | "Accepted" | "Closed";
type Panel = "register" | "matrix" | "controls";

interface RiskItem {
  id: string;
  title: string;
  severity: Severity;
  impact: number;
  likelihood: number;
  score: number;
  category: string;
  framework: string;
  description: string;
  remediation: string;
  owner: string;
  status: RiskStatus;
}

interface NISTControl {
  id: string;
  family: string;
  title: string;
  framework: string;
  status: "Example" | "Draft";
  description: string;
  securityRuleSnippet: string;
}

const SEVERITY_CONFIG: Record<
  Severity,
  { label: string; className: string; bar: string }
> = {
  CRITICAL: {
    label: "Critical",
    className: "text-red-300 bg-red-500/15 border-red-500/30",
    bar: "border-l-red-500",
  },
  HIGH: {
    label: "High",
    className: "text-orange-300 bg-orange-500/15 border-orange-500/30",
    bar: "border-l-orange-500",
  },
  MEDIUM: {
    label: "Medium",
    className: "text-amber-300 bg-amber-500/15 border-amber-500/30",
    bar: "border-l-amber-500",
  },
  LOW: {
    label: "Low",
    className: "text-blue-300 bg-blue-500/15 border-blue-500/30",
    bar: "border-l-blue-500",
  },
};

function scoreToSeverity(score: number): Severity {
  if (score >= 16) return "CRITICAL";
  if (score >= 10) return "HIGH";
  if (score >= 5) return "MEDIUM";
  return "LOW";
}

function clampScore(n: number) {
  return Math.min(5, Math.max(1, Math.round(n)));
}

const INITIAL_RISKS: RiskItem[] = [
  {
    id: "RISK-101",
    title: "Unencrypted object storage bucket with customer exports",
    severity: "CRITICAL",
    impact: 5,
    likelihood: 4,
    score: 20,
    category: "Cloud Infrastructure",
    framework: "NIST CSF 2.0 · PR.DS-01",
    description:
      "Synthetic finding: export bucket lacks enforced encryption and has overly open access settings in the lab scenario.",
    remediation:
      "Enforce block-public-access style controls and encryption at rest; restrict principals to least privilege.",
    owner: "SecOps (lab)",
    status: "Open",
  },
  {
    id: "RISK-102",
    title: "Remote access without MFA on legacy VPN path",
    severity: "HIGH",
    impact: 4,
    likelihood: 3,
    score: 12,
    category: "Identity & Access",
    framework: "ISO/IEC 27001 · A.5.15 (reference)",
    description:
      "Synthetic finding: contractor remote path allows password-only auth in the example environment.",
    remediation: "Require MFA via the identity provider; retire password-only VPN profiles.",
    owner: "IAM (lab)",
    status: "In Progress",
  },
  {
    id: "RISK-103",
    title: "Known vulnerable dependency flagged in CI",
    severity: "MEDIUM",
    impact: 3,
    likelihood: 2,
    score: 6,
    category: "Application Security",
    framework: "SOC 2 · CC7.2 (reference)",
    description:
      "Synthetic finding: dependency scan reports a medium issue in a parsing library used by a sample service.",
    remediation: "Upgrade dependency; re-run CI security workflow and confirm clean build.",
    owner: "AppSec (lab)",
    status: "Open",
  },
  {
    id: "RISK-104",
    title: "Long-lived service credentials past rotation window",
    severity: "LOW",
    impact: 2,
    likelihood: 1,
    score: 2,
    category: "Identity & Access",
    framework: "NIST CSF 2.0 · PR.AA-03",
    description:
      "Synthetic finding: lab service keys exceed the documented rotation interval for the demo policy.",
    remediation: "Rotate keys; move secrets to a managed store; set calendar or automated rotation.",
    owner: "Platform (lab)",
    status: "Accepted",
  },
];

const nistControls: NISTControl[] = [
  {
    id: "AC-3",
    family: "Access Control",
    title: "Access Enforcement (example)",
    framework: "NIST SP 800-53 (reference)",
    status: "Example",
    description:
      "Illustrative tenant-scoped read/write pattern used while practicing Firestore-style rules in the standalone repo.",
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
  const [panel, setPanel] = useState<Panel>("register");
  const [risks, setRisks] = useState<RiskItem[]>(INITIAL_RISKS);
  const [severityFilter, setSeverityFilter] = useState<Severity | "ALL">("ALL");
  const [selectedId, setSelectedId] = useState<string>(INITIAL_RISKS[0].id);
  const [selectedControl, setSelectedControl] = useState<NISTControl>(nistControls[0]);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    title: "",
    category: "Cloud Infrastructure",
    framework: "NIST CSF 2.0 (reference)",
    description: "",
    remediation: "",
    owner: "Lab analyst",
    impact: 3,
    likelihood: 3,
    status: "Open" as RiskStatus,
  });

  const counts = useMemo(() => {
    const base: Record<Severity, number> = {
      CRITICAL: 0,
      HIGH: 0,
      MEDIUM: 0,
      LOW: 0,
    };
    for (const r of risks) base[r.severity] += 1;
    return base;
  }, [risks]);

  const filtered = useMemo(() => {
    const list =
      severityFilter === "ALL" ? risks : risks.filter((r) => r.severity === severityFilter);
    return [...list].sort((a, b) => b.score - a.score);
  }, [risks, severityFilter]);

  const selected = risks.find((r) => r.id === selectedId) ?? filtered[0] ?? risks[0];

  const matrixCells = useMemo(() => {
    const grid: { impact: number; likelihood: number; score: number; items: RiskItem[] }[][] = [];
    for (let impact = 5; impact >= 1; impact--) {
      const row = [];
      for (let likelihood = 1; likelihood <= 5; likelihood++) {
        const score = impact * likelihood;
        row.push({
          impact,
          likelihood,
          score,
          items: risks.filter((r) => r.impact === impact && r.likelihood === likelihood),
        });
      }
      grid.push(row);
    }
    return grid;
  }, [risks]);

  const addRisk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const impact = clampScore(form.impact);
    const likelihood = clampScore(form.likelihood);
    const score = impact * likelihood;
    const severity = scoreToSeverity(score);
    const id = `RISK-${String(100 + risks.length + 1).padStart(3, "0")}`;
    const next: RiskItem = {
      id,
      title: form.title.trim(),
      severity,
      impact,
      likelihood,
      score,
      category: form.category,
      framework: form.framework,
      description: form.description.trim() || "Synthetic lab risk entry.",
      remediation: form.remediation.trim() || "TBD",
      owner: form.owner.trim() || "Lab analyst",
      status: form.status,
    };
    setRisks((prev) => [next, ...prev]);
    setSelectedId(id);
    setShowForm(false);
    setForm({
      title: "",
      category: "Cloud Infrastructure",
      framework: "NIST CSF 2.0 (reference)",
      description: "",
      remediation: "",
      owner: "Lab analyst",
      impact: 3,
      likelihood: 3,
      status: "Open",
    });
  };

  const updateStatus = (id: string, status: RiskStatus) => {
    setRisks((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  return (
    <div className="space-y-4 sm:space-y-6 max-w-full overflow-x-hidden">
      <div className="bg-soc-card border border-soc-border p-4 sm:p-6 rounded-xl flex flex-col gap-4">
        <div className="min-w-0">
          <div className="flex items-center space-x-2 text-purple-400 font-mono text-xs mb-1">
            <FileCheck className="w-4 h-4 shrink-0" />
            <span>LEARNING MVP</span>
          </div>
          <h2 className="text-base sm:text-xl font-bold text-white leading-snug">
            SentinelGRC — Risk Register
          </h2>
          <p className="text-sm text-slate-400 mt-1 leading-relaxed break-words">
            Interactive portfolio demo: Impact × Likelihood scoring, severity filters, a simple heat
            matrix, and example access-rule snippets. Synthetic risks only—not enterprise GRC SaaS,
            not a certified control library, and not live production posture.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 flex-wrap">
          <a
            href="https://sentinel-grc-roan.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 bg-purple-500/15 border border-purple-500/40 hover:bg-purple-500/25 px-3 py-2.5 rounded-lg font-mono text-xs text-purple-200 transition-colors w-full sm:w-auto"
          >
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            <span>Live demo</span>
          </a>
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
            <ShieldAlert className="w-4 h-4 text-purple-400 shrink-0" />
            <span>Synthetic data only</span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {(
          [
            ["register", "Risk register"],
            ["matrix", "5×5 matrix"],
            ["controls", "Example controls"],
          ] as const
        ).map(([id, label]) => (
          <button
            type="button"
            key={id}
            onClick={() => setPanel(id)}
            className={`px-3 py-2 rounded-lg text-xs font-mono border transition ${
              panel === id
                ? "bg-purple-500/20 border-purple-500/40 text-purple-200"
                : "bg-soc-card border-soc-border text-slate-400 hover:text-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {panel === "register" && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {(Object.keys(SEVERITY_CONFIG) as Severity[]).map((sev) => {
              const active = severityFilter === sev;
              return (
                <button
                  type="button"
                  key={sev}
                  onClick={() => setSeverityFilter(active ? "ALL" : sev)}
                  className={`text-left bg-soc-card border rounded-xl p-3 transition ${
                    active ? "border-purple-500/50" : "border-soc-border hover:border-slate-600"
                  } border-l-4 ${SEVERITY_CONFIG[sev].bar}`}
                >
                  <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                    {SEVERITY_CONFIG[sev].label}
                  </div>
                  <div className="text-2xl font-bold font-mono text-white mt-1">{counts[sev]}</div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Filter className="w-3.5 h-3.5" />
              <span>
                Filter:{" "}
                {severityFilter === "ALL" ? "All severities" : SEVERITY_CONFIG[severityFilter].label} ·{" "}
                {filtered.length} shown
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowForm((v) => !v)}
              className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-purple-500/15 border border-purple-500/40 text-purple-200 text-xs font-mono hover:bg-purple-500/25"
            >
              <Plus className="w-3.5 h-3.5" />
              {showForm ? "Hide form" : "Add synthetic risk"}
            </button>
          </div>

          {showForm && (
            <form
              onSubmit={addRisk}
              className="bg-soc-card border border-soc-border rounded-xl p-4 space-y-3"
            >
              <p className="text-xs text-slate-500 font-mono">
                Score = Impact × Likelihood (1–5 each). Severity bands: Critical ≥16, High ≥10, Medium ≥5, else
                Low.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="text-xs space-y-1 block sm:col-span-2">
                  <span className="text-slate-400 font-mono">Title</span>
                  <input
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full bg-black/50 border border-soc-border rounded-lg px-3 py-2 text-sm text-white"
                    placeholder="Short risk title"
                  />
                </label>
                <label className="text-xs space-y-1 block">
                  <span className="text-slate-400 font-mono">Category</span>
                  <input
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full bg-black/50 border border-soc-border rounded-lg px-3 py-2 text-sm text-white"
                  />
                </label>
                <label className="text-xs space-y-1 block">
                  <span className="text-slate-400 font-mono">Framework tag</span>
                  <input
                    value={form.framework}
                    onChange={(e) => setForm({ ...form, framework: e.target.value })}
                    className="w-full bg-black/50 border border-soc-border rounded-lg px-3 py-2 text-sm text-white"
                  />
                </label>
                <label className="text-xs space-y-1 block">
                  <span className="text-slate-400 font-mono">Impact (1–5)</span>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={form.impact}
                    onChange={(e) => setForm({ ...form, impact: Number(e.target.value) })}
                    className="w-full bg-black/50 border border-soc-border rounded-lg px-3 py-2 text-sm text-white"
                  />
                </label>
                <label className="text-xs space-y-1 block">
                  <span className="text-slate-400 font-mono">Likelihood (1–5)</span>
                  <input
                    type="number"
                    min={1}
                    max={5}
                    value={form.likelihood}
                    onChange={(e) => setForm({ ...form, likelihood: Number(e.target.value) })}
                    className="w-full bg-black/50 border border-soc-border rounded-lg px-3 py-2 text-sm text-white"
                  />
                </label>
                <label className="text-xs space-y-1 block sm:col-span-2">
                  <span className="text-slate-400 font-mono">Description</span>
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    rows={2}
                    className="w-full bg-black/50 border border-soc-border rounded-lg px-3 py-2 text-sm text-white"
                  />
                </label>
                <label className="text-xs space-y-1 block sm:col-span-2">
                  <span className="text-slate-400 font-mono">Remediation</span>
                  <textarea
                    value={form.remediation}
                    onChange={(e) => setForm({ ...form, remediation: e.target.value })}
                    rows={2}
                    className="w-full bg-black/50 border border-soc-border rounded-lg px-3 py-2 text-sm text-white"
                  />
                </label>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
                <span>
                  Preview score:{" "}
                  <span className="text-white font-bold">
                    {clampScore(form.impact) * clampScore(form.likelihood)}
                  </span>{" "}
                  → {SEVERITY_CONFIG[scoreToSeverity(clampScore(form.impact) * clampScore(form.likelihood))].label}
                </span>
                <button
                  type="submit"
                  className="ml-auto px-3 py-2 rounded-lg bg-soc-emerald/15 border border-soc-emerald/40 text-soc-emerald"
                >
                  Save to register
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-5 space-y-2">
              {filtered.map((risk) => {
                const active = selected?.id === risk.id;
                return (
                  <button
                    type="button"
                    key={risk.id}
                    onClick={() => setSelectedId(risk.id)}
                    className={`w-full text-left p-3 rounded-xl border transition ${
                      active
                        ? "bg-soc-card border-purple-500/50"
                        : "bg-soc-card/60 border-soc-border hover:border-slate-600"
                    } border-l-4 ${SEVERITY_CONFIG[risk.severity].bar}`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono mb-1">
                      <span className="text-slate-500">{risk.id}</span>
                      <span
                        className={`px-2 py-0.5 rounded border ${SEVERITY_CONFIG[risk.severity].className}`}
                      >
                        {SEVERITY_CONFIG[risk.severity].label} · {risk.score}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-white leading-snug">{risk.title}</div>
                    <div className="text-[11px] text-slate-500 font-mono mt-1">
                      {risk.status} · {risk.category}
                    </div>
                  </button>
                );
              })}
              {filtered.length === 0 && (
                <p className="text-xs text-slate-500 font-mono p-3">No risks in this filter.</p>
              )}
            </div>

            <div className="lg:col-span-7 bg-soc-card border border-soc-border rounded-xl p-4 sm:p-6">
              {selected ? (
                <div className="space-y-4">
                  <div className="border-b border-soc-border pb-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono mb-2">
                      <span className="text-purple-400">{selected.id}</span>
                      <span
                        className={`px-2 py-0.5 rounded border ${SEVERITY_CONFIG[selected.severity].className}`}
                      >
                        {SEVERITY_CONFIG[selected.severity].label}
                      </span>
                      <span className="text-slate-500">
                        Score {selected.score} (I{selected.impact} × L{selected.likelihood})
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white leading-snug">{selected.title}</h3>
                    <p className="text-xs text-slate-500 font-mono mt-1">{selected.framework}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="bg-black/40 border border-soc-border/60 rounded-lg p-3">
                      <div className="text-slate-500 font-mono">Category</div>
                      <div className="text-slate-200 mt-0.5">{selected.category}</div>
                    </div>
                    <div className="bg-black/40 border border-soc-border/60 rounded-lg p-3">
                      <div className="text-slate-500 font-mono">Owner</div>
                      <div className="text-slate-200 mt-0.5">{selected.owner}</div>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-500 mb-1">Description</div>
                    <p className="text-sm text-slate-300 leading-relaxed">{selected.description}</p>
                  </div>
                  <div>
                    <div className="text-xs font-mono text-slate-500 mb-1">Remediation</div>
                    <p className="text-sm text-slate-300 leading-relaxed">{selected.remediation}</p>
                  </div>
                  <label className="block text-xs space-y-1">
                    <span className="text-slate-500 font-mono">Status</span>
                    <select
                      value={selected.status}
                      onChange={(e) => updateStatus(selected.id, e.target.value as RiskStatus)}
                      className="w-full sm:w-auto bg-black/50 border border-soc-border rounded-lg px-3 py-2 text-sm text-white"
                    >
                      {(["Open", "In Progress", "Accepted", "Closed"] as RiskStatus[]).map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
              ) : (
                <p className="text-sm text-slate-500">Select a risk to view detail.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {panel === "matrix" && (
        <div className="bg-soc-card border border-soc-border rounded-xl p-4 sm:p-6 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-white">Impact × Likelihood matrix</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Teaching 5×5 grid. Cell color tracks score band. Numbers in cells are risk counts at that
              coordinate (synthetic data).
            </p>
          </div>
          <div className="overflow-x-auto">
            <div className="inline-block min-w-[280px]">
              <div className="grid grid-cols-6 gap-1 text-[10px] font-mono text-slate-500 mb-1">
                <div />
                {[1, 2, 3, 4, 5].map((l) => (
                  <div key={l} className="text-center">
                    L{l}
                  </div>
                ))}
              </div>
              {matrixCells.map((row) => (
                <div key={row[0].impact} className="grid grid-cols-6 gap-1 mb-1">
                  <div className="flex items-center text-[10px] font-mono text-slate-500">I{row[0].impact}</div>
                  {row.map((cell) => {
                    const sev = scoreToSeverity(cell.score);
                    return (
                      <div
                        key={`${cell.impact}-${cell.likelihood}`}
                        title={`I${cell.impact}×L${cell.likelihood}=${cell.score}`}
                        className={`h-12 sm:h-14 rounded border border-soc-border/60 flex flex-col items-center justify-center ${
                          cell.items.length
                            ? SEVERITY_CONFIG[sev].className
                            : "bg-black/30 text-slate-600"
                        }`}
                      >
                        <span className="text-sm font-bold font-mono">{cell.items.length || "·"}</span>
                        <span className="text-[9px] opacity-70">{cell.score}</span>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {panel === "controls" && (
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
              <span>Matches patterns practiced in the sentinel-grc repo</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
