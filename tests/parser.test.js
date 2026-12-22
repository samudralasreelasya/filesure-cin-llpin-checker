import test from "node:test";
import assert from "node:assert/strict";
import { checkBatch, parseCIN, parseLLPIN, LIMITS } from "../js/parser.js";
import { csvSafe, csvQuote } from "../js/csv.js";
const validCIN = "U72900TS2020PTC123456";
test("normalizes lowercase CIN", () => assert.equal(parseCIN(validCIN.toLowerCase()).status, "valid"));
test("trims surrounding spaces", () => assert.equal(parseCIN(`  ${validCIN}  `).normalized, validCIN));
test("rejects wrong CIN length", () => assert.match(parseCIN("U72900TS2020PTC12345").reasons[0], /21 characters/));
test("explains O/0 mix-ups in letter positions", () => assert.match(parseCIN("U729000S2020PTC123456").reasons[0], /letter|O was entered as 0/i));
test("rejects unknown state code", () => assert.match(parseCIN("U72900ZZ2020PTC123456").reasons[0], /Unrecognized state\/UT code/));
test("rejects unknown company type code", () => assert.match(parseCIN("U72900TS2020XYZ123456").reasons[0], /Unrecognized company type code/));
for (const [code, expectedState] of [
  ["TG", "Telangana"],
  ["UT", "Uttarakhand"],
  ["UR", "Uttarakhand (alternate/legacy code)"],
  ["CT", "Chhattisgarh"]
]) {
  test(`accepts CIN state code ${code}`, () => {
    const result = parseCIN(`U72900${code}2020PTC123456`, 2026);

    assert.equal(result.status, "valid");
    assert.equal(result.state, expectedState);
  });
}

test("accepts FLC as a company type", () => {
  const result = parseCIN("U72900TS2020FLC123456", 2026);

  assert.equal(result.status, "valid");
  assert.equal(
    result.companyType,
    "Financial Lease Company (public limited)"
  );
});
test("rejects a future incorporation year", () => {
  const result = parseCIN("U72900TS2999PTC123456", 2026);

  assert.equal(result.status, "invalid");
  assert.match(result.reasons[0], /in the future/);
});
test("ignores blank lines", () => assert.equal(checkBatch("\n\n" + validCIN + "\n\n").length, 1));
test("recognizes a PAN pasted by mistake", () => assert.match(checkBatch("ABCDE1234F")[0].reasons[0], /PAN/));
test("recognizes a GSTIN pasted by mistake", () => assert.match(checkBatch("27ABCDE1234F1Z5")[0].reasons[0], /GSTIN/));
test("marks LLPIN pattern matches for separate MCA verification", () => {
  const result = parseLLPIN("aab-1234");

  assert.equal(result.status, "warning");
  assert.equal(result.normalized, "AAB-1234");
  assert.match(result.reasons[0], /verify this LLPIN separately/);
});
test("warns on duplicate values", () => {
  const results = checkBatch(`${validCIN}\n${validCIN}`);
  assert.equal(results[1].status, "warning"); assert.match(results[1].reasons.at(-1), /Duplicate input/);
});
test("warns on all-zero registration serial", () => assert.equal(parseCIN("U72900TS2020PTC000000").status, "warning"));
test("handles more than 1,000 lines", () => {
  const results = checkBatch(Array.from({ length: 1200 }, (_, i) => `U72900TS2020PTC${String(i + 1).padStart(6, "0")}`).join("\n"));
  assert.equal(results.length, 1200);
});
test("enforces character limit", () => assert.throws(() => checkBatch("x".repeat(LIMITS.maxCharacters + 1)), /character limit/));
test("enforces line limit", () => assert.throws(() => checkBatch(Array(2001).fill(validCIN).join("\n")), /limit/));
test("neutralizes CSV formula injection markers", () => {
  assert.equal(csvSafe("=1+1"), "'=1+1"); assert.equal(csvSafe("  @SUM(A1:A2)"), "'  @SUM(A1:A2)");
  assert.equal(csvSafe("-cmd"), "'-cmd"); assert.equal(csvSafe("ordinary text"), "ordinary text");
});
test("quotes CSV cells and escapes embedded quotes", () => assert.equal(csvQuote('Name "A"'), '"Name ""A"""'));