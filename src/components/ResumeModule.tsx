import React from "react";
import { FileText, Download, ExternalLink } from "lucide-react";

const resumeUrl = "/Danny_Bermudez_Resume.pdf";

export default function ResumeModule() {
  return (
    <div className="space-y-6 text-slate-200">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-soc-card border border-soc-border p-6 rounded-xl gap-4 shadow-xl">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
            <FileText className="w-6 h-6 text-soc-cyan" />
            <span>Curriculum Vitae</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Danny Bermudez — Incident Management · Investigations · Security Operations
          </p>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs flex-wrap">
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 px-4 py-2.5 bg-black/50 hover:bg-slate-800 border border-soc-border text-slate-200 font-bold rounded-lg transition"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Open PDF</span>
          </a>
          <a
            href={resumeUrl}
            download="Danny_Bermudez_Resume.pdf"
            className="flex items-center space-x-2 px-4 py-2.5 bg-soc-emerald hover:bg-soc-emerald/90 text-slate-950 font-bold rounded-lg transition"
          >
            <Download className="w-4 h-4" />
            <span>Download Resume</span>
          </a>
        </div>
      </div>

      <article className="bg-soc-card border border-soc-border p-6 sm:p-10 rounded-xl space-y-8 shadow-2xl">
        <header className="border-b border-soc-border/60 pb-6 space-y-2">
          <h2 className="text-xl font-bold text-white tracking-tight">DANNY BERMUDEZ</h2>
          <p className="text-soc-cyan font-mono text-xs">
            Mountlake Terrace, WA · (747) 228-4581 · bermudd95@icloud.com
          </p>
          <p className="text-slate-400 text-xs font-mono flex flex-wrap gap-x-3 gap-y-1">
            <a className="hover:text-soc-cyan" href="https://linkedin.com/in/danny-bermudez-81b704190" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="hover:text-soc-cyan" href="https://github.com/bermudd95" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="hover:text-soc-cyan" href="https://soc-seceng-portfolio.vercel.app" target="_blank" rel="noopener noreferrer">Portfolio</a>
          </p>
        </header>

        <section className="space-y-2">
          <h3 className="text-sm font-mono uppercase text-soc-emerald font-bold tracking-wider">Summary</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Incident response and investigations professional with 3+ years coordinating 24×7 emergency and security
            incident response at Amazon (2,000+ incidents annually) and 7 years of loss-prevention investigations
            (evidence packages for legal, HR, and law enforcement). B.S. Cybersecurity in progress (expected January
            2027). Targeting incident management, risk, and trust-and-safety roles.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="text-sm font-mono uppercase text-soc-emerald font-bold tracking-wider">Skills</h3>
          <div className="grid grid-cols-1 gap-2 text-xs font-mono">
            <SkillRow label="Incident Management" value="incident coordination, escalation per procedure, case documentation with timestamps, procedure writing, operator training, trend analysis, Jira (planning and tracking)" />
            <SkillRow label="Investigations" value="CCTV and POS/transaction correlation, evidence packages, case documentation, theft and fraud pattern analysis, badge access review (Lenel OnGuard), report writing" />
            <SkillRow label="Detection & Analysis" value="log correlation, alert triage, incident timelines, MITRE ATT&CK mapping, Elastic Security, Splunk, KQL, EQL, SPL, Sigma, Sysmon, AWS CloudTrail, GuardDuty" />
            <SkillRow label="Data & Analysis" value="SQL (joins, aggregation, CTEs; SQLite), Python, Excel (COUNTIFS, VLOOKUP, pivots), AI-assisted triage workflows, TypeScript/JavaScript, PowerShell, Bash, Git, GitHub Actions" />
            <SkillRow label="Identity & AppSec" value="RBAC, MFA, authentication/authorization flows, badge access administration (Lenel OnGuard), OWASP Top 10 review, dependency checks" />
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
              "Wrote 2 procedure documents and trained 5 new operators on case handling and documentation standards.",
              "Administer and review badge access (Lenel OnGuard) and monitor camera systems.",
            ]}
          />

          <Job
            title="Cybersecurity Developer (Work-Study)"
            org="Purdue University Global"
            dates="May 2026 – Present"
            bullets={[
              "Develop and refine KQL/EQL detection rules for SSH brute force, phishing, and suspicious process execution; map behaviors to MITRE ATT&CK and tune thresholds in lab environments.",
              "Support cloud-hosted CTF challenges and tabletop exercises (brute force, privilege escalation, social engineering); produce technical write-ups and reference documentation.",
            ]}
          />

          <Job
            title="Software Engineer"
            org="Innocelf, LLC"
            dates="February 2022 – May 2023"
            bullets={[
              "Built and deployed 3 web applications (client-facing, public, internal) using Python, React, Node.js, and SQL with RBAC, MFA, and OWASP Top 10 controls; planned and tracked work in Jira.",
              "Performed manual application security assessments covering authentication, authorization, API restrictions, input validation, and session handling.",
            ]}
          />

          <Job
            title="Software Engineer (Contract)"
            org="Freelance"
            dates="August 2019 – February 2023"
            bullets={[
              "Built applications for 6 clients (JavaScript, Python) with authentication and secure credential handling; identified 12 hard-coded secrets across 3 applications in code review and moved them to environment variables; planned and tracked work in Jira.",
            ]}
          />

          <Job
            title="Asset Protection Agent"
            org="Nordstrom"
            dates="June 2019 – May 2023"
            bullets={[
              "Investigated 150+ security incidents in 2022 by correlating CCTV, POS logs, and behavioral indicators; prepared evidence packages for legal, HR, and law enforcement.",
              "Investigated employee theft and policy violations using transaction data; documented findings for HR and leadership.",
              "Assigned daily cases to a team of 5 agents and trained them on investigation and documentation standards. Most Apprehensions Award; Team MVP 2022.",
            ]}
          />

          <Job
            title="Senior Loss Prevention Agent"
            org="Ross Stores"
            dates="May 2016 – June 2019"
            bullets={[
              "Conducted 50+ investigations across 3 stores; recovered $85K+ in losses and implemented controls that improved shrink results.",
              "Co-developed a repeat-offender intelligence program with local police to identify recurring theft patterns; prepared evidence packages supporting prosecution.",
              "Supervised 5 agents at each of 3 stores (15 total), setting daily priorities and training on investigation standards.",
            ]}
          />

          <Job
            title="Sonar Technician"
            org="U.S. Navy"
            dates="March 2014 – May 2016"
            bullets={[
              "Maintained and troubleshot shipboard combat and electronic systems in a 24/7 high-availability operational environment.",
            ]}
          />
        </section>

        <section className="space-y-4">
          <h3 className="text-sm font-mono uppercase text-soc-emerald font-bold tracking-wider">Projects</h3>

          <Project
            name="Blackridge SIEM Lab"
            stack="React, TanStack, Vite, synthetic telemetry"
            bullets={[
              "Built a converged loss-prevention module correlating synthetic badge, camera, POS, and login telemetry into investigator leads, framed as leads versus verified findings.",
              "Deployed a live browser SIEM simulation (Windows/Sysmon, Cowrie, Palo Alto synthetic events) with search, correlation, MITRE mapping, executive reports, and read-only AI triage with human approval.",
            ]}
          />

          <Project
            name="Phishing Human Risk Analytics"
            stack="SQLite, Python, unittest, GitHub Actions"
            bullets={[
              "Built a SQLite workflow with a Python loader (schema, joins, aggregation, HAVING, ranked CTE) on a synthetic phishing sample (10 users, 25 events): funnel rates, department failure rates, pretext susceptibility, repeat submitters; unit-tested with CI.",
            ]}
          />

          <Project
            name="AWS CloudTrail & GuardDuty IR Lab"
            stack="AWS, CloudTrail JSON, GuardDuty"
            bullets={[
              "Correlated a GuardDuty UnauthorizedAccess finding with CloudTrail to reconstruct IAM credential abuse; documented containment, IOCs, timeline, and MITRE ATT&CK mapping in a formal incident report.",
            ]}
          />
        </section>

        <section className="space-y-3 border-t border-soc-border/60 pt-6">
          <h3 className="text-sm font-mono uppercase text-soc-emerald font-bold tracking-wider">
            Education & Certifications
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="bg-black/40 p-3 rounded border border-soc-border/60">
              <p className="font-bold text-white">Purdue University Global</p>
              <p className="text-slate-300 mt-1">B.S. Cybersecurity · GPA 3.98</p>
              <p className="text-slate-400 text-[11px] mt-0.5">
                Expected January 2027 · Network security, intrusion detection, security operations
              </p>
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
          <li key={b.slice(0, 48)}>{b}</li>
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
