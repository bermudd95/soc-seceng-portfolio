import React, { useState, useEffect } from "react";
import {
  Shield,
  Terminal,
  Cloud,
  FileCheck,
  Activity,
  Menu,
  X,
  Smartphone,
  User,
  FileText,
  ExternalLink,
  Mail,
  Briefcase,
  TrendingUp,
  Network,
  FileSearch,
  CalendarDays,
} from "lucide-react";

import AWSIRModule from "./components/AWSIRModule";
import SIEMSuiteModule from "./components/SIEMSuiteModule";
import ApexIntelModule from "./components/ApexIntelModule";
import SentinelGRCModule from "./components/SentinelGRCModule";
import MobileTriageModule from "./components/MobileTriageModule";
import CaseFrameModule from "./components/CaseFrameModule";
import BuyerFraudIntelModule from "./components/BuyerFraudIntelModule";
import CrisisExerciseModule from "./components/CrisisExerciseModule";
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
  | "buyer-fraud"
  | "crisis-exercise"
  | "sentinel-grc"
  | "resume"
  | "contact";

const TAB_IDS: ActiveTab[] = [
  "overview",
  "about",
  "caseframe",
  "mobile-triage",
  "aws-ir",
  "siem-suite",
  "apex-intel",
  "buyer-fraud",
  "crisis-exercise",
  "sentinel-grc",
  "resume",
  "contact",
];

function tabFromHash(): ActiveTab {
  const raw = window.location.hash.replace(/^#\/?/, "").trim();
  if (TAB_IDS.includes(raw as ActiveTab)) return raw as ActiveTab;
  return "overview";
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>(() =>
    typeof window !== "undefined" ? tabFromHash() : "overview"
  );
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onHash = () => setActiveTab(tabFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const handleTabChange = (tabId: ActiveTab) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
    const next = tabId === "overview" ? "#" : `#/${tabId}`;
    if (window.location.hash !== next && !(tabId === "overview" && !window.location.hash)) {
      window.location.hash = tabId === "overview" ? "" : `/${tabId}`;
    }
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
      case "buyer-fraud":
        return <BuyerFraudIntelModule />;
      case "crisis-exercise":
        return <CrisisExerciseModule />;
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
    { id: "overview" as ActiveTab, label: "Overview", icon: Activity },
    { id: "about" as ActiveTab, label: "About", icon: User },
    { id: "siem-suite" as ActiveTab, label: "SIEM Suite", icon: Terminal },
    { id: "aws-ir" as ActiveTab, label: "AWS IR", icon: Cloud },
    { id: "caseframe" as ActiveTab, label: "CaseFrame", icon: Briefcase },
    { id: "crisis-exercise" as ActiveTab, label: "Crisis Ex.", icon: CalendarDays },
    { id: "buyer-fraud" as ActiveTab, label: "Buyer Fraud", icon: FileSearch },
    { id: "mobile-triage" as ActiveTab, label: "Mobile", icon: Smartphone },
    { id: "apex-intel" as ActiveTab, label: "ApexIntel", icon: Network },
    { id: "sentinel-grc" as ActiveTab, label: "GRC", icon: FileCheck },
    { id: "resume" as ActiveTab, label: "Resume", icon: FileText },
    { id: "contact" as ActiveTab, label: "Contact", icon: Mail },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between text-slate-200 bg-soc-bg">
      <header className="border-b border-soc-border bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
          <button
            type="button"
            onClick={() => handleTabChange("overview")}
            className="flex items-center space-x-2 text-left group"
          >
            <div className="p-1.5 bg-soc-card border border-soc-border rounded-lg group-hover:border-soc-emerald transition">
              <Shield className="w-5 h-5 text-soc-emerald" />
            </div>
            <div>
              <span className="font-bold text-white tracking-wide block text-sm sm:text-base font-mono">
                DANNY BERMUDEZ
              </span>
              <span className="text-[10px] text-slate-400 font-mono block -mt-1">
                SEC OPS & INVESTIGATIONS
              </span>
            </div>
          </button>

          <nav className="hidden lg:flex space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => handleTabChange(item.id)}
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
            type="button"
            className="lg:hidden p-2 text-slate-400 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden bg-soc-card border-b border-soc-border px-4 py-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => handleTabChange(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-mono ${
                    activeTab === item.id
                      ? "bg-soc-bg text-soc-cyan"
                      : "text-slate-300 hover:bg-soc-bg/80"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {renderActiveModule()}
      </main>

      <footer className="border-t border-soc-border bg-black/40 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-slate-500 font-mono space-y-1">
          <p>Security operations & investigations portfolio · synthetic lab data unless noted</p>
          <p className="text-slate-600">© {new Date().getFullYear()} Danny Bermudez</p>
        </div>
      </footer>
    </div>
  );
}

function OverviewModule({ setActiveTab }: { setActiveTab: (t: ActiveTab) => void }) {
  const startHere = [
    {
      id: "siem-suite" as ActiveTab,
      title: "SIEM / Detection Labs",
      desc: "Blackridge and related detection practice: synthetic telemetry, correlation, ATT&CK mapping, and investigator-facing views.",
      impactMetric: "Start here · primary differentiator.",
      badge: "Lead project",
      color: "border-soc-emerald/50 hover:border-soc-emerald",
    },
    {
      id: "aws-ir" as ActiveTab,
      title: "AWS CloudTrail & GuardDuty IR Lab",
      desc: "Synthetic GuardDuty finding investigated against sample CloudTrail history; timeline, IOCs, containment notes, ATT&CK mapping.",
      impactMetric: "Educational lab · samples in repo.",
      badge: "Lead project",
      color: "border-soc-cyan/50 hover:border-soc-cyan",
    },
  ];

  const moreProjects = [
    {
      id: "caseframe" as ActiveTab,
      title: "CaseFrame — Converged Investigations",
      desc: "Multi-source case app: badge, POS, camera, notes; timeline; correlation and link views; disposition; JSON/Markdown export. Synthetic demo data.",
      impactMetric: "Live demo · Vite + Tailwind.",
      badge: "Investigations",
      color: "border-soc-emerald/40 hover:border-soc-emerald",
    },
    {
      id: "crisis-exercise" as ActiveTab,
      title: "NA Crisis Exercise Lab",
      desc: "Regional crisis exercising program MVP: property-type schedule, tabletop inject runner, stakeholder notes, AAR & readiness KPIs (synthetic).",
      impactMetric: "FEMA IS-100/120–informed · live demo.",
      badge: "Crisis / protective",
      color: "border-soc-amber/40 hover:border-soc-amber",
    },
    {
      id: "buyer-fraud" as ActiveTab,
      title: "Buyer Fraud Threat Intelligence",
      desc: "Synthetic ATO → possible refund/return abuse case study: scenario, OSINT notes, confidence-tiered profile, intel report, event CSV, pattern-analysis script.",
      impactMetric: "Investigations / buyer risk portfolio proof.",
      badge: "Threat intel",
      color: "border-soc-amber/40 hover:border-soc-amber",
    },
    {
      id: "about" as ActiveTab,
      title: "Operator Profile & Background",
      desc: "Navy sonar technician, loss-prevention investigations, 24×7 Amazon (via SIS) emergency response, and Purdue Global detection work-study (KQL/EQL, CTF/tabletops).",
      impactMetric: "LP casework · 2,000+ incidents/year · 23 CTFs / 10 tabletops.",
      badge: "About",
      color: "border-soc-cyan/40 hover:border-soc-cyan",
    },
    {
      id: "resume" as ActiveTab,
      title: "Resume",
      desc: "Selected highlights plus PDF and Word downloads (Cyber Intel Risk resume) for the full experience timeline.",
      impactMetric: "PDF · Word downloads available.",
      badge: "Resume",
      color: "border-soc-emerald/40 hover:border-soc-emerald",
    },
    {
      id: "mobile-triage" as ActiveTab,
      title: "Mobile Threat Triage",
      desc: "Stdlib Python HAR parser for cleartext HTTP, Basic Auth headers, and high-abuse TLD notes (Proxyman + iSH).",
      impactMetric: "Markdown summary output.",
      badge: "Mobile IR",
      color: "border-soc-cyan/40 hover:border-soc-cyan",
    },
    {
      id: "apex-intel" as ActiveTab,
      title: "ApexIntel CTI (MVP)",
      desc: "Learning CTI dashboard helpers and sample detection compile scripts.",
      impactMetric: "Portfolio MVP.",
      badge: "Threat Intel",
      color: "border-soc-amber/40 hover:border-soc-amber",
    },
    {
      id: "sentinel-grc" as ActiveTab,
      title: "SentinelGRC — Risk Register",
      desc: "Interactive Impact × Likelihood register, severity filters, 5×5 matrix, and example rule snippets (synthetic data).",
      impactMetric: "Live demo · sentinel-grc-roan.vercel.app",
      badge: "GRC practice",
      color: "border-purple-500/40 hover:border-purple-500",
    },
    {
      id: "contact" as ActiveTab,
      title: "Get in Touch",
      desc: "Email for roles or questions about the labs.",
      impactMetric: "Prefer email for first contact.",
      badge: "Contact",
      color: "border-soc-border hover:border-soc-cyan",
    },
  ];

  const Card = ({
    item,
  }: {
    item: {
      id: ActiveTab;
      title: string;
      desc: string;
      impactMetric: string;
      badge: string;
      color: string;
    };
  }) => (
    <button
      type="button"
      onClick={() => setActiveTab(item.id)}
      className={`group text-left bg-soc-card border ${item.color} rounded-xl p-4 sm:p-5 transition-all hover:bg-soc-card/90 hover:shadow-lg flex flex-col h-full`}
    >
      <div className="flex flex-col h-full justify-between gap-3">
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
    </button>
  );

  return (
    <div className="space-y-8 sm:space-y-10 max-w-full overflow-x-hidden">
      <div className="space-y-3">
        <p className="text-xs font-mono text-soc-emerald uppercase tracking-widest">Portfolio</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
          Security Operations & Investigations
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-3xl leading-relaxed">
          Operator background in 24×7 incident coordination and retail investigations, Purdue Global detection
          work-study (KQL/EQL, ATT&CK, CTF content), and lab projects in SIEM correlation, multi-source case workflows,
          and cloud identity IR. Lab work uses synthetic data unless a page says otherwise.
        </p>
      </div>

      <div>
        <h2 className="text-sm font-mono uppercase tracking-wider text-soc-cyan mb-3">Start here</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {startHere.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-sm font-mono uppercase tracking-wider text-slate-500 mb-3">More</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {moreProjects.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
