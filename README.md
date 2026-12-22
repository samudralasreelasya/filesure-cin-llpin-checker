# 
```text
  ______ _ _      _____
 |  ____(_) |    / ____|
 | |__   _| | ___| (___  _   _ _ __ ___
 |  __| | | |/ _ \\___ \\| | | | '__/ _ \\
 | |    | | |  __/____) | |_| | | |  __/
 |_|    |_|_|\\___|_____/ \\__,_|_|  \\___|

       CIN & LLPIN FORMAT CHECKER
```

<p align="center">
  **A lightweight, browser-based validator for Indian CIN and LLPIN formats.**
</p>

<p align="center">
  <a href="https://filesure-cin-llpin-checker-three.vercel.app/">🚀 Live Demo</a> •
  <a href="https://github.com/samudralasreelasya/filesure-cin-llpin-checker">GitHub Repository</a>
</p>

---

## About

FileSure CIN & LLPIN Checker is a client-side web application designed to validate the **format and structure** of Indian Corporate Identification Numbers (CINs) and Limited Liability Partnership Identification Numbers (LLPINs).

It provides immediate validation results, identifies common input mistakes, and supports CSV export for convenient reporting.

**Important:** Format validation does not verify an entity's existence, active status, or legal compliance with the Ministry of Corporate Affairs (MCA).

## Features

- **CIN validation:** Checks the expected 21-character structure.
- **LLPIN validation:** Checks the implemented LLPIN format.
- **Detailed results:** Displays validation status and available decoded fields.
- **Input error detection:** Identifies common mistakes, including PAN and GSTIN inputs.
- **Duplicate detection:** Flags repeated identification numbers.
- **CSV export:** Downloads validation results.
- **Example input:** Quickly try the application with sample data.
- **Responsive interface:** Works across desktop and mobile screens.
- **Privacy-focused:** Processes input directly in the browser without sending it to a backend.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Validation and application logic |
| Node.js | Running automated tests |

No database, backend API, account system, or analytics service is required.

## Project Structure

```text
filesure-cin-llpin-checker/
│
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── parser.js
│   ├── reference-data.js
│   ├── csv.js
│   └── app.js
├── tests/
│   └── parser.test.js
├── package.json
├── _headers
├── favicon.svg
├── vercel.json
└── README.md

```

## Run Locally

**1. Clone the repository**

```bash
git clone https://github.com/samudralasreelasya/filesure-cin-llpin-checker.git
```

**2. Open the project directory**

```bash
cd filesure-cin-llpin-checker
```

**3. Start a local server**

```bash
python -m http.server 8000
```

**4. Open in your browser**

```text
http://localhost:8000
```

Alternatively, use:

```bash
py -m http.server 8000
```

## Run Tests

Install Node.js if it is not already installed.

Run:

```bash
npm test
```

The test suite covers validation rules, malformed inputs, duplicate detection, input limits, and CSV safety.
## Reference Sources

The following sources support codes or code variants included in the
reference tables. Inclusion means the checker recognizes the pattern;
it does not establish that a code is currently accepted by MCA.

- **TG — Telangana:** [MCA Monthly Newsletter, June 2014](https://www.mca.gov.in/Ministry/pdf/Monthly_Newsletter_June_2014.pdf). Documents the AP-to-TG change.
- **CT — Chhattisgarh:** [MCA-published registration list](https://www.mca.gov.in/Ministry/pdf/llpreg_2009.pdf). Historical published CIN evidence.
- **UT — Uttarakhand:** Observed in the published CIN example `U62099UT2024PTC018300`. Secondary source; not an official MCA code-list confirmation.
- **UR — Uttarakhand:** [Sunflag Power Limited financial statements](https://sunflagsteel.com/wp-content/uploads/2022/08/Audited-Financials-Sunflag-Power-March-2021.pdf). Published CIN evidence; not confirmation of current code status.
- **FLC — Financial Lease Company as Public Limited:** [FIU-IND FINGate 2.0 Reports User Manual](https://fiuindia.gov.in/pdfs/quicklinks/User_Manual_Reports_FINGate_Portal.pdf), page 70.

For official company information, use [MCA Master Data Services](https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html).

## Validation Notes

- CIN validation uses a 21-character structural pattern.
- CIN state and company-type information are checked against curated reference tables.
- Some recognized state-code variants have historical or secondary-source evidence and may not represent current MCA codes.
- LLPIN validation uses the implemented `AAA-9999` pattern.
- LLPIN fields such as state, incorporation year, listing status, and company type are not encoded in the implemented pattern.
- A format match does not confirm that an identifier exists or is legally valid.

This application is a format-checking utility, not an official MCA verification service.

## Privacy & Security

- Input is processed locally in the browser.
- No user accounts or database are used.
- No analytics or tracking are included.
- CSV exports include protection against common spreadsheet formula injection.
- Vercel security headers are configured in `vercel.json`. The `_headers` file is retained for compatible static hosts.

## Deployment

The project is deployed as a static site on **Vercel**.

1. Import the GitHub repository into Vercel.
2. Select the `main` branch.
3. Use the static-site defaults; no build command is required.
4. Set the output directory to the repository root if Vercel asks for one.
5. Deploy the application.

Subsequent pushes to `main` trigger a new deployment.

**Live Application:** https://filesure-cin-llpin-checker-three.vercel.app/

## Deployment

The project is deployed as a static site on **Vercel**.

1. Import the GitHub repository into Vercel.
2. Select the `main` branch.
3. Use the static-site defaults; no build command is required.
4. Set the output directory to the repository root if Vercel asks for one.
5. Deploy the application.

Subsequent pushes to `main` trigger a new deployment.

**Live Application:** [Open FileSure](https://filesure-cin-llpin-checker-three.vercel.app/)
## Author

**Samudrala Sreelasya**

B.Tech – Computer Science and Engineering

GitHub: [@samudralasreelasya](https://github.com/samudralasreelasya)

---

<p align="center">
  Built with HTML, CSS and JavaScript.
</p>
