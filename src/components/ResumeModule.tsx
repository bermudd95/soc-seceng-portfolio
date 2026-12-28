import React from "react";
import { FileText, ExternalLink } from "lucide-react";

/**
 * Portfolio resume view — privacy-safe (email / LinkedIn / GitHub only).
 * Wording matches corrected claims; replace public/Danny_Bermudez_Resume.pdf separately.
 */
export default function ResumeModule() {
  return (
    <div className="space-y-6 text-slate-200 max-w-full overflow-x-hidden">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-soc-card border border-soc-border p-4 sm:p-6 rounded-xl gap-4 shadow-xl">
        <div className="min-w-0">
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-soc-cyan shrink-0" />
            <span>Curriculum Vitae</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Security operations &amp; investigations — portfolio-safe version (no phone number)
          </p>
        </div>
        <a
          href="https://github.com/bermudd95"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2.5 bg-black/50 hover:bg-slate-800 border border-soc-border text-slate-200 font-bold rounded-lg transition font-mono text-xs"
        >
          <ExternalLink className="w-4 h-4" />
          <span>GitHub profile</span>
        </a>
      </div>

      <article className="bg-soc-card border border-soc-border p-4 sm:p-10 rounded-xl space-y-8 shadow-2xl">
        <header className="border-b border-soc-border/60 pb-6 space-y-2">
          <h2 className="text-xl font-bold text-white tracking-tight">DANNY BERMUDEZ</h2>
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
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Location available on request. This page is a public summary; application materials may
            include additional detail.
          </p>
        </header>

        <section className="space-y-2">
          <h3 className="text-sm font-mono uppercase text-soc-emerald font-bold tracking-wider">Summary</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Investigations and security operations background: multi-year loss-prevention case work
            (CCTV/POS correlation, evidence packages) and 24×7 emergency/security incident coordination
            supporting a large corporate environment. B.S. Cybersecurity expected January 2027. Portfolio
            labs practice SIEM-style investigation, cloud identity IR documentation, and multi-source case
            workflows. Targeting security operations, investigations, and related analyst roles.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="text-sm font-mono uppercase text-soc-emerald font-bold tracking-wider">Skills</h3>
          <div className="grid grid-cols-1 gap-2 text-xs font-mono">
            <SkillRow
              label="Incident coordination"
              value="24×7 incident handling, escalation per procedure, case documentation, procedure writing, operator training"
            />
            <SkillRow
              label="Investigations"
              value="CCTV and POS/transaction correlation, evidence packages, case documentation, theft and fraud pattern analysis, report writing"
            />
            <SkillRow
              label="Detection practice (labs)"
              value="Log correlation, alert triage notes, timelines, MITRE ATT&CK mapping; Elastic, Splunk lab work; KQL/EQL/SPL practice; AWS CloudTrail/GuardDuty lab write-ups"
            />
            <SkillRow
              label="Data & scripting"
              value="SQL (SQLite), Python, Excel, TypeScript/JavaScript, PowerShell, Bash, Git"
            />
            <SkillRow
              label="AppSec exposure"
              value="RBAC, MFA, auth flows, OWASP-oriented review in software projects"
            />
          </div>
        </section>

        <section className="space-y-5">
          <h3 className="text-sm font-mono uppercase text-soc-emerald font-bold tracking-wider">Experience</h3>

          <Job
            title="Emergency Response Operator"
            org="Corporate security operations (via SIS)"
            dates="June 2023 – Present"
            bullets={[
              "Coordinate response to emergency and security incidents in a 24×7 environment; escalate high-severity events per procedure and document actions with timestamps.",
              "Wrote procedure documents and trained new operators on case handling and documentation standards.",
              "Support access control review and camera monitoring as part of shift operations.",
            ]}
          />

          <Job
            title="Cybersecurity Developer (Work-Study)"
            org="Purdue University Global"
            dates="May 2026 – Present"
            bullets={[
              "Support academic lab and exercise environments: detection practice with KQL/EQL in lab settings, write-ups, and student exercise materials.",
              "Assist with CTF-style challenges and tabletop scenarios used in coursework (approximate student reach documented under projects/education support).",
            ]}
          />

          <Job
            title="Software Engineer"
            org="Innocelf, LLC"
            dates="February 2022 – May 2023"
            bullets={[
              "Built 3 web applications (client-facing, public, and internal) using Python, React, Node.js, and SQL with RBAC and MFA considerations; ran weekly sprints and tracked work in Jira. Code was pushed to GitHub repositories (not a claim of separate production cloud deploys).",
              "Performed manual application security reviews covering authentication, authorization, API restrictions, input validation, and session handling.",
            ]}
          />

          <Job
            title="Software Engineer (Contract)"
            org="Freelance"
            dates="August 2019 – February 2023"
            bullets={[
              "Built applications for multiple clients (JavaScript, Python) with authentication and safer credential handling; moved hard-coded secrets to environment variables during review.",
            ]}
          />

          <Job
            title="Asset Protection Agent"
            org="Nordstrom"
            dates="June 2019 – May 2023"
            bullets={[
              "Investigated a high volume of security incidents (150+ in 2022) by correlating CCTV, POS logs, and behavioral indicators; prepared evidence packages for legal, HR, and law enforcement. Most Apprehensions Award and Team MVP (2022) recognized apprehension and investigation results at Nordstrom.",
              "Investigated employee theft and policy issues using transaction data; documented findings for HR and leadership.",
              "Supported peers through on-shift coaching and tabletop-style case discussion; not a formal team lead role.",
            ]}
          />

          <Job
            title="Senior Loss Prevention Agent"
            org="Ross Stores"
            dates="May 2016 – June 2019"
            bullets={[
              "Conducted investigations across multiple stores (50+ cases); supported recovery and store-level shrink improvement efforts.",
              "Proposed a repeat-offender program and worked with my loss prevention manager and local police on how it was implemented; prepared evidence packages supporting prosecution where applicable.",
              "Coached store-based LP associates on investigation and documentation standards.",
            ]}
          />

          <Job
            title="Sonar Technician"
            org="U.S. Navy"
            dates="March 2014 – May 2016"
            bullets={[
              "Operated and maintained shipboard sonar systems (including SQ-89 variants) in a 24/7 operational environment.",
            ]}
          />
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-mono uppercase text-soc-emerald font-bold tracking-wider">Selected projects</h3>
          <Project
            name="CaseFrame"
            stack="Vite, JavaScript, Tailwind"
            bullets={[
              "Multi-source investigation workbench: intake, timeline, correlation, link view, disposition, export (synthetic demo data).",
            ]}
          />
          <Project
            name="AWS CloudTrail & GuardDuty IR Lab"
            stack="Lab write-up"
            bullets={[
              "Documented lab investigation of an IAM-oriented finding with CloudTrail-style evidence, timeline, and ATT&CK mapping.",
            ]}
          />
          <Project
            name="SIEM / detection labs"
            stack="Elastic, Splunk materials, Blackridge"
            bullets={[
              "Portfolio labs for search, correlation, and investigation write-ups using synthetic telemetry.",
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
              <p className="text-slate-300">Fortinet NSE Level 3 (verify current validity; NSE credentials expire)</p>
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
