import React, { useState } from "react";
import {
  Shield,
  Terminal,
  Cloud,
  Cpu,
  FileCheck,
  Activity,
  ChevronRight,
  Menu,
  X,
  Smartphone,
  User,
  FileText,
  ExternalLink,
  Download,
  Mail,
  MapPin,
  Briefcase,
  TrendingUp,
  Network,
} from "lucide-react";

import AWSIRModule from "./components/AWSIRModule";
import SIEMSuiteModule from "./components/SIEMSuiteModule";
import ApexIntelModule from "./components/ApexIntelModule";
import SentinelGRCModule from "./components/SentinelGRCModule";
import MobileTriageModule from "./components/MobileTriageModule";
import CaseFrameModule from "./components/CaseFrameModule";
import ContactModule from "./components/ContactModule";
import AboutModule from "./components/AboutModule";
import ResumeModule from "./components/ResumeModule";

type ActiveTab =
  | "overview"
  | "about"
  | "caseframe"
  | "mobile-triage"
  | "aws-ir"
  | "siem-suite"
  | "apex-intel"
  | "sentinel-grc"
  | "resume"
  | "contact";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("overview");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleTabChange = (tabId: ActiveTab) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
  };

  const renderActiveModule = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewModule setActiveTab={handleTabChange} />;
      case "about":
        return <AboutModule />;
      case "caseframe":
        return <CaseFrameModule />;
      case "mobile-triage":
        return <MobileTriageModule />;
      case "aws-ir":
        return <AWSIRModule />;
      case "siem-suite":
        return <SIEMSuiteModule />;
      case "apex-intel":
        return <ApexIntelModule />;
      case "sentinel-grc":
        return <SentinelGRCModule />;
      case "resume":
        return <ResumeModule />;
      case "contact":
        return <ContactModule />;
      default:
        return <OverviewModule setActiveTab={handleTabChange} />;
    }
  };

  const navItems = [
    { id: "overview", label: "Overview", icon: Terminal },
    { id: "about", label: "About", icon: User },
    { id: "caseframe", label: "CaseFrame", icon: Network },
    { id: "mobile-triage", label: "Mobile Triage", icon: Smartphone },
    { id: "aws-ir", label: "AWS IR Lab", icon: Cloud },
    { id: "siem-suite", label: "SIEM Suite", icon: Cpu },
    { id: "apex-intel", label: "ApexIntel CTI", icon: Activity },
    { id: "sentinel-grc", label: "SentinelGRC", icon: FileCheck },
    { id: "resume", label: "Resume", icon: FileText },
    { id: "contact", label: "Contact", icon: Mail },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between text-slate-200 bg-soc-bg">
      <header className="border-b border-soc-border bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-14 sm:h-16">
          <button
            onClick={() => handleTabChange("overview")}
            className="flex items-center space-x-2 text-left group min-w-0"
          >
            <div className="p-1.5 bg-soc-card border border-soc-border rounded-lg group-hover:border-soc-emerald transition shrink-0">
              <Shield className="w-5 h-5 text-soc-emerald" />
            </div>
            <div className="min-w-0">
              <span className="font-bold text-white tracking-wide block text-sm sm:text-base font-mono truncate">
                DANNY BERMUDEZ
              </span>
              <span className="text-[10px] text-slate-400 font-mono block -mt-0.5 truncate">
                INVESTIGATIONS PORTFOLIO
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabChange(item.id as ActiveTab)}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-mono transition ${
                    isActive
                      ? "bg-soc-card text-soc-cyan border border-soc-border shadow-sm"
                      : "text-slate-400 hover:text-white hover:bg-soc-card/50"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <button
            className="lg:hidden p-2 text-slate-400 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-soc-border bg-soc-bg/95 backdrop-blur-md max-h-[70vh] overflow-y-auto">
            <div className="px-3 py-2 space-y-0.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabChange(item.id as ActiveTab)}
                    className={`w-full flex items-center space-x-2 px-3 py-2.5 rounded-lg text-sm font-mono transition ${
                      isActive
                        ? "bg-soc-card text-soc-cyan border border-soc-border"
                        : "text-slate-400 hover:text-white hover:bg-soc-card/50"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
        {renderActiveModule()}
      </main>

      <footer className="border-t border-soc-border py-3 sm:py-4 mt-auto">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-1 text-xs font-mono text-slate-500">
          <span>Danny Bermudez · Investigations & Security Operations</span>
          <span className="flex items-center gap-1">
            Labs separate leads from findings
            <ChevronRight className="w-3 h-3" />
          </span>
        </div>
      </footer>
    </div>
  );
}

function OverviewModule({
  setActiveTab,
}: {
  setActiveTab: (tab: ActiveTab) => void;
}) {
  const resumeUrl = "/Danny_Bermudez_Resume.pdf";

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-soc-card border border-soc-border p-4 sm:p-8 rounded-xl shadow-xl space-y-3 sm:space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 sm:gap-4 pb-3 sm:pb-4 border-b border-soc-border/60">
          <div className="min-w-0">
            <div className="flex items-center space-x-2 text-soc-emerald font-mono text-xs uppercase tracking-wider mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-soc-emerald animate-pulse shrink-0"></span>
              <span>Available for Opportunities</span>
            </div>
            <h1 className="text-xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
              Investigator · Fraud & Insider Risk · Security Operations
            </h1>
            <p className="text-slate-400 text-sm mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono leading-snug">
              <span className="flex items-center gap-1 text-soc-cyan">
                <MapPin className="w-3.5 h-3.5 shrink-0" /> Seattle Area / Remote
              </span>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <span className="flex items-center gap-1 text-slate-300">
                <Briefcase className="w-3.5 h-3.5 text-soc-emerald shrink-0" /> Open to investigator,
                fraud, Trust & Safety, and SOC analyst roles
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap font-mono text-xs">
            <a
              href={resumeUrl}
              download
              className="flex items-center space-x-1.5 px-3.5 py-2 bg-soc-emerald hover:bg-soc-emerald/90 text-slate-950 font-bold rounded-lg transition shadow-md"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume PDF</span>
            </a>

            <a
              href="https://github.com/bermudd95"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-black/50 hover:bg-slate-800 border border-soc-border rounded-lg text-slate-300 transition hover:text-white"
              aria-label="GitHub Profile"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>

            <a
              href="https://linkedin.com/in/danny-bermudez-81b704190"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-black/50 hover:bg-slate-800 border border-soc-border rounded-lg text-soc-cyan transition hover:text-white"
              aria-label="LinkedIn Profile"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          </div>
        </div>

        <p className="text-slate-300 leading-snug text-sm sm:text-base max-w-4xl">
          Loss-prevention investigator and security operations professional. I correlate CCTV, POS,
          badge, and system evidence into clear case files—and build labs that practice the same discipline
          on digital telemetry (leads vs verified findings, timelines, and formal reports). Featured work:
          CaseFrame, AWS identity IR lab, Elastic/SIEM labs, and mobile traffic triage.
        </p>
      </div>

      <div className="mt-4 sm:mt-8 space-y-3 sm:space-y-4">
        <h2 className="text-base sm:text-lg font-mono font-bold text-white tracking-wide uppercase leading-snug">
          Certifications & Academic Credentials
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          <div className="p-3 sm:p-4 rounded-xl bg-soc-card border border-soc-border hover:border-soc-cyan/40 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">CompTIA</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border text-emerald-400 border-emerald-500/30 bg-emerald-500/10 font-semibold">Active</span>
              </div>
              <h3 className="text-sm font-semibold text-white mb-1 leading-snug">CompTIA Security+</h3>
            </div>
            <p className="text-xs font-mono text-slate-400 mt-2 leading-snug">Core Security Operations & Threat Management</p>
          </div>

          <div className="p-3 sm:p-4 rounded-xl bg-soc-card border border-soc-border hover:border-soc-cyan/40 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">SkillFront</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border text-emerald-400 border-emerald-500/30 bg-emerald-500/10 font-semibold">Active</span>
              </div>
              <h3 className="text-sm font-semibold text-white mb-1 leading-snug">ISO/IEC 27001:2022 Security Associate</h3>
            </div>
            <p className="text-xs font-mono text-slate-400 mt-2 leading-snug">ISMS Frameworks, Auditing & Risk Management</p>
          </div>

          <div className="p-3 sm:p-4 rounded-xl bg-soc-card border border-soc-border hover:border-soc-cyan/40 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Fortinet</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border text-emerald-400 border-emerald-500/30 bg-emerald-500/10 font-semibold">Active</span>
              </div>
              <h3 className="text-sm font-semibold text-white mb-1 leading-snug">Fortinet NSE Level 3</h3>
            </div>
            <p className="text-xs font-mono text-slate-400 mt-2 leading-snug">Network Security Operations Focus</p>
          </div>

          <div className="p-3 sm:p-4 rounded-xl bg-soc-card border border-soc-border hover:border-soc-cyan/40 transition-all flex flex-col justify-between md:col-span-2 lg:col-span-2">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Purdue University Global</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border text-soc-cyan border-soc-cyan/30 bg-soc-cyan/10 font-semibold">3.98 GPA</span>
              </div>
              <h3 className="text-sm font-semibold text-white mb-1 leading-snug">B.S. in Cybersecurity</h3>
            </div>
            <p className="text-xs font-mono text-slate-400 mt-2 leading-snug">
              Focus: Network Security, Intrusion Detection, Footprinting & Security Operations • Expected Jan 2027
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-4 sm:mt-8">
        {[
          {
            id: "about",
            title: "Operator Profile & Background",
            desc: "Navy systems maintenance, loss-prevention investigations, and 24×7 emergency response—plus labs that practice digital correlation and separating leads from findings.",
            impactMetric: "LP casework · evidence packages · Amazon ER · lab projects on GitHub.",
            badge: "About",
            color: "border-soc-cyan/40 hover:border-soc-cyan",
          },
          {
            id: "resume",
            title: "Curriculum Vitae",
            desc: "Resume PDF: operations, investigations, and lab work (SIEM, cloud IR, CaseFrame).",
            impactMetric: "Downloadable PDF on this site · tailored versions used per application.",
            badge: "Resume",
            color: "border-soc-emerald/40 hover:border-soc-emerald",
          },
          {
            id: "caseframe",
            title: "CaseFrame — Converged Investigations",
            desc: "Portfolio case app: badge, POS, camera, and note intake; timeline; correlation and link views as candidate leads; case outcomes; JSON/Markdown export. Synthetic demo data.",
            impactMetric: "Live demo · localStorage · Vite + Tailwind · not a production case system.",
            badge: "Investigations",
            color: "border-soc-emerald/40 hover:border-soc-emerald",
          },
          {
            id: "mobile-triage",
            title: "Mobile Threat Triage",
            desc: "Python stdlib parser for Proxyman HAR exports: flags cleartext HTTP, Basic Auth headers, and a short list of high-abuse TLDs; writes a Markdown summary.",
            impactMetric: "Stdlib-only script · intended for lab/field HAR review with Proxyman + iSH.",
            badge: "Mobile traffic triage",
            color: "border-soc-cyan/40 hover:border-soc-cyan",
          },
          {
            id: "aws-ir",
            title: "AWS CloudTrail & GuardDuty Incident Lab",
            desc: "Lab IR case: GuardDuty IAM finding correlated with CloudTrail, timeline, containment notes, and a written incident report with ATT&CK mapping.",
            impactMetric: "Documented lab case · IOCs and timeline · not a production incident.",
            badge: "Cloud IR",
            color: "border-soc-cyan/40 hover:border-soc-cyan",
          },
          {
            id: "siem-suite",
            title: "SOC Threat Detection & SIEM Suite",
            desc: "Three lab repos: Blackridge (live synthetic SIEM UI), Splunk SOC operations (SPL detections + shift docs), and Elastic multi-stage Windows/Sysmon practice with KQL/EQL notes.",
            impactMetric: "Live Blackridge demo · lab detections and investigation write-ups · synthetic telemetry only.",
            badge: "SIEM & Detection",
            color: "border-soc-emerald/40 hover:border-soc-emerald",
          },
          {
            id: "apex-intel",
            title: "ApexIntel CTI",
            desc: "MVP CTI dashboard (Vite/React) plus small Python helpers for sample detection compile and passive OSINT classification. Portfolio MVP—not an enterprise TIP.",
            impactMetric: "Sample compile helpers · offline-safe classification script.",
            badge: "Threat Intel",
            color: "border-soc-amber/40 hover:border-soc-amber",
          },
          {
            id: "sentinel-grc",
            title: "SentinelGRC",
            desc: "Learning risk-register app: React, Firebase Auth, Firestore rules, Impact × Likelihood scoring, and audit writes. Not enterprise GRC SaaS.",
            impactMetric: "Auth and rules practice · unit tests · learning MVP.",
            badge: "GRC practice",
            color: "border-purple-500/40 hover:border-purple-500",
          },
          {
            id: "contact",
            title: "Get in Touch",
            desc: "Email for roles or questions about the labs.",
            impactMetric: "bermudd95@icloud.com · LinkedIn on Contact tab.",
            badge: "Contact",
            color: "border-soc-cyan/40 hover:border-soc-cyan",
          },
        ].map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveTab(item.id as ActiveTab)}
            className={`bg-soc-card p-4 sm:p-6 rounded-xl border ${item.color} cursor-pointer transition-all hover:-translate-y-1 shadow-lg group flex flex-col justify-between`}
          >
            <div>
              <div className="flex justify-between items-start mb-2 sm:mb-3 gap-2">
                <span className="text-xs font-mono px-2 py-1 bg-soc-bg border border-soc-border rounded text-slate-300">
                  {item.badge}
                </span>
                <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-soc-cyan transition-colors shrink-0" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-soc-cyan transition-colors leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-slate-400 mb-3 sm:mb-4 leading-snug">{item.desc}</p>
            </div>

            <div className="bg-soc-bg border-l-2 border-soc-cyan p-2.5 rounded-r-md mt-1">
              <div className="flex items-center space-x-1.5 text-[10px] font-mono text-soc-cyan uppercase tracking-wider mb-0.5">
                <TrendingUp className="w-3 h-3 shrink-0" />
                <span>Notes</span>
              </div>
              <p className="text-xs font-mono font-medium text-slate-200 leading-snug">{item.impactMetric}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
