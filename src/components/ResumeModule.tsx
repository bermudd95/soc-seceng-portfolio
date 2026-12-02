import React from "react";
import {
  FileText,
  Download,
} from "lucide-react";

export default function ResumeModule() {
  const resumeUrl = "/Danny_Bermudez_Resume.pdf";

  return (
    <div className="space-y-6 text-slate-200">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-soc-card border border-soc-border p-6 rounded-xl gap-4 shadow-xl">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
            <FileText className="w-6 h-6 text-soc-cyan" />
            <span>Curriculum Vitae</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Danny Bermudez — Detection Engineer & SOC Operations Specialist
          </p>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <a
            href={resumeUrl}
            download
            className="flex items-center space-x-2 px-4 py-2.5 bg-soc-emerald hover:bg-soc-emerald/90 text-slate-950 font-bold rounded-lg transition"
          >
            <Download className="w-4 h-4" />
            <span>Download Resume</span>
          </a>
        </div>
      </div>

      <div className="bg-soc-card border border-soc-border p-6 sm:p-10 rounded-xl space-y-8 shadow-2xl">
        <section className="border-b border-soc-border/60 pb-6">
          <h2 className="text-xl font-bold text-white">Danny Bermudez</h2>
          <p className="text-soc-cyan font-mono text-xs mt-1">
            Mountlake Terrace, WA | (747) 228-4581 | bermudd95@icloud.com
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="text-sm font-mono uppercase text-soc-emerald font-bold tracking-wider">
            Technical Skills
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
            <div className="bg-black/40 p-3 rounded border border-soc-border/60">
              <span className="text-soc-cyan">Detection & SIEM:</span> Elastic Security, Kibana, Splunk SPL, Sysmon, KQL, EQL, Sigma, MITRE ATT&CK, synthetic telemetry
            </div>
            <div className="bg-black/40 p-3 rounded border border-soc-border/60">
              <span className="text-soc-cyan">Cloud & IR:</span> AWS CloudTrail, GuardDuty, IAM, CLI; NIST SP 800-61 incident reporting
            </div>
            <div className="bg-black/40 p-3 rounded border border-soc-border/60">
              <span className="text-soc-cyan">Languages & Scripting:</span> Python, JavaScript/TypeScript, Bash, PowerShell, SQL
            </div>
            <div className="bg-black/40 p-3 rounded border border-soc-border/60">
              <span className="text-soc-cyan">Development & Systems:</span> React, Node.js, REST APIs, Git, Linux/Windows, GitHub Actions
            </div>
            <div className="bg-black/40 p-3 rounded border border-soc-border/60 sm:col-span-2">
              <span className="text-soc-cyan">Frameworks:</span> MITRE ATT&CK, NIST CSF 2.0, NIST SP 800-61, ISO 27001, OWASP Top 10
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="text-sm font-mono uppercase text-soc-emerald font-bold tracking-wider">
            Featured Labs (Detection Engineering)
          </h3>
          <ul className="list-disc list-inside text-xs text-slate-300 space-y-1.5">
            <li>
              <span className="text-white font-semibold">Blackridge SIEM Lab</span> — Interactive SOC training app with synthetic Windows/Sysmon, Cowrie, and Palo Alto events; search, correlation, MITRE mapping, and reporting (live).
            </li>
            <li>
              <span className="text-white font-semibold">Splunk SOC Operations Lab</span> — 15 SPL detections and operational dashboards for triage and false-positive tuning.
            </li>
            <li>
              <span className="text-white font-semibold">Elastic SIEM Attack Lab</span> — Multi-stage attack simulation with KQL/EQL detections mapped to MITRE ATT&CK.
            </li>
          </ul>
        </section>

        <section className="space-y-6">
          <h3 className="text-sm font-mono uppercase text-soc-emerald font-bold tracking-wider">
            Professional Experience
          </h3>

          <div className="space-y-5">
            <div>
              <div className="flex justify-between text-sm gap-2 flex-wrap">
                <span className="font-bold text-white">Emergency Response Operator — Amazon (via SIS)</span>
                <span className="font-mono text-soc-cyan text-xs">June 2023 – Present</span>
              </div>
              <ul className="list-disc list-inside text-xs text-slate-300 mt-2 space-y-1">
                <li>Coordinate response to 2,000+ emergency and security incidents annually in a 24x7 operations environment against strict processing-time targets.</li>
                <li>Escalate high-severity events per procedure; document actions with timestamps; wrote 2 procedure docs and trained 5 operators.</li>
                <li>Administer badge access (Lenel OnGuard) and camera systems; built a Python attention-flash utility for mon tool.</li>
              </ul>
            </div>

            <div>
              <div className="flex justify-between text-sm gap-2 flex-wrap">
                <span className="font-bold text-white">Cybersecurity Developer (Work-Study) — Purdue University Global</span>
                <span className="font-mono text-soc-cyan text-xs">May 2026 – Present</span>
              </div>
              <ul className="list-disc list-inside text-xs text-slate-300 mt-2 space-y-1">
                <li>Develop and refine KQL/EQL detection rules (SSH brute force, phishing, suspicious process execution) mapped to MITRE ATT&CK.</li>
                <li>Built and supported 23 CTF challenges and 10 tabletop exercises for 450+ students (91% positive feedback).</li>
              </ul>
            </div>

            <div>
              <div className="flex justify-between text-sm gap-2 flex-wrap">
                <span className="font-bold text-white">Software Engineer — Innocelf, LLC</span>
                <span className="font-mono text-soc-cyan text-xs">Feb 2022 – May 2023</span>
              </div>
              <ul className="list-disc list-inside text-xs text-slate-300 mt-2 space-y-1">
                <li>Built secure web apps with RBAC, MFA, and OWASP Top 10 defenses; performed manual appsec assessments on auth, APIs, and session handling.</li>
              </ul>
            </div>

            <div>
              <div className="flex justify-between text-sm gap-2 flex-wrap">
                <span className="font-bold text-white">Asset Protection / Loss Prevention — Nordstrom & Ross Stores</span>
                <span className="font-mono text-soc-cyan text-xs">2016 – 2023</span>
              </div>
              <ul className="list-disc list-inside text-xs text-slate-300 mt-2 space-y-1">
                <li>Investigated 150+ incidents (Nordstrom) correlating CCTV, POS, and behavioral indicators; Most Apprehensions Award / Team MVP 2022.</li>
                <li>Led 50+ investigations across 3 stores (Ross); recovered $85K+; built repeat-offender intel with local police.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-3 border-t border-soc-border/60 pt-6">
          <h3 className="text-sm font-mono uppercase text-soc-emerald font-bold tracking-wider">
            Education & Certifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="bg-black/40 p-3 rounded border border-soc-border/60">
              <p className="font-bold text-white">CompTIA Security+ CE · Fortinet NSE 3</p>
            </div>
            <div className="bg-black/40 p-3 rounded border border-soc-border/60">
              <div className="font-bold text-white">B.S. Cybersecurity — Purdue University Global</div>
              <p className="text-slate-400 text-[11px] mt-0.5">GPA: 3.98 | Expected Jan 2027</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
