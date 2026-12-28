import React from "react";
import { FileText, ExternalLink, Download } from "lucide-react";

/**
 * Universal public resume — Security Operations & Investigations.
 * Contact: email / LinkedIn / GitHub only (no phone).
 * Claims limited to work actually performed; labs labeled as synthetic where applicable.
 */
export default function ResumeModule() {
  return (
    <div className="space-y-6 text-slate-200 max-w-full overflow-x-hidden">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-soc-card border border-soc-border p-4 sm:p-6 rounded-xl gap-4 shadow-xl">
        <div className="min-w-0">
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-soc-cyan shrink-0" />
            <span>Universal Resume</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Security operations & investigations — public version (no phone number)
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href="/Danny_Bermudez_Universal_Resume.pdf"
            download="Danny_Bermudez_Universal_Resume.pdf"
            className="flex items-center gap-2 px-4 py-2.5 bg-soc-emerald/15 hover:bg-soc-emerald/25 border border-soc-emerald/40 text-soc-emerald font-bold rounded-lg transition font-mono text-xs"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </a>
          <a
            href="/Danny_Bermudez_Universal_Resume.md"
            download
            className="flex items-center gap-2 px-4 py-2.5 bg-black/50 hover:bg-slate-800 border border-soc-border text-slate-200 font-bold rounded-lg transition font-mono text-xs"
          >
            <Download className="w-4 h-4" />
            <span>Markdown</span>
          </a>
          <a
            href="https://github.com/bermudd95"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 bg-black/50 hover:bg-slate-800 border border-soc-border text-slate-200 font-bold rounded-lg transition font-mono text-xs"
          >
            <ExternalLink className="w-4 h-4" />
            <span>GitHub</span>
          </a>
        </div>
      </div>

      <article className="bg-soc-card border border-soc-border p-4 sm:p-10 rounded-xl space-y-8 shadow-2xl">
        <header className="border-b border-soc-border/60 pb-6 space-y-2">
          <h2 className="text-xl font-bold text-white tracking-tight">DANNY BERMUDEZ</h2>
          <p className="text-slate-400 text-xs">Security Operations & Investigations · Seattle area</p>
          <p className="text-soc-cyan font-mono text-xs break-all">bermudd95@icloud.com</p>
          <p className="text-slate-400 text-xs font-mono flex flex-wrap gap-x-3 gap-y-1">
            <a className="hover:text-soc-cyan" href="https://linkedin.com/in/danny-bermudez-81b704190" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a className="hover:text-soc-cyan" href="https://github.com/bermudd95" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a className="hover:text-soc-cyan" href="https://soc-seceng-portfolio.vercel.app" target="_blank" rel="noopener noreferrer">
              Portfolio
            </a>
          </p>
        </header>

        <section className="space-y-2">
          <h3 className="text-sm font-mono uppercase text-soc-emerald font-bold tracking-wider">Summary</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Security operations and investigations professional. Coordinates 24×7 emergency and security
            incident response at Amazon (via SIS), handling 2,000+ incidents annually with escalation,
            documentation, and procedure support. Seven years of retail loss-prevention investigations
            (CCTV/POS correlation, evidence packages for legal, HR, and law enforcement). Software background
            with authentication controls and application security review. B.S. Cybersecurity expected January
            2027. Portfolio labs practice SIEM investigation, multi-source case workflows, and cloud identity IR
            using synthetic data.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="text-sm font-mono uppercase text-soc-emerald font-bold tracking-wider">Core competencies</h3>
          <div className="grid grid-cols-1 gap-2 text-xs font-mono">
            <SkillRow
              label="Incident coordination"
              value="24×7 incident handling, escalation per procedure, case documentation, procedure writing, operator training"
            />
            <SkillRow
              label="Investigations"
              value="CCTV and POS/transaction correlation, evidence packages, theft and fraud pattern analysis, report writing, subject and repeat-offender profiling (retail)"
            />
            <SkillRow
              label="Detection & analysis (labs)"
              value="Log correlation, alert triage notes, timelines, MITRE ATT&CK mapping; Elastic, Splunk lab work; KQL, EQL, SPL practice; synthetic AWS CloudTrail and GuardDuty lab write-ups"
            />
            <SkillRow
              label="Data & scripting"
              value="SQL (SQLite), Python, Excel, TypeScript/JavaScript, PowerShell, Bash, Git, GitHub Actions"
            />
            <SkillRow
              label="Application security"
              value="RBAC, MFA, auth flows, OWASP-oriented review, secrets handling"
            />
          </div>
        </section>

        <section className="space-y-5">
          <h3 className="text-sm font-mono uppercase text-soc-emerald font-bold tracking-wider">Experience</h3>

          <Job
            title="Emergency Response Operator"
            org="Amazon (via SIS)"
            dates="June 2023 – Present"
            bullets={[
              "Coordinate response to emergency and security incidents in a 24×7 environment, handling 2,000+ incidents annually against processing-time targets; escalate high-severity events and document actions with timestamps.",
              "Wrote procedure documents and trained new operators on case handling and documentation standards.",
              "Support badge access review and camera monitoring as part of shift operations.",
            ]}
          />

          <Job
            title="Cybersecurity Developer (Work-Study)"
            org="Purdue University Global"
            dates="May 2026 – Present"
            bullets={[
              "Support academic lab environments with KQL/EQL detection practice, write-ups, and student exercise materials.",
              "Assist with CTF-style challenges and tabletop scenarios used in coursework.",
            ]}
          />

          <Job
            title="Software Engineer"
            org="Innocelf, LLC"
            dates="February 2022 – May 2023"
            bullets={[
              "Built 3 web applications (client-facing, public, and internal) using Python, React, Node.js, and SQL with RBAC and MFA; ran weekly sprints and tracked work in Jira; pushed code to GitHub repositories.",
              "Performed manual application security reviews covering authentication, authorization, API restrictions, input validation, and session handling.",
            ]}
          />

          <Job
            title="Software Engineer (Contract)"
            org="Freelance"
            dates="August 2019 – February 2023"
            bullets={[
              "Built applications for multiple clients (JavaScript, Python) with authentication and secure credential handling; identified 12 hard-coded secrets across 3 applications in code review and moved them to environment variables.",
            ]}
          />

          <Job
            title="Asset Protection Agent"
            org="Nordstrom"
            dates="June 2019 – May 2023"
            bullets={[
              "Investigated 150+ security incidents in 2022 by correlating CCTV, POS logs, and behavioral indicators; prepared evidence packages for legal, HR, and law enforcement. Most Apprehensions Award and Team MVP (2022).",
              "Investigated employee theft and policy issues using transaction data; documented findings for HR and leadership.",
              "Supported peers through on-shift coaching and tabletop-style case discussion.",
            ]}
          />

          <Job
            title="Senior Loss Prevention Agent"
            org="Ross Stores"
            dates="May 2016 – June 2019"
            bullets={[
              "Conducted 50+ investigations across multiple stores; supported recovery and store-level shrink improvement efforts.",
              "Proposed a repeat-offender program and worked with my loss prevention manager and local police on implementation; prepared evidence packages supporting prosecution where applicable.",
              "Coached store-based LP associates on investigation and documentation standards.",
            ]}
          />

          <Job
            title="Sonar Technician"
            org="U.S. Navy"
            dates="March 2014 – May 2016"
            bullets={[
              "Operated and maintained shipboard sonar systems including AN/SQQ-89A(V)15 in a 24/7 operational environment.",
            ]}
          />
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-mono uppercase text-soc-emerald font-bold tracking-wider">Selected projects</h3>
          <Project
            name="Blackridge SIEM Lab"
            stack="React, Vite, Tailwind · synthetic telemetry"
            bullets={[
              "Live browser SIEM simulation with synthetic Windows/Sysmon, Cowrie, and Palo Alto-style events; search, correlation, MITRE mapping, and executive-style reports.",
              "Converged loss-prevention module correlating synthetic badge, camera, POS, and login telemetry as investigator leads vs verified findings; read-only AI triage with human approval before any action.",
            ]}
          />
          <Project
            name="CaseFrame"
            stack="Vite, JavaScript, Tailwind"
            bullets={[
              "Multi-source investigation workbench: intake, timeline, correlation, link view, disposition, and JSON/Markdown export (synthetic demo data).",
            ]}
          />
          <Project
            name="Phishing Human Risk Analytics"
            stack="SQLite, Python, unittest, GitHub Actions"
            bullets={[
              "SQLite workflow with a Python loader on a synthetic phishing sample: funnel rates, department failure rates, pretext susceptibility, repeat submitters; unit-tested with CI.",
            ]}
          />
          <Project
            name="AWS CloudTrail & GuardDuty IR Lab"
            stack="Synthetic GuardDuty + CloudTrail samples"
            bullets={[
              "Investigated a synthetic GuardDuty IAM finding against sample CloudTrail event history; documented timeline, containment options, IOCs, and MITRE ATT&CK mapping in a formal incident report. Educational lab only.",
            ]}
          />
        </section>

        <section className="space-y-3 border-t border-soc-border/60 pt-6">
          <h3 className="text-sm font-mono uppercase text-soc-emerald font-bold tracking-wider">
            Education & certifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="bg-black/40 p-3 rounded border border-soc-border/60">
              <p className="font-bold text-white">Purdue University Global</p>
              <p className="text-slate-300 mt-1">B.S. Cybersecurity · GPA 3.98</p>
              <p className="text-slate-400 text-[11px] mt-0.5">Expected January 2027</p>
            </div>
            <div className="bg-black/40 p-3 rounded border border-soc-border/60">
              <p className="font-bold text-white">Certifications</p>
              <p className="text-slate-300 mt-1">CompTIA Security+ CE</p>
              <p className="text-slate-300">Fortinet NSE Level 3</p>
              <p className="text-slate-300">ISO/IEC 27001:2022 Information Security Associate (SkillFront, 2025)</p>
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}

function SkillRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-black/40 p-3 rounded border border-soc-border/60">
      <span className="text-soc-cyan">{label}:</span>{" "}
      <span className="text-slate-300">{value}</span>
    </div>
  );
}

function Job({
  title,
  org,
  dates,
  bullets,
}: {
  title: string;
  org: string;
  dates: string;
  bullets: string[];
}) {
  return (
    <div>
      <div className="flex justify-between text-sm gap-2 flex-wrap">
        <span className="font-bold text-white">
          {title} — {org}
        </span>
        <span className="font-mono text-soc-cyan text-xs">{dates}</span>
      </div>
      <ul className="list-disc list-inside text-xs text-slate-300 mt-2 space-y-1">
        {bullets.map((b) => (
          <li key={b.slice(0, 64)} className="leading-relaxed">
            {b}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Project({
  name,
  stack,
  bullets,
}: {
  name: string;
  stack: string;
  bullets: string[];
}) {
  return (
    <div>
      <div className="text-sm flex flex-wrap gap-2 items-baseline">
        <span className="font-bold text-white">{name}</span>
        <span className="font-mono text-slate-500 text-xs">— {stack}</span>
      </div>
      <ul className="list-disc list-inside text-xs text-slate-300 mt-2 space-y-1">
        {bullets.map((b) => (
          <li key={b.slice(0, 48)}>{b}</li>
        ))}
      </ul>
    </div>
  );
}
