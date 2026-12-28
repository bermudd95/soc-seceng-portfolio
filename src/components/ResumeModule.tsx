import React from "react";
import { FileText, Download, ExternalLink } from "lucide-react";

/**
 * Resume snapshot — full experience in PDF / Word downloads.
 */
export default function ResumeModule() {
  return (
    <div className="space-y-6 text-slate-200 max-w-full overflow-x-hidden">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-soc-card border border-soc-border p-4 sm:p-6 rounded-xl gap-4 shadow-xl">
        <div className="min-w-0">
          <h1 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <FileText className="w-6 h-6 text-soc-cyan shrink-0" />
            <span>Resume</span>
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Security operations & investigations · Seattle area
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
            href="/Danny_Bermudez_Universal_Resume.docx"
            download="Danny_Bermudez_Universal_Resume.docx"
            className="flex items-center gap-2 px-4 py-2.5 bg-black/50 hover:bg-slate-800 border border-soc-border text-slate-200 font-bold rounded-lg transition font-mono text-xs"
          >
            <Download className="w-4 h-4" />
            <span>Download Word</span>
          </a>
        </div>
      </div>

      <div className="bg-soc-card border border-soc-border p-4 sm:p-8 rounded-xl space-y-6 shadow-xl">
        <div className="space-y-2 border-b border-soc-border/60 pb-5">
          <h2 className="text-lg font-bold text-white tracking-tight">Danny Bermudez</h2>
          <p className="text-soc-cyan font-mono text-xs break-all">bermudd95@icloud.com</p>
          <p className="text-slate-400 text-xs font-mono flex flex-wrap gap-x-3 gap-y-1">
            <a
              className="hover:text-soc-cyan"
              href="https://linkedin.com/in/danny-bermudez-81b704190"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="hover:text-soc-cyan"
              href="https://github.com/bermudd95"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className="hover:text-soc-cyan"
              href="https://soc-seceng-portfolio.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
            >
              Portfolio
            </a>
          </p>
          <p className="text-sm text-slate-400 leading-relaxed pt-1">
            Snapshot of selected highlights. Download the PDF or Word file for full experience, projects, and
            education detail.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { value: "2,000+", label: "Incidents / year (ops)" },
            { value: "150+", label: "Investigations (2022)" },
            { value: "7 yrs", label: "LP investigations" },
            { value: "3.98", label: "GPA · B.S. Cyber (exp. 2027)" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-black/40 border border-soc-border/60 rounded-lg p-3 text-center"
            >
              <div className="text-lg sm:text-xl font-bold font-mono text-soc-cyan">{stat.value}</div>
              <div className="text-[10px] sm:text-xs text-slate-400 mt-1 leading-snug">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-soc-emerald font-bold">
            Selected highlights
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-300">
            {[
              "24×7 emergency and security incident coordination at Amazon (via SIS), including escalation, documentation, and operator training.",
              "Nordstrom Asset Protection: high-volume case work with CCTV/POS correlation and evidence packages; Most Apprehensions Award and Team MVP (2022).",
              "Ross Stores: multi-store investigations; proposed a repeat-offender program and worked with LP management and local police on implementation.",
              "Software and appsec exposure: web apps with RBAC/MFA, application security reviews, and secrets remediation in code review.",
              "Portfolio labs (synthetic data): Blackridge SIEM Lab, CaseFrame multi-source investigations, Phishing Human Risk Analytics, AWS GuardDuty/CloudTrail IR write-up.",
              "U.S. Navy Sonar Technician — operated and maintained shipboard systems including AN/SQQ-89A(V)15 in a 24/7 environment.",
              "CompTIA Security+ CE · Fortinet NSE Level 3 · ISO/IEC 27001:2022 Information Security Associate.",
            ].map((line) => (
              <li key={line.slice(0, 40)} className="flex items-start gap-2">
                <span className="text-soc-emerald font-mono shrink-0 mt-0.5" aria-hidden>
                  ·
                </span>
                <span className="leading-relaxed break-words min-w-0">{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-2 border-t border-soc-border/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-xs text-slate-500 leading-relaxed">
            Full role history, project detail, and education are in the downloadable resume files.
          </p>
          <a
            href="https://github.com/bermudd95"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-soc-cyan hover:underline shrink-0"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>GitHub projects</span>
          </a>
        </div>
      </div>
    </div>
  );
}
