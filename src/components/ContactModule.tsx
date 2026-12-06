import React from "react";
import { Mail, ExternalLink } from "lucide-react";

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

        <p className="text-xs text-slate-500 font-mono mt-4 flex flex-wrap items-center gap-1.5">
          Prefer LinkedIn?{" "}
          <a
            href="https://linkedin.com/in/danny-bermudez-81b704190"
            target="_blank"
            rel="noopener noreferrer"
            className="text-soc-cyan hover:underline inline-flex items-center gap-1"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
            danny-bermudez-81b704190
          </a>
        </p>
      </div>
    </div>
  );
}
