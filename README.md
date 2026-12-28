# Security Operations & Investigations Portfolio

Personal portfolio site for investigations experience and security lab projects. Built with React, Vite, TypeScript, and Tailwind CSS. Hosted on **Vercel**.

**Live site:** [soc-seceng-portfolio.vercel.app](https://soc-seceng-portfolio.vercel.app)

---

## Positioning

**Lead:** Security operations and investigations.  
**Proof:** Portfolio labs (CaseFrame, SIEM collections, AWS IR lab, mobile triage). Labs use synthetic data and are labeled as such.

## Modules

| Module | What it is | Links |
|--------|------------|--------|
| **CaseFrame** | Multi-source investigation practice app | [Repo](https://github.com/bermudd95/converged-case-manager) · [Demo](https://converged-case-manager.vercel.app) |
| **SIEM Suite** | Blackridge live lab + Splunk/Elastic lab repos | [Blackridge](https://github.com/bermudd95/blackridge-siem-lab) · [Demo](https://blackridge-siem-lab.vercel.app) |
| **AWS IR Lab** | GuardDuty/CloudTrail-style lab write-up | [Repo](https://github.com/bermudd95/aws-cloudtrail-guardduty-incident-response) |
| **Mobile Threat Triage** | HAR → Markdown triage script | [Repo](https://github.com/bermudd95/mobile-threat-triage) |
| **ApexIntel** | CTI dashboard learning MVP | [Repo](https://github.com/bermudd95/apex-intel) |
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

- Contact is `mailto:` only (no Firebase/EmailJS on this site).
- Public resume tab omits phone number; replace `public/Danny_Bermudez_Resume.pdf` with a privacy-safe PDF when ready.
- Do not commit `.agents/` skill dumps.

## License

MIT. See [LICENSE](LICENSE).
