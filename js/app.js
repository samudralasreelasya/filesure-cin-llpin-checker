import { checkBatch, LIMITS } from "./parser.js";
import { csvQuote } from "./csv.js";
const $ = (id) => document.getElementById(id);
const form = $("checker-form"), input = $("identifiers"), inputError = $("input-error");
const inputCount = $("input-count"), checkButton = $("check-button"), resultsSection = $("results-section");
const resultsBody = $("results-body"), invalidFilter = $("invalid-filter"), downloadButton = $("download-button");
let latestResults = [];
function setInputError(message) { inputError.textContent = message; inputError.hidden = !message; checkButton.disabled = Boolean(message); }
function updateInputMeta() {
  const text = input.value, count = text.length;
  const lineCount = text.split(/\r\n|\n|\r/).filter(line => line.trim()).length;
  inputCount.textContent = `${count.toLocaleString("en-IN")} / ${LIMITS.maxCharacters.toLocaleString("en-IN")} characters · ${lineCount.toLocaleString("en-IN")} / ${LIMITS.maxLines.toLocaleString("en-IN")} lines`;
  if (count > LIMITS.maxCharacters) setInputError(`Input is too large. The limit is ${LIMITS.maxCharacters.toLocaleString("en-IN")} characters.`);
  else if (lineCount > LIMITS.maxLines) setInputError(`Too many identifiers. The limit is ${LIMITS.maxLines.toLocaleString("en-IN")} non-empty lines.`);
  else setInputError("");
}
function addCell(row, text, className = "", label = "") {
  const cell = document.createElement("td");

  if (className) cell.className = className;
  if (label) cell.dataset.label = label;

  cell.textContent = text;
  row.append(cell);

  return cell;
}
function renderResult(result) {
  const row = document.createElement("tr");

  addCell(row, result.normalized, "", "Number");

  const statusCell = addCell(row, "", "", "Result");
  const status = document.createElement("span");

  status.className = `status status-${result.status}`;
  status.textContent =
    result.status === "valid"
      ? "Valid format"
      : result.status === "warning"
        ? "Warning"
        : "Invalid";

  statusCell.append(status);

  addCell(row, result.entityType, "", "Entity type");
  addCell(row, result.listing, "", "Listing");
  addCell(row, result.state, "", "State");
  addCell(row, result.year, "", "Year");
  addCell(row, result.companyType, "", "Company type");

  const explanationCell = addCell(row, "", "", "Explanation");
  const list = document.createElement("ul");

  list.className = "explanation-list";

  for (const reason of result.reasons) {
    const item = document.createElement("li");
    item.textContent = reason;
    list.append(item);
  }

  if (result.referenceNote) {
    const item = document.createElement("li");
    item.textContent = result.referenceNote;
    list.append(item);
  }

  explanationCell.append(list);

  return row;
}
function renderResults() {
  const visible = invalidFilter.checked ? latestResults.filter(item => item.status === "invalid") : latestResults;
  resultsBody.replaceChildren(); const fragment = document.createDocumentFragment();
  for (const result of visible) fragment.append(renderResult(result));
  resultsBody.append(fragment);
  $("visible-count").textContent = `Showing ${visible.length.toLocaleString("en-IN")} of ${latestResults.length.toLocaleString("en-IN")}`;
  $("empty-filter-message").hidden = !(invalidFilter.checked && visible.length === 0);
}
function showResults(results) {
  latestResults = results;
  const counts = results.reduce((acc, item) => { acc[item.status] += 1; return acc; }, { valid: 0, warning: 0, invalid: 0 });
  $("valid-count").textContent = counts.valid.toLocaleString("en-IN");
  $("warning-count").textContent = counts.warning.toLocaleString("en-IN");
  $("invalid-count").textContent = counts.invalid.toLocaleString("en-IN");
  $("total-count").textContent = results.length.toLocaleString("en-IN");
  $("results-subtitle").textContent = `${results.length.toLocaleString("en-IN")} non-empty identifier(s) checked in this browser.`;
  invalidFilter.checked = false; downloadButton.disabled = results.length === 0; resultsSection.hidden = false; renderResults();
}
function downloadCsv() {
  const headers = ["Number", "Result", "Entity type", "Listing", "State", "Year", "Company type", "Explanation"];
  const rows = latestResults.map(item => [item.normalized,
    item.status === "valid" ? "Valid format" : item.status === "warning" ? "Warning" : "Invalid",
    item.entityType, item.listing, item.state, item.year, item.companyType,
    item.reasons.concat(item.referenceNote ? [item.referenceNote] : []).join(" | ")]);
  const csv = [headers, ...rows].map(row => row.map(csvQuote).join(",")).join("\r\n");
  const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob), link = document.createElement("a");
  link.href = url; link.download = "filesure-cin-llpin-results.csv"; document.body.append(link);
  link.click(); link.remove(); URL.revokeObjectURL(url);
}
form.addEventListener("submit", (event) => {
  event.preventDefault(); updateInputMeta(); if (inputError.textContent) return;
  if (!input.value.trim()) { setInputError("Paste at least one CIN or LLPIN before checking."); return; }
  try { showResults(checkBatch(input.value)); setInputError(""); }
  catch (error) { setInputError(error instanceof Error ? error.message : "Unable to process this input."); }
});
input.addEventListener("input", updateInputMeta);
invalidFilter.addEventListener("change", renderResults);
downloadButton.addEventListener("click", downloadCsv);
$("example-button").addEventListener("click", () => {
  input.value = ["U72900TS2020PTC123456", "AAB-1234", "L22210MH1995PLC084781", "ABCDE1234F", "U72900ZZ2020PTC123456"].join("\n");
  updateInputMeta(); input.focus();
});
$("clear-button").addEventListener("click", () => {
  input.value = ""; latestResults = []; resultsSection.hidden = true; downloadButton.disabled = true;
  updateInputMeta(); input.focus();
});
updateInputMeta();