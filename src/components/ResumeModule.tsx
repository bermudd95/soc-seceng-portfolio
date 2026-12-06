import React, { useState } from "react";
import { FileText, Download, ExternalLink, AlertCircle } from "lucide-react";

export default function ResumeModule() {
  const resumeUrl = "/Danny_Bermudez_Resume.pdf";
  const [loadError, setLoadError] = useState(false);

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
            <span>Open in tab</span>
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

      <div className="bg-soc-card border border-soc-border rounded-xl overflow-hidden shadow-2xl">
        {loadError ? (
          <div className="p-8 flex flex-col items-center justify-center gap-3 text-center">
            <AlertCircle className="w-8 h-8 text-soc-amber" />
            <p className="text-sm text-slate-300">
              Inline preview is unavailable in this browser. Use Open in tab or Download.
            </p>
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-soc-cyan text-sm font-mono hover:underline"
            >
              {resumeUrl}
            </a>
          </div>
        ) : (
          <iframe
            title="Danny Bermudez resume PDF"
            src={`${resumeUrl}#view=FitH`}
            className="w-full bg-white"
            style={{ height: "min(85vh, 1100px)", minHeight: "640px" }}
            onError={() => setLoadError(true)}
          />
        )}
      </div>

      <p className="text-xs text-slate-500 font-mono text-center">
        Source file: Incident Management resume (PDF). Content updates when this file is replaced in{" "}
        <span className="text-slate-400">public/Danny_Bermudez_Resume.pdf</span>.
      </p>
    </div>
  );
}
