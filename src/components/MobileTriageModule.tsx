import React, { useState } from "react";
import { Terminal, FileText, CheckCircle2, Smartphone, ExternalLink } from "lucide-react";

interface AlertItem {
  id: string;
  severity: "medium" | "high" | "critical";
  title: string;
  detail: string;
  type: string;
  disposition: "expected" | "benign" | "needs follow-up";
  reason: string;
}

/** Static sample findings from a sanitized lab capture (not a live service). */
const mockAlerts: AlertItem[] = [
  {
    id: "1",
    severity: "medium",
    title: "Unencrypted HTTP Request",
    detail:
      "GET http://s3.us-west-1.wasabisys.com/alpine-archive/v3.14/community/x86/APKINDEX-v3.14-2023-05-19.tar.gz",
    type: "Plaintext Transport",
    disposition: "expected",
    reason: "Alpine package mirror over HTTP — common for package indexes in this environment.",
  },
  {
    id: "2",
    severity: "medium",
    title: "Unencrypted HTTP Request",
    detail: "GET http://apk.ish.app/v3.14-2023-05-19/community/x86/APKINDEX.tar.gz",
    type: "Plaintext Transport",
    disposition: "expected",
    reason: "iSH Alpine update server — expected for package metadata.",
  },
  {
    id: "3",
    severity: "medium",
    title: "Unencrypted HTTP Request",
    detail: "GET http://majesticyoungoldjoke.neverssl.com/online",
    type: "Captive Portal / Insecure Domain",
    disposition: "benign",
    reason: "neverssl.com is a known test domain for checking connectivity without HTTPS.",
  },
  {
    id: "4",
    severity: "medium",
    title: "Unencrypted HTTP Request",
    detail: "GET http://ocsp.r2m04.amazontrust.com/[REDACTED_OCSP_QUERY]",
    type: "Certificate Status Check (Sanitized)",
    disposition: "expected",
    reason: "OCSP checks are HTTP by design; query parameters sanitized in the sample.",
  },
  {
    id: "5",
    severity: "medium",
    title: "Unencrypted HTTP Request",
    detail: "GET http://proxy.man/ssl",
    type: "Local Proxy Traffic",
    disposition: "expected",
    reason: "Proxyman local proxy endpoint — artifact of the capture setup, not external C2.",
  },
];

export default function MobileTriageModule() {
  const [alerts] = useState<AlertItem[]>(mockAlerts);

  return (
    <div className="space-y-6">
      <div className="bg-soc-card border border-soc-border p-6 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2 text-soc-cyan font-mono text-xs mb-1">
            <Smartphone className="w-4 h-4" />
            <span>Lab · sample capture</span>
          </div>
          <h2 className="text-xl font-bold text-white">Mobile Threat Triage</h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Python stdlib parser for Proxyman HAR exports. Flags cleartext HTTP, Basic Auth headers, and high-abuse
            TLD patterns, then writes a Markdown summary. Proxyman handles TLS decryption; this script does not. Intended
            for lab or authorized field review (e.g. Proxyman + iSH).
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <a
            href="https://github.com/bermudd95/mobile-threat-triage"
            target="_blank"
            rel="noreferrer"
            className="flex items-center space-x-2 bg-soc-bg border border-soc-border hover:border-soc-cyan px-3 py-2 rounded-lg font-mono text-xs text-slate-300 hover:text-white transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-soc-cyan" />
            <span>GitHub Repository</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-soc-card border border-soc-border p-4 rounded-xl">
          <div className="text-2xl font-bold font-mono text-soc-cyan">483</div>
          <div className="text-xs font-mono text-slate-400 uppercase mt-1">Sample flows</div>
        </div>
        <div className="bg-soc-card border border-soc-border p-4 rounded-xl">
          <div className="text-2xl font-bold font-mono text-soc-cyan">299</div>
          <div className="text-xs font-mono text-slate-400 uppercase mt-1">Sample domains</div>
        </div>
        <div className="bg-soc-card border border-soc-border p-4 rounded-xl">
          <div className="text-2xl font-bold font-mono text-soc-emerald">0</div>
          <div className="text-xs font-mono text-slate-400 uppercase mt-1">Cleartext auth</div>
        </div>
        <div className="bg-soc-card border border-soc-border p-4 rounded-xl">
          <div className="text-2xl font-bold font-mono text-soc-emerald">0</div>
          <div className="text-xs font-mono text-slate-400 uppercase mt-1">Suspicious TLD</div>
        </div>
      </div>

      <div className="bg-soc-card border border-soc-border rounded-xl p-6">
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-soc-border flex-wrap gap-2">
          <div className="flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-soc-cyan" />
            <h3 className="text-base font-bold text-white font-mono">Sample capture findings</h3>
          </div>
          <span className="text-xs font-mono text-slate-400 bg-soc-bg border border-soc-border px-2 py-1 rounded">
            Sample capture · not live
          </span>
        </div>

        <p className="text-xs text-slate-500 mb-4 leading-relaxed">
          0 cleartext auth and 0 suspicious TLD flags: this sample is a clean capture. HTTP findings below are dispositioned as expected or benign for this lab context.
        </p>

        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className="bg-black/60 border border-soc-border rounded-lg p-4 font-mono text-xs space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded font-bold uppercase bg-soc-amber/20 text-soc-amber border border-soc-amber/30 text-[10px]">
                    {alert.severity}
                  </span>
                  <span className="text-white font-bold">{alert.title}</span>
                </div>
                <span
                  className={`px-2 py-0.5 rounded border text-[10px] uppercase font-bold ${
                    alert.disposition === "expected"
                      ? "bg-soc-emerald/15 text-soc-emerald border-soc-emerald/30"
                      : alert.disposition === "benign"
                      ? "bg-slate-800 text-slate-300 border-slate-600"
                      : "bg-soc-rose/15 text-soc-rose border-soc-rose/30"
                  }`}
                >
                  {alert.disposition}
                </span>
              </div>
              <div className="p-2.5 bg-soc-bg/80 border border-soc-border rounded text-slate-300 break-all select-all">
                {alert.detail}
              </div>
              <p className="text-slate-500 leading-relaxed">{alert.reason}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-soc-border flex flex-col sm:flex-row justify-between items-center gap-3 font-mono text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-soc-emerald" />
            <span>Sanitization: Base64 OCSP parameters stripped in sample</span>
          </div>
          <a
            href="https://raw.githubusercontent.com/bermudd95/mobile-threat-triage/main/samples/Mobile_Threat_Triage_Report.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-1.5 text-soc-cyan hover:underline"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Sample report (PDF)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
