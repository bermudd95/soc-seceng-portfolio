# Security Operations & Engineering Portfolio

Interactive portfolio for Detection Engineering and SOC Operations work. Built with React, Vite, TypeScript, and Tailwind CSS. Live modules map to public GitHub labs and a deployed Blackridge SIEM training environment.

**Live site:** [soc-seceng-portfolio.vercel.app](https://soc-seceng-portfolio.vercel.app)

---

## Overview

This site showcases hands-on security engineering work: SIEM/detection labs, cloud incident response, mobile traffic triage, CTI aggregation, and GRC tooling. Each module links to the corresponding public repository and, where available, a live demo.

### Portfolio Modules

| Module | What it demonstrates | Repository |
|--------|----------------------|------------|
| **SIEM Suite** | Blackridge interactive SIEM lab, Splunk SOC operations detections, Elastic attack correlation | [blackridge-siem-lab](https://github.com/bermudd95/blackridge-siem-lab) · [splunk-soc-operations-lab](https://github.com/bermudd95/splunk-soc-operations-lab) · [elastic-siem-attack-lab](https://github.com/bermudd95/elastic-siem-attack-lab) |
| **AWS IR Lab** | GuardDuty + CloudTrail correlation, containment, formal incident report with MITRE ATT&CK | [aws-cloudtrail-guardduty-incident-response](https://github.com/bermudd95/aws-cloudtrail-guardduty-incident-response) |
| **Mobile Threat Triage** | On-device iOS HAR parsing (iSH/Alpine), cleartext/auth/TLD findings, Markdown report generation | [mobile-threat-triage](https://github.com/bermudd95/mobile-threat-triage) |
| **ApexIntel CTI** | CISA KEV + FIRST EPSS aggregation, risk thresholds, KQL/Sigma rule generation (Vite/React) | [apex-intel](https://github.com/bermudd95/apex-intel) |
| **SentinelGRC** | GRC / security assurance platform concepts | [sentinel-grc](https://github.com/bermudd95/sentinel-grc) |

### Featured Labs (outside the module cards)

- **Blackridge SIEM Lab** — Live SOC training app with synthetic Windows/Sysmon, Cowrie honeypot, and Palo Alto events; incident correlation, MITRE mapping, AI triage/SOAR extension, and converged loss-prevention scenarios with formal Word reports.  
  Live: [blackridge-siem-lab.vercel.app](https://blackridge-siem-lab.vercel.app) · [Repo](https://github.com/bermudd95/blackridge-siem-lab)

- **Syren** — Security dispatch / multi-role (admin, guard, client) web app with Firebase Auth custom claims and protected routes.  
  [Repo](https://github.com/bermudd95/Syren)

- **Active Directory Homelab** — Domain setup and PowerShell-automated onboarding as a foundation for AD attack detection work.  
  [Repo](https://github.com/bermudd95/active-directory-homelab)

- **SOC Attack Detection Labs** — Detection-as-code style labs and supporting materials.  
  [Repo](https://github.com/bermudd95/soc-attack-detection-labs)

---

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Lucide React
- **Contact / telemetry:** Firebase Firestore + EmailJS (with timeout/fallback handling)
- **Testing:** Vitest, React Testing Library
- **CI/CD & Hosting:** GitHub Actions, Vercel

---

## Environment Configuration

Copy `.env.example` to `.env` and fill in values:

```env
# EmailJS
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=

# Firebase
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

---

## Local Development

```bash
git clone https://github.com/bermudd95/soc-seceng-portfolio.git
cd soc-seceng-portfolio
npm install
npm run dev
```

```bash
npm test          # watch mode
npm run test:run  # CI
npm run build
```

---

## License

MIT. See [LICENSE](LICENSE).
