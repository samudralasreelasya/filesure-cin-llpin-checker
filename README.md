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
  <a href="YOUR_DEPLOYMENT_URL">🚀 Live Demo</a> •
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

## Validation Notes

- CIN validation uses a 21-character structural pattern.
- CIN state and company-type information are checked against the project's reference tables.
- LLPIN validation uses the implemented `AAA-9999` pattern.
- LLPIN fields such as state, incorporation year, listing status, and company type are reported as not encoded.
- Reference data and LLPIN format assumptions require authoritative MCA verification before production use.

This application should be treated as a format-checking utility, not an official MCA verification service.

## Privacy & Security

- Input is processed locally in the browser.
- No user accounts or database are used.
- No analytics or tracking are included.
- CSV exports include protection against common spreadsheet formula injection.
- Security headers are provided in `_headers` for supported static hosting platforms.

## Deployment

The project can be deployed using a static hosting platform such as Cloudflare Pages.

1. Connect the GitHub repository.
2. Select the `main` branch.
3. Configure the project as a static site.
4. Leave the build command empty.
5. Set the output directory to the repository root.
6. Deploy the application.

**Live Application:** [Open FileSure](YOUR_DEPLOYMENT_URL)

## Author

**Samudrala Sreelasya**

B.Tech – Computer Science and Engineering

GitHub: [@samudralasreelasya](https://github.com/samudralasreelasya)

---

<p align="center">
  Built with HTML, CSS and JavaScript.
</p>
