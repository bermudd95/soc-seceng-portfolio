# Security Operations & Investigations Portfolio

Personal portfolio site for investigations experience and security lab projects. Built with React, Vite, TypeScript, and Tailwind CSS. Hosted on **Vercel**.

**Live site:** [soc-seceng-portfolio.vercel.app](https://soc-seceng-portfolio.vercel.app)

Deep links: `#/siem-suite` · `#/aws-ir` · `#/caseframe` · `#/resume` · `#/apex-intel` · `#/mobile-triage`

---

## Positioning

**Lead:** Security operations and investigations.  
**Proof:** Portfolio labs (SIEM collections, AWS IR lab, CaseFrame, mobile triage). Labs use synthetic data and are labeled as such.

## Modules

| Module | What it is | Links |
|--------|------------|--------|
| **SIEM Suite** | Blackridge live lab + Splunk/Elastic lab repos | [Blackridge](https://github.com/bermudd95/blackridge-siem-lab) · [Demo](https://blackridge-siem-lab.vercel.app) |
| **AWS IR Lab** | Synthetic GuardDuty + CloudTrail sample lab write-up | [Repo](https://github.com/bermudd95/aws-cloudtrail-guardduty-incident-response) |
| **CaseFrame** | Standalone multi-source investigation workflow (related to Blackridge LP module) | [Repo](https://github.com/bermudd95/converged-case-manager) · [Demo](https://converged-case-manager.vercel.app) |
| **Mobile Threat Triage** | HAR → Markdown triage script (stdlib Python) | [Repo](https://github.com/bermudd95/mobile-threat-triage) |
| **ApexIntel** | CTI dashboard learning MVP (sample KEV/EPSS-style rows) | [Repo](https://github.com/bermudd95/apex-intel) |
| **SentinelGRC** | Risk-register learning MVP | [Repo](https://github.com/bermudd95/sentinel-grc) |

## Local development

```bash
npm install
npm run dev
npm run test:run
npm run build
```

CI runs lint, tests, and build from `.github/workflows/ci.yml` on `main`.

## Notes

- Contact is `mailto:` only.
- Resume tab is public HTML (email / LinkedIn / GitHub). Add a privacy-safe PDF under `public/` if you want a download button.
- Do not commit `.agents/` skill dumps.

## License

MIT. See [LICENSE](LICENSE).
