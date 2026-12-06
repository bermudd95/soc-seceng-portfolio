import React, { useState } from "react";
import { Mail, Send, CheckCircle2, AlertCircle, ShieldAlert, Terminal } from "lucide-react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

export default function ContactModule() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const withTimeout = <T,>(promise: Promise<T>, timeoutMs: number, errorMessage: string): Promise<T> => {
    return Promise.race([
      promise,
      new Promise<T>((_, reject) =>
        setTimeout(() => reject(new Error(errorMessage)), timeoutMs)
      ),
    ]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const now = new Date();
      const userTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const formattedTimestamp = new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        timeZoneName: "short",
      }).format(now);
      const localTimestampWithZone = `${formattedTimestamp} (${userTimeZone})`;

      const firestorePromise = addDoc(collection(db, "contact_telemetry"), {
        name: formData.name.trim(),
        email: formData.email.trim(),
        organization: formData.organization.trim() || "N/A",
        subject: formData.subject.trim(),
        message: formData.message.trim(),
        timestamp: serverTimestamp(),
        clientTimestamp: localTimestampWithZone,
        userAgent: navigator.userAgent,
      });

      const docRef = await withTimeout(
        firestorePromise,
        10000,
        "Firestore write timed out. Check database configuration and security rules."
      );

      console.log("[Contact] Saved submission", docRef.id);
      setStatus("success");
      setFormData({
        name: "",
        email: "",
        organization: "",
        subject: "",
        message: "",
      });
    } catch (err: any) {
      console.error("[Contact] Submit failed:", err);
      setStatus("error");
      setErrorMessage(
        err?.message ||
          "Could not save the message. Use the email link below, or try again later."
      );
    }
  };

  const mailtoHref =
    "mailto:bermudd95@icloud.com?subject=" +
    encodeURIComponent("Portfolio contact");

  return (
    <div className="space-y-6">
      <div className="bg-soc-card border border-soc-border p-6 rounded-xl">
        <h1 className="text-2xl font-bold text-white mb-2 flex items-center space-x-2">
          <Mail className="w-6 h-6 text-soc-cyan" />
          <span>Contact</span>
        </h1>
        <p className="text-slate-400 max-w-3xl text-sm leading-relaxed">
          Send a message about roles, labs, or collaboration. Submissions are stored in Firestore for review.
          Prefer email?{" "}
          <a href={mailtoHref} className="text-soc-cyan hover:underline">
            bermudd95@icloud.com
          </a>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-soc-card border border-soc-border rounded-xl p-6">
          {status === "success" && (
            <div className="mb-6 p-4 bg-soc-emerald/10 border border-soc-emerald/40 rounded-lg flex items-start space-x-3 text-soc-emerald">
              <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold text-sm">MESSAGE SAVED</p>
                <p className="text-xs text-slate-300 mt-1">
                  Your submission was written to the contact log. I review these regularly. For time-sensitive
                  outreach, email bermudd95@icloud.com directly.
                </p>
              </div>
            </div>
          )}

          {status === "error" && (
            <div className="mb-6 p-4 bg-soc-rose/10 border border-soc-rose/40 rounded-lg flex items-start space-x-3 text-soc-rose">
              <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold text-sm">SUBMISSION FAILED</p>
                <p className="text-xs text-slate-300 mt-1">{errorMessage}</p>
                <p className="text-xs text-slate-400 mt-2">
                  Fallback:{" "}
                  <a href={mailtoHref} className="text-soc-cyan hover:underline">
                    email bermudd95@icloud.com
                  </a>
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  NAME <span className="text-soc-rose">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  maxLength={120}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                  className="w-full bg-soc-bg border border-soc-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-soc-cyan transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  EMAIL <span className="text-soc-rose">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  maxLength={200}
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="jane.doe@company.com"
                  className="w-full bg-soc-bg border border-soc-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-soc-cyan transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">ORGANIZATION</label>
                <input
                  type="text"
                  name="organization"
                  maxLength={120}
                  value={formData.organization}
                  onChange={handleChange}
                  placeholder="Optional"
                  className="w-full bg-soc-bg border border-soc-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-soc-cyan transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-400 mb-1">
                  SUBJECT <span className="text-soc-rose">*</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  maxLength={200}
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Role / collaboration inquiry"
                  className="w-full bg-soc-bg border border-soc-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-soc-cyan transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">
                MESSAGE <span className="text-soc-rose">*</span>
              </label>
              <textarea
                name="message"
                required
                rows={5}
                maxLength={5000}
                value={formData.message}
                onChange={handleChange}
                placeholder="Brief context and how to reach you..."
                className="w-full bg-soc-bg border border-soc-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-soc-cyan transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full bg-soc-cyan/10 border border-soc-cyan/40 hover:bg-soc-cyan/20 text-soc-cyan font-mono font-bold py-2.5 rounded-lg flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>{status === "submitting" ? "SENDING..." : "SEND MESSAGE"}</span>
            </button>
          </form>
        </div>

        <div className="space-y-4">
          <div className="bg-soc-card border border-soc-border rounded-xl p-5 space-y-3 font-mono text-xs">
            <div className="text-slate-400 font-bold uppercase tracking-wider flex items-center space-x-2 border-b border-soc-border pb-2">
              <Terminal className="w-4 h-4 text-soc-cyan" />
              <span>How it works</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">STORAGE:</span>
              <span className="text-soc-emerald text-right">Firestore contact_telemetry</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">EMAIL RELAY:</span>
              <span className="text-slate-300">Not used</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">DIRECT:</span>
              <span className="text-slate-300">mailto fallback</span>
            </div>
          </div>

          <div className="bg-soc-card border border-soc-border rounded-xl p-5 space-y-3 font-mono text-xs">
            <div className="text-slate-400 font-bold uppercase tracking-wider flex items-center space-x-2 border-b border-soc-border pb-2">
              <ShieldAlert className="w-4 h-4 text-soc-amber" />
              <span>Privacy</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Messages are create-only in Firestore (no public read/update/delete). Do not send passwords or sensitive
              case details through this form.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
