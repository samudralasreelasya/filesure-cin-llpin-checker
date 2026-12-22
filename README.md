# FileSure CIN & LLPIN Checker

A static, browser-only format checker for Indian Corporate Identity Numbers (CINs) and Limited Liability Partnership Identification Numbers (LLPINs).

## Current scope

- No login, accounts, tracking, analytics, database, or server-side processing.
- Pasted input is processed locally in the browser and is not persisted by the application.
- CIN format parsing: 21 characters, listing marker, five-digit industry segment, two-character state/UT code, four-digit year, three-character company-type code, and six-digit registration serial.
- LLPIN format parsing: `AAA-9999` based on secondary published references. MCA material confirms the LLPIN identifier and its use in filings, but the public MCA sources located for this project do not provide a complete character-level format specification.
- Duplicate, future-year, old-year, all-zero serial, and unusual listed/private or listed/OPC combinations are warnings, not declarations that an entity is fake.
- CSV export neutralizes spreadsheet formula-leading values.
- Input limits: 200,000 characters and 2,000 non-empty lines.
- No external JavaScript, CSS, fonts, images, or network requests.

## Run locally

Requires Node.js 20+ for the built-in test runner.

```sh
npm test
```

For local browser testing, serve this folder with any static file server. Do not open `index.html` as a `file://` URL because browser module loading may be restricted.

## Deploy to Cloudflare Pages

1. Push this repository to GitHub.
2. In Cloudflare Pages, create a project connected to the repository.
3. Choose **Direct Upload** or **Connect to Git** with no build command.
4. Set the output directory to `/` (the repository root).
5. Enable **Always Use HTTPS** in the Cloudflare dashboard.
6. Confirm the deployed response includes the headers in `_headers`.

## Security notes

- User-provided strings are inserted with `textContent` and DOM node creation; no user-controlled HTML is parsed.
- CSP is configured in `_headers`. Static hosting must actually serve this file as response headers; verify with browser developer tools or `curl -I`.
- `connect-src 'none'` prevents this first version from making network requests.
- HSTS is set for HTTPS deployment. Enable HTTPS and verify the host configuration before production use.
- No custom firewall or network configuration is required.
- If an MCA/data.gov.in lookup is added later, implement it behind a server-side endpoint. Keep the API key in server-side secrets, validate input, rate-limit requests, set timeouts, and return a distinct "not found in available dataset" result. Never interpret a missing dataset record as proof that an entity is fake.

## Reference-data limitations — read before production use

This project intentionally does not claim to implement an MCA-certified specification.

### CIN

The 21-character CIN structure is widely documented. The state/UT and company-type lookup tables in `js/reference-data.js` are curated from published secondary references and must be reconciled against current and historical MCA allocation records before being treated as exhaustive. The parser rejects codes absent from these tables; this means "not recognized by this tool", not "entity does not exist".

The five-digit industry segment is checked for numeric shape only. This tool does not map it to an NIC edition or infer an industry description. Industry classifications have changed over time; a numeric segment alone is not enough to safely assign a classification edition without a verified mapping.

### LLPIN

MCA sources confirm that LLPIN is an official identifier used in LLP forms and master-data services. The `AAA-9999` pattern is based on secondary references and is explicitly disclosed as not confirmed by a published MCA technical specification located during initial research. Validate against a sufficiently broad sample of official MCA LLP records before representing it as authoritative.

### Sources consulted

- MCA — Find LLPIN: https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/find-llpin.html
- MCA — Find CIN: https://www.mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html
- MCA — Instruction Kit for LLP Form No. 4: https://www.mca.gov.in/content/dam/mca-aem-forms/instructionkits/Instruction%20Kit_LLP_Form_No_%204.pdf
- MCA — MCA21 Online Help, Master Data Services: https://www.mca.gov.in/MCA21/dca/WebHelp/Help_MCA21_English.pdf
- Secondary LLPIN pattern reference: https://www.indiafilings.com/llp-registration/registration-number
- Secondary CIN state-code reference: https://learn.cspratik.com/docs/other-resources/state-codes-cin-format/

## Not an existence or legal-status check

A "Valid format" result means only that the input matches the format and reference rules currently implemented. It does not prove that the company or LLP exists, is active, is listed, or is compliant. Use MCA records for verification.