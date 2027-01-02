# Security Operations & Investigations Portfolio

Personal portfolio site for investigations experience and security lab projects. Built with React, Vite, TypeScript, and Tailwind CSS. Hosted on **Vercel**.

**Live site:** [soc-seceng-portfolio.vercel.app](https://soc-seceng-portfolio.vercel.app)

[![CI](https://github.com/bermudd95/soc-seceng-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/bermudd95/soc-seceng-portfolio/actions/workflows/ci.yml)

Deep links: `#/siem-suite` · `#/aws-ir` · `#/caseframe` · `#/crisis-exercise` · `#/buyer-fraud` · `#/resume` · `#/sentinel-grc` · `#/apex-intel` · `#/mobile-triage`

---

## Positioning

**Lead:** Security operations and investigations.  
**Proof:** Portfolio labs (SIEM collections, AWS IR, CaseFrame, crisis exercise program, buyer-fraud intel, SentinelGRC, mobile triage). Labs use synthetic data and are labeled as such.

## Modules

| Module | What it is | Links |
|--------|------------|--------|
| **SIEM Suite** | Blackridge live lab + Splunk/Elastic lab repos | [Blackridge](https://github.com/bermudd95/blackridge-siem-lab) · [Demo](https://blackridge-siem-lab.vercel.app) |
| **AWS IR Lab** | Synthetic GuardDuty + CloudTrail sample lab write-up | [Repo](https://github.com/bermudd95/aws-cloudtrail-guardduty-incident-response) |
| **CaseFrame** | Standalone multi-source investigation workflow | [Repo](https://github.com/bermudd95/converged-case-manager) · [Demo](https://converged-case-manager.vercel.app) |
| **NA Crisis Exercise Lab** | Regional crisis exercising program MVP (schedule, injects, AAR/KPIs) | Portfolio `#/crisis-exercise` · [Repo](https://github.com/bermudd95/na-crisis-exercise-lab) · [Demo](https://na-crisis-exercise-lab.vercel.app) |
| **Buyer Fraud TI** | Synthetic ATO + refund/return abuse investigation pack | Portfolio `#/buyer-fraud` · [Case study](https://github.com/bermudd95/buyer-fraud-threat-intel-case-study) |
| **SentinelGRC** | Risk-register learning MVP (Impact × Likelihood) | [Repo](https://github.com/bermudd95/sentinel-grc) · [Live](https://sentinel-grc-roan.vercel.app) |
| **Mobile Threat Triage** | HAR → Markdown triage script (stdlib Python) | [Repo](https://github.com/bermudd95/mobile-threat-triage) |
| **ApexIntel** | CTI dashboard learning MVP | [Repo](https://github.com/bermudd95/apex-intel) |

## Local development

```bash
npm install
npm run dev
npm run test:run
npm run build
```

CI runs lint, tests, and build from `.github/workflows/ci.yml` on `main`.

## Resume downloads

The Resume tab serves privacy-safe files from `public/`:

- `Danny_Bermudez_Cyber_Intel_Risk_Resume.pdf`
- `Danny_Bermudez_Cyber_Intel_Risk_Resume.docx`

Email / LinkedIn / GitHub only (no phone on the public site).

## Notes

- Contact is `mailto:` only.
- Lab and GRC content uses synthetic data unless a page says otherwise.
- Do not commit `.agents/` skill dumps.

## License

MIT. See [LICENSE](LICENSE).
