export function csvSafe(value) {
  const text = String(value ?? "");
  if (/^[\s\u0000-\u001f]*[=+\-@]/.test(text)) return `'${text}`;
  return text;
}
export function csvQuote(value) {
  return `"${csvSafe(value).replaceAll('"', '""')}"`;
}