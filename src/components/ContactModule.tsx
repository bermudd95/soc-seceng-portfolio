import React from "react";
import { Mail, ExternalLink, Linkedin } from "lucide-react";

const EMAIL = "bermudd95@icloud.com";
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Portfolio inquiry")}`;

export default function ContactModule() {
  return (
    <div className="space-y-6">
      <div className="bg-soc-card border border-soc-border p-6 sm:p-8 rounded-xl shadow-xl max-w-2xl">
        <div className="flex items-center space-x-2 text-soc-emerald font-mono text-xs uppercase tracking-wider mb-3">
          <span className="w-2 h-2 rounded-full bg-soc-emerald animate-pulse"></span>
          <span>Direct contact</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3 flex items-center gap-2">
          <Mail className="w-7 h-7 text-soc-cyan flex-shrink-0" />
          <span>Get in touch</span>
        </h1>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
          For roles, collaboration, or questions about the labs, email me directly. The link opens your
          default mail app—no form, no third-party relay.
        </p>

        <a
          href={MAILTO}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-soc-cyan/15 border border-soc-cyan/50 text-soc-cyan font-mono font-bold text-sm hover:bg-soc-cyan/25 transition"
        >
          <Mail className="w-4 h-4" />
          <span>{EMAIL}</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-70" />
        </a>

        <p className="text-xs text-slate-500 font-mono mt-4">
          Prefer LinkedIn?{" "}
          <a
            href="https://linkedin.com/in/danny-bermudez-81b704190"
            target="_blank"
            rel="noopener noreferrer"
            className="text-soc-cyan hover:underline inline-flex items-center gap-1"
          >
            <Linkedin className="w-3.5 h-3.5" />
            danny-bermudez-81b704190
          </a>
        </p>
      </div>
    </div>
  );
}
