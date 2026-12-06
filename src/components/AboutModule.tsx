import React from "react";
import {
  Shield,
  Award,
  Layers,
  MapPin,
  CheckCircle2,
  FileCode2,
  Anchor,
  Search,
} from "lucide-react";

export default function AboutModule() {
  return (
    <div className="space-y-8 text-slate-200">
      <div className="bg-soc-card border border-soc-border p-6 sm:p-8 rounded-xl shadow-xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-soc-border/60">
          <div>
            <div className="flex items-center space-x-2 text-soc-emerald font-mono text-xs uppercase tracking-wider mb-2">
              <span className="w-2 h-2 rounded-full bg-soc-emerald animate-pulse"></span>
              <span>OPERATOR PROFILE // DANNY BERMUDEZ</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Investigator · Fraud & Insider Risk · Security Operations
            </h1>
            <p className="text-slate-400 text-sm mt-1 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-soc-cyan" />
              <span>Mountlake Terrace, WA</span>
              <span className="text-slate-600">•</span>
              <span className="text-soc-cyan font-mono">Investigations · LP · Security Operations</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2 font-mono text-xs">
            <span className="px-3 py-1.5 bg-black/50 border border-soc-border rounded-lg text-soc-emerald font-semibold flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-soc-emerald" />
              CompTIA Security+ CE
            </span>
            <span className="px-3 py-1.5 bg-black/50 border border-soc-border rounded-lg text-slate-300">
              Fortinet NSE 3
            </span>
            <span className="px-3 py-1.5 bg-black/50 border border-soc-border rounded-lg text-slate-300">
              B.S. Cybersecurity (3.98 GPA)
            </span>
          </div>
        </div>

        <p className="text-slate-300 leading-relaxed text-sm sm:text-base max-w-4xl">
          Loss-prevention investigator and security operations professional. Seven years correlating CCTV, POS,
          and behavioral evidence into case files for legal, HR, and law enforcement; three-plus years coordinating
          24×7 emergency and security incidents. Portfolio labs practice multi-source digital correlation, leads vs
          verified findings, timelines, and formal reports—supporting investigator, fraud, and insider-risk roles.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-soc-card border border-soc-border p-6 rounded-xl space-y-4">
          <div className="flex items-center space-x-3 text-purple-400 font-bold font-mono text-sm border-b border-soc-border/40 pb-3">
            <Search className="w-5 h-5 text-purple-400" />
            <span>01 // INVESTIGATIONS & ASSET PROTECTION</span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Nordstrom Asset Protection Agent and Ross Stores Senior Loss Prevention Agent. Investigated incidents by
            correlating CCTV, POS logs, and behavioral indicators; prepared evidence packages for HR, legal, and law
            enforcement. Recovered $85K+ in losses and co-developed a repeat-offender intelligence program with local police.
          </p>
          <ul className="space-y-2 text-xs text-slate-400 font-mono pt-2">
            <li className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-soc-emerald" />
              <span>150+ investigations in 2022 — Most Apprehensions Award; Team MVP</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-soc-emerald" />
              <span>$85K+ recovered; reverse negative shrink at 3 stores</span>
            </li>
          </ul>
        </div>

        <div className="bg-soc-card border border-soc-border p-6 rounded-xl space-y-4">
          <div className="flex items-center space-x-3 text-soc-cyan font-bold font-mono text-sm border-b border-soc-border/40 pb-3">
            <Shield className="w-5 h-5 text-soc-cyan" />
            <span>02 // SECURITY OPERATIONS</span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            As an Emergency Response Operator at Amazon (via SIS), I coordinate response to emergency and security
            incidents in a 24×7 environment, handling 2,000+ incidents annually against strict processing-time targets.
            Escalate high-severity events per procedure, document actions with timestamps, and support access control
            and camera monitoring (Lenel OnGuard).
          </p>
          <ul className="space-y-2 text-xs text-slate-400 font-mono pt-2">
            <li className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-soc-emerald" />
              <span>2,000+ incidents annually in 24×7 operations</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-soc-emerald" />
              <span>Wrote 2 procedure documents; trained 5 new operators</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-soc-emerald" />
              <span>Python utility to flash operator display for attention</span>
            </li>
          </ul>
        </div>

        <div className="bg-soc-card border border-soc-border p-6 rounded-xl space-y-4">
          <div className="flex items-center space-x-3 text-soc-emerald font-bold font-mono text-sm border-b border-soc-border/40 pb-3">
            <FileCode2 className="w-5 h-5 text-soc-emerald" />
            <span>03 // LABS & DETECTION PRACTICE</span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Academic and portfolio work: KQL/EQL practice mapped to MITRE ATT&CK; SIEM labs (Blackridge, Splunk, Elastic);
            CTF and tabletop support for students. Software background with RBAC, MFA, and OWASP-oriented controls.
            Labs support investigation timelines—not a claim of production detection engineering tenure.
          </p>
          <ul className="space-y-2 text-xs text-slate-400 font-mono pt-2">
            <li className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-soc-emerald" />
              <span>23 CTF challenges + 10 tabletops for 450+ students</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-soc-emerald" />
              <span>KQL/EQL detections mapped to MITRE ATT&CK</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-soc-emerald" />
              <span>Blackridge, Splunk, and Elastic SIEM portfolio labs</span>
            </li>
          </ul>
        </div>

        <div className="bg-soc-card border border-soc-border p-6 rounded-xl space-y-4">
          <div className="flex items-center space-x-3 text-amber-400 font-bold font-mono text-sm border-b border-soc-border/40 pb-3">
            <Anchor className="w-5 h-5 text-amber-400" />
            <span>04 // U.S. NAVY FOUNDATION</span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Sonar Technician in the U.S. Navy. Maintained and troubleshot shipboard combat and electronic systems in a
            24/7 high-availability operational environment — the same readiness mindset applied to security operations today.
          </p>
          <ul className="space-y-2 text-xs text-slate-400 font-mono pt-2">
            <li className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-soc-emerald" />
              <span>24/7 high-availability systems maintenance</span>
            </li>
            <li className="flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-soc-emerald" />
              <span>Combat & electronic systems fault isolation</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-soc-card border border-soc-border p-6 rounded-xl space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center space-x-2 border-b border-soc-border/40 pb-3">
          <Layers className="w-5 h-5 text-soc-cyan" />
          <span>Technical Stack & Core Disciplines</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          <div className="bg-black/40 border border-soc-border/60 p-4 rounded-lg space-y-2">
            <h3 className="text-sm font-bold text-purple-400 font-mono">Investigations & Ops</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Case documentation, CCTV/POS correlation, Lenel OnGuard, evidence packages, report writing.
            </p>
          </div>

          <div className="bg-black/40 border border-soc-border/60 p-4 rounded-lg space-y-2">
            <h3 className="text-sm font-bold text-soc-cyan font-mono">Detection & SIEM (labs)</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Elastic Security, Kibana, Splunk SPL, Sysmon, KQL, EQL, Sigma, MITRE ATT&CK, synthetic telemetry.
            </p>
          </div>

          <div className="bg-black/40 border border-soc-border/60 p-4 rounded-lg space-y-2">
            <h3 className="text-sm font-bold text-soc-emerald font-mono">Cloud & IR</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              AWS CloudTrail, GuardDuty, IAM, CLI; NIST SP 800-61 style incident documentation.
            </p>
          </div>

          <div className="bg-black/40 border border-soc-border/60 p-4 rounded-lg space-y-2">
            <h3 className="text-sm font-bold text-amber-400 font-mono">Languages & Scripting</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Python, JavaScript/TypeScript, Bash, PowerShell, SQL.
            </p>
          </div>

          <div className="bg-black/40 border border-soc-border/60 p-4 rounded-lg space-y-2 sm:col-span-2">
            <h3 className="text-sm font-bold text-sky-400 font-mono">Development & Frameworks</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              React, Node.js, Git, Linux/Windows, GitHub Actions · MITRE ATT&CK, NIST CSF 2.0, NIST SP 800-61, ISO 27001, OWASP Top 10.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
