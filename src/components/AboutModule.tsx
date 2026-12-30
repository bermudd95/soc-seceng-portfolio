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
    <div className="space-y-6 sm:space-y-8 text-slate-200 max-w-full overflow-x-hidden">
      <div className="bg-soc-card border border-soc-border p-4 sm:p-8 rounded-xl shadow-xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 pb-6 border-b border-soc-border/60">
          <div className="min-w-0">
            <div className="flex items-center space-x-2 text-soc-emerald font-mono text-xs uppercase tracking-wider mb-2">
              <span className="w-2 h-2 rounded-full bg-soc-emerald animate-pulse" />
              <span>Profile</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
              Security Operations &amp; Investigations
            </h1>
            <p className="text-slate-400 text-sm mt-1 flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-soc-cyan shrink-0" />
                Seattle area
              </span>
              <span className="text-slate-600">·</span>
              <span className="text-soc-cyan font-mono text-xs">
                LP investigations · 24×7 ops · detection work-study · labs
              </span>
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
              B.S. Cybersecurity (3.98 GPA · Jan 2027)
            </span>
          </div>
        </div>

        <p className="text-slate-300 leading-relaxed text-sm sm:text-base max-w-4xl">
          Loss-prevention investigator and security operations professional. Seven years correlating CCTV, POS, and
          behavioral evidence into case files; 3+ years coordinating 24×7 emergency and security incidents at Amazon
          (via SIS). Work-study detection practice (KQL/EQL, ATT&amp;CK, CTF/tabletop content for 450+ students). Portfolio
          labs practice multi-source digital correlation, leads vs verified findings, timelines, and formal reports.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <div className="bg-soc-card border border-soc-border p-4 sm:p-6 rounded-xl space-y-4">
          <div className="flex items-center space-x-3 text-purple-400 font-bold font-mono text-sm border-b border-soc-border/40 pb-3">
            <Search className="w-5 h-5 text-purple-400 shrink-0" />
            <span>01 // INVESTIGATIONS &amp; ASSET PROTECTION</span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Nordstrom Asset Protection Agent and Ross Stores Senior Loss Prevention Agent. Investigated incidents by
            correlating CCTV, POS logs, and behavioral indicators; prepared evidence packages for HR, legal, and law
            enforcement. At Ross, co-developed a repeat-offender program with local police that was piloted and then
            adopted company-wide; led 15+ agents across three stores.
          </p>
          <ul className="space-y-2 text-xs text-slate-400 font-mono pt-2">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-soc-emerald shrink-0 mt-0.5" />
              <span className="min-w-0 leading-relaxed">
                Nordstrom: 150+ apprehensions; 13+ case files; $85K+ recovered; Most Apprehensions Award and Team MVP
                (2022); led a team of 5
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-soc-emerald shrink-0 mt-0.5" />
              <span className="min-w-0 leading-relaxed">
                Ross: 200+ insider theft/fraud cases; shrink reversed at all 3 stores; company-wide repeat-offender
                program
              </span>
            </li>
          </ul>
        </div>

        <div className="bg-soc-card border border-soc-border p-4 sm:p-6 rounded-xl space-y-4">
          <div className="flex items-center space-x-3 text-soc-cyan font-bold font-mono text-sm border-b border-soc-border/40 pb-3">
            <Shield className="w-5 h-5 text-soc-cyan shrink-0" />
            <span>02 // SECURITY OPERATIONS</span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Emergency Response Operator at Amazon (via SIS): coordinate response to emergency and security incidents in
            a 24×7 environment (2,000+ incidents annually), escalate high-severity events per procedure, document
            actions with timestamps, and support access-control review and camera monitoring on shift.
          </p>
          <ul className="space-y-2 text-xs text-slate-400 font-mono pt-2">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-soc-emerald shrink-0 mt-0.5" />
              <span className="min-w-0 leading-relaxed">2,000+ incidents annually in 24×7 operations</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-soc-emerald shrink-0 mt-0.5" />
              <span className="min-w-0 leading-relaxed">
                Lenel OnGuard badge administration; weekly access-level and alarm-point audits across 140+ sites
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-soc-emerald shrink-0 mt-0.5" />
              <span className="min-w-0 leading-relaxed">Procedure documentation and training for new operators</span>
            </li>
          </ul>
        </div>

        <div className="bg-soc-card border border-soc-border p-4 sm:p-6 rounded-xl space-y-4">
          <div className="flex items-center space-x-3 text-soc-emerald font-bold font-mono text-sm border-b border-soc-border/40 pb-3">
            <FileCode2 className="w-5 h-5 text-soc-emerald shrink-0" />
            <span>03 // DETECTION WORK-STUDY &amp; LABS</span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Cybersecurity Developer (work-study) at Purdue University Global: write KQL/EQL detection rules mapped to
            MITRE ATT&amp;CK, serve as Tier 2/3 escalation for virtual lab infrastructure, and build training content.
            Portfolio labs: SIEM (Blackridge, Splunk materials, Elastic), CaseFrame, AWS IR, phishing analytics.
          </p>
          <ul className="space-y-2 text-xs text-slate-400 font-mono pt-2">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-soc-emerald shrink-0 mt-0.5" />
              <span className="min-w-0 leading-relaxed">
                23 cloud-hosted CTF challenges and 10 tabletops for 450+ students (91% positive feedback)
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-soc-emerald shrink-0 mt-0.5" />
              <span className="min-w-0 leading-relaxed">
                KQL/EQL rules (SSH brute force, phishing, suspicious process); APT28/29, Sandworm, Lazarus TTP research
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-soc-emerald shrink-0 mt-0.5" />
              <span className="min-w-0 leading-relaxed">Blackridge, CaseFrame, Elastic, AWS IR portfolio projects</span>
            </li>
          </ul>
        </div>

        <div className="bg-soc-card border border-soc-border p-4 sm:p-6 rounded-xl space-y-4">
          <div className="flex items-center space-x-3 text-amber-400 font-bold font-mono text-sm border-b border-soc-border/40 pb-3">
            <Anchor className="w-5 h-5 text-amber-400 shrink-0" />
            <span>04 // U.S. NAVY FOUNDATION</span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Sonar Technician, U.S. Navy. Operated and maintained shipboard sonar systems including AN/SQQ-89A(V)15 in a
            24/7 operational environment, sustaining 95%+ uptime. Held DoD Secret clearance (inactive since 2016).
          </p>
          <ul className="space-y-2 text-xs text-slate-400 font-mono pt-2">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-soc-emerald shrink-0 mt-0.5" />
              <span className="min-w-0 leading-relaxed">24/7 systems operation and maintenance · 95%+ uptime</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-soc-emerald shrink-0 mt-0.5" />
              <span className="min-w-0 leading-relaxed">DoD Secret clearance (inactive since 2016)</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-soc-card border border-soc-border p-4 sm:p-6 rounded-xl space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2 border-b border-soc-border/40 pb-3">
          <Layers className="w-5 h-5 text-soc-cyan shrink-0" />
          <span>Technical stack &amp; disciplines</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          <div className="bg-black/40 border border-soc-border/60 p-4 rounded-lg space-y-2">
            <h3 className="text-sm font-bold text-purple-400 font-mono">Investigations &amp; ops</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Case documentation, CCTV/POS correlation, evidence packages, report writing, Lenel OnGuard access review,
              camera support on shift.
            </p>
          </div>
          <div className="bg-black/40 border border-soc-border/60 p-4 rounded-lg space-y-2">
            <h3 className="text-sm font-bold text-soc-cyan font-mono">Detection &amp; SIEM</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Elastic Security, Splunk/SPL, Sysmon, KQL, EQL, Sigma, MITRE ATT&amp;CK, synthetic telemetry, threshold
              tuning.
            </p>
          </div>
          <div className="bg-black/40 border border-soc-border/60 p-4 rounded-lg space-y-2">
            <h3 className="text-sm font-bold text-soc-emerald font-mono">Cloud &amp; IR (labs)</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              AWS CloudTrail, GuardDuty, IAM; synthetic lab incident documentation.
            </p>
          </div>
          <div className="bg-black/40 border border-soc-border/60 p-4 rounded-lg space-y-2">
            <h3 className="text-sm font-bold text-amber-400 font-mono">Languages &amp; scripting</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Python, JavaScript/TypeScript, Bash, PowerShell, SQL, Excel, Git, GitHub Actions.
            </p>
          </div>
          <div className="bg-black/40 border border-soc-border/60 p-4 rounded-lg space-y-2 sm:col-span-2">
            <h3 className="text-sm font-bold text-sky-400 font-mono">Development &amp; appsec</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              React, Node.js, Vite, Git · RBAC, MFA, OWASP-oriented review, secrets handling · ATT&amp;CK, NIST materials.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
