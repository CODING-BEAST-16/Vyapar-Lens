# Vyapar Lens (GramNiti AI) — Vadodara Pilot

**Hyper-Local Business Advisory & Financial Structuring**

Vyapar Lens is a zero-build, multilingual web application designed to help beneficiaries and field officers evaluate hyper-local business feasibility and structure concessional loans across three Vadodara pilot pockets (**Manjalpur**, **Tarsali**, and **Makarpura GIDC**)[cite: 1, 2].

---

## Features

- **Multilingual Interface (EN / GU / HI):** Instant switching between English, Gujarati (`ગુજ`), and Hindi (`हिं`) using `Inter`, `Noto Sans Gujarati`, and `Noto Sans Devanagari` fonts[cite: 1, 2].
- **Guided Intake Panel:**
  - Switch between three Vadodara pockets with localized ward/pincode personas[cite: 1, 2].
  - Interactive 10% margin capital input & slider (`₹5,000` – `₹6,00,000`) with quick presets (`₹12k Micro`, `₹14k Edge`, `₹1L PDF Ex.`, `₹5.2L Cap Hit`)[cite: 1].
  - Dynamic business category selector and optional local field-signal checkboxes that adjust the live feasibility score[cite: 1, 2].
- **Deterministic Financial Rule Engine:**
  - **Logic A — Micro Finance Scheme:** Project Cost `≤ ₹1.40 Lakh` | 90% loan capped at `₹1.25 Lakh` | `6.5% p.a.` | `3 Years` (12 quarters) | `3 Months` moratorium[cite: 1, 2].
  - **Logic B — Term Loan Scheme:** Project Cost `> ₹1.40 Lakh` to `₹50.00 Lakh` | 90% loan capped at `₹45.00 Lakh` | `8.0% p.a.` | `7 Years` (28 quarters) | `6 Months` moratorium[cite: 1, 2].
  - Automatic tier-boundary (`₹1.40L`) and policy-cap alerts[cite: 2].
- **4-Tab Workspace:**
  1. **Feasibility:** Market reach, opportunity analysis, dynamic SWOT, threat/bottleneck radar, competitor density chart (Chart.js), and APMC-referenced pricing strategy[cite: 1].
  2. **Scheme & EMI:** Active scheme logic comparison, stacked principal vs. interest quarterly chart, working capital OpEx breakdown, and full amortization/moratorium schedule[cite: 1].
  3. **Pocket Comparison:** Side-by-side comparison of all three pockets for the same margin capital[cite: 1].
  4. **Officer Dossier:** SCA pre-submission document checklist, deterministic rule audit log, and data-source transparency notes[cite: 1].
- **Policy Reference Modal:** Clearly separates hackathon preset rules from real-world Gujarat portal references (`MyScheme.gov.in`, `GSCDC`, `e-Samaj Kalyan`)[cite: 1].
- **Print / Export Dossier:** Print-optimized stylesheet (`window.print()`) that generates a clean Beneficiary Advisory & Loan Dossier[cite: 1, 3].

---

## Project Structure

```text
.
├── index.html   # Main application shell, modals, and print layout
├── styles.css   # Design tokens, responsive grid, and print styles
├── script.js    # i18n dictionary, Vadodara pocket data, rule engine, and charts
├── README.md    # Project documentation
└── .gitignore   # Git ignore rules