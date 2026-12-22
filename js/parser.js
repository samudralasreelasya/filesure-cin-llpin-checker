import { STATE_CODES, COMPANY_TYPES } from "./reference-data.js";
export const LIMITS = Object.freeze({ maxCharacters: 200_000, maxLines: 2_000 });
const CIN_PATTERN = /^([LU])(\d{5})([A-Z]{2})(\d{4})([A-Z]{3})(\d{6})$/;
const LLPIN_PATTERN = /^[A-Z]{3}-\d{4}$/;
const PAN_PATTERN = /^[A-Z]{5}\d{4}[A-Z]$/;
const GSTIN_PATTERN = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
function resultBase(original, normalized, entityType) {
  return { original, normalized, entityType, status: "invalid", listing: "Not encoded", state: "Not encoded", year: "Not encoded", companyType: "Not encoded", reasons: [] };
}
function invalid(result, reason) { result.status = "invalid"; result.reasons.push(reason); return result; }
function warn(result, reason) { result.reasons.push(reason); if (result.status !== "invalid") result.status = "warning"; }
function looksLikeOtherIdentifier(value) {
  if (PAN_PATTERN.test(value)) return "This looks like a PAN, not a CIN or LLPIN.";
  if (GSTIN_PATTERN.test(value)) return "This looks like a GSTIN, not a CIN or LLPIN.";
  return null;
}
function explainLength(value, expected, label) { return `${label} must be ${expected} characters in the supported format; received ${value.length}.`; }
function detectLetterDigitConfusion(value, positions) {
  for (const { index, expected } of positions) {
    const char = value[index];
    if (expected === "letter" && char === "0") return `Character ${index + 1} is zero (0); this position requires a letter. Check whether O was entered as 0.`;
    if (expected === "digit" && char === "O") return `Character ${index + 1} is the letter O; this position requires a digit. Check whether 0 was entered as O.`;
  }
  return null;
}
export function parseCIN(value, currentYear = new Date().getFullYear()) {
  const normalized = value.trim().toUpperCase();
  const result = resultBase(value, normalized, "Company");
  const otherType = looksLikeOtherIdentifier(normalized);
  if (otherType) return invalid(result, otherType);
  const positions = [
    { index: 0, expected: "letter" }, { index: 1, expected: "digit" },
    { index: 6, expected: "letter" }, { index: 8, expected: "digit" },
    { index: 12, expected: "letter" }, { index: 15, expected: "digit" }
  ];
  if (normalized.length !== 21) return invalid(result, detectLetterDigitConfusion(normalized, positions) || explainLength(normalized, 21, "CIN"));
  const match = normalized.match(CIN_PATTERN);
  if (!match) return invalid(result, detectLetterDigitConfusion(normalized, positions) || "CIN contains characters in positions that do not match the supported structure.");
  const [, listingCode, industryCode, stateCode, yearText, typeCode, registration] = match;
  const year = Number(yearText);
  result.listing = listingCode === "L" ? "Listed" : "Unlisted";
  result.year = String(year);
  result.industryCode = industryCode;
  result.registrationNumber = registration;
  if (!Object.hasOwn(STATE_CODES, stateCode)) return invalid(result, `Unrecognized state/UT code "${stateCode}". The reference list may not cover every historical allocation.`);
  result.state = STATE_CODES[stateCode];
  if (!Object.hasOwn(COMPANY_TYPES, typeCode)) return invalid(result, `Unrecognized company type code "${typeCode}". No meaning has been assumed.`);
  result.companyType = COMPANY_TYPES[typeCode];
  if (year < 1850) warn(result, `Incorporation year ${year} is unusually old; verify against MCA records. This is a heuristic, not a legal cutoff.`);
  if (year > currentYear) warn(result, `Incorporation year ${year} is in the future relative to ${currentYear}.`);
  if (registration === "000000") warn(result, "Registration number is 000000, an unusual all-zero serial.");
  if (listingCode === "L" && typeCode === "PTC") warn(result, "Listed status combined with PTC (private company) is unusual; verify the classification.");
  if (listingCode === "L" && typeCode === "OPC") warn(result, "Listed status combined with OPC (One Person Company) is unusual; verify the classification.");
  result.status = result.reasons.length ? "warning" : "valid";
  return result;
}
export function parseLLPIN(value) {
  const normalized = value.trim().toUpperCase();
  const result = resultBase(value, normalized, "LLP");
  const otherType = looksLikeOtherIdentifier(normalized);
  if (otherType) return invalid(result, otherType);
  if (!LLPIN_PATTERN.test(normalized)) {
    if (normalized.length !== 8) return invalid(result, explainLength(normalized, 8, "LLPIN including its hyphen"));
    return invalid(result, "LLPIN must use three letters, a hyphen, and four digits (for example, ABC-1234). This pattern is based on published secondary references; MCA's public material located for this project confirms the identifier but does not publish a full character-level specification.");
  }
  result.status = "valid";
  result.reasons.push("LLPIN format recognized. Its characters do not encode state, incorporation year, listing status, or company type.");
  result.referenceNote = "The three-letter, hyphen, four-digit pattern is supported by secondary references; it has not been confirmed in an MCA technical specification.";
  return result;
}
export function classifyIdentifier(value, currentYear = new Date().getFullYear()) {
  const normalized = value.trim().toUpperCase();
  if (!normalized) return null;
  if (normalized.includes("-") || /^[A-Z]{3}\d{4}$/.test(normalized)) return parseLLPIN(value);
  return parseCIN(value, currentYear);
}
export function checkBatch(input, currentYear = new Date().getFullYear()) {
  if (typeof input !== "string") throw new TypeError("Input must be text.");
  if (input.length > LIMITS.maxCharacters) throw new RangeError(`Input exceeds the ${LIMITS.maxCharacters.toLocaleString("en-IN")} character limit.`);
  const lines = input.split(/\r\n|\n|\r/);
  const nonEmpty = lines.filter(line => line.trim() !== "");
  if (nonEmpty.length > LIMITS.maxLines) throw new RangeError(`Input contains ${nonEmpty.length.toLocaleString("en-IN")} non-empty lines; the limit is ${LIMITS.maxLines.toLocaleString("en-IN")}.`);
  const seen = new Map();
  const results = [];
  for (const line of lines) {
    if (!line.trim()) continue;
    const parsed = classifyIdentifier(line, currentYear);
    const key = parsed.normalized;
    const occurrence = (seen.get(key) || 0) + 1;
    seen.set(key, occurrence);
    if (occurrence > 1) warn(parsed, `Duplicate input: this identifier appears ${occurrence} times in the pasted batch.`);
    results.push(parsed);
  }
  return results;
}