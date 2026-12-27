# Security Operations & Investigations Portfolio

Interactive portfolio for investigations, SOC labs, and security engineering work. Built with React, Vite, TypeScript, and Tailwind CSS.

**Live site:** [soc-seceng-portfolio.vercel.app](https://soc-seceng-portfolio.vercel.app)

---

## Overview

This site showcases hands-on investigation and security work: multi-source case management, SIEM/detection labs, cloud incident response, mobile traffic triage, CTI helpers, and GRC practice tooling. Each module links to the corresponding public repository and, where available, a live demo.

### Portfolio Modules

| Module | What it demonstrates | Repository |
|--------|----------------------|------------|
| **CaseFrame** | Converged investigations: badge/POS/camera intake, timeline, correlation, link analysis, disposition, export | [converged-case-manager](https://github.com/bermudd95/converged-case-manager) · [Live demo](https://converged-case-manager.vercel.app) |
| **SIEM Suite** | Blackridge interactive SIEM lab, Splunk SOC operations detections, Elastic attack correlation | [blackridge-siem-lab](https://github.com/bermudd95/blackridge-siem-lab) · [splunk-soc-operations-lab](https://github.com/bermudd95/splunk-soc-operations-lab) · [elastic-siem-attack-lab](https://github.com/bermudd95/elastic-siem-attack-lab) |
| **AWS IR Lab** | GuardDuty + CloudTrail correlation, containment, formal incident report with MITRE ATT&CK | [aws-cloudtrail-guardduty-incident-response](https://github.com/bermudd95/aws-cloudtrail-guardduty-incident-response) |
| **Mobile Threat Triage** | On-device iOS HAR parsing (iSH/Alpine), cleartext/auth/TLD findings, Markdown report generation | [mobile-threat-triage](https://github.com/bermudd95/mobile-threat-triage) |
| **ApexIntel CTI** | CISA KEV + FIRST EPSS helpers, sample KQL/Sigma compile, passive OSINT classification (Vite/React) | [apex-intel](https://github.com/bermudd95/apex-intel) |
| **SentinelGRC** | GRC / risk-register learning MVP | [sentinel-grc](https://github.com/bermudd95/sentinel-grc) |

### Related public labs

- **Blackridge SIEM Lab** — [blackridge-siem-lab.vercel.app](https://blackridge-siem-lab.vercel.app) · [Repo](https://github.com/bermudd95/blackridge-siem-lab)
- **SOC Attack Detection Labs** — [Repo](https://github.com/bermudd95/soc-attack-detection-labs)
- **Active Directory Homelab** — scripts staged; detection roadmap only — [Repo](https://github.com/bermudd95/active-directory-homelab)
- **Syren** — MVP security dispatch app — [Repo](https://github.com/bermudd95/Syren)

---

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Lucide React
- **Contact / telemetry:** Firebase Firestore + EmailJS (with timeout/fallback handling)
- **Testing:** Vitest, React Testing Library
- **CI/CD & Hosting:** GitHub Actions, Vercel

---

## Local Development

```bash
git clone https://github.com/bermudd95/soc-seceng-portfolio.git
cd soc-seceng-portfolio
npm install
npm run dev
```

```bash
npm test
npm run build
```

---

## License

MIT. See [LICENSE](LICENSE).
